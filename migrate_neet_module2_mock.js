// migrate_neet_module2_mock.js
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://postgres:postgres@localhost:5432/school_erp"
});

const QUESTIONS = [
  // CHAPTER 1 — The Science of Life (Questions 1–4)
  {
    chapter_order: 1,
    question_order: 1,
    difficulty: "easy",
    question_text: "Which observation provides the strongest evidence that a seed is part of a living system?",
    option_a: "It has a definite shape",
    option_b: "It can germinate and develop when suitable conditions are available",
    option_c: "It can remain dry for a long period",
    option_d: "It can be stored in a container",
    correct_option: "B",
    explanation: "A seed can remain inactive-looking under unsuitable conditions, but under suitable conditions it can germinate and develop. This ability to carry out biological processes and develop is evidence of its living nature. Shape or storage ability alone does not establish that something is living."
  },
  {
    chapter_order: 1,
    question_order: 2,
    difficulty: "easy",
    question_text: "Which characteristic is most directly associated with the ability of a living organism to maintain an organized internal system?",
    option_a: "Biological organization and regulation",
    option_b: "Having a fixed color",
    option_c: "Having a hard outer surface",
    option_d: "Being visible without a microscope",
    correct_option: "A",
    explanation: "Living systems maintain organized structures and regulate internal processes. Color, hardness and visibility are not universal characteristics of life."
  },
  {
    chapter_order: 1,
    question_order: 3,
    difficulty: "medium",
    question_text: "A student observes a flame and a growing plant. Both appear to increase in size or spread. Why is this observation alone not enough to conclude that both are living?",
    option_a: "Growth or apparent increase in size must be interpreted in its biological context",
    option_b: "Plants cannot grow",
    option_c: "Flames are always living organisms",
    option_d: "Living organisms never change in size",
    correct_option: "A",
    explanation: "Growth is an important feature associated with living systems, but apparent increase in size can occur through non-biological processes as well. A scientific conclusion should consider the complete nature of the process rather than relying on one observation."
  },
  {
    chapter_order: 1,
    question_order: 4,
    difficulty: "medium",
    question_text: "A student says, \"Anything that responds to its surroundings must be alive.\" Which response is scientifically better?",
    option_a: "The statement is always correct",
    option_b: "Response is one characteristic of living systems, but a single characteristic should not be used alone to classify everything",
    option_c: "Living organisms never respond to surroundings",
    option_d: "Only humans can respond to surroundings",
    correct_option: "B",
    explanation: "Living organisms respond to stimuli, but individual characteristics can sometimes occur in non-living systems as well. Biological classification requires considering the broader characteristics and organization of the system."
  },

  // CHAPTER 2 — From Atoms to Life (Questions 5–8)
  {
    chapter_order: 2,
    question_order: 5,
    difficulty: "easy",
    question_text: "Which sequence correctly represents increasing levels of biological organization?",
    option_a: "Organ → cell → tissue → organism",
    option_b: "Molecule → organelle → cell → tissue",
    option_c: "Tissue → molecule → cell → organ",
    option_d: "Organism → tissue → molecule → cell",
    correct_option: "B",
    explanation: "A molecule can form part of an organelle, organelles occur within cells, and cells can form tissues in multicellular organisms. Therefore molecule → organelle → cell → tissue is the correct increasing sequence."
  },
  {
    chapter_order: 2,
    question_order: 6,
    difficulty: "easy",
    question_text: "Which level of organization is represented by the heart?",
    option_a: "Cell",
    option_b: "Tissue",
    option_c: "Organ",
    option_d: "Organ system",
    correct_option: "C",
    explanation: "The heart is an organ because it consists of different tissues working together to perform specific functions. The circulatory system is the larger organ system that includes the heart and blood vessels."
  },
  {
    chapter_order: 2,
    question_order: 7,
    difficulty: "easy",
    question_text: "Which statement correctly distinguishes a unicellular organism from a multicellular organism?",
    option_a: "A unicellular organism contains no genetic material",
    option_b: "A unicellular organism carries out life processes within a single cell",
    option_c: "A multicellular organism contains only one type of cell",
    option_d: "A unicellular organism cannot reproduce",
    correct_option: "B",
    explanation: "A unicellular organism consists of a single cell, and that cell performs the necessary life processes. Multicellular organisms contain many cells that may become specialized and work together."
  },
  {
    chapter_order: 2,
    question_order: 8,
    difficulty: "hard",
    question_text: "A student arranges the following structures:\n\n1. Heart\n2. Cardiac muscle tissue\n3. Cardiac muscle cell\n4. Circulatory system\n\nWhich order represents increasing biological organization?",
    option_a: "3 → 2 → 1 → 4",
    option_b: "4 → 1 → 2 → 3",
    option_c: "2 → 3 → 1 → 4",
    option_d: "3 → 1 → 2 → 4",
    correct_option: "A",
    explanation: "A cardiac muscle cell is a cell, groups of similar cells form tissue, tissues combine to form an organ such as the heart, and the heart functions as part of the circulatory system. Therefore the correct sequence is cell → tissue → organ → organ system."
  },

  // CHAPTER 3 — The Cell (Questions 9–12)
  {
    chapter_order: 3,
    question_order: 9,
    difficulty: "easy",
    question_text: "Which statement best describes the importance of the cell?",
    option_a: "Cells are found only in animals",
    option_b: "The cell is the basic structural and functional unit of life",
    option_c: "Only large organisms contain cells",
    option_d: "Cells are simply containers for water",
    correct_option: "B",
    explanation: "Cells are the basic structural and functional units of living organisms. Both unicellular and multicellular organisms depend on cells to carry out life processes."
  },
  {
    chapter_order: 3,
    question_order: 10,
    difficulty: "medium",
    question_text: "Which feature is characteristic of a typical eukaryotic cell but absent as a membrane-bound nucleus in a prokaryotic cell?",
    option_a: "Cytoplasm",
    option_b: "Ribosomes",
    option_c: "Membrane-bound nucleus",
    option_d: "Cell membrane",
    correct_option: "C",
    explanation: "Eukaryotic cells have a membrane-bound nucleus containing genetic material. Prokaryotic cells do not have a membrane-bound nucleus, although they do have DNA, cytoplasm, ribosomes and a cell membrane."
  },
  {
    chapter_order: 3,
    question_order: 11,
    difficulty: "medium",
    question_text: "A student observes a cell containing a cell wall, chloroplasts and a large central vacuole. Which conclusion is most appropriate?",
    option_a: "It is consistent with a typical plant cell",
    option_b: "It must be an animal cell",
    option_c: "It must be a bacterial cell",
    option_d: "It cannot be a living cell",
    correct_option: "A",
    explanation: "A typical plant cell has a cell wall, chloroplasts and a large central vacuole. These features together strongly support identification as a plant cell."
  },
  {
    chapter_order: 3,
    question_order: 12,
    difficulty: "hard",
    question_text: "A microscopic organism consists of one cell, yet it can obtain nutrients, respond to its surroundings and reproduce. What does this demonstrate?",
    option_a: "A single cell can perform the essential functions of life",
    option_b: "Only multicellular organisms are living",
    option_c: "Organelles cannot perform functions",
    option_d: "Cells require tissues before they can live",
    correct_option: "A",
    explanation: "Unicellular organisms demonstrate that a single cell can carry out the essential activities required for life. Multicellular organisms develop additional levels of organization, but tissues and organs are not necessary for a single-celled organism to be alive."
  },

  // CHAPTER 4 — Inside the Cell (Questions 13–16)
  {
    chapter_order: 4,
    question_order: 13,
    difficulty: "easy",
    question_text: "Which organelle contains most of the genetic material in a typical eukaryotic cell?",
    option_a: "Golgi apparatus",
    option_b: "Nucleus",
    option_c: "Lysosome",
    option_d: "Vacuole",
    correct_option: "B",
    explanation: "The nucleus contains most of the cell's genetic material in a typical eukaryotic cell. It is surrounded by the nuclear envelope and contains chromatin and the nucleolus."
  },
  {
    chapter_order: 4,
    question_order: 14,
    difficulty: "medium",
    question_text: "A protein is synthesized by ribosomes associated with rough endoplasmic reticulum and later processed for transport. Which organelle is especially important for modifying, sorting and packaging many such cellular products?",
    option_a: "Golgi apparatus",
    option_b: "Mitochondrion",
    option_c: "Lysosome",
    option_d: "Centriole",
    correct_option: "A",
    explanation: "The Golgi apparatus modifies, sorts and packages proteins and certain lipids for transport to their appropriate destinations. It works as part of the cell's endomembrane system."
  },
  {
    chapter_order: 4,
    question_order: 15,
    difficulty: "medium",
    question_text: "Why are mitochondria especially important in cells with high energy demands?",
    option_a: "They store all genetic information",
    option_b: "They are involved in cellular energy conversion",
    option_c: "They digest all foreign particles",
    option_d: "They control chromosome separation directly",
    correct_option: "B",
    explanation: "Mitochondria are major sites of cellular respiration and energy conversion in eukaryotic cells. Cells with high energy demands generally require substantial energy production and therefore contain many mitochondria."
  },
  {
    chapter_order: 4,
    question_order: 16,
    difficulty: "medium",
    question_text: "A newly synthesized protein needs to be processed and transported to a location outside the cell. Which sequence best represents the major pathway taught in the Module 2 cell-factory model?",
    option_a: "Ribosome → rough ER → transport vesicle → Golgi apparatus → transport destination",
    option_b: "Golgi apparatus → nucleus → lysosome → ribosome",
    option_c: "Mitochondrion → nucleus → rough ER → chloroplast",
    option_d: "Lysosome → mitochondrion → Golgi apparatus → nucleus",
    correct_option: "A",
    explanation: "Proteins destined for secretion or certain membrane/endomembrane destinations can be synthesized by ribosomes associated with rough ER, enter the ER, move in transport vesicles and reach the Golgi apparatus for further modification and sorting."
  },

  // CHAPTER 5 — Cell Membrane (Questions 17–20)
  {
    chapter_order: 5,
    question_order: 17,
    difficulty: "easy",
    question_text: "What is the major role of the cell membrane?",
    option_a: "To control the cell's genetic code",
    option_b: "To regulate movement of substances into and out of the cell",
    option_c: "To produce chromosomes",
    option_d: "To replace the cytoplasm",
    correct_option: "B",
    explanation: "The cell membrane forms a selectively permeable boundary around the cell. It helps regulate the movement of substances between the cell and its surroundings."
  },
  {
    chapter_order: 5,
    question_order: 18,
    difficulty: "easy",
    question_text: "A substance moves from a region where its concentration is higher to a region where its concentration is lower without direct energy input from the cell. Which process best describes this movement?",
    option_a: "Diffusion",
    option_b: "Active transport",
    option_c: "DNA replication",
    option_d: "Cell division",
    correct_option: "A",
    explanation: "Diffusion is the net movement of particles down their concentration gradient, from higher concentration toward lower concentration. It does not require direct cellular energy input."
  },
  {
    chapter_order: 5,
    question_order: 19,
    difficulty: "medium",
    question_text: "A cell is placed in a solution where the surrounding solution has a higher concentration of solute than the cell interior. Assuming the membrane is selectively permeable to water but not that solute, what is the expected net movement of water?",
    option_a: "Into the cell",
    option_b: "Out of the cell",
    option_c: "No water movement is possible",
    option_d: "Water must move toward the side with higher water concentration only",
    correct_option: "B",
    explanation: "In this simplified osmosis model, water moves across the selectively permeable membrane toward the side with the higher effective solute concentration. Therefore the net movement of water is out of the cell."
  },
  {
    chapter_order: 5,
    question_order: 20,
    difficulty: "hard",
    question_text: "A membrane pump moves a substance from a region of lower concentration to a region of higher concentration. Why is this different from simple diffusion?",
    option_a: "The movement is against the concentration gradient and requires an energy-dependent transport mechanism",
    option_b: "Diffusion always requires ATP",
    option_c: "The substance is moving down its concentration gradient",
    option_d: "The membrane is no longer involved",
    correct_option: "A",
    explanation: "Moving a substance from lower concentration to higher concentration is movement against the concentration gradient. Such active transport requires energy and a suitable transport mechanism such as a membrane protein."
  },

  // CHAPTER 6 — Biomolecules and Enzymes (Questions 21–25)
  {
    chapter_order: 6,
    question_order: 21,
    difficulty: "easy",
    question_text: "Which group correctly contains the four major classes of biomolecules emphasized in Module 2?",
    option_a: "Carbohydrates, proteins, lipids and nucleic acids",
    option_b: "Water, oxygen, nitrogen and salt",
    option_c: "Vitamins, minerals, water and oxygen",
    option_d: "DNA, cells, tissues and organs",
    correct_option: "A",
    explanation: "The four major classes of biological macromolecules emphasized in the module are carbohydrates, proteins, lipids and nucleic acids. Each has distinct structures and biological roles."
  },
  {
    chapter_order: 6,
    question_order: 22,
    difficulty: "easy",
    question_text: "Which biomolecule class is especially important for storing and transmitting genetic information?",
    option_a: "Lipids",
    option_b: "Nucleic acids",
    option_c: "Carbohydrates",
    option_d: "Minerals",
    correct_option: "B",
    explanation: "Nucleic acids such as DNA and RNA are involved in storing, transmitting and expressing genetic information. They are fundamental to biological information systems."
  },
  {
    chapter_order: 6,
    question_order: 23,
    difficulty: "medium",
    question_text: "Why are proteins important in living organisms?",
    option_a: "They have only one function: energy storage",
    option_b: "They can perform many roles, including structural, transport and catalytic functions",
    option_c: "They exist only outside cells",
    option_d: "They contain no biological information",
    correct_option: "B",
    explanation: "Proteins perform diverse functions. They can contribute to structure, transport, signaling, movement and catalysis. Enzymes are proteins in many cases, although some catalytic RNA molecules also exist."
  },
  {
    chapter_order: 6,
    question_order: 24,
    difficulty: "medium",
    question_text: "What is the best description of an enzyme?",
    option_a: "A biological catalyst that helps a reaction occur more readily without being consumed as the overall reactant",
    option_b: "A molecule that permanently becomes the final product",
    option_c: "A structure that stores all cellular DNA",
    option_d: "A membrane that surrounds every organelle",
    correct_option: "A",
    explanation: "Enzymes are biological catalysts. They increase reaction rates by providing a pathway with a lower activation energy. The enzyme itself is not consumed as the overall reactant in the reaction."
  },
  {
    chapter_order: 6,
    question_order: 25,
    difficulty: "hard",
    question_text: "An enzyme works efficiently at a particular temperature range but loses much of its activity when exposed to very high temperature. Which explanation is most appropriate?",
    option_a: "High temperature can disrupt the protein's structure and alter its active site",
    option_b: "High temperature always increases enzyme activity indefinitely",
    option_c: "Enzymes are converted directly into DNA at high temperature",
    option_d: "The substrate automatically disappears",
    correct_option: "A",
    explanation: "Many enzymes are proteins whose three-dimensional structure is essential for their function. Excessive temperature can disrupt this structure, including the shape of the active site, reducing catalytic activity."
  },

  // CHAPTER 7 — Cell Growth and Division (Questions 26–30)
  {
    chapter_order: 7,
    question_order: 26,
    difficulty: "easy",
    question_text: "Why must a cell duplicate its genetic material before it divides into two daughter cells?",
    option_a: "So that the daughter cells can receive genetic information",
    option_b: "So that the cell can remove all chromosomes",
    option_c: "So that the cell membrane disappears permanently",
    option_d: "So that proteins stop being produced",
    correct_option: "A",
    explanation: "Before cell division, genetic material is duplicated so that the resulting daughter cells can receive the necessary genetic information. Proper distribution of chromosomes is essential for successful cell division."
  },
  {
    chapter_order: 7,
    question_order: 27,
    difficulty: "medium",
    question_text: "Which statement best describes the general significance of mitosis?",
    option_a: "It produces gametes by reducing chromosome number",
    option_b: "It supports growth, tissue maintenance and production of daughter cells with the same chromosome number as the parent cell in the usual mitotic context",
    option_c: "It occurs only in reproductive cells",
    option_d: "It always produces four genetically different cells",
    correct_option: "B",
    explanation: "Mitosis produces daughter cells with the same chromosome number as the parent cell, assuming normal conditions. It is important for growth and tissue maintenance. Meiosis, rather than mitosis, is the specialized division associated with gamete formation and chromosome-number reduction."
  },
  {
    chapter_order: 7,
    question_order: 28,
    difficulty: "medium",
    question_text: "During the simplified sequence of cell division, what must happen to duplicated chromosomes so that each daughter cell receives an appropriate set of genetic material?",
    option_a: "They must be correctly separated into the daughter cells",
    option_b: "They must be destroyed before division",
    option_c: "They must leave the cell permanently",
    option_d: "They must remain permanently in one daughter cell",
    correct_option: "A",
    explanation: "After chromosome duplication, the duplicated chromosomes must be correctly separated during cell division so that each daughter cell receives an appropriate set of genetic material."
  },
  {
    chapter_order: 7,
    question_order: 29,
    difficulty: "hard",
    question_text: "Which comparison is most accurate?",
    option_a: "Mitosis reduces chromosome number, while meiosis maintains it",
    option_b: "Mitosis generally produces two daughter cells with the same chromosome number as the parent, while meiosis involves chromosome-number reduction and produces specialized reproductive cells",
    option_c: "Mitosis and meiosis are identical processes",
    option_d: "Meiosis occurs only for growth and tissue repair",
    correct_option: "B",
    explanation: "Mitosis generally maintains chromosome number and produces two daughter cells. Meiosis is a specialized division that reduces chromosome number and contributes to the formation of gametes. Meiosis also contributes to genetic variation."
  },
  {
    chapter_order: 7,
    question_order: 30,
    difficulty: "hard",
    question_text: "A researcher compares two cells.\n\nCell A has completed DNA duplication but has not yet separated its chromosomes.\n\nCell B has already separated its chromosomes into two groups and is progressing toward formation of two daughter cells.\n\nWhich conclusion best matches the cell-division process?",
    option_a: "Cell A is earlier in the division sequence than Cell B",
    option_b: "Cell B must duplicate DNA again before chromosome separation",
    option_c: "Cell A has already completed cytokinesis",
    option_d: "Cell B cannot be undergoing cell division",
    correct_option: "A",
    explanation: "DNA duplication occurs before chromosome separation in the cell-cycle sequence. Therefore, a cell that has duplicated its DNA but has not yet separated chromosomes is earlier in the process than a cell that has already separated its chromosomes and is progressing toward daughter-cell formation."
  }
];

