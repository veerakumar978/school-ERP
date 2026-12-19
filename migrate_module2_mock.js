const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://postgres:postgres@localhost:5432/school_erp"
});

const QUESTIONS = [
  // CHAPTER 1 — NUMBERS AND MATHEMATICAL PATTERNS
  {
    chapter_order: 1,
    question_order: 1,
    difficulty: "Foundation",
    question_text: "What is the value of:\n\n18 + 7 × 2",
    option_a: "50",
    option_b: "32",
    option_c: "36",
    option_d: "25",
    correct_option: "B",
    explanation: "Multiplication is performed before addition.\n\n7 × 2 = 14\n\nThen:\n\n18 + 14 = 32\n\nTherefore the answer is 32."
  },
  {
    chapter_order: 1,
    question_order: 2,
    difficulty: "Foundation",
    question_text: "Which number comes next?\n\n4, 8, 12, 16, ___",
    option_a: "18",
    option_b: "20",
    option_c: "22",
    option_d: "24",
    correct_option: "B",
    explanation: "Each number increases by 4.\n\n4 → 8 → 12 → 16 → 20\n\nTherefore the next number is 20."
  },
  {
    chapter_order: 1,
    question_order: 3,
    difficulty: "Application",
    question_text: "A temperature is 3°C. It decreases by 7°C. What is the new temperature?",
    option_a: "10°C",
    option_b: "4°C",
    option_c: "-4°C",
    option_d: "-10°C",
    correct_option: "C",
    explanation: "Starting temperature = 3°C.\n\nDecrease = 7°C.\n\n3 - 7 = -4\n\nTherefore the new temperature is -4°C."
  },
  {
    chapter_order: 1,
    question_order: 4,
    difficulty: "Reasoning",
    question_text: "Look at the pattern:\n\n2, 6, 12, 20, 30, ___\n\nWhich number comes next?",
    option_a: "36",
    option_b: "40",
    option_c: "42",
    option_d: "44",
    correct_option: "C",
    explanation: "The differences are:\n\n6 - 2 = 4\n12 - 6 = 6\n20 - 12 = 8\n30 - 20 = 10\n\nThe differences increase by 2.\n\nNext difference = 12.\n\n30 + 12 = 42.\n\nTherefore the answer is 42."
  },
  {
    chapter_order: 1,
    question_order: 5,
    difficulty: "Reasoning",
    question_text: "A number is multiplied by 3 and then 5 is added. The result is 20. What is the original number?",
    option_a: "3",
    option_b: "5",
    option_c: "6",
    option_d: "7",
    correct_option: "B",
    explanation: "Let the number be x.\n\n3x + 5 = 20\n\nSubtract 5:\n\n3x = 15\n\nDivide by 3:\n\nx = 5\n\nTherefore the original number is 5."
  },

  // CHAPTER 2 — ALGEBRAIC THINKING
  {
    chapter_order: 2,
    question_order: 6,
    difficulty: "Foundation",
    question_text: "If x = 7, what is:\n\nx + 9",
    option_a: "14",
    option_b: "15",
    option_c: "16",
    option_d: "17",
    correct_option: "C",
    explanation: "x = 7.\n\nTherefore:\n\nx + 9 = 7 + 9 = 16.\n\nAnswer: 16."
  },
  {
    chapter_order: 2,
    question_order: 7,
    difficulty: "Foundation",
    question_text: "Which expression represents \"five more than a number x\"?",
    option_a: "5x",
    option_b: "x - 5",
    option_c: "x + 5",
    option_d: "5 - x",
    correct_option: "C",
    explanation: "\"Five more than x\" means add 5 to x.\n\nTherefore:\n\nx + 5\n\nis correct."
  },
  {
    chapter_order: 2,
    question_order: 8,
    difficulty: "Application",
    question_text: "Solve:\n\nx + 8 = 19",
    option_a: "9",
    option_b: "10",
    option_c: "11",
    option_d: "12",
    correct_option: "C",
    explanation: "x + 8 = 19.\n\nSubtract 8 from both sides:\n\nx = 19 - 8\n\nx = 11.\n\nTherefore the answer is 11."
  },
  {
    chapter_order: 2,
    question_order: 9,
    difficulty: "Application",
    question_text: "A notebook costs ₹20. If a student buys x notebooks, which expression represents the total cost?",
    option_a: "x + 20",
    option_b: "20x",
    option_c: "20 - x",
    option_d: "x/20",
    correct_option: "B",
    explanation: "One notebook costs ₹20.\n\nFor x notebooks:\n\nTotal cost = 20 × x\n\nTherefore:\n\n20x\n\nis correct."
  },
  {
    chapter_order: 2,
    question_order: 10,
    difficulty: "Reasoning",
    question_text: "An algebra machine follows this rule:\n\nInput → ×3 → +2 → Output\n\nIf the input is 6, what is the output?",
    option_a: "18",
    option_b: "20",
    option_c: "24",
    option_d: "26",
    correct_option: "B",
    explanation: "First multiply 6 by 3:\n\n6 × 3 = 18\n\nThen add 2:\n\n18 + 2 = 20\n\nTherefore the output is 20."
  },

  // CHAPTER 3 — RATIOS, PROPORTIONS AND PERCENTAGES
  {
    chapter_order: 3,
    question_order: 11,
    difficulty: "Foundation",
    question_text: "There are 2 red balls and 3 blue balls.\n\nWhat is the ratio of red balls to blue balls?",
    option_a: "2:3",
    option_b: "3:2",
    option_c: "2:5",
    option_d: "5:2",
    correct_option: "A",
    explanation: "Red balls = 2.\n\nBlue balls = 3.\n\nTherefore:\n\nRed : Blue = 2:3."
  },
  {
    chapter_order: 3,
    question_order: 12,
    difficulty: "Foundation",
    question_text: "Which ratio is equivalent to 3:4?",
    option_a: "6:8",
    option_b: "6:7",
    option_c: "9:10",
    option_d: "12:20",
    correct_option: "A",
    explanation: "Multiply both parts of 3:4 by 2:\n\n3 × 2 = 6\n\n4 × 2 = 8\n\nTherefore:\n\n3:4 = 6:8."
  },
  {
    chapter_order: 3,
    question_order: 13,
    difficulty: "Application",
    question_text: "A shirt costs ₹800. It is offered at a 25% discount.\n\nHow much is the discount?",
    option_a: "₹100",
    option_b: "₹150",
    option_c: "₹200",
    option_d: "₹250",
    correct_option: "C",
    explanation: "25% of ₹800:\n\n25/100 × 800 = 200\n\nTherefore the discount is ₹200."
  },
  {
    chapter_order: 3,
    question_order: 14,
    difficulty: "Application",
    question_text: "A map uses the scale:\n\n1 cm = 5 km.\n\nTwo towns are 7 cm apart on the map.\n\nWhat is their actual distance?",
    option_a: "12 km",
    option_b: "25 km",
    option_c: "30 km",
    option_d: "35 km",
    correct_option: "D",
    explanation: "1 cm represents 5 km.\n\n7 cm represents:\n\n7 × 5 = 35 km.\n\nTherefore the actual distance is 35 km."
  },
  {
    chapter_order: 3,
    question_order: 15,
    difficulty: "Reasoning",
    question_text: "A school's number of students increases from 400 to 460.\n\nWhat is the percentage increase?",
    option_a: "10%",
    option_b: "12%",
    option_c: "15%",
    option_d: "20%",
    correct_option: "C",
    explanation: "Increase:\n\n460 - 400 = 60\n\nPercentage increase:\n\n60/400 × 100 = 15%\n\nTherefore the percentage increase is 15%."
  },

  // CHAPTER 4 — GEOMETRY AND SPATIAL THINKING
  {
    chapter_order: 4,
    question_order: 16,
    difficulty: "Foundation",
    question_text: "A rectangle has length 10 cm and width 4 cm.\n\nWhat is its perimeter?",
    option_a: "14 cm",
    option_b: "20 cm",
    option_c: "28 cm",
    option_d: "40 cm",
    correct_option: "C",
    explanation: "Perimeter of rectangle:\n\n2 × (length + width)\n= 2 × (10 + 4)\n= 2 × 14\n= 28 cm."
  },
  {
    chapter_order: 4,
    question_order: 17,
    difficulty: "Foundation",
    question_text: "What is the area of a rectangle with length 8 cm and width 5 cm?",
    option_a: "13 cm²",
    option_b: "26 cm²",
    option_c: "40 cm²",
    option_d: "80 cm²",
    correct_option: "C",
    explanation: "Area:\n\nlength × width\n= 8 × 5\n= 40 cm²."
  },
  {
    chapter_order: 4,
    question_order: 18,
    difficulty: "Application",
    question_text: "Which angle is a right angle?",
    option_a: "45°",
    option_b: "60°",
    option_c: "90°",
    option_d: "120°",
    correct_option: "C",
    explanation: "A right angle measures exactly:\n\n90°"
  },
  {
    chapter_order: 4,
    question_order: 19,
    difficulty: "Reasoning",
    question_text: "A cuboid has:\n\nLength = 5 cm\nWidth = 3 cm\nHeight = 2 cm\n\nWhat is its volume?",
    option_a: "10 cm³",
    option_b: "20 cm³",
    option_c: "30 cm³",
    option_d: "40 cm³",
    correct_option: "C",
    explanation: "Volume of a cuboid:\n\nLength × Width × Height\n= 5 × 3 × 2\n= 30 cm³.\n\nTherefore the answer is 30 cm³."
  },
  {
    chapter_order: 4,
    question_order: 20,
    difficulty: "Reasoning",
    question_text: "A square has side length 6 cm.\n\nA student says its area is 24 cm² because the perimeter is 24 cm.\n\nIs the student's answer correct?",
    option_a: "Yes, because area and perimeter are always equal",
    option_b: "Yes, because 6 × 4 = 24",
    option_c: "No, the area is 36 cm²",
    option_d: "No, the area is 12 cm²",
    correct_option: "C",
    explanation: "The perimeter is:\n\n6 × 4 = 24 cm.\n\nBut area is:\n\n6 × 6 = 36 cm².\n\nPerimeter and area measure different things.\n\nTherefore the student's answer is incorrect.\n\nThe correct area is 36 cm²."
  },

  // CHAPTER 5 — GRAPHS AND MATHEMATICAL MODELS
  {
    chapter_order: 5,
    question_order: 21,
    difficulty: "Foundation",
    question_text: "Which axis is normally horizontal in a coordinate graph?",
    option_a: "x-axis",
    option_b: "y-axis",
    option_c: "z-axis",
    option_d: "vertical axis",
    correct_option: "A",
    explanation: "In the standard coordinate plane:\n\n• x-axis = horizontal\n• y-axis = vertical\n\nTherefore the answer is x-axis."
  },
  {
    chapter_order: 5,
    question_order: 22,
    difficulty: "Application",
    question_text: "A student records the number of books read:\n\nMonday = 2\nTuesday = 5\nWednesday = 4\nThursday = 7\n\nOn which day were the most books read?",
    option_a: "Monday",
    option_b: "Tuesday",
    option_c: "Wednesday",
    option_d: "Thursday",
    correct_option: "D",
    explanation: "Compare the values:\n\n2, 5, 4, 7\n\nThe highest value is 7.\n\nTherefore the student read the most books on Thursday."
  },
  {
    chapter_order: 5,
    question_order: 23,
    difficulty: "Application",
    question_text: "A car travels at 50 km/h for 3 hours.\n\nUsing:\n\nDistance = Speed × Time\n\nWhat distance does it travel?",
    option_a: "100 km",
    option_b: "150 km",
    option_c: "200 km",
    option_d: "250 km",
    correct_option: "B",
    explanation: "Distance:\n\n50 × 3 = 150 km.\n\nTherefore the car travels 150 km."
  },
  {
    chapter_order: 5,
    question_order: 24,
    difficulty: "Reasoning",
    question_text: "A graph shows the temperature:\n\n9 AM = 20°C\n12 PM = 26°C\n3 PM = 30°C\n6 PM = 24°C\n\nBetween which two recorded times was the temperature decrease?",
    option_a: "9 AM to 12 PM",
    option_b: "12 PM to 3 PM",
    option_c: "3 PM to 6 PM",
    option_d: "9 AM to 3 PM",
    correct_option: "C",
    explanation: "From 3 PM to 6 PM:\n\n30°C → 24°C\n\nThe temperature decreased by 6°C.\n\nTherefore the answer is 3 PM to 6 PM."
  },
  {
    chapter_order: 5,
    question_order: 25,
    difficulty: "Reasoning",
    question_text: "A mathematical model says:\n\nTotal Cost = 50 × Number of Items\n\nWhat is the total cost for 8 items?",
    option_a: "₹300",
    option_b: "₹350",
    option_c: "₹400",
    option_d: "₹450",
    correct_option: "C",
    explanation: "Total Cost = 50 × 8\n\n= ₹400.\n\nTherefore the answer is ₹400."
  },

  // CHAPTER 6 — MATHEMATICAL PROBLEM SOLVING
  {
    chapter_order: 6,
    question_order: 26,
    difficulty: "Foundation",
    question_text: "A student has ₹500 and spends ₹175 on books.\n\nHow much money remains?",
    option_a: "₹275",
    option_b: "₹300",
    option_c: "₹325",
    option_d: "₹350",
    correct_option: "C",
    explanation: "Money remaining:\n\n500 - 175 = ₹325.\n\nTherefore the answer is ₹325."
  },
  {
    chapter_order: 6,
    question_order: 27,
    difficulty: "Application",
    question_text: "A rectangular garden is 12 m long and 8 m wide.\n\nA student wants to place a fence around the entire garden.\n\nHow many metres of fencing are needed?",
    option_a: "20 m",
    option_b: "32 m",
    option_c: "40 m",
    option_d: "96 m",
    correct_option: "C",
    explanation: "Fencing around the garden means finding the perimeter.\n\nPerimeter:\n\n2 × (12 + 8)\n= 2 × 20\n= 40 m.\n\nTherefore 40 m of fencing is needed."
  },
  {
    chapter_order: 6,
    question_order: 28,
    difficulty: "Challenge",
    question_text: "A school has 240 students.\n\n25% of them participate in a science activity.\n\nOf those participating students, 40% are girls.\n\nHow many girls participate?",
    option_a: "20",
    option_b: "24",
    option_c: "30",
    option_d: "40",
    correct_option: "B",
    explanation: "First find 25% of 240:\n\n25/100 × 240 = 60\n\nSo 60 students participate.\n\nNow find 40% of 60:\n\n40/100 × 60 = 24\n\nTherefore 24 girls participate."
  },
  {
    chapter_order: 6,
    question_order: 29,
    difficulty: "Challenge",
    question_text: "A number follows this pattern:\n\n3, 7, 15, 31, ___\n\nEach number is produced using the same rule.\n\nWhat is the next number?",
    option_a: "47",
    option_b: "55",
    option_c: "63",
    option_d: "65",
    correct_option: "C",
    explanation: "Observe:\n\n3 × 2 + 1 = 7\n7 × 2 + 1 = 15\n15 × 2 + 1 = 31\n\nTherefore:\n\n31 × 2 + 1 = 63\n\nThe next number is 63."
  },
  {
    chapter_order: 6,
    question_order: 30,
    difficulty: "Challenge",
    question_text: "A student wants to buy notebooks.\n\nEach notebook costs ₹35.\n\nThe student has ₹300.\n\nWhat is the greatest number of notebooks the student can buy without exceeding ₹300?",
    option_a: "7",
    option_b: "8",
    option_c: "9",
    option_d: "10",
    correct_option: "B",
    explanation: "Calculate:\n\n35 × 8 = ₹280\n35 × 9 = ₹315\n\n₹315 is more than ₹300.\n\nTherefore the student can buy a maximum of 8 notebooks."
  }
];

