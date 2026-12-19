// migrate_module7.js
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/school_erp'
});

const MODULE_7_CHAPTERS = [
  {
    sequence_order: 1,
    code: 'iit_m7_c1',
    title: 'How Competitive Questions Differ',
    subtitle: 'Understanding the difference between direct recall and thinking-oriented questions, breaking down given vs asked, filtering extra information, multi-step problem solving, and the Question Detective lab.'
  },
  {
    sequence_order: 2,
    code: 'iit_m7_c2',
    title: 'Speed + Accuracy',
    subtitle: 'Physical speed vs working speed, calculating accuracy, why rushing creates errors, smart speed, question difficulty triage, whole-test time allocation, skip-and-return strategy, and the Smart Solver lab.'
  },
  {
    sequence_order: 3,
    code: 'iit_m7_c3',
    title: 'Mistake Analysis',
    subtitle: 'Why getting questions wrong is valuable learning data, the 6 core mistake categories, maintaining an effective mistake log, the reattempt cycle, identifying error patterns, and the Mistake Analysis lab.'
  },
  {
    sequence_order: 4,
    code: 'iit_m7_c4',
    title: 'Study Strategy',
    subtitle: 'Defining realistic goals, planning backward from deadlines, prioritization boards, active vs passive learning, sustainable revision, practice quality over random volume, rest and sleep, and the interactive Study Planner lab.'
  }
];

async function migrateModule7() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    console.log("Migrating Module 7: Future JEE & IIT Preparation Skills into PostgreSQL...");

    // 1. Ensure Module 7 exists in iit_modules
    const modRes = await client.query(
      "SELECT id FROM iit_modules WHERE id = 7 OR code = 'iit_m7'"
    );

    let moduleId = 7;
    if (modRes.rows.length === 0) {
      const insMod = await client.query(`
        INSERT INTO iit_modules (id, sequence_order, code, title, description, status)
        VALUES (7, 7, 'iit_m7', 'Future JEE & IIT Preparation Skills', 'Learn how to approach challenging questions, manage time, understand mistakes and build better study habits for your future.', 'active')
        RETURNING id
      `);
      moduleId = insMod.rows[0].id;
      console.log(`Created Module 7 with ID: ${moduleId}`);
    } else {
      moduleId = modRes.rows[0].id;
      await client.query(`
        UPDATE iit_modules SET
          title = 'Future JEE & IIT Preparation Skills',
          description = 'Learn how to approach challenging questions, manage time, understand mistakes and build better study habits for your future.',
          status = 'active',
          sequence_order = 7
        WHERE id = $1
      `, [moduleId]);
      console.log(`Found and updated Module 7 with ID: ${moduleId}`);
    }

    // 2. Insert or update the 4 chapters
    for (const ch of MODULE_7_CHAPTERS) {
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
    console.log(`\n✅ Module 7 successfully migrated with ${countRes.rows[0].count} chapters!`);
  } catch (err) {
    await client.query('ROLLBACK');
    console.error("Migration error:", err);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

migrateModule7();
