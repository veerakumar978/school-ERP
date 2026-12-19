const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://postgres:postgres@localhost:5432/school_erp"
});

const QUESTIONS = [
  // CHAPTER 1 — MEASUREMENT AND UNITS
  {
    chapter_order: 1,
    question_order: 1,
    difficulty: "Foundation",
    question_text: "Which of the following is a measurement that includes both a number and a unit?",
    option_a: "25",
    option_b: "25 metres",
    option_c: "Long",
    option_d: "Heavy",
    correct_option: "B",
    explanation: "A proper measurement contains a numerical value and a unit.\n\nFor example:\n\n25 metres\n\nHere:\n\n25 = numerical value\nmetres = unit\n\nTherefore, 25 metres is the correct answer."
  },
  {
    chapter_order: 1,
    question_order: 2,
    difficulty: "Foundation",
    question_text: "Which unit is most suitable for measuring the length of a classroom?",
    option_a: "Kilometre",
    option_b: "Metre",
    option_c: "Millilitre",
    option_d: "Kilogram",
    correct_option: "B",
    explanation: "A classroom is usually several metres long.\n\nKilometres are more suitable for measuring large distances such as distances between towns.\n\nMillilitre measures volume, while kilogram measures mass.\n\nTherefore, metre is the appropriate unit."
  },
  {
    chapter_order: 1,
    question_order: 3,
    difficulty: "Foundation",
    question_text: "How many centimetres are there in 3 metres?",
    option_a: "30 cm",
    option_b: "100 cm",
    option_c: "300 cm",
    option_d: "3000 cm",
    correct_option: "C",
    explanation: "1 metre = 100 centimetres.\n\nTherefore:\n\n3 × 100 = 300 cm.\n\nSo 3 metres = 300 centimetres."
  },
  {
    chapter_order: 1,
    question_order: 4,
    difficulty: "Application",
    question_text: "A student measures a pencil and finds its length is 15 cm.\n\nWhich of the following is the same measurement?",
    option_a: "0.15 m",
    option_b: "1.5 m",
    option_c: "15 m",
    option_d: "150 m",
    correct_option: "A",
    explanation: "100 cm = 1 m.\n\nTherefore:\n\n15 cm = 15/100 m\n= 0.15 m.\n\nSo the correct answer is 0.15 m."
  },
  {
    chapter_order: 1,
    question_order: 5,
    difficulty: "Application",
    question_text: "A race is measured using a stopwatch. Which quantity is the stopwatch mainly measuring?",
    option_a: "Length",
    option_b: "Mass",
    option_c: "Time",
    option_d: "Temperature",
    correct_option: "C",
    explanation: "A stopwatch measures how long an event takes.\n\nTherefore, it measures time."
  },

  // CHAPTER 2 — MOTION
  {
    chapter_order: 2,
    question_order: 6,
    difficulty: "Foundation",
    question_text: "Which situation is an example of motion?",
    option_a: "A book resting on a table",
    option_b: "A parked car",
    option_c: "A bicycle moving along a road",
    option_d: "A chair standing in a classroom",
    correct_option: "C",
    explanation: "Motion means a change in position with time.\n\nA bicycle moving along a road changes its position.\n\nTherefore, it is an example of motion."
  },
  {
    chapter_order: 2,
    question_order: 7,
    difficulty: "Foundation",
    question_text: "A student walks 20 metres in 5 seconds.\n\nWhat is the student's speed?",
    option_a: "2 m/s",
    option_b: "4 m/s",
    option_c: "5 m/s",
    option_d: "10 m/s",
    correct_option: "B",
    explanation: "Speed = Distance ÷ Time\n\nSpeed = 20 ÷ 5\n\nSpeed = 4 m/s.\n\nTherefore, the student's speed is 4 m/s."
  },
  {
    chapter_order: 2,
    question_order: 8,
    difficulty: "Application",
    question_text: "Two students run the same distance.\n\nStudent A takes 10 seconds.\nStudent B takes 15 seconds.\n\nWho has the greater speed?",
    option_a: "Student A",
    option_b: "Student B",
    option_c: "Both always have the same speed",
    option_d: "Cannot be compared",
    correct_option: "A",
    explanation: "Both students travel the same distance.\n\nThe student who takes less time has greater speed.\n\nStudent A takes 10 seconds, while Student B takes 15 seconds.\n\nTherefore, Student A has the greater speed."
  },
  {
    chapter_order: 2,
    question_order: 9,
    difficulty: "Application",
    question_text: "A car travels at 60 km/h for 2 hours.\n\nWhat distance does it travel?",
    option_a: "30 km",
    option_b: "60 km",
    option_c: "120 km",
    option_d: "180 km",
    correct_option: "C",
    explanation: "Distance = Speed × Time\n\nDistance = 60 × 2\n\nDistance = 120 km.\n\nTherefore, the car travels 120 km."
  },
  {
    chapter_order: 2,
    question_order: 10,
    difficulty: "Reasoning",
    question_text: "A runner travels 100 metres in 20 seconds.\nAnother runner travels 150 metres in 30 seconds.\n\nWhich statement is correct?",
    option_a: "The first runner is faster",
    option_b: "The second runner is faster",
    option_c: "Both have the same speed",
    option_d: "Neither runner is moving",
    correct_option: "C",
    explanation: "First runner:\nSpeed = 100 ÷ 20 = 5 m/s.\n\nSecond runner:\nSpeed = 150 ÷ 30 = 5 m/s.\n\nBoth have a speed of 5 m/s.\n\nTherefore, both have the same speed."
  },

  // CHAPTER 3 — FORCE AND MOTION
  {
    chapter_order: 3,
    question_order: 11,
    difficulty: "Foundation",
    question_text: "Which of the following is an example of a push?",
    option_a: "Pulling a drawer",
    option_b: "Kicking a football",
    option_c: "Pulling a rope",
    option_d: "Lifting a bag",
    correct_option: "B",
    explanation: "When a player kicks a football, the foot pushes the football.\n\nTherefore, kicking the football is an example of a push."
  },
  {
    chapter_order: 3,
    question_order: 12,
    difficulty: "Foundation",
    question_text: "Which of the following can a force do?",
    option_a: "Only make objects heavier",
    option_b: "Only change the colour of objects",
    option_c: "Change the motion of an object",
    option_d: "Only change temperature",
    correct_option: "C",
    explanation: "A force can:\n\n- start motion\n- stop motion\n- speed up an object\n- slow down an object\n- change direction\n- change shape\n\nTherefore, change the motion of an object is correct."
  },
  {
    chapter_order: 3,
    question_order: 13,
    difficulty: "Application",
    question_text: "Why does a football eventually stop rolling on the ground?",
    option_a: "Gravity disappears",
    option_b: "Friction opposes its motion",
    option_c: "The football becomes heavier",
    option_d: "The ground pushes it forward",
    correct_option: "B",
    explanation: "Friction acts between the football and the ground.\n\nFriction opposes motion and gradually slows the football down.\n\nTherefore, the correct answer is friction opposes its motion."
  },
  {
    chapter_order: 3,
    question_order: 14,
    difficulty: "Application",
    question_text: "What force pulls objects toward Earth?",
    option_a: "Friction",
    option_b: "Gravity",
    option_c: "Magnetic force",
    option_d: "Air resistance",
    correct_option: "B",
    explanation: "Gravity is the force that pulls objects toward Earth.\n\nFor example, when a ball is released, gravity pulls it downward.\n\nTherefore, the answer is gravity."
  },
  {
    chapter_order: 3,
    question_order: 15,
    difficulty: "Reasoning",
    question_text: "A box is being pushed equally hard from both sides in opposite directions.\n\nWhat is the most likely situation if the forces are balanced?",
    option_a: "The box must suddenly move left",
    option_b: "The box must suddenly move right",
    option_c: "There is no unbalanced force changing its motion",
    option_d: "The box becomes lighter",
    correct_option: "C",
    explanation: "When equal forces act in opposite directions, they are balanced.\n\nThe forces do not produce an unbalanced force that changes the object's motion.\n\nTherefore, there is no unbalanced force changing its motion."
  },

  // CHAPTER 4 — WORK, ENERGY AND POWER
  {
    chapter_order: 4,
    question_order: 16,
    difficulty: "Foundation",
    question_text: "Which object has kinetic energy?",
    option_a: "A parked bicycle",
    option_b: "A book on a table",
    option_c: "A moving football",
    option_d: "A bag kept on the floor",
    correct_option: "C",
    explanation: "Kinetic energy is associated with motion.\n\nA moving football has motion.\n\nTherefore, it has kinetic energy."
  },
  {
    chapter_order: 4,
    question_order: 17,
    difficulty: "Foundation",
    question_text: "Which is an example of potential energy?",
    option_a: "A moving car",
    option_b: "A rolling ball",
    option_c: "A ball held at a height",
    option_d: "A running student",
    correct_option: "C",
    explanation: "Potential energy is stored energy.\n\nA ball held at a height has stored energy because of its position.\n\nTherefore, the correct answer is a ball held at a height."
  },
  {
    chapter_order: 4,
    question_order: 18,
    difficulty: "Application",
    question_text: "A force of 10 N moves an object through 5 m.\n\nWhat work is done?",
    option_a: "2 J",
    option_b: "15 J",
    option_c: "50 J",
    option_d: "100 J",
    correct_option: "C",
    explanation: "Work = Force × Distance\n\nWork = 10 × 5\n\nWork = 50 J.\n\nTherefore, the answer is 50 J."
  },
  {
    chapter_order: 4,
    question_order: 19,
    difficulty: "Application",
    question_text: "A machine does 100 J of work in 10 seconds.\n\nWhat is its power?",
    option_a: "5 W",
    option_b: "10 W",
    option_c: "20 W",
    option_d: "100 W",
    correct_option: "B",
    explanation: "Power = Work ÷ Time\n\nPower = 100 ÷ 10\n\nPower = 10 W.\n\nTherefore, the machine's power is 10 W."
  },
  {
    chapter_order: 4,
    question_order: 20,
    difficulty: "Reasoning",
    question_text: "Two students perform the same amount of work.\n\nStudent A completes it in 5 seconds.\nStudent B completes it in 10 seconds.\n\nWhich student has greater power?",
    option_a: "Student A",
    option_b: "Student B",
    option_c: "Both have the same power",
    option_d: "Neither has power",
    correct_option: "A",
    explanation: "Power tells us how quickly work is done.\n\nBoth students perform the same work.\n\nStudent A takes less time.\n\nTherefore, Student A performs the work faster and has greater power."
  },

  // CHAPTER 5 — LIGHT AND OPTICS
  {
    chapter_order: 5,
    question_order: 21,
    difficulty: "Foundation",
    question_text: "Which of the following is a natural source of light?",
    option_a: "LED bulb",
    option_b: "Torch",
    option_c: "Sun",
    option_d: "Tube light",
    correct_option: "C",
    explanation: "The Sun is a natural source of light.\n\nBulbs, torches and tube lights are artificial sources.\n\nTherefore, the correct answer is Sun."
  },
  {
    chapter_order: 5,
    question_order: 22,
    difficulty: "Foundation",
    question_text: "How does a shadow form?",
    option_a: "When there is only an object",
    option_b: "When an object blocks light from reaching a surface",
    option_c: "When there is no light source",
    option_d: "When an object produces light",
    correct_option: "B",
    explanation: "A shadow forms when an opaque object blocks light from reaching a surface.\n\nThe basic arrangement is:\n\nLight source → Object → Surface\n\nTherefore, an object blocking light from reaching a surface is correct."
  },
  {
    chapter_order: 5,
    question_order: 23,
    difficulty: "Application",
    question_text: "A ray of light strikes a plane mirror at an angle of incidence of 40°.\n\nWhat is the angle of reflection?",
    option_a: "20°",
    option_b: "30°",
    option_c: "40°",
    option_d: "80°",
    correct_option: "C",
    explanation: "For reflection from a plane mirror:\n\nAngle of incidence = Angle of reflection.\n\nTherefore:\n\nAngle of reflection = 40°."
  },
  {
    chapter_order: 5,
    question_order: 24,
    difficulty: "Application",
    question_text: "A straw placed in a glass of water may appear bent because of:",
    option_a: "Reflection",
    option_b: "Refraction",
    option_c: "Gravity",
    option_d: "Friction",
    correct_option: "B",
    explanation: "When light travels from one medium to another, such as air to water, its direction can change.\n\nThis bending/change in direction is called refraction.\n\nTherefore, the answer is refraction."
  },
  {
    chapter_order: 5,
    question_order: 25,
    difficulty: "Reasoning",
    question_text: "Which lens can converge light rays?",
    option_a: "Convex lens",
    option_b: "Concave lens",
    option_c: "Plane mirror",
    option_d: "Flat glass sheet",
    correct_option: "A",
    explanation: "A convex lens can bring light rays closer together, or converge them.\n\nA concave lens spreads light rays apart.\n\nTherefore, the correct answer is convex lens."
  },

  // CHAPTER 6 — ELECTRICITY AND CIRCUITS
  {
    chapter_order: 6,
    question_order: 26,
    difficulty: "Foundation",
    question_text: "Which component provides electrical energy in a simple circuit?",
    option_a: "Switch",
    option_b: "Bulb",
    option_c: "Battery",
    option_d: "Wire",
    correct_option: "C",
    explanation: "A battery provides electrical energy that can drive current through a circuit.\n\nTherefore, the answer is battery."
  },
  {
    chapter_order: 6,
    question_order: 27,
    difficulty: "Foundation",
    question_text: "What happens when a switch in a simple circuit is open?",
    option_a: "The circuit is completed",
    option_b: "The bulb must become brighter",
    option_c: "The circuit path is broken",
    option_d: "The battery becomes larger",
    correct_option: "C",
    explanation: "An open switch breaks the conducting path.\n\nTherefore, the circuit is incomplete and current cannot flow through the complete path.\n\nSo the correct answer is the circuit path is broken."
  },
  {
    chapter_order: 6,
    question_order: 28,
    difficulty: "Application",
    question_text: "Which material is generally a good conductor of electricity?",
    option_a: "Rubber",
    option_b: "Plastic",
    option_c: "Copper",
    option_d: "Dry wood",
    correct_option: "C",
    explanation: "Copper allows electric current to pass through it relatively easily and is widely used in electrical wiring.\n\nRubber, plastic and dry wood are generally used as insulating materials.\n\nTherefore, copper is correct."
  },
  {
    chapter_order: 6,
    question_order: 29,
    difficulty: "Application",
    question_text: "In a simple circuit, the bulb is connected to a battery and wires, but one wire is disconnected.\n\nWhat will most likely happen?",
    option_a: "The bulb will glow normally",
    option_b: "The bulb will glow brighter",
    option_c: "The circuit will be incomplete and the bulb will not glow",
    option_d: "The battery will automatically recharge",
    correct_option: "C",
    explanation: "A circuit needs a complete conducting path.\n\nIf one wire is disconnected, the path is broken.\n\nTherefore, current cannot flow through the complete circuit and the bulb will not glow."
  },
  {
    chapter_order: 6,
    question_order: 30,
    difficulty: "Reasoning",
    question_text: "Two bulbs are connected in a simple series circuit.\n\nIf one bulb is removed, what happens to the circuit?",
    option_a: "The other bulb must continue glowing normally",
    option_b: "The circuit becomes open and the other bulb also goes off",
    option_c: "The battery becomes stronger",
    option_d: "The removed bulb produces more electricity",
    correct_option: "B",
    explanation: "In a series circuit, components are connected along the same main path.\n\nRemoving one bulb breaks that path.\n\nTherefore, the circuit becomes open and the other bulb also goes off."
  }
];

async function run() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    console.log("1. Finding Module 3 (Physics Thinking)...");
    const modRes = await client.query("SELECT id FROM iit_modules WHERE sequence_order = 3");
    if (modRes.rows.length === 0) {
      throw new Error("Module 3 does not exist in iit_modules table!");
    }
    const module3Id = modRes.rows[0].id;
    console.log("Found Module 3 with id:", module3Id);

    console.log("2. Seeding 30 exact questions for Module 3 (Physics Thinking)...");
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
        module3Id,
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
    const countRes = await client.query("SELECT COUNT(*)::int as count FROM iit_mock_questions WHERE module_id = $1", [module3Id]);
    console.log(`Successfully seeded ${countRes.rows[0].count} questions for Module 3!`);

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
