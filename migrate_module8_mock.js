// migrate_module8_mock.js
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://postgres:postgres@localhost:5432/school_erp"
});

const QUESTIONS = [
  // ==================================================
  // CHAPTER 1 — MATHEMATICAL ENGINEER (Questions 1–5)
  // ==================================================
  {
    chapter_order: 1,
    question_order: 1,
    difficulty: "Easy",
    question_text: "A school wants to create a rectangular garden that is 12 m long and 8 m wide.\n\nWhat is the area of the garden?",
    option_a: "20 m²",
    option_b: "40 m²",
    option_c: "96 m²",
    option_d: "192 m²",
    correct_option: "C",
    explanation: "Area of a rectangle = length × width.\n\n12 × 8 = 96 m².\n\nTherefore, the garden area is 96 m²."
  },
  {
    chapter_order: 1,
    question_order: 2,
    difficulty: "Easy-Medium",
    question_text: "A machine records the following number of items processed:\n\n5, 10, 15, 20, ___\n\nIf the same pattern continues, what is the next number?",
    option_a: "22",
    option_b: "24",
    option_c: "25",
    option_d: "30",
    correct_option: "C",
    explanation: "The number increases by 5 each time:\n\n5 → 10 → 15 → 20 → 25\n\nTherefore, the next number is 25."
  },
  {
    chapter_order: 1,
    question_order: 3,
    difficulty: "Medium",
    question_text: "A mathematical machine takes a number, multiplies it by 3 and then adds 2.\n\nThe final output is 17.\n\nWhat number was entered?",
    option_a: "4",
    option_b: "5",
    option_c: "6",
    option_d: "7",
    correct_option: "B",
    explanation: "Let the original number be x.\n\n3x + 2 = 17\n\n3x = 15\n\nx = 5\n\nTherefore, the original number was 5."
  },
  {
    chapter_order: 1,
    question_order: 4,
    difficulty: "Medium",
    question_text: "A model bridge uses 2 support pieces for every 5 structural pieces.\n\nIf the bridge uses 20 structural pieces, how many support pieces are needed?",
    option_a: "4",
    option_b: "6",
    option_c: "8",
    option_d: "10",
    correct_option: "C",
    explanation: "The ratio is:\n\n2 support pieces : 5 structural pieces\n\n20 structural pieces is 4 times 5.\n\nTherefore:\n\n2 × 4 = 8\n\nSo 8 support pieces are needed."
  },
  {
    chapter_order: 1,
    question_order: 5,
    difficulty: "Easy-Medium",
    question_text: "A school records water consumption:\n\nMonday: 400 L\nTuesday: 350 L\nWednesday: 500 L\nThursday: 450 L\nFriday: 300 L\n\nOn which day was water consumption highest?",
    option_a: "Monday",
    option_b: "Tuesday",
    option_c: "Wednesday",
    option_d: "Friday",
    correct_option: "C",
    explanation: "Compare the values.\n\nThe highest value is 500 L on Wednesday.\n\nTherefore, Wednesday had the highest consumption."
  },

  // ==================================================
  // CHAPTER 2 — PHYSICS ENGINEER (Questions 6–10)
  // ==================================================
  {
    chapter_order: 2,
    question_order: 6,
    difficulty: "Easy",
    question_text: "Which unit is most suitable for measuring the length of a classroom?",
    option_a: "Millimetre",
    option_b: "Metre",
    option_c: "Kilometre",
    option_d: "Gram",
    correct_option: "B",
    explanation: "A classroom is usually several metres long.\n\nTherefore, metre is the most suitable unit."
  },
  {
    chapter_order: 2,
    question_order: 7,
    difficulty: "Easy-Medium",
    question_text: "A bicycle travels 60 metres in 10 seconds.\n\nWhat is its speed?",
    option_a: "5 m/s",
    option_b: "6 m/s",
    option_c: "10 m/s",
    option_d: "60 m/s",
    correct_option: "B",
    explanation: "Speed = distance ÷ time.\n\n60 ÷ 10 = 6 m/s.\n\nTherefore, the bicycle's speed is 6 m/s."
  },
  {
    chapter_order: 2,
    question_order: 8,
    difficulty: "Easy",
    question_text: "A football is lying still. A student kicks it and the football begins moving.\n\nWhat caused the change in the football's motion?",
    option_a: "Light",
    option_b: "Force",
    option_c: "Temperature",
    option_d: "Sound",
    correct_option: "B",
    explanation: "The student's kick applies a force to the football.\n\nA force can change the motion of an object."
  },
  {
    chapter_order: 2,
    question_order: 9,
    difficulty: "Medium",
    question_text: "A student builds a circuit using a battery, wires, a switch and a bulb.\n\nThe bulb does not glow because the switch is open.\n\nWhat should the student do?",
    option_a: "Remove the battery",
    option_b: "Open the circuit further",
    option_c: "Close the switch",
    option_d: "Remove the bulb",
    correct_option: "C",
    explanation: "An open switch creates a break in the circuit.\n\nClosing the switch completes the circuit and allows current to flow through the bulb."
  },
  {
    chapter_order: 2,
    question_order: 10,
    difficulty: "Medium",
    question_text: "Two students move the same box through the same distance.\n\nStudent A takes 10 seconds.\n\nStudent B takes 5 seconds.\n\nWhich statement is correct?",
    option_a: "Student A completes the work faster",
    option_b: "Student B completes the task faster",
    option_c: "Both take the same time",
    option_d: "Neither performs work",
    correct_option: "B",
    explanation: "Both move the same object through the same distance, but Student B takes less time.\n\nTherefore, Student B completes the task faster.\n\nThis introduces the basic engineering idea of power: how quickly work is done."
  },

  // ==================================================
  // CHAPTER 3 — CHEMISTRY DETECTIVE (Questions 11–15)
  // ==================================================
  {
    chapter_order: 3,
    question_order: 11,
    difficulty: "Easy",
    question_text: "Which statement best describes a liquid?",
    option_a: "It has a fixed shape and fixed volume",
    option_b: "It has a fixed volume but takes the shape of its container",
    option_c: "It has no particles",
    option_d: "It always fills the entire space available",
    correct_option: "B",
    explanation: "A liquid has a definite volume but does not have a fixed shape.\n\nIt takes the shape of its container."
  },
  {
    chapter_order: 3,
    question_order: 12,
    difficulty: "Easy-Medium",
    question_text: "An atom has 6 protons.\n\nWhat is its atomic number?",
    option_a: "3",
    option_b: "6",
    option_c: "12",
    option_d: "18",
    correct_option: "B",
    explanation: "Atomic number is determined by the number of protons.\n\nThe atom has 6 protons.\n\nTherefore, its atomic number is 6."
  },
  {
    chapter_order: 3,
    question_order: 13,
    difficulty: "Medium",
    question_text: "Element A has 8 protons.\n\nElement B has 8 protons.\n\nWhat can we conclude?",
    option_a: "They must be different elements",
    option_b: "They are the same element",
    option_c: "One must be a compound",
    option_d: "Nothing can be said about their elements",
    correct_option: "B",
    explanation: "The identity of an element is determined by its number of protons.\n\nBoth have 8 protons, so they represent the same element."
  },
  {
    chapter_order: 3,
    question_order: 14,
    difficulty: "Easy-Medium",
    question_text: "A bicycle left outside develops rust on its iron surface.\n\nWhy is rusting considered a chemical change?",
    option_a: "The bicycle becomes colder",
    option_b: "A new substance is formed",
    option_c: "The bicycle changes its position",
    option_d: "The metal becomes invisible",
    correct_option: "B",
    explanation: "Rusting produces a new substance through a chemical reaction.\n\nTherefore, it is a chemical change."
  },
  {
    chapter_order: 3,
    question_order: 15,
    difficulty: "Medium",
    question_text: "A mystery liquid turns an indicator red and has a pH of 3.\n\nWhat is the most reasonable conclusion?",
    option_a: "It is acidic",
    option_b: "It is neutral",
    option_c: "It is basic",
    option_d: "It contains no matter",
    correct_option: "A",
    explanation: "A pH of 3 is acidic.\n\nThe indicator result also supports an acidic classification.\n\nTherefore, the liquid is acidic."
  },

  // ==================================================
  // CHAPTER 4 — DATA DETECTIVE (Questions 16–20)
  // ==================================================
  {
    chapter_order: 4,
    question_order: 16,
    difficulty: "Easy",
    question_text: "A school records the number of students using the library:\n\nMonday: 25\nTuesday: 30\nWednesday: 20\nThursday: 35\nFriday: 28\n\nWhich day had the highest library usage?",
    option_a: "Monday",
    option_b: "Tuesday",
    option_c: "Thursday",
    option_d: "Friday",
    correct_option: "C",
    explanation: "The highest value is 35.\n\nTherefore, Thursday had the highest library usage."
  },
  {
    chapter_order: 4,
    question_order: 17,
    difficulty: "Easy-Medium",
    question_text: "A classroom used 120 units of electricity in Week 1 and 95 units in Week 2.\n\nHow much did usage decrease?",
    option_a: "15 units",
    option_b: "20 units",
    option_c: "25 units",
    option_d: "30 units",
    correct_option: "C",
    explanation: "120 − 95 = 25.\n\nTherefore, electricity usage decreased by 25 units."
  },
  {
    chapter_order: 4,
    question_order: 18,
    difficulty: "Medium",
    question_text: "A sensor records:\n\n12, 13, 11, 14, 12, 45, 13\n\nWhich value should be investigated because it is very different from the others?",
    option_a: "11",
    option_b: "12",
    option_c: "14",
    option_d: "45",
    correct_option: "D",
    explanation: "Most readings are between 11 and 14.\n\nThe value 45 is much higher than the others.\n\nTherefore, it should be investigated as an unusual reading."
  },
  {
    chapter_order: 4,
    question_order: 19,
    difficulty: "Medium",
    question_text: "A school notices that one classroom uses more electricity than another.\n\nWhich statement is the most scientifically careful?",
    option_a: "The students in that classroom are definitely careless",
    option_b: "The classroom must have a broken electrical system",
    option_c: "The data shows higher usage, but more information is needed to know why",
    option_d: "The classroom should immediately be closed",
    correct_option: "C",
    explanation: "The data supports the observation that electricity usage is higher.\n\nHowever, it does not by itself prove the reason.\n\nMore information is needed."
  },
  {
    chapter_order: 4,
    question_order: 20,
    difficulty: "Easy-Medium",
    question_text: "A student wants to analyze school water-use data.\n\nWhich sequence is most appropriate?",
    option_a: "Make a decision → collect data → inspect data",
    option_b: "Collect data → organize data → analyze data → make a decision",
    option_c: "Make a decision → delete data → collect data",
    option_d: "Analyze data → collect data → organize data",
    correct_option: "B",
    explanation: "A sensible data process is:\n\nCollect → Organize → Analyze → Decide.\n\nThis gives the student evidence before making a decision."
  },

  // ==================================================
  // CHAPTER 5 — ENGINEERING DESIGN (Questions 21–25)
  // ==================================================
  {
    chapter_order: 5,
    question_order: 21,
    difficulty: "Easy",
    question_text: "What should an engineer generally do first when solving a new real-world problem?",
    option_a: "Build the final product immediately",
    option_b: "Understand and define the problem",
    option_c: "Ignore requirements",
    option_d: "Choose the most expensive component",
    correct_option: "B",
    explanation: "Engineers first need to understand the problem.\n\nThey can then identify requirements, constraints and possible solutions."
  },
  {
    chapter_order: 5,
    question_order: 22,
    difficulty: "Easy-Medium",
    question_text: "A school wants a smart classroom system that automatically turns lights on when the room is occupied.\n\nWhich is a requirement of the system?",
    option_a: "The classroom wall must be blue",
    option_b: "The system should detect occupancy and control the lights",
    option_c: "The system must use the most expensive sensor",
    option_d: "The system must have five screens",
    correct_option: "B",
    explanation: "A requirement describes something the solution needs to accomplish.\n\nDetecting occupancy and controlling the lights is directly related to the problem."
  },
  {
    chapter_order: 5,
    question_order: 23,
    difficulty: "Easy",
    question_text: "An engineering team has only ₹5,000 available to build a prototype.\n\nThe ₹5,000 limit is an example of:",
    option_a: "Requirement",
    option_b: "Constraint",
    option_c: "Sensor",
    option_d: "Algorithm",
    correct_option: "B",
    explanation: "A constraint is a limitation that the design must work within.\n\nHere, the budget limits how much can be spent."
  },
  {
    chapter_order: 5,
    question_order: 24,
    difficulty: "Medium",
    question_text: "A smart garden uses a soil-moisture sensor.\n\nThe system is programmed:\n\nIF soil is dry → pump ON\n\nIF soil is sufficiently wet → pump OFF\n\nWhat is the sensor doing?",
    option_a: "Detecting the condition of the soil",
    option_b: "Physically moving the water",
    option_c: "Supplying electrical power",
    option_d: "Replacing the pump",
    correct_option: "A",
    explanation: "The sensor collects information about the soil condition.\n\nThe controller can then use that information to decide what action should happen.\n\nThe pump performs the physical action."
  },
  {
    chapter_order: 5,
    question_order: 25,
    difficulty: "Medium",
    question_text: "An engineering team has two possible designs.\n\nDesign A:\nLow cost, but uses more electricity.\n\nDesign B:\nHigher cost, but uses less electricity.\n\nThe school wants to minimize electricity use and has enough budget for either design.\n\nWhich design is more suitable?",
    option_a: "Design A because it is cheaper",
    option_b: "Design B because lower electricity use is the stated priority",
    option_c: "Neither design can be considered",
    option_d: "Always choose the cheapest design",
    correct_option: "B",
    explanation: "The best design depends on the stated requirements and constraints.\n\nHere, reducing electricity use is the priority and the school can afford either design.\n\nTherefore, Design B better satisfies the stated goal."
  },

  // ==================================================
  // CHAPTER 6 — MIXED IIT CHALLENGE (Questions 26–30)
  // ==================================================
  {
    chapter_order: 6,
    question_order: 26,
    difficulty: "Medium",
    question_text: "A school garden is 10 m long and 6 m wide.\n\nA sensor-based irrigation system records that the garden uses 120 litres of water per day.\n\nThe school wants to compare water usage between two gardens.\n\nGarden A:\nArea = 60 m²\nWater use = 120 L/day\n\nGarden B:\nArea = 40 m²\nWater use = 100 L/day\n\nWhich garden uses more water per square metre?",
    option_a: "Garden A",
    option_b: "Garden B",
    option_c: "Both use exactly the same amount per square metre",
    option_d: "There is not enough information",
    correct_option: "B",
    explanation: "Garden A:\n\n120 ÷ 60 = 2 L/m²\n\nGarden B:\n\n100 ÷ 40 = 2.5 L/m²\n\nGarden B uses more water per square metre."
  },
  {
    chapter_order: 6,
    question_order: 27,
    difficulty: "Medium",
    question_text: "A smart classroom wants to switch its lights off when enough natural light is available.\n\nWhich sequence best describes the system?",
    option_a: "Light sensor → controller → decision → lights",
    option_b: "Lights → sensor → battery → classroom",
    option_c: "Controller → wall → sensor → students",
    option_d: "Battery → students → sensor → decision",
    correct_option: "A",
    explanation: "The light sensor detects the environment.\n\nThe controller processes the information and makes a decision.\n\nThe lights then respond to the decision.\n\nThis follows:\n\nSensor → Processing → Action."
  },
  {
    chapter_order: 6,
    question_order: 28,
    difficulty: "Medium",
    question_text: "A student tests three liquids.\n\nLiquid A:\npH 3\n\nLiquid B:\npH 7\n\nLiquid C:\npH 10\n\nWhich conclusion is correct?",
    option_a: "A is basic, B acidic, C neutral",
    option_b: "A acidic, B neutral, C basic",
    option_c: "All three are neutral",
    option_d: "A neutral, B basic, C acidic",
    correct_option: "B",
    explanation: "pH below 7 → acidic.\n\npH 7 → neutral.\n\npH above 7 → basic.\n\nTherefore:\n\nA = acidic\nB = neutral\nC = basic."
  },
  {
    chapter_order: 6,
    question_order: 29,
    difficulty: "Medium",
    question_text: "A robot must travel from Point A to Point B.\n\nRoute 1:\n10 metres, but contains 3 obstacles.\n\nRoute 2:\n14 metres, but contains no obstacles.\n\nThe robot's main requirement is to avoid obstacles.\n\nWhich route should the engineer initially choose?",
    option_a: "Route 1 because it is shorter",
    option_b: "Route 2 because it better satisfies the stated requirement",
    option_c: "Both routes are automatically equally good",
    option_d: "The longest route must always be chosen",
    correct_option: "B",
    explanation: "The primary requirement is obstacle avoidance.\n\nRoute 2 has no obstacles, so it better satisfies the stated requirement even though it is longer.\n\nThis demonstrates that engineering decisions depend on requirements, not just one measurement."
  },
  {
    chapter_order: 6,
    question_order: 30,
    difficulty: "Medium",
    question_text: "A school wants to build a smart garden.\n\nThe system should:\n\n- measure soil condition\n- decide when watering is needed\n- turn the pump ON when the soil is dry\n- turn the pump OFF when the soil is sufficiently wet\n- record water-use data\n\nWhich design best satisfies all the requirements?",
    option_a: "A timer that turns the pump on every hour without checking soil",
    option_b: "A soil sensor connected to a controller and pump, with water-use data recording",
    option_c: "A manual switch with no sensor or data collection",
    option_d: "A light sensor connected directly to a bulb",
    correct_option: "B",
    explanation: "The requirements include:\n\n- measuring soil condition\n- making a decision\n- controlling the pump\n- recording water-use data\n\nOption B provides all of these components.\n\nThe sensor collects information.\n\nThe controller processes it.\n\nThe pump performs the action.\n\nThe data system records usage.\n\nTherefore, B is the best complete solution."
  }
];

async function run() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Find or verify Module 8 in iit_modules
    const modRes = await client.query("SELECT id FROM iit_modules WHERE sequence_order = 8 OR code = 'iit_m8'");
    if (modRes.rows.length === 0) {
      throw new Error("Module 8 not found in iit_modules table");
    }
    const module8Id = modRes.rows[0].id;
    console.log(`Targeting Module 8 with ID: ${module8Id}`);

    console.log(`Seeding ${QUESTIONS.length} questions for Module 8 Big Mock...`);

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
        module8Id,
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
    const countRes = await client.query("SELECT COUNT(*)::int as count FROM iit_mock_questions WHERE module_id = $1", [module8Id]);
    console.log(`Successfully seeded ${countRes.rows[0].count} questions for Module 8!`);

    await client.query('COMMIT');
    console.log("Module 8 Mock migration & seeding committed successfully.");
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
