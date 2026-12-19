// migrate_module4.js
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: 'postgres://postgres:1234@localhost:5432/school_erp'
});

const MODULE_4_CHAPTERS = [
  {
    sequence_order: 1,
    code: 'iit_m4_c1',
    title: 'What Is Matter?',
    subtitle: 'Mass, space, particle arrangements in solids, liquids, and gases, heating and cooling, phase change cycles, physical changes, and separating mixtures.'
  },
  {
    sequence_order: 2,
    code: 'iit_m4_c2',
    title: 'Atoms and Elements',
    subtitle: 'Subatomic particles (protons, neutrons, electrons), atomic models, element symbols, atomic number (Z), mass number (A), molecules vs compounds.'
  },
  {
    sequence_order: 3,
    code: 'iit_m4_c3',
    title: 'Periodic Table Thinking',
    subtitle: 'Systematic organization by atomic number, periods vs groups, metals, non-metals, metalloids, alkali metals, halogens, noble gases, and reading element cards.'
  },
  {
    sequence_order: 4,
    code: 'iit_m4_c4',
    title: 'Chemical Reactions',
    subtitle: 'Physical vs chemical change, reactants and products, signs of a reaction, rusting, combustion, conservation of atoms, chemical equations, and energy changes.'
  },
  {
    sequence_order: 5,
    code: 'iit_m4_c5',
    title: 'Acids, Bases and Everyday Chemistry',
    subtitle: 'Everyday acidic and basic substances, laboratory safety, litmus paper indicators, 0-14 pH scale, neutralization reactions, antacids, soil chemistry, and acid rain.'
  }
];

async function migrateModule4() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    console.log("Migrating Module 4: Chemistry Thinking into PostgreSQL...");

    // 1. Ensure Module 4 exists in iit_modules
    const modRes = await client.query(
      "SELECT id FROM iit_modules WHERE id = 4 OR code = 'iit_m4'"
    );

    let moduleId = 4;
    if (modRes.rows.length === 0) {
      const insMod = await client.query(`
        INSERT INTO iit_modules (id, sequence_order, code, title, description, status)
        VALUES (4, 4, 'iit_m4', 'Chemistry Thinking', 'Discover what everything is made of, how substances behave, and why chemical changes happen.', 'active')
        RETURNING id
      `);
      moduleId = insMod.rows[0].id;
      console.log(`Created Module 4 with ID: ${moduleId}`);
    } else {
      moduleId = modRes.rows[0].id;
      await client.query(`
        UPDATE iit_modules SET
          title = 'Chemistry Thinking',
          description = 'Discover what everything is made of, how substances behave, and why chemical changes happen.',
          status = 'active'
        WHERE id = $1
      `, [moduleId]);
      console.log(`Found Module 4 with ID: ${moduleId}`);
    }

    // 2. Insert or update the 5 chapters
    for (const ch of MODULE_4_CHAPTERS) {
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
    console.log(`\n✅ Module 4 successfully migrated with ${countRes.rows[0].count} chapters!`);
  } catch (err) {
    await client.query('ROLLBACK');
    console.error("Migration error:", err);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

migrateModule4();
