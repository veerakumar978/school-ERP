const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://postgres:postgres@localhost:5432/school_erp"
});

const QUESTIONS = [
  // CHAPTER 1 — What Is NEET? — The Big Picture (Questions 1–4)
  {
    chapter_order: 1,
    question_order: 1,
    difficulty: "easy",
    question_text: "What does NEET-UG primarily refer to?",
    option_a: "A school-level science competition",
    option_b: "A national entrance examination for undergraduate medical education",
    option_c: "A postgraduate examination for practicing doctors",
    option_d: "A university examination conducted after medical college",
    correct_option: "B",
    explanation: "NEET-UG is the National Eligibility-cum-Entrance Test at the undergraduate level. It is used as a common and uniform entrance test for undergraduate medical education. It is an entrance examination, not the medical degree itself."
  },
  {
    chapter_order: 1,
    question_order: 2,
    difficulty: "easy",
    question_text: "Which statement best explains the relationship between NEET and medical education?",
    option_a: "NEET itself is the medical degree",
    option_b: "NEET is a school textbook",
    option_c: "NEET is an entrance examination used before undergraduate medical education",
    option_d: "NEET is a clinical training program for doctors",
    correct_option: "C",
    explanation: "NEET is part of the entrance pathway. A student takes the entrance examination before entering undergraduate medical education. Medical education itself happens after admission into the relevant undergraduate program."
  },
  {
    chapter_order: 1,
    question_order: 3,
    difficulty: "medium",
    question_text: "Why is it useful for a foundation student to understand NEET early?",
    option_a: "It allows the student to skip school science",
    option_b: "It helps the student understand the long-term direction of their preparation",
    option_c: "It guarantees admission into medical college",
    option_d: "It replaces all future medical education",
    correct_option: "B",
    explanation: "Understanding the destination helps a student connect present learning with future goals. Foundation learning should build scientific thinking and habits that can later support more advanced preparation. It does not guarantee admission or replace school learning."
  },
  {
    chapter_order: 1,
    question_order: 4,
    difficulty: "medium",
    question_text: "Which statement about NEET Foundation is most accurate?",
    option_a: "It is the official NEET examination itself",
    option_b: "It is a replacement for the school curriculum",
    option_c: "It is an early learning stage that develops relevant knowledge, curiosity and scientific thinking",
    option_d: "It guarantees that a student will qualify NEET",
    correct_option: "C",
    explanation: "NEET Foundation is preparation-oriented learning. It helps students build a strong base through concepts, observation, reasoning and problem-solving. It is not the official NEET examination and cannot guarantee future qualification."
  },

  // CHAPTER 2 — Why Does NEET Exist? — Understanding the Entrance Journey (Questions 5–8)
  {
    chapter_order: 2,
    question_order: 5,
    difficulty: "easy",
    question_text: "What is one major reason for having a common entrance examination?",
    option_a: "To make every medical college teach exactly the same lessons every day",
    option_b: "To provide a common examination framework for evaluating applicants",
    option_c: "To eliminate the need for school education",
    option_d: "To guarantee every candidate a medical seat",
    correct_option: "B",
    explanation: "A common entrance examination provides a common assessment framework for applicants. It does not make every institution identical, eliminate school education, or guarantee admission."
  },
  {
    chapter_order: 2,
    question_order: 6,
    difficulty: "medium",
    question_text: "A student says, \"If I understand the purpose of NEET, I no longer need to study Biology, Physics or Chemistry in school.\" What is wrong with this statement?",
    option_a: "NEET is unrelated to science",
    option_b: "Foundation and school science help build the knowledge and reasoning needed for future preparation",
    option_c: "Only English is needed for medical education",
    option_d: "Medical education does not use science",
    correct_option: "B",
    explanation: "Understanding the entrance journey does not replace scientific learning. Biology, Physics and Chemistry form important foundations for future medical learning and examination preparation."
  },
  {
    chapter_order: 2,
    question_order: 7,
    difficulty: "medium",
    question_text: "Which sequence best represents the broad idea of the entrance journey?",
    option_a: "Medical specialization → school → NEET → foundation",
    option_b: "School learning and foundation → future entrance preparation → NEET → undergraduate medical education",
    option_c: "NEET → primary school → medical education",
    option_d: "Undergraduate medical education → NEET → school",
    correct_option: "B",
    explanation: "The broad pathway moves from school and foundational learning toward more advanced preparation, followed by the entrance examination and then undergraduate medical education. Exact admission procedures and timelines can vary according to current rules."
  },
  {
    chapter_order: 2,
    question_order: 8,
    difficulty: "hard",
    question_text: "Two students both want to pursue medical education. Student A focuses only on memorizing isolated facts, while Student B builds concepts, practices reasoning and regularly checks understanding. Which approach better matches the purpose of foundation learning?",
    option_a: "Student A, because memorization eliminates the need for understanding",
    option_b: "Student B, because strong foundations combine knowledge with reasoning and problem-solving",
    option_c: "Both are identical because foundation learning has no purpose",
    option_d: "Neither, because only competitive exam tricks matter",
    correct_option: "B",
    explanation: "Foundation learning should not be limited to memorizing disconnected facts. Understanding, reasoning and problem-solving create a stronger base for future scientific learning."
  },

  // CHAPTER 3 — From School to Medical Education — The Road Ahead (Questions 9–12)
  {
    chapter_order: 3,
    question_order: 9,
    difficulty: "easy",
    question_text: "Why is school science important for a student interested in medical education?",
    option_a: "It provides an early foundation for understanding scientific ideas",
    option_b: "It completely replaces medical college",
    option_c: "It makes entrance examinations unnecessary",
    option_d: "It teaches every clinical procedure in advance",
    correct_option: "A",
    explanation: "School science introduces fundamental concepts and scientific habits. Medical education later develops these ideas much further, including practical and clinical competencies."
  },
  {
    chapter_order: 3,
    question_order: 10,
    difficulty: "medium",
    question_text: "Which statement best describes the transition from school learning to medical education?",
    option_a: "The student stops using science after entering medical education",
    option_b: "Medical education builds on scientific knowledge and develops professional and practical competencies",
    option_c: "Medical education consists only of memorizing definitions",
    option_d: "Medical education begins before any entrance process",
    correct_option: "B",
    explanation: "Medical education goes beyond basic knowledge. Competency-based medical education emphasizes knowledge together with skills, communication, professional attitudes and practical/clinical learning."
  },
  {
    chapter_order: 3,
    question_order: 11,
    difficulty: "medium",
    question_text: "Which skill becomes increasingly important as a student moves toward professional healthcare education?",
    option_a: "Guessing without evidence",
    option_b: "Communicating clearly and reasoning from evidence",
    option_c: "Avoiding practical work",
    option_d: "Memorizing every situation without understanding it",
    correct_option: "B",
    explanation: "Healthcare education requires scientific reasoning as well as communication and practical skills. NMC's competency-based approach explicitly emphasizes knowledge, skills, communication, attitude and professional values."
  },
  {
    chapter_order: 3,
    question_order: 12,
    difficulty: "hard",
    question_text: "A student understands a scientific concept but cannot explain their reasoning or apply it to a new situation. What is the most appropriate foundation-learning response?",
    option_a: "Memorize the same answer again",
    option_b: "Practice explaining the concept, applying it to examples and checking the reasoning",
    option_c: "Ignore the problem because understanding is enough",
    option_d: "Move immediately to advanced medical procedures",
    correct_option: "B",
    explanation: "Strong learning involves understanding, communication and application. Practicing with new situations helps convert passive knowledge into usable knowledge."
  },

  // CHAPTER 4 — Inside the Medical World — Doctors, Patients & Healthcare (Questions 13–16)
  {
    chapter_order: 4,
    question_order: 13,
    difficulty: "easy",
    question_text: "Which activity is an important part of a doctor's professional work?",
    option_a: "Understanding a patient's condition using appropriate clinical information",
    option_b: "Choosing a diagnosis based only on appearance",
    option_c: "Treating every patient exactly the same without considering information",
    option_d: "Ignoring communication",
    correct_option: "A",
    explanation: "Doctors use information such as patient history, examination findings and appropriate investigations to understand health problems and make clinical decisions. Professional communication is also important."
  },
  {
    chapter_order: 4,
    question_order: 14,
    difficulty: "medium",
    question_text: "A patient describes several symptoms to a healthcare professional. Why is listening carefully important?",
    option_a: "Symptoms are always enough to prove a diagnosis",
    option_b: "Careful communication helps collect relevant information for clinical reasoning",
    option_c: "Listening is unrelated to healthcare",
    option_d: "The doctor should decide the condition before hearing the patient",
    correct_option: "B",
    explanation: "Listening helps a healthcare professional gather relevant history and understand the patient's concerns. Symptoms alone do not automatically establish a diagnosis."
  },
  {
    chapter_order: 4,
    question_order: 15,
    difficulty: "medium",
    question_text: "Why is teamwork important in healthcare?",
    option_a: "One person can always perform every healthcare role alone",
    option_b: "Different healthcare professionals contribute different knowledge and skills",
    option_c: "Teamwork removes the need for professional responsibility",
    option_d: "Teamwork means everyone performs the same task",
    correct_option: "B",
    explanation: "Healthcare involves multiple professional roles. Effective teamwork allows different expertise and responsibilities to work together for patient care."
  },
  {
    chapter_order: 4,
    question_order: 16,
    difficulty: "hard",
    question_text: "A student sees a person with fever and immediately says, \"This person definitely has disease X.\" What scientific mistake has the student made?",
    option_a: "They collected too much evidence",
    option_b: "They reached a definite conclusion from insufficient information",
    option_c: "They used careful clinical reasoning",
    option_d: "They performed a complete medical evaluation",
    correct_option: "B",
    explanation: "A single symptom is generally insufficient to establish a definite diagnosis. Scientific and clinical reasoning requires appropriate evidence, context and professional evaluation."
  },

  // CHAPTER 5 — The Science Trio — Biology, Chemistry & Physics in Medicine (Questions 17–20)
  {
    chapter_order: 5,
    question_order: 17,
    difficulty: "easy",
    question_text: "Which subject primarily helps students understand living organisms, their structures and life processes?",
    option_a: "Biology",
    option_b: "Physics",
    option_c: "Computer Science",
    option_d: "Geography",
    correct_option: "A",
    explanation: "Biology focuses on living organisms and life processes. This makes it directly relevant to understanding the human body and living systems."
  },
  {
    chapter_order: 5,
    question_order: 18,
    difficulty: "easy",
    question_text: "Why can Chemistry be relevant to medical learning?",
    option_a: "Chemical processes are involved in substances and reactions occurring in living systems",
    option_b: "Chemistry is used only for drawing diagrams",
    option_c: "Chemistry has no connection to the human body",
    option_d: "Chemistry replaces Biology",
    correct_option: "A",
    explanation: "Living systems involve many chemical substances and reactions. Understanding chemical properties and processes therefore contributes to understanding biological and medical phenomena."
  },
  {
    chapter_order: 5,
    question_order: 19,
    difficulty: "medium",
    question_text: "Which example best shows how Physics can connect to healthcare?",
    option_a: "Understanding concepts related to force, motion, pressure, energy or measurement",
    option_b: "Memorizing names of body parts without understanding them",
    option_c: "Learning only historical dates",
    option_d: "Replacing all Biology concepts",
    correct_option: "A",
    explanation: "Physics provides principles that can help explain measurements and physical processes relevant to healthcare, including pressure, motion, energy and instrumentation."
  },
  {
    chapter_order: 5,
    question_order: 20,
    difficulty: "hard",
    question_text: "A student studies Biology, Chemistry and Physics as completely unrelated subjects. What is the better foundation perspective?",
    option_a: "They should remain completely separate forever",
    option_b: "They are different subjects but can work together to explain biological and medical phenomena",
    option_c: "Only Biology matters in medicine",
    option_d: "Only Physics matters in medicine",
    correct_option: "B",
    explanation: "The three sciences have different focuses, but real-world medical problems often involve concepts from more than one discipline. Foundation learning should help students recognize these connections."
  },

  // CHAPTER 6 — From Classroom to Clinic — How Foundation Learning Connects (Questions 21–25)
  {
    chapter_order: 6,
    question_order: 21,
    difficulty: "easy",
    question_text: "What is the main purpose of connecting classroom learning with real-world situations?",
    option_a: "To make learning meaningful and show how concepts can be applied",
    option_b: "To remove the need for scientific concepts",
    option_c: "To turn every student into a doctor immediately",
    option_d: "To avoid solving problems",
    correct_option: "A",
    explanation: "Real-world connections help students understand why a concept matters and how knowledge can be applied. Foundation learning uses such connections without pretending that students are already medical professionals."
  },
  {
    chapter_order: 6,
    question_order: 22,
    difficulty: "medium",
    question_text: "A lesson teaches the idea of measurement and then shows how healthcare professionals use measurements when evaluating a patient. What learning principle is being demonstrated?",
    option_a: "Classroom concepts can support understanding of real-world applications",
    option_b: "Measurement is unnecessary in healthcare",
    option_c: "Medical decisions should be based on guesses",
    option_d: "Students should skip the underlying concept",
    correct_option: "A",
    explanation: "The example connects an academic concept to a practical context. This helps students understand the purpose of learning rather than treating knowledge as isolated information."
  },
  {
    chapter_order: 23,
    question_order: 23,
    chapter_order: 6,
    difficulty: "medium",
    question_text: "Which sequence best represents effective foundation learning?",
    option_a: "Memorize → guess → skip explanation",
    option_b: "Learn → observe → try → reason → reflect",
    option_c: "Guess → submit → forget",
    option_d: "Copy → memorize → avoid application",
    correct_option: "B",
    explanation: "Foundation learning should move beyond passive memorization. Learning, observation, application, reasoning and reflection create a stronger understanding of scientific ideas."
  },
  {
    chapter_order: 6,
    question_order: 24,
    difficulty: "medium",
    question_text: "Why should a foundation student use simulations and interactive activities when available?",
    option_a: "They can provide a safe way to visualize and practice concepts",
    option_b: "They make all future medical training unnecessary",
    option_c: "They guarantee correct clinical decisions",
    option_d: "They replace teachers and healthcare professionals",
    correct_option: "A",
    explanation: "Interactive activities can make abstract concepts easier to visualize and can provide safe practice environments. They do not replace professional medical education or real clinical supervision."
  },
  {
    chapter_order: 6,
    question_order: 25,
    difficulty: "hard",
    question_text: "A student completes a virtual healthcare scenario and gets the final answer correct but cannot explain why it is correct. What should the learning system emphasize next?",
    option_a: "Only speed",
    option_b: "The reasoning and evidence behind the answer",
    option_c: "Memorizing the final answer",
    option_d: "Skipping the scenario completely",
    correct_option: "B",
    explanation: "Correct answers are more valuable when students understand the reasoning behind them. Scientific learning should develop the ability to explain how evidence leads to a conclusion."
  },

  // CHAPTER 7 — Think Like a Future Medical Student — Scientific Thinking & Skills (Questions 26–30)
  {
    chapter_order: 7,
    question_order: 26,
    difficulty: "easy",
    question_text: "What is the first useful step when investigating a scientific question?",
    option_a: "Make a conclusion before collecting information",
    option_b: "Clearly identify the question or problem",
    option_c: "Choose a random answer",
    option_d: "Ignore observations",
    correct_option: "B",
    explanation: "Scientific thinking begins by clearly identifying what needs to be understood or investigated. A clear question provides direction for observation, evidence and reasoning."
  },
  {
    chapter_order: 7,
    question_order: 27,
    difficulty: "medium",
    question_text: "A student observes that two events happened at the same time and concludes that one definitely caused the other. What should the student do instead?",
    option_a: "Treat the conclusion as proven",
    option_b: "Look for evidence and consider other possible explanations",
    option_c: "Stop collecting information",
    option_d: "Assume coincidence always means causation",
    correct_option: "B",
    explanation: "Two events occurring together do not automatically prove that one caused the other. Scientific thinking requires evidence and consideration of alternative explanations."
  },
  {
    chapter_order: 7,
    question_order: 28,
    difficulty: "medium",
    question_text: "Which quality is most useful when scientific evidence does not match a student's original expectation?",
    option_a: "Ignoring the evidence",
    option_b: "Changing the evidence to fit the expectation",
    option_c: "Being willing to reconsider the idea based on evidence",
    option_d: "Refusing to repeat the observation",
    correct_option: "C",
    explanation: "Scientific thinking requires openness to evidence. If observations conflict with an initial idea, the student should examine the method, evidence and assumptions rather than forcing the evidence to fit the original belief."
  },
  {
    chapter_order: 7,
    question_order: 29,
    difficulty: "hard",
    question_text: "A student receives three observations from an experiment. One observation is very different from the other two. What is the best scientific response?",
    option_a: "Delete the unusual result immediately",
    option_b: "Accept it as definitely correct without checking",
    option_c: "Investigate the measurement, method and possible reasons for the difference",
    option_d: "Change the other two results to match it",
    correct_option: "C",
    explanation: "An unusual observation should be investigated rather than automatically deleted or accepted. The student should check measurement accuracy, procedure, conditions and possible sources of variation."
  },
  {
    chapter_order: 7,
    question_order: 30,
    difficulty: "hard",
    question_text: "Which student demonstrates the strongest \"future medical student\" mindset?",
    option_a: "A student who memorizes answers but avoids asking questions",
    option_b: "A student who asks clear questions, uses evidence, explains reasoning, learns from mistakes and communicates respectfully",
    option_c: "A student who always guesses quickly",
    option_d: "A student who believes the first explanation is always correct",
    correct_option: "B",
    explanation: "A strong future medical student mindset combines curiosity, scientific reasoning, evidence-based thinking, communication, reflection and willingness to learn from mistakes. These skills support long-term medical education."
  }
];

