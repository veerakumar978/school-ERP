// migrate_iit_foundation.js
const { Pool } = require('pg');

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  user: 'postgres',
  password: 'postgres',
  database: 'school_erp'
});

async function migrate() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    console.log('Starting IIT Foundation migration...');

    // 1. Create tables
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
    `);

    await client.query(`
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
    `);

    await client.query(`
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
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS iit_student_module_progress (
        id SERIAL PRIMARY KEY,
        student_id INT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
        module_id INT NOT NULL REFERENCES iit_modules(id) ON DELETE CASCADE,
        completed BOOLEAN DEFAULT FALSE,
        completed_at TIMESTAMP,
        UNIQUE(student_id, module_id)
      );
    `);

    console.log('Tables created successfully.');

    // 2. Seed 8 Modules
    const modules = [
      { order: 1, code: 'iit_m1', title: 'Understanding the IIT Journey', description: 'What engineering is, what IITs are, what JEE means, and how engineers solve real-world problems.' },
      { order: 2, code: 'iit_m2', title: 'Mathematical Thinking', description: 'Numbers, algebraic intuition, patterns, proofs, and spatial geometry fundamentals.' },
      { order: 3, code: 'iit_m3', title: 'Physics Thinking', description: 'Observation, forces, motion, energy, measurement, and the laws governing the universe.' },
      { order: 4, code: 'iit_m4', title: 'Chemistry Thinking', description: 'Matter, atomic structure, periodic trends, chemical bonding, and molecular reactions.' },
      { order: 5, code: 'iit_m5', title: 'Logical & Problem-Solving Skills', description: 'Analytical reasoning, algorithmic thinking, deconstruction, and structured deduction.' },
      { order: 6, code: 'iit_m6', title: 'Engineering & Technology', description: 'Modern engineering branches, computing systems, robotics, sustainable energy, and emerging tech.' },
      { order: 7, code: 'iit_m7', title: 'Future JEE & IIT Preparation Skills', description: 'Study discipline, conceptual depth, error analysis, and mental stamina for higher competitive examinations.' },
      { order: 8, code: 'iit_m8', title: 'IIT Challenge Zone', description: 'Comprehensive conceptual challenge problems synthesizing multi-disciplinary engineering concepts.' }
    ];

    for (const m of modules) {
      await client.query(`
        INSERT INTO iit_modules (sequence_order, code, title, description, status)
        VALUES ($1, $2, $3, $4, 'active')
        ON CONFLICT (sequence_order) DO UPDATE SET
          code = EXCLUDED.code,
          title = EXCLUDED.title,
          description = EXCLUDED.description;
      `, [m.order, m.code, m.title, m.description]);
    }
    console.log('8 modules seeded.');

    // 3. Seed Module 1's 5 Chapters
    const m1Res = await client.query("SELECT id FROM iit_modules WHERE sequence_order = 1");
    const m1Id = m1Res.rows[0].id;

    const chapters = [
      { order: 1, code: 'iit_m1_c1', title: 'What is Engineering?', subtitle: 'Solving real-world problems using science and mathematics' },
      { order: 2, code: 'iit_m1_c2', title: 'What are IITs?', subtitle: "India's premier institutions of higher technology & innovation" },
      { order: 3, code: 'iit_m1_c3', title: 'What is JEE?', subtitle: 'Understanding the Joint Entrance Examination: JEE Main & Advanced' },
      { order: 4, code: 'iit_m1_c4', title: 'From School to IIT', subtitle: 'The visual roadmap from school foundation to college admission' },
      { order: 5, code: 'iit_m1_c5', title: 'What Do IIT Engineers Actually Do?', subtitle: 'Real-world engineering scenarios and the problem-solving cycle' }
    ];

    for (const ch of chapters) {
      await client.query(`
        INSERT INTO iit_chapters (module_id, sequence_order, code, title, subtitle, status)
        VALUES ($1, $2, $3, $4, $5, 'active')
        ON CONFLICT (module_id, sequence_order) DO UPDATE SET
          code = EXCLUDED.code,
          title = EXCLUDED.title,
          subtitle = EXCLUDED.subtitle;
      `, [m1Id, ch.order, ch.code, ch.title, ch.subtitle]);
    }
    console.log('Module 1 chapters seeded.');

    await client.query('COMMIT');
    console.log('Migration completed successfully!');
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Migration failed:', err);
  } finally {
    client.release();
    pool.end();
  }
}

migrate();
