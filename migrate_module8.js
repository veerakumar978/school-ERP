// migrate_module8.js
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/school_erp'
});

const MODULE_8_CHAPTERS = [
  {
    sequence_order: 1,
    code: 'iit_m8_c1',
    title: 'Mathematical Engineer',
    subtitle: 'Using mathematics as an engineering problem-solving tool: dimensions, patterns, algebra machines, ratios, graphs, and playground design constraints.'
  },
  {
    sequence_order: 2,
    code: 'iit_m8_c2',
    title: 'Physics Engineer',
    subtitle: 'Motion tracking, force vectors, energy transformations, power, light/shadow optics, electric circuits, and emergency bicycle light mission.'
  },
  {
    sequence_order: 3,
    code: 'iit_m8_c3',
    title: 'Chemistry Detective',
    subtitle: 'Matter states, particle thermal dynamics, subatomic atom builder, element detective, physical vs chemical reactions, and pH neutralization.'
  },
  {
    sequence_order: 4,
    code: 'iit_m8_c4',
    title: 'Data Detective',
    subtitle: 'Table and graph analytics, missing data deduction, logic grid elimination, outlier detection, and separating observation from explanation.'
  },
  {
    sequence_order: 5,
    code: 'iit_m8_c5',
    title: 'Engineering Design',
    subtitle: 'The 7-step engineering cycle, requirements vs 100-point budget constraints, prototype builder, sensor-process-action loops, and the Smart School lab.'
  },
  {
    sequence_order: 6,
    code: 'iit_m8_c6',
    title: 'Mixed IIT Challenge',
    subtitle: 'Cross-disciplinary synthesis missions, the 12-step Young Engineer Project capstone, thinking skills reflection, and final course completion.'
  }
];

async function migrateModule8() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    console.log("Migrating Module 8: IIT Challenge Zone into PostgreSQL...");

    // 1. Ensure Module 8 exists in iit_modules
    const modRes = await client.query(
      "SELECT id FROM iit_modules WHERE id = 8 OR sequence_order = 8 OR code = 'iit_m8'"
    );

    let moduleId = 8;
    if (modRes.rows.length === 0) {
      const insMod = await client.query(`
        INSERT INTO iit_modules (id, sequence_order, code, title, description, status)
        VALUES (8, 8, 'iit_m8', 'IIT Challenge Zone', 'Your final foundation challenge — think like a mathematician, scientist, detective and engineer.', 'active')
        RETURNING id
      `);
      moduleId = insMod.rows[0].id;
      console.log(`Created Module 8 with ID: ${moduleId}`);
    } else {
      moduleId = modRes.rows[0].id;
      await client.query(`
        UPDATE iit_modules SET
          title = 'IIT Challenge Zone',
          description = 'Your final foundation challenge — think like a mathematician, scientist, detective and engineer.',
          status = 'active',
          sequence_order = 8
        WHERE id = $1
      `, [moduleId]);
      console.log(`Found and updated Module 8 with ID: ${moduleId}`);
    }

    // 2. Insert or update the 6 chapters
    for (const ch of MODULE_8_CHAPTERS) {
      await client.query(`
        INSERT INTO iit_chapters (module_id, sequence_order, code, title, subtitle, status)
        VALUES ($1, $2, $3, $4, $5, 'active')
        ON CONFLICT (code) DO UPDATE SET
          module_id = $1,
          sequence_order = $2,
          title = $4,
          subtitle = $5,
          status = 'active'
      `, [moduleId, ch.sequence_order, ch.code, ch.title, ch.subtitle]);
      console.log(`  ✓ Seeded Chapter 0${ch.sequence_order}: ${ch.title} (${ch.code})`);
    }

    // 3. Create table for persisting the Young Engineer Project submissions
    await client.query(`
      CREATE TABLE IF NOT EXISTS iit_capstone_projects (
        id SERIAL PRIMARY KEY,
        student_id INT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
        problem_category VARCHAR(100) NOT NULL,
        project_title VARCHAR(255) NOT NULL,
        project_data JSONB NOT NULL,
        submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(student_id)
      );
    `);
    console.log("  ✓ Created/verified iit_capstone_projects table");

    await client.query('COMMIT');

    // 4. Verify count
    const countRes = await client.query(
      "SELECT COUNT(*)::int as count FROM iit_chapters WHERE module_id = $1",
      [moduleId]
    );
    console.log(`\n✅ Module 8 successfully migrated with ${countRes.rows[0].count} chapters!`);
  } catch (err) {
    await client.query('ROLLBACK');
    console.error("Migration error:", err);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

migrateModule8();