async function runMigration() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    console.log("1. Creating neet_mock_questions & neet_mock_attempts tables if not exist...");

    await client.query(`
      CREATE TABLE IF NOT EXISTS neet_mock_questions (
        id SERIAL PRIMARY KEY,
        program_code VARCHAR(50) DEFAULT 'neet_m1',
        module_id INT DEFAULT 1,
        chapter_id INT NOT NULL,
        chapter_order INT NOT NULL,
        question_order INT NOT NULL,
        question_number INT NOT NULL,
        difficulty VARCHAR(50) NOT NULL,
        question_text TEXT NOT NULL,
        option_a TEXT NOT NULL,
        option_b TEXT NOT NULL,
        option_c TEXT NOT NULL,
        option_d TEXT NOT NULL,
        correct_option VARCHAR(5) NOT NULL,
        explanation TEXT NOT NULL,
        marks INT DEFAULT 1,
        assessment_type VARCHAR(50) DEFAULT 'module_big_mock',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(module_id, question_order)
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS neet_mock_attempts (
        id SERIAL PRIMARY KEY,
        program_code VARCHAR(50) DEFAULT 'neet_m1',
        module_id INT DEFAULT 1,
        student_id INT NOT NULL,
        attempt_number INT NOT NULL,
        started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        submitted_at TIMESTAMP NULL,
        time_limit_seconds INT DEFAULT 2400,
        time_used_seconds INT DEFAULT 0,
        score INT DEFAULT 0,
        total_questions INT DEFAULT 30,
        correct_count INT DEFAULT 0,
        incorrect_count INT DEFAULT 0,
        unanswered_count INT DEFAULT 0,
        percentage NUMERIC(5,2) DEFAULT 0,
        pass_status BOOLEAN DEFAULT FALSE,
        answers_json JSONB DEFAULT '{}'::jsonb,
        chapter_breakdown JSONB DEFAULT '{}'::jsonb,
        difficulty_breakdown JSONB DEFAULT '{}'::jsonb,
        recommendations JSONB DEFAULT '[]'::jsonb,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Fetch chapter IDs for program_id = 6 (neet_m1)
    const chRes = await client.query(
      "SELECT id, sequence_order FROM le_chapters WHERE program_id = 6 ORDER BY sequence_order"
    );
    const chMap = {};
    chRes.rows.forEach(r => {
      chMap[r.sequence_order] = r.id;
    });
    console.log("Mapped Chapter Sequence Orders to IDs:", chMap);

    console.log("2. Seeding exactly 30 questions for NEET Module 1...");
    for (const q of QUESTIONS) {
      const chapterId = chMap[q.chapter_order] || q.chapter_order;
      await client.query(`
        INSERT INTO neet_mock_questions 
          (program_code, module_id, chapter_id, chapter_order, question_order, question_number, difficulty, question_text, option_a, option_b, option_c, option_d, correct_option, explanation, marks, assessment_type)
        VALUES 
          ('neet_m1', 1, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, 1, 'module_big_mock')
        ON CONFLICT (module_id, question_order) DO UPDATE SET
          chapter_id = EXCLUDED.chapter_id,
          chapter_order = EXCLUDED.chapter_order,
          question_number = EXCLUDED.question_number,
          difficulty = EXCLUDED.difficulty,
          question_text = EXCLUDED.question_text,
          option_a = EXCLUDED.option_a,
          option_b = EXCLUDED.option_b,
          option_c = EXCLUDED.option_c,
          option_d = EXCLUDED.option_d,
          correct_option = EXCLUDED.correct_option,
          explanation = EXCLUDED.explanation,
          marks = EXCLUDED.marks,
          assessment_type = EXCLUDED.assessment_type
      `, [
        chapterId,
        q.chapter_order,
        q.question_order,
        q.question_order, // question_number
        q.difficulty,
        q.question_text,
        q.option_a,
        q.option_b,
        q.option_c,
        q.option_d,
        q.correct_option,
        q.explanation
      ]);
    }

    // Verify count
    const countRes = await client.query("SELECT COUNT(*)::int as count FROM neet_mock_questions WHERE module_id = 1");
    console.log(`Successfully verified ${countRes.rows[0].count} questions seeded in neet_mock_questions for Module 1!`);

    await client.query('COMMIT');
    console.log("NEET Module 1 Big Mock migration committed successfully.");
  } catch (err) {
    await client.query('ROLLBACK');
    console.error("Migration error:", err);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

runMigration();
