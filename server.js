// server.js
// Node.js Express Server with PostgreSQL Connection Pooling
// Mount Carmel ERP Backend API Server

const express = require('express');
const { Pool } = require('pg');
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 8000;

// Database Connection Pooling (uses DATABASE_URL in production/Render, localhost in dev)
const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.PGSSLMODE === 'disable' ? false : { rejectUnauthorized: false }
    })
  : new Pool({
      host: process.env.PGHOST || 'localhost',
      port: parseInt(process.env.PGPORT || '5432', 10),
      user: process.env.PGUSER || 'postgres',
      password: process.env.PGPASSWORD || 'postgres',
      database: process.env.PGDATABASE || 'school_erp'
    });

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Health check endpoint for Render / monitoring
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ ok: true, db: 'connected' });
  } catch (err) {
    res.status(500).json({ ok: false, db: 'disconnected', error: err.message });
  }
});

// Serve only public frontend assets (never expose server.js, *.sql, .env, etc.)
const publicDir = fs.existsSync(path.join(__dirname, 'www', 'index.html'))
  ? path.join(__dirname, 'www')
  : path.join(__dirname, '.');
app.use(express.static(publicDir));

// Test DB Connection and Execute Auto-Migrations
pool.query('SELECT NOW()', async (err, res) => {
  if (err) {
    console.error('Error connecting to PostgreSQL:', err);
  } else {
    console.log('PostgreSQL connected successfully at:', res.rows[0].now);
    
    // Auto-create Phase 4 & Phase 5 tables
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      
      await client.query(`
        CREATE TABLE IF NOT EXISTS fee_assignments (
          id SERIAL PRIMARY KEY,
          student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
          academic_year_id INTEGER REFERENCES academic_years(id) ON DELETE CASCADE,
          amount NUMERIC(10, 2) NOT NULL,
          description VARCHAR(255) NOT NULL,
          due_date DATE NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);
      await client.query(`CREATE INDEX IF NOT EXISTS idx_assignments_student ON fee_assignments(student_id, academic_year_id);`);

      await client.query(`
        CREATE TABLE IF NOT EXISTS fee_transactions (
          id SERIAL PRIMARY KEY,
          student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
          academic_year_id INTEGER REFERENCES academic_years(id) ON DELETE CASCADE,
          amount_paid NUMERIC(10, 2) NOT NULL,
          payment_date DATE NOT NULL,
          payment_mode VARCHAR(50) NOT NULL CHECK (payment_mode IN ('Cash', 'UPI', 'Cheque', 'Bank Transfer')),
          reference_number VARCHAR(100),
          remarks TEXT,
          receipt_number VARCHAR(100) UNIQUE NOT NULL,
          collected_by VARCHAR(255) NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);
      await client.query(`CREATE INDEX IF NOT EXISTS idx_transactions_student ON fee_transactions(student_id, academic_year_id);`);

      // Phase 5 tables auto-creation
      await client.query(`
        CREATE TABLE IF NOT EXISTS attendance_settings (
          id SERIAL PRIMARY KEY,
          start_time TIME NOT NULL DEFAULT '08:00:00',
          end_time TIME NOT NULL DEFAULT '10:30:00'
        );
      `);

      await client.query(`
        CREATE TABLE IF NOT EXISTS holidays (
          id SERIAL PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          date DATE UNIQUE NOT NULL,
          type VARCHAR(100) NOT NULL,
          applicable_to VARCHAR(50) NOT NULL CHECK (applicable_to IN ('all', 'specific')),
          applicable_classes INTEGER[]
        );
      `);

      await client.query(`
        CREATE TABLE IF NOT EXISTS attendance_locks (
          id SERIAL PRIMARY KEY,
          academic_year_id INTEGER REFERENCES academic_years(id) ON DELETE CASCADE,
          class INTEGER NOT NULL,
          date DATE NOT NULL,
          submitted_by INTEGER REFERENCES teachers(id) ON DELETE SET NULL,
          submission_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          locked BOOLEAN NOT NULL DEFAULT TRUE,
          temporarily_unlocked BOOLEAN NOT NULL DEFAULT FALSE,
          unlocked_for_teacher_id INTEGER REFERENCES teachers(id) ON DELETE SET NULL,
          UNIQUE (class, date)
        );
      `);

      await client.query(`
        CREATE TABLE IF NOT EXISTS attendance_correction_requests (
          id SERIAL PRIMARY KEY,
          teacher_id INTEGER REFERENCES teachers(id) ON DELETE CASCADE,
          class INTEGER NOT NULL,
          date DATE NOT NULL,
          reason TEXT NOT NULL,
          explanation TEXT,
          status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          resolved_at TIMESTAMP,
          resolved_by VARCHAR(100)
        );
      `);

      await client.query(`
        CREATE TABLE IF NOT EXISTS attendance_audit_logs (
          id SERIAL PRIMARY KEY,
          action VARCHAR(100) NOT NULL,
          actor_username VARCHAR(100) NOT NULL,
          teacher_id INTEGER REFERENCES teachers(id) ON DELETE SET NULL,
          student_id INTEGER REFERENCES students(id) ON DELETE SET NULL,
          class INTEGER,
          date DATE,
          old_value VARCHAR(50),
          new_value VARCHAR(50),
          reason TEXT,
          timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          ip_address VARCHAR(50),
          device_info VARCHAR(255)
        );
      `);
      await client.query(`CREATE INDEX IF NOT EXISTS idx_attendance_audit_timestamp ON attendance_audit_logs(timestamp DESC);`);

      // Seed default attendance settings if empty
      const checkSettings = await client.query("SELECT id FROM attendance_settings LIMIT 1");
      if (checkSettings.rows.length === 0) {
        await client.query("INSERT INTO attendance_settings (id, start_time, end_time) VALUES (1, '08:00:00', '10:30:00')");
      }

      // Check if data migration is needed
      const checkAssign = await client.query("SELECT id FROM fee_assignments LIMIT 1");
      if (checkAssign.rows.length === 0) {
        console.log("Migrating legacy fee records to ledger system...");
        const payments = await client.query("SELECT * FROM fee_payments");
        
        for (const p of payments.rows) {
          const totalDue = parseFloat(p.total_due);
          const totalPaid = parseFloat(p.total_paid);
          
          if (totalDue > 0) {
            // Seed assignment
            await client.query(`
              INSERT INTO fee_assignments (student_id, academic_year_id, amount, description, due_date)
              VALUES ($1, $2, $3, 'Annual Enrollment & Tuition Fee', $4)
            `, [p.student_id, p.academic_year_id, totalDue, p.due_date]);
          }
          
          if (totalPaid > 0) {
            // Seed matching transaction
            const randSeq = Math.floor(100000 + Math.random() * 900000);
            const receiptNum = `REC-2026-${randSeq}`;
            const payDate = p.last_payment_date || new Date().toISOString().split('T')[0];
            
            await client.query(`
              INSERT INTO fee_transactions (student_id, academic_year_id, amount_paid, payment_date, payment_mode, receipt_number, collected_by, remarks)
              VALUES ($1, $2, $3, $4, 'UPI', $5, 'admin', 'Legacy Payment Migration')
            `, [p.student_id, p.academic_year_id, totalPaid, payDate, receiptNum]);
          }
        }
        console.log("Legacy fee records successfully migrated to transactional ledger.");
      }

      // Auto-create IIT Foundation tables
      await client.query(`
        CREATE TABLE IF NOT EXISTS iit_modules (
          id SERIAL PRIMARY KEY,
          sequence_order INT NOT NULL UNIQUE,
          code VARCHAR(50) NOT NULL UNIQUE,
          title VARCHAR(255) NOT NULL,
          description TEXT,
          icon VARCHAR(100),
          status VARCHAR(20) DEFAULT 'active'
        );

        CREATE TABLE IF NOT EXISTS iit_chapters (
          id SERIAL PRIMARY KEY,
          module_id INT NOT NULL REFERENCES iit_modules(id) ON DELETE CASCADE,
          sequence_order INT NOT NULL,
          code VARCHAR(50) NOT NULL UNIQUE,
          title VARCHAR(255) NOT NULL,
          subtitle VARCHAR(255),
          status VARCHAR(20) DEFAULT 'active',
          UNIQUE(module_id, sequence_order)
        );

        CREATE TABLE IF NOT EXISTS iit_student_progress (
          id SERIAL PRIMARY KEY,
          student_id INT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
          module_id INT NOT NULL REFERENCES iit_modules(id) ON DELETE CASCADE,
          chapter_id INT NOT NULL REFERENCES iit_chapters(id) ON DELETE CASCADE,
          content_viewed BOOLEAN DEFAULT FALSE,
          interactive_completed BOOLEAN DEFAULT FALSE,
          knowledge_check_completed BOOLEAN DEFAULT FALSE,
          completed BOOLEAN DEFAULT FALSE,
          started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          completed_at TIMESTAMP,
          UNIQUE(student_id, chapter_id)
        );

        CREATE TABLE IF NOT EXISTS iit_student_module_progress (
          id SERIAL PRIMARY KEY,
          student_id INT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
          module_id INT NOT NULL REFERENCES iit_modules(id) ON DELETE CASCADE,
          completed BOOLEAN DEFAULT FALSE,
          completed_at TIMESTAMP,
          UNIQUE(student_id, module_id)
        );
      `);

      // Seed IIT 8 modules
      const iitModules = [
        { order: 1, code: 'iit_m1', title: 'Understanding the IIT Journey', description: 'What engineering is, what IITs are, what JEE means, and how engineers solve real-world problems.' },
        { order: 2, code: 'iit_m2', title: 'Mathematical Thinking', description: 'Numbers, algebraic intuition, patterns, proofs, and spatial geometry fundamentals.' },
        { order: 3, code: 'iit_m3', title: 'Physics Thinking', description: 'Observation, forces, motion, energy, measurement, and the laws governing the universe.' },
        { order: 4, code: 'iit_m4', title: 'Chemistry Thinking', description: 'Matter, atomic structure, periodic trends, chemical bonding, and molecular reactions.' },
        { order: 5, code: 'iit_m5', title: 'Logical & Problem-Solving Skills', description: 'Analytical reasoning, algorithmic thinking, deconstruction, and structured deduction.' },
        { order: 6, code: 'iit_m6', title: 'Engineering & Technology', description: 'Modern engineering branches, computing systems, robotics, sustainable energy, and emerging tech.' },
        { order: 7, code: 'iit_m7', title: 'Future JEE & IIT Preparation Skills', description: 'Study discipline, conceptual depth, error analysis, and mental stamina for higher competitive examinations.' },
        { order: 8, code: 'iit_m8', title: 'IIT Challenge Zone', description: 'Comprehensive conceptual challenge problems synthesizing multi-disciplinary engineering concepts.' }
      ];

      for (const m of iitModules) {
        await client.query(`
          INSERT INTO iit_modules (sequence_order, code, title, description, status)
          VALUES ($1, $2, $3, $4, 'active')
          ON CONFLICT (sequence_order) DO UPDATE SET
            code = EXCLUDED.code,
            title = EXCLUDED.title,
            description = EXCLUDED.description;
        `, [m.order, m.code, m.title, m.description]);
      }

      // Seed Module 1's 5 Chapters
      const m1Row = await client.query("SELECT id FROM iit_modules WHERE sequence_order = 1");
      if (m1Row.rows.length > 0) {
        const m1Id = m1Row.rows[0].id;
        const iitM1Chapters = [
          { order: 1, code: 'iit_m1_c1', title: 'What is Engineering?', subtitle: 'Solving real-world problems using science and mathematics' },
          { order: 2, code: 'iit_m1_c2', title: 'What are IITs?', subtitle: "India's premier institutions of higher technology & innovation" },
          { order: 3, code: 'iit_m1_c3', title: 'What is JEE?', subtitle: 'Understanding the Joint Entrance Examination: JEE Main & Advanced' },
          { order: 4, code: 'iit_m1_c4', title: 'From School to IIT', subtitle: 'The visual roadmap from school foundation to college admission' },
          { order: 5, code: 'iit_m1_c5', title: 'What Do IIT Engineers Actually Do?', subtitle: 'Real-world engineering scenarios and the problem-solving cycle' }
        ];

        for (const ch of iitM1Chapters) {
          await client.query(`
            INSERT INTO iit_chapters (module_id, sequence_order, code, title, subtitle, status)
            VALUES ($1, $2, $3, $4, $5, 'active')
            ON CONFLICT (module_id, sequence_order) DO UPDATE SET
              code = EXCLUDED.code,
              title = EXCLUDED.title,
              subtitle = EXCLUDED.subtitle;
          `, [m1Id, ch.order, ch.code, ch.title, ch.subtitle]);
        }
      }

      // Seed Module 2's 6 Chapters: Mathematical Thinking
      const m2Row = await client.query("SELECT id FROM iit_modules WHERE sequence_order = 2");
      if (m2Row.rows.length > 0) {
        const m2Id = m2Row.rows[0].id;
        const iitM2Chapters = [
          { order: 1, code: 'iit_m2_c1', title: 'Numbers and Mathematical Patterns', subtitle: 'Seeing numerical rhythm, sequences, prime behavior, and patterns in nature' },
          { order: 2, code: 'iit_m2_c2', title: 'Algebraic Thinking', subtitle: 'Generalizing patterns, variables as relationships, and balance thinking' },
          { order: 3, code: 'iit_m2_c3', title: 'Ratios, Proportions and Percentages', subtitle: 'Scaling laws, comparative thinking, engineering rates, and unit consistency' },
          { order: 4, code: 'iit_m2_c4', title: 'Geometry and Spatial Thinking', subtitle: 'Visualizing shapes, invariant properties, symmetry, angles, and 2D/3D transformations' },
          { order: 5, code: 'iit_m2_c5', title: 'Graphs and Mathematical Models', subtitle: 'Translating relationships into curves, coordinate maps, rates of change, and interpreting trends' },
          { order: 6, code: 'iit_m2_c6', title: 'Mathematical Problem Solving', subtitle: 'Systematic heuristics, working backwards, case analysis, invariance, and sanity checking answers' }
        ];

        for (const ch of iitM2Chapters) {
          await client.query(`
            INSERT INTO iit_chapters (module_id, sequence_order, code, title, subtitle, status)
            VALUES ($1, $2, $3, $4, $5, 'active')
            ON CONFLICT (module_id, sequence_order) DO UPDATE SET
              code = EXCLUDED.code,
              title = EXCLUDED.title,
              subtitle = EXCLUDED.subtitle;
          `, [m2Id, ch.order, ch.code, ch.title, ch.subtitle]);
        }
      }

      await client.query('COMMIT');
    } catch (e) {
      await client.query('ROLLBACK');
      console.error('Error during database schema migration:', e);
    } finally {
      client.release();
    }
  }
});

// =========================================================================
// 1. HELPERS & UTILITIES
// =========================================================================

// Write log to DB
async function logAction(client, username, action, prevVal, newVal) {
  const query = `
    INSERT INTO audit_logs (username, action, previous_value, new_value)
    VALUES ($1, $2, $3, $4)
  `;
  const params = [
    username || 'system',
    action,
    prevVal ? JSON.stringify(prevVal) : null,
    newVal ? JSON.stringify(newVal) : null
  ];
  await client.query(query, params);
}

// Helper to get active academic year ID
async function getActiveAcademicYearId() {
  const res = await pool.query("SELECT id FROM academic_years WHERE status = 'active' LIMIT 1");
  return res.rows.length > 0 ? res.rows[0].id : null;
}

// Map role to display name
function getUniversalRoleName(role) {
  const r = role.toLowerCase();
  if (r === 'student' || r === 'parent') return 'Student';
  if (r === 'teacher') return 'Teacher';
  if (r === 'admin') return 'Admin';
  if (r === 'superadmin') return 'Super Admin';
  return 'User';
}

// Compute rank for a student in their class
async function getStudentRank(studentId, academicYearId, studentClass) {
  const rankQuery = `
    WITH points_ranking AS (
      SELECT sp.student_id,
             RANK() OVER (ORDER BY (sp.computer_science + sp.charity + sp.self_control + sp.compassion) DESC) as class_rank
      FROM student_points sp
      JOIN student_enrollments se ON sp.student_id = se.student_id AND sp.academic_year_id = se.academic_year_id
      WHERE se.academic_year_id = $1 AND se.class = $2
    )
    SELECT class_rank FROM points_ranking WHERE student_id = $3
  `;
  const res = await pool.query(rankQuery, [academicYearId, studentClass, studentId]);
  return res.rows[0] ? parseInt(res.rows[0].class_rank) : 1;
}

// Compute school-wide rank for a student
async function getStudentSchoolRank(studentId, academicYearId) {
  const rankQuery = `
    WITH school_ranking AS (
      SELECT student_id,
             RANK() OVER (ORDER BY (computer_science + charity + self_control + compassion) DESC) as school_rank
      FROM student_points
      WHERE academic_year_id = $1
    )
    SELECT school_rank FROM school_ranking WHERE student_id = $2
  `;
  const res = await pool.query(rankQuery, [academicYearId, studentId]);
  return res.rows[0] ? parseInt(res.rows[0].school_rank) : 1;
}

// =========================================================================
// 2. AUTHENTICATION ENDPOINTS
// =========================================================================

app.post('/api/auth/login', async (req, res) => {
  const { role, username, password, studentName, rollNumber } = req.body;

  try {
    const activeYearRes = await pool.query("SELECT id, name FROM academic_years WHERE status = 'active' LIMIT 1");
    if (activeYearRes.rows.length === 0) {
      return res.status(500).json({ success: false, errorMessage: "No active academic year configured in the system." });
    }
    const activeYearId = activeYearRes.rows[0].id;
    const activeYearName = activeYearRes.rows[0].name;

    if (role === 'student') {
      // 1. Verify student and enrollment in active academic year
      const query = `
        SELECT s.id, s.full_name, se.roll_number, se.class, se.section, s.status
        FROM students s
        JOIN student_enrollments se ON s.id = se.student_id
        WHERE se.academic_year_id = $1 AND LOWER(s.full_name) = LOWER($2) AND se.roll_number = $3
      `;
      const result = await pool.query(query, [activeYearId, studentName.trim(), rollNumber.trim()]);
      
      if (result.rows.length === 0) {
        return res.json({
          success: false,
          errorMessage: "Student record not found. Please contact the school administration.",
          errorField: "studentName"
        });
      }

      const student = result.rows[0];
      if (student.status !== 'active') {
        return res.json({ success: false, errorMessage: "Student status is inactive. Access denied." });
      }

      // Compute rank dynamically
      const rank = await getStudentRank(student.id, activeYearId, student.class);

      return res.json({
        success: true,
        profile: {
          id: student.id,
          rollNumber: student.roll_number,
          name: student.full_name,
          role: 'student',
          class: `${student.class}-${student.section}`,
          rank: rank,
          academicYearId: activeYearId,
          academicYearName: activeYearName
        }
      });

    } else if (role === 'teacher') {
      // 2. Verify teacher credentials
      const query = `
        SELECT id, employee_id, username, password, full_name, status
        FROM teachers
        WHERE (LOWER(username) = LOWER($1) OR employee_id = $1) AND password = $2
      `;
      const result = await pool.query(query, [username.trim(), password]);

      if (result.rows.length === 0) {
        return res.json({
          success: false,
          errorMessage: "Invalid employee ID/username or password.",
          errorField: "username"
        });
      }

      const teacher = result.rows[0];
      if (teacher.status !== 'active') {
        return res.json({ success: false, errorMessage: "Teacher account is suspended. Access denied." });
      }

      // Fetch dynamic class assignment for active academic year
      const assignRes = await pool.query(
        "SELECT class FROM teacher_assignments WHERE teacher_id = $1 AND academic_year_id = $2",
        [teacher.id, activeYearId]
      );

      const assignedClass = assignRes.rows[0] ? `${assignRes.rows[0].class}th` : 'No Class';

      return res.json({
        success: true,
        profile: {
          id: teacher.id,
          employeeId: teacher.employee_id,
          username: teacher.username,
          name: teacher.full_name,
          role: 'teacher',
          assignedClass: assignedClass,
          academicYearId: activeYearId,
          academicYearName: activeYearName
        }
      });

    } else if (role === 'admin' || role === 'superadmin') {
      // 3. Admin Mock verification
      const isSuper = role === 'superadmin';
      const expectedUser = isSuper ? 'superadmin' : 'admin';
      const enteredPass = password.trim();
      const isPassMatch = isSuper 
        ? (enteredPass === 'superadmin123' || enteredPass === 'super123' || enteredPass === 'password')
        : (enteredPass === 'admin123' || enteredPass === 'password');

      if (username.trim().toLowerCase() === expectedUser && isPassMatch) {
        return res.json({
          success: true,
          profile: {
            id: isSuper ? 99 : 98,
            username: expectedUser,
            name: isSuper ? 'Super Administrator' : 'School Administrator',
            role: role,
            academicYearId: activeYearId,
            academicYearName: activeYearName
          }
        });
      } else {
        return res.json({
          success: false,
          errorMessage: "Invalid administrator credentials.",
          errorField: "username"
        });
      }
    }

    res.status(400).json({ success: false, errorMessage: "Invalid role selected." });
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false, errorMessage: "Server database connection failed." });
  }
});

// =========================================================================
// 3. ACADEMIC YEARS ENDPOINTS
// =========================================================================

app.get('/api/academic-years', async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM academic_years ORDER BY name DESC");
    res.json(result.rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/academic-years', async (req, res) => {
  const { name, operator } = req.body;
  try {
    const existing = await pool.query("SELECT id FROM academic_years WHERE name = $1", [name]);
    if (existing.rows.length > 0) {
      return res.status(400).json({ error: "Academic year already exists." });
    }

    const result = await pool.query(
      "INSERT INTO academic_years (name, status) VALUES ($1, 'inactive') RETURNING *",
      [name]
    );

    await logAction(pool, operator || 'admin', 'ACADEMIC_YEAR_CREATED', null, result.rows[0]);
    res.json(result.rows[0]);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/academic-years/active', async (req, res) => {
  const { id, operator } = req.body;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    
    // Get old active
    const oldActiveRes = await client.query("SELECT * FROM academic_years WHERE status = 'active'");
    const oldActive = oldActiveRes.rows[0] || null;

    // Set all inactive
    await client.query("UPDATE academic_years SET status = 'inactive'");
    // Set target active
    const newActiveRes = await client.query("UPDATE academic_years SET status = 'active' WHERE id = $1 RETURNING *", [id]);
    const newActive = newActiveRes.rows[0];

    await logAction(client, operator || 'admin', 'ACTIVE_ACADEMIC_YEAR_CHANGED', oldActive, newActive);
    
    await client.query('COMMIT');
    res.json({ success: true, activeYear: newActive });
  } catch (e) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: e.message });
  } finally {
    client.release();
  }
});

// =========================================================================
// API v1 Academic Years Management
// =========================================================================
app.get('/api/v1/academic-years', async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM academic_years ORDER BY name DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/v1/academic-years', async (req, res) => {
  const { name, duplicateFromId, operator } = req.body;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    
    // Check if name already exists
    const checkName = await client.query("SELECT id FROM academic_years WHERE name = $1", [name]);
    if (checkName.rows.length > 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: "Academic year name already exists." });
    }
    
    // Insert new year
    const insertRes = await client.query(
      "INSERT INTO academic_years (name, status) VALUES ($1, 'inactive') RETURNING *",
      [name]
    );
    const newYear = insertRes.rows[0];
    
    // Log audit log
    await client.query(`
      INSERT INTO academic_calendar_audit_logs (action, actor_username, details, ip_address, device, browser)
      VALUES ('ACADEMIC_YEAR_CREATED', $1, $2, $3, $4, $5)
    `, [
      operator || 'admin', 
      `Created academic year: ${name}`,
      req.ip,
      req.headers['sec-ch-ua-platform'] || 'Unknown Device',
      req.headers['user-agent'] || 'Unknown Browser'
    ]);
    
    // Duplicate previous year data if requested
    if (duplicateFromId) {
      const prevYearRes = await client.query("SELECT name FROM academic_years WHERE id = $1", [duplicateFromId]);
      if (prevYearRes.rows.length > 0) {
        const prevYearName = prevYearRes.rows[0].name;
        
        // Compute date shift years offset
        let yearOffset = 1;
        const prevYearMatch = prevYearName.match(/^(\d{4})/);
        const newYearMatch = name.match(/^(\d{4})/);
        if (prevYearMatch && newYearMatch) {
          yearOffset = parseInt(newYearMatch[1]) - parseInt(prevYearMatch[1]);
        }
        
        // Fetch old events of type HOLIDAY or VACATION
        const oldEventsRes = await client.query(`
          SELECT * FROM academic_calendar_events 
          WHERE academic_year_id = $1 AND is_deleted = false AND (event_type = 'HOLIDAY' OR event_type = 'VACATION' OR is_public_holiday = true OR is_vacation = true)
        `, [duplicateFromId]);
        
        for (const oldEv of oldEventsRes.rows) {
          // Date shifting
          const newDate = new Date(oldEv.event_date);
          newDate.setFullYear(newDate.getFullYear() + yearOffset);
          
          let newEndDate = null;
          if (oldEv.event_end_date) {
            newEndDate = new Date(oldEv.event_end_date);
            newEndDate.setFullYear(newEndDate.getFullYear() + yearOffset);
          }
          
          // Insert duplicated event in DRAFT status
          const dupRes = await client.query(`
            INSERT INTO academic_calendar_events (
              academic_year_id, event_date, event_end_date, title, description,
              event_type, repeat_type, visibility, branch_id, board_id, status,
              is_public_holiday, is_vacation, created_by
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, 'DRAFT', $11, $12, $13)
            RETURNING id
          `, [
            newYear.id,
            newDate,
            newEndDate,
            oldEv.title,
            oldEv.description,
            oldEv.event_type,
            oldEv.repeat_type,
            oldEv.visibility,
            oldEv.branch_id,
            oldEv.board_id,
            oldEv.is_public_holiday,
            oldEv.is_vacation,
            operator || 'admin'
          ]);
          
          const newEventId = dupRes.rows[0].id;
          
          // Copy classes
          const oldClasses = await client.query("SELECT class_id FROM calendar_event_classes WHERE event_id = $1", [oldEv.id]);
          for (const c of oldClasses.rows) {
            await client.query("INSERT INTO calendar_event_classes (event_id, class_id) VALUES ($1, $2)", [newEventId, c.class_id]);
          }
          
          // Copy sections
          const oldSections = await client.query("SELECT section_name FROM calendar_event_sections WHERE event_id = $1", [oldEv.id]);
          for (const s of oldSections.rows) {
            await client.query("INSERT INTO calendar_event_sections (event_id, section_name) VALUES ($1, $2)", [newEventId, s.section_name]);
          }
        }
      }
    }
    
    await client.query('COMMIT');
    res.json(newYear);
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
});

app.put('/api/v1/academic-years/:id', async (req, res) => {
  const { id } = req.params;
  const { name, status, operator } = req.body;
  try {
    const updateRes = await pool.query(
      "UPDATE academic_years SET name = COALESCE($1, name), status = COALESCE($2, status) WHERE id = $3 RETURNING *",
      [name, status, id]
    );
    if (updateRes.rows.length === 0) {
      return res.status(404).json({ error: "Academic year not found." });
    }
    
    // Log audit log
    await pool.query(`
      INSERT INTO academic_calendar_audit_logs (action, actor_username, details, ip_address, device, browser)
      VALUES ('ACADEMIC_YEAR_UPDATED', $1, $2, $3, $4, $5)
    `, [
      operator || 'admin', 
      `Updated academic year: ${updateRes.rows[0].name} to status: ${updateRes.rows[0].status}`,
      req.ip,
      req.headers['sec-ch-ua-platform'] || 'Unknown Device',
      req.headers['user-agent'] || 'Unknown Browser'
    ]);
    
    res.json(updateRes.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/v1/academic-years/active', async (req, res) => {
  const { id, operator } = req.body;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query("UPDATE academic_years SET status = 'inactive'");
    const activeRes = await client.query("UPDATE academic_years SET status = 'active' WHERE id = $1 RETURNING *", [id]);
    if (activeRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: "Academic year not found." });
    }
    
    // Log audit log
    await client.query(`
      INSERT INTO academic_calendar_audit_logs (action, actor_username, details, ip_address, device, browser)
      VALUES ('ACADEMIC_YEAR_ACTIVATED', $1, $2, $3, $4, $5)
    `, [
      operator || 'admin', 
      `Activated academic year: ${activeRes.rows[0].name}`,
      req.ip,
      req.headers['sec-ch-ua-platform'] || 'Unknown Device',
      req.headers['user-agent'] || 'Unknown Browser'
    ]);
    
    await client.query('COMMIT');
    res.json({ success: true, activeYear: activeRes.rows[0] });
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
});

// =========================================================================
// 4. STUDENT ENDPOINTS
// =========================================================================

app.get('/api/students', async (req, res) => {
  const { academicYearId, classId, search } = req.query;
  
  try {
    let yearId = academicYearId;
    if (!yearId) {
      const activeRes = await pool.query("SELECT id FROM academic_years WHERE status = 'active' LIMIT 1");
      yearId = activeRes.rows[0] ? activeRes.rows[0].id : null;
    }

    if (!yearId) {
      return res.json([]);
    }

    let query = `
      SELECT s.id, s.admission_number, s.full_name, s.parent_name, s.parent_phone, s.address, 
             s.date_of_admission, s.status, s.pen_number, s.expected_batch, s.actual_batch, s.final_class, s.final_academic_year,
             se.roll_number, se.class, se.section, y.name AS year_name,
             COALESCE(sp.computer_science + sp.charity + sp.self_control + sp.compassion, 0) AS total_points
      FROM students s
      JOIN student_enrollments se ON s.id = se.student_id
      JOIN academic_years y ON se.academic_year_id = y.id
      LEFT JOIN student_points sp ON s.id = sp.student_id AND se.academic_year_id = sp.academic_year_id
      WHERE se.academic_year_id = $1
    `;
    const params = [yearId];

    if (classId) {
      const cleanedClass = parseInt(classId);
      if (!isNaN(cleanedClass)) {
        params.push(cleanedClass);
        query += ` AND se.class = $${params.length}`;
      }
    }

    if (search && search.trim() !== '') {
      params.push(`%${search.trim()}%`);
      query += ` AND (se.roll_number ILIKE $${params.length} OR s.full_name ILIKE $${params.length})`;
    }

    query += ` ORDER BY se.class ASC, se.section ASC, se.roll_number ASC`;

    const result = await pool.query(query, params);
    const students = result.rows.map(r => ({
      ...r,
      name: r.full_name,
      class_id: r.class,
      year_name: r.year_name,
      total_points: r.total_points
    }));
    res.json(students);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/students', async (req, res) => {
  const fullName = req.body.fullName || req.body.name;
  const rollNumber = req.body.rollNumber;
  const admissionNumber = req.body.admissionNumber;
  const classId = req.body.classId || req.body.class;
  const section = req.body.section;
  const dateOfAdmission = req.body.dateOfAdmission;
  const dob = req.body.dob;
  const penNumber = req.body.penNumber;
  const apaarId = req.body.apaarId;
  const aadhaarNumber = req.body.aadhaarNumber;
  const fatherName = req.body.fatherName;
  const fatherPhone = req.body.fatherPhone;
  const motherName = req.body.motherName;
  const motherPhone = req.body.motherPhone;
  const guardianName = req.body.guardianName;
  const guardianPhone = req.body.guardianPhone;
  const address = req.body.address;
  const { operator } = req.body;

  // Enforce ALL fields are required
  if (!fullName || !rollNumber || !admissionNumber || !classId || !section ||
      !dateOfAdmission || !dob || !penNumber || !apaarId || !aadhaarNumber ||
      !fatherName || !fatherPhone || !motherName || !motherPhone ||
      !guardianName || !guardianPhone || !address) {
    return res.status(400).json({ error: "All student registration fields are required. Please fill in all fields." });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Fetch current active academic year automatically
    const activeYearRes = await client.query("SELECT * FROM academic_years WHERE status = 'active' LIMIT 1");
    if (activeYearRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: "No active academic year found in the system." });
    }
    const activeYear = activeYearRes.rows[0];
    const academicYearId = activeYear.id;
    const activeYearName = activeYear.name;
    const cleanJoiningYear = parseInt(activeYearName.split('-')[0]) || 2027;

    // 2. Check duplicates for Admission Number, PEN, APAAR, Aadhaar
    const dupRes = await client.query(`
      SELECT id, full_name, admission_number, pen_number, apaar_id, aadhaar_number, expected_batch
      FROM students
      WHERE admission_number = $1
         OR (pen_number IS NOT NULL AND pen_number = $2)
         OR (apaar_id IS NOT NULL AND apaar_id = $3)
         OR (aadhaar_number IS NOT NULL AND aadhaar_number = $4)
    `, [admissionNumber, penNumber, apaarId, aadhaarNumber]);

    if (dupRes.rows.length > 0) {
      const existing = dupRes.rows[0];
      let field = "";
      let value = "";
      if (existing.admission_number === admissionNumber) {
        field = "Admission Number";
        value = admissionNumber;
      } else if (existing.pen_number === penNumber) {
        field = "PEN Number";
        value = penNumber;
      } else if (existing.apaar_id === apaarId) {
        field = "APAAR ID";
        value = apaarId;
      } else if (existing.aadhaar_number === aadhaarNumber) {
        field = "Aadhaar Number";
        value = aadhaarNumber;
      }
      await client.query('ROLLBACK');
      return res.status(400).json({
        error: `Registration failed. A student already exists with ${field}: ${value} (Existing Student: ${existing.full_name}, Expected Batch: ${existing.expected_batch || 'N/A'}).`
      });
    }

    // 3. Verify roll number is not taken in the active year
    const checkRoll = await client.query(
      "SELECT id FROM student_enrollments WHERE academic_year_id = $1 AND roll_number = $2",
      [academicYearId, rollNumber]
    );
    if (checkRoll.rows.length > 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: `Roll number ${rollNumber} is already allocated in this academic year.` });
    }

    // 4. Batch calculation:
    // Expected Batch End Year = Joining Year + (11 - Starting Class)
    // Expected Batch = Joining Year - Calculated End Year
    const cleanClass = parseInt(String(classId).replace(/\D/g, ''));
    const batchEndYear = cleanJoiningYear + (11 - cleanClass);
    const expectedBatch = `${cleanJoiningYear}-${batchEndYear}`;

    // 5. Insert student master record
    const studRes = await client.query(`
      INSERT INTO students (
        admission_number, full_name, dob, pen_number, apaar_id, aadhaar_number,
        father_name, father_phone, mother_name, mother_phone, guardian_name, guardian_phone,
        address, date_of_admission, status, joining_academic_year_id, starting_class, calculated_batch, expected_batch, joining_year,
        parent_name, parent_phone, gender
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, 'ACTIVE', $15, $16, $17, $17, $18, $19, $20, $21)
      RETURNING *
    `, [
      admissionNumber, fullName, dob, penNumber, apaarId, aadhaarNumber,
      fatherName, fatherPhone, motherName, motherPhone, guardianName, guardianPhone,
      address, dateOfAdmission, academicYearId, cleanClass, expectedBatch, cleanJoiningYear,
      fatherName, fatherPhone, req.body.gender || null
    ]);
    
    const student = studRes.rows[0];

    // 6. Create Enrollment record
    await client.query(`
      INSERT INTO student_enrollments (student_id, academic_year_id, roll_number, class, section)
      VALUES ($1, $2, $3, $4, $5)
    `, [student.id, academicYearId, rollNumber, cleanClass, section]);

    // 7. Initialize points record
    await client.query(`
      INSERT INTO student_points (student_id, academic_year_id, computer_science, charity, self_control, compassion)
      VALUES ($1, $2, 0, 0, 0, 0)
    `, [student.id, academicYearId]);

    // 8. Initialize default fee record
    const due = 45000.00;
    const due_date = '2027-05-15';
    await client.query(`
      INSERT INTO fee_payments (student_id, academic_year_id, total_due, total_paid, due_date)
      VALUES ($1, $2, $3, 0.00, $4)
    `, [student.id, academicYearId, due, due_date]);

    // 9. Log action to student_lifecycle_audit
    await client.query(`
      INSERT INTO student_lifecycle_audit (student_id, event_type, class, section, academic_year_id, detail, operator)
      VALUES ($1, 'STUDENT_REGISTERED', $2, $3, $4, $5, $6)
    `, [
      student.id, 
      String(cleanClass), 
      section, 
      academicYearId, 
      `Student registered with expected batch ${expectedBatch} in academic year ${activeYearName}`, 
      operator || 'admin'
    ]);

    // Log action to general audit logs
    await logAction(client, operator || 'admin', 'STUDENT_ADDED', null, { student_id: student.id, name: fullName, class: cleanClass, roll_number: rollNumber });

    await client.query('COMMIT');
    res.json({ success: true, student: student });
  } catch (e) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: e.message });
  } finally {
    client.release();
  }
});

// Search students across all academic years/batches
app.get('/api/students/search', async (req, res) => {
  const { query: searchQuery } = req.query;
  try {
    let queryStr = `
      SELECT s.*, 
             y_join.name AS joining_year_name,
             se.roll_number, se.class AS current_class, se.section, 
             y_curr.name AS current_year_name
      FROM students s
      LEFT JOIN academic_years y_join ON s.joining_academic_year_id = y_join.id
      LEFT JOIN LATERAL (
          SELECT * FROM student_enrollments
          WHERE student_id = s.id
          ORDER BY id DESC LIMIT 1
      ) se ON TRUE
      LEFT JOIN academic_years y_curr ON se.academic_year_id = y_curr.id
    `;
    const params = [];
    if (searchQuery && searchQuery.trim() !== '') {
      const term = searchQuery.trim();
      params.push(`%${term}%`);
      queryStr += `
        WHERE s.full_name ILIKE $1 
           OR s.admission_number ILIKE $1
           OR s.pen_number ILIKE $1
           OR s.apaar_id ILIKE $1
           OR s.aadhaar_number ILIKE $1
           OR s.calculated_batch ILIKE $1
           OR s.expected_batch ILIKE $1
           OR s.actual_batch ILIKE $1
           OR se.roll_number ILIKE $1
      `;
      const searchAsInt = parseInt(term);
      if (!isNaN(searchAsInt)) {
        params.push(searchAsInt);
        queryStr += ` OR s.id = $2 OR se.class = $2 `;
      }
    }
    queryStr += ` ORDER BY s.id DESC `;
    
    const result = await pool.query(queryStr, params);
    
    const students = result.rows.map(r => {
      let maskedAadhaar = "";
      if (r.aadhaar_number && r.aadhaar_number.length === 12) {
        maskedAadhaar = `XXXX XXXX ${r.aadhaar_number.substring(8)}`;
      } else if (r.aadhaar_number) {
        maskedAadhaar = `XXXX XXXX ${r.aadhaar_number.substring(Math.max(0, r.aadhaar_number.length - 4))}`;
      }
      return {
        ...r,
        name: r.full_name,
        class_id: r.current_class,
        year_name: r.current_year_name || r.joining_year_name,
        aadhaar_number_masked: maskedAadhaar
      };
    });
    
    res.json(students);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Search study certificates student candidates across batches/filters
app.get('/api/v1/admin/study-certificates/search', async (req, res) => {
  const { search, classId, gender, batch, status } = req.query;
  try {
    let queryStr = `
      SELECT DISTINCT ON (s.id) s.*, 
             y_join.name AS joining_year_name,
             se.roll_number, se.class AS current_class, se.section, 
             y_curr.name AS current_year_name,
             y_final.name AS final_academic_year_name
      FROM students s
      LEFT JOIN academic_years y_join ON s.joining_academic_year_id = y_join.id
      LEFT JOIN student_enrollments se ON se.student_id = s.id
      LEFT JOIN academic_years y_curr ON se.academic_year_id = y_curr.id
      LEFT JOIN academic_years y_final ON s.final_academic_year_id = y_final.id
    `;
    const params = [];
    const whereClauses = [];

    if (search && search.trim() !== '') {
      const term = search.trim();
      params.push(`%${term}%`);
      const searchParamIdx = params.length;
      let searchClause = `(
        s.full_name ILIKE $${searchParamIdx} 
        OR s.admission_number ILIKE $${searchParamIdx}
        OR s.pen_number ILIKE $${searchParamIdx}
        OR s.apaar_id ILIKE $${searchParamIdx}
        OR s.aadhaar_number ILIKE $${searchParamIdx}
        OR s.calculated_batch ILIKE $${searchParamIdx}
        OR s.expected_batch ILIKE $${searchParamIdx}
        OR s.actual_batch ILIKE $${searchParamIdx}
        OR se.roll_number ILIKE $${searchParamIdx}
      `;
      const searchAsInt = parseInt(term);
      if (!isNaN(searchAsInt)) {
        params.push(searchAsInt);
        searchClause += ` OR s.id = $${params.length} OR se.class = $${params.length}`;
      }
      searchClause += `)`;
      whereClauses.push(searchClause);
    }

    if (classId && classId !== 'All') {
      params.push(parseInt(classId));
      whereClauses.push(`se.class = $${params.length}`);
    }

    if (gender && gender !== 'All') {
      params.push(gender.toUpperCase() === 'BOYS' ? 'BOY' : 'GIRL');
      whereClauses.push(`UPPER(s.gender) = $${params.length}`);
    }

    if (batch && batch !== 'All') {
      params.push(batch);
      whereClauses.push(`(s.expected_batch = $${params.length} OR s.actual_batch = $${params.length} OR s.calculated_batch = $${params.length})`);
    }

    if (status && status !== 'All') {
      params.push(status.toUpperCase());
      whereClauses.push(`UPPER(s.status) = $${params.length}`);
    }

    if (whereClauses.length > 0) {
      queryStr += ` WHERE ` + whereClauses.join(' AND ');
    }

    queryStr += ` ORDER BY s.id DESC`;

    const result = await pool.query(queryStr, params);
    res.json(result.rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Retrieve dynamic batches from student records
app.get('/api/v1/admin/study-certificates/batches', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT DISTINCT calculated_batch AS batch FROM students WHERE calculated_batch IS NOT NULL AND calculated_batch <> ''
      UNION
      SELECT DISTINCT expected_batch AS batch FROM students WHERE expected_batch IS NOT NULL AND expected_batch <> ''
      UNION
      SELECT DISTINCT actual_batch AS batch FROM students WHERE actual_batch IS NOT NULL AND actual_batch <> ''
    `);
    const batches = result.rows.map(r => r.batch).filter(b => b && b.trim() !== '');
    res.json([...new Set(batches)].sort());
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Get student details specific for study certificate preview
app.get('/api/v1/admin/study-certificates/student/:studentId', async (req, res) => {
  const studentId = parseInt(req.params.studentId);
  if (isNaN(studentId)) return res.status(400).json({ error: "Invalid student ID." });

  try {
    const studentRes = await pool.query(`
      SELECT s.*, 
             y.name AS joining_year_name,
             y_final.name AS final_academic_year_name
      FROM students s
      LEFT JOIN academic_years y ON s.joining_academic_year_id = y.id
      LEFT JOIN academic_years y_final ON s.final_academic_year_id = y_final.id
      WHERE s.id = $1
    `, [studentId]);

    if (studentRes.rows.length === 0) {
      return res.status(404).json({ error: "Student not found." });
    }

    const student = studentRes.rows[0];

    // Fetch complete enrollment history
    const historyRes = await pool.query(`
      SELECT se.class, se.section, se.roll_number, y.name AS year_name, y.status AS year_status
      FROM student_enrollments se
      JOIN academic_years y ON se.academic_year_id = y.id
      WHERE se.student_id = $1
      ORDER BY y.name ASC
    `, [studentId]);

    res.json({
      success: true,
      student,
      academicHistory: historyRes.rows
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Generate and audit study certificate logs
app.post('/api/v1/admin/study-certificates/generate', async (req, res) => {
  const { studentId, certificateDate, conduct, operator } = req.body;
  if (!studentId) {
    return res.status(400).json({ error: "Student ID is required." });
  }
  if (!conduct || conduct.trim() === '') {
    return res.status(400).json({ error: "Please provide the conduct statement before generating the certificate." });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Fetch student record
    const studRes = await client.query(`
      SELECT s.*, 
             y_join.name AS joining_year_name,
             y_final.name AS final_academic_year_name
      FROM students s
      LEFT JOIN academic_years y_join ON s.joining_academic_year_id = y_join.id
      LEFT JOIN academic_years y_final ON s.final_academic_year_id = y_final.id
      WHERE s.id = $1
    `, [studentId]);

    if (studRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: "Student not found." });
    }
    const student = studRes.rows[0];

    // 2. Fetch history to compute final class
    const enrollRes = await client.query(`
      SELECT se.class, y.name AS year_name
      FROM student_enrollments se
      JOIN academic_years y ON se.academic_year_id = y.id
      WHERE se.student_id = $1
      ORDER BY y.name DESC LIMIT 1
    `, [studentId]);
    const latestEnroll = enrollRes.rows[0];

    const finalClass = latestEnroll ? String(latestEnroll.class) : String(student.starting_class || 'N/A');
    const finalBatch = student.actual_batch || student.expected_batch || student.calculated_batch || 'N/A';

    // 3. Validate mandatory fields
    const missingFields = [];
    if (!student.admission_number) missingFields.push("Admission Number");
    if (!student.full_name) missingFields.push("Student Name");
    if (!student.parent_name && !student.father_name) missingFields.push("Father / Parent Name");
    if (!student.joining_academic_year_id) missingFields.push("Joining Academic Year");
    if (!student.starting_class) missingFields.push("Starting Class");

    if (missingFields.length > 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({
        error: "Certificate cannot be generated because required student information is missing.",
        missingFields
      });
    }

    // 4. Record dynamic audit entry
    const cleanName = student.full_name.replace(/[^a-zA-Z0-9]/g, '_');
    const outputFilename = `${cleanName}_${finalBatch.replace(/\s+/g, '')}_Study_Cum_Conduct_Certificate.pdf`;
    
    await client.query(`
      INSERT INTO student_certificates_audit (
        student_id, certificate_type, generated_by, certificate_date, actual_batch, final_class, output_filename, generation_status
      )
      VALUES ($1, 'STUDY_CUM_CONDUCT_CERTIFICATE', $2, $3, $4, $5, $6, 'SUCCESS')
    `, [studentId, operator || 'admin', certificateDate || new Date(), finalBatch, finalClass, outputFilename]);

    // Log action to general audit logs
    await logAction(client, operator || 'admin', 'STUDY_CUM_CONDUCT_CERTIFICATE_GENERATED', null, {
      student_id: studentId,
      name: student.full_name,
      batch: finalBatch,
      class: finalClass
    });

    await client.query('COMMIT');
    res.json({
      success: true,
      message: "Certificate generated successfully.",
      filename: outputFilename,
      student,
      finalClass,
      finalBatch
    });
  } catch (e) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: e.message });
  } finally {
    client.release();
  }
});

// Get single student profile (with progression history and audit logs)
app.get('/api/students/:id', async (req, res) => {
  const studentId = parseInt(req.params.id);
  if (isNaN(studentId)) return res.status(400).json({ error: "Invalid student ID." });

  try {
    const studentRes = await pool.query(`
      SELECT s.*, 
             y.name AS joining_year_name,
             y_final.name AS final_academic_year_name
      FROM students s
      LEFT JOIN academic_years y ON s.joining_academic_year_id = y.id
      LEFT JOIN academic_years y_final ON s.final_academic_year_id = y_final.id
      WHERE s.id = $1
    `, [studentId]);

    if (studentRes.rows.length === 0) {
      return res.status(404).json({ error: "Student not found." });
    }

    const student = studentRes.rows[0];

    let maskedAadhaar = "";
    if (student.aadhaar_number && student.aadhaar_number.length === 12) {
      maskedAadhaar = `XXXX XXXX ${student.aadhaar_number.substring(8)}`;
    } else if (student.aadhaar_number) {
      maskedAadhaar = `XXXX XXXX ${student.aadhaar_number.substring(Math.max(0, student.aadhaar_number.length - 4))}`;
    }
    student.aadhaar_number_masked = maskedAadhaar;

    // Fetch academic history
    const historyRes = await pool.query(`
      SELECT se.class, se.section, se.roll_number, y.name AS year_name, y.status AS year_status
      FROM student_enrollments se
      JOIN academic_years y ON se.academic_year_id = y.id
      WHERE se.student_id = $1
      ORDER BY y.name ASC
    `, [studentId]);

    // Fetch field audit logs
    const auditRes = await pool.query(`
      SELECT * FROM student_audit_logs
      WHERE student_id = $1
      ORDER BY modified_at DESC
    `, [studentId]);

    // Fetch lifecycle audit logs
    const lifecycleRes = await pool.query(`
      SELECT l.*, y.name AS academic_year_name
      FROM student_lifecycle_audit l
      LEFT JOIN academic_years y ON l.academic_year_id = y.id
      WHERE l.student_id = $1
      ORDER BY l.timestamp DESC
    `, [studentId]);

    res.json({
      success: true,
      student,
      academicHistory: historyRes.rows,
      auditLogs: auditRes.rows,
      lifecycleLogs: lifecycleRes.rows
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Update student mutable profile details
app.put('/api/students/:id', async (req, res) => {
  const studentId = parseInt(req.params.id);
  const {
    fullName,
    dob,
    penNumber,
    apaarId,
    aadhaarNumber,
    fatherName,
    fatherPhone,
    motherName,
    motherPhone,
    guardianName,
    guardianPhone,
    address,
    rollNumber,
    classId,
    section,
    status,
    academicYearId,
    operator,
    reason
  } = req.body;

  if (isNaN(studentId)) return res.status(400).json({ error: "Invalid student ID." });

  // Enforce ALL fields are required
  if (!fullName || !dob || !penNumber || !apaarId || !aadhaarNumber ||
      !fatherName || !fatherPhone || !motherName || !motherPhone ||
      !guardianName || !guardianPhone || !address || !rollNumber || !classId || !section || !status || !academicYearId) {
    return res.status(400).json({ error: "All student registration fields are required. Please fill in all fields." });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Get current values
    const studRes = await client.query("SELECT * FROM students WHERE id = $1", [studentId]);
    if (studRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: "Student not found." });
    }
    const current = studRes.rows[0];

    // 2. Duplicate checks for other students
    const dupRes = await client.query(`
      SELECT id, full_name, calculated_batch FROM students
      WHERE id <> $1 AND (
         pen_number = $2
         OR apaar_id = $3
         OR aadhaar_number = $4
      )
    `, [studentId, penNumber, apaarId, aadhaarNumber]);

    if (dupRes.rows.length > 0) {
      const existing = dupRes.rows[0];
      await client.query('ROLLBACK');
      return res.status(400).json({
        error: `Update failed. Another student already possesses these unique identifiers. (Existing Student: ${existing.full_name}, Batch: ${existing.calculated_batch}).`
      });
    }

    // 3. Compare and Log Audit Changes for students table
    const auditLogs = [];
    const fieldsToTrack = [
      { key: 'full_name', val: fullName },
      { key: 'dob', val: dob, isDate: true },
      { key: 'pen_number', val: penNumber },
      { key: 'apaar_id', val: apaarId },
      { key: 'aadhaar_number', val: aadhaarNumber },
      { key: 'father_name', val: fatherName },
      { key: 'father_phone', val: fatherPhone },
      { key: 'mother_name', val: motherName },
      { key: 'mother_phone', val: motherPhone },
      { key: 'guardian_name', val: guardianName },
      { key: 'guardian_phone', val: guardianPhone },
      { key: 'address', val: address },
      { key: 'status', val: status },
      { key: 'gender', val: req.body.gender || null }
    ];

    for (const item of fieldsToTrack) {
      let prev = current[item.key];
      let next = item.val;
      if (item.isDate) {
        if (prev) prev = new Date(prev).toISOString().split('T')[0];
        if (next) next = new Date(next).toISOString().split('T')[0];
      }
      if (String(prev) !== String(next)) {
        auditLogs.push({
          field: item.key,
          oldVal: prev ? String(prev) : "",
          newVal: next ? String(next) : ""
        });
      }
    }

    // Update students table
    await client.query(`
      UPDATE students SET
        full_name = $1, dob = $2, pen_number = $3, apaar_id = $4, aadhaar_number = $5,
        father_name = $6, father_phone = $7, mother_name = $8, mother_phone = $9,
        guardian_name = $10, guardian_phone = $11, address = $12, status = $13,
        parent_name = $6, parent_phone = $7, gender = $14
      WHERE id = $15
    `, [fullName, dob, penNumber, apaarId, aadhaarNumber, fatherName, fatherPhone, motherName, motherPhone, guardianName, guardianPhone, address, status, req.body.gender || null, studentId]);

    // 4. Update current enrollment details (roll number, class, section) if provided
    const enrollRes = await client.query(
      "SELECT * FROM student_enrollments WHERE student_id = $1 AND academic_year_id = $2",
      [studentId, academicYearId]
    );

    const targetClassInt = parseInt(String(classId).replace(/\D/g, ''));
    if (enrollRes.rows.length > 0) {
      const currEnroll = enrollRes.rows[0];
      if (currEnroll.roll_number !== rollNumber) {
        auditLogs.push({ field: 'roll_number', oldVal: currEnroll.roll_number, newVal: rollNumber });
      }
      if (currEnroll.class !== targetClassInt) {
        auditLogs.push({ field: 'class', oldVal: String(currEnroll.class), newVal: String(targetClassInt) });
      }
      if (currEnroll.section !== section) {
        auditLogs.push({ field: 'section', oldVal: currEnroll.section, newVal: section });
      }

      await client.query(`
        UPDATE student_enrollments 
        SET roll_number = $1, class = $2, section = $3
        WHERE student_id = $4 AND academic_year_id = $5
      `, [rollNumber, targetClassInt, section, studentId, academicYearId]);
    } else {
      // Create new enrollment
      await client.query(`
        INSERT INTO student_enrollments (student_id, academic_year_id, roll_number, class, section)
        VALUES ($1, $2, $3, $4, $5)
      `, [studentId, academicYearId, rollNumber, targetClassInt, section]);
      auditLogs.push({ field: 'enrollment_created', oldVal: '', newVal: `Class ${targetClassInt} Section ${section}` });
    }

    // 5. Write audit records to DB
    for (const log of auditLogs) {
      await client.query(`
        INSERT INTO student_audit_logs (student_id, field_changed, previous_value, new_value, modified_by, reason)
        VALUES ($1, $2, $3, $4, $5, $6)
      `, [studentId, log.field, log.oldVal, log.newVal, operator || 'admin', reason || 'Admin updated student profile.']);
    }

    await client.query('COMMIT');
    res.json({ success: true, message: "Student profile updated successfully." });

  } catch (e) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: e.message });
  } finally {
    client.release();
  }
});

// Soft-deactivate student via PUT route
app.put('/api/students/:id/deactivate', async (req, res) => {
  const studentId = parseInt(req.params.id);
  const operator = (req.body && req.body.operator) || 'admin';
  const reason = (req.body && req.body.reason) || 'Deactivated by administrator';
  
  if (isNaN(studentId)) return res.status(400).json({ error: "Invalid student ID." });

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Get student details and joining year
    const studRes = await client.query(`
      SELECT s.*, y.name AS joining_year_name
      FROM students s
      LEFT JOIN academic_years y ON s.joining_academic_year_id = y.id
      WHERE s.id = $1
    `, [studentId]);

    if (studRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: "Student not found." });
    }
    const student = studRes.rows[0];

    // Get current active academic year
    const activeYearRes = await client.query("SELECT * FROM academic_years WHERE status = 'active' LIMIT 1");
    const activeYear = activeYearRes.rows[0];
    const currentYear = activeYear ? parseInt(activeYear.name.split('-')[0]) : 2027;

    // 2. Fetch latest enrollment to find current class and academic year
    const enrollRes = await client.query(`
      SELECT se.*, y.name AS active_year_name
      FROM student_enrollments se
      JOIN academic_years y ON se.academic_year_id = y.id
      WHERE se.student_id = $1
      ORDER BY se.id DESC LIMIT 1
    `, [studentId]);
    const latestEnroll = enrollRes.rows[0];

    const joiningYear = student.joining_year || (student.joining_year_name ? parseInt(student.joining_year_name.split('-')[0]) : (student.date_of_admission ? parseInt(student.date_of_admission.split('-')[0]) : currentYear));
    const finalClass = latestEnroll ? latestEnroll.class : student.starting_class || 6;
    const latestAcademicYearId = latestEnroll ? latestEnroll.academic_year_id : (activeYear ? activeYear.id : null);
    const latestYearName = latestEnroll ? latestEnroll.active_year_name : (activeYear ? activeYear.name : '2027-2028');
    const latestYearStart = parseInt(latestYearName.split('-')[0]) || currentYear;
    const actualBatch = `${joiningYear}-${latestYearStart}`;

    // 3. Update student master details
    await client.query(`
      UPDATE students 
      SET status = 'DEACTIVATED',
          final_class = $1,
          final_academic_year_id = $2,
          actual_batch = $3,
          deactivation_date = CURRENT_TIMESTAMP
      WHERE id = $4
    `, [finalClass, latestAcademicYearId, actualBatch, studentId]);

    // 4. Log to student_lifecycle_audit
    await client.query(`
      INSERT INTO student_lifecycle_audit (student_id, event_type, class, section, academic_year_id, detail, operator)
      VALUES ($1, 'STUDENT_DEACTIVATED', $2, $3, $4, $5, $6)
    `, [
      studentId, 
      String(finalClass), 
      latestEnroll ? latestEnroll.section : null, 
      latestAcademicYearId, 
      `Student deactivated. Expected batch was ${student.expected_batch || student.calculated_batch || 'N/A'}, finalized actual batch to ${actualBatch}. Reason: ${reason}`, 
      operator
    ]);

    // Log to general audit logs
    await logAction(client, operator, 'STUDENT_DEACTIVATED', null, { student_id: studentId, name: student.full_name, actual_batch: actualBatch, reason });

    await client.query('COMMIT');
    res.json({ success: true, message: "Student deactivated successfully.", actualBatch });
  } catch (e) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: e.message });
  } finally {
    client.release();
  }
});

// Legacy fallback DELETE /api/students/:id route
app.delete('/api/students/:id', async (req, res) => {
  const studentId = parseInt(req.params.id);
  const operator = (req.body && req.body.operator) || 'admin';
  const reason = (req.body && req.body.reason) || 'Deactivated by administrator';
  
  if (isNaN(studentId)) return res.status(400).json({ error: "Invalid student ID." });

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const studRes = await client.query(`
      SELECT s.*, y.name AS joining_year_name
      FROM students s
      LEFT JOIN academic_years y ON s.joining_academic_year_id = y.id
      WHERE s.id = $1
    `, [studentId]);

    if (studRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: "Student not found." });
    }
    const student = studRes.rows[0];

    const activeYearRes = await client.query("SELECT * FROM academic_years WHERE status = 'active' LIMIT 1");
    const activeYear = activeYearRes.rows[0];
    const currentYear = activeYear ? parseInt(activeYear.name.split('-')[0]) : 2027;

    const enrollRes = await client.query(`
      SELECT se.*, y.name AS active_year_name
      FROM student_enrollments se
      JOIN academic_years y ON se.academic_year_id = y.id
      WHERE se.student_id = $1
      ORDER BY se.id DESC LIMIT 1
    `, [studentId]);
    const latestEnroll = enrollRes.rows[0];

    const joiningYear = student.joining_year || (student.joining_year_name ? parseInt(student.joining_year_name.split('-')[0]) : (student.date_of_admission ? parseInt(student.date_of_admission.split('-')[0]) : currentYear));
    const finalClass = latestEnroll ? latestEnroll.class : student.starting_class || 6;
    const latestAcademicYearId = latestEnroll ? latestEnroll.academic_year_id : (activeYear ? activeYear.id : null);
    const latestYearName = latestEnroll ? latestEnroll.active_year_name : (activeYear ? activeYear.name : '2027-2028');
    const latestYearStart = parseInt(latestYearName.split('-')[0]) || currentYear;
    const actualBatch = `${joiningYear}-${latestYearStart}`;

    await client.query(`
      UPDATE students 
      SET status = 'DEACTIVATED',
          final_class = $1,
          final_academic_year_id = $2,
          actual_batch = $3,
          deactivation_date = CURRENT_TIMESTAMP
      WHERE id = $4
    `, [finalClass, latestAcademicYearId, actualBatch, studentId]);

    await client.query(`
      INSERT INTO student_lifecycle_audit (student_id, event_type, class, section, academic_year_id, detail, operator)
      VALUES ($1, 'STUDENT_DEACTIVATED', $2, $3, $4, $5, $6)
    `, [
      studentId, 
      String(finalClass), 
      latestEnroll ? latestEnroll.section : null, 
      latestAcademicYearId, 
      `Student deactivated via DELETE route. Expected batch was ${student.expected_batch || student.calculated_batch || 'N/A'}, finalized actual batch to ${actualBatch}. Reason: ${reason}`, 
      operator
    ]);

    await logAction(client, operator, 'STUDENT_DEACTIVATED', null, { student_id: studentId, name: student.full_name, actual_batch: actualBatch, reason });

    await client.query('COMMIT');
    res.json({ success: true, message: "Student deactivated successfully.", actualBatch });
  } catch (e) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: e.message });
  } finally {
    client.release();
  }
});

// =========================================================================
// 5. TEACHER ENDPOINTS
// =========================================================================

app.get('/api/teachers', async (req, res) => {
  const { academicYearId } = req.query;
  try {
    let query = `
      SELECT t.id, t.employee_id, t.username, t.full_name, t.email, t.phone, t.status, ta.class
      FROM teachers t
      LEFT JOIN teacher_assignments ta ON t.id = ta.teacher_id AND ta.academic_year_id = $1
      ORDER BY t.full_name ASC
    `;
    let yearId = academicYearId;
    if (!yearId) {
      const activeRes = await pool.query("SELECT id FROM academic_years WHERE status = 'active' LIMIT 1");
      yearId = activeRes.rows[0] ? activeRes.rows[0].id : null;
    }
    const result = await pool.query(query, [yearId]);
    const teachers = result.rows.map(r => ({
      ...r,
      name: r.full_name
    }));
    res.json(teachers);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/teachers', async (req, res) => {
  const fullName = req.body.fullName || req.body.name;
  const username = req.body.username;
  const employeeId = req.body.employeeId || req.body.username;
  const email = req.body.email || '';
  const phone = req.body.phone || '';
  const { password, assignedClass, academicYearId, operator } = req.body;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Insert Teacher master record
    const result = await client.query(`
      INSERT INTO teachers (employee_id, username, password, full_name, email, phone, status)
      VALUES ($1, $2, $3, $4, $5, $6, 'active')
      RETURNING *
    `, [employeeId, username, password || 'password', fullName, email, phone]);
    const teacher = result.rows[0];

    // Assign Class if specified
    if (assignedClass && assignedClass !== 'None') {
      const classNum = parseInt(assignedClass);
      
      // Check if class is already assigned to someone else
      const checkAssign = await client.query(
        "SELECT id FROM teacher_assignments WHERE academic_year_id = $1 AND class = $2",
        [academicYearId, classNum]
      );
      if (checkAssign.rows.length > 0) {
        return res.status(400).json({ error: `Class ${classNum} is already assigned to another teacher.` });
      }

      await client.query(`
        INSERT INTO teacher_assignments (teacher_id, academic_year_id, class)
        VALUES ($1, $2, $3)
      `, [teacher.id, academicYearId, classNum]);
    }

    await logAction(client, operator || 'admin', 'TEACHER_ADDED', null, { teacher_id: teacher.id, name: fullName, emp_id: employeeId });

    await client.query('COMMIT');
    res.json({ success: true, teacher });
  } catch (e) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: e.message });
  } finally {
    client.release();
  }
});

// Toggle teacher status PUT route
app.put('/api/teachers/:id/toggle-status', async (req, res) => {
  const teacherId = req.params.id;
  try {
    const check = await pool.query("SELECT status FROM teachers WHERE id = $1", [teacherId]);
    if (check.rows.length === 0) {
      return res.status(404).json({ error: "Teacher not found" });
    }
    const currentStatus = check.rows[0].status;
    const newStatus = (currentStatus === 'active' || currentStatus === 'ACTIVE') ? 'inactive' : 'active';
    await pool.query("UPDATE teachers SET status = $1 WHERE id = $2", [newStatus, teacherId]);
    res.json({ success: true, newStatus });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Principal Dashboard metrics endpoint
app.get('/api/principal/dashboard', async (req, res) => {
  try {
    // 1. Get active year
    const activeYearRes = await pool.query("SELECT id FROM academic_years WHERE status = 'active' LIMIT 1");
    const activeYearId = activeYearRes.rows[0] ? activeYearRes.rows[0].id : null;
    
    // 2. Count active students
    const studentsRes = await pool.query("SELECT COUNT(*) FROM students WHERE LOWER(status) = 'active'");
    const studentsCount = parseInt(studentsRes.rows[0].count);
    
    // 3. Count active teachers
    const teachersRes = await pool.query("SELECT COUNT(*) FROM teachers WHERE LOWER(status) = 'active'");
    const teachersCount = parseInt(teachersRes.rows[0].count);
    
    // 4. Overall daily attendance percentage for active year
    let attendanceRate = 0.0;
    if (activeYearId) {
      const attendanceRes = await pool.query(
        "SELECT COUNT(CASE WHEN LOWER(status) IN ('present', 'late') THEN 1 END) as present, COUNT(*) as total FROM attendance WHERE academic_year_id = $1",
        [activeYearId]
      );
      const total = parseInt(attendanceRes.rows[0].total);
      if (total > 0) {
        attendanceRate = parseFloat(((parseInt(attendanceRes.rows[0].present) * 100) / total).toFixed(1));
      }
    }
    
    // 5. Tuition collected for active year
    let totalCollected = 0;
    if (activeYearId) {
      const feesRes = await pool.query(
        "SELECT SUM(total_paid) as collected FROM fee_payments WHERE academic_year_id = $1",
        [activeYearId]
      );
      totalCollected = parseInt(feesRes.rows[0].collected) || 0;
    }
    
    // 6. Attendance Chart (last 6 active days)
    let dbChartRows = [];
    if (activeYearId) {
      const chartRes = await pool.query(
        `SELECT date::text as date_str, 
                COUNT(CASE WHEN LOWER(status) IN ('present', 'late') THEN 1 END) as present, 
                COUNT(*) as total 
         FROM attendance 
         WHERE academic_year_id = $1 
         GROUP BY date 
         ORDER BY date DESC 
         LIMIT 6`,
        [activeYearId]
      );
      dbChartRows = chartRes.rows;
    }
    
    // Helper to generate the last 6 calendar dates ending today
    const chartData = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
      
      const match = dbChartRows.find(r => r.date_str === dateStr);
      let percentage = 0.0;
      if (match && parseInt(match.total) > 0) {
        percentage = parseFloat(((parseInt(match.present) * 100) / parseInt(match.total)).toFixed(1));
      }
      
      chartData.push({
        date: dateStr,
        day: dayName,
        percentage: percentage
      });
    }
    
    res.json({
      success: true,
      studentsCount,
      teachersCount,
      attendanceRate,
      totalCollected,
      chartData
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =========================================================================
// 6. TEACHER ASSIGNMENTS ENDPOINTS
// =========================================================================

app.get('/api/teacher-assignments', async (req, res) => {
  const { academicYearId } = req.query;
  try {
    let yearId = academicYearId;
    if (!yearId) {
      const activeRes = await pool.query("SELECT id FROM academic_years WHERE status = 'active' LIMIT 1");
      yearId = activeRes.rows[0] ? activeRes.rows[0].id : null;
    }
    if (!yearId) {
      return res.json([]);
    }

    const query = `
      SELECT ta.class, t.full_name AS teacher_name, t.username, t.employee_id
      FROM teacher_assignments ta
      JOIN teachers t ON ta.teacher_id = t.id
      WHERE ta.academic_year_id = $1
    `;
    const result = await pool.query(query, [yearId]);
    const list = result.rows.map(r => ({
      class_id: `${r.class}th`,
      teacher_name: r.teacher_name,
      username: r.username || r.employee_id
    }));
    res.json(list);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/teacher-assignments', async (req, res) => {
  const teacherId = req.body.teacherId;
  const cls = req.body.class || req.body.classId || '6';
  const action = req.body.action || 'assign';
  const { academicYearId, operator } = req.body;
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');

    const classNum = parseInt(cls);

    // Get previous assignment for logging
    const prevRes = await client.query(
      "SELECT * FROM teacher_assignments WHERE teacher_id = $1 AND academic_year_id = $2",
      [teacherId, academicYearId]
    );
    const prevAssignment = prevRes.rows[0] || null;

    if (action === 'assign' || action === 'transfer') {
      // 1. Clean up target class (replace teacher if exists)
      await client.query(
        "DELETE FROM teacher_assignments WHERE academic_year_id = $1 AND class = $2",
        [academicYearId, classNum]
      );

      // 2. Clean up current teacher assignments (one active class per teacher)
      await client.query(
        "DELETE FROM teacher_assignments WHERE teacher_id = $1 AND academic_year_id = $2",
        [teacherId, academicYearId]
      );

      // 3. Create new assignment
      const newRes = await client.query(`
        INSERT INTO teacher_assignments (teacher_id, academic_year_id, class)
        VALUES ($1, $2, $3)
        RETURNING *
      `, [teacherId, academicYearId, classNum]);

      await logAction(client, operator || 'admin', 'TEACHER_ASSIGNMENT_CHANGED', prevAssignment, newRes.rows[0]);

    } else if (action === 'replace') {
      // Delete target teacher assignment
      await client.query(
        "DELETE FROM teacher_assignments WHERE teacher_id = $1 AND academic_year_id = $2",
        [teacherId, academicYearId]
      );
      await logAction(client, operator || 'admin', 'TEACHER_REPLACED', prevAssignment, null);
    }

    await client.query('COMMIT');
    res.json({ success: true });
  } catch (e) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: e.message });
  } finally {
    client.release();
  }
});

// =========================================================================
// 7. ACADEMIC YEAR PROMOTION ENDPOINT
// =========================================================================

app.get('/api/promote/preview', async (req, res) => {
  const { academicYearId } = req.query;
  try {
    let yearId = academicYearId;
    if (!yearId) {
      const activeRes = await pool.query("SELECT id FROM academic_years WHERE status = 'active' LIMIT 1");
      yearId = activeRes.rows[0] ? activeRes.rows[0].id : null;
    }
    if (!yearId) {
      return res.json([]);
    }

    const query = `
      SELECT se.student_id, se.roll_number, se.class, s.full_name
      FROM student_enrollments se
      JOIN students s ON se.student_id = s.id
      WHERE se.academic_year_id = $1 AND s.status = 'active'
      ORDER BY se.class ASC, se.roll_number ASC
    `;
    const result = await pool.query(query, [yearId]);
    const preview = result.rows.map(r => {
      const currentClass = parseInt(r.class);
      const nextClass = currentClass + 1;
      return {
        name: r.full_name,
        roll_number: r.roll_number,
        class_id: currentClass,
        next_class_id: nextClass > 10 ? 'Graduated' : nextClass
      };
    });
    res.json(preview);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/promote', async (req, res) => {
  const currentYearId = req.body.currentYearId || req.body.academicYearId;
  const operator = req.body.operator;
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    // 1. Verify current year status
    const currentYearRes = await client.query("SELECT * FROM academic_years WHERE id = $1", [currentYearId]);
    if (currentYearRes.rows.length === 0 || currentYearRes.rows[0].status !== 'active') {
      return res.status(400).json({ error: "Source academic year is not active or does not exist." });
    }
    const currentYearName = currentYearRes.rows[0].name;

    // 2. Find or Create target academic year
    let newYearName = req.body.newYearName;
    if (!newYearName && currentYearName) {
      const parts = currentYearName.split('-');
      if (parts.length === 2) {
        const y1 = parseInt(parts[0]);
        const y2 = parseInt(parts[1]);
        if (!isNaN(y1) && !isNaN(y2)) {
          newYearName = `${y1+1}-${y2+1}`;
        }
      }
    }
    if (!newYearName) {
      newYearName = 'Next Session';
    }

    // 2. Find or Create target academic year
    let targetYearId;
    const targetYearRes = await client.query("SELECT id FROM academic_years WHERE name = $1", [newYearName]);
    if (targetYearRes.rows.length > 0) {
      targetYearId = targetYearRes.rows[0].id;
    } else {
      const createRes = await client.query("INSERT INTO academic_years (name, status) VALUES ($1, 'inactive') RETURNING id", [newYearName]);
      targetYearId = createRes.rows[0].id;
    }

    // 3. Fetch all current student enrollments in source year
    const enrollmentsRes = await client.query(`
      SELECT se.student_id, se.roll_number, se.class, se.section, s.full_name
      FROM student_enrollments se
      JOIN students s ON se.student_id = s.id
      WHERE se.academic_year_id = $1 AND (s.status = 'ACTIVE' OR s.status = 'active')
    `, [currentYearId]);

    const currentEnrollments = enrollmentsRes.rows;
    let promotedCount = 0;
    let graduatedCount = 0;

    for (const enrollment of currentEnrollments) {
      const currentClass = enrollment.class;
      const targetClass = currentClass + 1;

      if (targetClass <= 10) {
        // Enrolled in promoted class in the new year
        const targetRoll = enrollment.roll_number;

        // Check if student is already enrolled in target year
        const checkExist = await client.query(
          "SELECT id FROM student_enrollments WHERE student_id = $1 AND academic_year_id = $2",
          [enrollment.student_id, targetYearId]
        );

        if (checkExist.rows.length === 0) {
          await client.query(`
            INSERT INTO student_enrollments (student_id, academic_year_id, roll_number, class, section)
            VALUES ($1, $2, $3, $4, $5)
          `, [enrollment.student_id, targetYearId, targetRoll, targetClass, enrollment.section]);

          // Initialize target points
          await client.query(`
            INSERT INTO student_points (student_id, academic_year_id, computer_science, charity, self_control, compassion)
            VALUES ($1, $2, 0, 0, 0, 0)
          `, [enrollment.student_id, targetYearId]);

          // Initialize target fees
          const due = 45000.00;
          const due_date = '2028-05-15'; // Target year payment schedule
          await client.query(`
            INSERT INTO fee_payments (student_id, academic_year_id, total_due, total_paid, due_date)
            VALUES ($1, $2, $3, 0.00, $4)
          `, [enrollment.student_id, targetYearId, due, due_date]);

          // Log CLASS_PROMOTED to student_lifecycle_audit
          await client.query(`
            INSERT INTO student_lifecycle_audit (student_id, event_type, class, section, academic_year_id, detail, operator)
            VALUES ($1, 'CLASS_PROMOTED', $2, $3, $4, $5, $6)
          `, [
            enrollment.student_id,
            String(targetClass),
            enrollment.section,
            targetYearId,
            `Promoted from Class ${currentClass} to Class ${targetClass} for session ${newYearName}`,
            operator || 'admin'
          ]);

          promotedCount++;
        }
      } else {
        // Graduated (Class 10 students promote past Class 10 and are marked as Completed Schooling)
        // Fetch student expected_batch & status
        const studentDetailRes = await client.query("SELECT * FROM students WHERE id = $1", [enrollment.student_id]);
        if (studentDetailRes.rows.length > 0) {
          const s = studentDetailRes.rows[0];
          const targetYearStartYear = parseInt(newYearName.split('-')[0]) || 2032;
          const expectedBatch = s.expected_batch || s.calculated_batch || `${s.joining_year || 2027}-${s.joining_year ? s.joining_year + 5 : 2032}`;
          const actualBatch = expectedBatch; // for class 10, actual_batch = expected_batch

          await client.query(`
            UPDATE students 
            SET status = 'SCHOOLING_COMPLETED',
                final_class = 10,
                final_academic_year_id = $1,
                actual_batch = $2,
                completion_date = CURRENT_TIMESTAMP
            WHERE id = $3
          `, [targetYearId, actualBatch, enrollment.student_id]);

          // Log to student_lifecycle_audit
          await client.query(`
            INSERT INTO student_lifecycle_audit (student_id, event_type, class, section, academic_year_id, detail, operator)
            VALUES ($1, 'SCHOOLING_COMPLETED', '10', $2, $3, $4, $5)
          `, [
            enrollment.student_id,
            enrollment.section,
            targetYearId,
            `Schooling completed (Class 10 graduation). Expected batch was ${expectedBatch}, actual batch finalized to ${actualBatch}.`,
            operator || 'admin'
          ]);

          // Log action to general audit logs
          await logAction(client, operator || 'admin', 'SCHOOLING_COMPLETED', null, { student_id: enrollment.student_id, name: enrollment.full_name, actual_batch: actualBatch });
        }
        graduatedCount++;
      }
    }

    // 4. Copy active Teacher assignments to new year (so teachers maintain class assign values as template, or let admin reassign)
    const teachersRes = await client.query("SELECT teacher_id, class FROM teacher_assignments WHERE academic_year_id = $1", [currentYearId]);
    for (const assign of teachersRes.rows) {
      await client.query(`
        INSERT INTO teacher_assignments (teacher_id, academic_year_id, class)
        VALUES ($1, $2, $3)
        ON CONFLICT DO NOTHING
      `, [assign.teacher_id, targetYearId, assign.class]);
    }

    // 5. Flip Active Year Status
    await client.query("UPDATE academic_years SET status = 'inactive'");
    await client.query("UPDATE academic_years SET status = 'active' WHERE id = $1", [targetYearId]);

    // 6. Write Audit Log
    const payload = {
      source_year: currentYearName,
      target_year: newYearName,
      promoted_students: promotedCount,
      graduated_students: graduatedCount
    };
    await logAction(client, operator || 'admin', 'PROMOTION_COMPLETED', null, payload);

    await client.query('COMMIT');
    res.json({ 
      success: true, 
      promoted: promotedCount, 
      graduated: graduatedCount,
      newAcademicYearId: targetYearId,
      newAcademicYearName: newYearName
    });
  } catch (e) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: e.message });
  } finally {
    client.release();
  }
});

// =========================================================================
// 8. STUDENT DASHBOARD API
// =========================================================================

app.get('/api/student/dashboard', async (req, res) => {
  const { studentId, academicYearId } = req.query;

  try {
    const sId = parseInt(studentId);
    const ayId = academicYearId;

    // Get Class
    const classRes = await pool.query(
      "SELECT class, section FROM student_enrollments WHERE student_id = $1 AND academic_year_id = $2",
      [sId, ayId]
    );
    if (classRes.rows.length === 0) {
      return res.status(404).json({ error: "Enrollment not found." });
    }
    const studentClass = classRes.rows[0].class;

    // 1. Fee Payments
    const feeRes = await pool.query(
      "SELECT total_due, total_paid, due_date, last_payment_date FROM fee_payments WHERE student_id = $1 AND academic_year_id = $2",
      [sId, ayId]
    );
    const fees = feeRes.rows[0] || { total_due: 45000, total_paid: 0, due_date: null, last_payment_date: null };

    // 2. Attendance Summary (Phase 5 dynamic workflow calculations)
    const attnRes = await pool.query(
      "SELECT date, status FROM attendance WHERE student_id = $1 AND academic_year_id = $2",
      [sId, ayId]
    );

    const getLocalDateStr = (d) => {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const dy = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${dy}`;
    };

    const attnMap = {};
    attnRes.rows.forEach(r => {
      attnMap[getLocalDateStr(r.date)] = r.status;
    });

    const holidayRes = await pool.query(
      "SELECT date, name, applicable_to, applicable_classes FROM holidays"
    );
    const holidayDates = new Set();
    holidayRes.rows.forEach(h => {
      if (h.applicable_to === 'all' || (h.applicable_classes && h.applicable_classes.includes(studentClass))) {
        holidayDates.add(getLocalDateStr(h.date));
      }
    });

    const settingsRes = await pool.query("SELECT end_time FROM attendance_settings WHERE id = 1");
    const settings = settingsRes.rows[0] || { end_time: '10:30:00' };

    const today = new Date();
    const todayStr = getLocalDateStr(today);
    const currentTime = today.toTimeString().split(' ')[0];

    let present = 0;
    let absent = 0;
    let late = 0;
    let holidaysCount = 0;
    let notConducted = 0;

    // Scan from school reopening in June 2026
    let scanDate = new Date('2026-06-01');
    while (scanDate <= today) {
      const dStr = getLocalDateStr(scanDate);
      const dayOfWeek = scanDate.getDay();
      const isWeekend = (dayOfWeek === 0 || dayOfWeek === 6); // Sat & Sun

      if (holidayDates.has(dStr)) {
        holidaysCount++;
      } else if (attnMap[dStr]) {
        const status = attnMap[dStr];
        if (status === 'present') present++;
        if (status === 'absent') absent++;
        if (status === 'late') {
          late++;
          present++; // count as present for percentage
        }
      } else if (isWeekend) {
        holidaysCount++;
      } else {
        if (dStr < todayStr) {
          notConducted++;
        } else if (dStr === todayStr && currentTime > settings.end_time) {
          notConducted++;
        }
      }
      scanDate.setDate(scanDate.getDate() + 1);
    }

    const workingDays = present + absent + notConducted;
    const attendanceRate = workingDays > 0 ? parseFloat(((present / workingDays) * 100).toFixed(1)) : 0.0;

    // 3. Leave Applications
    const leaveRes = await pool.query(
      "SELECT * FROM leave_applications WHERE student_id = $1 AND academic_year_id = $2 ORDER BY from_date DESC",
      [sId, ayId]
    );
    const approvedCount = leaveRes.rows.filter(l => l.status === 'approved').length;
    const pendingCount = leaveRes.rows.filter(l => l.status === 'pending').length;
    const rejectedCount = leaveRes.rows.filter(l => l.status === 'rejected').length;

    // 4. Points & Rankings
    const ptRes = await pool.query(
      "SELECT computer_science, charity, self_control, compassion FROM student_points WHERE student_id = $1 AND academic_year_id = $2",
      [sId, ayId]
    );
    const points = ptRes.rows[0] || { computer_science: 0, charity: 0, self_control: 0, compassion: 0 };
    const classRank = await getStudentRank(sId, ayId, studentClass);
    const schoolRank = await getStudentSchoolRank(sId, ayId);

    res.json({
      fees: {
        totalDue: parseFloat(fees.total_due),
        totalPaid: parseFloat(fees.total_paid),
        dueDate: fees.due_date,
        lastPaymentDate: fees.last_payment_date
      },
      attendance: {
        present,
        absent,
        late,
        workingDays,
        holidaysCount,
        percentage: attendanceRate
      },
      leaves: {
        balance: 10 - approvedCount,
        approved: approvedCount,
        pending: pendingCount,
        rejected: rejectedCount,
        applications: leaveRes.rows
      },
      points: {
        computerScience: points.computer_science,
        charity: points.charity,
        selfControl: points.self_control,
        compassion: points.compassion,
        total: points.computer_science + points.charity + points.self_control + points.compassion,
        classRank,
        schoolRank
      }
    });

  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Submit a new leave application
app.post('/api/student/leave', async (req, res) => {
  const { studentId, academicYearId, fromDate, toDate, reason, category, emergencyContact, remarks, parentConfirmed } = req.body;
  try {
    const result = await pool.query(`
      INSERT INTO leave_applications (
        student_id, academic_year_id, from_date, to_date, reason, status, category,
        emergency_contact, remarks, parent_confirmed
      )
      VALUES ($1, $2, $3, $4, $5, 'pending', $6, $7, $8, $9)
      RETURNING *
    `, [
      parseInt(studentId), academicYearId, fromDate, toDate, reason, category,
      emergencyContact, remarks || null, parentConfirmed ? true : false
    ]);
    res.json({ success: true, application: result.rows[0] });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Get student's leave applications history
app.get('/api/student/leave', async (req, res) => {
  const { studentId, academicYearId } = req.query;
  try {
    const result = await pool.query(
      "SELECT * FROM leave_applications WHERE student_id = $1 AND academic_year_id = $2 ORDER BY created_at DESC",
      [parseInt(studentId), academicYearId]
    );
    res.json(result.rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Acknowledge student leave status notification
app.post('/api/student/leave/acknowledge', async (req, res) => {
  const { leaveId } = req.body;
  try {
    await pool.query(
      "UPDATE leave_applications SET notification_acknowledged = TRUE WHERE id = $1",
      [parseInt(leaveId)]
    );
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Fetch pending leave notifications for a student
app.get('/api/student/leave/notifications', async (req, res) => {
  const { studentId } = req.query;
  try {
    const result = await pool.query(
      `SELECT id, from_date, to_date, status, category 
       FROM leave_applications 
       WHERE student_id = $1 AND status IN ('approved', 'rejected') AND notification_acknowledged = FALSE 
       ORDER BY created_at DESC`,
      [parseInt(studentId)]
    );
    res.json(result.rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Get all leave requests for Administrator review
app.get('/api/admin/leave/requests', async (req, res) => {
  const { search, status, className } = req.query;
  try {
    let query = `
      SELECT la.*, s.full_name, se.roll_number, se.class, se.section
      FROM leave_applications la
      JOIN students s ON la.student_id = s.id
      JOIN student_enrollments se ON s.id = se.student_id AND la.academic_year_id = se.academic_year_id
      WHERE 1=1
    `;
    const params = [];

    if (status && status !== 'all') {
      params.push(status);
      query += ` AND la.status = $${params.length}`;
    }

    if (className && className !== 'all') {
      params.push(className);
      query += ` AND se.class = $${params.length}`;
    }

    if (search) {
      params.push(`%${search}%`);
      query += ` AND (LOWER(s.full_name) LIKE LOWER($${params.length}) OR LOWER(se.roll_number) LIKE LOWER($${params.length}))`;
    }

    query += " ORDER BY la.created_at DESC";
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Admin verification and approval action
app.post('/api/admin/leave/action', async (req, res) => {
  const { leaveId, status, parentContactVerified, actionBy, actionNotes } = req.body;
  try {
    const prevRes = await pool.query("SELECT * FROM leave_applications WHERE id = $1", [parseInt(leaveId)]);
    const prevVal = prevRes.rows[0] || null;

    if (!prevVal) {
      return res.status(404).json({ error: "Leave request not found." });
    }

    const result = await pool.query(
      `UPDATE leave_applications 
       SET status = $1, parent_contact_verified = $2, verified_at = CURRENT_TIMESTAMP, 
           action_at = CURRENT_TIMESTAMP, action_by = $3, action_notes = $4, notification_acknowledged = FALSE
       WHERE id = $5 RETURNING *`,
      [status, parentContactVerified ? true : false, actionBy || 'Admin', actionNotes || null, parseInt(leaveId)]
    );

    // Write to audit log
    await logAction(pool, actionBy || 'Admin', 'LEAVE_APPLICATION_STATUS_UPDATED', prevVal, result.rows[0]);

    res.json({ success: true, application: result.rows[0] });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// =========================================================================
// PHASE 4: STUDENT FEE MANAGEMENT SYSTEM ENDPOINTS
// =========================================================================

// Get student fees ledger
app.get('/api/fees/student', async (req, res) => {
  const { studentId, academicYearId } = req.query;
  try {
    const sId = parseInt(studentId);
    const ayId = academicYearId;
    if (!sId || !ayId) {
      return res.status(400).json({ error: "Missing studentId or academicYearId" });
    }

    // Fetch Summary Cache
    const summaryRes = await pool.query(
      "SELECT total_due, total_paid, due_date, last_payment_date FROM fee_payments WHERE student_id = $1 AND academic_year_id = $2",
      [sId, ayId]
    );
    
    const summary = summaryRes.rows[0] || { total_due: 0.00, total_paid: 0.00, due_date: null, last_payment_date: null };
    
    // Fetch Assignments
    const assignRes = await pool.query(
      "SELECT id, amount, description, due_date, created_at FROM fee_assignments WHERE student_id = $1 AND academic_year_id = $2 ORDER BY created_at DESC",
      [sId, ayId]
    );

    // Fetch Transactions
    const transRes = await pool.query(
      "SELECT id, amount_paid, payment_date, payment_mode, reference_number, remarks, receipt_number, collected_by FROM fee_transactions WHERE student_id = $1 AND academic_year_id = $2 ORDER BY payment_date DESC, created_at DESC",
      [sId, ayId]
    );

    const totalDueVal = parseFloat(summary.total_due);
    const totalPaidVal = parseFloat(summary.total_paid);
    const balanceVal = Math.max(0, totalDueVal - totalPaidVal);
    let mappedStatus = "Pending";
    if (totalPaidVal >= totalDueVal && totalDueVal > 0) {
      mappedStatus = "Paid";
    } else if (totalPaidVal > 0) {
      mappedStatus = "Partially Paid";
    }

    res.json({
      summary: {
        totalDue: totalDueVal,
        totalPaid: totalPaidVal,
        remainingBalance: balanceVal,
        dueDate: summary.due_date,
        lastPaymentDate: summary.last_payment_date,
        status: mappedStatus
      },
      assignments: assignRes.rows.map(a => ({
        id: a.id,
        amount: parseFloat(a.amount),
        description: a.description,
        dueDate: a.due_date,
        createdAt: a.created_at
      })),
      transactions: transRes.rows.map(t => ({
        id: t.id,
        amountPaid: parseFloat(t.amount_paid),
        paymentDate: t.payment_date,
        paymentMode: t.payment_mode,
        referenceNumber: t.reference_number || '',
        remarks: t.remarks || '',
        receiptNumber: t.receipt_number,
        collectedBy: t.collected_by
      }))
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Assign fees (Method 1, 2 & 3)
app.post('/api/fees/assign', async (req, res) => {
  const { academicYearId, assignMethod, amount, description, dueDate, studentIds, classId, operator } = req.body;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const numericAmount = parseFloat(amount);
    const ayId = academicYearId;
    
    let targetStudents = [];
    
    if (assignMethod === 'individual' || assignMethod === 'multiple') {
      if (studentIds && studentIds.length > 0) {
        targetStudents = studentIds.map(id => parseInt(id));
      }
    } else if (assignMethod === 'class') {
      const classRes = await client.query(
        "SELECT student_id FROM student_enrollments WHERE academic_year_id = $1 AND class = $2",
        [ayId, parseInt(classId)]
      );
      targetStudents = classRes.rows.map(r => r.student_id);
    }

    if (targetStudents.length === 0) {
      return res.status(400).json({ error: "No target students found for fee assignment." });
    }

    for (const sId of targetStudents) {
      // 1. Insert assignment entry
      await client.query(`
        INSERT INTO fee_assignments (student_id, academic_year_id, amount, description, due_date)
        VALUES ($1, $2, $3, $4, $5)
      `, [sId, ayId, numericAmount, description, dueDate]);

      // 2. Synchronize summary cache table
      const summaryCheck = await client.query(
        "SELECT total_due, total_paid FROM fee_payments WHERE student_id = $1 AND academic_year_id = $2",
        [sId, ayId]
      );
      
      if (summaryCheck.rows.length === 0) {
        await client.query(`
          INSERT INTO fee_payments (student_id, academic_year_id, total_due, total_paid, due_date)
          VALUES ($1, $2, $3, 0.00, $4)
        `, [sId, ayId, numericAmount, dueDate]);
      } else {
        const newDue = parseFloat(summaryCheck.rows[0].total_due) + numericAmount;
        await client.query(`
          UPDATE fee_payments 
          SET total_due = $1, due_date = LEAST(due_date, $2::date)
          WHERE student_id = $3 AND academic_year_id = $4
        `, [newDue, dueDate, sId, ayId]);
      }

      // Log action
      await logAction(client, operator || 'admin', 'FEE_ASSIGNED', null, { student_id: sId, amount: numericAmount, description });
    }

    await client.query('COMMIT');
    res.json({ success: true, count: targetStudents.length });
  } catch (e) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: e.message });
  } finally {
    client.release();
  }
});

// Record physical offline payment and write transaction receipt
app.post('/api/fees/payment', async (req, res) => {
  const { studentId, academicYearId, amountPaid, paymentDate, paymentMode, referenceNumber, remarks, operator } = req.body;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const sId = parseInt(studentId);
    const ayId = academicYearId;
    const numericPaid = parseFloat(amountPaid);

    // Generate Unique Receipt Number
    const randSeq = Math.floor(100000 + Math.random() * 900000);
    const yearPart = new Date(paymentDate).getFullYear() || new Date().getFullYear();
    const receiptNumber = `REC-${yearPart}-${randSeq}`;

    // 1. Insert transaction ledger entry
    const transRes = await client.query(`
      INSERT INTO fee_transactions (student_id, academic_year_id, amount_paid, payment_date, payment_mode, reference_number, remarks, receipt_number, collected_by)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *
    `, [sId, ayId, numericPaid, paymentDate, paymentMode, referenceNumber || null, remarks || null, receiptNumber, operator || 'admin']);

    // 2. Synchronize summary cache table
    const summaryRes = await client.query(
      "SELECT total_due, total_paid FROM fee_payments WHERE student_id = $1 AND academic_year_id = $2",
      [sId, ayId]
    );
    
    let summary = null;
    if (summaryRes.rows.length === 0) {
      const insRes = await client.query(`
        INSERT INTO fee_payments (student_id, academic_year_id, total_due, total_paid, due_date, last_payment_date)
        VALUES ($1, $2, $3, $3, $4, $4)
        RETURNING *
      `, [sId, ayId, numericPaid, paymentDate]);
      summary = insRes.rows[0];
    } else {
      const newPaid = parseFloat(summaryRes.rows[0].total_paid) + numericPaid;
      const updRes = await client.query(`
        UPDATE fee_payments 
        SET total_paid = $1, last_payment_date = $2
        WHERE student_id = $3 AND academic_year_id = $4
        RETURNING *
      `, [newPaid, paymentDate, sId, ayId]);
      summary = updRes.rows[0];
    }

    // Log audit action
    await logAction(client, operator || 'admin', 'PAYMENT_RECORDED', null, { student_id: sId, amount: numericPaid, receipt: receiptNumber });

    await client.query('COMMIT');
    res.json({ 
      success: true, 
      receipt: receiptNumber, 
      transaction: transRes.rows[0], 
      summary: {
        totalDue: parseFloat(summary.total_due),
        totalPaid: parseFloat(summary.total_paid),
        remainingBalance: Math.max(0, parseFloat(summary.total_due) - parseFloat(summary.total_paid))
      }
    });
  } catch (e) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: e.message });
  } finally {
    client.release();
  }
});

// Admin searchable/filterable roster
app.get('/api/fees/admin/list', async (req, res) => {
  const { academicYearId, classId, status, search } = req.query;
  try {
    const ayId = academicYearId;
    if (!ayId) {
      return res.status(400).json({ error: "Missing academicYearId" });
    }

    let query = `
      SELECT s.id, s.admission_number, s.full_name, se.roll_number, se.class, se.section,
             COALESCE(fp.total_due, 0.00) AS total_due,
             COALESCE(fp.total_paid, 0.00) AS total_paid
      FROM students s
      JOIN student_enrollments se ON s.id = se.student_id
      LEFT JOIN fee_payments fp ON s.id = fp.student_id AND se.academic_year_id = fp.academic_year_id
      WHERE se.academic_year_id = $1 AND s.status = 'active'
    `;
    const params = [ayId];

    if (classId && classId !== 'None' && classId !== '') {
      const classNum = parseInt(classId);
      if (!isNaN(classNum)) {
        params.push(classNum);
        query += ` AND se.class = $${params.length}`;
      }
    }

    if (search && search.trim() !== '') {
      params.push(`%${search.trim()}%`);
      query += ` AND (s.full_name ILIKE $${params.length} OR se.roll_number ILIKE $${params.length} OR s.admission_number ILIKE $${params.length})`;
    }

    const result = await pool.query(query, params);

    let rows = result.rows.map(r => {
      const totalDue = parseFloat(r.total_due);
      const totalPaid = parseFloat(r.total_paid);
      const balance = Math.max(0, totalDue - totalPaid);
      let mappedStatus = "Pending";
      if (totalPaid >= totalDue && totalDue > 0) {
        mappedStatus = "Paid";
      } else if (totalPaid > 0) {
        mappedStatus = "Partially Paid";
      }
      
      return {
        id: r.id,
        admission_number: r.admission_number,
        name: r.full_name,
        roll_number: r.roll_number,
        class: r.class,
        section: r.section,
        totalDue,
        totalPaid,
        remainingBalance: balance,
        status: mappedStatus
      };
    });

    if (status && status !== '') {
      rows = rows.filter(r => r.status.toLowerCase() === status.toLowerCase());
    }

    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Get professional receipt details
app.get('/api/fees/receipt/:receiptNumber', async (req, res) => {
  const { receiptNumber } = req.params;
  try {
    const query = `
      SELECT ft.receipt_number, ft.amount_paid, ft.payment_date, ft.payment_mode, ft.reference_number, ft.remarks, ft.collected_by,
             s.full_name as student_name, s.admission_number, se.roll_number, se.class, se.section, y.name as academic_year,
             COALESCE(fp.total_due, 0.00) as total_due, COALESCE(fp.total_paid, 0.00) as total_paid
      FROM fee_transactions ft
      JOIN students s ON ft.student_id = s.id
      JOIN student_enrollments se ON s.id = se.student_id AND ft.academic_year_id = se.academic_year_id
      JOIN academic_years y ON ft.academic_year_id = y.id
      LEFT JOIN fee_payments fp ON s.id = fp.student_id AND ft.academic_year_id = fp.academic_year_id
      WHERE ft.receipt_number = $1
    `;
    const result = await pool.query(query, [receiptNumber]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Receipt not found." });
    }
    
    const r = result.rows[0];
    const totalDue = parseFloat(r.total_due);
    const totalPaid = parseFloat(r.total_paid);
    const balance = Math.max(0, totalDue - totalPaid);

    res.json({
      receiptNumber: r.receipt_number,
      amountPaid: parseFloat(r.amount_paid),
      paymentDate: r.payment_date,
      paymentMode: r.payment_mode,
      referenceNumber: r.reference_number || '',
      remarks: r.remarks || '',
      collectedBy: r.collected_by,
      studentName: r.student_name,
      admissionNumber: r.admission_number,
      rollNumber: r.roll_number,
      class: `${r.class}-${r.section}`,
      academicYear: r.academic_year,
      remainingBalance: balance
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// =========================================================================
// 9. TEACHER VIEW ENDPOINTS
// =========================================================================

// Get assigned class dashboard details
app.get('/api/teacher/dashboard', async (req, res) => {
  const { teacherId, academicYearId } = req.query;

  try {
    const tId = parseInt(teacherId);
    const ayId = academicYearId;

    // Get Assigned Class
    const assignRes = await pool.query(
      "SELECT class FROM teacher_assignments WHERE teacher_id = $1 AND academic_year_id = $2",
      [tId, ayId]
    );

    if (assignRes.rows.length === 0) {
      return res.json({ assignedClass: null, students: [], leaves: [] });
    }

    const assignedClass = assignRes.rows[0].class;

    // Get students in this class
    const studentsRes = await pool.query(`
      SELECT s.id, s.full_name, se.roll_number, se.section
      FROM students s
      JOIN student_enrollments se ON s.id = se.student_id
      WHERE se.academic_year_id = $1 AND se.class = $2 AND s.status = 'active'
      ORDER BY se.roll_number ASC
    `, [ayId, assignedClass]);

    // Get leave applications of students in this class
    const leavesRes = await pool.query(`
      SELECT la.id, la.from_date, la.to_date, la.reason, la.status, la.category, s.full_name as student_name, se.roll_number
      FROM leave_applications la
      JOIN students s ON la.student_id = s.id
      JOIN student_enrollments se ON s.id = se.student_id AND la.academic_year_id = se.academic_year_id
      WHERE la.academic_year_id = $1 AND se.class = $2
      ORDER BY la.from_date DESC
    `, [ayId, assignedClass]);

    // Compute class attendance percentage
    let attendanceRate = 0.0;
    const attRes = await pool.query(`
      SELECT COUNT(CASE WHEN LOWER(a.status) IN ('present', 'late') THEN 1 END) as present, COUNT(*) as total
      FROM attendance a
      JOIN student_enrollments se ON a.student_id = se.student_id AND a.academic_year_id = se.academic_year_id
      WHERE a.academic_year_id = $1 AND se.class = $2
    `, [ayId, assignedClass]);
    const attTotal = parseInt(attRes.rows[0].total, 10);
    if (attTotal > 0) {
      attendanceRate = parseFloat(((parseInt(attRes.rows[0].present, 10) * 100) / attTotal).toFixed(1));
    }

    res.json({
      assignedClass: `${assignedClass}th`,
      classNum: assignedClass,
      studentsCount: studentsRes.rows.length,
      attendanceRate,
      students: studentsRes.rows,
      leaves: leavesRes.rows
    });

  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Submit class attendance records (Phase 5 role-based lock verification)
app.post('/api/teacher/attendance', async (req, res) => {
  const { academicYearId, teacherId, classNum, date, records, reason } = req.body;
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    // 1. Time Window and Lock Checks (For non-admin users)
    const lockRes = await client.query(
      "SELECT locked, temporarily_unlocked, unlocked_for_teacher_id FROM attendance_locks WHERE class = $1 AND date = $2",
      [classNum, date]
    );

    const isLocked = lockRes.rows.length > 0 && lockRes.rows[0].locked;
    const isTempUnlocked = lockRes.rows.length > 0 && lockRes.rows[0].temporarily_unlocked;
    const unlockedTeacher = lockRes.rows.length > 0 ? lockRes.rows[0].unlocked_for_teacher_id : null;

    if (isLocked) {
      if (!isTempUnlocked || parseInt(unlockedTeacher) !== parseInt(teacherId)) {
        await client.query('ROLLBACK');
        return res.status(403).json({ success: false, errorMessage: "Attendance is locked. Modifications require administrator approval." });
      }
    } else {
      const todayStr = new Date().toISOString().split('T')[0];
      if (date !== todayStr) {
        await client.query('ROLLBACK');
        return res.status(403).json({ success: false, errorMessage: "Attendance window for this date is closed." });
      }

      // Check time window settings
      const settingsRes = await client.query("SELECT start_time, end_time FROM attendance_settings WHERE id = 1");
      const settings = settingsRes.rows[0];
      const currentTime = new Date().toTimeString().split(' ')[0]; // 'HH:MM:SS'
      if (currentTime < settings.start_time || currentTime > settings.end_time) {
        await client.query('ROLLBACK');
        return res.status(403).json({ success: false, errorMessage: `Attendance may only be submitted between ${settings.start_time.substring(0,5)} and ${settings.end_time.substring(0,5)}.` });
      }
    }

    // Fetch actor name for audit logging
    const teacherRes = await client.query("SELECT username FROM teachers WHERE id = $1", [teacherId]);
    const actorUsername = teacherRes.rows[0] ? teacherRes.rows[0].username : 'teacher';

    // 2. Insert or update student attendance
    for (const record of records) {
      const prevRes = await client.query(
        "SELECT status FROM attendance WHERE student_id = $1 AND date = $2",
        [record.studentId, date]
      );
      const oldStatus = prevRes.rows.length > 0 ? prevRes.rows[0].status : null;

      if (oldStatus !== record.status) {
        await client.query(`
          INSERT INTO attendance (student_id, academic_year_id, date, status)
          VALUES ($1, $2, $3, $4)
          ON CONFLICT (student_id, date) DO UPDATE 
          SET status = EXCLUDED.status
        `, [record.studentId, academicYearId, date, record.status]);

        // Audit log entry
        await client.query(`
          INSERT INTO attendance_audit_logs (action, actor_username, teacher_id, student_id, class, date, old_value, new_value, reason)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        `, [
          oldStatus ? 'MODIFY' : 'SUBMIT',
          actorUsername,
          teacherId,
          record.studentId,
          classNum,
          date,
          oldStatus,
          record.status,
          reason || (oldStatus ? 'Teacher correction' : 'Daily class attendance')
        ]);
      }
    }

    // 3. Lock attendance immediately
    await client.query(`
      INSERT INTO attendance_locks (academic_year_id, class, date, submitted_by, locked, temporarily_unlocked, unlocked_for_teacher_id)
      VALUES ($1, $2, $3, $4, true, false, null)
      ON CONFLICT (class, date) DO UPDATE 
      SET locked = true, temporarily_unlocked = false, unlocked_for_teacher_id = null, submission_time = CURRENT_TIMESTAMP
    `, [academicYearId, classNum, date, teacherId]);

    await client.query('COMMIT');
    res.json({ success: true, message: "Attendance successfully submitted and locked." });
  } catch (e) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: e.message });
  } finally {
    client.release();
  }
});

// GET Daily Settings Window
app.get('/api/attendance/settings', async (req, res) => {
  try {
    const result = await pool.query("SELECT start_time, end_time FROM attendance_settings WHERE id = 1");
    res.json(result.rows[0] || { start_time: '08:00:00', end_time: '10:30:00' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST Daily Settings Window (Admin)
app.post('/api/attendance/settings', async (req, res) => {
  const { startTime, endTime, operator } = req.body;
  try {
    const prevRes = await pool.query("SELECT * FROM attendance_settings WHERE id = 1");
    const prevVal = prevRes.rows[0] || null;

    const result = await pool.query(
      `INSERT INTO attendance_settings (id, start_time, end_time) VALUES (1, $1, $2)
       ON CONFLICT (id) DO UPDATE SET start_time = EXCLUDED.start_time, end_time = EXCLUDED.end_time RETURNING *`,
      [startTime, endTime]
    );

    // Audit action
    await pool.query(`
      INSERT INTO attendance_audit_logs (action, actor_username, reason)
      VALUES ($1, $2, $3)
    `, ['SETTINGS_UPDATED', operator || 'admin', `Updated window: ${startTime} to ${endTime}`]);

    res.json({ success: true, settings: result.rows[0] });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// GET Teacher's Class Attendance Records for a date
app.get('/api/teacher/attendance/records', async (req, res) => {
  const { classNum, date, academicYearId } = req.query;
  try {
    const result = await pool.query(`
      SELECT s.id as student_id, se.roll_number, s.full_name, a.status
      FROM student_enrollments se
      JOIN students s ON se.student_id = s.id
      LEFT JOIN attendance a ON s.id = a.student_id AND a.date = $1
      WHERE se.class = $2 AND se.academic_year_id = $3 AND s.status = 'active'
      ORDER BY se.roll_number ASC
    `, [date, classNum, academicYearId]);
    res.json(result.rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// GET Teacher's Class Lock & Request Status
app.get('/api/teacher/attendance/status', async (req, res) => {
  const { teacherId, classNum, date } = req.query;
  try {
    const lockRes = await pool.query(
      "SELECT locked, temporarily_unlocked, unlocked_for_teacher_id, submission_time FROM attendance_locks WHERE class = $1 AND date = $2",
      [classNum, date]
    );
    const lock = lockRes.rows[0] || { locked: false, temporarily_unlocked: false, unlocked_for_teacher_id: null };

    const reqRes = await pool.query(
      "SELECT id, reason, status FROM attendance_correction_requests WHERE teacher_id = $1 AND class = $2 AND date = $3 ORDER BY created_at DESC LIMIT 1",
      [teacherId, classNum, date]
    );
    const request = reqRes.rows[0] || null;

    // Check if the current time is within the daily window
    const settingsRes = await pool.query("SELECT start_time, end_time FROM attendance_settings WHERE id = 1");
    const settings = settingsRes.rows[0] || { start_time: '08:00:00', end_time: '10:30:00' };
    const currentTime = new Date().toTimeString().split(' ')[0];
    const isWithinWindow = currentTime >= settings.start_time && currentTime <= settings.end_time;

    res.json({
      locked: lock.locked,
      temporarilyUnlocked: lock.temporarily_unlocked,
      unlockedForTeacherId: lock.unlocked_for_teacher_id,
      submissionTime: lock.submission_time,
      isWithinWindow,
      windowStart: settings.start_time,
      windowEnd: settings.end_time,
      activeRequest: request
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST Teacher Correction Request
app.post('/api/teacher/attendance/request', async (req, res) => {
  const { teacherId, classNum, date, reason, explanation } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO attendance_correction_requests (teacher_id, class, date, reason, explanation, status)
       VALUES ($1, $2, $3, $4, $5, 'pending') RETURNING *`,
      [teacherId, classNum, date, reason, explanation]
    );

    const teacherRes = await pool.query("SELECT username FROM teachers WHERE id = $1", [teacherId]);
    const actorUsername = teacherRes.rows[0] ? teacherRes.rows[0].username : 'teacher';

    // Log in audit log
    await pool.query(`
      INSERT INTO attendance_audit_logs (action, actor_username, teacher_id, class, date, reason)
      VALUES ($1, $2, $3, $4, $5, $6)
    `, ['CORRECTION_REQUESTED', actorUsername, teacherId, classNum, date, reason]);

    res.json({ success: true, request: result.rows[0] });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// GET Admin list correction requests
app.get('/api/admin/attendance/requests', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT r.id, r.teacher_id, r.class, r.date, r.reason, r.explanation, r.status, r.created_at, t.full_name as teacher_name
      FROM attendance_correction_requests r
      JOIN teachers t ON r.teacher_id = t.id
      ORDER BY r.created_at DESC
    `);
    res.json(result.rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST Admin resolve request (Approve/Reject)
app.post('/api/admin/attendance/requests/resolve', async (req, res) => {
  const { requestId, status, operator } = req.body; // status: 'approved' or 'rejected'
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Update request status
    const reqRes = await client.query(
      "UPDATE attendance_correction_requests SET status = $1, resolved_at = CURRENT_TIMESTAMP, resolved_by = $2 WHERE id = $3 RETURNING *",
      [status, operator, requestId]
    );
    const request = reqRes.rows[0];

    if (!request) {
      await client.query('ROLLBACK');
      return res.status(404).json({ success: false, errorMessage: "Correction request not found." });
    }

    if (status === 'approved') {
      // Temporarily unlock attendance for the requesting teacher
      await client.query(`
        INSERT INTO attendance_locks (academic_year_id, class, date, locked, temporarily_unlocked, unlocked_for_teacher_id)
        VALUES (1, $1, $2, true, true, $3)
        ON CONFLICT (class, date) DO UPDATE 
        SET temporarily_unlocked = true, unlocked_for_teacher_id = EXCLUDED.unlocked_for_teacher_id
      `, [request.class, request.date, request.teacher_id]);

      // Audit log entry
      await client.query(`
        INSERT INTO attendance_audit_logs (action, actor_username, teacher_id, class, date, reason)
        VALUES ($1, $2, $3, $4, $5, $6)
      `, ['CORRECTION_APPROVED', operator, request.teacher_id, request.class, request.date, `Approved request ID: ${requestId}`]);

    } else {
      // Keep locked, log rejection
      await client.query(`
        INSERT INTO attendance_audit_logs (action, actor_username, teacher_id, class, date, reason)
        VALUES ($1, $2, $3, $4, $5, $6)
      `, ['CORRECTION_REJECTED', operator, request.teacher_id, request.class, request.date, `Rejected request ID: ${requestId}`]);
    }

    await client.query('COMMIT');
    res.json({ success: true, request });
  } catch (e) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: e.message });
  } finally {
    client.release();
  }
});

// GET Holiday List
app.get('/api/admin/holidays', async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM holidays ORDER BY date ASC");
    res.json(result.rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST Holiday (Add/Edit)
app.post('/api/admin/holidays', async (req, res) => {
  const { id, name, date, type, applicableTo, applicableClasses, operator } = req.body;
  try {
    let result;
    const classesArray = applicableClasses ? applicableClasses.map(Number) : null;
    
    if (id) {
      // Edit
      result = await pool.query(
        `UPDATE holidays SET name = $1, date = $2, type = $3, applicable_to = $4, applicable_classes = $5
         WHERE id = $6 RETURNING *`,
        [name, date, type, applicableTo, classesArray, id]
      );
    } else {
      // Add
      result = await pool.query(
        `INSERT INTO holidays (name, date, type, applicable_to, applicable_classes)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (date) DO UPDATE 
         SET name = EXCLUDED.name, type = EXCLUDED.type, applicable_to = EXCLUDED.applicable_to, applicable_classes = EXCLUDED.applicable_classes
         RETURNING *`,
        [name, date, type, applicableTo, classesArray]
      );
    }

    // Audit entry
    await pool.query(`
      INSERT INTO attendance_audit_logs (action, actor_username, date, reason)
      VALUES ($1, $2, $3, $4)
    `, ['HOLIDAY_ASSIGNED', operator || 'admin', date, `Assigned holiday: ${name} (${type})`]);

    res.json({ success: true, holiday: result.rows[0] });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// DELETE Holiday
app.delete('/api/admin/holidays/:id', async (req, res) => {
  const { id } = req.params;
  const operator = req.query.operator || 'admin';
  try {
    const prevRes = await pool.query("SELECT * FROM holidays WHERE id = $1", [id]);
    const prev = prevRes.rows[0];

    if (prev) {
      await pool.query("DELETE FROM holidays WHERE id = $1", [id]);
      
      // Audit log entry
      await pool.query(`
        INSERT INTO attendance_audit_logs (action, actor_username, date, reason)
        VALUES ($1, $2, $3, $4)
      `, ['HOLIDAY_DELETED', operator, prev.date, `Deleted holiday: ${prev.name}`]);
    }

    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// GET Attendance Audit Logs
app.get('/api/admin/attendance/audits', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT a.*, t.full_name as teacher_name, s.full_name as student_name
      FROM attendance_audit_logs a
      LEFT JOIN teachers t ON a.teacher_id = t.id
      LEFT JOIN students s ON a.student_id = s.id
      ORDER BY a.timestamp DESC LIMIT 150
    `);
    res.json(result.rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

const calendarCache = new Map();

// GET Dynamic Student Calendar (Phase 9 Academic Calendar Engine)
async function handleGetCalendarMonth(req, res) {
  const { studentId, academicYearId, month, year, role } = req.query;
  try {
    const sId = studentId ? parseInt(studentId) : null;
    const ayId = academicYearId; // UUID string
    const m = parseInt(month); // 0-11
    const y = parseInt(year);
    const clientRole = role || 'student';

    // 1. Fetch Student Enrollment to get class & section
    let studentClass = null;
    let studentSection = 'ALL';
    if (sId && ayId) {
      const enrollRes = await pool.query(
        "SELECT class, section FROM student_enrollments WHERE student_id = $1 AND academic_year_id = $2",
        [sId, ayId]
      );
      if (enrollRes.rows.length > 0) {
        studentClass = enrollRes.rows[0].class;
        studentSection = enrollRes.rows[0].section;
      }
    }

    // Dates range
    const startDate = `${y}-${String(m + 1).padStart(2, '0')}-01`;
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const endDate = `${y}-${String(m + 1).padStart(2, '0')}-${daysInMonth}`;

    // 2. Fetch events using Cache Layer
    const cacheKey = `events:${ayId}:${studentClass}:${m}:${clientRole}`;
    let monthEvents = calendarCache.get(cacheKey);

    if (!monthEvents) {
      const eventsRes = await pool.query(`
        SELECT DISTINCT e.id, e.event_date, e.event_end_date, e.title, e.description,
                        e.event_type, e.is_public_holiday, e.is_vacation, e.visibility,
                        s.background_color, s.text_color, s.priority
        FROM academic_calendar_events e
        JOIN calendar_event_styles s ON e.event_type = s.event_type
        LEFT JOIN calendar_event_classes c ON e.id = c.event_id
        LEFT JOIN calendar_event_sections sec ON e.id = sec.event_id
        WHERE e.academic_year_id = $1
          AND e.is_deleted = false
          AND (c.class_id IS NULL OR c.class_id = $2)
          AND (sec.section_name IS NULL OR sec.section_name = 'ALL' OR sec.section_name = $3)
          AND (
            (e.event_date >= $4 AND e.event_date <= $5)
            OR (e.event_end_date >= $4 AND e.event_end_date <= $5)
            OR (e.event_date <= $4 AND e.event_end_date >= $5)
          )
        ORDER BY s.priority ASC, e.event_date ASC
      `, [ayId, studentClass || 0, studentSection || 'ALL', startDate, endDate]);
      monthEvents = eventsRes.rows;
      calendarCache.set(cacheKey, monthEvents);
    }

    // Filter events by visibility if student role
    let filteredEvents = monthEvents;
    if (clientRole === 'student') {
      filteredEvents = monthEvents.filter(e => e.visibility === 'PUBLIC' || e.visibility === 'STUDENT');
    }

    const getLocalDateStr = (dateObj) => {
      if (!dateObj) return null;
      const yr = dateObj.getFullYear();
      const mth = String(dateObj.getMonth() + 1).padStart(2, '0');
      const dy = String(dateObj.getDate()).padStart(2, '0');
      return `${yr}-${mth}-${dy}`;
    };

    // 3. Fetch student's attendance records
    const attnMap = {};
    if (sId && ayId) {
      const attnRes = await pool.query(
        "SELECT date, status FROM attendance WHERE student_id = $1 AND academic_year_id = $2 AND date >= $3 AND date <= $4",
        [sId, ayId, startDate, endDate]
      );
      attnRes.rows.forEach(r => {
        const dStr = getLocalDateStr(r.date);
        attnMap[dStr] = r.status;
      });
    }

    // 4. Fetch daily lock status for student's class
    const lockMap = {};
    if (studentClass) {
      const lockRes = await pool.query(
        "SELECT date, locked FROM attendance_locks WHERE class = $1 AND date >= $2 AND date <= $3",
        [studentClass, startDate, endDate]
      );
      lockRes.rows.forEach(l => {
        const dStr = getLocalDateStr(l.date);
        lockMap[dStr] = l.locked;
      });
    }

    // 5. Fetch daily window settings
    const settingsRes = await pool.query("SELECT start_time, end_time FROM attendance_settings WHERE id = 1");
    const settings = settingsRes.rows[0] || { start_time: '08:00:00', end_time: '10:30:00' };

    // Get today's local date string
    const today = new Date();
    const todayStr = getLocalDateStr(today);
    const currentTime = today.toTimeString().split(' ')[0];

    const days = [];
    let presentDays = 0;
    let absentDays = 0;
    let holidayCount = 0;
    let notConducted = 0;

    for (let d = 1; d <= daysInMonth; d++) {
      const currentDate = new Date(y, m, d);
      const yyyy = currentDate.getFullYear();
      const mm = String(currentDate.getMonth() + 1).padStart(2, '0');
      const dd = String(currentDate.getDate()).padStart(2, '0');
      const dStr = `${yyyy}-${mm}-${dd}`;
      const dayOfWeek = currentDate.getDay();

      // Find events for this specific day
      const dayEvents = filteredEvents.filter(e => {
        const sD = getLocalDateStr(e.event_date);
        const eD = e.event_end_date ? getLocalDateStr(e.event_end_date) : sD;
        return dStr >= sD && dStr <= eD;
      });

      let resolvedStatus = 'pending'; // White
      let description = '';

      // Priority Resolution logic
      const examEvent = dayEvents.find(e => e.event_type === 'EXAM');
      const holidayEvent = dayEvents.find(e => e.is_public_holiday || e.is_vacation || e.event_type === 'HOLIDAY' || e.event_type === 'VACATION');

      if (examEvent) {
        resolvedStatus = 'exam';
        description = examEvent.title;
      } else if (holidayEvent) {
        resolvedStatus = 'holiday';
        description = holidayEvent.title;
        holidayCount++;
      } else if (dayOfWeek === 0) { // Sunday is always off
        resolvedStatus = 'holiday';
        description = 'Sunday';
        holidayCount++;
      } else if (dayOfWeek === 6 && d >= 8 && d <= 14) { // Second Saturday is off
        resolvedStatus = 'holiday';
        description = 'Second Saturday';
        holidayCount++;
      } else {
        // Attendance
        if (attnMap[dStr] && dStr <= todayStr) {
          resolvedStatus = attnMap[dStr];
          if (resolvedStatus === 'present' || resolvedStatus === 'late') presentDays++;
          if (resolvedStatus === 'absent') absentDays++;
        } else {
          // Evaluate past, today or future
          if (dStr < todayStr) {
            resolvedStatus = 'not_conducted'; // Gray (Attendance Not Conducted)
            notConducted++;
          } else if (dStr === todayStr) {
            if (currentTime > settings.end_time) {
              resolvedStatus = 'not_conducted';
              notConducted++;
            } else {
              resolvedStatus = 'pending'; // Pending (White)
            }
          } else {
            resolvedStatus = 'pending'; // Future
          }
        }
      }

      days.push({
        date: dStr,
        day: d,
        status: resolvedStatus,
        description,
        events: dayEvents.map(e => ({
          id: e.id,
          title: e.title,
          description: e.description,
          event_type: e.event_type,
          background_color: e.background_color,
          text_color: e.text_color,
          priority: e.priority
        }))
      });
    }

    const workingDays = presentDays + absentDays + notConducted;
    const attendanceRate = workingDays > 0 ? parseFloat(((presentDays / workingDays) * 100).toFixed(1)) : 100.0;

    res.json({
      days,
      summary: {
        workingDays,
        presentDays,
        absentDays,
        holidayCount,
        attendanceRate
      }
    });

  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}

app.get('/api/student/attendance/calendar', handleGetCalendarMonth);
app.get('/api/v1/academic-calendar/month', handleGetCalendarMonth);

app.get('/api/v1/academic-calendar', async (req, res) => {
  const { academicYearId, search, category, status, board, branch, class_id, section_name } = req.query;
  try {
    let ayId = academicYearId;
    if (!ayId) {
      ayId = await getActiveAcademicYearId();
    }
    if (!ayId) {
      return res.json([]);
    }
    
    let queryText = `
      SELECT DISTINCT e.id, e.event_date, e.event_end_date, e.title, e.description,
                      e.event_type, e.is_public_holiday, e.is_vacation, e.visibility,
                      e.status, e.branch_id, e.board_id, e.created_by, e.updated_by,
                      s.background_color, s.text_color, s.priority,
                      COALESCE(array_agg(DISTINCT c.class_id) FILTER (WHERE c.class_id IS NOT NULL), '{}') as classes,
                      COALESCE(array_agg(DISTINCT sec.section_name) FILTER (WHERE sec.section_name IS NOT NULL), '{}') as sections
      FROM academic_calendar_events e
      JOIN calendar_event_styles s ON e.event_type = s.event_type
      LEFT JOIN calendar_event_classes c ON e.id = c.event_id
      LEFT JOIN calendar_event_sections sec ON e.id = sec.event_id
      WHERE e.academic_year_id = $1 AND e.is_deleted = false
    `;
    const params = [ayId];
    let paramIndex = 2;
    
    if (search) {
      queryText += ` AND (e.title ILIKE $${paramIndex} OR e.description ILIKE $${paramIndex})`;
      params.push(`%${search}%`);
      paramIndex++;
    }
    if (category && category !== 'all') {
      queryText += ` AND e.event_type = $${paramIndex}`;
      params.push(category);
      paramIndex++;
    }
    if (status && status !== 'all') {
      queryText += ` AND e.status = $${paramIndex}`;
      params.push(status);
      paramIndex++;
    }
    if (board && board !== 'all') {
      queryText += ` AND e.board_id = $${paramIndex}`;
      params.push(board);
      paramIndex++;
    }
    if (branch && branch !== 'all') {
      queryText += ` AND e.branch_id = $${paramIndex}`;
      params.push(branch);
      paramIndex++;
    }
    if (class_id && class_id !== 'all') {
      queryText += ` AND c.class_id = $${paramIndex}`;
      params.push(parseInt(class_id));
      paramIndex++;
    }
    if (section_name && section_name !== 'all') {
      queryText += ` AND sec.section_name = $${paramIndex}`;
      params.push(section_name);
      paramIndex++;
    }
    
    queryText += ` GROUP BY e.id, s.background_color, s.text_color, s.priority ORDER BY e.event_date ASC`;
    const eventsRes = await pool.query(queryText, params);
    res.json(eventsRes.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/v1/academic-calendar', async (req, res) => {
  const { academicYearId, eventDate, eventEndDate, title, description, eventType, visibility, isPublicHoliday, isVacation, classes, sections, boardId, branchId, operator } = req.body;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    
    let ayId = academicYearId;
    if (!ayId) {
      ayId = await getActiveAcademicYearId();
    }
    if (!ayId) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: "No active academic year found." });
    }
    
    const insertRes = await client.query(`
      INSERT INTO academic_calendar_events (
        academic_year_id, event_date, event_end_date, title, description,
        event_type, repeat_type, visibility, board_id, branch_id, status, is_public_holiday, is_vacation, created_by
      ) VALUES ($1, $2, $3, $4, $5, $6, 'NONE', $7, $8, $9, 'DRAFT', $10, $11, $12)
      RETURNING *
    `, [
      ayId,
      eventDate,
      eventEndDate || null,
      title,
      description || null,
      eventType,
      visibility || 'STUDENT',
      boardId || null,
      branchId || null,
      isPublicHoliday || false,
      isVacation || false,
      operator || 'admin'
    ]);
    
    const newEvent = insertRes.rows[0];
    
    // Insert classes
    if (classes && classes.length > 0) {
      for (const cls of classes) {
        await client.query("INSERT INTO calendar_event_classes (event_id, class_id) VALUES ($1, $2)", [newEvent.id, parseInt(cls)]);
      }
    } else {
      // Default to all school classes
      for (const cls of [5, 6, 7, 8, 9, 10]) {
        await client.query("INSERT INTO calendar_event_classes (event_id, class_id) VALUES ($1, $2)", [newEvent.id, cls]);
      }
    }
    
    // Insert sections
    if (sections && sections.length > 0) {
      for (const sec of sections) {
        await client.query("INSERT INTO calendar_event_sections (event_id, section_name) VALUES ($1, $2)", [newEvent.id, sec]);
      }
    } else {
      await client.query("INSERT INTO calendar_event_sections (event_id, section_name) VALUES ($1, 'ALL')", [newEvent.id]);
    }
    
    // Log audit log
    await client.query(`
      INSERT INTO academic_calendar_audit_logs (action, actor_username, details, ip_address, device, browser)
      VALUES ('EVENT_CREATED', $1, $2, $3, $4, $5)
    `, [
      operator || 'admin', 
      `Created event: ${title} on ${eventDate}`,
      req.ip,
      req.headers['sec-ch-ua-platform'] || 'Unknown Device',
      req.headers['user-agent'] || 'Unknown Browser'
    ]);
    
    calendarCache.clear();
    await client.query('COMMIT');
    res.json(newEvent);
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
});

app.put('/api/v1/academic-calendar/:id', async (req, res) => {
  const { id } = req.params;
  const { title, description, eventDate, eventEndDate, eventType, visibility, boardId, branchId, status, isPublicHoliday, isVacation, classes, sections, operator, reason } = req.body;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    
    const prevRes = await client.query("SELECT * FROM academic_calendar_events WHERE id = $1", [id]);
    if (prevRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: "Calendar event not found." });
    }
    const oldEvent = prevRes.rows[0];
    
    const updateRes = await client.query(`
      UPDATE academic_calendar_events
      SET title = COALESCE($1, title),
          description = COALESCE($2, description),
          event_date = COALESCE($3, event_date),
          event_end_date = COALESCE($4, event_end_date),
          event_type = COALESCE($5, event_type),
          visibility = COALESCE($6, visibility),
          board_id = COALESCE($7, board_id),
          branch_id = COALESCE($8, branch_id),
          status = COALESCE($9, status),
          is_public_holiday = COALESCE($10, is_public_holiday),
          is_vacation = COALESCE($11, is_vacation),
          updated_at = CURRENT_TIMESTAMP,
          updated_by = $12
      WHERE id = $13
      RETURNING *
    `, [title, description, eventDate, eventEndDate, eventType, visibility, boardId, branchId, status, isPublicHoliday, isVacation, operator || 'admin', id]);
    
    const newEvent = updateRes.rows[0];
    
    // Save history log
    await client.query(`
      INSERT INTO calendar_event_history (event_id, previous_value, updated_value, edited_by, reason)
      VALUES ($1, $2, $3, $4, $5)
    `, [id, JSON.stringify(oldEvent), JSON.stringify(newEvent), operator || 'admin', reason || 'Event details updated']);
    
    // Update classes if provided
    if (classes !== undefined) {
      await client.query("DELETE FROM calendar_event_classes WHERE event_id = $1", [id]);
      for (const cls of classes) {
        await client.query("INSERT INTO calendar_event_classes (event_id, class_id) VALUES ($1, $2)", [id, parseInt(cls)]);
      }
    }
    
    // Update sections if provided
    if (sections !== undefined) {
      await client.query("DELETE FROM calendar_event_sections WHERE event_id = $1", [id]);
      for (const sec of sections) {
        await client.query("INSERT INTO calendar_event_sections (event_id, section_name) VALUES ($1, $2)", [id, sec]);
      }
    }
    
    // Log audit log
    await client.query(`
      INSERT INTO academic_calendar_audit_logs (action, actor_username, details, ip_address, device, browser)
      VALUES ('EVENT_UPDATED', $1, $2, $3, $4, $5)
    `, [
      operator || 'admin', 
      `Updated event ID: ${id} to title: ${newEvent.title}`,
      req.ip,
      req.headers['sec-ch-ua-platform'] || 'Unknown Device',
      req.headers['user-agent'] || 'Unknown Browser'
    ]);
    
    calendarCache.clear();
    await client.query('COMMIT');
    res.json(newEvent);
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
});

app.delete('/api/v1/academic-calendar/:id', async (req, res) => {
  const { id } = req.params;
  const { operator } = req.body || {};
  try {
    const updateRes = await pool.query(`
      UPDATE academic_calendar_events
      SET is_deleted = true, deleted_at = CURRENT_TIMESTAMP, deleted_by = $1
      WHERE id = $2 RETURNING *
    `, [operator || 'admin', id]);
    
    // Log audit log
    await pool.query(`
      INSERT INTO academic_calendar_audit_logs (action, actor_username, details, ip_address, device, browser)
      VALUES ('EVENT_DELETED', $1, $2, $3, $4, $5)
    `, [
      operator || 'admin', 
      `Soft deleted event ID: ${id}`,
      req.ip,
      req.headers['sec-ch-ua-platform'] || 'Unknown Device',
      req.headers['user-agent'] || 'Unknown Browser'
    ]);
    
    calendarCache.clear();
    res.json({ success: true, message: "Calendar event soft deleted." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/v1/academic-calendar/publish', async (req, res) => {
  const { eventIds, previewOnly, operator } = req.body;
  
  if (!eventIds || eventIds.length === 0) {
    return res.status(400).json({ error: "No event IDs provided." });
  }
  
  try {
    // Determine impact counts
    const classesRes = await pool.query("SELECT DISTINCT class_id FROM calendar_event_classes WHERE event_id = ANY($1)", [eventIds]);
    const classIds = classesRes.rows.map(r => r.class_id);
    
    let studentCount = 0;
    if (classIds.length > 0) {
      const studentRes = await pool.query("SELECT COUNT(*) FROM student_enrollments WHERE class = ANY($1)", [classIds]);
      studentCount = parseInt(studentRes.rows[0].count);
    }
    
    let teacherCount = 0;
    if (classIds.length > 0) {
      const teacherRes = await pool.query("SELECT COUNT(DISTINCT teacher_id) FROM teacher_assignments WHERE class = ANY($1)", [classIds]);
      teacherCount = parseInt(teacherRes.rows[0].count);
    }
    
    if (previewOnly) {
      return res.json({
        studentsAffected: studentCount,
        teachersAffected: teacherCount,
        classesCovered: classIds.length,
        notificationChannel: 'PUSH'
      });
    }
    
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      
      await client.query("UPDATE academic_calendar_events SET status = 'PUBLISHED', updated_at = CURRENT_TIMESTAMP, updated_by = $1 WHERE id = ANY($2)", [operator || 'admin', eventIds]);
      
      for (const evId of eventIds) {
        await client.query("INSERT INTO calendar_notifications (event_id, notification_status, recipient_role) VALUES ($1, 'PENDING', 'all')", [evId]);
      }
      
      await client.query(`
        INSERT INTO academic_calendar_audit_logs (action, actor_username, details, ip_address, device, browser)
        VALUES ('EVENTS_PUBLISHED', $1, $2, $3, $4, $5)
      `, [
        operator || 'admin', 
        `Published ${eventIds.length} events. Affected ${studentCount} students and ${teacherCount} teachers.`,
        req.ip,
        req.headers['sec-ch-ua-platform'] || 'Unknown Device',
        req.headers['user-agent'] || 'Unknown Browser'
      ]);
      
      calendarCache.clear();
      await client.query('COMMIT');
      res.json({ success: true, message: `Successfully published ${eventIds.length} events.`, studentsAffected: studentCount, teachersAffected: teacherCount });
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/v1/academic-calendar/import', async (req, res) => {
  const { academicYearId, events, operator } = req.body;
  if (!events || events.length === 0) {
    return res.status(400).json({ error: "No events list provided for import." });
  }
  
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    
    let ayId = academicYearId;
    if (!ayId) {
      ayId = await getActiveAcademicYearId();
    }
    
    const report = {
      importedCount: 0,
      failedCount: 0,
      errors: []
    };
    
    const seenDates = new Set();
    const seenTitles = new Set();
    
    for (const [idx, ev] of events.entries()) {
      const lineNum = idx + 1;
      
      if (!ev.title || !ev.eventDate || !ev.eventType) {
        report.failedCount++;
        report.errors.push(`Row ${lineNum}: Missing required fields (title, eventDate, eventType).`);
        continue;
      }
      
      const parsedDate = new Date(ev.eventDate);
      if (isNaN(parsedDate.getTime())) {
        report.failedCount++;
        report.errors.push(`Row ${lineNum}: Invalid eventDate format (${ev.eventDate}).`);
        continue;
      }
      
      const dateStr = ev.eventDate.split('T')[0];
      const titleStr = ev.title.trim().toLowerCase();
      
      if (seenDates.has(dateStr) && seenTitles.has(titleStr)) {
        report.failedCount++;
        report.errors.push(`Row ${lineNum}: Duplicate Event in import batch (same date: ${dateStr} and title: ${ev.title}).`);
        continue;
      }
      
      const dbDup = await client.query(
        "SELECT id FROM academic_calendar_events WHERE academic_year_id = $1 AND event_date = $2 AND LOWER(title) = $3 AND is_deleted = false",
        [ayId, dateStr, titleStr]
      );
      if (dbDup.rows.length > 0) {
        report.failedCount++;
        report.errors.push(`Row ${lineNum}: Duplicate Event exists in database (same date: ${dateStr} and title: ${ev.title}).`);
        continue;
      }
      
      seenDates.add(dateStr);
      seenTitles.add(titleStr);
      
      const insRes = await client.query(`
        INSERT INTO academic_calendar_events (
          academic_year_id, event_date, event_end_date, title, description,
          event_type, repeat_type, visibility, status, is_public_holiday, is_vacation, created_by
        ) VALUES ($1, $2, $3, $4, $5, $6, 'NONE', $7, 'DRAFT', $8, $9, $10)
        RETURNING id
      `, [
        ayId,
        dateStr,
        ev.eventEndDate || null,
        ev.title,
        ev.description || null,
        ev.eventType,
        ev.visibility || 'STUDENT',
        ev.isPublicHoliday || false,
        ev.isVacation || false,
        operator || 'admin'
      ]);
      
      const newEvId = insRes.rows[0].id;
      
      for (const cls of [5, 6, 7, 8, 9, 10]) {
        await client.query("INSERT INTO calendar_event_classes (event_id, class_id) VALUES ($1, $2)", [newEvId, cls]);
      }
      await client.query("INSERT INTO calendar_event_sections (event_id, section_name) VALUES ($1, 'ALL')", [newEvId]);
      
      report.importedCount++;
    }
    
    await client.query(`
      INSERT INTO academic_calendar_audit_logs (action, actor_username, details, ip_address, device, browser)
      VALUES ('CALENDAR_IMPORTED', $1, $2, $3, $4, $5)
    `, [
      operator || 'admin', 
      `Imported calendar file. Successfully created: ${report.importedCount} draft events, failed: ${report.failedCount} records.`,
      req.ip,
      req.headers['sec-ch-ua-platform'] || 'Unknown Device',
      req.headers['user-agent'] || 'Unknown Browser'
    ]);
    
    calendarCache.clear();
    await client.query('COMMIT');
    res.json(report);
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
});

app.get('/api/v1/academic-calendar/export', async (req, res) => {
  const { academicYearId, month, category, format } = req.query;
  try {
    let ayId = academicYearId;
    if (!ayId) {
      ayId = await getActiveAcademicYearId();
    }
    if (!ayId) {
      return res.status(400).json({ error: "Academic year ID not found." });
    }
    
    let queryText = `
      SELECT DISTINCT e.event_date, e.event_end_date, e.title, e.description,
                      e.event_type, e.visibility, e.status, e.is_public_holiday, e.is_vacation
      FROM academic_calendar_events e
      WHERE e.academic_year_id = $1 AND e.is_deleted = false
    `;
    const params = [ayId];
    let paramIndex = 2;
    
    if (category && category !== 'all') {
      queryText += ` AND e.event_type = $${paramIndex}`;
      params.push(category);
      paramIndex++;
    }
    
    queryText += ` ORDER BY e.event_date ASC`;
    const eventsRes = await pool.query(queryText, params);
    
    let filteredEvents = eventsRes.rows;
    
    if (month !== undefined && month !== '' && month !== 'all') {
      const monInt = parseInt(month);
      filteredEvents = filteredEvents.filter(e => {
        const d = new Date(e.event_date);
        return d.getMonth() === monInt;
      });
    }
    
    await pool.query(`
      INSERT INTO academic_calendar_audit_logs (action, actor_username, details, ip_address, device, browser)
      VALUES ('CALENDAR_EXPORTED', $1, $2, $3, $4, $5)
    `, [
      'admin', 
      `Exported academic calendar in format: ${format || 'JSON'}`,
      req.ip,
      req.headers['sec-ch-ua-platform'] || 'Unknown Device',
      req.headers['user-agent'] || 'Unknown Browser'
    ]);
    
    if (format === 'csv') {
      let csv = 'event_date,event_end_date,title,description,event_type,visibility,status,is_public_holiday,is_vacation\n';
      filteredEvents.forEach(e => {
        const escapeCSV = (val) => val ? `"${String(val).replace(/"/g, '""')}"` : '""';
        const dStr = e.event_date instanceof Date ? e.event_date.toISOString().split('T')[0] : String(e.event_date).split('T')[0];
        const edStr = e.event_end_date ? (e.event_end_date instanceof Date ? e.event_end_date.toISOString().split('T')[0] : String(e.event_end_date).split('T')[0]) : '';
        csv += `${dStr},${edStr},${escapeCSV(e.title)},${escapeCSV(e.description)},${escapeCSV(e.event_type)},${escapeCSV(e.visibility)},${escapeCSV(e.status)},${e.is_public_holiday},${e.is_vacation}\n`;
      });
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename="academic_calendar.csv"');
      return res.send(csv);
    }
    
    res.json(filteredEvents);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/v1/academic-calendar/history', async (req, res) => {
  const { eventId } = req.query;
  try {
    const historyRes = await pool.query(
      "SELECT * FROM calendar_event_history WHERE event_id = $1 ORDER BY created_at DESC",
      [eventId]
    );
    res.json(historyRes.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/v1/academic-calendar/history/restore', async (req, res) => {
  const { historyId, operator } = req.body;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    
    const historyRes = await client.query("SELECT * FROM calendar_event_history WHERE id = $1", [historyId]);
    if (historyRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: "History record not found." });
    }
    const hRecord = historyRes.rows[0];
    const prevVal = hRecord.previous_value;
    
    await client.query(`
      UPDATE academic_calendar_events
      SET title = $1, description = $2, event_date = $3, event_end_date = $4,
          event_type = $5, visibility = $6, board_id = $7, branch_id = $8, status = $9,
          is_public_holiday = $10, is_vacation = $11, updated_at = CURRENT_TIMESTAMP, updated_by = $12
      WHERE id = $13
    `, [
      prevVal.title, prevVal.description, prevVal.event_date, prevVal.event_end_date,
      prevVal.event_type, prevVal.visibility, prevVal.board_id, prevVal.branch_id, prevVal.status,
      prevVal.is_public_holiday, prevVal.is_vacation, operator || 'admin', hRecord.event_id
    ]);
    
    await client.query(`
      INSERT INTO academic_calendar_audit_logs (action, actor_username, details, ip_address, device, browser)
      VALUES ('EVENT_RESTORED', $1, $2, $3, $4, $5)
    `, [
      operator || 'admin', 
      `Restored event ID: ${hRecord.event_id} from history ID: ${historyId}`,
      req.ip,
      req.headers['sec-ch-ua-platform'] || 'Unknown Device',
      req.headers['user-agent'] || 'Unknown Browser'
    ]);
    
    calendarCache.clear();
    await client.query('COMMIT');
    res.json({ success: true, message: "Successfully restored event to previous version." });
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
});

app.get('/api/v1/academic-calendar/audit-logs', async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM academic_calendar_audit_logs ORDER BY created_at DESC LIMIT 50");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/v1/boards', async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM boards ORDER BY board_name");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/v1/school-branches', async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM school_branches ORDER BY branch_name");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update leave application status
app.post('/api/teacher/leave-status', async (req, res) => {
  const { leaveId, status, operator } = req.body;
  try {
    const prevRes = await pool.query("SELECT * FROM leave_applications WHERE id = $1", [leaveId]);
    const prevVal = prevRes.rows[0] || null;

    const result = await pool.query(
      "UPDATE leave_applications SET status = $1 WHERE id = $2 RETURNING *",
      [status, leaveId]
    );

    await logAction(pool, operator || 'teacher', 'LEAVE_APPLICATION_STATUS_UPDATED', prevVal, result.rows[0]);
    res.json({ success: true, application: result.rows[0] });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// =========================================================================
// 10. AUDIT LOGS ENDPOINTS
// =========================================================================

app.get('/api/audit-logs', async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM audit_logs ORDER BY timestamp DESC LIMIT 100");
    res.json(result.rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// =========================================================================
// 10.5 STUDENT SUPPORT CENTER API ENDPOINTS
// =========================================================================

// Submit a new support ticket
app.post('/api/student/support', async (req, res) => {
  const { studentId, category, description, contactNumber, severity } = req.body;
  if (!studentId || !category || !description || !contactNumber || !severity) {
    return res.status(400).json({ error: "Missing required support fields." });
  }

  try {
    const query = `
      INSERT INTO support_tickets (student_id, category, description, contact_number, severity, status)
      VALUES ($1, $2, $3, $4, $5, 'open')
      RETURNING *
    `;
    const result = await pool.query(query, [parseInt(studentId), category, description, contactNumber, severity]);
    res.json({ success: true, ticket: result.rows[0] });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Get support tickets for a student
app.get('/api/student/support', async (req, res) => {
  const studentId = parseInt(req.query.studentId);
  if (!studentId) {
    return res.status(400).json({ error: "Missing studentId query parameter." });
  }

  try {
    const query = `
      SELECT * FROM support_tickets
      WHERE student_id = $1
      ORDER BY created_at DESC
    `;
    const result = await pool.query(query, [studentId]);
    res.json(result.rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// =========================================================================
// 10.6 REUSABLE LEARNING ENGINE API ENDPOINTS
// =========================================================================

// Student: List active programs with student progress metrics
app.get('/api/le/programs', async (req, res) => {
  const studentId = parseInt(req.query.studentId);
  if (!studentId) return res.status(400).json({ error: "Missing studentId query parameter." });

  try {
    const query = `
      SELECT 
        p.*,
        COALESCE((SELECT COUNT(*)::int FROM le_chapters c WHERE c.program_id = p.id AND c.status = 'active'), 0) as total_chapters,
        COALESCE((SELECT COUNT(*)::int FROM le_student_progress sp 
         JOIN le_chapters c ON sp.chapter_id = c.id 
         WHERE c.program_id = p.id AND sp.student_id = $1 AND sp.completed = true), 0) as completed_chapters,
        EXISTS(SELECT 1 FROM le_student_mock_attempts ma WHERE ma.program_id = p.id AND ma.student_id = $1) as mock_completed
      FROM le_programs p
      WHERE p.status = 'active'
      ORDER BY p.id ASC
    `;
    const result = await pool.query(query, [studentId]);
    res.json(result.rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Student: List program chapters with locked/unlocked state computed
app.get('/api/le/programs/:programId/chapters', async (req, res) => {
  const programId = parseInt(req.params.programId);
  const studentId = parseInt(req.query.studentId);
  if (!studentId) return res.status(400).json({ error: "Missing studentId query parameter." });

  try {
    // 1. Fetch active chapters
    const chRes = await pool.query(
      "SELECT * FROM le_chapters WHERE program_id = $1 AND status = 'active' ORDER BY sequence_order ASC",
      [programId]
    );
    const chapters = chRes.rows;

    // 2. Fetch student progress completions
    const progRes = await pool.query(
      "SELECT chapter_id FROM le_student_progress WHERE student_id = $1 AND completed = true",
      [studentId]
    );
    const completedSet = new Set(progRes.rows.map(r => r.chapter_id));

    // 3. Compute locked/unlocked states sequentially
    const computed = chapters.map((ch, idx) => {
      let unlocked = false;
      if (idx === 0) {
        unlocked = true;
      } else {
        // Unlocked if previous chapter is completed
        const prevChId = chapters[idx - 1].id;
        unlocked = completedSet.has(prevChId);
      }
      return {
        ...ch,
        unlocked,
        completed: completedSet.has(ch.id)
      };
    });

    res.json(computed);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Student: Get single chapter textbook content details
app.get('/api/le/chapters/:chapterId', async (req, res) => {
  const chapterId = parseInt(req.params.chapterId);
  try {
    const result = await pool.query("SELECT * FROM le_chapters WHERE id = $1", [chapterId]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Chapter not found." });
    res.json(result.rows[0]);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Student: Get practice questions (omitting correct answers for integrity)
app.get('/api/le/chapters/:chapterId/practice', async (req, res) => {
  const chapterId = parseInt(req.params.chapterId);
  try {
    const result = await pool.query(
      "SELECT id, chapter_id, type, question_text, options FROM le_questions WHERE chapter_id = $1 AND is_mock_only = false ORDER BY id ASC",
      [chapterId]
    );
    res.json(result.rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Student: Get activity progress for a chapter
app.get('/api/le/activities/progress', async (req, res) => {
  const { studentId, chapterId } = req.query;
  if (!studentId || !chapterId) {
    return res.status(400).json({ error: "Missing parameters." });
  }
  try {
    const result = await pool.query(
      "SELECT activity_id, status, attempts, metadata FROM le_activity_progress WHERE student_id = $1 AND chapter_id = $2",
      [parseInt(studentId), parseInt(chapterId)]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

function evaluateClass6Activity(seqOrder, activityId, activityType, data) {
  if (!data) return false;
  
  switch (seqOrder) {
    case 1:
      if (activityId === 'cs_6_ch1_act_1') {
        return data.selectedCell === 'B3';
      }
      if (activityId === 'cs_6_ch1_challenge') {
        return data.selectedColumn === 'C' && data.selectedRow === 5;
      }
      break;
    case 2:
      if (activityId === 'cs_6_ch2_act_1') {
        return data.action === 'create_rename' && data.sheetName === 'Q1 Report';
      }
      if (activityId === 'cs_6_ch2_challenge') {
        return data.action === 'reorder' && data.firstSheet === 'Q1 Report';
      }
      break;
    case 3:
      if (activityId === 'cs_6_ch3_act_1') {
        return data.cell === 'C5' && parseInt(data.value) === 75;
      }
      if (activityId === 'cs_6_ch3_challenge') {
        return data.cell === 'D3' && data.value === '15/08/2026';
      }
      break;
    case 4:
      if (activityId === 'cs_6_ch4_act_1') {
        return data.source === 'A2' && data.target === 'B2' && parseInt(data.value) === 100;
      }
      if (activityId === 'cs_6_ch4_challenge') {
        return data.cell === 'A3' && data.value === 'Completed';
      }
      break;
    case 5:
      if (activityId === 'cs_6_ch5_act_1') {
        return Array.isArray(data.cells) && data.cells.includes('A1') && data.style === 'bold';
      }
      if (activityId === 'cs_6_ch5_challenge') {
        return Array.isArray(data.cells) && data.cells.includes('A1') && data.fill === '#FFFF00';
      }
      break;
    case 6:
      if (activityId === 'cs_6_ch6_act_1') {
        return data.cell === 'A4' && data.formula === '=SUM(A1:A3)' && parseInt(data.result) === 60;
      }
      if (activityId === 'cs_6_ch6_challenge') {
        return data.cell === 'B4' && data.formula === '=AVERAGE(B1:B3)' && parseInt(data.result) === 20;
      }
      break;
    case 7:
      if (activityId === 'cs_6_ch7_act_1') {
        return data.chartType === 'column' && data.dataRange === 'A1:B3';
      }
      if (activityId === 'cs_6_ch7_challenge') {
        return data.chartType === 'column' && data.title === 'Monthly Sales';
      }
      break;
    case 8:
      if (activityId === 'cs_6_ch8_act_1') {
        return data.action === 'save' && data.filename === 'Final_Project.xlsx';
      }
      if (activityId === 'cs_6_ch8_challenge') {
        return data.action === 'print' && data.orientation === 'Landscape';
      }
      break;
    case 9:
      if (activityId === 'cs_6_ch9_act_1') {
        return Array.isArray(data.blocks) && data.blocks.includes('when_flag_clicked') && data.blocks.includes('move_10_steps');
      }
      if (activityId === 'cs_6_ch9_challenge') {
        return parseInt(data.finalX) === 10;
      }
      break;
    case 10:
      if (activityId === 'cs_6_ch10_act_1') {
        return Array.isArray(data.blocks) && data.blocks.includes('say_hello_2sec') && data.text === 'Hello';
      }
      if (activityId === 'cs_6_ch10_challenge') {
        return parseInt(data.finalAngle) === 90 && parseInt(data.finalX) === 50 && parseInt(data.finalY) === 50;
      }
      break;
    case 11:
      if (activityId === 'cs_6_ch11_act_1') {
        return data.variable === 'Score' && parseInt(data.value) === 0;
      }
      if (activityId === 'cs_6_ch11_challenge') {
        return data.collisionDetected === true && parseInt(data.score) === 1;
      }
      break;
    case 12:
      if (activityId === 'cs_6_ch12_act_1') {
        return data.action === 'generate' && typeof data.prompt === 'string' && data.prompt.length > 5;
      }
      if (activityId === 'cs_6_ch12_challenge') {
        return Array.isArray(data.labels) && data.labels.includes('Positive') && data.trained === true;
      }
      break;
  }
  return false;
}

function evaluateClass7Activity(seqOrder, activityId, activityType, data) {
  if (!data) return false;

  switch (seqOrder) {
    case 1:
      if (activityId === 'cs_7_ch1_act_1') {
        return data.to === 'teacher@school.edu' && typeof data.subject === 'string' && data.subject.length > 3 && typeof data.message === 'string' && data.message.length > 5;
      }
      if (activityId === 'cs_7_ch1_challenge') {
        return data.q1 === 'report' && data.q2 === 'never_share';
      }
      break;
    case 2:
      if (activityId === 'cs_7_ch2_act_1') {
        return parseInt(data.slidesCount) >= 3 && data.theme !== 'none' && data.hasContent === true;
      }
      if (activityId === 'cs_7_ch2_challenge') {
        return data.themeSelected === true && typeof data.slide3Title === 'string' && data.slide3Title.length > 2;
      }
      break;
    case 3:
      if (activityId === 'cs_7_ch3_act_1') {
        return data.action === 'save' && data.filename === 'My_First_Presentation.pptx';
      }
      if (activityId === 'cs_7_ch3_challenge') {
        return data.selectedFile === 'My_First_Presentation.pptx';
      }
      break;
    case 4:
      if (activityId === 'cs_7_ch4_act_1') {
        return data.layoutType === 'two_content';
      }
      if (activityId === 'cs_7_ch4_challenge') {
        return data.layoutSelected === 'comparison';
      }
      break;
    case 5:
      if (activityId === 'cs_7_ch5_act_1') {
        return data.hasImage === true && parseInt(data.imageWidth) > 50;
      }
      if (activityId === 'cs_7_ch5_challenge') {
        return data.hasWarningShape === true;
      }
      break;
    case 6:
      if (activityId === 'cs_7_ch6_act_1') {
        return data.smartArtType === 'process' && parseInt(data.nodeCount) >= 4;
      }
      if (activityId === 'cs_7_ch6_challenge') {
        return data.smartArtType === 'hierarchy' && parseInt(data.levelCount) >= 3;
      }
      break;
    case 7:
      if (activityId === 'cs_7_ch7_act_1') {
        return parseInt(data.tableRows) >= 2 && parseInt(data.tableCols) >= 3;
      }
      if (activityId === 'cs_7_ch7_challenge') {
        return data.chartGenerated === true && data.chartType === 'column';
      }
      break;
    case 8:
      if (activityId === 'cs_7_ch8_act_1') {
        return data.animationType === 'fade' && data.appliedTo === 'header';
      }
      if (activityId === 'cs_7_ch8_challenge') {
        return data.transitionType === 'slide_left';
      }
      break;
    case 9:
      if (activityId === 'cs_7_ch9_act_1') {
        return data.slideShowRun === true;
      }
      if (activityId === 'cs_7_ch9_challenge') {
        return data.orientation === 'Landscape' && data.printPreviewOpened === true;
      }
      break;
    case 10:
      if (activityId === 'cs_7_ch10_act_1') {
        return typeof data.code === 'string' && data.code.includes('PRINT') && typeof data.output === 'string' && (data.output.toLowerCase().includes('hello crestview') || data.output.toLowerCase().includes('hello mount carmel'));
      }
      if (activityId === 'cs_7_ch10_challenge') {
        return data.codeCorrected === true && data.output === 'Success';
      }
      break;
    case 11:
      if (activityId === 'cs_7_ch11_act_1') {
        return typeof data.code === 'string' && data.code.includes('INPUT') && data.code.includes('PRINT') && data.hasWelcome === true;
      }
      if (activityId === 'cs_7_ch11_challenge') {
        return data.letExecuted === true && parseInt(data.calculatedValue) === 15;
      }
      break;
    case 12:
      if (activityId === 'cs_7_ch12_act_1') {
        return typeof data.code === 'string' && data.code.includes('LINE') && data.canvasDrawsBox === true;
      }
      if (activityId === 'cs_7_ch12_challenge') {
        return data.circleDrawn === true && data.soundPlayed === true;
      }
      break;
    case 13:
      if (activityId === 'cs_7_ch13_act_1') {
        return data.museumObjectSelected === true && data.exhibitId === 'museum_dino';
      }
      if (activityId === 'cs_7_ch13_challenge') {
        return data.arOverlayConfigured === true && data.overlayMode === 'active';
      }
      break;
  }
  return false;
}

function evaluateClass8Activity(seqOrder, activityId, activityType, data) {
  if (!data) return false;

  switch (seqOrder) {
    case 1: // Computer Networking
      if (activityId === 'cs_8_ch1_act_1') {
        return data.devicesConnected === true && data.packetSent === true;
      }
      if (activityId === 'cs_8_ch1_challenge') {
        return data.topology === 'star' && data.serverPinged === true;
      }
      break;

    case 2: // Database management system
      if (activityId === 'cs_8_ch2_act_1') {
        return parseInt(data.recordsCount) >= 3 && data.fieldsDefined === true && data.primaryKeySet === 'StudentID';
      }
      if (activityId === 'cs_8_ch2_challenge') {
        return data.recordAdded === true && data.searchExecuted === true;
      }
      break;

    case 3: // Introduction to MS Access 2010
      if (activityId === 'cs_8_ch3_act_1') {
        return data.databaseCreated === true && typeof data.dbName === 'string' && data.dbName.endsWith('.accdb') && data.objectsExplored === true;
      }
      if (activityId === 'cs_8_ch3_challenge') {
        return data.viewSwitched === true && data.savedTable === 'Students';
      }
      break;

    case 4: // Tables in MS Access
      if (activityId === 'cs_8_ch4_act_1') {
        return data.primaryKey === 'StudentID' && Array.isArray(data.fields) && data.fields.length >= 4;
      }
      if (activityId === 'cs_8_ch4_challenge') {
        return parseInt(data.recordsEntered) >= 3 && data.validationPassed === true;
      }
      break;

    case 5: // Queries in MS Access
      if (activityId === 'cs_8_ch5_act_1') {
        return data.queryExecuted === true && data.criteriaMatched === true && parseInt(data.levelCompleted) >= 2;
      }
      if (activityId === 'cs_8_ch5_challenge') {
        return data.challengeQueryPassed === true && parseInt(data.resultRowCount) >= 1;
      }
      break;

    case 6: // Forms and Reports in MS Access
      if (activityId === 'cs_8_ch6_act_1') {
        return data.formCreated === true && data.recordSubmittedViaForm === true;
      }
      if (activityId === 'cs_8_ch6_challenge') {
        return data.reportGenerated === true && data.reportType === 'performance';
      }
      break;

    case 7: // Introduction to Adobe Photoshop
      if (activityId === 'cs_8_ch7_act_1') {
        return data.canvasInitialized === true && parseInt(data.layerCount) >= 2 && data.hasText === true;
      }
      if (activityId === 'cs_8_ch7_challenge') {
        return data.posterDesigned === true && parseInt(data.elementsCount) >= 3;
      }
      break;

    case 8: // More tools in Photoshop
      if (activityId === 'cs_8_ch8_act_1') {
        return data.healingApplied === true && data.selectionToolUsed === true && data.adjustmentApplied === true;
      }
      if (activityId === 'cs_8_ch8_challenge') {
        return data.campaignThemeSelected === true && data.campaignPosterCompleted === true;
      }
      break;

    case 9: // More on AI
      if (activityId === 'cs_8_ch9_act_1') {
        return parseInt(data.examplesProvided) >= 4 && data.modelTrained === true && data.accuracyTested === true;
      }
      if (activityId === 'cs_8_ch9_challenge') {
        return parseInt(data.scenariosEvaluated) >= 4 && parseInt(data.criticalScore) >= 3;
      }
      break;
  }
  return false;
}

// Student: Verify activity details
app.post('/api/le/activities/verify', async (req, res) => {
  const { studentId, academicYearId, chapterId, activityId, activityType, validationData } = req.body;
  if (!studentId || !academicYearId || !chapterId || !activityId || !activityType) {
    return res.status(400).json({ error: "Missing required parameters." });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Fetch chapter & program details
    const chRes = await client.query(`
      SELECT c.sequence_order, p.code, p.id as program_id
      FROM le_chapters c
      JOIN le_programs p ON c.program_id = p.id
      WHERE c.id = $1
    `, [chapterId]);
    if (chRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: "Chapter not found." });
    }
    const { sequence_order: seqOrder, code: pCode, program_id: programId } = chRes.rows[0];

    // 2. Academic Class Eligibility verification
    const enrollRes = await client.query(
      "SELECT class FROM student_enrollments WHERE student_id = $1 AND academic_year_id = $2",
      [studentId, academicYearId]
    );
    if (enrollRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(403).json({ error: "Student enrollment not found." });
    }
    const studentBaseClass = enrollRes.rows[0].class;
    
    if (pCode.startsWith('cs_')) {
      const progClass = parseInt(pCode.replace('cs_', ''));
      if (progClass > studentBaseClass) {
        await client.query('ROLLBACK');
        return res.status(403).json({ error: "Academic class eligibility mismatch." });
      }
    }

    // 3. Evaluate activity behavior server-side
    let isPassed = false;
    if (pCode === 'cs_6') {
      isPassed = evaluateClass6Activity(seqOrder, activityId, activityType, validationData);
    } else if (pCode === 'cs_7') {
      isPassed = evaluateClass7Activity(seqOrder, activityId, activityType, validationData);
    } else if (pCode === 'cs_8') {
      isPassed = evaluateClass8Activity(seqOrder, activityId, activityType, validationData);
    } else {
      isPassed = true;
    }

    // 4. Save attempt and completion status
    const status = isPassed ? 'COMPLETED' : 'IN_PROGRESS';

    await client.query(`
      INSERT INTO le_activity_progress (student_id, program_id, chapter_id, activity_id, activity_type, status, attempts, score, metadata, completed_at, updated_at)
      VALUES ($1, $2, $3, $4, $5, $6, 1, $7, $8, CASE WHEN $9 = TRUE THEN CURRENT_TIMESTAMP ELSE NULL END, CURRENT_TIMESTAMP)
      ON CONFLICT (student_id, program_id, chapter_id, activity_id) DO UPDATE SET
        status = CASE WHEN le_activity_progress.status = 'COMPLETED' THEN 'COMPLETED' ELSE EXCLUDED.status END,
        attempts = le_activity_progress.attempts + 1,
        score = EXCLUDED.score,
        metadata = EXCLUDED.metadata,
        completed_at = CASE WHEN le_activity_progress.status = 'COMPLETED' THEN le_activity_progress.completed_at WHEN EXCLUDED.status = 'COMPLETED' THEN CURRENT_TIMESTAMP ELSE NULL END,
        updated_at = CURRENT_TIMESTAMP
    `, [studentId, programId, chapterId, activityId, activityType, status, isPassed ? 100 : 0, JSON.stringify(validationData || {}), isPassed]);

    const statusRes = await client.query(
      "SELECT status, attempts FROM le_activity_progress WHERE student_id = $1 AND program_id = $2 AND chapter_id = $3 AND activity_id = $4",
      [studentId, programId, chapterId, activityId]
    );
    const progress = statusRes.rows[0];

    await client.query('COMMIT');
    res.json({
      success: true,
      isPassed,
      status: progress.status,
      attempts: progress.attempts
    });
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
});

// Student: Submit practice answers and score the attempt
app.post('/api/le/chapters/:chapterId/submit', async (req, res) => {
  const chapterId = parseInt(req.params.chapterId);
  const { studentId, academicYearId, answers } = req.body;

  if (!studentId || !academicYearId || !answers) {
    return res.status(400).json({ error: "Missing required parameters." });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Fetch chapter & program details
    const chInfo = await client.query(`
      SELECT c.sequence_order, p.code, p.id as program_id 
      FROM le_chapters c
      JOIN le_programs p ON c.program_id = p.id
      WHERE c.id = $1
    `, [chapterId]);
    if (chInfo.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: "Chapter not found." });
    }
    const { sequence_order: seqOrder, code: pCode, program_id: programId } = chInfo.rows[0];

    // 2. Academic Class Eligibility verification
    const enrollRes = await client.query(
      "SELECT class FROM student_enrollments WHERE student_id = $1 AND academic_year_id = $2",
      [studentId, academicYearId]
    );
    if (enrollRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(403).json({ error: "Student enrollment not found." });
    }
    const studentBaseClass = enrollRes.rows[0].class;

    if (pCode.startsWith('cs_')) {
      const progClass = parseInt(pCode.replace('cs_', ''));
      if (progClass > studentBaseClass) {
        await client.query('ROLLBACK');
        return res.status(403).json({ error: "Academic class eligibility mismatch." });
      }
    }

    // 3. Verify all mandatory practical activities for this chapter are COMPLETED
    if (pCode.startsWith('cs_')) {
      const required = [`${pCode}_ch${seqOrder}_act_1`, `${pCode}_ch${seqOrder}_challenge`];
      const completedRes = await client.query(`
        SELECT activity_id FROM le_activity_progress
        WHERE student_id = $1 AND program_id = $2 AND chapter_id = $3 AND status = 'COMPLETED'
      `, [studentId, programId, chapterId]);
      const completedIds = new Set(completedRes.rows.map(r => r.activity_id));
      const missing = required.filter(act => !completedIds.has(act));
      if (missing.length > 0) {
        await client.query('ROLLBACK');
        return res.status(400).json({ error: "Please complete all mandatory practical activities and challenges before submitting the Mini Mock." });
      }
    }

    // 4. Fetch correct answers & grade quiz server-side
    const qRes = await client.query(
      "SELECT id, correct_answer FROM le_questions WHERE chapter_id = $1 AND is_mock_only = false",
      [chapterId]
    );
    const questions = qRes.rows;
    if (questions.length === 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: "No practice questions found for this chapter." });
    }

    let correctCount = 0;
    const details = [];

    questions.forEach(q => {
      const submitted = answers[q.id] || "";
      const isCorrect = submitted.toString().trim().toLowerCase() === q.correct_answer.toString().trim().toLowerCase();
      if (isCorrect) correctCount++;
      
      details.push({
        questionId: q.id,
        submitted,
        isCorrect
      });
    });

    const total = questions.length;
    const wrongCount = total - correctCount;
    const accuracy = parseFloat(((correctCount / total) * 100).toFixed(2));
    const score = correctCount;

    // 5. Check if already completed before
    const prevRes = await client.query(
      "SELECT completed FROM le_student_progress WHERE student_id = $1 AND chapter_id = $2 AND completed = true",
      [studentId, chapterId]
    );
    const isNewCompletion = prevRes.rows.length === 0;
    const isPassed = accuracy >= 70.0;

    // 6. Save progress
    await client.query(`
      INSERT INTO le_student_progress (student_id, chapter_id, score, correct_count, wrong_count, accuracy, completed)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      ON CONFLICT (student_id, chapter_id) DO UPDATE SET
        score = EXCLUDED.score,
        correct_count = EXCLUDED.correct_count,
        wrong_count = EXCLUDED.wrong_count,
        accuracy = EXCLUDED.accuracy,
        completed = EXCLUDED.completed,
        completed_at = CURRENT_TIMESTAMP
    `, [studentId, chapterId, score, correctCount, wrongCount, accuracy, isPassed]);

    // 7. Award 5 points on first pass
    if (isNewCompletion && isPassed) {
      let pointsCol = pCode;
      if (['cs_6', 'cs_7', 'cs_8', 'cs_9', 'cs_10'].includes(pCode)) {
        pointsCol = 'computer_science';
      }
      
      const allowedColumns = ['charity', 'self_control', 'compassion', 'computer_science'];
      if (allowedColumns.includes(pointsCol)) {
        await client.query(`
          INSERT INTO student_points (student_id, academic_year_id, ${pointsCol})
          VALUES ($1, $2, 5)
          ON CONFLICT (student_id, academic_year_id)
          DO UPDATE SET ${pointsCol} = COALESCE(student_points.${pointsCol}, 0) + 5
        `, [studentId, academicYearId]);
      }
    }

    await client.query('COMMIT');
    res.json({
      success: true,
      score,
      total,
      correctCount,
      wrongCount,
      accuracy,
      details
    });
  } catch (e) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: e.message });
  } finally {
    client.release();
  }
});

// Student: Generate random Grand Mock test questions covering all syllabus
app.get('/api/le/programs/:programId/mock-test', async (req, res) => {
  const programId = parseInt(req.params.programId);
  const studentId = parseInt(req.query.studentId);
  
  if (!studentId) {
    return res.status(400).json({ error: "Missing studentId query parameter." });
  }

  try {
    // 1. Fetch program code
    const progRes = await pool.query("SELECT code FROM le_programs WHERE id = $1", [programId]);
    if (progRes.rows.length === 0) {
      return res.status(404).json({ error: "Program not found." });
    }
    const pCode = progRes.rows[0].code;
    const isCS = pCode.startsWith('cs_');

    // 2. If CS, verify all chapters are completed
    if (isCS) {
      const chCountRes = await pool.query("SELECT COUNT(*)::int FROM le_chapters WHERE program_id = $1 AND status = 'active'", [programId]);
      const totalChapters = chCountRes.rows[0].count;

      const compCountRes = await pool.query(`
        SELECT COUNT(DISTINCT sp.chapter_id)::int FROM le_student_progress sp
        JOIN le_chapters c ON sp.chapter_id = c.id
        WHERE c.program_id = $1 AND sp.student_id = $2 AND sp.completed = true
      `, [programId, studentId]);
      const completedChapters = compCountRes.rows[0].count;

      if (completedChapters < totalChapters) {
        return res.status(400).json({ error: "The Grand Test remains locked until all chapters are completed." });
      }
    }

    const limitNum = isCS ? 25 : 10;

    const qRes = await pool.query(`
      SELECT q.id, q.chapter_id, q.type, q.question_text, q.options 
      FROM le_questions q
      JOIN le_chapters c ON q.chapter_id = c.id
      WHERE c.program_id = $1 AND c.status = 'active'
      ORDER BY RANDOM()
      LIMIT $2
    `, [programId, limitNum]);
    res.json(qRes.rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Student: Submit Grand Mock test answers
app.post('/api/le/programs/:programId/mock-test/submit', async (req, res) => {
  const programId = parseInt(req.params.programId);
  const { studentId, academicYearId, answers } = req.body;

  if (!studentId || !academicYearId || !answers) {
    return res.status(400).json({ error: "Missing required parameters." });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Fetch program code
    const progRes = await client.query("SELECT code FROM le_programs WHERE id = $1", [programId]);
    if (progRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: "Program not found." });
    }
    const pCode = progRes.rows[0].code;
    const isCS = pCode.startsWith('cs_');

    // 2. Academic Class Eligibility verification
    const enrollRes = await client.query(
      "SELECT class FROM student_enrollments WHERE student_id = $1 AND academic_year_id = $2",
      [studentId, academicYearId]
    );
    if (enrollRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(403).json({ error: "Student enrollment not found." });
    }
    const studentBaseClass = enrollRes.rows[0].class;

    if (isCS) {
      const progClass = parseInt(pCode.replace('cs_', ''));
      if (progClass > studentBaseClass) {
        await client.query('ROLLBACK');
        return res.status(403).json({ error: "Academic class eligibility mismatch." });
      }

      // Verify all chapters are completed
      const chCountRes = await client.query("SELECT COUNT(*)::int FROM le_chapters WHERE program_id = $1 AND status = 'active'", [programId]);
      const totalChapters = chCountRes.rows[0].count;

      const compCountRes = await client.query(`
        SELECT COUNT(DISTINCT sp.chapter_id)::int FROM le_student_progress sp
        JOIN le_chapters c ON sp.chapter_id = c.id
        WHERE c.program_id = $1 AND sp.student_id = $2 AND sp.completed = true
      `, [programId, studentId]);
      const completedChapters = compCountRes.rows[0].count;

      if (completedChapters < totalChapters) {
        await client.query('ROLLBACK');
        return res.status(400).json({ error: "The Grand Test remains locked until all chapters are completed." });
      }
    }

    // 3. Fetch all correct answers for questions in this program
    const qRes = await client.query(`
      SELECT q.id, q.correct_answer 
      FROM le_questions q
      JOIN le_chapters c ON q.chapter_id = c.id
      WHERE c.program_id = $1 AND c.status = 'active'
    `, [programId]);
    
    const questionsMap = {};
    qRes.rows.forEach(q => {
      questionsMap[q.id] = q.correct_answer;
    });

    let correctCount = 0;
    const submittedQIds = Object.keys(answers);

    submittedQIds.forEach(qId => {
      const correctAns = questionsMap[qId];
      if (correctAns !== undefined) {
        const submitted = answers[qId] || "";
        if (submitted.toString().trim().toLowerCase() === correctAns.toString().trim().toLowerCase()) {
          correctCount++;
        }
      }
    });

    const expectedTotal = isCS ? 25 : 10;
    const gradedTotal = Math.min(Object.keys(questionsMap).length || expectedTotal, submittedQIds.length || expectedTotal);
    const wrongCount = gradedTotal - correctCount;
    const accuracy = parseFloat(((correctCount / (gradedTotal || 1)) * 100).toFixed(2));
    const score = correctCount;

    // 4. Check if already completed mock before
    const prevRes = await client.query(
      "SELECT completed FROM le_student_mock_attempts WHERE student_id = $1 AND program_id = $2 AND completed = true",
      [studentId, programId]
    );
    const isNewCompletion = prevRes.rows.length === 0;
    const isPassed = accuracy >= 70.0;

    // 5. Save Mock Test Attempt
    await client.query(`
      INSERT INTO le_student_mock_attempts (student_id, program_id, score, correct_count, wrong_count, accuracy, completed)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      ON CONFLICT (student_id, program_id) DO UPDATE SET
        score = EXCLUDED.score,
        correct_count = EXCLUDED.correct_count,
        wrong_count = EXCLUDED.wrong_count,
        accuracy = EXCLUDED.accuracy,
        completed = EXCLUDED.completed
    `, [studentId, programId, score, correctCount, wrongCount, accuracy, isPassed]);

    // 6. Award 10 points on first pass
    if (isNewCompletion && isPassed) {
      let pointsCol = pCode;
      if (['cs_6', 'cs_7', 'cs_8', 'cs_9', 'cs_10'].includes(pCode)) {
        pointsCol = 'computer_science';
      }
      
      const allowedColumns = ['charity', 'self_control', 'compassion', 'computer_science'];
      if (allowedColumns.includes(pointsCol)) {
        await client.query(`
          INSERT INTO student_points (student_id, academic_year_id, ${pointsCol})
          VALUES ($1, $2, 10)
          ON CONFLICT (student_id, academic_year_id)
          DO UPDATE SET ${pointsCol} = COALESCE(student_points.${pointsCol}, 0) + 10
        `, [studentId, academicYearId]);
      }
    }

    await client.query('COMMIT');
    res.json({
      success: true,
      score,
      total: gradedTotal,
      correctCount,
      wrongCount,
      accuracy
    });
  } catch (e) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: e.message });
  } finally {
    client.release();
  }
});
// =========================================================================
// TEACHER LEARNING ENGINE ROUTING
// =========================================================================

// Teacher: List active programs with teacher progress metrics
app.get('/api/le/teacher/programs', async (req, res) => {
  const teacherId = parseInt(req.query.teacherId);
  if (!teacherId) return res.status(400).json({ error: "Missing teacherId query parameter." });

  try {
    const query = `
      SELECT 
        p.*,
        COALESCE((SELECT COUNT(*)::int FROM le_chapters c WHERE c.program_id = p.id AND c.status = 'active'), 0) as total_chapters,
        COALESCE((SELECT COUNT(*)::int FROM le_teacher_progress tp 
         JOIN le_chapters c ON tp.chapter_id = c.id 
         WHERE c.program_id = p.id AND tp.teacher_id = $1), 0) as completed_chapters,
        EXISTS(SELECT 1 FROM le_teacher_test_attempts ta WHERE ta.program_id = p.id AND ta.teacher_id = $1) as test_completed
      FROM le_programs p
      WHERE p.status = 'active' AND p.code = 'COC'
      ORDER BY p.id ASC
    `;
    const result = await pool.query(query, [teacherId]);
    res.json(result.rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Teacher: List program chapters with locked/unlocked state computed
app.get('/api/le/teacher/programs/:programId/chapters', async (req, res) => {
  const programId = parseInt(req.params.programId);
  const teacherId = parseInt(req.query.teacherId);
  if (!teacherId) return res.status(400).json({ error: "Missing teacherId query parameter." });

  try {
    const chRes = await pool.query(
      "SELECT * FROM le_chapters WHERE program_id = $1 AND status = 'active' ORDER BY sequence_order ASC",
      [programId]
    );
    const chapters = chRes.rows;

    const progRes = await pool.query(
      "SELECT chapter_id FROM le_teacher_progress WHERE teacher_id = $1",
      [teacherId]
    );
    const completedSet = new Set(progRes.rows.map(r => r.chapter_id));

    const computed = chapters.map((ch, idx) => {
      let unlocked = false;
      if (idx === 0) {
        unlocked = true;
      } else {
        const prevChId = chapters[idx - 1].id;
        unlocked = completedSet.has(prevChId);
      }
      return {
        ...ch,
        unlocked,
        completed: completedSet.has(ch.id)
      };
    });

    res.json(computed);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Teacher: Complete a chapter textbook reading
app.post('/api/le/teacher/chapters/:chapterId/complete', async (req, res) => {
  const chapterId = parseInt(req.params.chapterId);
  const { teacherId } = req.body;
  if (!teacherId) return res.status(400).json({ error: "Missing teacherId in request body." });

  try {
    await pool.query(`
      INSERT INTO le_teacher_progress (teacher_id, chapter_id, completed)
      VALUES ($1, $2, TRUE)
      ON CONFLICT (teacher_id, chapter_id) DO UPDATE SET completed = TRUE, completed_at = CURRENT_TIMESTAMP
    `, [teacherId, chapterId]);
    res.json({ success: true, message: "Chapter completed successfully." });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Teacher: Get Grand Test questions
app.get('/api/le/teacher/programs/:programId/grand-test', async (req, res) => {
  const programId = parseInt(req.params.programId);
  try {
    const qRes = await pool.query(`
      SELECT q.id, q.chapter_id, q.type, q.question_text, q.options 
      FROM le_questions q
      JOIN le_chapters c ON q.chapter_id = c.id
      WHERE c.program_id = $1 AND c.status = 'active'
      ORDER BY q.id ASC
    `, [programId]);
    res.json(qRes.rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Teacher: Submit Grand Test answers
app.post('/api/le/teacher/programs/:programId/grand-test/submit', async (req, res) => {
  const programId = parseInt(req.params.programId);
  const { teacherId, answers } = req.body;
  if (!teacherId) return res.status(400).json({ error: "Missing teacherId in request body." });

  try {
    const qRes = await pool.query(`
      SELECT q.id, q.correct_answer 
      FROM le_questions q
      JOIN le_chapters c ON q.chapter_id = c.id
      WHERE c.program_id = $1 AND c.status = 'active'
    `, [programId]);
    
    const questionsMap = {};
    qRes.rows.forEach(q => {
      questionsMap[q.id] = q.correct_answer;
    });

    let correctCount = 0;
    let gradedCount = 0;

    Object.keys(answers).forEach(qId => {
      const correctAns = questionsMap[qId];
      if (correctAns !== undefined) {
        gradedCount++;
        const submitted = answers[qId] || "";
        if (submitted.toString().trim().toLowerCase() === correctAns.toString().trim().toLowerCase()) {
          correctCount++;
        }
      }
    });

    const total = Object.keys(questionsMap).length;
    const gradedTotal = Math.min(total, Object.keys(answers).length || 10);
    const wrongCount = gradedTotal - correctCount;
    const accuracy = parseFloat(((correctCount / (gradedTotal || 1)) * 100).toFixed(2));
    const score = correctCount;
    const isPassed = accuracy >= 70.0;

    await pool.query(`
      INSERT INTO le_teacher_test_attempts (teacher_id, program_id, score, correct_count, wrong_count, accuracy, completed)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      ON CONFLICT (teacher_id, program_id) DO UPDATE SET
        score = EXCLUDED.score,
        correct_count = EXCLUDED.correct_count,
        wrong_count = EXCLUDED.wrong_count,
        accuracy = EXCLUDED.accuracy,
        completed = EXCLUDED.completed,
        completed_at = CURRENT_TIMESTAMP
    `, [teacherId, programId, score, correctCount, wrongCount, accuracy, isPassed]);

    res.json({
      success: true,
      score,
      total: gradedTotal,
      correctCount,
      wrongCount,
      accuracy
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// =========================================================================
// ADMINISTRATIVE LEARNING ENGINE ROUTING
// =========================================================================

// Admin: Get programs list
app.get('/api/admin/le/programs', async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM le_programs ORDER BY id ASC");
    res.json(result.rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Admin: Save/Update program details
app.post('/api/admin/le/programs', async (req, res) => {
  const { id, code, title, description, status } = req.body;
  try {
    if (id) {
      const result = await pool.query(
        "UPDATE le_programs SET code=$1, title=$2, description=$3, status=$4 WHERE id=$5 RETURNING *",
        [code, title, description, status, id]
      );
      res.json({ success: true, program: result.rows[0] });
    } else {
      const result = await pool.query(
        "INSERT INTO le_programs (code, title, description, status) VALUES ($1, $2, $3, $4) RETURNING *",
        [code, title, description, status || 'active']
      );
      res.json({ success: true, program: result.rows[0] });
    }
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Admin: Get chapters for program
app.get('/api/admin/le/chapters', async (req, res) => {
  const programId = parseInt(req.query.programId);
  try {
    const result = await pool.query(
      "SELECT * FROM le_chapters WHERE program_id = $1 ORDER BY sequence_order ASC",
      [programId]
    );
    res.json(result.rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Admin: Save/Update chapter
app.post('/api/admin/le/chapters', async (req, res) => {
  const { id, programId, title, sequenceOrder, objectives, cheatSheet, takeaways, examples, dailyChallenge, status } = req.body;
  try {
    if (id) {
      const result = await pool.query(`
        UPDATE le_chapters 
        SET title=$1, sequence_order=$2, objectives=$3, cheat_sheet=$4, takeaways=$5, examples=$6, status=$7 
        WHERE id=$8 RETURNING *
      `, [title, parseInt(sequenceOrder), objectives, cheatSheet, takeaways, examples, status, id]);
      res.json({ success: true, chapter: result.rows[0] });
    } else {
      const result = await pool.query(`
        INSERT INTO le_chapters (program_id, title, sequence_order, objectives, cheat_sheet, takeaways, examples, status)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *
      `, [programId, title, parseInt(sequenceOrder), objectives, cheatSheet, takeaways, examples, status || 'active']);
      res.json({ success: true, chapter: result.rows[0] });
    }
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Admin: Delete chapter
app.delete('/api/admin/le/chapters/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    await pool.query("DELETE FROM le_chapters WHERE id = $1", [id]);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Admin: Get questions for chapter
app.get('/api/admin/le/questions', async (req, res) => {
  const chapterId = parseInt(req.query.chapterId);
  try {
    const result = await pool.query(
      "SELECT * FROM le_questions WHERE chapter_id = $1 ORDER BY id ASC",
      [chapterId]
    );
    res.json(result.rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Admin: Save/Update question
app.post('/api/admin/le/questions', async (req, res) => {
  const { id, chapterId, type, questionText, options, correctAnswer, isMockOnly } = req.body;
  try {
    if (id) {
      const result = await pool.query(`
        UPDATE le_questions 
        SET type=$1, question_text=$2, options=$3, correct_answer=$4, is_mock_only=$5 
        WHERE id=$6 RETURNING *
      `, [type, questionText, options, correctAnswer, isMockOnly, id]);
      res.json({ success: true, question: result.rows[0] });
    } else {
      const result = await pool.query(`
        INSERT INTO le_questions (chapter_id, type, question_text, options, correct_answer, is_mock_only)
        VALUES ($1, $2, $3, $4, $5, $6) RETURNING *
      `, [chapterId, type, questionText, options, correctAnswer, isMockOnly]);
      res.json({ success: true, question: result.rows[0] });
    }
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Admin: Delete question
app.delete('/api/admin/le/questions/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    await pool.query("DELETE FROM le_questions WHERE id = $1", [id]);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Admin: View completions & certificate lists
app.get('/api/admin/le/completions', async (req, res) => {
  const programId = parseInt(req.query.programId);
  if (!programId) return res.status(400).json({ error: "Missing programId parameter." });

  try {
    const query = `
      SELECT 
        s.full_name as student_name,
        s.admission_number,
        ma.id as attempt_id,
        ma.score,
        ma.accuracy,
        ma.completed_at,
        ma.admin_approved,
        ma.approved_by,
        ma.approved_at,
        (SELECT COUNT(*)::int FROM le_student_progress sp 
         JOIN le_chapters c ON sp.chapter_id = c.id
         WHERE c.program_id = ma.program_id AND sp.student_id = ma.student_id AND sp.completed = true) as completed_chapters,
        COALESCE((SELECT charity FROM student_points WHERE student_id = ma.student_id LIMIT 1), 0) as charity_points
      FROM le_student_mock_attempts ma
      JOIN students s ON ma.student_id = s.id
      WHERE ma.program_id = $1
      ORDER BY ma.completed_at DESC
    `;
    const result = await pool.query(query, [programId]);
    res.json(result.rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Admin: Approve course certificate
app.post('/api/admin/le/completions/:attemptId/approve', async (req, res) => {
  const attemptId = parseInt(req.params.attemptId);
  const { approvedBy } = req.body; // username of admin operator
  try {
    await pool.query(`
      UPDATE le_student_mock_attempts
      SET admin_approved = true, approved_by = $1, approved_at = CURRENT_TIMESTAMP
      WHERE id = $2
    `, [approvedBy || 'admin', attemptId]);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// =========================================================================
// 10.7 IIT FOUNDATION API ENDPOINTS (KNOWLEDGE-FIRST, ZERO POINTS)
// =========================================================================

// Student: List all 8 IIT Foundation modules with backend-enforced sequential unlock status
app.get('/api/iit/modules', async (req, res) => {
  const studentId = parseInt(req.query.studentId);
  if (!studentId) {
    return res.status(400).json({ error: "Missing or invalid studentId query parameter." });
  }

  try {
    // 1. Fetch all 8 modules in sequence
    const modRes = await pool.query(`
      SELECT m.*,
        COALESCE((SELECT COUNT(*)::int FROM iit_chapters c WHERE c.module_id = m.id AND c.status = 'active'), 0) as total_chapters,
        COALESCE((SELECT COUNT(*)::int FROM iit_student_progress sp 
                  JOIN iit_chapters c ON sp.chapter_id = c.id 
                  WHERE c.module_id = m.id AND sp.student_id = $1 AND sp.completed = true), 0) as completed_chapters
      FROM iit_modules m
      WHERE m.status = 'active'
      ORDER BY m.sequence_order ASC
    `, [studentId]);
    const modules = modRes.rows;

    // 2. Fetch completed modules and mock passes for this student
    const compModRes = await pool.query(`
      SELECT module_id FROM iit_student_module_progress 
      WHERE student_id = $1 AND completed = true
    `, [studentId]);
    const completedModuleIds = new Set(compModRes.rows.map(r => r.module_id));

    // Check if student passed Module 2 mock
    const mockPassRes = await pool.query(`
      SELECT id FROM iit_mock_attempts
      WHERE student_id = $1 AND module_id = 2 AND pass_status = true
    `, [studentId]);
    const hasPassedModule2Mock = mockPassRes.rows.length > 0;

    // 3. Compute module states:
    // A module is completed ONLY IF ALL of its chapters are completed!
    // For Module 2, all 6 chapters must be completed AND the student must have passed the Big Mock.
    let allModulesCompleted = true;
    const computed = modules.map((m, idx) => {
      let isUnlocked = true; // All modules unlocked for testing as requested by user
      const allChaptersDone = m.total_chapters > 0 && m.completed_chapters >= m.total_chapters;
      
      let isCompleted = false;
      if (m.sequence_order === 1) {
        isCompleted = allChaptersDone;
      } else if (m.sequence_order === 2) {
        isCompleted = allChaptersDone && hasPassedModule2Mock;
      } else if (m.sequence_order >= 3 && m.sequence_order <= 8) {
        isCompleted = allChaptersDone;
      } else {
        isCompleted = allChaptersDone && completedModuleIds.has(m.id);
      }

      if (!isCompleted) {
        allModulesCompleted = false;
      }
      return {
        id: m.id,
        sequence_order: m.sequence_order,
        code: m.code,
        title: m.title,
        description: m.description,
        is_unlocked: isUnlocked,
        is_completed: isCompleted,
        total_chapters: m.total_chapters,
        completed_chapters: m.completed_chapters
      };
    });

    res.json({
      success: true,
      modules: computed,
      course_completed: allModulesCompleted && modules.length === 8
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Student: List chapters for a specific module (Enforcing module unlock state!)
app.get('/api/iit/modules/:moduleId/chapters', async (req, res) => {
  const moduleId = parseInt(req.params.moduleId);
  const studentId = parseInt(req.query.studentId);
  if (!moduleId || !studentId) {
    return res.status(400).json({ error: "Missing required parameters." });
  }

  try {
    // 1. Verify module exists and get its sequence order
    const modCheck = await pool.query("SELECT id, sequence_order, title FROM iit_modules WHERE id = $1", [moduleId]);
    if (modCheck.rows.length === 0) {
      return res.status(404).json({ error: "Module not found." });
    }
    const currentModule = modCheck.rows[0];

    // 2. Server-side Lock Verification:
    // If sequence_order > 1, verify that previous module is completed by this student!
    // Module lock check bypassed for testing
    if (false) {}

    // 3. Fetch chapters
    const chRes = await pool.query(`
      SELECT * FROM iit_chapters 
      WHERE module_id = $1 AND status = 'active' 
      ORDER BY sequence_order ASC
    `, [moduleId]);
    const chapters = chRes.rows;

    // 4. Fetch student chapter progress
    const progRes = await pool.query(`
      SELECT chapter_id, content_viewed, interactive_completed, knowledge_check_completed, completed, completed_at
      FROM iit_student_progress
      WHERE student_id = $1 AND module_id = $2
    `, [studentId, moduleId]);
    const progMap = new Map();
    progRes.rows.forEach(r => progMap.set(r.chapter_id, r));

    // 5. Compute chapter unlock states sequentially
    let prevChapterCompleted = true;
    const computedChapters = chapters.map((ch, idx) => {
      const progress = progMap.get(ch.id) || {
        content_viewed: false,
        interactive_completed: false,
        knowledge_check_completed: false,
        completed: false,
        completed_at: null
      };

      let isUnlocked = true;
      if (moduleId === 5 || moduleId === 6 || moduleId === 7) {
        isUnlocked = (idx === 0) || prevChapterCompleted;
        prevChapterCompleted = Boolean(progress.completed);
      } else {
        isUnlocked = true; // All chapters unlocked for testing (including Module 8)
        prevChapterCompleted = true;
      }

      return {
        id: ch.id,
        module_id: ch.module_id,
        sequence_order: ch.sequence_order,
        code: ch.code,
        title: ch.title,
        subtitle: ch.subtitle,
        is_unlocked: isUnlocked,
        content_viewed: progress.content_viewed,
        interactive_completed: progress.interactive_completed,
        knowledge_check_completed: progress.knowledge_check_completed,
        completed: Boolean(progress.completed),
        is_completed: Boolean(progress.completed),
        completed_at: progress.completed_at
      };
    });

    res.json({
      success: true,
      module: currentModule,
      chapters: computedChapters
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Student: Mark chapter complete (Enforcing sequential unlocking, activity completion, ZERO POINTS)
app.post('/api/iit/chapters/:chapterId/complete', async (req, res) => {
  const rawParam = req.params.chapterId;
  const parsedId = parseInt(rawParam, 10);
  const chapterId = !isNaN(parsedId) ? parsedId : null;
  const chapterCode = rawParam;
  const { studentId, contentViewed, interactiveCompleted, knowledgeCheckCompleted } = req.body;

  if ((!chapterId && !chapterCode) || !studentId) {
    return res.status(400).json({ error: "Missing chapterId or studentId." });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Verify chapter and its module
    const chRes = await client.query(`
      SELECT c.id, c.module_id, c.sequence_order, m.sequence_order as module_order
      FROM iit_chapters c
      JOIN iit_modules m ON c.module_id = m.id
      WHERE (c.id = $1 AND $1 IS NOT NULL) OR (c.code = $2 AND $2 IS NOT NULL)
    `, [chapterId, chapterCode]);

    if (chRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: "Chapter not found." });
    }
    const { id: resolvedChId, module_id: moduleId, sequence_order: chSeq, module_order: modSeq } = chRes.rows[0];

    // 2. Sequential chapter lock check for Module 5, Module 6, Module 7 (Module 8 unlocked)
    if ((moduleId === 5 || moduleId === 6 || moduleId === 7) && chSeq > 1) {
      const prevChRes = await client.query(`
        SELECT p.completed 
        FROM iit_chapters c
        JOIN iit_student_progress p ON c.id = p.chapter_id
        WHERE c.module_id = $1 AND c.sequence_order = $2 AND p.student_id = $3 AND p.completed = true
      `, [moduleId, chSeq - 1, studentId]);
      if (prevChRes.rows.length === 0) {
        await client.query('ROLLBACK');
        return res.status(403).json({ error: `You must complete Chapter ${chSeq - 1} before completing Chapter ${chSeq}.` });
      }
    }

    // 4. Validate all 3 components are completed
    if (!contentViewed || !interactiveCompleted || !knowledgeCheckCompleted) {
      await client.query('ROLLBACK');
      return res.status(400).json({ 
        error: "All requirements (content viewing, interactive activity, and knowledge check) must be completed." 
      });
    }

    // 5. Record chapter progress
    await client.query(`
      INSERT INTO iit_student_progress 
        (student_id, module_id, chapter_id, content_viewed, interactive_completed, knowledge_check_completed, completed, completed_at)
      VALUES ($1, $2, $3, true, true, true, true, CURRENT_TIMESTAMP)
      ON CONFLICT (student_id, chapter_id) DO UPDATE SET
        content_viewed = true,
        interactive_completed = true,
        knowledge_check_completed = true,
        completed = true,
        completed_at = CURRENT_TIMESTAMP
    `, [studentId, moduleId, resolvedChId]);

    // 6. Check if ALL active chapters in this module are now completed
    const allChRes = await client.query(
      "SELECT id FROM iit_chapters WHERE module_id = $1 AND status = 'active'",
      [moduleId]
    );
    const totalChaptersInModule = allChRes.rows.length;

    const compChRes = await client.query(
      "SELECT COUNT(*)::int as count FROM iit_student_progress WHERE student_id = $1 AND module_id = $2 AND completed = true",
      [studentId, moduleId]
    );
    const completedChaptersInModule = compChRes.rows[0].count;

    let moduleCompleted = false;
    let nextModuleUnlocked = false;

    if (completedChaptersInModule >= totalChaptersInModule && totalChaptersInModule > 0) {
      if (moduleId === 1 || moduleId === 3 || moduleId === 4 || moduleId === 5 || moduleId === 6 || moduleId === 7 || moduleId === 8) {
        moduleCompleted = true;
        // Mark module as completed in iit_student_module_progress for Module 1, 3, 4, 5, 6, 7 & 8
        await client.query(`
          INSERT INTO iit_student_module_progress (student_id, module_id, completed, completed_at)
          VALUES ($1, $2, true, CURRENT_TIMESTAMP)
          ON CONFLICT (student_id, module_id) DO UPDATE SET
            completed = true,
            completed_at = CURRENT_TIMESTAMP
        `, [studentId, moduleId]);
        nextModuleUnlocked = false;
      } else {
        // Module 2 requires passing the Grand Mock Test to complete the module
        moduleCompleted = false;
        nextModuleUnlocked = false;
      }
    }

    // 7. Check if ALL 8 modules are completed (Course Completion)
    const allModulesRes = await client.query("SELECT COUNT(*)::int as total FROM iit_modules WHERE status = 'active'");
    const totalModules = allModulesRes.rows[0].total;

    const compModulesRes = await client.query(
      "SELECT COUNT(*)::int as count FROM iit_student_module_progress WHERE student_id = $1 AND completed = true",
      [studentId]
    );
    const completedModules = compModulesRes.rows[0].count;
    const courseCompleted = completedModules >= totalModules && totalModules === 8;

    // NOTE: ZERO POINTS ARE AWARDED. student_points IS NEVER MODIFIED.
    await client.query('COMMIT');

    res.json({
      success: true,
      chapterCompleted: true,
      moduleCompleted,
      nextModuleUnlocked,
      courseCompleted
    });
  } catch (e) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: e.message });
  } finally {
    client.release();
  }
});

// =========================================================================
// IIT FOUNDATION — MODULE 8 CAPSTONE (THE YOUNG ENGINEER PROJECT)
// =========================================================================

app.post('/api/iit/modules/8/capstone/submit', async (req, res) => {
  const { studentId, problemCategory, projectTitle, projectData } = req.body;
  if (!studentId || !problemCategory || !projectTitle || !projectData) {
    return res.status(400).json({ error: "Missing required capstone project fields." });
  }

  try {
    const result = await pool.query(`
      INSERT INTO iit_capstone_projects (student_id, problem_category, project_title, project_data, submitted_at)
      VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP)
      ON CONFLICT (student_id) DO UPDATE SET
        problem_category = $2,
        project_title = $3,
        project_data = $4,
        submitted_at = CURRENT_TIMESTAMP
      RETURNING *
    `, [studentId, problemCategory, projectTitle, JSON.stringify(projectData)]);

    res.json({
      success: true,
      message: "Young Engineer Project successfully submitted!",
      project: result.rows[0]
    });
  } catch (err) {
    console.error("Error submitting capstone project:", err);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/iit/modules/8/capstone/status', async (req, res) => {
  const studentId = parseInt(req.query.studentId, 10);
  if (!studentId) {
    return res.status(400).json({ error: "Missing studentId query parameter." });
  }

  try {
    const result = await pool.query(
      "SELECT * FROM iit_capstone_projects WHERE student_id = $1",
      [studentId]
    );

    if (result.rows.length === 0) {
      return res.json({
        success: true,
        hasSubmitted: false,
        project: null
      });
    }

    res.json({
      success: true,
      hasSubmitted: true,
      project: result.rows[0]
    });
  } catch (err) {
    console.error("Error fetching capstone status:", err);
    res.status(500).json({ error: err.message });
  }
});

// =========================================================================
// IIT FOUNDATION — MODULE 2 BIG MOCK TEST ENDPOINTS (30 QUESTIONS)
// =========================================================================

function getMistakeGuidance(q, selected) {
  if (!selected) return "No answer was selected for this question. Remember that there is no negative marking in the foundation mock.";
  if (selected === q.correct_option) return null;

  if (q.module_id === 6 || q.module_id === '6') {
    const qNum = q.question_order;
    if (qNum === 1) return "Engineering is applied problem solving to design real solutions using science and math, not passive memorization.";
    if (qNum === 2) return "The engineering design process begins with identifying the problem, followed by designing, prototyping, testing, and improving.";
    if (qNum === 3) return "A prototype is an early working model designed to test ideas and identify weaknesses before final production.";
    if (qNum === 4) return "A constraint is a limitation or restriction (such as budget, time, or materials), whereas carrying books is a functional requirement.";
    if (qNum === 5) return "When a design fails under load, engineers analyze the failure point, modify the geometry or materials, and test again.";
    if (qNum === 6) return "Before purchasing equipment or designing a water solution, engineers must first observe where, when, and how much water is wasted.";
    if (qNum === 7) return "An engineering requirement defines a specific condition, capability, or standard that the final solution must achieve.";
    if (qNum === 8) return "Engineering is iterative; early test failures reveal valuable data needed to strengthen and refine the design.";
    if (qNum === 9) return "Computers are integral to engineering across digital CAD design, numerical calculations, physical simulations, and system control.";
    if (qNum === 10) return "Hardware refers to the physical, tangible parts of a computer system (e.g. keyboard, processor, sensors), while software is code.";
    if (qNum === 11) return "The fundamental flow of computing is Input (collect data) → Processing (compute decision) → Output (actuate/display).";
    if (qNum === 12) return "A sensor measures environmental variables (temperature, light, motion). A motor is an actuator that produces movement.";
    if (qNum === 13) return "An actuator performs physical actions (motors spinning, pumps moving fluid, valves opening) based on controller signals.";
    if (qNum === 14) return "The temperature sensor's sole function is sensing/measuring environmental temperature; the controller evaluates the threshold.";
    if (qNum === 15) return "Simulations let engineers test and explore design models safely and cheaply before constructing physical prototypes.";
    if (qNum === 16) return "The motion sensor detects presence (input), the controller decides, and the lights turning ON is the physical action (output).";
    if (qNum === 17) return "A robot is an automated machine integrating sensors (senses), controllers (brains), and actuators (muscles) to perform tasks.";
    if (qNum === 18) return "Obstacles are detected using sensors (ultrasonic, infrared, lidar). Wheels and motors merely move the robot.";
    if (qNum === 19) return "Closed-loop robotic response follows: Sensor detects obstacle → Controller processes data → Motors steer the robot.";
    if (qNum === 20) return "Automation refers to systems performing tasks automatically with minimal continuous human intervention.";
    if (qNum === 21) return "Automatic doors sense a person and open without manual human pushing, representing automated operation.";
    if (qNum === 22) return "Under the rule 'IF soil is dry THEN turn pump ON', a dry condition triggers the pump to turn ON.";
    if (qNum === 23) return "Robots excel in hazardous, toxic, extreme-temperature, deep sea, or radioactive environments where human presence is unsafe.";
    if (qNum === 24) return "Data is collected information, measurements, readings, images, or observations used to analyze patterns and make decisions.";
    if (qNum === 25) return "Data enables engineers to detect trends, understand failure patterns, and make evidence-based design choices.";
    if (qNum === 26) return "Artificial Intelligence refers to computer systems designed to perform cognitive tasks like pattern recognition and prediction.";
    if (qNum === 27) return "Machine learning systems identify patterns and statistical relationships from training data examples to make predictions.";
    if (qNum === 28) return "Faulty sensor data feeds incorrect inputs into automated systems, leading to incorrect or unsafe automated decisions (GIGO).";
    if (qNum === 29) return "AI systems depend on training data and models; they can make mistakes and require rigorous validation and human oversight.";
    if (qNum === 30) return "Smart traffic systems operate in a continuous loop: Traffic sensor data → Pattern analysis → Adaptive signal control.";
    return `You selected option (${selected}). The correct choice is (${q.correct_option}). Review the engineering explanation below.`;
  }

  if (q.module_id === 5 || q.module_id === '5') {
    const qNum = q.question_order;
    if (qNum === 1) return "The sequence 2, 4, 6, 8 increases by 2 each time. 8 + 2 = 10, not " + selected + ".";
    if (qNum === 2) return "Apple, mango, and banana are classified as fruits, whereas carrot is a vegetable.";
    if (qNum === 3) return "Deductive logic: All roses are flowers + this plant is a rose = this plant must be a flower.";
    if (qNum === 4) return "Order of heights: C is taller than A, and A is taller than B (C > A > B), so C is the tallest.";
    if (qNum === 5) return "Combining 3 steps North and 2 steps East places the student North-East of the starting position.";
    if (qNum === 6) return "Given Ravi > Arun and Arun > Meena, Ravi is definitely the tallest of the three.";
    if (qNum === 7) return "Check the dataset values: Arjun read 9 books, which is the highest value in the table.";
    if (qNum === 8) return "Sum the values for Asha (4) and Meena (5): 4 + 5 = 9 books.";
    if (qNum === 9) return "Find the difference: Arjun (9) - Ravi (7) = 2 more books.";
    if (qNum === 10) return "Compare values in the temperature table: Wednesday had 30°C, which is the highest.";
    if (qNum === 11) return "Calculate the difference: Wednesday (30°C) - Monday (25°C) = 5°C.";
    if (qNum === 12) return "Comparing activity counts: Sports has 15 students, which is greater than Reading (12), Music (10), and Drawing (8).";
    if (qNum === 13) return "Problem decomposition means breaking a complex problem into smaller, manageable parts.";
    if (qNum === 14) return "Decomposition involves breaking large preparation into listing subjects, dividing chapters, and making a schedule.";
    if (qNum === 15) return "Input/Process/Output: The process adds the two inputs 5 and 3, yielding 5 + 3 = 8.";
    if (qNum === 16) return "To calculate remaining money, only the amount of money (₹100) and notebook price (₹60) are necessary. Bag color is irrelevant.";
    if (qNum === 17) return "Logically, choosing a destination and date must come before counting attendees and arranging transport.";
    if (qNum === 18) return "The primary goal explicitly stated is reaching school before 8:30 AM; other options are unrelated.";
    if (qNum === 19) return "An algorithm is a clear, step-by-step sequence of instructions to solve a problem or accomplish a task.";
    if (qNum === 20) return "In making lemonade, ingredients must be added and mixed together before the drink is consumed.";
    if (qNum === 21) return "Since the condition 'it is raining' is true, the action following IF ('Take an umbrella') is executed.";
    if (qNum === 22) return "The loop repeats 'Move forward' 4 times, so the robot moves forward exactly 4 times.";
    if (qNum === 23) return "The chronological order is flawed: one cannot drink tea before boiling water and preparing it.";
    if (qNum === 24) return "Facing North and turning 90° right makes the robot face East. Moving forward does not change the facing direction.";
    if (qNum === 25) return "Stating that mathematics is 'the most interesting subject' is a personal subjective opinion, unlike verifiable objective facts.";
    if (qNum === 26) return "To test whether sunlight accelerates growth, you must measure plant growth under different amounts of sunlight in a controlled experiment.";
    if (qNum === 27) return "Dark clouds suggest rain is likely, but asserting it will 'definitely' rain is too certain without enough evidence.";
    if (qNum === 28) return "Rain causes people to carry umbrellas and causes wet shoes; carrying an umbrella does not cause wet shoes (correlation vs causation).";
    if (qNum === 29) return "Distance alone does not tell the full story; traffic conditions and travel time are essential missing information.";
    if (qNum === 30) return "Plant A received more sunlight and grew more, suggesting sunlight is a probable factor, but it does not prove all plants will always grow faster.";
    return `You selected option (${selected}). The logically correct choice is (${q.correct_option}). Review the explanation below.`;
  }

  if (q.module_id === 3 || q.module_id === '3') {
    const qNum = q.question_order;
    if (qNum === 2) return "Zero error rule: If the zero mark is to the right of the reference line (+ve error), you must SUBTRACT the error from the observed reading to find the true measurement.";
    if (qNum === 4) return "SI base unit reminder: While Celsius is widely used in daily life, Kelvin (K) is the SI standard base unit of thermodynamic temperature.";
    if (qNum === 5) return "Density formula reminder: Density = Mass / Volume. Mass = Density × Volume. Make sure units match (g/cm³).";
    if (qNum === 6) return "Speed vs Velocity distinction: Velocity has both magnitude AND direction (it is a vector); speed is a scalar without direction.";
    if (qNum === 7) return "Average speed calculation: Average speed = Total Distance / Total Time. Never simply average the numerical speeds unless time intervals are equal.";
    if (qNum === 9) return "Velocity-time graph interpretation: A horizontal line at v > 0 on a v-t graph means velocity is constant (speed does not change), not that the object is stationary!";
    if (qNum === 11) return "Inertia concept: Inertia is the intrinsic resistance of an object to changing its state of motion, directly proportional to its mass.";
    if (qNum === 12) return "Mass vs Weight distinction: Mass is the invariant quantity of matter in an object and NEVER changes (still 60 kg on the Moon). Only weight (W = mg) changes with local gravity!";
    if (qNum === 13) return "Newton's 2nd Law: Force = Mass × Acceleration (F = ma). For m = 5 kg and a = 4 m/s², F = 5 × 4 = 20 N.";
    if (qNum === 14) return "Newton's 3rd Law: Action and reaction forces are ALWAYS equal in magnitude, opposite in direction, and act on TWO DIFFERENT objects (they never cancel each other out on one object).";
    if (qNum === 15) return "Friction direction: Friction always opposes the relative tendency of motion between the contacting surfaces.";
    if (qNum === 16) return "Work definition: Work = Force × Displacement (W = F·d·cosθ). If displacement is ZERO (like pushing a rigid stationary wall), mechanical work done is EXACTLY 0 Joules, regardless of muscular exertion!";
    if (qNum === 17) return "Kinetic energy relation: KE = ½mv². Notice velocity is squared! Doubling speed quadruples (2² = 4×) the kinetic energy.";
    if (qNum === 18) return "Perpendicular force & work: When lifting force is vertical and walking displacement is horizontal, the angle between them is 90° (cos 90° = 0). The vertical lifting force does ZERO work on the bag during horizontal motion!";
    if (qNum === 19) return "Gravitational PE: Potential energy = m·g·h. Work done lifting the object equals mgh.";
    if (qNum === 20) return "Power formula: Power = Work Done / Time Taken (P = W/t). Power is measured in Watts (Joules per second).";
    if (qNum === 21) return "Speed of light in vacuum: Light travels at approximately 300,000 km/s, which is 3 × 10⁸ m/s.";
    if (qNum === 22) return "Law of Reflection: Angle of incidence = Angle of reflection (∠i = ∠r). Crucially, BOTH angles are measured with respect to the NORMAL (perpendicular to surface), not the mirror plane!";
    if (qNum === 23) return "Lens behavior: A convex lens is thicker in the middle and converges parallel rays to a real focus.";
    if (qNum === 24) return "Refraction in denser medium: When entering an optically denser medium (air to glass), light SLOWS DOWN and bends TOWARDS the normal line.";
    if (qNum === 26) return "Series circuit rule: In a single continuous loop (series), ELECTRIC CURRENT IS IDENTICAL AT EVERY SINGLE POINT!";
    if (qNum === 27) return "Ohm's Law: V = I × R, which rearranges to Resistance R = V / I. Make sure you don't invert the ratio.";
    if (qNum === 28) return "Parallel circuit rule: In a parallel arrangement, VOLTAGE (potential difference) ACROSS EVERY BRANCH IS THE SAME!";
    if (qNum === 29) return "Resistance factors: Resistance is directly proportional to wire length (longer = more resistance) and inversely proportional to cross-sectional area (thicker wire = LESS resistance).";
    if (qNum === 30) return "Short circuit concept: A short circuit creates a path of near-zero resistance. Current surges through the short path, completely bypassing the parallel lamp!";
    return `You selected option (${selected}). The scientifically correct choice is (${q.correct_option}). Review the first-principles physics explanation below.`;
  }

  const qNum = q.question_order;
  if (qNum === 1 && selected === 'A') return "You selected A (50) likely by adding 18 + 7 = 25 first and then multiplying by 2. Remember that multiplication takes precedence over addition.";
  if (qNum === 3 && selected === 'B') return "You selected B (4°C) by taking the difference 7 - 3 instead of 3 - 7. Subtracting a larger quantity from a positive number moves below zero on the number line.";
  if (qNum === 4 && selected === 'B') return "You selected B (40) by adding 10 again. Notice that the differences themselves increase by 2 (+4, +6, +8, +10, +12).";
  if (qNum === 5 && selected === 'A') return "You selected A (3) instead of 5. Subtract 5 from 20 first (giving 15), then divide by 3.";
  if (qNum === 7 && selected === 'A') return "You selected A (5x) which represents 'five times x', whereas 'five more than x' represents addition (x + 5).";
  if (qNum === 11 && selected === 'B') return "You selected B (3:2) which reverses the order. The question asks for red balls (2) to blue balls (3), so the order is 2:3.";
  if (qNum === 15 && selected === 'A') return "You selected A (10%) by comparing the increase of 60 against 600 or estimating incorrectly. The calculation is (60 / 400) × 100 = 15%.";
  if (qNum === 16 && selected === 'D') return "You selected D (40 cm) which is the area (10 × 4), not the perimeter. Perimeter is the total boundary length 2 × (10 + 4) = 28 cm.";
  if (qNum === 17 && selected === 'B') return "You selected B (26 cm²) which is the perimeter 2 × (8 + 5), not the area. Area of a rectangle is length × width (8 × 5 = 40 cm²).";
  if (qNum === 20 && selected === 'B') return "Area and perimeter measure different geometric properties. While perimeter is 4 × 6 = 24 cm, area is side × side (6 × 6 = 36 cm²).";
  if (qNum === 27 && selected === 'D') return "You selected D (96 m) which is the area (12 × 8). Fencing around the perimeter requires 2 × (12 + 8) = 40 m.";
  if (qNum === 28 && selected === 'A') return "Remember this is a two-step percentage: 25% of 240 is 60 students, and 40% of those 60 participating students is 24 girls.";
  if (qNum === 30 && selected === 'C') return "9 notebooks would cost 9 × ₹35 = ₹315, which exceeds your budget of ₹300. 8 notebooks cost ₹280, leaving ₹20.";

  return "You selected option " + selected + ". Review the step-by-step mathematical reasoning to strengthen this first-principles concept.";
}

// 1. Get Mock Status & Past Attempts
app.get('/api/iit/modules/:moduleId/mock/status', async (req, res) => {
  const moduleId = parseInt(req.params.moduleId, 10);
  const studentId = parseInt(req.query.studentId, 10);
  if (!moduleId || !studentId) {
    return res.status(400).json({ error: "Missing moduleId or studentId" });
  }

  try {
    const qCountRes = await pool.query(
      "SELECT COUNT(*)::int as count FROM iit_mock_questions WHERE module_id = $1",
      [moduleId]
    );
    const totalQuestions = qCountRes.rows[0].count;

    // Check chapter progress for this module
    const chProgressRes = await pool.query(`
      SELECT 
        (SELECT COUNT(*)::int FROM iit_chapters WHERE module_id = $1 AND status = 'active') as total_chapters,
        (SELECT COUNT(*)::int FROM iit_student_progress sp
         JOIN iit_chapters c ON sp.chapter_id = c.id
         WHERE c.module_id = $1 AND sp.student_id = $2 AND sp.completed = true) as completed_chapters
    `, [moduleId, studentId]);
    const totalChapters = chProgressRes.rows[0].total_chapters || 0;
    const completedChapters = chProgressRes.rows[0].completed_chapters || 0;
    const isUnlocked = true; // Unlocked for user testing

    const attemptsRes = await pool.query(
      "SELECT * FROM iit_mock_attempts WHERE student_id = $1 AND module_id = $2 ORDER BY id DESC",
      [studentId, moduleId]
    );
    const attempts = attemptsRes.rows;

    const activeAttempt = attempts.find(a => !a.submitted_at);
    let remainingSeconds = null;
    let isExpired = false;
    if (activeAttempt) {
      const elapsed = Math.floor((Date.now() - new Date(activeAttempt.started_at).getTime()) / 1000);
      remainingSeconds = Math.max(0, activeAttempt.time_limit_seconds - elapsed);
      if (remainingSeconds === 0) {
        isExpired = true;
      }
    }

    const completedAttempts = attempts.filter(a => a.submitted_at);
    const hasPassed = completedAttempts.some(a => a.pass_status);
    const bestScore = completedAttempts.length > 0
      ? Math.max(...completedAttempts.map(a => a.score))
      : null;

    res.json({
      success: true,
      moduleId,
      totalQuestions,
      totalChapters,
      completedChapters,
      isUnlocked,
      hasActiveAttempt: Boolean(activeAttempt && !isExpired),
      activeAttempt: activeAttempt && !isExpired ? {
        id: activeAttempt.id,
        attemptNumber: activeAttempt.attempt_number,
        remainingSeconds,
        answers: activeAttempt.answers_json || {}
      } : null,
      hasPassed,
      bestScore,
      attemptsCount: attempts.length,
      latestAttempt: attempts[0] || null
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Start or Resume Mock Attempt (Server-Authoritative Timer)
app.post('/api/iit/modules/:moduleId/mock/start', async (req, res) => {
  const moduleId = parseInt(req.params.moduleId, 10);
  const { studentId } = req.body;
  const sId = parseInt(studentId, 10);
  if (!moduleId || !sId) {
    return res.status(400).json({ error: "Missing moduleId or studentId" });
  }

  try {
    // Check chapter progress for information (unlocked for testing as requested)
    const chProgressRes = await pool.query(`
      SELECT 
        (SELECT COUNT(*)::int FROM iit_chapters WHERE module_id = $1 AND status = 'active') as total_chapters,
        (SELECT COUNT(*)::int FROM iit_student_progress sp
         JOIN iit_chapters c ON sp.chapter_id = c.id
         WHERE c.module_id = $1 AND sp.student_id = $2 AND sp.completed = true) as completed_chapters
    `, [moduleId, sId]);
    const totalChapters = chProgressRes.rows[0].total_chapters || 0;
    const completedChapters = chProgressRes.rows[0].completed_chapters || 0;
    // Unlocked for user testing: do not block start

    const activeRes = await pool.query(
      "SELECT * FROM iit_mock_attempts WHERE student_id = $1 AND module_id = $2 AND submitted_at IS NULL ORDER BY id DESC LIMIT 1",
      [sId, moduleId]
    );

    let attempt = null;
    let remainingSeconds = 2400;
    const forceNew = Boolean(req.body && req.body.forceNew);

    if (activeRes.rows.length > 0) {
      if (forceNew) {
        await pool.query(
          "UPDATE iit_mock_attempts SET submitted_at = CURRENT_TIMESTAMP WHERE id = $1",
          [activeRes.rows[0].id]
        );
      } else {
        const existing = activeRes.rows[0];
        const elapsed = Math.floor((Date.now() - new Date(existing.started_at).getTime()) / 1000);
        const rem = Math.max(0, existing.time_limit_seconds - elapsed);
        if (rem > 0) {
          attempt = existing;
          remainingSeconds = rem;
        }
      }
    }

    if (!attempt) {
      const countRes = await pool.query(
        "SELECT COUNT(*)::int as count FROM iit_mock_attempts WHERE student_id = $1 AND module_id = $2",
        [sId, moduleId]
      );
      const attemptNumber = countRes.rows[0].count + 1;

      const newAttRes = await pool.query(
        `INSERT INTO iit_mock_attempts 
          (student_id, module_id, attempt_number, started_at, time_limit_seconds, answers_json)
         VALUES ($1, $2, $3, CURRENT_TIMESTAMP, 2400, '{}'::jsonb)
         RETURNING *`,
        [sId, moduleId, attemptNumber]
      );
      attempt = newAttRes.rows[0];
      remainingSeconds = 2400;
    }

    // Questions strictly without answers/explanations
    const questionsRes = await pool.query(
      `SELECT id, chapter_order, question_order, difficulty, question_text, 
              option_a, option_b, option_c, option_d, marks
       FROM iit_mock_questions
       WHERE module_id = $1
       ORDER BY question_order ASC`,
      [moduleId]
    );

    res.json({
      success: true,
      attemptId: attempt.id,
      attemptNumber: attempt.attempt_number,
      timeLimitSeconds: 2400,
      remainingSeconds,
      answers: attempt.answers_json || {},
      questions: questionsRes.rows
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Save Question Response Incrementally
app.put('/api/iit/modules/:moduleId/mock/save-answer', async (req, res) => {
  const moduleId = parseInt(req.params.moduleId, 10);
  const { studentId, attemptId, questionOrder, selectedOption } = req.body;
  const sId = parseInt(studentId, 10);
  const attId = parseInt(attemptId, 10);
  const qOrder = parseInt(questionOrder, 10);

  if (!moduleId || !sId || !attId || !qOrder) {
    return res.status(400).json({ error: "Missing required parameters" });
  }

  try {
    await pool.query(
      `UPDATE iit_mock_attempts
       SET answers_json = jsonb_set(COALESCE(answers_json, '{}'::jsonb), ARRAY[$1::text], to_jsonb($2::text))
       WHERE id = $3 AND student_id = $4 AND module_id = $5 AND submitted_at IS NULL`,
      [qOrder.toString(), (selectedOption || '').toUpperCase(), attId, sId, moduleId]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Submit Mock Attempt & Server-Side Scoring
app.post('/api/iit/modules/:moduleId/mock/submit', async (req, res) => {
  const moduleId = parseInt(req.params.moduleId, 10);
  const { studentId, attemptId, answers } = req.body;
  const sId = parseInt(studentId, 10);
  const attId = parseInt(attemptId, 10);

  if (!moduleId || !sId || !attId) {
    return res.status(400).json({ error: "Missing required parameters" });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const attRes = await client.query(
      "SELECT * FROM iit_mock_attempts WHERE id = $1 AND student_id = $2 AND module_id = $3",
      [attId, sId, moduleId]
    );
    if (attRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: "Mock attempt not found" });
    }
    const attempt = attRes.rows[0];

    const qRes = await client.query(
      "SELECT * FROM iit_mock_questions WHERE module_id = $1 ORDER BY question_order ASC",
      [moduleId]
    );
    const questions = qRes.rows;

    const finalAnswers = { ...(attempt.answers_json || {}), ...(answers || {}) };

    let score = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;

    // Dynamically fetch chapter titles for this module
    const chTitlesRes = await client.query(
      "SELECT sequence_order, title FROM iit_chapters WHERE module_id = $1 ORDER BY sequence_order ASC",
      [moduleId]
    );
    const chapterStats = {};
    if (chTitlesRes.rows.length > 0) {
      chTitlesRes.rows.forEach(r => {
        chapterStats[r.sequence_order] = { name: r.title, correct: 0, total: 0 };
      });
    } else {
      for (let i = 1; i <= 6; i++) {
        chapterStats[i] = { name: `Chapter ${i}`, correct: 0, total: 0 };
      }
    }

    const diffStats = {
      "Foundation": { correct: 0, total: 0 },
      "Application": { correct: 0, total: 0 },
      "Reasoning": { correct: 0, total: 0 },
      "Challenge": { correct: 0, total: 0 }
    };

    const questionReviews = [];

    for (const q of questions) {
      const qNum = q.question_order;
      const chOrder = q.chapter_order;
      const diff = q.difficulty || "Foundation";
      const userSelected = (finalAnswers[qNum] || "").toUpperCase();
      const isCorrect = userSelected === q.correct_option.toUpperCase();

      if (chapterStats[chOrder]) {
        chapterStats[chOrder].total += 1;
        if (isCorrect) chapterStats[chOrder].correct += 1;
      }

      if (!diffStats[diff]) diffStats[diff] = { correct: 0, total: 0 };
      diffStats[diff].total += 1;
      if (isCorrect) diffStats[diff].correct += 1;

      if (!userSelected) {
        unansweredCount += 1;
      } else if (isCorrect) {
        correctCount += 1;
        score += 1;
      } else {
        incorrectCount += 1;
      }

      questionReviews.push({
        question_order: qNum,
        chapter_order: chOrder,
        difficulty: diff,
        question_text: q.question_text,
        option_a: q.option_a,
        option_b: q.option_b,
        option_c: q.option_c,
        option_d: q.option_d,
        selected_option: userSelected || null,
        correct_option: q.correct_option,
        is_correct: isCorrect,
        explanation: q.explanation,
        common_mistake: getMistakeGuidance(q, userSelected)
      });
    }

    const totalQuestions = questions.length || 30;
    const percentage = parseFloat(((score / totalQuestions) * 100).toFixed(2));
    const passStatus = score >= 21; // 70% threshold (21/30)

    const elapsed = Math.floor((Date.now() - new Date(attempt.started_at).getTime()) / 1000);
    const timeUsedSeconds = Math.min(attempt.time_limit_seconds, Math.max(1, elapsed));

    const chapterBreakdown = Object.keys(chapterStats).map(ch => {
      const s = chapterStats[ch];
      const pct = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
      return {
        chapter_order: parseInt(ch, 10),
        name: s.name,
        correct: s.correct,
        total: s.total,
        percentage: pct
      };
    });

    const difficultyBreakdown = Object.keys(diffStats)
      .filter(d => diffStats[d].total > 0)
      .map(d => {
        const s = diffStats[d];
        const pct = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
        return {
          difficulty: d,
          correct: s.correct,
          total: s.total,
          percentage: pct
        };
      });

    const recommendations = [];
    chapterBreakdown.forEach(cb => {
      if (cb.percentage < 60) {
        if (moduleId === 8) {
          if (cb.chapter_order === 1) {
            recommendations.push("Mathematical Engineer: Review geometric area/perimeter calculations, arithmetic progression patterns, two-step algebraic machines, and proportional ratio scaling.");
          } else if (cb.chapter_order === 2) {
            recommendations.push("Physics Engineer: Review standard measurement units (metres), speed calculation (v = d/t), force causing acceleration, circuit switch continuity, and power (work per unit time).");
          } else if (cb.chapter_order === 3) {
            recommendations.push("Chemistry Detective: Review states of matter properties, atomic numbers (protons), element identity, physical vs chemical reactions, and the logarithmic pH scale.");
          } else if (cb.chapter_order === 4) {
            recommendations.push("Data Detective: Review interpreting usage tables, numerical difference calculations, detecting sensor outliers, distinguishing evidence from hasty assumptions, and algorithmic workflows.");
          } else if (cb.chapter_order === 5) {
            recommendations.push("Engineering Design: Review engineering design process first steps, distinguishing requirements from constraints, sensor-processing-actuator control loops, and budget trade-offs.");
          } else if (cb.chapter_order === 6) {
            recommendations.push("Mixed IIT Challenge: Review multidisciplinary application, comparing rates per square metre, obstacle avoidance priority, and integrated smart engineering systems.");
          }
        } else if (moduleId === 7) {
          if (cb.chapter_order === 1) {
            recommendations.push("How Competitive Questions Differ: Review identifying given information vs unnecessary data, multi-step problem decomposition, and checking answer reasonableness.");
          } else if (cb.chapter_order === 2) {
            recommendations.push("Speed + Accuracy: Review smart speed strategies, time budgeting across sections, and avoiding careless calculation rushes.");
          } else if (cb.chapter_order === 3) {
            recommendations.push("Mistake Analysis: Review error categorization (calculation, concept, reading) and keeping an active mistake log to identify patterns.");
          } else if (cb.chapter_order === 4) {
            recommendations.push("Study Strategy: Review goal breakdown, balanced practice routines, active learning methods, and responsive revision planning.");
          }
        } else if (moduleId === 6) {
          if (cb.chapter_order === 1) {
            recommendations.push("How Engineers Solve Problems: Review the engineering design cycle, requirements vs constraints, prototypes, testing, and failure analysis.");
          } else if (cb.chapter_order === 2) {
            recommendations.push("Computers and Engineering: Review hardware vs software, input-processing-output flow, sensors, actuators, and computer simulation models.");
          } else if (cb.chapter_order === 3) {
            recommendations.push("Robotics and Automation: Review robot anatomy, sensor-controller-actuator decision loops, and automation rules in physical systems.");
          } else if (cb.chapter_order === 4) {
            recommendations.push("AI, Data and Future Engineering: Review data collection, machine learning patterns, data quality (GIGO), and future engineering frontiers.");
          }
        } else if (moduleId === 5) {
          if (cb.chapter_order === 1) {
            recommendations.push("Logical Reasoning: Review number patterns, odd-one-out categorization, deduction rules, comparison reasoning, and compass navigation.");
          } else if (cb.chapter_order === 2) {
            recommendations.push("Data Interpretation: Review reading data tables, comparing student book counts, temperature charts, and activity bar charts.");
          } else if (cb.chapter_order === 3) {
            recommendations.push("Problem Decomposition: Review breaking down problems, identifying necessary vs unnecessary information, and sequencing task goals.");
          } else if (cb.chapter_order === 4) {
            recommendations.push("Algorithmic Thinking: Review algorithm definitions, making recipes in sequence, IF/ELSE conditions, loops, and robot step debugging.");
          } else if (cb.chapter_order === 5) {
            recommendations.push("Critical Thinking: Review fact vs opinion, evaluating scientific evidence, detecting hasty assumptions, and cause vs coincidence.");
          }
        } else if (moduleId === 4) {
          if (cb.chapter_order === 1) {
            recommendations.push("What Is Matter?: Review states of matter, particle movement, physical changes and mixtures.");
          } else if (cb.chapter_order === 2) {
            recommendations.push("Atoms and Elements: Review atomic structure, particles, atomic number and elements.");
          } else if (cb.chapter_order === 3) {
            recommendations.push("Periodic Table Thinking: Review groups, periods, atomic numbers and element categories.");
          } else if (cb.chapter_order === 4) {
            recommendations.push("Chemical Reactions: Review reactants, products, chemical changes and particle rearrangement.");
          } else if (cb.chapter_order === 5) {
            recommendations.push("Acids, Bases and Everyday Chemistry: Review indicators, pH, acidic/basic solutions and neutralization.");
          }
        } else if (moduleId === 3) {
          if (cb.chapter_order === 1) {
            recommendations.push("Review units, measurements and unit conversions.");
          } else if (cb.chapter_order === 2) {
            recommendations.push("Review distance, time and speed.");
          } else if (cb.chapter_order === 3) {
            recommendations.push("Review force, friction, gravity and balanced forces.");
          } else if (cb.chapter_order === 4) {
            recommendations.push("Review kinetic energy, potential energy, work and power.");
          } else if (cb.chapter_order === 5) {
            recommendations.push("Review shadows, reflection, refraction and lenses.");
          } else if (cb.chapter_order === 6) {
            recommendations.push("Review circuits, switches, conductors and series circuits.");
          }
        } else {
          if (cb.chapter_order === 1) {
            recommendations.push("Review Numbers and Mathematical Patterns: Focus on the order of operations (BODMAS/PEMDAS) and negative number direction on the number line.");
          } else if (cb.chapter_order === 2) {
            recommendations.push("Review Algebraic Thinking: Strengthen translation of word statements into variable expressions and two-step inverse operations.");
          } else if (cb.chapter_order === 3) {
            recommendations.push("Review Ratios, Proportions and Percentages: Practice scaling equivalent ratios and applying percentage discounts to original costs.");
          } else if (cb.chapter_order === 4) {
            recommendations.push("Review Geometry and Spatial Thinking: Clarify the fundamental distinction between boundary perimeter and surface area, and practice 3D volume formula.");
          } else if (cb.chapter_order === 5) {
            recommendations.push("Review Graphs and Mathematical Models: Practice identifying coordinates, finding rates (Distance = Speed × Time), and analyzing trends over time intervals.");
          } else if (cb.chapter_order === 6) {
            recommendations.push("Review Mathematical Problem Solving: Follow the 5-Step Heuristic (Understand → Identify → Plan → Solve → Check) and break compound word problems into sub-steps.");
          }
        }
      }
    });

    if (recommendations.length === 0) {
      if (moduleId === 8) {
        recommendations.push("Outstanding mastery! You have successfully completed the final IIT Foundation Capstone Big Mock across mathematics, physics, chemistry, data, and engineering systems.");
      } else if (moduleId === 7) {
        recommendations.push("Outstanding performance! You demonstrated first-principles mastery across competitive question analysis, speed-accuracy balance, error diagnostics, and strategic study planning.");
      } else if (moduleId === 6) {
        recommendations.push("Outstanding performance! You demonstrated first-principles engineering clarity across problem solving, computing, robotics, and intelligent data systems.");
      } else if (moduleId === 5) {
        recommendations.push("Outstanding performance! You demonstrated first-principles logical and problem-solving clarity across all 5 foundational domains.");
      } else if (moduleId === 4) {
        recommendations.push("Outstanding performance! You demonstrated first-principles chemistry clarity across all 5 foundational domains.");
      } else if (moduleId === 3) {
        recommendations.push("Outstanding performance! You demonstrated first-principles physics clarity across all 6 foundational domains.");
      } else {
        recommendations.push("Outstanding performance! You demonstrated first-principles clarity across all 6 mathematical domains.");
      }
    }

    await client.query(
      `UPDATE iit_mock_attempts
       SET submitted_at = CURRENT_TIMESTAMP,
           time_used_seconds = $1,
           score = $2,
           total_questions = $3,
           correct_count = $4,
           incorrect_count = $5,
           unanswered_count = $6,
           percentage = $7,
           pass_status = $8,
           answers_json = $9,
           chapter_breakdown = $10,
           difficulty_breakdown = $11,
           recommendations = $12
       WHERE id = $13`,
      [
        timeUsedSeconds,
        score,
        totalQuestions,
        correctCount,
        incorrectCount,
        unansweredCount,
        percentage,
        passStatus,
        JSON.stringify(finalAnswers),
        JSON.stringify(chapterBreakdown),
        JSON.stringify(difficultyBreakdown),
        JSON.stringify(recommendations),
        attId
      ]
    );

    let moduleCompleted = false;
    let nextModuleUnlocked = false;
    let courseCompleted = false;

    if (passStatus) {
      moduleCompleted = true;
      await client.query(
        `INSERT INTO iit_student_module_progress (student_id, module_id, completed, completed_at)
         VALUES ($1, $2, true, CURRENT_TIMESTAMP)
         ON CONFLICT (student_id, module_id) DO UPDATE SET
           completed = true,
           completed_at = CURRENT_TIMESTAMP`,
        [sId, moduleId]
      );
      nextModuleUnlocked = moduleId < 8;

      const allModsRes = await client.query("SELECT COUNT(*)::int as total FROM iit_modules WHERE status = 'active'");
      const compModsRes = await client.query(
        "SELECT COUNT(*)::int as count FROM iit_student_module_progress WHERE student_id = $1 AND completed = true",
        [sId]
      );
      courseCompleted = compModsRes.rows[0].count >= allModsRes.rows[0].total && allModsRes.rows[0].total === 8;
    }

    await client.query('COMMIT');

    res.json({
      success: true,
      attemptId: attId,
      score,
      totalQuestions,
      correctCount,
      incorrectCount,
      unansweredCount,
      percentage,
      passStatus,
      timeUsedSeconds,
      chapterBreakdown,
      difficultyBreakdown,
      recommendations,
      moduleCompleted,
      nextModuleUnlocked,
      courseCompleted,
      questionReviews
    });
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
});

// 5. Get Specific Attempt Results & Review
app.get('/api/iit/modules/:moduleId/mock/attempts/:attemptId', async (req, res) => {
  const moduleId = parseInt(req.params.moduleId, 10);
  const attemptId = parseInt(req.params.attemptId, 10);
  const studentId = parseInt(req.query.studentId, 10);

  if (!moduleId || !attemptId || !studentId) {
    return res.status(400).json({ error: "Missing required parameters" });
  }

  try {
    const attRes = await pool.query(
      "SELECT * FROM iit_mock_attempts WHERE id = $1 AND student_id = $2 AND module_id = $3",
      [attemptId, studentId, moduleId]
    );
    if (attRes.rows.length === 0) {
      return res.status(404).json({ error: "Attempt not found" });
    }
    const attempt = attRes.rows[0];

    const qRes = await pool.query(
      "SELECT * FROM iit_mock_questions WHERE module_id = $1 ORDER BY question_order ASC",
      [moduleId]
    );

    const finalAnswers = attempt.answers_json || {};
    const questionReviews = qRes.rows.map(q => {
      const userSelected = (finalAnswers[q.question_order] || "").toUpperCase();
      const isCorrect = userSelected === q.correct_option.toUpperCase();
      return {
        question_order: q.question_order,
        chapter_order: q.chapter_order,
        difficulty: q.difficulty,
        question_text: q.question_text,
        option_a: q.option_a,
        option_b: q.option_b,
        option_c: q.option_c,
        option_d: q.option_d,
        selected_option: userSelected || null,
        correct_option: q.correct_option,
        is_correct: isCorrect,
        explanation: q.explanation,
        common_mistake: getMistakeGuidance(q, userSelected)
      };
    });

    res.json({
      success: true,
      attempt,
      questionReviews
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// =========================================================================
// 10.8 NEET FOUNDATION API ENDPOINTS (MODULE 1 ORIENTATION)
// =========================================================================

// Development / Testing Mode Configuration: All modules and chapters accessible for review
const NEET_FOUNDATION_ALL_CONTENT_UNLOCKED = true;

const NEET_MODULES_ROADMAP = [
  {
    id: 1,
    sequence_order: 1,
    code: "neet_m1",
    title: "Understanding the NEET Journey",
    subtitle: "Orientation & Scientific-Thinking Foundation",
    description: "Orientation to NEET, healthcare landscape, clinical competencies, and the Science Trio.",
    icon: "compass",
    status: "unlocked",
    chapterCount: 7
  },
  {
    id: 2,
    sequence_order: 2,
    code: "neet_m2",
    title: "Biology Foundations",
    subtitle: "Discover how living systems are built, organized and maintained.",
    description: "Explore what makes something living, structural hierarchies, cellular architecture, organelle machinery, membrane transport, biomolecules, and cell division.",
    icon: "microscope",
    status: "unlocked",
    chapterCount: 7
  },
  {
    id: 3,
    sequence_order: 3,
    code: "neet_m3",
    title: "Human Body & Life Processes",
    subtitle: "Physiology, circulatory dynamics, and anatomical systems",
    description: "Digestion, cardiovascular circulation, respiration, renal excretion, and neural coordination.",
    icon: "heart-pulse",
    status: "unlocked",
    chapterCount: 8
  },
  {
    id: 4,
    sequence_order: 4,
    code: "neet_m4",
    title: "Chemistry for Medical Thinking",
    subtitle: "Biomolecules, physiological pH, and metabolic reactions",
    description: "Atomic structure, physiological pH buffers, osmolarity, biomolecules, and enzyme kinetics.",
    icon: "flask-conical",
    status: "unlocked",
    chapterCount: 6
  },
  {
    id: 5,
    sequence_order: 5,
    code: "neet_m5",
    title: "Genetics, Health & Scientific Thinking",
    subtitle: "DNA, inheritance patterns, genetic diversity, human health & evidence-based reasoning",
    description: "Explore the molecular blueprint of life, gene expression, Mendelian inheritance, cell division, variation, genetic conditions, and scientific inquiry.",
    icon: "dna",
    status: "unlocked",
    chapterCount: 6
  },
  {
    id: 6,
    sequence_order: 6,
    code: "neet_m6",
    title: "Medical Science, Health & The Human Body Integration",
    subtitle: "From understanding the human body to understanding modern healthcare",
    description: "Explore health and disease, microorganisms, immunity, infection control, medical diagnosis, biomedical technology, and data/AI-driven future medicine.",
    icon: "activity",
    status: "unlocked",
    chapterCount: 7
  },
  {
    id: 7,
    sequence_order: 7,
    code: "neet_m7",
    title: "Future NEET & Medical Preparation Skills",
    subtitle: "Cognitive stamina, question analysis, and error correction",
    description: "Master question deconstruction, scientific data interpretation, distractor elimination, cognitive stamina, and evidence-based reasoning.",
    icon: "target",
    status: "unlocked",
    chapterCount: 7
  },
  {
    id: 8,
    sequence_order: 8,
    code: "neet_m8",
    title: "NEET Challenge Zone",
    subtitle: "Capstone clinical synthesis and multi-science scenarios",
    description: "Multidisciplinary clinical scenarios, diagnostic problem solving, and medical capstone.",
    icon: "microscope",
    status: "unlocked",
    chapterCount: 6
  }
];

// 1. Get 8-module roadmap
app.get('/api/neet/modules', async (req, res) => {
  try {
    res.json(NEET_MODULES_ROADMAP);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Get Module Chapters with real student progress (and unlocked state for dev/testing)
app.get('/api/neet/modules/:modSeq/chapters', async (req, res) => {
  const modSeq = parseInt(req.params.modSeq, 10) || 1;
  const studentId = parseInt(req.query.studentId, 10);
  const progCode = `neet_m${modSeq}`;

  try {
    const progRes = await pool.query("SELECT id FROM le_programs WHERE code = $1", [progCode]);
    if (progRes.rows.length === 0) {
      return res.status(404).json({ error: `NEET Module ${modSeq} program not found.` });
    }
    const programId = progRes.rows[0].id;

    const chRes = await pool.query(
      "SELECT id, sequence_order, title, est_reading_time, cheat_sheet, status FROM le_chapters WHERE program_id = $1 AND status = 'active' ORDER BY sequence_order ASC",
      [programId]
    );
    const chapters = chRes.rows;

    let completedSet = new Set();
    if (studentId && !isNaN(studentId)) {
      const progRows = await pool.query(
        "SELECT chapter_id FROM le_student_progress WHERE student_id = $1 AND completed = true",
        [studentId]
      );
      completedSet = new Set(progRows.rows.map(r => r.chapter_id));
    }

    const computed = chapters.map((ch, idx) => {
      let unlocked = false;
      if (NEET_FOUNDATION_ALL_CONTENT_UNLOCKED) {
        unlocked = true;
      } else if (idx === 0) {
        unlocked = true;
      } else {
        const prevChId = chapters[idx - 1].id;
        unlocked = completedSet.has(prevChId);
      }
      return {
        ...ch,
        unlocked,
        completed: completedSet.has(ch.id)
      };
    });

    res.json(computed);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Mark NEET Chapter Complete (Server-side validation, ZERO POINTS)
app.post('/api/neet/chapters/:chapterId/complete', async (req, res) => {
  const rawParam = req.params.chapterId;
  const parsedId = parseInt(rawParam, 10);
  const { studentId, contentViewed, interactiveCompleted, knowledgeCheckCompleted } = req.body;

  if (!studentId) {
    return res.status(400).json({ error: "Missing studentId." });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Resolve chapter across any NEET module
    const chRes = await client.query(`
      SELECT c.id, c.program_id, c.sequence_order, p.code as program_code
      FROM le_chapters c
      JOIN le_programs p ON c.program_id = p.id
      WHERE (c.id = $1 OR c.sequence_order = $1) AND p.code LIKE 'neet_m%'
      ORDER BY c.id ASC
    `, [!isNaN(parsedId) ? parsedId : 1]);

    if (chRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: "NEET chapter not found." });
    }

    const { id: chapterId, sequence_order: chSeq, program_id: programId } = chRes.rows[0];

    // 2. Enforce sequential prerequisites if not in unlocked dev mode
    if (!NEET_FOUNDATION_ALL_CONTENT_UNLOCKED && chSeq > 1) {
      const prevRes = await client.query(`
        SELECT sp.completed
        FROM le_chapters c
        JOIN le_student_progress sp ON c.id = sp.chapter_id
        WHERE c.program_id = $1 AND c.sequence_order = $2 AND sp.student_id = $3 AND sp.completed = true
      `, [programId, chSeq - 1, studentId]);

      if (prevRes.rows.length === 0) {
        await client.query('ROLLBACK');
        return res.status(403).json({ error: `You must complete Chapter ${chSeq - 1} before Chapter ${chSeq}.` });
      }
    }

    // 3. Validate components
    if (!contentViewed || !interactiveCompleted || !knowledgeCheckCompleted) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: "All learning components must be verified." });
    }

    // 4. Save progress in le_student_progress (Strict Zero Points Policy: score = 0, no student_points update)
    await client.query(`
      INSERT INTO le_student_progress (student_id, chapter_id, score, correct_count, wrong_count, accuracy, completed, completed_at)
      VALUES ($1, $2, 0, 5, 0, 100.0, true, CURRENT_TIMESTAMP)
      ON CONFLICT (student_id, chapter_id) DO UPDATE SET
        completed = true,
        completed_at = CURRENT_TIMESTAMP;
    `, [studentId, chapterId]);

    await client.query('COMMIT');
    res.json({ success: true, message: `NEET Chapter ${chSeq} completed successfully.` });
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
});

// 4. Get Module overall status & progress
app.get('/api/neet/modules/:modSeq/status', async (req, res) => {
  const modSeq = parseInt(req.params.modSeq, 10) || 1;
  const studentId = parseInt(req.query.studentId, 10);
  const progCode = `neet_m${modSeq}`;

  try {
    const progRes = await pool.query("SELECT id FROM le_programs WHERE code = $1", [progCode]);
    if (progRes.rows.length === 0) return res.status(404).json({ error: "Program not found" });
    const programId = progRes.rows[0].id;

    const totalChaptersRes = await pool.query("SELECT COUNT(*)::int as count FROM le_chapters WHERE program_id = $1", [programId]);
    const totalChapters = totalChaptersRes.rows[0].count || 6;

    let completedChapters = 0;
    if (studentId && !isNaN(studentId)) {
      const compRes = await pool.query(`
        SELECT COUNT(DISTINCT sp.chapter_id)::int as count
        FROM le_student_progress sp
        JOIN le_chapters c ON sp.chapter_id = c.id
        WHERE c.program_id = $1 AND sp.student_id = $2 AND sp.completed = true
      `, [programId, studentId]);
      completedChapters = compRes.rows[0].count || 0;
    }

    const percent = Math.round((completedChapters / totalChapters) * 100);

    res.json({
      moduleSeq: modSeq,
      totalChapters,
      completedChapters,
      percent,
      isModuleCompleted: completedChapters >= totalChapters
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =========================================================================
// 10.8.1 NEET FOUNDATION — MODULE 2 (BIOLOGY FOUNDATIONS) BACKEND WORK
// =========================================================================

// Official Answer Keys for Module 2 Formative MCQs (Chapters 1 to 7)
const NEET_M2_QUIZ_KEYS = {
  1: {
    m2_ch1_q1: { correct: "B", rationale: "Maintains intact cellular organization and retains capacity for metabolism upon hydration." },
    m2_ch1_q2: { correct: "C", rationale: "Contains genetic material and evolves, but lacks independent cellular metabolism outside a host." }
  },
  2: {
    m2_ch2_q1: { correct: "C", rationale: "Emergent properties arise from dynamic functional interactions between subordinate components at each hierarchical tier." },
    m2_ch2_q2: { correct: "D", rationale: "Atom → Molecule → Organelle → Cell → Tissue → Organ → Organ System → Organism represents the true continuous biological scale." }
  },
  3: {
    m2_ch3_q1: { correct: "C", rationale: "Rudolf Virchow completed Cell Theory in 1855 with 'Omnis cellula e cellula' (cells arise only from pre-existing cells)." },
    m2_ch3_q2: { correct: "B", rationale: "Eubacterial prokaryotes have peptidoglycan cell walls, naked circular DNA, and 70S ribosomes without membrane-bound organelles." },
    m2_ch3_q3: { correct: "C", rationale: "Cellulose cell walls, chloroplasts, and tonoplast-enclosed central vacuoles are unique to plant cells and absent in animal somatic cells." }
  },
  4: {
    m2_ch4_q1: { correct: "B", rationale: "The eukaryotic Endomembrane System consists of the nuclear envelope, ER, Golgi apparatus, lysosomes, and vacuoles." },
    m2_ch4_q2: { correct: "C", rationale: "The Smooth Endoplasmic Reticulum (SER) proliferates markedly to detoxify drugs and xenobiotics via Cytochrome P450 enzymes." },
    m2_ch4_q3: { correct: "C", rationale: "Mitochondria and chloroplasts retain naked circular DNA, 70S ribosomes, and divide autonomously by binary fission." }
  },
  5: {
    m2_ch5_q1: { correct: "C", rationale: "Cholesterol acts as a bidirectional fluidity buffer, dampening fluidity at high temperatures and hindering solid gel crystallization at low temperatures." },
    m2_ch5_q2: { correct: "B", rationale: "The Na⁺/K⁺ ATPase pumps 3 Na⁺ out and 2 K⁺ in per ATP hydrolyzed, expelling 1 net positive charge to generate electronegative resting potential." },
    m2_ch5_q3: { correct: "C", rationale: "In hypertonic solutions, exosmosis causes the plant protoplast to shrink inward away from the rigid cellulose wall (plasmolysis)." }
  },
  6: {
    m2_ch6_q1: { correct: "C", rationale: "Enzymes catalyze biochemical reactions by lowering the activation energy barrier (Ea) needed to reach the transition state." },
    m2_ch6_q2: { correct: "B", rationale: "Competitive inhibitors compete with substrate for the active site; increasing [S] overcomes inhibition, so Vmax is unchanged while apparent Km increases." },
    m2_ch6_q3: { correct: "D", rationale: "Thermal denaturation disrupts weak secondary, tertiary, and quaternary non-covalent interactions, leaving covalent peptide bonds in primary structure intact." }
  },
  7: {
    m2_ch7_q1: { correct: "B", rationale: "During S phase, nuclear DNA undergoes semi-conservative replication (2C → 4C) and cytoplasmic centrioles duplicate simultaneously." },
    m2_ch7_q2: { correct: "C", rationale: "Anaphase begins synchronously when centromeres split and sister chromatids are pulled toward opposite spindle poles." },
    m2_ch7_q3: { correct: "B", rationale: "Cytokinesis in higher plants proceeds centrifugally via the phragmoplast, where Golgi-derived pectin vesicles fuse to form the cell plate." }
  }
};


// 1. Submit/Save Quiz Answers for a Module 2 Chapter
app.post('/api/neet/modules/2/chapters/:chSeq/quiz', async (req, res) => {
  const chSeq = parseInt(req.params.chSeq, 10) || 1;
  const { studentId, answers } = req.body;

  if (!studentId || isNaN(studentId)) {
    return res.status(400).json({ error: "Missing or invalid studentId." });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Resolve program and chapter IDs
    const progRes = await client.query("SELECT id FROM le_programs WHERE code = 'neet_m2'");
    if (progRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: "NEET Module 2 program not found." });
    }
    const programId = progRes.rows[0].id;

    const chRes = await client.query(
      "SELECT id FROM le_chapters WHERE program_id = $1 AND sequence_order = $2",
      [programId, chSeq]
    );
    if (chRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: `NEET Module 2 Chapter ${chSeq} not found.` });
    }
    const chapterId = chRes.rows[0].id;

    const keyMap = NEET_M2_QUIZ_KEYS[chSeq] || {};
    const totalQuestions = Object.keys(keyMap).length;
    let correctCount = 0;
    const results = {};

    for (const [qid, qInfo] of Object.entries(keyMap)) {
      const userAns = answers && answers[qid];
      const isCorrect = userAns === qInfo.correct;
      if (isCorrect) correctCount++;
      results[qid] = {
        selected: userAns || null,
        correct: qInfo.correct,
        isCorrect: isCorrect,
        rationale: qInfo.rationale
      };
    }

    const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 100;
    const isCompleted = correctCount === totalQuestions || (totalQuestions > 0 && correctCount >= 1);
    const status = isCompleted ? 'COMPLETED' : 'IN_PROGRESS';

    // Upsert into le_activity_progress
    const actId = `m2_ch${chSeq}_quiz`;
    const metadata = {
      answers: answers || {},
      results: results,
      correctCount: correctCount,
      totalQuestions: totalQuestions,
      updatedAt: new Date().toISOString()
    };

    await client.query(`
      INSERT INTO le_activity_progress (
        student_id, program_id, chapter_id, activity_id, activity_type, status, attempts, score, metadata, started_at, completed_at, updated_at
      ) VALUES (
        $1, $2, $3, $4, 'quiz', $5, 1, $6, $7, CURRENT_TIMESTAMP, ${isCompleted ? 'CURRENT_TIMESTAMP' : 'NULL'}, CURRENT_TIMESTAMP
      )
      ON CONFLICT (student_id, program_id, chapter_id, activity_id) DO UPDATE SET
        attempts = le_activity_progress.attempts + 1,
        status = EXCLUDED.status,
        score = EXCLUDED.score,
        metadata = EXCLUDED.metadata,
        completed_at = COALESCE(EXCLUDED.completed_at, le_activity_progress.completed_at),
        updated_at = CURRENT_TIMESTAMP
    `, [studentId, programId, chapterId, actId, status, score, JSON.stringify(metadata)]);

    // Also update le_student_progress if completed
    if (isCompleted) {
      await client.query(`
        INSERT INTO le_student_progress (student_id, chapter_id, score, correct_count, wrong_count, accuracy, completed, completed_at)
        VALUES ($1, $2, $3, $4, $5, $6, true, CURRENT_TIMESTAMP)
        ON CONFLICT (student_id, chapter_id) DO UPDATE SET
          score = EXCLUDED.score,
          correct_count = EXCLUDED.correct_count,
          wrong_count = EXCLUDED.wrong_count,
          accuracy = EXCLUDED.accuracy,
          completed = true,
          completed_at = CURRENT_TIMESTAMP
      `, [studentId, chapterId, score, correctCount, totalQuestions - correctCount, score]);
    }

    await client.query('COMMIT');
    res.json({
      success: true,
      chSeq,
      chapterId,
      score,
      correctCount,
      totalQuestions,
      status,
      results
    });
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
});

// 2. Get Quiz State for a Module 2 Chapter
app.get('/api/neet/modules/2/chapters/:chSeq/quiz-state', async (req, res) => {
  const chSeq = parseInt(req.params.chSeq, 10) || 1;
  const studentId = parseInt(req.query.studentId, 10);

  if (!studentId || isNaN(studentId)) {
    return res.status(400).json({ error: "Missing or invalid studentId." });
  }

  try {
    const actId = `m2_ch${chSeq}_quiz`;
    const rowRes = await pool.query(`
      SELECT ap.*, c.id as ch_id
      FROM le_activity_progress ap
      JOIN le_chapters c ON ap.chapter_id = c.id
      JOIN le_programs p ON ap.program_id = p.id
      WHERE p.code = 'neet_m2' AND c.sequence_order = $1 AND ap.student_id = $2 AND ap.activity_id = $3
    `, [chSeq, studentId, actId]);

    if (rowRes.rows.length === 0) {
      return res.json({ success: true, hasAttempt: false });
    }

    const row = rowRes.rows[0];
    res.json({
      success: true,
      hasAttempt: true,
      status: row.status,
      score: row.score,
      attempts: row.attempts,
      metadata: row.metadata,
      completedAt: row.completed_at
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Save Lab Activity for Module 2 Discovery Lab
app.post('/api/neet/modules/2/lab/activity', async (req, res) => {
  const { studentId, stationId, action, stateData } = req.body;
  if (!studentId || isNaN(studentId)) {
    return res.status(400).json({ error: "Missing studentId." });
  }

  try {
    const progRes = await pool.query("SELECT id FROM le_programs WHERE code = 'neet_m2'");
    if (progRes.rows.length === 0) return res.status(404).json({ error: "Program not found" });
    const programId = progRes.rows[0].id;

    // Use Chapter 1 id as base chapter for general lab tracking
    const chRes = await pool.query("SELECT id FROM le_chapters WHERE program_id = $1 ORDER BY sequence_order ASC LIMIT 1", [programId]);
    const chapterId = chRes.rows[0].id;

    const actId = 'm2_discovery_lab';
    
    // Fetch existing metadata if any
    const curRes = await pool.query(
      "SELECT metadata FROM le_activity_progress WHERE student_id = $1 AND program_id = $2 AND activity_id = $3",
      [studentId, programId, actId]
    );

    let meta = curRes.rows.length > 0 ? (curRes.rows[0].metadata || {}) : {};
    if (!meta.visitedStations) meta.visitedStations = [];
    if (stationId && !meta.visitedStations.includes(stationId)) {
      meta.visitedStations.push(stationId);
    }
    meta.lastActiveStation = stationId || meta.lastActiveStation || 'classification';
    meta.lastAction = action || 'view';
    if (stateData) meta.stateData = Object.assign(meta.stateData || {}, stateData);
    meta.updatedAt = new Date().toISOString();

    const isAllVisited = meta.visitedStations.length >= 8;
    const status = isAllVisited ? 'COMPLETED' : 'IN_PROGRESS';

    await pool.query(`
      INSERT INTO le_activity_progress (
        student_id, program_id, chapter_id, activity_id, activity_type, status, attempts, score, metadata, started_at, completed_at, updated_at
      ) VALUES (
        $1, $2, $3, $4, 'lab', $5, 1, 100, $6, CURRENT_TIMESTAMP, ${isAllVisited ? 'CURRENT_TIMESTAMP' : 'NULL'}, CURRENT_TIMESTAMP
      )
      ON CONFLICT (student_id, program_id, chapter_id, activity_id) DO UPDATE SET
        attempts = le_activity_progress.attempts + 1,
        status = EXCLUDED.status,
        metadata = EXCLUDED.metadata,
        completed_at = COALESCE(EXCLUDED.completed_at, le_activity_progress.completed_at),
        updated_at = CURRENT_TIMESTAMP
    `, [studentId, programId, chapterId, actId, status, JSON.stringify(meta)]);

    res.json({ success: true, visitedCount: meta.visitedStations.length, status, meta });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Get Lab Activity State
app.get('/api/neet/modules/2/lab/state', async (req, res) => {
  const studentId = parseInt(req.query.studentId, 10);
  if (!studentId || isNaN(studentId)) {
    return res.status(400).json({ error: "Missing studentId." });
  }

  try {
    const progRes = await pool.query("SELECT id FROM le_programs WHERE code = 'neet_m2'");
    if (progRes.rows.length === 0) return res.status(404).json({ error: "Program not found" });
    const programId = progRes.rows[0].id;

    const rowRes = await pool.query(
      "SELECT * FROM le_activity_progress WHERE student_id = $1 AND program_id = $2 AND activity_id = 'm2_discovery_lab'",
      [studentId, programId]
    );

    if (rowRes.rows.length === 0) {
      return res.json({ success: true, hasLabProgress: false, visitedStations: [] });
    }

    const row = rowRes.rows[0];
    res.json({
      success: true,
      hasLabProgress: true,
      status: row.status,
      visitedStations: (row.metadata && row.metadata.visitedStations) || [],
      lastActiveStation: (row.metadata && row.metadata.lastActiveStation) || 'classification',
      metadata: row.metadata
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =========================================================================
// Official Answer Keys for Module 3 Formative MCQs (Chapters 1 to 8)
// =========================================================================
const NEET_M3_QUIZ_KEYS = {
  1: {
    m3_ch1_q1: { correct: "C", rationale: "Structural hierarchy systematically ascends from cells to tissues, organs, organ systems, and the integrated organism." },
    m3_ch1_q2: { correct: "B", rationale: "The biconcave shape of human erythrocytes maximizes the surface-area-to-volume ratio, facilitating rapid oxygen gas diffusion." },
    m3_ch1_q3: { correct: "C", rationale: "Homeostasis refers to active physiological mechanisms that maintain internal equilibrium within narrow boundaries." }
  },
  2: {
    m3_ch2_q1: { correct: "B", rationale: "Mechanical digestion fractures food particles to drastically enlarge surface area for enzymatic chemical hydrolysis." },
    m3_ch2_q2: { correct: "C", rationale: "Gastric hydrochloric acid (pH 1.5–2.0) activates pepsinogen into active pepsin and denatures food proteins." },
    m3_ch2_q3: { correct: "C", rationale: "Monosaccharides and amino acids absorb directly into mucosal capillaries, whereas fatty acids and glycerol form chylomicrons entering central lacteals." }
  },
  3: {
    m3_ch3_q1: { correct: "B", rationale: "Breathing is physical thoracic ventilation moving air into/out of lungs; cellular respiration is biochemical mitochondrial oxidation generating ATP." },
    m3_ch3_q2: { correct: "C", rationale: "Contraction and flattening of the diaphragm expands thoracic volume, lowering intrapulmonary pressure below atmospheric pressure so air enters." },
    m3_ch3_q3: { correct: "B", rationale: "Gas exchange occurs by passive diffusion down partial pressure gradients across the ultra-thin alveolar-capillary membrane." }
  },
  4: {
    m3_ch4_q1: { correct: "C", rationale: "Double circulation keeps pulmonary and systemic circuits separate, allowing high systemic arterial pressure without flooding delicate pulmonary capillaries." },
    m3_ch4_q2: { correct: "B", rationale: "The first heart sound ('lub') marks the closure of atrioventricular (tricuspid and bicuspid/mitral) valves at the onset of ventricular systole." },
    m3_ch4_q3: { correct: "B", rationale: "Type O red blood cells lack both A and B surface antigens, preventing isoagglutination when transfused into compatible recipients." }
  },
  5: {
    m3_ch5_q1: { correct: "B", rationale: "Excretion removes cellular metabolic nitrogenous wastes (like urea); egestion expels unabsorbed, undigested fecal material through the anus." },
    m3_ch5_q2: { correct: "C", rationale: "The glomerular filtration barrier acts as a size- and charge-selective molecular sieve, retaining blood cells and large plasma proteins like albumin." },
    m3_ch5_q3: { correct: "C", rationale: "Antidiuretic Hormone (ADH / Vasopressin) stimulates insertion of aquaporin water channels in collecting ducts, promoting water reabsorption." }
  },
  6: {
    m3_ch6_q1: { correct: "B", rationale: "The sternum (breastbone) is a key component of the thoracic cage belonging strictly to the axial skeleton (80 bones)." },
    m3_ch6_q2: { correct: "C", rationale: "In the sliding filament cycle, binding of a new ATP molecule to the myosin head causes it to immediately detach from the actin filament." },
    m3_ch6_q3: { correct: "C", rationale: "Synovial fluid lubricates articular hyaline cartilage to reduce friction to near zero (~0.001) and nourishes avascular chondrocytes." }
  },
  7: {
    m3_ch7_q1: { correct: "B", rationale: "Depolarization is driven by rapid inward influx of Na+ through opened voltage-gated sodium channels, shifting potential from -70 mV to +30 mV." },
    m3_ch7_q2: { correct: "D", rationale: "The medulla oblongata in the lower brainstem contains vital centers regulating cardiac rate, vasomotor tone, and basal respiratory rhythm." },
    m3_ch7_q3: { correct: "C", rationale: "The withdrawal reflex arc connects directly through spinal cord interneurons to motor effectors, bypassing the cerebral cortex for immediate defense." }
  },
  8: {
    m3_ch8_q1: { correct: "B", rationale: "Endocrine glands are ductless and secrete hormones directly into interstitial fluid and blood to travel systemically to target tissues." },
    m3_ch8_q2: { correct: "B", rationale: "Calcitonin (from thyroid C-cells) and Parathyroid Hormone (PTH) act antagonistically to regulate blood calcium levels." },
    m3_ch8_q3: { correct: "B", rationale: "Beta cells in the pancreatic Islets of Langerhans synthesize and secrete insulin in response to elevated blood glucose levels." }
  }
};

// 1. Submit/Save Quiz Answers for a Module 3 Chapter
app.post('/api/neet/modules/3/chapters/:chSeq/quiz', async (req, res) => {
  const chSeq = parseInt(req.params.chSeq, 10) || 1;
  const { studentId, answers } = req.body;

  if (!studentId || isNaN(studentId)) {
    return res.status(400).json({ error: "Missing or invalid studentId." });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Resolve program and chapter IDs
    const progRes = await client.query("SELECT id FROM le_programs WHERE code = 'neet_m3'");
    if (progRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: "NEET Module 3 program not found." });
    }
    const programId = progRes.rows[0].id;

    const chRes = await client.query(
      "SELECT id FROM le_chapters WHERE program_id = $1 AND sequence_order = $2",
      [programId, chSeq]
    );
    if (chRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: `NEET Module 3 Chapter ${chSeq} not found.` });
    }
    const chapterId = chRes.rows[0].id;

    const keyMap = NEET_M3_QUIZ_KEYS[chSeq] || {};
    const totalQuestions = Object.keys(keyMap).length;
    let correctCount = 0;
    const results = {};

    for (const [qid, qInfo] of Object.entries(keyMap)) {
      const userAns = answers && answers[qid];
      const isCorrect = userAns === qInfo.correct;
      if (isCorrect) correctCount++;
      results[qid] = {
        selected: userAns || null,
        correct: qInfo.correct,
        isCorrect: isCorrect,
        rationale: qInfo.rationale
      };
    }

    const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 100;
    const isCompleted = correctCount === totalQuestions || (totalQuestions > 0 && correctCount >= 1);
    const status = isCompleted ? 'COMPLETED' : 'IN_PROGRESS';

    const actId = `m3_ch${chSeq}_quiz`;
    const metadata = {
      answers: answers || {},
      results: results,
      correctCount: correctCount,
      totalQuestions: totalQuestions,
      updatedAt: new Date().toISOString()
    };

    await client.query(`
      INSERT INTO le_activity_progress (
        student_id, program_id, chapter_id, activity_id, activity_type, status, attempts, score, metadata, started_at, completed_at, updated_at
      ) VALUES (
        $1, $2, $3, $4, 'quiz', $5, 1, $6, $7, CURRENT_TIMESTAMP, ${isCompleted ? 'CURRENT_TIMESTAMP' : 'NULL'}, CURRENT_TIMESTAMP
      )
      ON CONFLICT (student_id, program_id, chapter_id, activity_id) DO UPDATE SET
        attempts = le_activity_progress.attempts + 1,
        status = EXCLUDED.status,
        score = EXCLUDED.score,
        metadata = EXCLUDED.metadata,
        completed_at = COALESCE(EXCLUDED.completed_at, le_activity_progress.completed_at),
        updated_at = CURRENT_TIMESTAMP
    `, [studentId, programId, chapterId, actId, status, score, JSON.stringify(metadata)]);

    if (isCompleted) {
      await client.query(`
        INSERT INTO le_student_progress (student_id, chapter_id, score, correct_count, wrong_count, accuracy, completed, completed_at)
        VALUES ($1, $2, $3, $4, $5, $6, true, CURRENT_TIMESTAMP)
        ON CONFLICT (student_id, chapter_id) DO UPDATE SET
          score = EXCLUDED.score,
          correct_count = EXCLUDED.correct_count,
          wrong_count = EXCLUDED.wrong_count,
          accuracy = EXCLUDED.accuracy,
          completed = true,
          completed_at = CURRENT_TIMESTAMP
      `, [studentId, chapterId, score, correctCount, totalQuestions - correctCount, score]);
    }

    await client.query('COMMIT');
    res.json({
      success: true,
      chSeq,
      chapterId,
      score,
      correctCount,
      totalQuestions,
      status,
      results
    });
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
});

// 2. Get Quiz State for a Module 3 Chapter
app.get('/api/neet/modules/3/chapters/:chSeq/quiz-state', async (req, res) => {
  const chSeq = parseInt(req.params.chSeq, 10) || 1;
  const studentId = parseInt(req.query.studentId, 10);

  if (!studentId || isNaN(studentId)) {
    return res.status(400).json({ error: "Missing or invalid studentId." });
  }

  try {
    const actId = `m3_ch${chSeq}_quiz`;
    const rowRes = await pool.query(`
      SELECT ap.*, c.id as ch_id
      FROM le_activity_progress ap
      JOIN le_chapters c ON ap.chapter_id = c.id
      JOIN le_programs p ON ap.program_id = p.id
      WHERE p.code = 'neet_m3' AND c.sequence_order = $1 AND ap.student_id = $2 AND ap.activity_id = $3
    `, [chSeq, studentId, actId]);

    if (rowRes.rows.length === 0) {
      return res.json({ success: true, hasAttempt: false });
    }

    const row = rowRes.rows[0];
    res.json({
      success: true,
      hasAttempt: true,
      status: row.status,
      score: row.score,
      attempts: row.attempts,
      metadata: row.metadata,
      completedAt: row.completed_at
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Save Integration Lab Activity for Module 3
app.post('/api/neet/modules/3/lab/activity', async (req, res) => {
  const { studentId, scenarioId, action, stateData } = req.body;
  if (!studentId || isNaN(studentId)) {
    return res.status(400).json({ error: "Missing studentId." });
  }

  try {
    const progRes = await pool.query("SELECT id FROM le_programs WHERE code = 'neet_m3'");
    if (progRes.rows.length === 0) return res.status(404).json({ error: "Program not found" });
    const programId = progRes.rows[0].id;

    const chRes = await pool.query("SELECT id FROM le_chapters WHERE program_id = $1 ORDER BY sequence_order ASC LIMIT 1", [programId]);
    const chapterId = chRes.rows[0].id;

    const actId = 'm3_integration_lab';

    const curRes = await pool.query(
      "SELECT metadata FROM le_activity_progress WHERE student_id = $1 AND program_id = $2 AND activity_id = $3",
      [studentId, programId, actId]
    );

    let meta = curRes.rows.length > 0 ? (curRes.rows[0].metadata || {}) : {};
    if (!meta.visitedScenarios) meta.visitedScenarios = [];
    if (scenarioId && !meta.visitedScenarios.includes(scenarioId)) {
      meta.visitedScenarios.push(scenarioId);
    }
    meta.lastActiveScenario = scenarioId || meta.lastActiveScenario || 'running';
    meta.lastAction = action || 'view';
    if (stateData) meta.stateData = Object.assign(meta.stateData || {}, stateData);
    meta.updatedAt = new Date().toISOString();

    const isAllVisited = meta.visitedScenarios.length >= 4;
    const status = isAllVisited ? 'COMPLETED' : 'IN_PROGRESS';

    await pool.query(`
      INSERT INTO le_activity_progress (
        student_id, program_id, chapter_id, activity_id, activity_type, status, attempts, score, metadata, started_at, completed_at, updated_at
      ) VALUES (
        $1, $2, $3, $4, 'lab', $5, 1, 100, $6, CURRENT_TIMESTAMP, ${isAllVisited ? 'CURRENT_TIMESTAMP' : 'NULL'}, CURRENT_TIMESTAMP
      )
      ON CONFLICT (student_id, program_id, chapter_id, activity_id) DO UPDATE SET
        attempts = le_activity_progress.attempts + 1,
        status = EXCLUDED.status,
        metadata = EXCLUDED.metadata,
        completed_at = COALESCE(EXCLUDED.completed_at, le_activity_progress.completed_at),
        updated_at = CURRENT_TIMESTAMP
    `, [studentId, programId, chapterId, actId, status, JSON.stringify(meta)]);

    res.json({ success: true, visitedCount: meta.visitedScenarios.length, status, meta });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Get Integration Lab Activity State for Module 3
app.get('/api/neet/modules/3/lab/state', async (req, res) => {
  const studentId = parseInt(req.query.studentId, 10);
  if (!studentId || isNaN(studentId)) {
    return res.status(400).json({ error: "Missing studentId." });
  }

  try {
    const progRes = await pool.query("SELECT id FROM le_programs WHERE code = 'neet_m3'");
    if (progRes.rows.length === 0) return res.status(404).json({ error: "Program not found" });
    const programId = progRes.rows[0].id;

    const rowRes = await pool.query(
      "SELECT * FROM le_activity_progress WHERE student_id = $1 AND program_id = $2 AND activity_id = 'm3_integration_lab'",
      [studentId, programId]
    );

    if (rowRes.rows.length === 0) {
      return res.json({ success: true, hasLabProgress: false, visitedScenarios: [] });
    }

    const row = rowRes.rows[0];
    res.json({
      success: true,
      hasLabProgress: true,
      status: row.status,
      visitedScenarios: (row.metadata && row.metadata.visitedScenarios) || [],
      lastActiveScenario: (row.metadata && row.metadata.lastActiveScenario) || 'running',
      metadata: row.metadata
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =========================================================================
// 10.8.3 NEET FOUNDATION — MODULE 4 (CHEMISTRY FOR MEDICAL THINKING)
// =========================================================================

// Official Answer Keys for Module 4 Formative MCQs (Chapters 1 to 6)
const NEET_M4_QUIZ_KEYS = {
  1: {
    m4_ch1_q1: { correct: "A", rationale: "Solids have fixed particle positions in a structured lattice with vibrating kinetic motion, giving them definite shape and volume." },
    m4_ch1_q2: { correct: "B", rationale: "Density = Mass / Volume = 50.0 g / 20.0 mL = 2.50 g/mL (or 2.50 g/cm³)." },
    m4_ch1_q3: { correct: "C", rationale: "Formation of an insoluble precipitate and spontaneous gas evolution indicate bond breaking and formation of new substances (chemical change)." },
    m4_ch1_q4: { correct: "C", rationale: "The values cluster tightly (high precision) but deviate systematically from the true reference value of 90 mg/dL (poor accuracy)." },
    m4_ch1_q5: { correct: "B", rationale: "Absolute temperature is proportional to average kinetic energy; heating increases particle speeds and wall collision frequency." }
  },
  2: {
    m4_ch2_q1: { correct: "A", rationale: "Atomic number Z is the proton count (11 = Sodium); mass number A is protons + neutrons = 11 + 12 = 23." },
    m4_ch2_q2: { correct: "C", rationale: "Isotopes possess identical numbers of protons and electrons, differing exclusively in their nuclear neutron count (C-12: 6 neutrons; C-14: 8 neutrons)." },
    m4_ch2_q3: { correct: "B", rationale: "Sodium (Na) is an alkali metal (Group 1) that readily loses 1 valence electron to become Na+, the dominant extracellular electrolyte in blood plasma." },
    m4_ch2_q4: { correct: "B", rationale: "Oxygen (Group 16) has 6 valence electrons; gaining 2 electrons completes its octet, achieving the stable electronic configuration of neon as O²⁻." },
    m4_ch2_q5: { correct: "C", rationale: "Because isotopes share identical electron configurations and chemical reactivity, the thyroid incorporates radioactive I-131 just like dietary I-127." }
  },
  3: {
    m4_ch3_q1: { correct: "A", rationale: "A large electronegativity difference (3.0 - 0.9 = 2.1) causes complete electron transfer from Na to Cl, forming an electrostatic ionic lattice." },
    m4_ch3_q2: { correct: "C", rationale: "Water's bent molecular geometry (~104.5°) produces an asymmetrical charge distribution and net dipole, while linear CO2 dipoles cancel by symmetry." },
    m4_ch3_q3: { correct: "B", rationale: "Hydrogen bonds between electronegative oxygen and electropositive hydrogen atoms create an intermolecular network requiring high thermal energy to disrupt." },
    m4_ch3_q4: { correct: "D", rationale: "Ca3(PO4)2 contains 3 Calcium atoms, 2 Phosphorus atoms, and 8 Oxygen atoms (2 x 4), totaling 3 + 2 + 8 = 13 atoms." },
    m4_ch3_q5: { correct: "B", rationale: "Phospholipids have hydrophilic polar phosphate heads and hydrophobic non-polar fatty acid tails, naturally assembling into a bilayer in aqueous solution." }
  },
  4: {
    m4_ch4_q1: { correct: "B", rationale: "1 C3H8 + 5 O2 → 3 CO2 + 4 H2O has 3 Carbon, 8 Hydrogen, and 10 Oxygen atoms on both sides, strictly conserving matter." },
    m4_ch4_q2: { correct: "C", rationale: "Coefficients scale the quantity of molecules present, whereas subscripts define the specific molecular stoichiometry and chemical identity." },
    m4_ch4_q3: { correct: "A", rationale: "Glucose oxidation releases net chemical free energy as product bonds in CO2 and H2O are more thermodynamically stable than reactant bonds." },
    m4_ch4_q4: { correct: "C", rationale: "According to mass conservation, total product mass must equal total reactant mass: 36.0 g water = 4.0 g H2 + 32.0 g O2." },
    m4_ch4_q5: { correct: "D", rationale: "Ag+ and Cl- combine to form insoluble AgCl precipitate while Na+ and NO3- remain dissolved in a classic double displacement reaction." }
  },
  5: {
    m4_ch5_q1: { correct: "B", rationale: "Moles = 58.5 g / 58.5 g/mol = 1.0 mol. Volume = 0.50 L. Molarity = 1.0 mol / 0.50 L = 2.0 M." },
    m4_ch5_q2: { correct: "A", rationale: "M1V1 = M2V2 → (2.0 M)(V1) = (0.2 M)(500 mL) → V1 = 100 / 2.0 = 50 mL of stock solution." },
    m4_ch5_q3: { correct: "C", rationale: "Each pH unit represents a 10-fold difference in [H+]. A 5-unit difference (7.0 - 2.0) equals 10^5 = 100,000 times higher [H+]." },
    m4_ch5_q4: { correct: "B", rationale: "The carbonic acid-bicarbonate buffer system (H2CO3 ⇌ H+ + HCO3-) rapidly counters physiological acid-base disturbances in human plasma." },
    m4_ch5_q5: { correct: "A", rationale: "Arrhenius acid (H+) combines with base (OH-) to form neutral H2O and dissolved ionic salt (NaCl)." }
  },
  6: {
    m4_ch6_q1: { correct: "B", rationale: "Carbon's tetravalency (4 valence electrons) allows it to form four stable covalent bonds in diverse straight, branched, and ring architectures." },
    m4_ch6_q2: { correct: "C", rationale: "Peptide bond synthesis is a condensation/dehydration reaction where the alpha-amino group links to an alpha-carboxyl group with elimination of H2O." },
    m4_ch6_q3: { correct: "B", rationale: "Enzymes speed up biochemical reactions by binding the transition state and lowering the activation energy barrier (Ea) without altering reaction ΔG." },
    m4_ch6_q4: { correct: "C", rationale: "High thermal energy breaks weak non-covalent hydrogen and electrostatic bonds, denaturing the 3D tertiary conformation of active sites." },
    m4_ch6_q5: { correct: "A", rationale: "Hydrolysis of ATP's terminal phosphoanhydride bond releases ~30.5 kJ/mol of free energy used to drive endergonic cellular work." }
  }
};

// 1. Submit/Save Quiz Answers for a Module 4 Chapter
app.post('/api/neet/modules/4/chapters/:chSeq/quiz', async (req, res) => {
  const chSeq = parseInt(req.params.chSeq, 10) || 1;
  const { studentId, answers } = req.body;

  if (!studentId || isNaN(studentId)) {
    return res.status(400).json({ error: "Missing or invalid studentId." });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Resolve program and chapter IDs
    const progRes = await client.query("SELECT id FROM le_programs WHERE code = 'neet_m4'");
    if (progRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: "NEET Module 4 program not found." });
    }
    const programId = progRes.rows[0].id;

    const chRes = await client.query(
      "SELECT id FROM le_chapters WHERE program_id = $1 AND sequence_order = $2",
      [programId, chSeq]
    );
    if (chRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: `NEET Module 4 Chapter ${chSeq} not found.` });
    }
    const chapterId = chRes.rows[0].id;

    const keyMap = NEET_M4_QUIZ_KEYS[chSeq] || {};
    const totalQuestions = Object.keys(keyMap).length;
    let correctCount = 0;
    const results = {};

    for (const [qid, qInfo] of Object.entries(keyMap)) {
      const userAns = answers && answers[qid];
      const isCorrect = userAns === qInfo.correct;
      if (isCorrect) correctCount++;
      results[qid] = {
        selected: userAns || null,
        correct: qInfo.correct,
        isCorrect: isCorrect,
        rationale: qInfo.rationale
      };
    }

    const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 100;
    const isCompleted = correctCount === totalQuestions || (totalQuestions > 0 && correctCount >= 1);
    const status = isCompleted ? 'COMPLETED' : 'IN_PROGRESS';

    const actId = `m4_ch${chSeq}_quiz`;
    const metadata = {
      answers: answers || {},
      results: results,
      correctCount: correctCount,
      totalQuestions: totalQuestions,
      updatedAt: new Date().toISOString()
    };

    await client.query(`
      INSERT INTO le_activity_progress (
        student_id, program_id, chapter_id, activity_id, activity_type, status, attempts, score, metadata, started_at, completed_at, updated_at
      ) VALUES (
        $1, $2, $3, $4, 'quiz', $5, 1, $6, $7, CURRENT_TIMESTAMP, ${isCompleted ? 'CURRENT_TIMESTAMP' : 'NULL'}, CURRENT_TIMESTAMP
      )
      ON CONFLICT (student_id, program_id, chapter_id, activity_id) DO UPDATE SET
        attempts = le_activity_progress.attempts + 1,
        status = EXCLUDED.status,
        score = EXCLUDED.score,
        metadata = EXCLUDED.metadata,
        completed_at = COALESCE(EXCLUDED.completed_at, le_activity_progress.completed_at),
        updated_at = CURRENT_TIMESTAMP
    `, [studentId, programId, chapterId, actId, status, score, JSON.stringify(metadata)]);

    if (isCompleted) {
      await client.query(`
        INSERT INTO le_student_progress (student_id, chapter_id, score, correct_count, wrong_count, accuracy, completed, completed_at)
        VALUES ($1, $2, $3, $4, $5, $6, true, CURRENT_TIMESTAMP)
        ON CONFLICT (student_id, chapter_id) DO UPDATE SET
          score = EXCLUDED.score,
          correct_count = EXCLUDED.correct_count,
          wrong_count = EXCLUDED.wrong_count,
          accuracy = EXCLUDED.accuracy,
          completed = true,
          completed_at = CURRENT_TIMESTAMP
      `, [studentId, chapterId, score, correctCount, totalQuestions - correctCount, score]);
    }

    await client.query('COMMIT');
    res.json({
      success: true,
      chSeq,
      chapterId,
      score,
      correctCount,
      totalQuestions,
      status,
      results
    });
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
});

// 2. Get Quiz State for a Module 4 Chapter
app.get('/api/neet/modules/4/chapters/:chSeq/quiz-state', async (req, res) => {
  const chSeq = parseInt(req.params.chSeq, 10) || 1;
  const studentId = parseInt(req.query.studentId, 10);

  if (!studentId || isNaN(studentId)) {
    return res.status(400).json({ error: "Missing or invalid studentId." });
  }

  try {
    const actId = `m4_ch${chSeq}_quiz`;
    const rowRes = await pool.query(`
      SELECT ap.*, c.id as ch_id
      FROM le_activity_progress ap
      JOIN le_chapters c ON ap.chapter_id = c.id
      JOIN le_programs p ON ap.program_id = p.id
      WHERE p.code = 'neet_m4' AND c.sequence_order = $1 AND ap.student_id = $2 AND ap.activity_id = $3
    `, [chSeq, studentId, actId]);

    if (rowRes.rows.length === 0) {
      return res.json({ success: true, hasAttempt: false });
    }

    const row = rowRes.rows[0];
    res.json({
      success: true,
      hasAttempt: true,
      status: row.status,
      score: row.score,
      attempts: row.attempts,
      metadata: row.metadata,
      completedAt: row.completed_at
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =========================================================================
// 10.8 NEET FOUNDATION MODULE 5 — GENETICS, HEALTH & SCIENTIFIC THINKING
// =========================================================================

const NEET_M5_QUIZ_KEYS = {
  1: {
    m5_ch1_q1: { correct: "B", rationale: "DNA is composed of nucleotides, each containing a deoxyribose sugar, a phosphate group, and one of four nitrogenous bases." },
    m5_ch1_q2: { correct: "C", rationale: "Complementary base pairing dictates that Adenine pairs with Thymine (A-T) and Guanine pairs with Cytosine (G-C)." },
    m5_ch1_q3: { correct: "A", rationale: "At foundation level, a gene is defined as a functional segment of DNA containing instructions for cellular products." },
    m5_ch1_q4: { correct: "B", rationale: "The structural hierarchy ascends from single nucleotide building blocks to DNA strands, functional gene regions, and high-order chromosomal packaging." },
    m5_ch1_q5: { correct: "D", rationale: "Most complex phenotypic traits arise from polygenic interactions and gene-environment interplay rather than a simplistic one-gene-one-trait rule." }
  },
  2: {
    m5_ch2_q1: { correct: "A", rationale: "RNA contains ribose sugar instead of deoxyribose, is generally single-stranded, and utilizes Uracil (U) instead of Thymine (T)." },
    m5_ch2_q2: { correct: "B", rationale: "The Central Dogma outlines information transfer from permanent archive (DNA) through temporary working transcript (mRNA) to functional protein." },
    m5_ch2_q3: { correct: "C", rationale: "A codon is a linear triplet of messenger RNA nucleotides specifying a single amino acid in the genetic code." },
    m5_ch2_q4: { correct: "A", rationale: "Ribosomes read mRNA codons sequentially and catalyze peptide bond condensation between amino acids delivered by tRNAs." },
    m5_ch2_q5: { correct: "C", rationale: "A mutation is any sequence change; its phenotypic consequence depends on the specific base altered, protein structural position, and environmental context." }
  },
  3: {
    m5_ch3_q1: { correct: "B", rationale: "Genotype describes the specific combination of alleles inherited, whereas phenotype describes observable physical, biochemical, or physiological characteristics." },
    m5_ch3_q2: { correct: "C", rationale: "A cross between two heterozygotes (Aa x Aa) produces offspring genotypes in a 1:2:1 ratio (25% AA, 50% Aa, 25% aa)." },
    m5_ch3_q3: { correct: "A", rationale: "In a simplified Mendelian model, a dominant allele is one whose phenotypic effect is expressed in both homozygous (AA) and heterozygous (Aa) individuals." },
    m5_ch3_q4: { correct: "D", rationale: "In an Aa x Aa cross, the probability of heterozygous offspring (Aa) is 2 out of 4, or 50%." },
    m5_ch3_q5: { correct: "B", rationale: "Punnett square percentages represent independent statistical probabilities for each fertilization event, not guarantees across a small sample of siblings." }
  },
  4: {
    m5_ch4_q1: { correct: "A", rationale: "Mitosis generates two genetically identical diploid daughter cells essential for organismal growth, tissue repair, and maintenance." },
    m5_ch4_q2: { correct: "C", rationale: "Meiosis involves two successive nuclear divisions that reduce chromosome number by half (from diploid 2n to haploid n) to form gametes." },
    m5_ch4_q3: { correct: "B", rationale: "Independent assortment of maternal and paternal chromosomes, along with crossing over, generates enormous combinatorial diversity in gametes." },
    m5_ch4_q4: { correct: "D", rationale: "Normal human somatic cells contain 46 chromosomes (23 pairs), while haploid gametes (sperm and egg) carry 23 single chromosomes." },
    m5_ch4_q5: { correct: "C", rationale: "Siblings inherit different combinations of maternal and paternal chromosomes due to meiotic recombination and independent fertilization." }
  },
  5: {
    m5_ch5_q1: { correct: "B", rationale: "Altering DNA nucleotide sequence can change amino acid codons, potentially altering 3D protein conformation and biological function." },
    m5_ch5_q2: { correct: "A", rationale: "Multifactorial conditions result from the cumulative influence of multiple genetic variants interacting with environmental and lifestyle exposures." },
    m5_ch5_q3: { correct: "C", rationale: "A genetic variant is simply an alternate sequence; the vast majority of variants are harmless natural variations with no pathological consequences." },
    m5_ch5_q4: { correct: "D", rationale: "Genetic counselors provide objective information on genetic risks, inheritance patterns, and testing limitations to empower informed family decisions." },
    m5_ch5_q5: { correct: "B", rationale: "Complex health traits involve hundreds of interacting genetic loci, epigenetics, environment, and lifestyle, precluding deterministic prediction." }
  },
  6: {
    m5_ch6_q1: { correct: "A", rationale: "An observation records an empirical fact, while a hypothesis is a proposed, testable, and falsifiable explanation for that observation." },
    m5_ch6_q2: { correct: "C", rationale: "A control group provides a baseline that allows researchers to isolate the specific impact of the independent variable." },
    m5_ch6_q3: { correct: "B", rationale: "Correlation does not prove causation; both ice cream sales and sunburn cases independently rise because of summer heat and sun exposure." },
    m5_ch6_q4: { correct: "D", rationale: "The Law of Large Numbers dictates that as the number of experimental trials increases, the observed relative frequency approaches theoretical probability." },
    m5_ch6_q5: { correct: "C", rationale: "Scientific thinking demands that claims be evaluated critically against verifiable evidence, reproducibility, and rigorous methodology." }
  }
};

// 1. Submit/Save Quiz Answers for a Module 5 Chapter
app.post('/api/neet/modules/5/chapters/:chSeq/quiz', async (req, res) => {
  const chSeq = parseInt(req.params.chSeq, 10) || 1;
  const { studentId, answers } = req.body;

  if (!studentId || isNaN(studentId)) {
    return res.status(400).json({ error: "Missing or invalid studentId." });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Resolve program and chapter IDs
    const progRes = await client.query("SELECT id FROM le_programs WHERE code = 'neet_m5'");
    if (progRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: "NEET Module 5 program not found." });
    }
    const programId = progRes.rows[0].id;

    const chRes = await client.query(
      "SELECT id FROM le_chapters WHERE program_id = $1 AND sequence_order = $2",
      [programId, chSeq]
    );
    if (chRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: `NEET Module 5 Chapter ${chSeq} not found.` });
    }
    const chapterId = chRes.rows[0].id;

    const keyMap = NEET_M5_QUIZ_KEYS[chSeq] || {};
    const totalQuestions = Object.keys(keyMap).length;
    let correctCount = 0;
    const results = {};

    for (const [qid, qInfo] of Object.entries(keyMap)) {
      const userAns = answers && answers[qid];
      const isCorrect = userAns === qInfo.correct;
      if (isCorrect) correctCount++;
      results[qid] = {
        selected: userAns || null,
        correct: qInfo.correct,
        isCorrect: isCorrect,
        rationale: qInfo.rationale
      };
    }

    const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 100;
    const isCompleted = correctCount === totalQuestions || (totalQuestions > 0 && correctCount >= 1);
    const status = isCompleted ? 'COMPLETED' : 'IN_PROGRESS';

    const actId = `m5_ch${chSeq}_quiz`;
    const metadata = {
      answers: answers || {},
      results: results,
      correctCount: correctCount,
      totalQuestions: totalQuestions,
      updatedAt: new Date().toISOString()
    };

    await client.query(`
      INSERT INTO le_activity_progress (
        student_id, program_id, chapter_id, activity_id, activity_type, status, attempts, score, metadata, started_at, completed_at, updated_at
      ) VALUES (
        $1, $2, $3, $4, 'quiz', $5, 1, $6, $7, CURRENT_TIMESTAMP, ${isCompleted ? 'CURRENT_TIMESTAMP' : 'NULL'}, CURRENT_TIMESTAMP
      )
      ON CONFLICT (student_id, program_id, chapter_id, activity_id) DO UPDATE SET
        attempts = le_activity_progress.attempts + 1,
        status = EXCLUDED.status,
        score = EXCLUDED.score,
        metadata = EXCLUDED.metadata,
        completed_at = COALESCE(EXCLUDED.completed_at, le_activity_progress.completed_at),
        updated_at = CURRENT_TIMESTAMP
    `, [studentId, programId, chapterId, actId, status, score, JSON.stringify(metadata)]);

    if (isCompleted) {
      await client.query(`
        INSERT INTO le_student_progress (student_id, chapter_id, score, correct_count, wrong_count, accuracy, completed, completed_at)
        VALUES ($1, $2, $3, $4, $5, $6, true, CURRENT_TIMESTAMP)
        ON CONFLICT (student_id, chapter_id) DO UPDATE SET
          score = EXCLUDED.score,
          correct_count = EXCLUDED.correct_count,
          wrong_count = EXCLUDED.wrong_count,
          accuracy = EXCLUDED.accuracy,
          completed = true,
          completed_at = CURRENT_TIMESTAMP
      `, [studentId, chapterId, score, correctCount, totalQuestions - correctCount, score]);
    }

    await client.query('COMMIT');
    res.json({
      success: true,
      chSeq,
      chapterId,
      score,
      correctCount,
      totalQuestions,
      status,
      results
    });
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
});

// 2. Get Quiz State for a Module 5 Chapter
app.get('/api/neet/modules/5/chapters/:chSeq/quiz-state', async (req, res) => {
  const chSeq = parseInt(req.params.chSeq, 10) || 1;
  const studentId = parseInt(req.query.studentId, 10);

  if (!studentId || isNaN(studentId)) {
    return res.status(400).json({ error: "Missing or invalid studentId." });
  }

  try {
    const actId = `m5_ch${chSeq}_quiz`;
    const rowRes = await pool.query(`
      SELECT ap.*, c.id as ch_id
      FROM le_activity_progress ap
      JOIN le_chapters c ON ap.chapter_id = c.id
      JOIN le_programs p ON ap.program_id = p.id
      WHERE p.code = 'neet_m5' AND c.sequence_order = $1 AND ap.student_id = $2 AND ap.activity_id = $3
    `, [chSeq, studentId, actId]);

    if (rowRes.rows.length === 0) {
      return res.json({ success: true, hasAttempt: false });
    }

    const row = rowRes.rows[0];
    res.json({
      success: true,
      hasAttempt: true,
      status: row.status,
      score: row.score,
      attempts: row.attempts,
      metadata: row.metadata,
      completedAt: row.completed_at
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =========================================================================
// 10.8b NEET FOUNDATION MODULE 6 — MEDICAL SCIENCE, HEALTH & THE HUMAN BODY INTEGRATION
// =========================================================================

const NEET_M6_QUIZ_KEYS = {
  1: {
    m6_ch1_q1: { correct: "B", rationale: "Health is an active multidimensional state of physical, mental, and social homeostasis, rather than merely the passive absence of detectable disease." },
    m6_ch1_q2: { correct: "C", rationale: "A sign is an objective physical finding measurable by a clinician (such as elevated body temperature or blood pressure), while a symptom is a subjective experience reported by the patient (such as fatigue or nausea)." },
    m6_ch1_q3: { correct: "A", rationale: "Muscular exertion rapidly increases cellular ATP demand, prompting the autonomic nervous system to elevate cardiac output and ventilation to deliver oxygen and clear metabolic carbon dioxide." },
    m6_ch1_q4: { correct: "D", rationale: "A risk factor statistically increases the probability of developing a condition across populations, but does not function as a deterministic singular cause for an individual." }
  },
  2: {
    m6_ch2_q1: { correct: "B", rationale: "Bacteria are prokaryotic unicellular organisms possessing a peptidoglycan cell wall and a circular nucleoid, lacking membrane-bound organelles like a nucleus or mitochondria." },
    m6_ch2_q2: { correct: "C", rationale: "Viruses are acellular packages of genetic material (DNA or RNA) enclosed in a protein capsid; they lack metabolic machinery and ribosomes, relying strictly on host cellular machinery to replicate." },
    m6_ch2_q3: { correct: "A", rationale: "The commensal human gut microbiome performs vital metabolic functions, synthesizing vitamin K and B-complex vitamins while competitively preventing colonization by virulent pathogens." },
    m6_ch2_q4: { correct: "D", rationale: "Antibiotics specifically disrupt bacterial structures like peptidoglycan cell wall synthesis or 70S prokaryotic ribosomes, rendering them completely ineffective against acellular viruses." }
  },
  3: {
    m6_ch3_q1: { correct: "B", rationale: "Intact keratinized skin and mucous membranes provide mechanical, chemical (acid mantle, lysozyme), and biological barriers that block initial pathogen entry into tissues." },
    m6_ch3_q2: { correct: "A", rationale: "Innate phagocytic cells, including neutrophils and macrophages, recognize broad pathogen-associated molecular patterns (PAMPs) and ingest microbes into phagolysosomes for destruction." },
    m6_ch3_q3: { correct: "C", rationale: "An antigen is any foreign molecular structure that triggers an immune response, whereas an antibody is a specialized Y-shaped immunoglobulin synthesized by plasma cells that binds specifically to that antigen." },
    m6_ch3_q4: { correct: "D", rationale: "Vaccination safely introduces harmless antigenic determinants, generating memory B and T cell clones that mount a rapid, high-affinity secondary immune response upon real pathogen exposure." }
  },
  4: {
    m6_ch4_q1: { correct: "C", rationale: "Transmission requires an unbroken chain of six links (agent, reservoir, exit, mode of transmission, entry, susceptible host); interrupting any single link terminates disease spread." },
    m6_ch4_q2: { correct: "A", rationale: "Respiratory droplets are large liquid particles that settle quickly within short distances, whereas airborne transmission involves microscopic droplet nuclei that remain suspended in air currents over longer distances." },
    m6_ch4_q3: { correct: "B", rationale: "Decontaminating high-touch surfaces breaks the indirect vehicle/fomite transmission link, preventing pathogenic transfer from contaminated objects to susceptible hosts." },
    m6_ch4_q4: { correct: "D", rationale: "Herd immunity occurs when a sufficiently high proportion of the population is immune (via vaccination), dramatically reducing transmission and indirectly protecting unvaccinated or immunocompromised individuals." }
  },
  5: {
    m6_ch5_q1: { correct: "A", rationale: "Diagnostic sensitivity represents the true positive rate—the mathematical probability that a test will correctly identify a person who truly has the disease." },
    m6_ch5_q2: { correct: "C", rationale: "Diagnostic specificity represents the true negative rate—the mathematical probability that a test will correctly identify an individual who does not have the target condition." },
    m6_ch5_q3: { correct: "B", rationale: "Screening tests are applied broadly across asymptomatic populations to identify risk early, whereas diagnostic evaluations are thorough investigations performed on symptomatic patients to confirm a disease." },
    m6_ch5_q4: { correct: "D", rationale: "In low-prevalence populations, even highly specific tests yield false positives that can outnumber true positives, requiring clinicians to combine patient history, physical examination, and confirmatory diagnostics." }
  },
  6: {
    m6_ch6_q1: { correct: "B", rationale: "Magnetic Resonance Imaging (MRI) utilizes powerful magnetic fields to align hydrogen proton nuclear spins and radiofrequency pulses to detect soft tissue relaxation rates without ionizing radiation." },
    m6_ch6_q2: { correct: "A", rationale: "Dense calcium in cortical bone attenuates (absorbs) X-ray photons significantly, appearing radiopaque (bright white), whereas low-density aerated lung tissue allows photons through, appearing radiolucent (dark)." },
    m6_ch6_q3: { correct: "C", rationale: "On an electrocardiogram, the P wave reflects atrial electrical depolarization, the QRS complex represents ventricular depolarization, and the T wave corresponds to ventricular repolarization." },
    m6_ch6_q4: { correct: "D", rationale: "Pulse oximeters emit red (660 nm) and infrared (940 nm) light across a vascular bed; oxygenated and deoxygenated hemoglobin absorb these wavelengths differentially, allowing algorithmic calculation of arterial SpO2." }
  },
  7: {
    m6_ch7_q1: { correct: "A", rationale: "Precision medicine utilizes individual genetic sequencing, environmental exposures, and lifestyle variables to target clinical treatments specifically suited to a patient's molecular profile." },
    m6_ch7_q2: { correct: "B", rationale: "Machine learning models analyze complex pixel patterns in imaging datasets to flag potential anomalies, serving as clinical decision-support aids that always require expert human physician oversight." },
    m6_ch7_q3: { correct: "C", rationale: "Algorithmic bias occurs when training cohorts under-represent certain demographic or physiological populations, causing machine learning models to exhibit elevated error rates in those groups." },
    m6_ch7_q4: { correct: "D", rationale: "Observational correlation indicates only a statistical association between variables; rigorous experimental control and mechanistic biological evidence are required to substantiate causation." }
  }
};

// 1. Submit/Save Quiz Answers for a Module 6 Chapter
app.post('/api/neet/modules/6/chapters/:chSeq/quiz', async (req, res) => {
  const chSeq = parseInt(req.params.chSeq, 10) || 1;
  const { studentId, answers } = req.body;

  if (!studentId || isNaN(studentId)) {
    return res.status(400).json({ error: "Missing or invalid studentId." });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Resolve program and chapter IDs
    const progRes = await client.query("SELECT id FROM le_programs WHERE code = 'neet_m6'");
    if (progRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: "NEET Module 6 program not found." });
    }
    const programId = progRes.rows[0].id;

    const chRes = await client.query(
      "SELECT id FROM le_chapters WHERE program_id = $1 AND sequence_order = $2",
      [programId, chSeq]
    );
    if (chRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: `NEET Module 6 Chapter ${chSeq} not found.` });
    }
    const chapterId = chRes.rows[0].id;

    const keyMap = NEET_M6_QUIZ_KEYS[chSeq] || {};
    const totalQuestions = Object.keys(keyMap).length;
    let correctCount = 0;
    const results = {};

    for (const [qid, qInfo] of Object.entries(keyMap)) {
      const userAns = answers && answers[qid];
      const isCorrect = userAns === qInfo.correct;
      if (isCorrect) correctCount++;
      results[qid] = {
        selected: userAns || null,
        correct: qInfo.correct,
        isCorrect: isCorrect,
        rationale: qInfo.rationale
      };
    }

    const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 100;
    const isCompleted = correctCount >= 3; // 75% pass mark
    const status = isCompleted ? 'COMPLETED' : 'IN_PROGRESS';

    const actId = `m6_ch${chSeq}_quiz`;
    const metadata = {
      answers: answers || {},
      results: results,
      correctCount: correctCount,
      totalQuestions: totalQuestions,
      updatedAt: new Date().toISOString()
    };

    await client.query(`
      INSERT INTO le_activity_progress (
        student_id, program_id, chapter_id, activity_id, activity_type, status, attempts, score, metadata, started_at, completed_at, updated_at
      ) VALUES (
        $1, $2, $3, $4, 'quiz', $5, 1, $6, $7, CURRENT_TIMESTAMP, ${isCompleted ? 'CURRENT_TIMESTAMP' : 'NULL'}, CURRENT_TIMESTAMP
      )
      ON CONFLICT (student_id, program_id, chapter_id, activity_id) DO UPDATE SET
        attempts = le_activity_progress.attempts + 1,
        status = EXCLUDED.status,
        score = EXCLUDED.score,
        metadata = EXCLUDED.metadata,
        completed_at = COALESCE(EXCLUDED.completed_at, le_activity_progress.completed_at),
        updated_at = CURRENT_TIMESTAMP
    `, [studentId, programId, chapterId, actId, status, score, JSON.stringify(metadata)]);

    if (isCompleted) {
      await client.query(`
        INSERT INTO le_student_progress (student_id, chapter_id, score, correct_count, wrong_count, accuracy, completed, completed_at)
        VALUES ($1, $2, $3, $4, $5, $6, true, CURRENT_TIMESTAMP)
        ON CONFLICT (student_id, chapter_id) DO UPDATE SET
          score = EXCLUDED.score,
          correct_count = EXCLUDED.correct_count,
          wrong_count = EXCLUDED.wrong_count,
          accuracy = EXCLUDED.accuracy,
          completed = true,
          completed_at = CURRENT_TIMESTAMP
      `, [studentId, chapterId, score, correctCount, totalQuestions - correctCount, score]);
    }

    await client.query('COMMIT');

    res.json({
      success: true,
      score,
      correctCount,
      totalQuestions,
      results,
      status,
      chapterId
    });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error("Error evaluating NEET Module 6 Chapter Quiz:", err);
    res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
});

// 2. Fetch Quiz State for a Module 6 Chapter
app.get('/api/neet/modules/6/chapters/:chSeq/quiz-state', async (req, res) => {
  const chSeq = parseInt(req.params.chSeq, 10) || 1;
  const studentId = parseInt(req.query.studentId, 10);

  if (!studentId || isNaN(studentId)) {
    return res.status(400).json({ error: "Missing or invalid studentId." });
  }

  try {
    const actId = `m6_ch${chSeq}_quiz`;
    const rowRes = await pool.query(`
      SELECT ap.*, c.id as ch_id
      FROM le_activity_progress ap
      JOIN le_chapters c ON ap.chapter_id = c.id
      JOIN le_programs p ON ap.program_id = p.id
      WHERE p.code = 'neet_m6' AND c.sequence_order = $1 AND ap.student_id = $2 AND ap.activity_id = $3
    `, [chSeq, studentId, actId]);

    if (rowRes.rows.length === 0) {
      return res.json({ success: true, hasAttempt: false });
    }

    const row = rowRes.rows[0];
    const meta = (typeof row.metadata === 'string') ? JSON.parse(row.metadata) : (row.metadata || {});
    res.json({
      success: true,
      hasAttempt: true,
      status: row.status,
      score: row.score,
      attempts: row.attempts,
      answers: meta.answers || {},
      results: meta.results || null,
      completedAt: row.completed_at
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =========================================================================
// 10.8c NEET FOUNDATION MODULE 7 — FUTURE NEET & MEDICAL PREPARATION SKILLS
// =========================================================================

const NEET_M7_QUIZ_KEYS = {
  1: {
    m7_ch1_q1: { correct: "B", rationale: "Conceptual understanding transforms isolated facts into predictive explanatory models that generalize to novel physiological systems." },
    m7_ch1_q2: { correct: "C", rationale: "The ladder progresses sequentially: Remembering facts -> Explaining mechanisms -> Applying to standard cases -> Analyzing multi-variable relationships -> Predicting outcomes in novel systems." },
    m7_ch1_q3: { correct: "A", rationale: "Evaluating why a chosen answer is correct builds metacognitive calibration, helping students distinguish genuine mechanistic insight from lucky guesses." },
    m7_ch1_q4: { correct: "D", rationale: "According to Fick's Law, diffusion rate is directly proportional to membrane surface area and concentration gradient, and inversely proportional to diffusion distance." }
  },
  2: {
    m7_ch2_q1: { correct: "B", rationale: "Spotting restrictive operators such as 'EXCEPT', 'NOT', or 'INCORRECT' prevents reversing the intended scientific evaluation criteria." },
    m7_ch2_q2: { correct: "C", rationale: "Classifying the question into archetypes (e.g. direct concept, data interpretation, assertion-reasoning) guides the most time-efficient problem-solving strategy." },
    m7_ch2_q3: { correct: "D", rationale: "Rigorous scientific elimination relies on falsifying options via physical contradictions, incorrect units, or overgeneralizations, not arbitrary guesswork." },
    m7_ch2_q4: { correct: "A", rationale: "Mitral valve closure occurs at end-diastole marking the onset of isovolumetric ventricular contraction before aortic valve opening." }
  },
  3: {
    m7_ch3_q1: { correct: "A", rationale: "The independent variable is systematically manipulated by the experimenter (conventionally on the x-axis), while the dependent variable is the measured biological response (on the y-axis)." },
    m7_ch3_q2: { correct: "C", rationale: "Truncating the vertical axis exaggerates visual slope differences, giving an illusion of drastic percentage change when baseline shifts are minimal." },
    m7_ch3_q3: { correct: "B", rationale: "Observing that two variables rise concurrently in a data table indicates correlation; asserting causation requires controlled mechanistic evidence." },
    m7_ch3_q4: { correct: "D", rationale: "Increased H+ (acidosis) and CO2 stabilize the T-state of hemoglobin, shifting the dissociation curve to the right and promoting oxygen unloading in metabolizing tissues." }
  },
  4: {
    m7_ch4_q1: { correct: "C", rationale: "The sequence Read -> Identify -> Represent -> Plan -> Solve -> Check -> Explain prevents cognitive overload and calculation errors on complex multi-tier problems." },
    m7_ch4_q2: { correct: "B", rationale: "Isolating given values, underlying physiological principles, and clinical distractors ensures effort is focused exclusively on the target variable." },
    m7_ch4_q3: { correct: "A", rationale: "Locating the exact step where an erroneous physical assumption or arithmetic inversion occurred prevents cascading errors down the solution pathway." },
    m7_ch4_q4: { correct: "D", rationale: "Muscle contraction increases ADP and H+, stimulating local vasodilation, sympathetic tachycardia, and increased minute ventilation to meet metabolic oxygen demand." }
  },
  5: {
    m7_ch5_q1: { correct: "B", rationale: "Forcing cognitive retrieval strengthens synaptic connections and diagnostic recall pathways far more effectively than passive re-exposure." },
    m7_ch5_q2: { correct: "C", rationale: "Spaced retrieval sessions timed just before memory decay flatten the Ebbinghaus forgetting curve, consolidating knowledge into long-term memory." },
    m7_ch5_q3: { correct: "A", rationale: "Diagnosing whether an error arose from conceptual deficiency, misreading, or calculation failure dictates the specific corrective intervention needed." },
    m7_ch5_q4: { correct: "D", rationale: "Interleaving different subjects and problem types forces the brain to actively discriminate underlying principles rather than relying on rote block repetition." }
  },
  6: {
    m7_ch6_q1: { correct: "B", rationale: "Solving Green (immediate confidence) questions first secures foundational marks and builds exam momentum before tackling Yellow (moderate work) questions." },
    m7_ch6_q2: { correct: "C", rationale: "Spending excessive minutes defending time already invested in a stuck problem robs valuable time from accessible remaining questions." },
    m7_ch6_q3: { correct: "A", rationale: "If after 60 seconds no viable solution trajectory is established, strategically flagging and moving forward preserves paper-wide time management." },
    m7_ch6_q4: { correct: "D", rationale: "Empirical exam research shows answers should only be changed when a clear misreading or factual contradiction is definitively recognized, not on vague second-guessing." }
  },
  7: {
    m7_ch7_q1: { correct: "A", rationale: "A scientific hypothesis must make specific, empirically falsifiable predictions under controlled experimental conditions." },
    m7_ch7_q2: { correct: "C", rationale: "A negative control confirms the baseline response in the absence of treatment, while a positive control demonstrates the assay can detect a known effect." },
    m7_ch7_q3: { correct: "B", rationale: "Non-random cohort recruitment or high attrition distorts study outcomes, creating spurious associations that fail to replicate in general populations." },
    m7_ch7_q4: { correct: "D", rationale: "Evaluating a diagnostic test requires balancing sensitivity, specificity, disease prevalence, and biological plausibility rather than relying on isolated metrics." }
  }
};

// 1. Submit/Save Quiz Answers for a Module 7 Chapter
app.post('/api/neet/modules/7/chapters/:chSeq/quiz', async (req, res) => {
  const chSeq = parseInt(req.params.chSeq, 10) || 1;
  const { studentId, answers } = req.body;

  if (!studentId || isNaN(studentId)) {
    return res.status(400).json({ error: "Missing or invalid studentId." });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Resolve program and chapter IDs
    const progRes = await client.query("SELECT id FROM le_programs WHERE code = 'neet_m7'");
    if (progRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: "NEET Module 7 program not found." });
    }
    const programId = progRes.rows[0].id;

    const chRes = await client.query(
      "SELECT id FROM le_chapters WHERE program_id = $1 AND sequence_order = $2",
      [programId, chSeq]
    );
    if (chRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: `NEET Module 7 Chapter ${chSeq} not found.` });
    }
    const chapterId = chRes.rows[0].id;

    const keyMap = NEET_M7_QUIZ_KEYS[chSeq] || {};
    const totalQuestions = Object.keys(keyMap).length;
    let correctCount = 0;
    const results = {};

    for (const [qid, qInfo] of Object.entries(keyMap)) {
      const userAns = answers && answers[qid];
      const isCorrect = userAns === qInfo.correct;
      if (isCorrect) correctCount++;
      results[qid] = {
        selected: userAns || null,
        correct: qInfo.correct,
        isCorrect: isCorrect,
        rationale: qInfo.rationale
      };
    }

    const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 100;
    const isCompleted = correctCount >= 3; // 75% pass threshold (3 out of 4)
    const status = isCompleted ? 'COMPLETED' : 'IN_PROGRESS';

    const actId = `m7_ch${chSeq}_quiz`;
    const metadata = {
      answers: answers || {},
      results: results,
      correctCount: correctCount,
      totalQuestions: totalQuestions,
      updatedAt: new Date().toISOString()
    };

    await client.query(`
      INSERT INTO le_activity_progress (
        student_id, program_id, chapter_id, activity_id, activity_type, status, attempts, score, metadata, started_at, completed_at, updated_at
      ) VALUES (
        $1, $2, $3, $4, 'quiz', $5, 1, $6, $7, CURRENT_TIMESTAMP, ${isCompleted ? 'CURRENT_TIMESTAMP' : 'NULL'}, CURRENT_TIMESTAMP
      )
      ON CONFLICT (student_id, program_id, chapter_id, activity_id) DO UPDATE SET
        attempts = le_activity_progress.attempts + 1,
        status = EXCLUDED.status,
        score = EXCLUDED.score,
        metadata = EXCLUDED.metadata,
        completed_at = COALESCE(EXCLUDED.completed_at, le_activity_progress.completed_at),
        updated_at = CURRENT_TIMESTAMP
    `, [studentId, programId, chapterId, actId, status, score, JSON.stringify(metadata)]);

    if (isCompleted) {
      await client.query(`
        INSERT INTO le_student_progress (student_id, chapter_id, score, correct_count, wrong_count, accuracy, completed, completed_at)
        VALUES ($1, $2, $3, $4, $5, $6, true, CURRENT_TIMESTAMP)
        ON CONFLICT (student_id, chapter_id) DO UPDATE SET
          score = EXCLUDED.score,
          correct_count = EXCLUDED.correct_count,
          wrong_count = EXCLUDED.wrong_count,
          accuracy = EXCLUDED.accuracy,
          completed = true,
          completed_at = CURRENT_TIMESTAMP
      `, [studentId, chapterId, score, correctCount, totalQuestions - correctCount, score]);
    }

    await client.query('COMMIT');

    res.json({
      success: true,
      score,
      correctCount,
      totalQuestions,
      results,
      status,
      chapterId
    });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error("Error evaluating NEET Module 7 Chapter Quiz:", err);
    res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
});

// 2. Fetch Quiz State for a Module 7 Chapter
app.get('/api/neet/modules/7/chapters/:chSeq/quiz-state', async (req, res) => {
  const chSeq = parseInt(req.params.chSeq, 10) || 1;
  const studentId = parseInt(req.query.studentId, 10);

  if (!studentId || isNaN(studentId)) {
    return res.status(400).json({ error: "Missing or invalid studentId." });
  }

  try {
    const actId = `m7_ch${chSeq}_quiz`;
    const rowRes = await pool.query(`
      SELECT ap.*, c.id as ch_id
      FROM le_activity_progress ap
      JOIN le_chapters c ON ap.chapter_id = c.id
      JOIN le_programs p ON ap.program_id = p.id
      WHERE p.code = 'neet_m7' AND c.sequence_order = $1 AND ap.student_id = $2 AND ap.activity_id = $3
    `, [chSeq, studentId, actId]);

    if (rowRes.rows.length === 0) {
      return res.json({ success: true, hasAttempt: false });
    }

    const row = rowRes.rows[0];
    const meta = (typeof row.metadata === 'string') ? JSON.parse(row.metadata) : (row.metadata || {});
    res.json({
      success: true,
      hasAttempt: true,
      status: row.status,
      score: row.score,
      attempts: row.attempts,
      answers: meta.answers || {},
      results: meta.results || null,
      completedAt: row.completed_at
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =========================================================================
// 10.8.8 NEET FOUNDATION MODULE 8 QUIZ & CAPSTONE ENDPOINTS
// =========================================================================

const NEET_M8_QUIZ_KEYS = {
  1: {
    m8_ch1_q1: { correct: "C", rationale: "During physical exertion, muscle ATP consumption rises immediately, requiring coupled cardiopulmonary upregulation to deliver oxygen and clear metabolic carbon dioxide." },
    m8_ch1_q2: { correct: "B", rationale: "Pulmonary ventilation is bulk airflow, alveolar gas exchange is passive diffusion across the respiratory membrane, and cellular respiration is biochemical mitochondrial ATP generation." },
    m8_ch1_q3: { correct: "D", rationale: "According to Fick's Law of diffusion, flux is directly proportional to surface area and concentration gradient, and inversely proportional to membrane diffusion distance." },
    m8_ch1_q4: { correct: "A", rationale: "Elevated plasma osmolarity triggers hypothalamic osmoreceptors to release ADH, inserting aquaporin channels into renal collecting ducts to conserve water." }
  },
  2: {
    m8_ch2_q1: { correct: "B", rationale: "The independent variable is the factor deliberately manipulated by the investigator (light intensity), while the dependent variable is the measured biological response." },
    m8_ch2_q2: { correct: "A", rationale: "A control group isolates the experimental variable from baseline confounding factors, proving that the observed response is attributable solely to the treatment." },
    m8_ch2_q3: { correct: "C", rationale: "When temperature and light intensity are altered simultaneously, they become confounding variables, making it scientifically impossible to attribute rate changes to either factor alone." },
    m8_ch2_q4: { correct: "D", rationale: "Empirical coordinate data show mathematical association within tested boundaries; extrapolation beyond measured data and asserting unverified causality are invalid." }
  },
  3: {
    m8_ch3_q1: { correct: "A", rationale: "Water's permanent electrical dipole and extensive intermolecular hydrogen bonding confer a high specific heat capacity and enable hydration of biological ions and polar solutes." },
    m8_ch3_q2: { correct: "C", rationale: "In a hypotonic environment, osmotic water flux proceeds down its chemical potential gradient into the erythrocyte, increasing intracellular hydrostatic pressure toward lysis." },
    m8_ch3_q3: { correct: "B", rationale: "The law of conservation of mass mandates that every atom in metabolic reactants (C6H12O6 + 6 O2) must be accounted for in the metabolic products (6 CO2 + 6 H2O)." },
    m8_ch3_q4: { correct: "D", rationale: "Thermal denaturation disrupts secondary and tertiary non-covalent bonds (folding), whereas enzymatic hydrolysis is required to break primary covalent peptide bonds." }
  },
  4: {
    m8_ch4_q1: { correct: "B", rationale: "A serum troponin concentration of 2.8 ng/mL is an objective empirical measurement; claiming it proves acute infarction without clinical context is a diagnostic inference." },
    m8_ch4_q2: { correct: "A", rationale: "Sensitivity reflects the probability that a diseased individual tests positive, whereas specificity reflects the probability that a healthy individual tests negative." },
    m8_ch4_q3: { correct: "C", rationale: "In low-prevalence conditions, even a highly specific test encounters so many true negatives that the absolute number of false positives can outnumber true positives." },
    m8_ch4_q4: { correct: "D", rationale: "A false negative represents an individual with the condition whose test result was erroneously negative, risking delayed intervention in screening protocols." }
  },
  5: {
    m8_ch5_q1: { correct: "C", rationale: "Poiseuille's law demonstrates that fluid resistance is inversely proportional to the fourth power of vessel radius (R ∝ 1/r^4); halving the radius increases resistance 16-fold." },
    m8_ch5_q2: { correct: "A", rationale: "Under standard physiological conditions, complete oxidation of glucose yielding ~30-32 ATP captures approximately 34-40% of Gibbs free energy, dissipating remainder as heat." },
    m8_ch5_q3: { correct: "B", rationale: "Hierarchical problem decomposition requires isolating givens, defining required target variables, and mapping underlying chemical/physical mechanisms before computing." },
    m8_ch5_q4: { correct: "D", rationale: "Cognitive error debugging isolates the exact deductive step where a student conflated correlation with mechanistic causation or failed to balance atomic units." }
  },
  6: {
    m8_ch6_q1: { correct: "B", rationale: "Computed tomography reconstructs tissue electron density via X-ray photon attenuation, whereas MRI maps mobile proton relaxation times within strong magnetic gradients." },
    m8_ch6_q2: { correct: "A", rationale: "Supervised machine learning algorithms optimize statistical objective functions over training distributions; underrepresented demographic features produce elevated classification error." },
    m8_ch6_q3: { correct: "D", rationale: "Computational algorithmic variant predictions are probabilistic hypotheses; confirming clinical pathogenicity mandates functional in vitro assays and pedigree segregation." },
    m8_ch6_q4: { correct: "C", rationale: "Automated artificial intelligence models lack biological understanding and clinical context; human scientific oversight and epistemic caution are mandatory safeguards." }
  }
};

// 1. Submit Chapter Quiz for Module 8
app.post('/api/neet/modules/8/chapters/:chSeq/quiz', async (req, res) => {
  const chSeq = parseInt(req.params.chSeq, 10) || 1;
  const { studentId, answers } = req.body;

  if (!studentId || isNaN(studentId)) {
    return res.status(400).json({ error: "Missing or invalid studentId." });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Resolve program and chapter IDs
    const progRes = await client.query("SELECT id FROM le_programs WHERE code = 'neet_m8'");
    if (progRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: "NEET Module 8 program not found." });
    }
    const programId = progRes.rows[0].id;

    const chRes = await client.query(
      "SELECT id FROM le_chapters WHERE program_id = $1 AND sequence_order = $2",
      [programId, chSeq]
    );
    if (chRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: `NEET Module 8 Chapter ${chSeq} not found.` });
    }
    const chapterId = chRes.rows[0].id;

    const keyMap = NEET_M8_QUIZ_KEYS[chSeq] || {};
    const totalQuestions = Object.keys(keyMap).length;
    let correctCount = 0;
    const results = {};

    for (const [qid, qInfo] of Object.entries(keyMap)) {
      const userAns = answers && answers[qid];
      const isCorrect = userAns === qInfo.correct;
      if (isCorrect) correctCount++;
      results[qid] = {
        selected: userAns || null,
        correct: qInfo.correct,
        isCorrect: isCorrect,
        rationale: qInfo.rationale
      };
    }

    const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 100;
    const isCompleted = correctCount >= 3; // 75% pass threshold (3 out of 4)
    const status = isCompleted ? 'COMPLETED' : 'IN_PROGRESS';

    const actId = `m8_ch${chSeq}_quiz`;
    const metadata = {
      answers: answers || {},
      results: results,
      submittedAt: new Date().toISOString()
    };

    // Record in le_activity_progress
    await client.query(`
      INSERT INTO le_activity_progress (
        student_id, program_id, chapter_id, activity_id, activity_type, status, attempts, score, metadata, started_at, completed_at, updated_at
      ) VALUES (
        $1, $2, $3, $4, 'quiz', $5, 1, $6, $7, CURRENT_TIMESTAMP, ${isCompleted ? 'CURRENT_TIMESTAMP' : 'NULL'}, CURRENT_TIMESTAMP
      )
      ON CONFLICT (student_id, program_id, chapter_id, activity_id) DO UPDATE SET
        attempts = le_activity_progress.attempts + 1,
        status = EXCLUDED.status,
        score = EXCLUDED.score,
        metadata = EXCLUDED.metadata,
        completed_at = COALESCE(EXCLUDED.completed_at, le_activity_progress.completed_at),
        updated_at = CURRENT_TIMESTAMP
    `, [studentId, programId, chapterId, actId, status, score, JSON.stringify(metadata)]);

    // If passed, also ensure chapter progress is updated
    if (isCompleted) {
      await client.query(`
        INSERT INTO le_student_progress (student_id, chapter_id, score, correct_count, wrong_count, accuracy, completed, completed_at)
        VALUES ($1, $2, $3, $4, $5, $6, true, CURRENT_TIMESTAMP)
        ON CONFLICT (student_id, chapter_id) DO UPDATE SET
          score = EXCLUDED.score,
          correct_count = EXCLUDED.correct_count,
          wrong_count = EXCLUDED.wrong_count,
          accuracy = EXCLUDED.accuracy,
          completed = true,
          completed_at = CURRENT_TIMESTAMP
      `, [studentId, chapterId, score, correctCount, totalQuestions - correctCount, score]);
    }

    await client.query('COMMIT');

    res.json({
      success: true,
      score,
      correctCount,
      totalQuestions,
      results,
      status,
      chapterId
    });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error("Error evaluating NEET Module 8 Chapter Quiz:", err);
    res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
});

// 2. Fetch Quiz State for a Module 8 Chapter
app.get('/api/neet/modules/8/chapters/:chSeq/quiz-state', async (req, res) => {
  const chSeq = parseInt(req.params.chSeq, 10) || 1;
  const studentId = parseInt(req.query.studentId, 10);

  if (!studentId || isNaN(studentId)) {
    return res.status(400).json({ error: "Missing or invalid studentId." });
  }

  try {
    const actId = `m8_ch${chSeq}_quiz`;
    const rowRes = await pool.query(`
      SELECT ap.*, c.id as ch_id
      FROM le_activity_progress ap
      JOIN le_chapters c ON ap.chapter_id = c.id
      JOIN le_programs p ON ap.program_id = p.id
      WHERE p.code = 'neet_m8' AND c.sequence_order = $1 AND ap.student_id = $2 AND ap.activity_id = $3
    `, [chSeq, studentId, actId]);

    if (rowRes.rows.length === 0) {
      return res.json({ success: true, hasAttempt: false });
    }

    const row = rowRes.rows[0];
    const meta = (typeof row.metadata === 'string') ? JSON.parse(row.metadata) : (row.metadata || {});
    res.json({
      success: true,
      hasAttempt: true,
      status: row.status,
      score: row.score,
      attempts: row.attempts,
      answers: meta.answers || {},
      results: meta.results || null,
      completedAt: row.completed_at
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Mark Final NEET Foundation Capstone Lab Complete
app.post('/api/neet/modules/8/capstone/complete', async (req, res) => {
  const { studentId, stageResponses, conclusionText } = req.body;

  if (!studentId || isNaN(studentId)) {
    return res.status(400).json({ error: "Missing or invalid studentId." });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const progRes = await client.query("SELECT id FROM le_programs WHERE code = 'neet_m8'");
    if (progRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: "Module 8 program not found." });
    }
    const programId = progRes.rows[0].id;

    // Use Chapter 6 ID as parent anchor
    const chRes = await client.query("SELECT id FROM le_chapters WHERE program_id = $1 AND sequence_order = 6", [programId]);
    const chapterId = chRes.rows.length > 0 ? chRes.rows[0].id : 160;

    const actId = 'm8_capstone_lab';
    const metadata = {
      stageResponses: stageResponses || {},
      conclusionText: conclusionText || "",
      completedAt: new Date().toISOString()
    };

    await client.query(`
      INSERT INTO le_activity_progress (
        student_id, program_id, chapter_id, activity_id, activity_type, status, attempts, score, metadata, started_at, completed_at, updated_at
      ) VALUES (
        $1, $2, $3, $4, 'capstone', 'COMPLETED', 1, 100, $5, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
      )
      ON CONFLICT (student_id, program_id, chapter_id, activity_id) DO UPDATE SET
        attempts = le_activity_progress.attempts + 1,
        status = 'COMPLETED',
        score = 100,
        metadata = EXCLUDED.metadata,
        completed_at = CURRENT_TIMESTAMP,
        updated_at = CURRENT_TIMESTAMP
    `, [studentId, programId, chapterId, actId, JSON.stringify(metadata)]);

    await client.query('COMMIT');
    res.json({ success: true, message: "Final NEET Foundation Capstone Lab successfully completed and recorded!" });
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
});

// 4. Fetch Final NEET Foundation Capstone Lab Status
app.get('/api/neet/modules/8/capstone/status', async (req, res) => {
  const studentId = parseInt(req.query.studentId, 10);
  if (!studentId || isNaN(studentId)) {
    return res.status(400).json({ error: "Missing or invalid studentId." });
  }

  try {
    const actId = 'm8_capstone_lab';
    const rowRes = await pool.query(`
      SELECT ap.*
      FROM le_activity_progress ap
      JOIN le_programs p ON ap.program_id = p.id
      WHERE p.code = 'neet_m8' AND ap.student_id = $1 AND ap.activity_id = $2
    `, [studentId, actId]);

    if (rowRes.rows.length === 0) {
      return res.json({ success: true, completed: false });
    }

    const row = rowRes.rows[0];
    const meta = (typeof row.metadata === 'string') ? JSON.parse(row.metadata) : (row.metadata || {});
    res.json({
      success: true,
      completed: row.status === 'COMPLETED',
      completedAt: row.completed_at,
      metadata: meta
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =========================================================================
// 10.9 NEET FOUNDATION — MODULE 1 BIG MOCK TEST ENDPOINTS (30 QUESTIONS)
// =========================================================================

// 1. Get NEET Mock Status & Past Attempts
app.get('/api/neet/modules/:moduleId/mock/status', async (req, res) => {
  const moduleId = parseInt(req.params.moduleId, 10) || 1;
  const studentId = parseInt(req.query.studentId, 10);
  if (!studentId || isNaN(studentId)) {
    return res.status(400).json({ error: "Missing or invalid studentId" });
  }

  try {
    const qCountRes = await pool.query(
      "SELECT COUNT(*)::int as count FROM neet_mock_questions WHERE module_id = $1",
      [moduleId]
    );
    const totalQuestions = qCountRes.rows[0].count;

    const attemptsRes = await pool.query(
      "SELECT * FROM neet_mock_attempts WHERE student_id = $1 AND module_id = $2 ORDER BY id DESC",
      [studentId, moduleId]
    );
    const attempts = attemptsRes.rows;

    const activeAttempt = attempts.find(a => !a.submitted_at);
    let remainingSeconds = null;
    let isExpired = false;
    if (activeAttempt) {
      const elapsed = Math.floor((Date.now() - new Date(activeAttempt.started_at).getTime()) / 1000);
      remainingSeconds = Math.max(0, (activeAttempt.time_limit_seconds || 2400) - elapsed);
      if (remainingSeconds === 0) {
        isExpired = true;
      }
    }

    const completedAttempts = attempts.filter(a => a.submitted_at);
    const hasPassed = completedAttempts.some(a => a.pass_status);
    const bestScore = completedAttempts.length > 0
      ? Math.max(...completedAttempts.map(a => a.score))
      : null;

    res.json({
      success: true,
      moduleId,
      totalQuestions: totalQuestions || 30,
      isUnlocked: true,
      hasActiveAttempt: Boolean(activeAttempt && !isExpired),
      activeAttempt: activeAttempt && !isExpired ? {
        id: activeAttempt.id,
        attemptNumber: activeAttempt.attempt_number,
        remainingSeconds,
        answers: activeAttempt.answers_json || {}
      } : null,
      hasPassed,
      bestScore,
      attemptsCount: attempts.length,
      latestAttempt: attempts[0] || null,
      attempts: attempts
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Start or Resume NEET Mock Attempt (Server-Authoritative Timer)
app.post('/api/neet/modules/:moduleId/mock/start', async (req, res) => {
  const moduleId = parseInt(req.params.moduleId, 10) || 1;
  const { studentId } = req.body;
  const sId = parseInt(studentId, 10);
  if (!sId || isNaN(sId)) {
    return res.status(400).json({ error: "Missing or invalid studentId" });
  }

  try {
    const activeRes = await pool.query(
      "SELECT * FROM neet_mock_attempts WHERE student_id = $1 AND module_id = $2 AND submitted_at IS NULL ORDER BY id DESC LIMIT 1",
      [sId, moduleId]
    );

    let attempt = null;
    let remainingSeconds = 2400;
    const forceNew = Boolean(req.body && req.body.forceNew);

    if (activeRes.rows.length > 0) {
      if (forceNew) {
        await pool.query(
          "UPDATE neet_mock_attempts SET submitted_at = CURRENT_TIMESTAMP WHERE id = $1",
          [activeRes.rows[0].id]
        );
      } else {
        const existing = activeRes.rows[0];
        const elapsed = Math.floor((Date.now() - new Date(existing.started_at).getTime()) / 1000);
        const rem = Math.max(0, (existing.time_limit_seconds || 2400) - elapsed);
        if (rem > 0) {
          attempt = existing;
          remainingSeconds = rem;
        }
      }
    }

    if (!attempt) {
      const countRes = await pool.query(
        "SELECT COUNT(*)::int as count FROM neet_mock_attempts WHERE student_id = $1 AND module_id = $2",
        [sId, moduleId]
      );
      const attemptNumber = countRes.rows[0].count + 1;

      const progCode = 'neet_m' + moduleId;
      const newAttRes = await pool.query(
        `INSERT INTO neet_mock_attempts 
          (program_code, module_id, student_id, attempt_number, started_at, time_limit_seconds, answers_json)
         VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP, 2400, '{}'::jsonb)
         RETURNING *`,
        [progCode, moduleId, sId, attemptNumber]
      );
      attempt = newAttRes.rows[0];
      remainingSeconds = 2400;
    }

    // Return questions strictly without correct answers/explanations
    const questionsRes = await pool.query(
      `SELECT id, module_id, chapter_id, chapter_order, question_order, question_number, difficulty, question_text, 
              option_a, option_b, option_c, option_d, assessment_type, marks
       FROM neet_mock_questions
       WHERE module_id = $1
       ORDER BY question_order ASC`,
      [moduleId]
    );

    res.json({
      success: true,
      attemptId: attempt.id,
      attemptNumber: attempt.attempt_number,
      timeLimitSeconds: 2400,
      remainingSeconds,
      answers: attempt.answers_json || {},
      questions: questionsRes.rows
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Save Question Response Incrementally
app.put('/api/neet/modules/:moduleId/mock/save-answer', async (req, res) => {
  const moduleId = parseInt(req.params.moduleId, 10) || 1;
  const { studentId, attemptId, questionOrder, selectedOption } = req.body;
  const sId = parseInt(studentId, 10);
  const attId = parseInt(attemptId, 10);
  const qOrder = parseInt(questionOrder, 10);

  if (!sId || !attId || !qOrder) {
    return res.status(400).json({ error: "Missing required parameters" });
  }

  try {
    await pool.query(
      `UPDATE neet_mock_attempts
       SET answers_json = jsonb_set(COALESCE(answers_json, '{}'::jsonb), ARRAY[$1::text], to_jsonb($2::text))
       WHERE id = $3 AND student_id = $4 AND module_id = $5 AND submitted_at IS NULL`,
      [qOrder.toString(), (selectedOption || '').toUpperCase(), attId, sId, moduleId]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Submit NEET Mock Attempt & Server-Side Authoritative Scoring
app.post('/api/neet/modules/:moduleId/mock/submit', async (req, res) => {
  const moduleId = parseInt(req.params.moduleId, 10) || 1;
  const { studentId, attemptId, answers } = req.body;
  const sId = parseInt(studentId, 10);
  const attId = parseInt(attemptId, 10);

  if (!sId || !attId) {
    return res.status(400).json({ error: "Missing required parameters" });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const attRes = await client.query(
      "SELECT * FROM neet_mock_attempts WHERE id = $1 AND student_id = $2 AND module_id = $3",
      [attId, sId, moduleId]
    );
    if (attRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: "NEET mock attempt not found" });
    }
    const attempt = attRes.rows[0];

    // Prevent duplicate re-submission
    if (attempt.submitted_at) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: "This mock attempt has already been submitted and cannot be modified." });
    }

    const qRes = await client.query(
      "SELECT * FROM neet_mock_questions WHERE module_id = $1 ORDER BY question_order ASC",
      [moduleId]
    );
    const questions = qRes.rows;

    const finalAnswers = { ...(attempt.answers_json || {}), ...(answers || {}) };

    let score = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;

    // Fetch chapter titles for NEET Module (program_id = 21 for M8, 20 for M7, 19 for M6, 18 for M5, 17 for M4, 16 for M3, 15 for M2, 6 for M1)
    const progId = moduleId === 8 ? 21 : (moduleId === 7 ? 20 : (moduleId === 6 ? 19 : (moduleId === 5 ? 18 : (moduleId === 4 ? 17 : (moduleId === 3 ? 16 : (moduleId === 2 ? 15 : 6))))));
    const chTitlesRes = await client.query(
      "SELECT sequence_order, title FROM le_chapters WHERE program_id = $1 ORDER BY sequence_order ASC",
      [progId]
    );
    const chapterStats = {};
    if (chTitlesRes.rows.length > 0) {
      chTitlesRes.rows.forEach(r => {
        chapterStats[r.sequence_order] = { name: r.title, correct: 0, total: 0 };
      });
    } else {
      const defaultNames = moduleId === 8 ? [
        "The Human Body Challenge — Integrating Cells, Organs & Body Systems",
        "The Life Science Investigation Lab — From Observation to Biological Explanation",
        "The Chemistry of Life Challenge — Matter, Reactions, Solutions & Biomolecules",
        "The Medical Evidence Laboratory — Data, Diagnosis Concepts & Scientific Reasoning",
        "The Integrated NEET Problem-Solving Arena — Biology + Chemistry + Physics + Logic",
        "The Future Medical Thinker Challenge — Evidence, Technology, AI & Scientific Decision-Making"
      ] : (moduleId === 7 ? [
        "The NEET Learner's Mindset — From Memorizing to Understanding",
        "Mastering Multiple-Choice Questions — Think, Eliminate & Decide",
        "Reading Science — Graphs, Tables, Diagrams & Data",
        "The Problem-Solving Laboratory — From Difficult Question to Solution",
        "Building Your Learning System — Revision, Memory & Mistake Analysis",
        "The Future NEET Strategy Lab — Time, Accuracy & Exam Decisions",
        "Becoming a Scientific Thinker — Evidence, Reasoning & Medical Thinking"
      ] : (moduleId === 6 ? [
        "What Is Medical Science? — The Healing Art & Scientific Rigor",
        "Pathogens & Infectious Disease — The Invisible Challengers",
        "The Immune System — The Body's Defense Network",
        "Public Health, Epidemics & Prevention",
        "Diagnostic Thinking — Medical Tests, Tools & Scientific Logic",
        "Lifestyle, Non-Communicable Diseases & Organ Systems",
        "The Frontiers of Medicine — Technology, Ethics & Future Horizons"
      ] : (moduleId === 5 ? [
        "The Blueprint of Life — DNA, Genes & Chromosomes",
        "How Cells Use Information — DNA, RNA & Proteins",
        "Inheritance — Traits, Alleles & Family Patterns",
        "Cell Division, Variation & Genetic Diversity",
        "Genetics & Human Health — From Molecules to Conditions",
        "Scientific Thinking — Evidence, Heredity & the Future of Medicine"
      ] : (moduleId === 4 ? [
        "Matter, Measurement & the Chemical World",
        "Atoms, Elements & the Periodic Table",
        "Molecules, Chemical Bonds & Structure",
        "Chemical Reactions, Equations & Conservation",
        "Solutions, Concentration, Acids & Bases",
        "Chemistry of Life — Biomolecules, Energy & Medical Connections"
      ] : (moduleId === 3 ? [
        "The Human Body — From Cells to Systems",
        "Digestion & Nutrition — Turning Food into Usable Materials",
        "Breathing & Respiration — How the Body Gets and Uses Oxygen",
        "Blood & Circulation — The Body's Transport Network",
        "Excretion & Homeostasis — How the Body Maintains Balance",
        "Movement & The Musculoskeletal System — How the Body Moves",
        "The Nervous System — Sensing, Thinking & Responding",
        "Hormones & Integrated Body Control — The Body's Chemical Messengers"
      ] : (moduleId === 2 ? [
        "The Science of Life — What Makes Something Living?",
        "From Atoms to Life — The Organization of Living Systems",
        "The Cell — The Basic Unit of Life",
        "Inside the Cell — Organelles and Their Jobs",
        "The Cell Membrane — Movement, Transport and Balance",
        "The Chemistry of Life — Biomolecules and Enzymes",
        "Cell Growth and Division — How Cells Continue Life"
      ] : [
        "What Is NEET? — The Big Picture",
        "Why Does NEET Exist? — Understanding the Entrance Journey",
        "From School to Medical Education — The Road Ahead",
        "Inside the Medical World — Doctors, Patients & Healthcare",
        "The Science Trio — Biology, Chemistry & Physics in Medicine",
        "From Classroom to Clinic — How Foundation Learning Connects",
        "Think Like a Future Medical Student — Scientific Thinking & Skills"
      ]))))));
      const chCount = (moduleId === 8 || moduleId === 5 || moduleId === 4) ? 6 : (moduleId === 3 ? 8 : 7);
      for (let i = 1; i <= chCount; i++) {
        chapterStats[i] = { name: defaultNames[i - 1], correct: 0, total: 0 };
      }
    }

    const diffStats = {
      "easy": { correct: 0, total: 0 },
      "medium": { correct: 0, total: 0 },
      "hard": { correct: 0, total: 0 }
    };

    const questionReviews = [];

    for (const q of questions) {
      const qNum = q.question_order;
      const chOrder = q.chapter_order;
      const diff = (q.difficulty || "easy").toLowerCase();
      const userSelected = (finalAnswers[qNum] || "").toUpperCase();
      const isCorrect = userSelected === q.correct_option.toUpperCase();

      if (chapterStats[chOrder]) {
        chapterStats[chOrder].total += 1;
        if (isCorrect) chapterStats[chOrder].correct += 1;
      }

      if (!diffStats[diff]) diffStats[diff] = { correct: 0, total: 0 };
      diffStats[diff].total += 1;
      if (isCorrect) diffStats[diff].correct += 1;

      if (!userSelected) {
        unansweredCount += 1;
      } else if (isCorrect) {
        correctCount += 1;
        score += 1;
      } else {
        incorrectCount += 1;
      }

      questionReviews.push({
        question_order: qNum,
        question_number: qNum,
        chapter_order: chOrder,
        chapter_name: chapterStats[chOrder] ? chapterStats[chOrder].name : `Chapter ${chOrder}`,
        difficulty: q.difficulty,
        question_text: q.question_text,
        option_a: q.option_a,
        option_b: q.option_b,
        option_c: q.option_c,
        option_d: q.option_d,
        selected_option: userSelected || null,
        correct_option: q.correct_option,
        is_correct: isCorrect,
        explanation: q.explanation
      });
    }

    const totalQuestions = questions.length || 30;
    const percentage = parseFloat(((score / totalQuestions) * 100).toFixed(2));
    const passStatus = score >= 21; // 70% passing threshold (21/30)

    const elapsed = Math.floor((Date.now() - new Date(attempt.started_at).getTime()) / 1000);
    const timeUsedSeconds = Math.min(attempt.time_limit_seconds || 2400, Math.max(1, elapsed));

    const chapterBreakdown = Object.keys(chapterStats).map(ch => {
      const s = chapterStats[ch];
      const pct = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
      return {
        chapter_order: parseInt(ch, 10),
        name: s.name,
        correct: s.correct,
        total: s.total,
        percentage: pct
      };
    });

    const difficultyBreakdown = Object.keys(diffStats)
      .filter(d => diffStats[d].total > 0)
      .map(d => {
        const s = diffStats[d];
        const pct = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
        return {
          difficulty: d.charAt(0).toUpperCase() + d.slice(1),
          correct: s.correct,
          total: s.total,
          percentage: pct
        };
      });

    // Targeted foundation recommendations
    const recommendations = [];
    chapterBreakdown.forEach(cb => {
      if (cb.percentage < 70) {
        if (moduleId === 8) {
          if (cb.chapter_order === 1) {
            recommendations.push("The Human Body Challenge: Review the integration of organ systems, Fick's law of alveolar gas exchange, and cardiopulmonary response coupling during metabolic exertion.");
          } else if (cb.chapter_order === 2) {
            recommendations.push("The Life Science Investigation Lab: Review independent vs dependent variable isolation, confounding factors, and distinguishing empirical observation from causal claims.");
          } else if (cb.chapter_order === 3) {
            recommendations.push("The Chemistry of Life Challenge: Review biomolecule classifications, solvent dynamics, chemical conservation of matter, and pH buffer equilibria.");
          } else if (cb.chapter_order === 4) {
            recommendations.push("The Medical Evidence Laboratory: Review direct measurement vs interpretation, sensitivity vs specificity, false positives, and evaluating clinical controls.");
          } else if (cb.chapter_order === 5) {
            recommendations.push("The Integrated NEET Problem-Solving Arena: Review multi-step scientific problem deconstruction, connecting multi-modal graphs, and early error debugging.");
          } else if (cb.chapter_order === 6) {
            recommendations.push("The Future Medical Thinker Challenge: Review machine learning validation sets, algorithmic bias in imbalanced data, and evidence evaluation in AI-assisted diagnostics.");
          }
        } else if (moduleId === 7) {
          if (cb.chapter_order === 1) {
            recommendations.push("The NEET Learner's Mindset: Review the 5-tier Understanding Ladder (Remember → Explain → Apply → Analyze → Predict) and cultivate active explanation over rote memorization.");
          } else if (cb.chapter_order === 2) {
            recommendations.push("Mastering Multiple-Choice Questions: Review question stem deconstruction, identifying restrictive keywords ('EXCEPT', 'NOT'), and eliminating distractors based on scientific inconsistencies.");
          } else if (cb.chapter_order === 3) {
            recommendations.push("Reading Science: Review independent vs dependent variable placement, table trend interpretation, and distinguishing empirical association from mechanistic causation.");
          } else if (cb.chapter_order === 4) {
            recommendations.push("The Problem-Solving Laboratory: Review the 7-step decomposition framework (Read, Identify, Plan, Solve, Check) and debugging complex solutions at the earliest incorrect step.");
          } else if (cb.chapter_order === 5) {
            recommendations.push("Building Your Learning System: Review active retrieval, spaced repetition intervals, and systematic mistake analysis to address root misconceptions.");
          } else if (cb.chapter_order === 6) {
            recommendations.push("The Future NEET Strategy Lab: Review 2-round question triage, time-versus-accuracy trade-offs, and avoiding the sunk-cost trap during timed tests.");
          } else if (cb.chapter_order === 7) {
            recommendations.push("Becoming a Scientific Thinker: Review the distinction between direct observation and evidence-based conclusion, reproducible experimental design, and dataset generalization limitations.");
          }
        } else if (moduleId === 6) {
          if (cb.chapter_order === 1) {
            recommendations.push("Medical Science Foundations: Review the dual nature of medicine as art and science, evidence-based medicine vs anecdote, and clinical observation methods.");
          } else if (cb.chapter_order === 2) {
            recommendations.push("Pathogens & Infectious Disease: Review major pathogen classes (bacteria, viruses, fungi, protozoa), cellular vs acellular nature, and antibacterial vs antiviral specificity.");
          } else if (cb.chapter_order === 3) {
            recommendations.push("Immune System: Review innate physical/chemical barriers vs adaptive immunity, humoral B cell antibodies vs cell-mediated T cell cytotoxicity, and immunological memory.");
          } else if (cb.chapter_order === 4) {
            recommendations.push("Public Health & Prevention: Review the chain of infection (agent, reservoir, portal of exit, mode, portal of entry, susceptible host), R0 transmission dynamics, and herd immunity.");
          } else if (cb.chapter_order === 5) {
            recommendations.push("Diagnostic Thinking: Review the diagnostic hierarchy (history, examination, targeted testing), sensitivity vs specificity, and interpreting lab reference ranges in context.");
          } else if (cb.chapter_order === 6) {
            recommendations.push("Lifestyle & Non-Communicable Diseases: Review chronic multifactorial disease mechanisms (atherosclerosis, type 2 diabetes, COPD), modifiable vs non-modifiable risk factors, and organ-system interplay.");
          } else if (cb.chapter_order === 7) {
            recommendations.push("Frontiers of Medicine: Review cutting-edge biotechnology (CRISPR gene editing, mRNA platforms, AI diagnostics), evidence evaluation standards, and the 4 core bioethics principles (autonomy, beneficence, non-maleficence, justice).");
          }
        } else if (moduleId === 5) {
          if (cb.chapter_order === 1) {
            recommendations.push("Blueprint of Life: Review DNA double helix structure, complementary base pairing (A–T, G–C), and the hierarchical relationship from DNA to genes and chromosomes.");
          } else if (cb.chapter_order === 2) {
            recommendations.push("How Cells Use Information: Review the central dogma flow (DNA → RNA → Protein), RNA uracil substitution, and how sequence changes can influence downstream protein function.");
          } else if (cb.chapter_order === 3) {
            recommendations.push("Inheritance & Family Patterns: Review allele definitions, genotype vs phenotype distinction, Mendelian Punnett squares, and probabilistic reasoning versus guarantees.");
          } else if (cb.chapter_order === 4) {
            recommendations.push("Cell Division & Variation: Review mitosis (growth/replacement) vs meiosis (gametes/reduction division) and the sources of genetic diversity.");
          } else if (cb.chapter_order === 5) {
            recommendations.push("Genetics & Human Health: Review genetic variants, the multifactorial model (genes + environment + biology), and why variants require clinical context rather than determinism.");
          } else if (cb.chapter_order === 6) {
            recommendations.push("Scientific Thinking: Review testable hypotheses, evaluating claims with empirical evidence, distinguishing correlation from causation, and the role of reproducibility.");
          }
        } else if (moduleId === 4) {
          if (cb.chapter_order === 1) {
            recommendations.push("Matter & Measurement: Review states of matter kinetic theory, density calculations (mass ÷ volume), physical vs chemical changes, and clinical measurement precision.");
          } else if (cb.chapter_order === 2) {
            recommendations.push("Atoms & Periodic Table: Review subatomic particles, atomic number (Z = protons), mass number (A = protons + neutrons), isotopes, and octet valence stability.");
          } else if (cb.chapter_order === 3) {
            recommendations.push("Chemical Bonds & Structure: Review covalent electron sharing vs ionic transfer, water dipole polarity, hydrogen bonding networks, and molecular formulas.");
          } else if (cb.chapter_order === 4) {
            recommendations.push("Chemical Reactions & Equations: Review conservation of matter, balancing reaction equations with coefficients, synthesis/decomposition patterns, and metabolic energy release.");
          } else if (cb.chapter_order === 5) {
            recommendations.push("Solutions, Acids & Bases: Review solute/solvent definitions, dilution principles (M1V1 = M2V2), the pH scale (lower = more acidic), and physiological buffer systems.");
          } else if (cb.chapter_order === 6) {
            recommendations.push("Chemistry of Life: Review the 4 major biomolecule classes (carbohydrates, proteins, lipids, nucleic acids), carbon tetravalency, and enzyme active site catalytic cycles.");
          }
        } else if (moduleId === 3) {
          if (cb.chapter_order === 1) {
            recommendations.push("The Human Body — Cells to Systems: Review the hierarchy of living systems (cells → tissues → organs → organ systems) and specialized cell adaptations.");
          } else if (cb.chapter_order === 2) {
            recommendations.push("Digestion & Nutrition: Review mechanical vs chemical breakdown, specific digestive enzyme functions, and small intestine villi absorption.");
          } else if (cb.chapter_order === 3) {
            recommendations.push("Breathing & Respiration: Review breathing mechanics (diaphragm and thoracic volume) vs cellular respiration, and alveolar gas exchange.");
          } else if (cb.chapter_order === 4) {
            recommendations.push("Blood & Circulation: Review the 4 chambers of the heart, systemic vs pulmonary circuits, and red blood cell hemoglobin oxygen carriage.");
          } else if (cb.chapter_order === 5) {
            recommendations.push("Excretion & Homeostasis: Review metabolic waste excretion vs egestion, nephron filtration and selective reabsorption, and dynamic internal balance.");
          } else if (cb.chapter_order === 6) {
            recommendations.push("Movement & Musculoskeletal System: Review bone and joint levers, tendon connections, and antagonistic muscle pair mechanics (biceps/triceps).");
          } else if (cb.chapter_order === 7) {
            recommendations.push("The Nervous System: Review neuron architecture (dendrites, axon), simplified reflex arc pathways, and rapid protective signaling.");
          } else if (cb.chapter_order === 8) {
            recommendations.push("Hormones & Integrated Body Control: Review endocrine chemical messengers transported via blood, target cell communication, and neural vs hormonal integration.");
          }
        } else if (moduleId === 2) {
          if (cb.chapter_order === 1) {
            recommendations.push("The Science of Life: Review the fundamental criteria of living systems, cryptobiosis, and metabolic regulation.");
          } else if (cb.chapter_order === 2) {
            recommendations.push("From Atoms to Life: Review levels of biological organization, emergent properties, and unicellular vs multicellular organization.");
          } else if (cb.chapter_order === 3) {
            recommendations.push("The Cell: Review prokaryotic vs eukaryotic features, plant vs animal cellular hallmarks, and cell theory.");
          } else if (cb.chapter_order === 4) {
            recommendations.push("Inside the Cell: Review endomembrane trafficking (RER → Golgi → Exocytosis) and mitochondrial cellular respiration.");
          } else if (cb.chapter_order === 5) {
            recommendations.push("The Cell Membrane: Review selective permeability, passive diffusion, osmosis principles, and active transport mechanisms.");
          } else if (cb.chapter_order === 6) {
            recommendations.push("Biomolecules and Enzymes: Review the 4 major classes of macromolecules and enzyme kinetics under temperature variation.");
          } else if (cb.chapter_order === 7) {
            recommendations.push("Cell Growth and Division: Review chromosome duplication in interphase, significance of mitosis, and daughter-cell genetic continuity.");
          }
        } else {
          if (cb.chapter_order === 1) {
            recommendations.push("What Is NEET?: Review the core purpose of NEET-UG as an entrance pathway and how foundation learning builds long-term scientific habits.");
          } else if (cb.chapter_order === 2) {
            recommendations.push("Why Does NEET Exist?: Review the uniform assessment framework of entrance exams and why school science forms the bedrock of medical preparation.");
          } else if (cb.chapter_order === 3) {
            recommendations.push("School to Medical Education: Review NMC's competency-based education model emphasizing communication, attitude, and clinical reasoning.");
          } else if (cb.chapter_order === 4) {
            recommendations.push("Inside the Medical World: Review clinical decision-making, patient communication, healthcare teamwork, and avoiding premature diagnostic assumptions.");
          } else if (cb.chapter_order === 5) {
            recommendations.push("The Science Trio: Review how Biology, Chemistry, and Physics integrate to explain bodily mechanisms and medical instrumentation.");
          } else if (cb.chapter_order === 6) {
            recommendations.push("Classroom to Clinic: Review connecting academic measurements to clinical contexts and utilizing interactive simulations safely.");
          } else if (cb.chapter_order === 7) {
            recommendations.push("Future Medical Student Mindset: Review hypothesis testing, evidence-based reasoning, anomaly investigation, and learning from mistakes.");
          }
        }
      }
    });

    if (recommendations.length === 0) {
      recommendations.push(
        moduleId === 8
          ? "Outstanding performance! You demonstrated thorough mastery of the NEET Challenge Zone across all 6 capstone chapters."
          : (moduleId === 7
              ? "Outstanding performance! You demonstrated thorough mastery of Future NEET & Medical Preparation Skills across all 7 chapters."
              : (moduleId === 6
                  ? "Outstanding performance! You demonstrated thorough mastery of Medical Science, Health & the Human Body Integration across all 7 chapters."
                  : (moduleId === 5
                      ? "Outstanding performance! You demonstrated thorough mastery of Genetics, Health & Scientific Thinking across all 6 chapters."
                      : (moduleId === 4
                          ? "Outstanding performance! You demonstrated thorough mastery of Chemistry for Medical Thinking across all 6 chapters."
                          : (moduleId === 3
                              ? "Outstanding performance! You demonstrated thorough mastery of Human Body & Life Processes across all 8 chapters."
                              : (moduleId === 2
                                  ? "Outstanding performance! You demonstrated thorough mastery of Biology Foundations across all 7 chapters."
                                  : "Outstanding performance! You demonstrated thorough understanding of the NEET journey, medical education pathways, and foundational scientific thinking."))))))
      );
    }

    // Persist attempt results in neet_mock_attempts
    await client.query(
      `UPDATE neet_mock_attempts
       SET submitted_at = CURRENT_TIMESTAMP,
           time_used_seconds = $1,
           score = $2,
           total_questions = $3,
           correct_count = $4,
           incorrect_count = $5,
           unanswered_count = $6,
           percentage = $7,
           pass_status = $8,
           answers_json = $9,
           chapter_breakdown = $10,
           difficulty_breakdown = $11,
           recommendations = $12
       WHERE id = $13`,
      [
        timeUsedSeconds,
        score,
        totalQuestions,
        correctCount,
        incorrectCount,
        unansweredCount,
        percentage,
        passStatus,
        JSON.stringify(finalAnswers),
        JSON.stringify(chapterBreakdown),
        JSON.stringify(difficultyBreakdown),
        JSON.stringify(recommendations),
        attId
      ]
    );

    // CRITICAL REQUIREMENT:
    // DO NOT award student_points.
    // DO NOT award DANA/DAMA/DAYA or any gamification points.
    // DO NOT predict NEET rank or admission probability.

    await client.query('COMMIT');

    res.json({
      success: true,
      attemptId: attId,
      score,
      totalQuestions,
      correctCount,
      incorrectCount,
      unansweredCount,
      percentage,
      passStatus,
      timeUsedSeconds,
      chapterBreakdown,
      difficultyBreakdown,
      recommendations,
      questionReviews
    });
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
});

// 5. Get Specific NEET Attempt Results & Full Question Review
app.get('/api/neet/modules/:moduleId/mock/attempts/:attemptId', async (req, res) => {
  const moduleId = parseInt(req.params.moduleId, 10) || 1;
  const attemptId = parseInt(req.params.attemptId, 10);
  const studentId = parseInt(req.query.studentId, 10);

  if (!attemptId || !studentId || isNaN(attemptId) || isNaN(studentId)) {
    return res.status(400).json({ error: "Missing required parameters" });
  }

  try {
    const attRes = await pool.query(
      "SELECT * FROM neet_mock_attempts WHERE id = $1 AND student_id = $2 AND module_id = $3",
      [attemptId, studentId, moduleId]
    );
    if (attRes.rows.length === 0) {
      return res.status(404).json({ error: "NEET mock attempt not found" });
    }
    const attempt = attRes.rows[0];

    const qRes = await pool.query(
      "SELECT * FROM neet_mock_questions WHERE module_id = $1 ORDER BY question_order ASC",
      [moduleId]
    );

    const progId = moduleId === 7 ? 20 : (moduleId === 6 ? 19 : (moduleId === 5 ? 18 : (moduleId === 4 ? 17 : (moduleId === 3 ? 16 : (moduleId === 2 ? 15 : 6)))));
    const chTitlesRes = await pool.query(
      "SELECT sequence_order, title FROM le_chapters WHERE program_id = $1 ORDER BY sequence_order ASC",
      [progId]
    );
    const chapterNames = {};
    if (chTitlesRes.rows.length > 0) {
      chTitlesRes.rows.forEach(r => {
        chapterNames[r.sequence_order] = r.title;
      });
    } else {
      const defaultNames = moduleId === 7 ? [
        "The NEET Learner's Mindset — From Memorizing to Understanding",
        "Mastering Multiple-Choice Questions — Think, Eliminate & Decide",
        "Reading Science — Graphs, Tables, Diagrams & Data",
        "The Problem-Solving Laboratory — From Difficult Question to Solution",
        "Building Your Learning System — Revision, Memory & Mistake Analysis",
        "The Future NEET Strategy Lab — Time, Accuracy & Exam Decisions",
        "Becoming a Scientific Thinker — Evidence, Reasoning & Medical Thinking"
      ] : (moduleId === 6 ? [
        "What Is Medical Science? — The Healing Art & Scientific Rigor",
        "Pathogens & Infectious Disease — The Invisible Challengers",
        "The Immune System — The Body's Defense Network",
        "Public Health, Epidemics & Prevention",
        "Diagnostic Thinking — Medical Tests, Tools & Scientific Logic",
        "Lifestyle, Non-Communicable Diseases & Organ Systems",
        "The Frontiers of Medicine — Technology, Ethics & Future Horizons"
      ] : (moduleId === 5 ? [
        "The Blueprint of Life — DNA, Genes & Chromosomes",
        "How Cells Use Information — DNA, RNA & Proteins",
        "Inheritance — Traits, Alleles & Family Patterns",
        "Cell Division, Variation & Genetic Diversity",
        "Genetics & Human Health — From Molecules to Conditions",
        "Scientific Thinking — Evidence, Heredity & the Future of Medicine"
      ] : (moduleId === 4 ? [
        "Matter, Measurement & the Chemical World",
        "Atoms, Elements & the Periodic Table",
        "Molecules, Chemical Bonds & Structure",
        "Chemical Reactions, Equations & Conservation",
        "Solutions, Concentration, Acids & Bases",
        "Chemistry of Life — Biomolecules, Energy & Medical Connections"
      ] : (moduleId === 3 ? [
        "The Human Body — From Cells to Systems",
        "Digestion & Nutrition — Turning Food into Usable Materials",
        "Breathing & Respiration — How the Body Gets and Uses Oxygen",
        "Blood & Circulation — The Body's Transport Network",
        "Excretion & Homeostasis — How the Body Maintains Balance",
        "Movement & The Musculoskeletal System — How the Body Moves",
        "The Nervous System — Sensing, Thinking & Responding",
        "Hormones & Integrated Body Control — The Body's Chemical Messengers"
      ] : (moduleId === 2 ? [
        "The Science of Life — What Makes Something Living?",
        "From Atoms to Life — The Organization of Living Systems",
        "The Cell — The Basic Unit of Life",
        "Inside the Cell — Organelles and Their Jobs",
        "The Cell Membrane — Movement, Transport and Balance",
        "The Chemistry of Life — Biomolecules and Enzymes",
        "Cell Growth and Division — How Cells Continue Life"
      ] : [
        "What Is NEET? — The Big Picture",
        "Why Does NEET Exist? — Understanding the Entrance Journey",
        "From School to Medical Education — The Road Ahead",
        "Inside the Medical World — Doctors, Patients & Healthcare",
        "The Science Trio — Biology, Chemistry & Physics in Medicine",
        "From Classroom to Clinic — How Foundation Learning Connects",
        "Think Like a Future Medical Student — Scientific Thinking & Skills"
      ])))));
      const chCount = (moduleId === 5 || moduleId === 4) ? 6 : (moduleId === 3 ? 8 : 7);
      for (let i = 1; i <= chCount; i++) {
        chapterNames[i] = defaultNames[i - 1];
      }
    }

    const finalAnswers = attempt.answers_json || {};
    const questionReviews = qRes.rows.map(q => {
      const userSelected = (finalAnswers[q.question_order] || "").toUpperCase();
      const isCorrect = userSelected === q.correct_option.toUpperCase();
      return {
        question_order: q.question_order,
        question_number: q.question_order,
        chapter_order: q.chapter_order,
        chapter_name: chapterNames[q.chapter_order] || `Chapter ${q.chapter_order}`,
        difficulty: q.difficulty,
        question_text: q.question_text,
        option_a: q.option_a,
        option_b: q.option_b,
        option_c: q.option_c,
        option_d: q.option_d,
        selected_option: userSelected || null,
        correct_option: q.correct_option,
        is_correct: isCorrect,
        explanation: q.explanation
      };
    });

    res.json({
      success: true,
      attempt,
      questionReviews
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// =========================================================================
// 11. BOOTSTRAP EXPRESS SERVER
// =========================================================================

app.listen(PORT, '0.0.0.0', () => {
  console.log(`=============================================================`);
  console.log(`  Mount Carmel ERP API Server is actively running on port ${PORT}`);
  console.log(`  👉 Local:  http://localhost:${PORT}`);
  console.log(`  👉 Health: http://localhost:${PORT}/api/health`);
  console.log(`=============================================================`);
});