async function run() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    console.log("1. Creating IIT Mock Questions and Attempts tables...");
    await client.query(`
      CREATE TABLE IF NOT EXISTS iit_mock_questions (
        id SERIAL PRIMARY KEY,
        module_id INT NOT NULL REFERENCES iit_modules(id) ON DELETE CASCADE,
        chapter_order INT NOT NULL,
        question_order INT NOT NULL,
        difficulty VARCHAR(50) NOT NULL,
        question_text TEXT NOT NULL,
        option_a TEXT NOT NULL,
        option_b TEXT NOT NULL,
        option_c TEXT NOT NULL,
        option_d TEXT NOT NULL,
        correct_option VARCHAR(5) NOT NULL,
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

    // Get Module 2 id
    const modRes = await client.query("SELECT id FROM iit_modules WHERE sequence_order = 2");
    if (modRes.rows.length === 0) {
      throw new Error("Module 2 does not exist in iit_modules table!");
    }
    const module2Id = modRes.rows[0].id;
    console.log("Found Module 2 with id:", module2Id);

    console.log("2. Seeding 30 exact questions for Module 2...");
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
        module2Id,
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
    const countRes = await client.query("SELECT COUNT(*)::int as count FROM iit_mock_questions WHERE module_id = $1", [module2Id]);
    console.log(`Successfully seeded ${countRes.rows[0].count} questions for Module 2!`);

    await client.query('COMMIT');
    console.log("Migration & seeding committed successfully.");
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
