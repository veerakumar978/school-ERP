// migrate_module5.js
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: 'postgres://postgres:postgres@localhost:5432/school_erp'
});

const MODULE_5_CHAPTERS = [
  {
    sequence_order: 1,
    code: 'iit_m5_c1',
    title: 'Logical Reasoning',
    subtitle: 'Observation vs deduction, pattern recognition, odd-one-out, classification, analogies, spatial compass grids, and clue-based logic labs.'
  },
  {
    sequence_order: 2,
    code: 'iit_m5_c2',
    title: 'Data Interpretation',
    subtitle: 'Reading tables, interactive bar charts, pictographs, line graphs, comparative metrics, and Data Detective investigations.'
  },
  {
    sequence_order: 3,
    code: 'iit_m5_c3',
    title: 'Problem Decomposition',
    subtitle: 'Breaking big challenges into sub-problems, identifying main goals, inputs/outputs, separating useful info from noise, and problem-solving maps.'
  },
  {
    sequence_order: 4,
    code: 'iit_m5_c4',
    title: 'Algorithmic Thinking',
    subtitle: 'Sequential logic, order dependence, conditionals (IF/ELSE), decision trees, loop counters, robot navigation playground, and debugging.'
  },
  {
    sequence_order: 5,
    code: 'iit_m5_c5',
    title: 'Critical Thinking',
    subtitle: 'Fact vs opinion, evidence vs assumption, correlation vs causation, cognitive bias detection, and rational decision matrices.'
  }
];

async function migrateModule5() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    console.log("Migrating Module 5: Logical & Problem-Solving Skills into PostgreSQL...");

    // 1. Ensure Module 5 exists in iit_modules
    const modRes = await client.query(
      "SELECT id FROM iit_modules WHERE id = 5 OR code = 'iit_m5'"
    );

    let moduleId = 5;
    if (modRes.rows.length === 0) {
      const insMod = await client.query(`
        INSERT INTO iit_modules (id, sequence_order, code, title, description, status)
        VALUES (5, 5, 'iit_m5', 'Logical & Problem-Solving Skills', 'Learn how to observe, reason, break down problems, understand information, and make better decisions.', 'active')
        RETURNING id
      `);
      moduleId = insMod.rows[0].id;
      console.log(`Created Module 5 with ID: ${moduleId}`);
    } else {
      moduleId = modRes.rows[0].id;
      await client.query(`
        UPDATE iit_modules SET
          title = 'Logical & Problem-Solving Skills',
          description = 'Learn how to observe, reason, break down problems, understand information, and make better decisions.',
          status = 'active'
        WHERE id = $1
      `, [moduleId]);
      console.log(`Found and updated Module 5 with ID: ${moduleId}`);
    }

    // 2. Insert or update the 5 chapters
    for (const ch of MODULE_5_CHAPTERS) {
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
    console.log(`\n✅ Module 5 successfully migrated with ${countRes.rows[0].count} chapters!`);
  } catch (err) {
    await client.query('ROLLBACK');
    console.error("Migration error:", err);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

migrateModule5();
