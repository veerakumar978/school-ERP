// migrate_calendar_engine.js
const { Pool } = require('pg');

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  user: 'postgres',
  password: 'postgres',
  database: 'school_erp'
});

async function runMigration() {
  console.log("Starting Academic Calendar Engine database migrations...");
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // 1. Create boards table
    await client.query(`
      CREATE TABLE IF NOT EXISTS boards (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        board_name VARCHAR(100) UNIQUE NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log("✓ Table 'boards' created.");

    // 2. Create school_branches table
    await client.query(`
      CREATE TABLE IF NOT EXISTS school_branches (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        branch_name VARCHAR(200) UNIQUE NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log("✓ Table 'school_branches' created.");

    // 3. Create calendar_event_styles table
    await client.query(`
      CREATE TABLE IF NOT EXISTS calendar_event_styles (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        event_type VARCHAR(50) UNIQUE NOT NULL,
        background_color VARCHAR(50) NOT NULL,
        text_color VARCHAR(50) NOT NULL,
        priority INTEGER NOT NULL DEFAULT 5,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log("✓ Table 'calendar_event_styles' created.");

    // 4. Create academic_calendar_events table
    await client.query(`
      CREATE TABLE IF NOT EXISTS academic_calendar_events (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        academic_year_id UUID REFERENCES academic_years(id) ON DELETE CASCADE,
        event_date DATE NOT NULL,
        event_end_date DATE,
        title VARCHAR(200) NOT NULL,
        description TEXT,
        event_type VARCHAR(50) REFERENCES calendar_event_styles(event_type) ON DELETE RESTRICT,
        repeat_type VARCHAR(50) DEFAULT 'NONE',
        visibility VARCHAR(50) DEFAULT 'PUBLIC',
        branch_id UUID REFERENCES school_branches(id) ON DELETE SET NULL,
        board_id UUID REFERENCES boards(id) ON DELETE SET NULL,
        status VARCHAR(50) DEFAULT 'DRAFT',
        is_public_holiday BOOLEAN DEFAULT false,
        is_vacation BOOLEAN DEFAULT false,
        is_deleted BOOLEAN DEFAULT false,
        deleted_at TIMESTAMP WITH TIME ZONE,
        deleted_by VARCHAR(100),
        created_by VARCHAR(100),
        updated_by VARCHAR(100),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log("✓ Table 'academic_calendar_events' created.");

    // 5. Create calendar_event_classes table
    await client.query(`
      CREATE TABLE IF NOT EXISTS calendar_event_classes (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        event_id UUID REFERENCES academic_calendar_events(id) ON DELETE CASCADE,
        class_id INTEGER NOT NULL
      )
    `);
    console.log("✓ Table 'calendar_event_classes' created.");

    // 6. Create calendar_event_sections table
    await client.query(`
      CREATE TABLE IF NOT EXISTS calendar_event_sections (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        event_id UUID REFERENCES academic_calendar_events(id) ON DELETE CASCADE,
        section_name VARCHAR(10) NOT NULL
      )
    `);
    console.log("✓ Table 'calendar_event_sections' created.");

    // 7. Create calendar_event_history table
    await client.query(`
      CREATE TABLE IF NOT EXISTS calendar_event_history (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        event_id UUID REFERENCES academic_calendar_events(id) ON DELETE CASCADE,
        previous_value JSONB,
        updated_value JSONB,
        edited_by VARCHAR(100) NOT NULL,
        reason TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log("✓ Table 'calendar_event_history' created.");

    // 8. Create calendar_notifications table
    await client.query(`
      CREATE TABLE IF NOT EXISTS calendar_notifications (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        event_id UUID REFERENCES academic_calendar_events(id) ON DELETE CASCADE,
        notification_status VARCHAR(50) DEFAULT 'PENDING',
        notification_sent_at TIMESTAMP WITH TIME ZONE,
        notification_channel VARCHAR(50) DEFAULT 'PUSH',
        recipient_role VARCHAR(50),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log("✓ Table 'calendar_notifications' created.");

    // 9. Create attendance_logs table
    await client.query(`
      CREATE TABLE IF NOT EXISTS attendance_logs (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        attendance_id INTEGER REFERENCES attendance(id) ON DELETE SET NULL,
        student_id INTEGER REFERENCES students(id) ON DELETE SET NULL,
        date DATE NOT NULL,
        old_status VARCHAR(50),
        new_status VARCHAR(50),
        edited_by VARCHAR(100) NOT NULL,
        reason TEXT,
        ip_address VARCHAR(45),
        device_info TEXT,
        browser VARCHAR(100),
        operating_system VARCHAR(100),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log("✓ Table 'attendance_logs' created.");

    // 10. Create indexes on event tables
    await client.query("CREATE INDEX IF NOT EXISTS idx_cal_events_year_date ON academic_calendar_events(academic_year_id, event_date)");
    await client.query("CREATE INDEX IF NOT EXISTS idx_cal_events_type ON academic_calendar_events(event_type)");
    await client.query("CREATE INDEX IF NOT EXISTS idx_cal_events_status ON academic_calendar_events(status)");
    await client.query("CREATE INDEX IF NOT EXISTS idx_cal_events_deleted ON academic_calendar_events(is_deleted)");
    await client.query("CREATE INDEX IF NOT EXISTS idx_attn_logs_student_date ON attendance_logs(student_id, date)");
    console.log("✓ Production indexes created.");

    // 11. Seed default boards
    await client.query(`
      INSERT INTO boards (id, board_name) VALUES
      ('11111111-1111-1111-1111-111111111111', 'SSC'),
      ('22222222-2222-2222-2222-222222222222', 'CBSE'),
      ('33333333-3333-3333-3333-333333333333', 'ICSE'),
      ('44444444-4444-4444-4444-444444444444', 'IB'),
      ('55555555-5555-5555-5555-555555555555', 'Cambridge')
      ON CONFLICT (board_name) DO NOTHING
    `);
    console.log("✓ Seeded boards.");

    // 12. Seed default branches
    await client.query(`
      INSERT INTO school_branches (id, branch_name) VALUES
      ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Main Campus')
      ON CONFLICT (branch_name) DO NOTHING
    `);
    console.log("✓ Seeded branches.");

    // 13. Seed default styles & priorities
    await client.query(`
      INSERT INTO calendar_event_styles (event_type, background_color, text_color, priority) VALUES
      ('EXAM', '#DBEAFE', '#1E40AF', 1),
      ('HOLIDAY', '#CBD5E1', '#1E293B', 2),
      ('VACATION', '#CBD5E1', '#1E293B', 3),
      ('PTM', '#FFFFFF', '#475569', 5),
      ('MEGA_PTM', '#FFFFFF', '#475569', 5),
      ('SMC', '#FFFFFF', '#475569', 5),
      ('CLUSTER', '#FFFFFF', '#475569', 5),
      ('NO_BAG_DAY', '#FFFFFF', '#475569', 5),
      ('ANNUAL_DAY', '#FFFFFF', '#475569', 5),
      ('AWARENESS_DAY', '#FFFFFF', '#475569', 5),
      ('SPORTS_DAY', '#FFFFFF', '#475569', 5),
      ('OTHER', '#FFFFFF', '#475569', 5)
      ON CONFLICT (event_type) DO NOTHING
    `);
    console.log("✓ Seeded default calendar styles.");

    await client.query("COMMIT");
    console.log("Academic Calendar Engine migrations completed successfully!");
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Migration failed:", err);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

runMigration();
