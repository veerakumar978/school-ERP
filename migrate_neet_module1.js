// migrate_neet_module1.js
// Migration script for NEET Foundation Module 1: Understanding the NEET Journey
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
    console.log('--- Starting NEET Foundation Module 1 Migration ---');

    // 1. Ensure le_programs has NEET Module 1
    const progRes = await client.query(`
      INSERT INTO le_programs (code, title, description, status)
      VALUES (
        'neet_m1', 
        'NEET Foundation — Module 1: Understanding the NEET Journey', 
        'Premium digital medical orientation, scientific thinking foundations, healthcare pathways, and the Science Trio.',
        'active'
      )
      ON CONFLICT (code) DO UPDATE SET
        title = EXCLUDED.title,
        description = EXCLUDED.description,
        status = 'active'
      RETURNING id;
    `);
    
    let programId;
    if (progRes.rows.length > 0) {
      programId = progRes.rows[0].id;
    } else {
      const p = await client.query("SELECT id FROM le_programs WHERE code = 'neet_m1'");
      programId = p.rows[0].id;
    }
    console.log(`✓ Program seeded: ID ${programId} (code: neet_m1)`);

    // 2. Define the 7 chapters of Module 1
    const chapters = [
      {
        seq: 1,
        title: "What Is NEET? — The Big Picture",
        time: "35 mins",
        objectives: ["Understand full name and legal purpose of NEET-UG", "Differentiate entrance exams from medical colleges", "Recognize common misconceptions"],
        takeaways: ["NEET is an entrance filter, not medical training", "Passing NEET leads to undergraduate medical education"],
        examples: ["School vs Entrance analogy", "Student perceptions scenario"],
        cheat_sheet: "NEET is the unified national entrance test for undergraduate medical education. It is an entrance filter, not medical college itself."
      },
      {
        seq: 2,
        title: "Why Does NEET Exist? — Understanding the Entrance Journey",
        time: "40 mins",
        objectives: ["Understand why standardized testing provides common benchmarks", "Differentiate eligibility from selection", "Recognize what exams measure vs what they cannot"],
        takeaways: ["Standardization creates consistency across state boards", "Scientific reasoning outweighs mere memorization"],
        examples: ["Eligibility criteria analogy", "Memory vs application question comparison"],
        cheat_sheet: "Standardized entrance assessments provide a common benchmark across diverse state boards. Eligibility vs selection, and reasoning over rote memory."
      },
      {
        seq: 3,
        title: "From School to Medical Education — The Road Ahead",
        time: "45 mins",
        objectives: ["Explore competency-based medical education", "Contrast classroom science with clinical learning", "Understand the timeline from school to clinical practice"],
        takeaways: ["Medical education integrates knowledge, skills, communication, and ethics", "Professional mastery requires years of dedicated practice"],
        examples: ["Circulation book fact vs clinical inquiry", "Doctor-patient communication scenario"],
        cheat_sheet: "The transition from textbook science to competency-based clinical education, patient communication, and professional ethics."
      },
      {
        seq: 4,
        title: "Inside the Medical World — Doctors, Patients & Healthcare",
        time: "45 mins",
        objectives: ["Understand multi-step patient interaction cycles", "Recognize active listening and observation as medical tools", "Appreciate multidisciplinary healthcare teams"],
        takeaways: ["Doctors work collaboratively with nurses, pharmacists, and technicians", "Observation and communication are fundamental clinical skills"],
        examples: ["Patient journey flowchart", "Day in the life of a hospital team"],
        cheat_sheet: "A doctor gathers evidence, listens actively, reasons systematically, and works within an integrated multidisciplinary healthcare team."
      },
      {
        seq: 5,
        title: "The Science Trio — Biology, Chemistry & Physics in Medicine",
        time: "50 mins",
        objectives: ["Understand how Biology, Chemistry, and Physics unite in the human body", "Analyze organ systems through all three scientific lenses", "Connect physical forces and molecular reactions to living anatomy"],
        takeaways: ["Biology provides living structure", "Chemistry drives molecular reactions", "Physics governs pressures, fluid flow, and optics"],
        examples: ["Heart as pump, muscle, and ion exchange", "Eye as lens, retina, and photochemistry"],
        cheat_sheet: "The human body is an integrated system: Biology explains living structures, Chemistry governs molecular reactions, Physics governs pressures, forces, and optics."
      },
      {
        seq: 6,
        title: "From Classroom to Clinic — How Foundation Learning Connects",
        time: "40 mins",
        objectives: ["Master the Concept Ladder (Basic to Problem Solving)", "Cultivate the scientific 'Why' habit", "Apply the Observe-Think-Check cycle to everyday science"],
        takeaways: ["Strong foundations eliminate rote memorization", "Mistakes are diagnostic learning opportunities"],
        examples: ["Cell membrane permeability ladder", "Interpreting pulse rate graphical data"],
        cheat_sheet: "Moving up the concept ladder from memory to problem-solving, building the 'Why' habit, and applying the Observe-Think-Check cycle."
      },
      {
        seq: 7,
        title: "Think Like a Future Medical Student — Scientific Thinking & Skills",
        time: "50 mins",
        objectives: ["Distinguish pure observation from unwarranted assumption", "Differentiate correlation from causation", "Build a personalized foundation development plan"],
        takeaways: ["Medical science requires disciplined observation and verifiable evidence", "Curiosity, accuracy, and patience are foundational skills"],
        examples: ["Plant sunlight experiment evidence test", "Ice cream sales and swimming correlation"],
        cheat_sheet: "The hallmarks of scientific thinkers: rigorous observation, correlation vs causation, accuracy, hypothesis testing, and continuous learning."
      }
    ];

    for (const ch of chapters) {
      const existingCh = await client.query(
        "SELECT id FROM le_chapters WHERE program_id = $1 AND sequence_order = $2",
        [programId, ch.seq]
      );

      const objJson = JSON.stringify(ch.objectives);
      const takeJson = JSON.stringify(ch.takeaways);
      const exJson = JSON.stringify(ch.examples);

      if (existingCh.rows.length > 0) {
        await client.query(`
          UPDATE le_chapters 
          SET title = $1, est_reading_time = $2, objectives = $3, takeaways = $4, examples = $5, cheat_sheet = $6, status = 'active'
          WHERE id = $7
        `, [ch.title, ch.time, objJson, takeJson, exJson, ch.cheat_sheet, existingCh.rows[0].id]);
        console.log(`  ✓ Updated Chapter ${ch.seq}: ${ch.title} (ID: ${existingCh.rows[0].id})`);
      } else {
        const ins = await client.query(`
          INSERT INTO le_chapters (program_id, sequence_order, title, est_reading_time, objectives, takeaways, examples, cheat_sheet, status)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'active')
          RETURNING id
        `, [programId, ch.seq, ch.title, ch.time, objJson, takeJson, exJson, ch.cheat_sheet]);
        console.log(`  ✓ Inserted Chapter ${ch.seq}: ${ch.title} (ID: ${ins.rows[0].id})`);
      }
    }

    await client.query('COMMIT');
    console.log('--- NEET Foundation Module 1 Migration Successfully Completed! ---');
    process.exit(0);
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Migration failed:', err);
    process.exit(1);
  } finally {
    client.release();
  }
}

migrate();
