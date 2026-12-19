const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://postgres:postgres@localhost:5432/school_erp"
});

const QUESTIONS = [
  // ==========================================
  // CHAPTER 1 — LOGICAL REASONING (Questions 1-6)
  // ==========================================
  {
    chapter_order: 1,
    question_order: 1,
    difficulty: "Easy",
    question_text: "What number comes next?\n\n2, 4, 6, 8, ?",
    option_a: "9",
    option_b: "10",
    option_c: "11",
    option_d: "12",
    correct_option: "B",
    explanation: "The numbers increase by 2 each time:\n\n2 → 4 → 6 → 8 → 10\n\nTherefore, the next number is 10."
  },
  {
    chapter_order: 1,
    question_order: 2,
    difficulty: "Easy",
    question_text: "Which one is different from the others?",
    option_a: "Apple",
    option_b: "Mango",
    option_c: "Banana",
    option_d: "Carrot",
    correct_option: "D",
    explanation: "Apple, mango and banana are fruits. Carrot is generally classified as a vegetable."
  },
  {
    chapter_order: 1,
    question_order: 3,
    difficulty: "Easy",
    question_text: "Read the information:\n\nAll roses are flowers.\nThis plant is a rose.\n\nWhat can we logically conclude?",
    option_a: "This plant is a tree.",
    option_b: "This plant is a flower.",
    option_c: "All flowers are roses.",
    option_d: "This plant cannot grow.",
    correct_option: "B",
    explanation: "The first statement says every rose is a flower. Since the plant is a rose, it must therefore be a flower."
  },
  {
    chapter_order: 1,
    question_order: 4,
    difficulty: "Easy",
    question_text: "A is taller than B.\n\nC is taller than A.\n\nWho is the tallest?",
    option_a: "A",
    option_b: "B",
    option_c: "C",
    option_d: "Cannot be determined",
    correct_option: "C",
    explanation: "The order is:\n\nC > A > B\n\nTherefore, C is the tallest."
  },
  {
    chapter_order: 1,
    question_order: 5,
    difficulty: "Medium",
    question_text: "A student walks 3 steps north and then 2 steps east.\n\nWhere is the student relative to the starting point?",
    option_a: "South-West",
    option_b: "North-East",
    option_c: "North-West",
    option_d: "South-East",
    correct_option: "B",
    explanation: "The student moved north and east, so the final position is North-East of the starting point."
  },
  {
    chapter_order: 1,
    question_order: 6,
    difficulty: "Medium",
    question_text: "Three students have different heights:\n\nRavi is taller than Arun.\nMeena is shorter than Arun.\n\nWho is definitely the tallest?",
    option_a: "Ravi",
    option_b: "Arun",
    option_c: "Meena",
    option_d: "Cannot be determined",
    correct_option: "A",
    explanation: "We know:\n\nRavi > Arun > Meena\n\nTherefore, Ravi is definitely the tallest."
  },

  // ==========================================
  // CHAPTER 2 — DATA INTERPRETATION (Questions 7-12)
  // ==========================================
  {
    chapter_order: 2,
    question_order: 7,
    difficulty: "Easy",
    question_text: "Use the following dataset:\n\nStudent | Books Read\nAsha: 4\nRavi: 7\nMeena: 5\nArjun: 9\n\nWho read the most books?",
    option_a: "Asha",
    option_b: "Ravi",
    option_c: "Meena",
    option_d: "Arjun",
    correct_option: "D",
    explanation: "Arjun read 9 books, which is the highest value in the table."
  },
  {
    chapter_order: 2,
    question_order: 8,
    difficulty: "Easy",
    question_text: "Based on the books dataset (Asha: 4, Ravi: 7, Meena: 5, Arjun: 9):\n\nHow many books did Asha and Meena read together?",
    option_a: "7",
    option_b: "8",
    option_c: "9",
    option_d: "10",
    correct_option: "C",
    explanation: "Asha = 4\n\nMeena = 5\n\n4 + 5 = 9"
  },
  {
    chapter_order: 2,
    question_order: 9,
    difficulty: "Easy",
    question_text: "Based on the books dataset (Asha: 4, Ravi: 7, Meena: 5, Arjun: 9):\n\nHow many more books did Arjun read than Ravi?",
    option_a: "1",
    option_b: "2",
    option_c: "3",
    option_d: "4",
    correct_option: "B",
    explanation: "9 − 7 = 2\n\nArjun read 2 more books."
  },
  {
    chapter_order: 2,
    question_order: 10,
    difficulty: "Easy",
    question_text: "Use this temperature data for Q10–Q11:\n\nDay | Temperature\nMonday: 25°C\nTuesday: 28°C\nWednesday: 30°C\nThursday: 27°C\n\nWhich day had the highest temperature?",
    option_a: "Monday",
    option_b: "Tuesday",
    option_c: "Wednesday",
    option_d: "Thursday",
    correct_option: "C",
    explanation: "30°C is the highest temperature shown."
  },
  {
    chapter_order: 2,
    question_order: 11,
    difficulty: "Easy",
    question_text: "Using the temperature data (Monday: 25°C, Tuesday: 28°C, Wednesday: 30°C, Thursday: 27°C):\n\nWhat was the temperature difference between Wednesday and Monday?",
    option_a: "3°C",
    option_b: "4°C",
    option_c: "5°C",
    option_d: "6°C",
    correct_option: "C",
    explanation: "30 − 25 = 5°C"
  },
  {
    chapter_order: 2,
    question_order: 12,
    difficulty: "Medium",
    question_text: "A chart shows the number of students choosing activities:\n\nReading: 12\nDrawing: 8\nSports: 15\nMusic: 10\n\nWhich statement is correct?",
    option_a: "Drawing is the most popular activity.",
    option_b: "Sports is the most popular activity.",
    option_c: "Music has more students than Sports.",
    option_d: "Reading has fewer students than Drawing.",
    correct_option: "B",
    explanation: "Sports has 15 students, which is the highest value."
  },

  // ==========================================
  // CHAPTER 3 — PROBLEM DECOMPOSITION (Questions 13-18)
  // ==========================================
  {
    chapter_order: 3,
    question_order: 13,
    difficulty: "Easy",
    question_text: "What does problem decomposition mean?",
    option_a: "Making a problem more difficult",
    option_b: "Breaking a large problem into smaller parts",
    option_c: "Ignoring difficult parts of a problem",
    option_d: "Solving a problem without thinking",
    correct_option: "B",
    explanation: "Problem decomposition means dividing a large problem into smaller, manageable parts so that each part can be solved more easily."
  },
  {
    chapter_order: 3,
    question_order: 14,
    difficulty: "Medium",
    question_text: "A student wants to prepare for an examination.\n\nWhich is the best example of breaking the problem into smaller tasks?",
    option_a: "Study everything at once",
    option_b: "Ignore difficult subjects",
    option_c: "List subjects, divide chapters, create a schedule and practise",
    option_d: "Wait until the examination day",
    correct_option: "C",
    explanation: "Breaking preparation into smaller tasks makes the larger goal easier to manage."
  },
  {
    chapter_order: 3,
    question_order: 15,
    difficulty: "Easy",
    question_text: "Consider:\n\nInput → Add two numbers → Output\n\nIf the inputs are 5 and 3, what is the output?",
    option_a: "2",
    option_b: "8",
    option_c: "15",
    option_d: "53",
    correct_option: "B",
    explanation: "The process is addition:\n\n5 + 3 = 8"
  },
  {
    chapter_order: 3,
    question_order: 16,
    difficulty: "Medium",
    question_text: "Ravi has ₹100.\n\nA notebook costs ₹60.\n\nHis school bag is blue.\n\nWhich information is necessary to determine how much money Ravi has left after buying the notebook?",
    option_a: "His bag color only",
    option_b: "His money and notebook price",
    option_c: "His school name",
    option_d: "His favorite subject",
    correct_option: "B",
    explanation: "We need:\n\n₹100 − ₹60 = ₹40\n\nThe bag color and other personal information are unnecessary."
  },
  {
    chapter_order: 3,
    question_order: 17,
    difficulty: "Medium",
    question_text: "You need to organize a school picnic.\n\nWhich sequence is the most reasonable starting plan?",
    option_a: "Buy food → choose destination → count students",
    option_b: "Choose destination → decide date → count students → arrange transport",
    option_c: "Arrange transport → finish picnic → decide destination",
    option_d: "Invite students → finish picnic → decide date",
    correct_option: "B",
    explanation: "The plan starts with important decisions and then moves toward arrangements that depend on those decisions."
  },
  {
    chapter_order: 3,
    question_order: 18,
    difficulty: "Easy",
    question_text: "A student wants to reach school before 8:30 AM.\n\nWhich is the main goal?",
    option_a: "Buy a new school bag",
    option_b: "Reach school before 8:30 AM",
    option_c: "Wear a particular color",
    option_d: "Talk to friends",
    correct_option: "B",
    explanation: "The stated objective is reaching school before 8:30 AM. The other choices are unrelated to the main problem."
  },

  // ==========================================
  // CHAPTER 4 — ALGORITHMIC THINKING (Questions 19-24)
  // ==========================================
  {
    chapter_order: 4,
    question_order: 19,
    difficulty: "Easy",
    question_text: "What is an algorithm?",
    option_a: "A random collection of ideas",
    option_b: "A clear sequence of steps used to solve a problem or complete a task",
    option_c: "A type of computer monitor",
    option_d: "A collection of pictures",
    correct_option: "B",
    explanation: "An algorithm gives instructions in a clear order so a task can be completed or a problem can be solved."
  },
  {
    chapter_order: 4,
    question_order: 20,
    difficulty: "Easy",
    question_text: "Which is the most reasonable order for making lemonade?",
    option_a: "Drink → add lemon → add water → mix",
    option_b: "Add water → add lemon juice → add sugar → mix",
    option_c: "Mix → drink → add water → add lemon",
    option_d: "Add sugar → drink → add water → mix",
    correct_option: "B",
    explanation: "The ingredients should be prepared and combined before drinking the lemonade."
  },
  {
    chapter_order: 4,
    question_order: 21,
    difficulty: "Easy",
    question_text: "Consider:\n\nIF it is raining\n    Take an umbrella\nELSE\n    Do not take an umbrella\n\nIf it is raining, what should happen?",
    option_a: "Do not take an umbrella",
    option_b: "Take an umbrella",
    option_c: "Stay inside forever",
    option_d: "Take a school bag",
    correct_option: "B",
    explanation: "The IF condition is true, so the first instruction is followed."
  },
  {
    chapter_order: 4,
    question_order: 22,
    difficulty: "Easy",
    question_text: "A robot is instructed:\n\nRepeat 4 times:\n    Move forward\n\nHow many times will the robot move forward?",
    option_a: "2",
    option_b: "3",
    option_c: "4",
    option_d: "5",
    correct_option: "C",
    explanation: "The instruction says to repeat the movement exactly four times."
  },
  {
    chapter_order: 4,
    question_order: 23,
    difficulty: "Medium",
    question_text: "A student wants to make tea and writes:\n\n1. Drink the tea\n2. Boil water\n3. Add tea ingredients\n4. Serve\n\nWhat is the main problem?",
    option_a: "There are too many steps",
    option_b: "The steps are in the wrong order",
    option_c: "Tea cannot be served",
    option_d: "Water cannot be boiled",
    correct_option: "B",
    explanation: "The student cannot drink the tea before preparing it. The steps need to be arranged in a logical order."
  },
  {
    chapter_order: 4,
    question_order: 24,
    difficulty: "Medium",
    question_text: "A robot starts facing north.\n\nIt performs:\n\nMove forward\nTurn right\nMove forward\n\nWhich direction is the robot facing after these instructions?",
    option_a: "North",
    option_b: "South",
    option_c: "East",
    option_d: "West",
    correct_option: "C",
    explanation: "The robot starts facing north. After turning right, it faces east. Moving forward does not change its direction."
  },

  // ==========================================
  // CHAPTER 5 — CRITICAL THINKING (Questions 25-30)
  // ==========================================
  {
    chapter_order: 5,
    question_order: 25,
    difficulty: "Easy",
    question_text: "Which statement is an opinion?",
    option_a: "The Earth revolves around the Sun.",
    option_b: "Water freezes at 0°C under standard conditions.",
    option_c: "Mathematics is the most interesting subject.",
    option_d: "A triangle has three sides.",
    correct_option: "C",
    explanation: "“Mathematics is the most interesting subject” expresses a personal preference, so it is an opinion."
  },
  {
    chapter_order: 5,
    question_order: 26,
    difficulty: "Medium",
    question_text: "A student says:\n\n“This plant grew faster because it received more sunlight.”\n\nWhich would be useful evidence?",
    option_a: "The color of the student's shoes",
    option_b: "Measuring the growth of plants receiving different amounts of sunlight",
    option_c: "The name of the classroom",
    option_d: "The student's favorite food",
    correct_option: "B",
    explanation: "Comparing plant growth under different sunlight conditions can provide evidence for the claim."
  },
  {
    chapter_order: 5,
    question_order: 27,
    difficulty: "Medium",
    question_text: "A student sees dark clouds and says:\n\n“It will definitely rain.”\n\nWhat is the problem with this statement?",
    option_a: "Dark clouds can never be seen",
    option_b: "The conclusion is too certain without enough evidence",
    option_c: "Rain cannot happen outside",
    option_d: "Clouds are not related to weather",
    correct_option: "B",
    explanation: "Dark clouds may suggest that rain is possible, but they do not prove that it will definitely rain."
  },
  {
    chapter_order: 5,
    question_order: 28,
    difficulty: "Medium",
    question_text: "A student notices:\n\nStudents who carry umbrellas often have wet shoes.\n\nWhat is the safest conclusion?",
    option_a: "Umbrellas cause wet shoes.",
    option_b: "Wet shoes may be related to rainy weather.",
    option_c: "Carrying an umbrella always makes shoes wet.",
    option_d: "Umbrellas produce water.",
    correct_option: "B",
    explanation: "Rain can cause both people to carry umbrellas and their shoes to become wet. The observation alone does not prove that umbrellas cause wet shoes."
  },
  {
    chapter_order: 5,
    question_order: 29,
    difficulty: "Medium",
    question_text: "A student says:\n\n“This is the best route to school.”\n\nBut they only know the distance.\n\nWhat additional information could help them make a better decision?",
    option_a: "Road traffic and travel time",
    option_b: "Their favorite color",
    option_c: "Their handwriting style",
    option_d: "The color of their shoes",
    correct_option: "A",
    explanation: "Distance alone may not tell us which route is best. Traffic and travel time can provide useful evidence."
  },
  {
    chapter_order: 5,
    question_order: 30,
    difficulty: "Medium",
    question_text: "A student tests two plants.\n\nPlant A → 20 cm growth\nPlant B → 12 cm growth\n\nBoth plants were given the same amount of water, but Plant A received more sunlight.\n\nWhich conclusion is most reasonable?",
    option_a: "More sunlight definitely makes every plant grow faster.",
    option_b: "Plant A grew more, and the difference may be related to the different sunlight conditions.",
    option_c: "Water never affects plants.",
    option_d: "Plant B cannot grow.",
    correct_option: "B",
    explanation: "Plant A grew more, and sunlight is one possible reason because it was different between the two plants. However, the experiment alone does not prove that more sunlight will always make every plant grow faster."
  }
];

