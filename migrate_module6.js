// migrate_module6.js
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/school_erp'
});

const MODULE_6_CHAPTERS = [
  {
    sequence_order: 1,
    code: 'iit_m6_c1',
    title: 'How Engineers Solve Problems',
    subtitle: 'What engineering means, the engineering design cycle, requirements vs constraints, prototypes, testing, failure as information, and the paper bridge challenge.'
  },
  {
    sequence_order: 2,
    code: 'iit_m6_c2',
    title: 'Computers and Engineering',
    subtitle: 'Hardware & software synergy, input-processing-output flow, environmental sensors, physical actuators, computer-aided design (CAD), simulation models, and the smart room lab.'
  },
  {
    sequence_order: 3,
    code: 'iit_m6_c3',
    title: 'Robotics and Automation',
    subtitle: 'Anatomy of a robot, sensor-controller-actuator decision loops, robotics vs automation, robot categories, the interactive robot control playground, and smart garden automation.'
  },
  {
    sequence_order: 4,
    code: 'iit_m6_c4',
    title: 'AI, Data and Future Engineering',
    subtitle: 'Data collection & visualization, artificial intelligence foundations, machine learning pattern classification, data quality, future engineering frontiers, responsible technology, and smart school architecture.'
  }
];

async function migrateModule6() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    console.log("Migrating Module 6: Engineering & Technology into PostgreSQL...");

    // 1. Ensure Module 6 exists in iit_modules
    const modRes = await client.query(
      "SELECT id FROM iit_modules WHERE id = 6 OR code = 'iit_m6'"
    );

    let moduleId = 6;
    if (modRes.rows.length === 0) {
      const insMod = await client.query(`
        INSERT INTO iit_modules (id, sequence_order, code, title, description, status)
        VALUES (6, 6, 'iit_m6', 'Engineering & Technology', 'Discover how engineers turn ideas into real solutions using design, computers, machines, robots, data and intelligent technology.', 'active')
        RETURNING id
      `);
      moduleId = insMod.rows[0].id;
      console.log(`Created Module 6 with ID: ${moduleId}`);
    } else {
      moduleId = modRes.rows[0].id;
      await client.query(`
        UPDATE iit_modules SET
          title = 'Engineering & Technology',
          description = 'Discover how engineers turn ideas into real solutions using design, computers, machines, robots, data and intelligent technology.',
          status = 'active',
          sequence_order = 6
        WHERE id = $1
      `, [moduleId]);
      console.log(`Found and updated Module 6 with ID: ${moduleId}`);
    }

    // 2. Insert or update the 4 chapters
    for (const ch of MODULE_6_CHAPTERS) {
      await client.query(`
        INSERT INTO iit_chapters (module_id, sequence_order, code, title, subtitle, status)
        VALUES ($1, $2, $3, $4, $5, 'active')
        ON CONFLICT (code) DO UPDATE SET
          sequence_order = $2,
          title = $4,
          subtitle = $5,
          status = 'active'
      `, [moduleId, ch.sequence_order, ch.code, ch.title, ch.subtitle]);
      console.log(`  ✓ Seeded Chapter 0${ch.sequence_order}: ${ch.title} (${ch.code})`);
    }

    await client.query('COMMIT');

    // 3. Verify count
    const countRes = await client.query(
      "SELECT COUNT(*)::int as count FROM iit_chapters WHERE module_id = $1",
      [moduleId]
    );
    console.log(`\n✅ Module 6 successfully migrated with ${countRes.rows[0].count} chapters!`);
  } catch (err) {
    await client.query('ROLLBACK');
    console.error("Migration error:", err);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

migrateModule6();
