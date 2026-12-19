// migrate_module7_mock.js
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://postgres:postgres@localhost:5432/school_erp"
});

const QUESTIONS = [
  // ==========================================
  // CHAPTER 1 — HOW COMPETITIVE QUESTIONS DIFFER (Questions 1-8)
  // ==========================================
  {
    chapter_order: 1,
    question_order: 1,
    difficulty: "Easy",
    question_text: "What is one important difference between a direct school-style question and a thinking-oriented competitive-style question?",
    option_a: "Competitive questions never require subject knowledge.",
    option_b: "Competitive questions may require students to understand and apply a concept in a new situation.",
    option_c: "School questions always have more than four options.",
    option_d: "Competitive questions can be solved without reading them.",
    correct_option: "B",
    explanation: "A direct question may ask students to recall something they have learned.\n\nA thinking-oriented question may require students to:\n\nunderstand the situation,\nidentify the relevant concept,\ndecide how to use it,\nsolve the problem.\n\nSo the important difference is often the level of application and reasoning, not simply how difficult the question looks."
  },
  {
    chapter_order: 1,
    question_order: 2,
    difficulty: "Easy",
    question_text: "A question says:\n\n“A car travels 120 km in 3 hours. What is its speed?”\n\nWhat should the student identify first?",
    option_a: "The color of the car",
    option_b: "The distance and time given in the question",
    option_c: "The brand of the car",
    option_d: "The road on which the car is travelling",
    correct_option: "B",
    explanation: "Before solving a problem, the student should identify the information that is relevant.\n\nHere:\n\nDistance = 120 km\nTime = 3 hours\n\nThese values are needed to find speed.\n\nThe color, brand and road are not required."
  },
  {
    chapter_order: 1,
    question_order: 3,
    difficulty: "Easy-Medium",
    question_text: "A student immediately starts calculating as soon as they see numbers in a question. What would be a better approach?",
    option_a: "Use every number immediately.",
    option_b: "Read the question, identify what is given and what is asked, then choose a method.",
    option_c: "Ignore the question and select an answer.",
    option_d: "Always use the first formula remembered.",
    correct_option: "B",
    explanation: "A strong problem-solving process is:\n\nRead\n ↓\nUnderstand\n ↓\nIdentify Given Information\n ↓\nIdentify What Is Asked\n ↓\nChoose Method\n ↓\nSolve\n ↓\nCheck\n\nStarting calculations without understanding the question can lead to unnecessary or incorrect work."
  },
  {
    chapter_order: 1,
    question_order: 4,
    difficulty: "Easy-Medium",
    question_text: "A question contains this information:\n\nA bus travels 80 km in 2 hours. The bus is red and has 40 seats.\n\nIf the question asks for the bus's average speed, which information is unnecessary?",
    option_a: "80 km",
    option_b: "2 hours",
    option_c: "The bus is red",
    option_d: "Both distance and time",
    correct_option: "C",
    explanation: "Average speed can be calculated using:\n\nSpeed = Distance ÷ Time\n\nTherefore:\n\n80 km → useful\n2 hours → useful\nred color → unnecessary\n\nThe number of seats would also be unnecessary if it were provided.\n\nThe important skill is identifying which information actually helps solve the problem."
  },
  {
    chapter_order: 1,
    question_order: 5,
    difficulty: "Easy-Medium",
    question_text: "Consider this question:\n\nA student has ₹500. She spends ₹120 on books and ₹80 on stationery. How much money remains?\n\nWhat is the best way to approach the problem?",
    option_a: "Subtract only ₹80 from ₹500.",
    option_b: "Add the two expenses first and then subtract the total from ₹500.",
    option_c: "Multiply ₹500 by ₹120.",
    option_d: "Use the larger expense as the final answer.",
    correct_option: "B",
    explanation: "There are two expenses:\n\nBooks = ₹120\nStationery = ₹80\n\nFirst find total spending:\n\n120 + 80 = ₹200\n\nThen:\n\n500 − 200 = ₹300\n\nThe answer is ₹300.\n\nThis is an example of a multi-step problem."
  },
  {
    chapter_order: 1,
    question_order: 6,
    difficulty: "Medium",
    question_text: "Two students are solving a question about speed. One student starts using an area formula while the other identifies distance and time. Which student is using the more appropriate approach?",
    option_a: "The student using the area formula",
    option_b: "The student identifying distance and time",
    option_c: "Both are always equally appropriate",
    option_d: "Neither needs to read the question",
    correct_option: "B",
    explanation: "Speed is related to distance and time:\n\nSpeed = Distance ÷ Time\n\nTherefore, identifying distance and time is the appropriate starting point.\n\nThe area formula is unrelated to finding speed in this situation."
  },
  {
    chapter_order: 1,
    question_order: 7,
    difficulty: "Medium",
    question_text: "A student calculates an answer and gets 5000 kg for the weight of a small pencil. What should the student do?",
    option_a: "Accept it because calculations can never be questioned.",
    option_b: "Check the calculation, units and whether the result makes sense.",
    option_c: "Change the answer randomly.",
    option_d: "Ignore the unit.",
    correct_option: "B",
    explanation: "Checking whether an answer is reasonable is an important problem-solving habit.\n\nA weight of 5000 kg for a small pencil is clearly unreasonable.\n\nThe student should check:\n\nthe calculation\nthe units\nwhether the result matches the situation"
  },
  {
    chapter_order: 1,
    question_order: 8,
    difficulty: "Easy-Medium",
    question_text: "Which sequence represents a strong approach to a challenging question?",
    option_a: "Guess → Calculate → Read → Submit",
    option_b: "Read → Identify information → Understand what is asked → Choose approach → Solve → Check",
    option_c: "Calculate → Guess → Ignore units → Submit",
    option_d: "Read only the numbers → Choose the largest option",
    correct_option: "B",
    explanation: "A good approach is systematic.\n\nRead\n ↓\nIdentify\n ↓\nUnderstand\n ↓\nChoose Approach\n ↓\nSolve\n ↓\nCheck\n\nThis reduces mistakes caused by rushing or misunderstanding the question."
  },

  // ==========================================
  // CHAPTER 2 — SPEED + ACCURACY (Questions 9-15)
  // ==========================================
  {
    chapter_order: 2,
    question_order: 9,
    difficulty: "Easy",
    question_text: "What does accuracy mean when solving questions?",
    option_a: "Solving as quickly as possible regardless of the answer",
    option_b: "Getting the correct answer or performing the task correctly",
    option_c: "Attempting only the easiest questions",
    option_d: "Finishing before everyone else",
    correct_option: "B",
    explanation: "Accuracy means being correct.\n\nFor example:\n\n10 questions attempted\n8 correct\n\nThe student's accuracy is:\n\n80%\n\nSpeed is useful, but speed without accuracy can produce many incorrect answers."
  },
  {
    chapter_order: 2,
    question_order: 10,
    difficulty: "Medium",
    question_text: "Student A answers 20 questions in 20 minutes and gets 12 correct. Student B answers 15 questions in 20 minutes and gets 14 correct. Who is more accurate?",
    option_a: "Student A",
    option_b: "Student B",
    option_c: "Both have exactly the same accuracy",
    option_d: "Accuracy cannot be compared",
    correct_option: "B",
    explanation: "Student A:\n\n12 / 20 = 60%\n\nStudent B:\n\n14 / 15 ≈ 93.3%\n\nTherefore, Student B is more accurate.\n\nThis example shows why completing more questions does not automatically mean performing better."
  },
  {
    chapter_order: 2,
    question_order: 11,
    difficulty: "Easy",
    question_text: "What does “smart speed” mean?",
    option_a: "Rushing through every question",
    option_b: "Solving efficiently while maintaining accuracy",
    option_c: "Skipping every difficult question permanently",
    option_d: "Never checking an answer",
    correct_option: "B",
    explanation: "Smart speed is not simply rushing.\n\nIt means:\n\nUnderstand efficiently\n       ↓\nChoose the right method\n       ↓\nSolve carefully\n       ↓\nCheck when needed\n\nThe goal is to use time effectively without sacrificing accuracy."
  },
  {
    chapter_order: 2,
    question_order: 12,
    difficulty: "Medium",
    question_text: "A student spends ten minutes on one difficult question during a timed test while several easier questions remain unanswered. What would generally be a better strategy?",
    option_a: "Continue spending unlimited time on the same question.",
    option_b: "If the test allows it, mark the question and return after attempting easier questions.",
    option_c: "Submit the test immediately.",
    option_d: "Stop solving all other questions.",
    correct_option: "B",
    explanation: "When a test allows students to move between questions, it can be useful to:\n\nMark difficult question\n ↓\nMove to easier questions\n ↓\nUse available time efficiently\n ↓\nReturn later\n\nThis does not mean giving up on the difficult question. It means managing time wisely."
  },
  {
    chapter_order: 2,
    question_order: 13,
    difficulty: "Easy",
    question_text: "Which action is most likely to cause a careless mistake?",
    option_a: "Reading the question carefully",
    option_b: "Checking the final answer",
    option_c: "Rushing and selecting an option without reading the complete question",
    option_d: "Writing down important information",
    correct_option: "C",
    explanation: "Rushing can cause students to:\n\nmiss important words\nuse the wrong number\nchoose the wrong option\nmisunderstand what is being asked\n\nCareful reading is therefore an important part of accuracy."
  },
  {
    chapter_order: 2,
    question_order: 14,
    difficulty: "Medium",
    question_text: "A test has 30 questions and 40 minutes. Which statement is the best approach?",
    option_a: "Spend exactly the same amount of time on every question no matter how difficult it is.",
    option_b: "Manage time across the entire test and adjust the time spent according to the questions.",
    option_c: "Spend almost all the time on the first question.",
    option_d: "Finish as quickly as possible without checking anything.",
    correct_option: "B",
    explanation: "Not every question requires the same amount of time.\n\nA student should manage time across the complete test.\n\nSome questions may be quick, while others may require more thought.\n\nA flexible approach can help students avoid spending too much time on one question."
  },
  {
    chapter_order: 2,
    question_order: 15,
    difficulty: "Easy-Medium",
    question_text: "After solving a calculation, which quick check is useful?",
    option_a: "“Did I answer what was actually asked?”",
    option_b: "“Did I use the largest number?”",
    option_c: "“Did I finish faster than everyone?”",
    option_d: "“Can I avoid checking the units?”",
    correct_option: "A",
    explanation: "A useful checking routine includes:\n\nDid I answer the correct question?\nDid I use the correct information?\nIs my calculation correct?\nAre the units correct?\nDoes the answer make sense?\n\nChecking can catch mistakes before submission."
  },

  // ==========================================
  // CHAPTER 3 — MISTAKE ANALYSIS (Questions 16-22)
  // ==========================================
  {
    chapter_order: 3,
    question_order: 16,
    difficulty: "Easy",
    question_text: "What is mistake analysis?",
    option_a: "Ignoring every wrong answer",
    option_b: "Examining why a mistake happened and learning how to avoid repeating it",
    option_c: "Memorizing only the correct option",
    option_d: "Solving the same question without understanding it",
    correct_option: "B",
    explanation: "Mistake analysis means asking:\n\nWhy did I get this wrong?\n\nThen the student identifies the reason and works on improving it.\n\nThe goal is not simply to know that an answer was wrong.\n\nThe goal is to understand the mistake."
  },
  {
    chapter_order: 3,
    question_order: 17,
    difficulty: "Easy-Medium",
    question_text: "A student knows the correct formula for speed but accidentally calculates 100 ÷ 20 as 2 instead of 5. What type of mistake is this most likely?",
    option_a: "Calculation mistake",
    option_b: "Concept mistake",
    option_c: "Reading mistake",
    option_d: "Study-planning mistake",
    correct_option: "A",
    explanation: "The student knows the correct formula:\n\nSpeed = Distance ÷ Time\n\nThe problem occurred during the arithmetic:\n\n100 ÷ 20 = 5\n\nnot 2.\n\nTherefore, this is primarily a calculation mistake."
  },
  {
    chapter_order: 3,
    question_order: 18,
    difficulty: "Easy",
    question_text: "A question asks:\n\n“Which number is the smallest?”\n\nA student correctly compares all the numbers but chooses the largest one because they read the question incorrectly.\n\nWhat type of mistake is this?",
    option_a: "Concept mistake",
    option_b: "Reading mistake",
    option_c: "Calculation mistake",
    option_d: "Engineering mistake",
    correct_option: "B",
    explanation: "The student understood the numbers but misunderstood what the question asked.\n\nThe problem was reading the requirement incorrectly.\n\nTherefore, this is a reading mistake."
  },
  {
    chapter_order: 3,
    question_order: 19,
    difficulty: "Medium",
    question_text: "A student uses an area formula to solve a question asking for speed. What type of mistake is this most likely?",
    option_a: "Method/concept mistake",
    option_b: "Handwriting mistake",
    option_c: "Time-management success",
    option_d: "Correct application",
    correct_option: "A",
    explanation: "The student selected an unsuitable method.\n\nSpeed requires distance and time, while an area formula solves a different type of problem.\n\nThe student needs to improve their ability to identify the concept and method required by the question."
  },
  {
    chapter_order: 3,
    question_order: 20,
    difficulty: "Easy-Medium",
    question_text: "Why is writing only “Wrong” beside an incorrect answer less useful than identifying the actual reason for the mistake?",
    option_a: "Because every wrong answer is automatically correct later",
    option_b: "Because knowing the reason helps identify what needs to improve",
    option_c: "Because mistakes should never be reviewed",
    option_d: "Because the correct option does not matter",
    correct_option: "B",
    explanation: "Compare:\n\n“Q5 — Wrong.”\n\nwith:\n\n“Q5 — I misunderstood the question and used the wrong information.”\n\nThe second note tells the student what needs improvement.\n\nMistake analysis should turn an error into a learning opportunity."
  },
  {
    chapter_order: 3,
    question_order: 21,
    difficulty: "Medium",
    question_text: "A student makes the following mistakes:\nMonday     → Unit mistake\nTuesday    → Unit mistake\nWednesday  → Unit mistake\n\nWhat should the student reasonably conclude?",
    option_a: "Units may be an area that needs more practice",
    option_b: "All mathematics should be abandoned",
    option_c: "The mistakes have no connection",
    option_d: "The student should ignore the pattern",
    correct_option: "A",
    explanation: "Repeated mistakes can reveal a pattern.\n\nIf unit mistakes occur several times, the student should review:\n\nunits\nunit conversions\nchecking units in answers\n\nThis is one of the main benefits of keeping a mistake record."
  },
  {
    chapter_order: 3,
    question_order: 22,
    difficulty: "Easy-Medium",
    question_text: "After understanding why an answer was wrong, what is a useful next step?",
    option_a: "Memorize the option letter only",
    option_b: "Solve a similar problem independently",
    option_c: "Avoid the topic forever",
    option_d: "Delete the mistake from the record",
    correct_option: "B",
    explanation: "A useful improvement cycle is:\n\nWrong Answer\n ↓\nUnderstand Why\n ↓\nLearn Correct Method\n ↓\nSolve Similar Problem\n ↓\nCheck\n\nSolving a similar problem helps confirm that the student has actually understood the correction."
  },

  // ==========================================
  // CHAPTER 4 — STUDY STRATEGY (Questions 23-30)
  // ==========================================
  {
    chapter_order: 4,
    question_order: 23,
    difficulty: "Easy",
    question_text: "What is a study strategy?",
    option_a: "Studying without deciding what to learn",
    option_b: "A planned way of learning, practising, revising and tracking progress",
    option_c: "Studying only the easiest topic",
    option_d: "Memorizing everything in one day",
    correct_option: "B",
    explanation: "A study strategy helps answer:\n\nWhat should I study?\nWhen should I study?\nWhat should I practise?\nWhat should I revise?\nHow will I know whether I am improving?\n\nA good strategy gives direction to learning."
  },
  {
    chapter_order: 4,
    question_order: 24,
    difficulty: "Easy",
    question_text: "Which is the best example of breaking a long-term goal into smaller goals?",
    option_a: "“I will become perfect immediately.”",
    option_b: "“I will understand one topic this week, practise it and review my mistakes.”",
    option_c: "“I will study everything tomorrow.”",
    option_d: "“I will never revise.”",
    correct_option: "B",
    explanation: "Large goals become easier to manage when divided into smaller steps.\n\nFor example:\n\nLong-Term Goal\n      ↓\nWeekly Goal\n      ↓\nDaily Task\n      ↓\nPractice\n      ↓\nReview\n\nA realistic short-term goal gives the student something specific to work on."
  },
  {
    chapter_order: 4,
    question_order: 25,
    difficulty: "Medium",
    question_text: "A student is strong in Mathematics but struggles with Physics concepts. How should the student generally prioritize study time?",
    option_a: "Spend all study time on Mathematics because it is already strong.",
    option_b: "Give appropriate additional practice to Physics while maintaining Mathematics.",
    option_c: "Stop studying Mathematics and Physics completely.",
    option_d: "Study only topics that are already easy.",
    correct_option: "B",
    explanation: "A good study strategy considers both strengths and weaknesses.\n\nThe student can:\n\nmaintain Mathematics through regular practice\ngive additional attention to Physics\nreview difficult concepts\ntrack improvement\n\nThe goal is balanced progress, not ignoring strengths or weaknesses."
  },
  {
    chapter_order: 4,
    question_order: 26,
    difficulty: "Easy",
    question_text: "Which is an example of active learning?",
    option_a: "Reading the same paragraph repeatedly without testing yourself",
    option_b: "Solving questions and explaining a concept in your own words",
    option_c: "Looking at the answer before attempting the question",
    option_d: "Keeping the textbook open without studying",
    correct_option: "B",
    explanation: "Active learning requires the student to do something with the knowledge.\n\nExamples include:\n\nsolving questions\nrecalling information\nexplaining concepts\ndrawing diagrams\nteaching a concept\ntesting yourself\n\nSimply rereading without engaging with the material is generally more passive."
  },
  {
    chapter_order: 4,
    question_order: 27,
    difficulty: "Easy-Medium",
    question_text: "Why is revision important?",
    option_a: "It gives students a chance to revisit concepts and identify what they still need to remember or practise.",
    option_b: "It means students should never learn new topics.",
    option_c: "It replaces all practice.",
    option_d: "It means reading the same page continuously.",
    correct_option: "A",
    explanation: "Revision helps students revisit previously learned concepts.\n\nA useful learning cycle is:\n\nLearn\n ↓\nReview\n ↓\nPractice\n ↓\nIdentify Weak Areas\n ↓\nReview Again\n\nRevision should be combined with practice and understanding."
  },
  {
    chapter_order: 4,
    question_order: 28,
    difficulty: "Medium",
    question_text: "A student's study plan says:\nMonday → Algebra\nTuesday → Geometry\nWednesday → Algebra\nThursday → Practice\nFriday → Revision\n\nOn Wednesday, the student discovers that Algebra needs more practice than expected. What is a sensible response?",
    option_a: "Never change the plan under any circumstances.",
    option_b: "Adjust the plan based on the student's actual progress.",
    option_c: "Stop studying Algebra permanently.",
    option_d: "Ignore the difficulty and move on without understanding it.",
    correct_option: "B",
    explanation: "A study plan should guide learning, but it can be adjusted when new information appears.\n\nA sensible process is:\n\nPlan\n ↓\nStudy\n ↓\nCheck Progress\n ↓\nIdentify Problem\n ↓\nAdjust Plan\n ↓\nContinue\n\nAdapting a plan is part of effective learning."
  },
  {
    chapter_order: 4,
    question_order: 29,
    difficulty: "Easy-Medium",
    question_text: "Which study session is most balanced?",
    option_a: "Learn a concept → solve examples → practise independently → review mistakes",
    option_b: "Read continuously for several hours without attempting questions",
    option_c: "Memorize answers without understanding the concepts",
    option_d: "Study only topics that are already easy",
    correct_option: "A",
    explanation: "A balanced study session can include:\n\nLearn\n ↓\nUnderstand\n ↓\nGuided Example\n ↓\nIndependent Practice\n ↓\nCheck\n ↓\nMistake Review\n\nThis combines understanding, practice and reflection."
  },
  {
    chapter_order: 4,
    question_order: 30,
    difficulty: "Medium",
    question_text: "A student wants to improve before a future competitive examination. Which approach is most useful?",
    option_a: "Study only when an examination is very close.",
    option_b: "Build concepts, practise regularly, review mistakes and gradually improve problem-solving and time-management skills.",
    option_c: "Memorize answer choices without understanding questions.",
    option_d: "Avoid difficult topics permanently.",
    correct_option: "B",
    explanation: "Long-term preparation is more effective when students build strong habits over time.\n\nA useful cycle is:\n\nLearn Concepts\n ↓\nPractice\n ↓\nCheck Answers\n ↓\nAnalyse Mistakes\n ↓\nRevise Weak Areas\n ↓\nPractice Again\n ↓\nImprove\n\nThe goal of foundation learning is to build these habits gradually rather than relying on last-minute preparation."
  }
];

