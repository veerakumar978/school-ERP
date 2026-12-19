// migrate_neet_module2_chapters.js
const { Pool } = require('pg');
const pool = new Pool({ connectionString: 'postgres://postgres:postgres@localhost:5432/school_erp' });

async function migrate() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    console.log("Checking for neet_m2 in le_programs...");
    let progRes = await client.query("SELECT id FROM le_programs WHERE code = 'neet_m2'");
    let programId;
    if (progRes.rows.length === 0) {
      const insProg = await client.query(`
        INSERT INTO le_programs (code, title, description, status)
        VALUES ('neet_m2', 'NEET Foundation — Module 2: Biology Foundations', 'Living systems, structural hierarchies, cellular architecture, organelle machinery, membrane transport, biomolecules, and cell division.', 'active')
        RETURNING id
      `);
      programId = insProg.rows[0].id;
    } else {
      programId = progRes.rows[0].id;
      await client.query(`
        UPDATE le_programs
        SET title = 'NEET Foundation — Module 2: Biology Foundations',
            description = 'Living systems, structural hierarchies, cellular architecture, organelle machinery, membrane transport, biomolecules, and cell division.'
        WHERE id = $1
      `, [programId]);
    }
    console.log(`Program neet_m2 ID: ${programId}`);

    // Exact 7 Chapters from specification
    const chapters = [
      {
        seq: 1,
        title: "THE SCIENCE OF LIFE — WHAT MAKES SOMETHING LIVING?",
        time: "40 mins",
        cheat: "Living vs non-living criteria, metabolic and cellular organization, homeostatic response, and seed germination dynamics."
      },
      {
        seq: 2,
        title: "FROM ATOMS TO LIFE — THE ORGANIZATION OF LIVING SYSTEMS",
        time: "45 mins",
        cheat: "The emergent biological hierarchy: atoms, biomolecules, organelles, cells, tissues, organs, organ systems, and whole organisms."
      },
      {
        seq: 3,
        title: "THE CELL — THE BASIC UNIT OF LIFE",
        time: "50 mins",
        cheat: "Cell theory fundamentals, unicellular vs multicellular living strategies, prokaryotic vs eukaryotic architecture, and plant vs animal cell comparisons."
      },
      {
        seq: 4,
        title: "INSIDE THE CELL — ORGANELLES AND THEIR JOBS",
        time: "50 mins",
        cheat: "Coordinated cellular machinery: nucleus, ribosomes, endomembrane system (ER and Golgi), mitochondria, lysosomes, and cytoskeleton."
      },
      {
        seq: 5,
        title: "THE CELL MEMBRANE — MOVEMENT, TRANSPORT AND BALANCE",
        time: "45 mins",
        cheat: "Fluid mosaic lipid bilayer, selective permeability, simple diffusion, osmosis, concentration gradients, and ATP-powered active pumps."
      },
      {
        seq: 6,
        title: "THE CHEMISTRY OF LIFE — BIOMOLECULES AND ENZYMES",
        time: "50 mins",
        cheat: "The four organic macromolecules (carbohydrates, proteins, lipids, nucleic acids) and biological catalysis by enzyme active sites."
      },
      {
        seq: 7,
        title: "CELL GROWTH AND DIVISION — HOW CELLS CONTINUE LIFE",
        time: "45 mins",
        cheat: "Surface-area-to-volume constraints, cell cycle phases, chromosome duplication, mitosis vs meiosis distinctions, and tissue maintenance."
      }
    ];

    // Remove any existing chapters for neet_m2 to re-seed cleanly
    console.log("Synchronizing le_chapters for neet_m2...");
    await client.query("DELETE FROM le_student_progress WHERE chapter_id IN (SELECT id FROM le_chapters WHERE program_id = $1)", [programId]);
    await client.query("DELETE FROM le_chapters WHERE program_id = $1", [programId]);

    for (const ch of chapters) {
      const objJson = JSON.stringify([
        `Understand core mechanisms of ${ch.title}`,
        `Connect cellular and molecular principles to living organisms`,
        `Apply biological reasoning to experimental and observational evidence`
      ]);
      const takeJson = JSON.stringify([
        `Master foundational biological concepts without rote memorization`,
        `Build systematic scientific observation and analysis habits`
      ]);
      const exJson = JSON.stringify([
        `First-principles biological analysis`,
        `Laboratory observation and simulation model`
      ]);

      await client.query(`
        INSERT INTO le_chapters (program_id, sequence_order, title, est_reading_time, objectives, takeaways, examples, cheat_sheet, status)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'active')
      `, [programId, ch.seq, ch.title, ch.time, objJson, takeJson, exJson, ch.cheat]);
    }

    const verify = await client.query("SELECT sequence_order, title FROM le_chapters WHERE program_id = $1 ORDER BY sequence_order", [programId]);
    console.log(`Successfully migrated ${verify.rows.length} chapters for neet_m2:`);
    verify.rows.forEach(r => console.log(`  [Chapter ${r.sequence_order}] ${r.title}`));

    await client.query('COMMIT');
    console.log("Migration finished successfully!");
  } catch (err) {
    await client.query('ROLLBACK');
    console.error("Migration error:", err);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

migrate();