async function runMigration() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Fetch chapter IDs for program_id = 15 (neet_m2)
    const chRes = await client.query(
      "SELECT id, sequence_order FROM le_chapters WHERE program_id = 15 ORDER BY sequence_order"
    );
    const chMap = {};
    chRes.rows.forEach(r => {
      chMap[r.sequence_order] = r.id;
    });
    console.log("Mapped Module 2 Chapter Sequence Orders to IDs:", chMap);

    console.log("2. Seeding exactly 30 questions for NEET Module 2 Big Mock...");
    for (const q of QUESTIONS) {
      const chapterId = chMap[q.chapter_order] || q.chapter_order;
      await client.query(`
        INSERT INTO neet_mock_questions 
          (program_code, module_id, chapter_id, chapter_order, question_order, question_number, difficulty, question_text, option_a, option_b, option_c, option_d, correct_option, explanation, marks, assessment_type)
        VALUES 
          ('neet_m2', 2, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, 1, 'module_big_mock')
        ON CONFLICT (module_id, question_order) DO UPDATE SET
          program_code = 'neet_m2',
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
    const countRes = await client.query("SELECT COUNT(*)::int as count FROM neet_mock_questions WHERE module_id = 2");
    console.log(`Successfully verified ${countRes.rows[0].count} questions seeded in neet_mock_questions for Module 2!`);

    // Verify distribution
    const diffRes = await client.query(
      "SELECT difficulty, COUNT(*)::int as count FROM neet_mock_questions WHERE module_id = 2 GROUP BY difficulty ORDER BY difficulty"
    );
    console.log("Difficulty breakdown:", diffRes.rows);

    const chDistRes = await client.query(
      "SELECT chapter_order, COUNT(*)::int as count FROM neet_mock_questions WHERE module_id = 2 GROUP BY chapter_order ORDER BY chapter_order"
    );
    console.log("Chapter breakdown:", chDistRes.rows);

    await client.query('COMMIT');
    console.log("NEET Module 2 Big Mock migration committed successfully.");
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