async function run() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const module7Id = 7;

    // Ensure Module 7 exists in iit_modules
    await client.query(`
      INSERT INTO iit_modules (id, sequence_order, code, title, description, status)
      VALUES ($1, 7, 'iit_m7', 'Future JEE & IIT Preparation Skills', 'Study discipline, conceptual depth, error analysis, and mental stamina for higher competitive examinations.', 'active')
      ON CONFLICT (id) DO UPDATE SET
        title = EXCLUDED.title,
        description = EXCLUDED.description,
        status = 'active'
    `, [module7Id]);

    // Ensure mock questions table has required unique index or constraint
    await client.query(`
      CREATE TABLE IF NOT EXISTS iit_mock_questions (
        id SERIAL PRIMARY KEY,
        module_id INTEGER NOT NULL REFERENCES iit_modules(id) ON DELETE CASCADE,
        chapter_order INTEGER NOT NULL,
        question_order INTEGER NOT NULL,
        difficulty VARCHAR(50) DEFAULT 'Foundation',
        question_text TEXT NOT NULL,
        option_a TEXT NOT NULL,
        option_b TEXT NOT NULL,
        option_c TEXT NOT NULL,
        option_d TEXT NOT NULL,
        correct_option VARCHAR(5) NOT NULL,
        explanation TEXT,
        marks INTEGER DEFAULT 1,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT uq_iit_mock_questions_mod_q UNIQUE(module_id, question_order)
      );
    `);

    // Ensure attempts table exists
    await client.query(`
      CREATE TABLE IF NOT EXISTS iit_mock_attempts (
        id SERIAL PRIMARY KEY,
        student_id INTEGER NOT NULL,
        module_id INTEGER NOT NULL REFERENCES iit_modules(id) ON DELETE CASCADE,
        attempt_number INTEGER NOT NULL DEFAULT 1,
        started_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
        submitted_at TIMESTAMP WITH TIME ZONE,
        time_limit_seconds INTEGER DEFAULT 2400,
        time_used_seconds INTEGER DEFAULT 0,
        score INTEGER DEFAULT 0,
        total_questions INTEGER DEFAULT 30,
        correct_count INTEGER DEFAULT 0,
        incorrect_count INTEGER DEFAULT 0,
        unanswered_count INTEGER DEFAULT 30,
        percentage NUMERIC(5,2) DEFAULT 0.00,
        pass_status BOOLEAN DEFAULT false,
        answers_json JSONB DEFAULT '{}'::jsonb,
        chapter_breakdown JSONB DEFAULT '[]'::jsonb,
        difficulty_breakdown JSONB DEFAULT '[]'::jsonb,
        recommendations JSONB DEFAULT '[]'::jsonb,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);

    console.log(`Seeding ${QUESTIONS.length} questions for Module 7 Big Mock...`);

    for (const q of QUESTIONS) {
      await client.query(`
        INSERT INTO iit_mock_questions (
          module_id, chapter_order, question_order, difficulty,
          question_text, option_a, option_b, option_c, option_d,
          correct_option, explanation, marks
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, 1)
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
        module7Id,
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
    const countRes = await client.query("SELECT COUNT(*)::int as count FROM iit_mock_questions WHERE module_id = $1", [module7Id]);
    console.log(`Successfully seeded ${countRes.rows[0].count} questions for Module 7!`);

    await client.query('COMMIT');
    console.log("Module 7 Mock migration & seeding committed successfully.");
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
