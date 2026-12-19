// migrate_module6_mock.js
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://postgres:postgres@localhost:5432/school_erp"
});

const QUESTIONS = [
  // ==========================================
  // CHAPTER 1 — HOW ENGINEERS SOLVE PROBLEMS (Questions 1-8)
  // ==========================================
  {
    chapter_order: 1,
    question_order: 1,
    difficulty: "Easy",
    question_text: "What is engineering mainly about?",
    option_a: "Memorizing large amounts of information",
    option_b: "Designing solutions to real-world problems using knowledge and practical thinking",
    option_c: "Using computers only for entertainment",
    option_d: "Studying machines without solving problems",
    correct_option: "B",
    explanation: "Engineering is mainly about using knowledge, science, mathematics, creativity, and practical thinking to design useful solutions to real-world problems.\n\nFor example, engineers may design bridges, vehicles, medical equipment, computers, water systems, and many other technologies.\n\nEngineering is therefore much more than simply studying machines."
  },
  {
    chapter_order: 1,
    question_order: 2,
    difficulty: "Easy",
    question_text: "Which sequence best represents the engineering design process?",
    option_a: "Build → Ignore → Finish → Test",
    option_b: "Identify problem → Design → Build → Test → Improve",
    option_c: "Test → Identify problem → Destroy → Finish",
    option_d: "Build → Sell → Identify problem → Improve",
    correct_option: "B",
    explanation: "A typical engineering process begins by understanding the problem.\n\nA simplified engineering cycle is:\n\nIdentify Problem\n      ↓\nThink of Solutions\n      ↓\nDesign\n      ↓\nBuild Prototype\n      ↓\nTest\n      ↓\nImprove\n\nEngineers often repeat the testing and improvement process several times."
  },
  {
    chapter_order: 1,
    question_order: 3,
    difficulty: "Easy",
    question_text: "What is a prototype?",
    option_a: "The final product that can never be changed",
    option_b: "An early model of a solution used for testing and improvement",
    option_c: "A list of engineering subjects",
    option_d: "A machine used only for entertainment",
    correct_option: "B",
    explanation: "A prototype is an early version or model of a design.\n\nEngineers use prototypes to find problems and test whether their idea works.\n\nFor example, before building a final product, an engineer might create a small model to test its design.\n\nIdea\n ↓\nPrototype\n ↓\nTest\n ↓\nImprove"
  },
  {
    chapter_order: 1,
    question_order: 4,
    difficulty: "Medium",
    question_text: "A student wants to design a lightweight school bag. Which of the following is a possible constraint?",
    option_a: "The bag should be comfortable",
    option_b: "The bag should carry books",
    option_c: "The available budget is limited",
    option_d: "The bag should solve the problem",
    correct_option: "C",
    explanation: "A constraint is a limitation that an engineer must work within.\n\nExamples include:\n\nlimited money\nlimited materials\nlimited size\nlimited weight\nlimited time\n\nThe budget is a clear constraint because the designer cannot spend unlimited money.\n\nThe other choices describe requirements or goals rather than limitations."
  },
  {
    chapter_order: 1,
    question_order: 5,
    difficulty: "Easy-Medium",
    question_text: "A paper bridge collapses when a heavy object is placed on it. What should an engineer most reasonably do next?",
    option_a: "Immediately declare that engineering does not work",
    option_b: "Ignore the failure and use the same design",
    option_c: "Study the failure, improve the design and test it again",
    option_d: "Stop testing permanently",
    correct_option: "C",
    explanation: "Testing helps engineers discover weaknesses.\n\nIf a prototype fails, engineers can:\n\nObserve what happened.\nFind the weak part.\nChange the design.\nTest the improved version.\n\nTherefore, failure during testing can provide useful information for improving a design."
  },
  {
    chapter_order: 1,
    question_order: 6,
    difficulty: "Medium",
    question_text: "A school wants to reduce water wastage. What should engineers do FIRST?",
    option_a: "Immediately buy expensive equipment",
    option_b: "Understand how and where water is being wasted",
    option_c: "Build a completely new school",
    option_d: "Choose a solution without collecting information",
    correct_option: "B",
    explanation: "Before designing a solution, engineers should first understand the problem.\n\nThey might observe:\n\nwhere water is being used\nwhere leaks occur\nhow much water is wasted\nwhen wastage happens\n\nOnly after understanding the problem can they design a suitable solution."
  },
  {
    chapter_order: 1,
    question_order: 7,
    difficulty: "Easy-Medium",
    question_text: "Which statement best describes an engineering requirement?",
    option_a: "A condition that the solution should satisfy",
    option_b: "A random idea unrelated to the problem",
    option_c: "A mistake in the final product",
    option_d: "An instruction to stop testing",
    correct_option: "A",
    explanation: "A requirement describes something that the final solution needs to achieve.\n\nFor example, if engineers design a school water-saving system, requirements could include:\n\nreduce water wastage\nbe safe\nbe affordable\nbe easy to maintain\n\nA requirement describes what the solution should accomplish."
  },
  {
    chapter_order: 1,
    question_order: 8,
    difficulty: "Easy",
    question_text: "Engineers test a design and discover that it does not work well. What does this demonstrate?",
    option_a: "Testing is unnecessary",
    option_b: "Designs can be improved using information from testing",
    option_c: "Every first design is always perfect",
    option_d: "Engineers should never change their designs",
    correct_option: "B",
    explanation: "Engineering is an iterative process.\n\nA design may not work perfectly the first time.\n\nTesting provides information that can help engineers improve it.\n\nDesign\n ↓\nTest\n ↓\nFind Problem\n ↓\nImprove\n ↓\nTest Again\n\nThis cycle is an important part of engineering."
  },

  // ==========================================
  // CHAPTER 2 — COMPUTERS AND ENGINEERING (Questions 9-16)
  // ==========================================
  {
    chapter_order: 2,
    question_order: 9,
    difficulty: "Easy",
    question_text: "Why do engineers use computers?",
    option_a: "Only to play games",
    option_b: "To help with calculations, designs, simulations, data and many other engineering tasks",
    option_c: "Only to store photographs",
    option_d: "Only to send messages",
    correct_option: "B",
    explanation: "Computers are powerful engineering tools.\n\nEngineers can use them for:\n\ncalculations\ndigital designs\nsimulations\ndata analysis\ncontrolling systems\ncommunication\ntesting models\n\nTherefore, computers support many stages of engineering work."
  },
  {
    chapter_order: 2,
    question_order: 10,
    difficulty: "Easy",
    question_text: "Which of the following is hardware?",
    option_a: "A computer program",
    option_b: "A calculation rule",
    option_c: "A keyboard",
    option_d: "A software instruction",
    correct_option: "C",
    explanation: "Hardware means the physical parts of a computer or system that can be touched.\n\nExamples include:\n\nkeyboard\nmonitor\nprocessor\nmouse\nsensors\nmotors\n\nSoftware consists of instructions and programs.\n\nTherefore, a keyboard is hardware."
  },
  {
    chapter_order: 2,
    question_order: 11,
    difficulty: "Easy",
    question_text: "Which sequence correctly represents a simple computer-based system?",
    option_a: "Output → Input → Processing",
    option_b: "Processing → Output → Input",
    option_c: "Input → Processing → Output",
    option_d: "Output → Processing → Input",
    correct_option: "C",
    explanation: "A basic information system can be represented as:\n\nInput\n  ↓\nProcessing\n  ↓\nOutput\n\nFor example:\n\nTemperature Sensor\n       ↓\nComputer checks temperature\n       ↓\nFan turns ON\n\nThe temperature is the input, the computer processes it, and the fan action is the output."
  },
  {
    chapter_order: 2,
    question_order: 12,
    difficulty: "Easy",
    question_text: "Which device is an example of a sensor?",
    option_a: "Temperature sensor",
    option_b: "Electric motor",
    option_c: "Loudspeaker used to produce sound",
    option_d: "Wheel",
    correct_option: "A",
    explanation: "A sensor detects information from the environment.\n\nExamples:\n\ntemperature sensor → detects temperature\nlight sensor → detects light\nmotion sensor → detects movement\ndistance sensor → detects distance\n\nA motor is an actuator because it performs physical action."
  },
  {
    chapter_order: 2,
    question_order: 13,
    difficulty: "Easy",
    question_text: "What is the main purpose of an actuator?",
    option_a: "To detect information from the environment",
    option_b: "To perform a physical action when instructed",
    option_c: "To store a student's marks",
    option_d: "To display a textbook",
    correct_option: "B",
    explanation: "An actuator performs an action.\n\nExamples include:\n\nmotor\nservo\npump\nrelay\n\nA simple system might work like this:\n\nSensor\n ↓\nController\n ↓\nActuator\n ↓\nPhysical Action"
  },
  {
    chapter_order: 2,
    question_order: 14,
    difficulty: "Medium",
    question_text: "A smart room has a temperature sensor connected to a controller and a fan. When the temperature becomes greater than 30°C, the fan turns ON. What is the sensor doing?",
    option_a: "Moving the fan",
    option_b: "Detecting temperature information",
    option_c: "Supplying electricity to the room",
    option_d: "Designing the room",
    correct_option: "B",
    explanation: "The temperature sensor detects the temperature of the environment.\n\nThe system then uses that information to make a decision.\n\nTemperature\n ↓\nSensor detects it\n ↓\nController checks value\n ↓\nTemperature > 30°C?\n ↓\nFan ON\n\nThe sensor's job is to collect information."
  },
  {
    chapter_order: 2,
    question_order: 15,
    difficulty: "Medium",
    question_text: "Why are simulations useful to engineers?",
    option_a: "They always guarantee exactly what will happen in real life",
    option_b: "They allow engineers to study a model of a system before or alongside real-world testing",
    option_c: "They eliminate the need for all testing",
    option_d: "They are used only for entertainment",
    correct_option: "B",
    explanation: "A simulation is a model used to study how something may behave.\n\nEngineers can use simulations to explore designs before building or testing the real system.\n\nHowever, a simulation is not a guarantee that real-world behavior will be exactly the same.\n\nReal-world testing can still be necessary."
  },
  {
    chapter_order: 2,
    question_order: 16,
    difficulty: "Easy-Medium",
    question_text: "A smart classroom uses a motion sensor. When movement is detected, the lights turn ON. Which part is acting as the output?",
    option_a: "Motion sensor",
    option_b: "Student",
    option_c: "Lights",
    option_d: "Classroom wall",
    correct_option: "C",
    explanation: "The motion sensor provides the input.\n\nThe system processes that information and then controls the lights.\n\nMotion Sensor\n     ↓\nController\n     ↓\nLights ON\n\nTherefore, the lights are the output/action of the system."
  },

  // ==========================================
  // CHAPTER 3 — ROBOTICS AND AUTOMATION (Questions 17-23)
  // ==========================================
  {
    chapter_order: 3,
    question_order: 17,
    difficulty: "Easy",
    question_text: "What is a robot?",
    option_a: "A machine or system designed to perform actions using components such as sensors, controllers and actuators",
    option_b: "Any object made from metal",
    option_c: "A computer screen",
    option_d: "A device that can only display text",
    correct_option: "A",
    explanation: "Robots are machines or systems designed to perform tasks or actions.\n\nMany robots use:\n\nsensors to collect information\ncontrollers to process information\nactuators to create movement or action\n\nFor example:\n\nSensor\n ↓\nController\n ↓\nMotor\n ↓\nMovement\n\nNot every metal object is a robot."
  },
  {
    chapter_order: 3,
    question_order: 18,
    difficulty: "Easy",
    question_text: "Which component allows a robot to detect an obstacle?",
    option_a: "Sensor",
    option_b: "Motor",
    option_c: "Wheel",
    option_d: "Battery cover",
    correct_option: "A",
    explanation: "A sensor can detect information about the environment.\n\nA distance sensor, for example, can help a robot detect whether an object is nearby.\n\nThe robot can then use that information to decide what action to take."
  },
  {
    chapter_order: 3,
    question_order: 19,
    difficulty: "Medium",
    question_text: "A robot detects an obstacle and turns right. Which sequence best describes what happened?",
    option_a: "Motor → obstacle → sensor → decision",
    option_b: "Sensor detects obstacle → controller processes information → robot turns",
    option_c: "Robot turns → sensor detects obstacle → controller starts",
    option_d: "Obstacle moves → robot receives no information → robot turns",
    correct_option: "B",
    explanation: "A simple robot decision system works like:\n\nObstacle\n   ↓\nSensor detects it\n   ↓\nController processes information\n   ↓\nDecision\n   ↓\nMotor causes robot to turn\n\nThis demonstrates how sensing, processing and action work together."
  },
  {
    chapter_order: 3,
    question_order: 20,
    difficulty: "Easy",
    question_text: "What is automation?",
    option_a: "Making every task harder for humans",
    option_b: "Using technology or systems to perform tasks automatically with reduced continuous human control",
    option_c: "Turning every machine into a robot",
    option_d: "Using a computer only for typing",
    correct_option: "B",
    explanation: "Automation means designing a system so that a task can be performed automatically.\n\nExamples include:\n\nautomatic doors\nautomatic traffic signals\nautomatic irrigation\nwashing machines\nfactory systems\n\nAutomation and robotics can overlap, but they are not exactly the same concept."
  },
  {
    chapter_order: 3,
    question_order: 21,
    difficulty: "Easy",
    question_text: "Which example best demonstrates automation?",
    option_a: "A person manually opening a door",
    option_b: "An automatic door opening when its sensor detects a person",
    option_c: "A student writing notes by hand",
    option_d: "A person manually watering a plant",
    correct_option: "B",
    explanation: "The automatic door uses technology to detect a person and perform the opening action without requiring someone to manually open it.\n\nThis is an example of automation."
  },
  {
    chapter_order: 3,
    question_order: 22,
    difficulty: "Easy",
    question_text: "A smart garden has this rule:\nIF soil is dry\n    Turn water pump ON\nELSE\n    Keep pump OFF\n\nIf the soil is dry, what should happen?",
    option_a: "The pump turns ON",
    option_b: "The pump turns OFF",
    option_c: "The sensor stops working",
    option_d: "The robot deletes the rule",
    correct_option: "A",
    explanation: "The condition:\n\nsoil is dry\n\nis true.\n\nTherefore, the IF instruction is executed:\n\nTurn water pump ON\n\nThis is an example of using sensor information and a rule to automate an action."
  },
  {
    chapter_order: 3,
    question_order: 23,
    difficulty: "Medium",
    question_text: "Why can robots be particularly useful in dangerous environments?",
    option_a: "Robots never need instructions",
    option_b: "Robots can perform certain tasks in environments that may be dangerous or difficult for humans",
    option_c: "Robots always make perfect decisions",
    option_d: "Robots do not require testing",
    correct_option: "B",
    explanation: "Robots can be designed to perform tasks in places that may be dangerous or difficult for humans.\n\nExamples include:\n\nhazardous industrial environments\ndeep underwater exploration\nspace exploration\nareas with dangerous materials\n\nHowever, robots still require proper design, testing, control and human oversight."
  },

  // ==========================================
  // CHAPTER 4 — AI, DATA AND FUTURE ENGINEERING (Questions 24-30)
  // ==========================================
  {
    chapter_order: 4,
    question_order: 24,
    difficulty: "Easy",
    question_text: "What is data?",
    option_a: "Information collected about something",
    option_b: "A type of robot motor",
    option_c: "Only photographs",
    option_d: "A machine used for construction",
    correct_option: "A",
    explanation: "Data is information collected or recorded about something.\n\nExamples include:\n\nstudent marks\ntemperature readings\nrainfall measurements\ntraffic information\nsensor readings\nimages\nsounds\n\nData can later be analyzed to find patterns or support decisions."
  },
  {
    chapter_order: 4,
    question_order: 25,
    difficulty: "Easy-Medium",
    question_text: "Why can data be useful to engineers?",
    option_a: "It can help engineers understand situations, identify patterns and make informed decisions",
    option_b: "It always gives a perfect answer",
    option_c: "It eliminates the need for engineering",
    option_d: "It is useful only for entertainment",
    correct_option: "A",
    explanation: "Engineers can use data to understand how systems behave.\n\nFor example, a school could collect water-usage data:\n\nMonday → 100 L\nTuesday → 120 L\nWednesday → 90 L\nThursday → 140 L\n\nEngineers could analyze this information to identify patterns and investigate unusually high usage.\n\nData supports decision-making, but it does not automatically guarantee a correct decision."
  },
  {
    chapter_order: 4,
    question_order: 26,
    difficulty: "Medium",
    question_text: "What is Artificial Intelligence?",
    option_a: "Technology designed to perform tasks involving capabilities such as recognizing patterns, understanding information or making predictions",
    option_b: "A machine that automatically becomes human",
    option_c: "A computer that never makes mistakes",
    option_d: "A replacement for every human decision",
    correct_option: "A",
    explanation: "Artificial Intelligence, or AI, refers to technologies designed to perform tasks that can involve forms of human-like intelligence.\n\nExamples include:\n\nrecognizing images\nrecognizing speech\nfinding patterns\nmaking predictions\nrecommendation systems\nlanguage-related tasks\n\nAI does not mean that a machine becomes human or that it is always correct."
  },
  {
    chapter_order: 4,
    question_order: 27,
    difficulty: "Medium",
    question_text: "What is a simple way to understand machine learning?",
    option_a: "A computer physically learns like a human student",
    option_b: "A system learns patterns from examples or data and uses those patterns to make predictions or decisions",
    option_c: "A computer becomes conscious",
    option_d: "A machine works without any data or instructions",
    correct_option: "B",
    explanation: "Machine learning is a way of creating systems that can learn patterns from examples or data.\n\nFor example:\n\nTraining Examples\n       ↓\nPattern Learning\n       ↓\nNew Example\n       ↓\nPrediction\n\nThe system does not necessarily understand the world like a human. It uses patterns learned from data."
  },
  {
    chapter_order: 4,
    question_order: 28,
    difficulty: "Medium",
    question_text: "A temperature sensor is faulty and always reports 100°C even when the room is actually 25°C. What could happen if an automated system uses this data?",
    option_a: "The system may make an incorrect decision",
    option_b: "The system will automatically correct every error",
    option_c: "The sensor becomes more accurate",
    option_d: "The wrong data has no effect",
    correct_option: "A",
    explanation: "If the input data is incorrect, the system may make an incorrect decision.\n\nFor example:\n\nFaulty Sensor\n     ↓\nWrong Data\n     ↓\nWrong Analysis\n     ↓\nWrong Decision\n\nThis demonstrates why engineers need to check the quality and reliability of data."
  },
  {
    chapter_order: 4,
    question_order: 29,
    difficulty: "Medium",
    question_text: "Which statement about AI is most reasonable?",
    option_a: "AI systems can never make mistakes",
    option_b: "AI systems can be useful, but their results should be tested and evaluated appropriately",
    option_c: "AI always understands information exactly like humans",
    option_d: "AI never depends on data or models",
    correct_option: "B",
    explanation: "AI systems can be powerful and useful, but they can also produce incorrect results.\n\nEngineers and users should consider:\n\ndata quality\nsystem testing\nreliability\nlimitations\nappropriate human oversight\n\nTechnology should not be treated as automatically perfect."
  },
  {
    chapter_order: 4,
    question_order: 30,
    difficulty: "Medium",
    question_text: "A future smart-city system collects traffic data from sensors, analyzes patterns and changes traffic signals to help manage traffic. Which sequence best describes this system?",
    option_a: "Traffic data → analysis → decision/action",
    option_b: "Traffic signal → random action → sensor",
    option_c: "Data → delete information → no decision",
    option_d: "Sensor → ignore data → random traffic signal",
    correct_option: "A",
    explanation: "A smart traffic system can work conceptually like:\n\nTraffic Sensors\n      ↓\nTraffic Data\n      ↓\nComputer / Analysis\n      ↓\nIdentify Traffic Pattern\n      ↓\nDecision\n      ↓\nTraffic Signal Action\n\nThis demonstrates how sensors, data, computing and engineering systems can work together.\n\nThe system still needs proper design, testing, safety considerations and monitoring."
  }
];

async function run() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    console.log("Seeding Module 6 Big Mock Questions (30 questions)...");

    // 1. Ensure Module 6 exists
    const modRes = await client.query("SELECT id FROM iit_modules WHERE id = 6 OR code = 'iit_m6'");
    let module6Id = 6;
    if (modRes.rows.length === 0) {
      const ins = await client.query(`
        INSERT INTO iit_modules (id, sequence_order, code, title, description, status)
        VALUES (6, 6, 'iit_m6', 'Engineering & Technology', 'Engineering foundations, physical computing, robotics, and future technology.', 'active')
        RETURNING id
      `);
      module6Id = ins.rows[0].id;
    } else {
      module6Id = modRes.rows[0].id;
    }

    // 2. Insert or update the 30 questions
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
        module6Id,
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
    const countRes = await client.query("SELECT COUNT(*)::int as count FROM iit_mock_questions WHERE module_id = $1", [module6Id]);
    console.log(`Successfully seeded ${countRes.rows[0].count} questions for Module 6!`);

    await client.query('COMMIT');
    console.log("Module 6 Mock migration & seeding committed successfully.");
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
