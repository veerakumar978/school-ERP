const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://postgres:postgres@localhost:5432/school_erp"
});

const QUESTIONS = [
  // ==========================================
  // CHAPTER 1 — WHAT IS MATTER? (Questions 1-6)
  // ==========================================
  {
    chapter_order: 1,
    question_order: 1,
    difficulty: "Foundation",
    question_text: "Which statement best describes matter?",
    option_a: "Anything that produces light",
    option_b: "Anything that has mass and occupies space",
    option_c: "Anything that can move",
    option_d: "Anything that can be seen",
    correct_option: "B",
    explanation: "Matter is anything that:\n\n- has mass\n- occupies space\n\nFor example, a book, water and air are all matter.\n\nSomething does not have to be visible to be matter.\n\nAir occupies space and has mass even though we cannot normally see it.\n\nTherefore, B is correct."
  },
  {
    chapter_order: 1,
    question_order: 2,
    difficulty: "Foundation",
    question_text: "Which of the following is a liquid?",
    option_a: "Ice",
    option_b: "Water",
    option_c: "Water vapour",
    option_d: "Oxygen gas",
    correct_option: "B",
    explanation: "Water in its ordinary liquid state:\n\n- has a definite volume\n- takes the shape of its container\n\nIce is solid, while water vapour and oxygen are gases.\n\nTherefore, water is the correct answer."
  },
  {
    chapter_order: 1,
    question_order: 3,
    difficulty: "Application",
    question_text: "Why does a liquid take the shape of its container?",
    option_a: "Its particles are completely fixed in position",
    option_b: "Its particles can move past one another",
    option_c: "Its particles do not move at all",
    option_d: "Its particles disappear inside the container",
    correct_option: "B",
    explanation: "Liquid particles are close together, but they can move past one another.\n\nBecause of this movement, a liquid can flow and take the shape of its container.\n\nTherefore, B is correct."
  },
  {
    chapter_order: 1,
    question_order: 4,
    difficulty: "Application",
    question_text: "What generally happens to the movement of particles when a substance is heated?",
    option_a: "The particles generally move faster",
    option_b: "The particles stop moving",
    option_c: "The particles disappear",
    option_d: "The particles become completely fixed",
    correct_option: "A",
    explanation: "Heating gives particles more energy.\n\nAs a result, their movement generally increases.\n\nTherefore, when a substance is heated, its particles generally move faster."
  },
  {
    chapter_order: 1,
    question_order: 5,
    difficulty: "Reasoning",
    question_text: "A glass contains ice. The ice is heated and becomes liquid water.\n\nWhat type of change is this?",
    option_a: "Chemical change",
    option_b: "Physical change",
    option_c: "Formation of a new element",
    option_d: "Formation of a new compound",
    correct_option: "B",
    explanation: "Ice and liquid water are the same substance: water.\n\nOnly the physical state has changed:\n\nSolid → Liquid\n\nNo completely new substance has been formed.\n\nTherefore, it is a physical change."
  },
  {
    chapter_order: 1,
    question_order: 6,
    difficulty: "Application",
    question_text: "A mixture contains sand and water.\n\nWhich method is most suitable for separating the sand from the water?",
    option_a: "Filtration",
    option_b: "Melting",
    option_c: "Freezing",
    option_d: "Condensation",
    correct_option: "A",
    explanation: "Sand is a solid that does not dissolve in water.\n\nFiltration allows the water to pass through while the sand is trapped by the filter.\n\nTherefore, filtration is the suitable method."
  },

  // ==========================================
  // CHAPTER 2 — ATOMS AND ELEMENTS (Questions 7-12)
  // ==========================================
  {
    chapter_order: 2,
    question_order: 7,
    difficulty: "Foundation",
    question_text: "What is an atom?",
    option_a: "A large visible object",
    option_b: "A very small unit of an element",
    option_c: "A type of chemical reaction",
    option_d: "A type of mixture",
    correct_option: "B",
    explanation: "An atom is a very small unit of an element.\n\nMatter is made from extremely tiny particles, and atoms are the basic units that make up elements.\n\nTherefore, B is correct."
  },
  {
    chapter_order: 2,
    question_order: 8,
    difficulty: "Foundation",
    question_text: "Which particle has a positive electrical charge?",
    option_a: "Electron",
    option_b: "Neutron",
    option_c: "Proton",
    option_d: "Molecule",
    correct_option: "C",
    explanation: "A proton has a positive charge.\n\nElectron → negative\nNeutron → no electrical charge\n\nTherefore, the correct answer is proton."
  },
  {
    chapter_order: 2,
    question_order: 9,
    difficulty: "Foundation",
    question_text: "Where are protons and neutrons mainly found in an atom?",
    option_a: "In the nucleus",
    option_b: "Outside the atom",
    option_c: "Inside the electrons",
    option_d: "In the space between atoms",
    correct_option: "A",
    explanation: "The nucleus is the central region of an atom.\n\nIt contains:\n- protons\n- neutrons\n\nElectrons are found around the nucleus.\n\nTherefore, A is correct."
  },
  {
    chapter_order: 2,
    question_order: 10,
    difficulty: "Application",
    question_text: "An atom has 6 protons.\n\nWhat is its atomic number?",
    option_a: "3",
    option_b: "6",
    option_c: "8",
    option_d: "12",
    correct_option: "B",
    explanation: "Atomic number is equal to the number of protons in an atom.\n\nThe atom has 6 protons.\n\nTherefore:\n\nAtomic number = 6."
  },
  {
    chapter_order: 2,
    question_order: 11,
    difficulty: "Application",
    question_text: "An atom contains 8 protons and 8 neutrons.\n\nWhat is its mass number?",
    option_a: "8",
    option_b: "16",
    option_c: "24",
    option_d: "64",
    correct_option: "B",
    explanation: "Mass number:\n\nProtons + Neutrons\n= 8 + 8\n= 16\n\nTherefore, the mass number is 16."
  },
  {
    chapter_order: 2,
    question_order: 12,
    difficulty: "Reasoning",
    question_text: "Which statement correctly distinguishes an element from a compound?",
    option_a: "An element contains only one type of atom, while a compound contains different elements chemically combined",
    option_b: "An element always exists as a solid, while a compound always exists as a liquid",
    option_c: "An element cannot contain atoms, while a compound can",
    option_d: "An element is always visible, while a compound is invisible",
    correct_option: "A",
    explanation: "An element contains only one type of atom.\n\nExample:\nOxygen → O₂\n\nA compound contains atoms of different elements chemically combined.\n\nExample:\nWater → H₂O\n\nTherefore, A is correct."
  },

  // ==========================================
  // CHAPTER 3 — PERIODIC TABLE THINKING (Questions 13-18)
  // ==========================================
  {
    chapter_order: 3,
    question_order: 13,
    difficulty: "Foundation",
    question_text: "Why is the periodic table useful?",
    option_a: "It organizes elements and helps us study their patterns",
    option_b: "It shows only elements used in schools",
    option_c: "It contains only metals",
    option_d: "It is used only to calculate temperature",
    correct_option: "A",
    explanation: "The periodic table organizes elements systematically.\n\nIt helps scientists and students:\n- identify elements\n- compare elements\n- recognize patterns\n- understand similarities\n\nTherefore, A is correct."
  },
  {
    chapter_order: 3,
    question_order: 14,
    difficulty: "Foundation",
    question_text: "What does the atomic number of an element tell us?",
    option_a: "Number of neutrons only",
    option_b: "Number of protons",
    option_c: "Number of molecules",
    option_d: "Number of compounds",
    correct_option: "B",
    explanation: "Atomic number is defined by the number of protons in the nucleus.\n\nFor example:\nCarbon has 6 protons.\n\nTherefore:\nAtomic number of carbon = 6."
  },
  {
    chapter_order: 3,
    question_order: 15,
    difficulty: "Foundation",
    question_text: "What are the horizontal rows of the periodic table called?",
    option_a: "Groups",
    option_b: "Periods",
    option_c: "Families",
    option_d: "Blocks",
    correct_option: "B",
    explanation: "The horizontal rows of the periodic table are called periods.\n\nThe vertical columns are called groups.\n\nTherefore, B is correct."
  },
  {
    chapter_order: 3,
    question_order: 16,
    difficulty: "Foundation",
    question_text: "What are the vertical columns of the periodic table called?",
    option_a: "Periods",
    option_b: "Groups",
    option_c: "Layers",
    option_d: "Rows",
    correct_option: "B",
    explanation: "Vertical columns are called groups.\n\nElements in the same group often show similarities in chemical behavior.\n\nTherefore, B is correct."
  },
  {
    chapter_order: 3,
    question_order: 17,
    difficulty: "Application",
    question_text: "Which of the following is a metal?",
    option_a: "Oxygen",
    option_b: "Copper",
    option_c: "Chlorine",
    option_d: "Neon",
    correct_option: "B",
    explanation: "Copper is a metal.\n\nIt is widely used in electrical wires because it conducts electricity well.\n\nOxygen and chlorine are non-metals, while neon is a noble gas.\n\nTherefore, copper is correct."
  },
  {
    chapter_order: 3,
    question_order: 18,
    difficulty: "Reasoning",
    question_text: "Two elements are located in the same group of the periodic table.\n\nWhy might they show some similar chemical properties?",
    option_a: "They have exactly the same atomic number",
    option_b: "Elements in the same group can have related patterns in their outer electrons",
    option_c: "They must have the same mass",
    option_d: "They must be the same element",
    correct_option: "B",
    explanation: "Elements in the same group often have related outer-electron arrangements.\n\nThese arrangements contribute to similar chemical behavior.\n\nThey are still different elements because they have different atomic numbers.\n\nTherefore, B is correct."
  },

  // ==========================================
  // CHAPTER 4 — CHEMICAL REACTIONS (Questions 19-24)
  // ==========================================
  {
    chapter_order: 4,
    question_order: 19,
    difficulty: "Foundation",
    question_text: "What is a chemical reaction?",
    option_a: "A process in which substances change into new substances",
    option_b: "A process where an object only changes position",
    option_c: "A process where a liquid changes shape",
    option_d: "A process where an object is measured",
    correct_option: "A",
    explanation: "In a chemical reaction, substances change and new substances are formed.\n\nFor example:\nIron + oxygen + water → rust\n\nTherefore, A is correct."
  },
  {
    chapter_order: 4,
    question_order: 20,
    difficulty: "Foundation",
    question_text: "In a chemical reaction, what are the starting substances called?",
    option_a: "Products",
    option_b: "Reactants",
    option_c: "Indicators",
    option_d: "Mixtures",
    correct_option: "B",
    explanation: "The substances present at the beginning of a chemical reaction are called reactants.\n\nThe substances formed after the reaction are called products.\n\nTherefore, B is correct."
  },
  {
    chapter_order: 4,
    question_order: 21,
    difficulty: "Application",
    question_text: "Which of the following is most clearly a chemical change?",
    option_a: "Cutting paper",
    option_b: "Melting ice",
    option_c: "Iron rusting",
    option_d: "Breaking a pencil",
    correct_option: "C",
    explanation: "When iron rusts, a new substance called rust forms.\n\nTherefore, rusting is a chemical change.\n\nCutting paper, melting ice and breaking a pencil mainly change physical form."
  },
  {
    chapter_order: 4,
    question_order: 22,
    difficulty: "Application",
    question_text: "A candle burns and produces heat and light.\n\nWhat type of process is burning?",
    option_a: "Physical change",
    option_b: "Chemical reaction",
    option_c: "Freezing",
    option_d: "Condensation",
    correct_option: "B",
    explanation: "Burning is a chemical reaction.\n\nThe material reacts with oxygen and new substances are formed while energy is released as heat and often light.\n\nTherefore, B is correct."
  },
  {
    chapter_order: 4,
    question_order: 23,
    difficulty: "Reasoning",
    question_text: "Why is the particle model useful when explaining a chemical reaction?",
    option_a: "It shows how atoms can be rearranged into new combinations",
    option_b: "It shows that atoms disappear completely",
    option_c: "It proves that matter has no particles",
    option_d: "It shows that only temperature changes",
    correct_option: "A",
    explanation: "During an ordinary chemical reaction, atoms are rearranged into new combinations.\n\nThe atoms present before the reaction are reorganized to form the products.\n\nTherefore, the particle model helps us visualize this rearrangement."
  },
  {
    chapter_order: 4,
    question_order: 24,
    difficulty: "Application",
    question_text: "A student notices bubbles forming, a color change and a temperature change when two substances react.\n\nWhat could these observations indicate?",
    option_a: "A chemical reaction may have occurred",
    option_b: "The substances definitely became gases only",
    option_c: "The substances became elements",
    option_d: "No change occurred",
    correct_option: "A",
    explanation: "Gas formation, color change and temperature change can be clues that a chemical reaction has occurred.\n\nThey suggest that the substances may have changed into new substances.\n\nTherefore, A is correct."
  },

  // ==========================================
  // CHAPTER 5 — ACIDS, BASES AND EVERYDAY CHEMISTRY (Questions 25-30)
  // ==========================================
  {
    chapter_order: 5,
    question_order: 25,
    difficulty: "Foundation",
    question_text: "Which of the following is commonly acidic?",
    option_a: "Lemon juice",
    option_b: "Soap solution",
    option_c: "Baking soda solution",
    option_d: "Pure water",
    correct_option: "A",
    explanation: "Lemon juice contains citric acid and is acidic.\n\nSoap and baking soda solutions are commonly basic.\n\nPure water is approximately neutral.\n\nTherefore, lemon juice is correct."
  },
  {
    chapter_order: 5,
    question_order: 26,
    difficulty: "Foundation",
    question_text: "What does an indicator help us determine?",
    option_a: "Whether a solution is acidic or basic",
    option_b: "The mass of a solid",
    option_c: "The speed of a moving object",
    option_d: "The length of a table",
    correct_option: "A",
    explanation: "Indicators change color depending on whether a solution is acidic or basic.\n\nFor example, litmus can be used to distinguish acids and bases.\n\nTherefore, A is correct."
  },
  {
    chapter_order: 5,
    question_order: 27,
    difficulty: "Foundation",
    question_text: "What does a pH value of 7 generally indicate?",
    option_a: "Strongly acidic",
    option_b: "Neutral",
    option_c: "Basic",
    option_d: "Metallic",
    correct_option: "B",
    explanation: "On the basic pH scale:\n\nBelow 7 → acidic\nAround 7 → neutral\nAbove 7 → basic\n\nTherefore, pH 7 generally indicates a neutral solution."
  },
  {
    chapter_order: 5,
    question_order: 28,
    difficulty: "Application",
    question_text: "A solution has a pH of 3.\n\nHow would you classify it?",
    option_a: "Acidic",
    option_b: "Neutral",
    option_c: "Basic",
    option_d: "Metallic",
    correct_option: "A",
    explanation: "A pH below 7 indicates an acidic solution.\n\nSince 3 < 7, the solution is acidic."
  },
  {
    chapter_order: 5,
    question_order: 29,
    difficulty: "Application",
    question_text: "A solution has a pH of 10.\n\nHow would you classify it?",
    option_a: "Acidic",
    option_b: "Neutral",
    option_c: "Basic",
    option_d: "It cannot be classified",
    correct_option: "C",
    explanation: "A pH above 7 indicates a basic solution.\n\nSince 10 > 7, the solution is basic.\n\nTherefore, C is correct."
  },
  {
    chapter_order: 5,
    question_order: 30,
    difficulty: "Reasoning",
    question_text: "What is neutralization?",
    option_a: "A process in which an acid and a base react and reduce each other's acidic/basic character",
    option_b: "A process in which water freezes",
    option_c: "A process in which a metal melts",
    option_d: "A process in which an element becomes a mixture",
    correct_option: "A",
    explanation: "Neutralization occurs when an acid reacts with a base.\n\nThe reaction reduces the acidic or basic character of the substances.\n\nA familiar example is an antacid helping neutralize some excess stomach acid.\n\nTherefore, A is correct."
  }
];

async function run() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    console.log("1. Finding Module 4 (Chemistry Thinking)...");
    const modRes = await client.query("SELECT id FROM iit_modules WHERE sequence_order = 4");
    if (modRes.rows.length === 0) {
      throw new Error("Module 4 does not exist in iit_modules table!");
    }
    const module4Id = modRes.rows[0].id;
    console.log("Found Module 4 with id:", module4Id);

    console.log("2. Ensuring tables iit_mock_questions & iit_mock_attempts exist...");
    await client.query(`
      CREATE TABLE IF NOT EXISTS iit_mock_questions (
        id SERIAL PRIMARY KEY,
        module_id INT NOT NULL REFERENCES iit_modules(id) ON DELETE CASCADE,
        chapter_order INT NOT NULL,
        question_order INT NOT NULL,
        difficulty VARCHAR(50) DEFAULT 'Foundation',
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

    console.log("3. Seeding 30 exact questions for Module 4 (Chemistry Thinking)...");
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
        module4Id,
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
    const countRes = await client.query("SELECT COUNT(*)::int as count FROM iit_mock_questions WHERE module_id = $1", [module4Id]);
    console.log(`Successfully seeded ${countRes.rows[0].count} questions for Module 4!`);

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