async function run() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    console.log("1. Finding Module 5 (Logical & Problem-Solving Skills)...");
    const modRes = await client.query("SELECT id FROM iit_modules WHERE sequence_order = 5");
    if (modRes.rows.length === 0) {
      throw new Error("Module 5 does not exist in iit_modules table!");
    }
    const module5Id = modRes.rows[0].id;
    console.log("Found Module 5 with id:", module5Id);

    console.log("2. Ensuring tables iit_mock_questions & iit_mock_attempts exist...");
    await client.query(`
      CREATE TABLE IF NOT EXISTS iit_mock_questions (
        id SERIAL PRIMARY KEY,
        module_id INT NOT NULL REFERENCES iit_modules(id) ON DELETE CASCADE,
        chapter_order INT NOT NULL,
        question_order INT NOT NULL,
        difficulty VARCHAR(50) DEFAULT 'Easy',
        question_text TEXT NOT NULL,
        option_a TEXT NOT NULL,
        option_b TEXT NOT NULL,
        option_c TEXT NOT NULL,
        option_d TEXT NOT NULL,
        correct_option VARCHAR(10) NOT NULL,
        explanation TEXT NOT NULL,
        marks INT DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(module_id, question_order)
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS iit_mock_attempts (
        id SERIAL PRIMARY KEY,
        student_id INT NOT NULL,
        module_id INT NOT NULL REFERENCES iit_modules(id) ON DELETE CASCADE,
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

    console.log("3. Seeding 30 exact questions for Module 5...");
    for (const q of QUESTIONS) {
      await client.query(`
        INSERT INTO iit_mock_questions 
          (module_id, chapter_order, question_order, difficulty, question_text, option_a, option_b, option_c, option_d, correct_option, explanation, marks)
        VALUES 
          ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, 1)
        ON CONFLICT (module_id, question_order) DO UPDATE SET
          chapter_order = EXCLUDED.chapter_order,
          difficulty = EXCLUDED.difficulty,
          question_text = EXCLUDED.question_text,
          option_a = EXCLUDED.option_a,
          option_b = EXCLUDED.option_b,
          option_c = EXCLUDED.option_c,
          option_d = EXCLUDED.option_d,
          correct_option = EXCLUDED.correct_option,
          explanation = EXCLUDED.explanation,
          marks = EXCLUDED.marks
      `, [
        module5Id,
        q.chapter_order,
        q.question_order,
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
    const countRes = await client.query("SELECT COUNT(*)::int as count FROM iit_mock_questions WHERE module_id = $1", [module5Id]);
    console.log(`Successfully seeded ${countRes.rows[0].count} questions for Module 5!`);

    await client.query('COMMIT');
    console.log("Module 5 Mock migration & seeding committed successfully.");
  } catch (err) {
    await client.query('ROLLBACK');
    console.error("Migration error:", err);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

run();
