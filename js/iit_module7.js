/**
 * IIT FOUNDATION — MODULE 7: FUTURE JEE & IIT PREPARATION SKILLS
 * Comprehensive, deeply expanded, high-contrast curriculum across 4 unlocked chapters.
 * 
 * Strict Zero Points Policy: No points or XP are awarded or modified.
 * Purely deterministic, school-level first-principles problem solving.
 */

// 1. MODULE 7 CHAPTER DEFINITIONS (ALL 4 UNLOCKED)
window.IIT_MODULE_7_CHAPTERS = [
  {
    id: 1,
    sequence_order: 1,
    chapter_number: 1,
    code: "iit_m7_c1",
    title: "How Competitive Questions Differ",
    subtitle: "Moving beyond rote memorization to multi-concept synthesis, unstated assumptions, deceptive distractors, and first-principles deconstruction.",
    icon: "🎯",
    is_unlocked: true,
    is_completed: false
  },
  {
    id: 2,
    sequence_order: 2,
    chapter_number: 2,
    code: "iit_m7_c2",
    title: "Speed + Accuracy Balance",
    subtitle: "Calibrated solving, avoiding negative marking traps, the 3-Tier question triage system, clean scratchpad habits, and dimensional sanity checks.",
    icon: "⚡",
    is_unlocked: true,
    is_completed: false
  },
  {
    id: 3,
    sequence_order: 3,
    chapter_number: 3,
    code: "iit_m7_c3",
    title: "Mistake Analysis as Growth",
    subtitle: "Treating mistakes as diagnostic telemetry, the 6-tier classification framework, the 5-Whys protocol, and the 48-hour unassisted reattempt habit.",
    icon: "🔍",
    is_unlocked: true,
    is_completed: false
  },
  {
    id: 4,
    sequence_order: 4,
    chapter_number: 4,
    code: "iit_m7_c4",
    title: "Long-Term Study Strategy",
    subtitle: "Strategic milestone planning, the 3-tier priority board, active recall vs passive illusions, sleep neuroscience, and spaced review curves.",
    icon: "🧠",
    is_unlocked: true,
    is_completed: false
  }
];

// 2. KNOWLEDGE CHECK QUESTIONS BANK FOR MODULE 7
window.MODULE_7_KNOWLEDGE_CHECKS = {
  "1": [
    {
      id: "m7_c1_q1",
      question: "What is the primary difference between a school board exam question and a competitive engineering entrance question?",
      options: [
        { text: "School questions test single-step formula recall; competitive questions test multi-concept synthesis and first-principles modeling.", correct: true, explain: "Board exams reward direct formula substitution; competitive exams test your ability to connect multiple concepts across domains." },
        { text: "Competitive questions use larger numbers that require scientific calculators.", correct: false, explain: "Calculators are rarely permitted in JEE/NEET; calculations are designed to be elegant if set up properly." },
        { text: "School questions are always multiple-choice while competitive questions are essays.", correct: false, explain: "Competitive questions are primarily objective (MCQ/Numerical), while board exams have long essays." },
        { text: "There is no difference between them.", correct: false, explain: "The cognitive depth and synthesis required differ vastly." }
      ]
    },
    {
      id: "m7_c1_q2",
      question: "In the Train and Platform problem (Length 150m, Speed 54 km/h, Platform 250m), why must speed be converted to 15 m/s first?",
      options: [
        { text: "Because 54 is an unlucky number in mathematics.", correct: false, explain: "Superstition has no place in STEM." },
        { text: "Because distance is in meters; units must be coherent in SI units (m/s) before applying t = d/v.", correct: true, explain: "54 km/h * (5/18) = 15 m/s. Mixing kilometers with meters is a classic blunder that produces answers off by 1000x." },
        { text: "Because trains always accelerate on platforms.", correct: false, explain: "The train was assumed to move at constant speed." },
        { text: "Because seconds cannot be divided by hours.", correct: false, explain: "Coherent dimensional units ensure accurate arithmetic." }
      ]
    }
  ],
  "2": [
    {
      id: "m7_c2_q1",
      question: "In an exam with +4 for correct and -1 for wrong answers, Student A gets 15 correct and 15 wrong. Student B gets 19 correct and 1 wrong. What are their scores?",
      options: [
        { text: "Student A: 45 marks, Student B: 75 marks", correct: true, explain: "Student A = (15*4) - 15 = 45. Student B = (19*4) - 1 = 75. Student B beats Student A by 30 marks with 10 fewer attempts!" },
        { text: "Student A: 60 marks, Student B: 76 marks", correct: false, explain: "Did not subtract negative penalty marks." },
        { text: "Student A: 50 marks, Student B: 70 marks", correct: false, explain: "Incorrect arithmetic calculation." },
        { text: "Both score equal marks.", correct: false, explain: "Negative marking drastically separates high-accuracy students." }
      ]
    },
    {
      id: "m7_c2_q2",
      question: "What is the recommended protocol when encountering a Tier-3 'Difficult Trap' question in Round 1 of an exam?",
      options: [
        { text: "Spend 10 minutes fighting it to prove your mathematical courage.", correct: false, explain: "Stubbornly fighting a trap question destroys your time management and costs you easy marks." },
        { text: "Skip it immediately without guilt, saving time for high-probability easy questions.", correct: true, explain: "All questions carry equal marks. An easy question gives the same +4 as a 10-minute trap." },
        { text: "Guess option C blindly without reading.", correct: false, explain: "Blind guessing triggers negative penalties." },
        { text: "Complain to the exam invigilator.", correct: false, explain: "Difficult questions are intentionally included to test triage." }
      ]
    }
  ],
  "3": [
    {
      id: "m7_c3_q1",
      question: "Why does simply reading a printed solution after getting a problem wrong create a dangerous 'Illusion of Competence'?",
      options: [
        { text: "Because reading activates passive recognition memory rather than the active neural pathways needed to retrieve and construct the solution under pressure.", correct: true, explain: "Passive reading feels easy, but you cannot reproduce the solution unassisted without active recall." },
        { text: "Because printed textbook solutions always contain errors.", correct: false, explain: "Most solutions are correct; the issue is neurological processing." },
        { text: "Because paper reflects light into your eyes.", correct: false, explain: "Nonsense explanation." },
        { text: "Because teachers do not like books.", correct: false, explain: "Textbooks are great references, but solving requires active retrieval." }
      ]
    },
    {
      id: "m7_c3_q2",
      question: "What is the purpose of the 48-Hour Unassisted Reattempt Protocol in mistake analysis?",
      options: [
        { text: "To verify whether your brain has formed a permanent first-principles mental model rather than short-term working memory recall.", correct: true, explain: "After 48 hours, superficial short-term memory has faded. If you can still solve it cleanly, you have truly mastered the concept." },
        { text: "To waste time before the exam.", correct: false, explain: "Targeted re-attempts are the highest ROI study technique." },
        { text: "To memorize the final number answer.", correct: false, explain: "Memorizing numbers is useless in competitive tests where numbers are altered." },
        { text: "To copy the solution into three notebooks.", correct: false, explain: "Mindless copying does not build reasoning ability." }
      ]
    }
  ],
  "4": [
    {
      id: "m7_c4_q1",
      question: "According to cognitive neuroscience, what critical process occurs during 8 hours of sleep following an intense study session?",
      options: [
        { text: "Memory consolidation: the hippocampus replays synaptic patterns and transfers short-term memories into permanent long-term cortical networks.", correct: true, explain: "Sleep is when physical learning takes place in the brain. Sleep deprivation cuts memory retention by up to 40%." },
        { text: "The brain turns off completely and performs zero chemical work.", correct: false, explain: "The brain is metabolically active during sleep, reorganizing neural circuits." },
        { text: "All mathematical formulas are erased to make room for dreams.", correct: false, explain: "Dreams assist in emotional and contextual memory processing." },
        { text: "Blood flow stops to rest the skull.", correct: false, explain: "Biological impossibility." }
      ]
    },
    {
      id: "m7_c4_q2",
      question: "In the Feynman Technique, how do you know you have truly mastered a difficult scientific concept?",
      options: [
        { text: "When you can explain it in simple, everyday language to someone with zero background without relying on jargon or memorized phrases.", correct: true, explain: "Simplicity is the ultimate sign of deep conceptual understanding. Jargon often conceals confusion." },
        { text: "When you have memorized the textbook chapter word-for-word.", correct: false, explain: "Rote memorization breaks down the moment question phrasing changes." },
        { text: "When you highlight the entire page in three neon colors.", correct: false, explain: "Highlighting is passive and produces negligible retention." },
        { text: "When you buy the most expensive textbook.", correct: false, explain: "Ownership of books does not equal mastery." }
      ]
    }
  ]
};

// 2. KNOWLEDGE CHECK RENDERER
window.renderM7KnowledgeCheck = function(chapterNum, state) {
  const container = document.getElementById(`m7-kc-container-${chapterNum}`);
  if (!container) return;

  const questions = (window.MODULE_7_KNOWLEDGE_CHECKS && window.MODULE_7_KNOWLEDGE_CHECKS[String(chapterNum)]) || [];
  if (!questions.length) {
    container.innerHTML = `<div style="color:#64748b; font-size:13px;">No knowledge check questions available.</div>`;
    return;
  }

  const userAnswers = (state.m7KcAnswers && state.m7KcAnswers[chapterNum]) || {};

  container.innerHTML = questions.map((q, qIdx) => {
    const userSelectedIdx = userAnswers[q.id];
    const isAnswered = typeof userSelectedIdx === "number";

    return `
      <div style="background:#f8fafc; border:1.5px solid #e2e8f0; border-radius:14px; padding:20px; margin-bottom:18px;">
        <div style="display:flex; align-items:flex-start; gap:12px; margin-bottom:14px;">
          <span style="background:#0f172a; color:#ffffff !important; width:28px; height:28px; border-radius:8px; display:inline-flex; align-items:center; justify-content:center; font-size:13px; font-weight:800; flex-shrink:0;">
            ${qIdx + 1}
          </span>
          <strong style="font-size:15px; color:#0f172a !important; line-height:1.5;">${q.question}</strong>
        </div>

        <div style="display:grid; grid-template-columns:1fr; gap:10px; margin-bottom:10px;">
          ${q.options.map((opt, optIdx) => {
            let optStyle = "padding:12px 16px; border-radius:10px; font-size:13.5px; border:1.5px solid #cbd5e1; background:#ffffff; color:#1e293b !important; text-align:left; cursor:pointer; transition:all 0.15s ease; font-weight:550;";
            let optIcon = String.fromCharCode(65 + optIdx) + ". ";
            
            if (isAnswered) {
              if (opt.correct) {
                optStyle = "padding:12px 16px; border-radius:10px; font-size:13.5px; border:2px solid #10b981; background:#dcfce7; color:#14532d !important; font-weight:750; text-align:left;";
                optIcon = "✓ ";
              } else if (userSelectedIdx === optIdx) {
                optStyle = "padding:12px 16px; border-radius:10px; font-size:13.5px; border:2px solid #ef4444; background:#fee2e2; color:#7f1d1d !important; font-weight:750; text-align:left;";
                optIcon = "✗ ";
              } else {
                optStyle = "padding:12px 16px; border-radius:10px; font-size:13.5px; border:1px solid #e2e8f0; background:#f8fafc; color:#94a3b8 !important; text-align:left; opacity:0.65;";
              }
            }

            return `
              <button class="m7-kc-opt-btn" 
                      data-ch="${chapterNum}" 
                      data-qid="${q.id}" 
                      data-optidx="${optIdx}" 
                      style="${optStyle}"
                      ${isAnswered ? "disabled" : ""}>
                <span style="font-weight:800; margin-right:6px;">${optIcon}</span>
                ${opt.text}
              </button>
            `;
          }).join("")}
        </div>

        ${isAnswered ? `
          <div style="margin-top:12px; padding:12px 16px; border-radius:10px; font-size:13px; line-height:1.6; ${q.options[userSelectedIdx]?.correct ? 'background:#ecfdf5; border:1px solid #a7f3d0; color:#065f46 !important;' : 'background:#fff1f2; border:1px solid #fecdd3; color:#9f1239 !important;'}">
            <strong style="color:inherit !important;">${q.options[userSelectedIdx]?.correct ? 'Correct! ✓' : 'First-Principles Takeaway:'}</strong> ${q.options[userSelectedIdx]?.explain || q.options.find(o=>o.correct)?.explain}
          </div>
        ` : ''}
      </div>
    `;
  }).join("");

  container.querySelectorAll(".m7-kc-opt-btn").forEach(btn => {
    btn.onclick = () => {
      const chNum = btn.getAttribute("data-ch");
      const qid = btn.getAttribute("data-qid");
      const optIdx = parseInt(btn.getAttribute("data-optidx"), 10);

      if (!state.m7KcAnswers) state.m7KcAnswers = {};
      if (!state.m7KcAnswers[chNum]) state.m7KcAnswers[chNum] = {};
      state.m7KcAnswers[chNum][qid] = optIdx;

      window.renderM7KnowledgeCheck(chNum, state);
    };
  });
};

// 3. CHAPTER 1: HOW COMPETITIVE QUESTIONS DIFFER
window.renderIITM7Chapter1 = function(state, ch, isCompleted, isUnlocked) {
  return `
    <div class="iit-chapter-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 16px;">
      
      <!-- CHAPTER HERO -->
      <div class="iit-m7-theme-hero" style="background:linear-gradient(135deg, #1e1b4b 0%, #312e81 45%, #4338ca 100%) !important; border-radius:20px; padding:32px 36px; margin-bottom:28px; box-shadow:0 12px 32px rgba(49, 46, 129, 0.28); color:#ffffff !important; border:1px solid rgba(255,255,255,0.15);">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:6px 14px; border-radius:999px; font-size:12px; font-weight:800; letter-spacing:0.8px; text-transform:uppercase; margin-bottom:12px; color:#ffffff !important;">
          <span>🎯 CHAPTER 01 • FUTURE JEE & IIT PREPARATION SKILLS</span>
          <span style="opacity:0.6;">|</span>
          <span>COGNITIVE SHIFT</span>
        </div>
        <h1 style="font-size:32px; font-weight:900; margin:0 0 12px 0; color:#ffffff !important; letter-spacing:-0.5px;">How Competitive Questions Differ</h1>
        <p style="font-size:15px; color:#c7d2fe !important; margin:0 0 20px 0; max-width:840px; line-height:1.65;">
          The transition from standard school examinations to prestigious national competitive contests like JEE, NEET, and Olympiads is not simply a matter of "more difficult calculations". It represents a fundamental shift in cognitive architecture: moving from single-step pattern matching to multi-concept synthesis and first-principles modeling.
        </p>

        <!-- The 4 Core Paradigm Differences Callout -->
        <div style="background:rgba(15, 23, 42, 0.5); border:1px solid rgba(199, 210, 254, 0.25); border-radius:14px; padding:16px 20px;">
          <div style="font-size:12px; font-weight:800; color:#a5b4fc !important; text-transform:uppercase; margin-bottom:8px;">The 4 Dimensional Shifts:</div>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:10px; font-size:13px; font-weight:750;">
            <div style="background:#312e81; color:#ffffff !important; padding:8px 12px; border-radius:8px;">1. Multi-Step vs Direct</div>
            <div style="background:#312e81; color:#ffffff !important; padding:8px 12px; border-radius:8px;">2. Synthesis vs Silos</div>
            <div style="background:#312e81; color:#ffffff !important; padding:8px 12px; border-radius:8px;">3. Traps vs Hints</div>
            <div style="background:#10b981; color:#ffffff !important; padding:8px 12px; border-radius:8px;">4. First-Principles Logic</div>
          </div>
        </div>
      </div>

      <!-- SECTION 1: ARCHITECTURAL COMPARISON MATRIX -->
      <div class="iit-m8-section-card">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
          <span style="background:#e0e7ff; color:#4338ca; width:36px; height:36px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; font-size:18px; font-weight:850;">1</span>
          <h3 style="font-size:20px; font-weight:850; color:#0f172a !important; margin:0;">School Exam Questions vs Competitive Questions</h3>
        </div>
        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:16px;">
          Compare the two mindsets across critical cognitive dimensions:
        </p>

        <div style="overflow-x:auto; margin-bottom:18px;">
          <table style="width:100%; border-collapse:collapse; font-size:13.5px; border:1px solid #cbd5e1; border-radius:10px;">
            <thead>
              <tr style="background:#f1f5f9; border-bottom:2px solid #cbd5e1; text-align:left;">
                <th style="padding:12px; color:#1e293b; font-weight:800;">Dimension</th>
                <th style="padding:12px; color:#475569; font-weight:800;">School Board Examination</th>
                <th style="padding:12px; color:#4338ca; font-weight:800;">JEE / Competitive Level</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom:1px solid #e2e8f0;">
                <td style="padding:12px; font-weight:bold; color:#1e293b;">Primary Goal</td>
                <td style="padding:12px; color:#475569;">Verifying syllabus coverage & formula recall</td>
                <td style="padding:12px; color:#4338ca; font-weight:bold;">Ranking applicants through deep problem solving</td>
              </tr>
              <tr style="border-bottom:1px solid #e2e8f0;">
                <td style="padding:12px; font-weight:bold; color:#1e293b;">Question Structure</td>
                <td style="padding:12px; color:#475569;">Single-concept, explicit givens, plug-and-chug</td>
                <td style="padding:12px; color:#4338ca; font-weight:bold;">Multi-concept synthesis, unstated assumptions</td>
              </tr>
              <tr style="border-bottom:1px solid #e2e8f0;">
                <td style="padding:12px; font-weight:bold; color:#1e293b;">Option Traps</td>
                <td style="padding:12px; color:#475569;">Random guesses as obvious distractors</td>
                <td style="padding:12px; color:#4338ca; font-weight:bold;">Psychological decoys computed from common mistakes</td>
              </tr>
              <tr style="border-bottom:1px solid #e2e8f0;">
                <td style="padding:12px; font-weight:bold; color:#1e293b;">Time Pressure</td>
                <td style="padding:12px; color:#475569;">Generous: ~3 to 5 minutes per mark</td>
                <td style="padding:12px; color:#4338ca; font-weight:bold;">Extreme: ~2 minutes to read, model, solve & bubble</td>
              </tr>
              <tr>
                <td style="padding:12px; font-weight:bold; color:#1e293b;">Marking Scheme</td>
                <td style="padding:12px; color:#475569;">Generous step-marking; no negative penalties</td>
                <td style="padding:12px; color:#4338ca; font-weight:bold;">Severe negative marking (+4 / -1); guesses destroy rank</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- SECTION 2: WORKED COMPARATIVE CASE STUDY -->
      <div class="iit-m8-section-card">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
          <span style="background:#eff6ff; color:#2563eb; width:36px; height:36px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; font-size:18px; font-weight:850;">2</span>
          <h3 style="font-size:20px; font-weight:850; color:#0f172a !important; margin:0;">Case Study: The Moving Train Problem</h3>
        </div>
        
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:18px;">
          <!-- School Version -->
          <div style="background:#f8fafc; border:1.5px solid #cbd5e1; border-radius:12px; padding:18px;">
            <div style="display:inline-block; background:#e2e8f0; color:#475569; padding:4px 10px; border-radius:6px; font-size:11.5px; font-weight:800; margin-bottom:8px;">SCHOOL BOARD LEVEL</div>
            <p style="font-size:13.5px; color:#334155; line-height:1.6; margin:0 0 10px 0;">
              "A train moves with a constant speed of $15\text{ m/s}$. How far does it travel in $20\text{ seconds}$?"
            </p>
            <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:8px; padding:12px; font-size:13px; color:#0f172a;">
              <strong>Step 1:</strong> Distance $d = v \times t$<br>
              <strong>Step 2:</strong> $d = 15 \times 20 = 300\text{ meters}$.<br>
              <span style="color:#15803d; font-weight:700;">✓ Pure direct substitution. No traps.</span>
            </div>
          </div>

          <!-- Competitive Version -->
          <div style="background:#f0fdf4; border:1.5px solid #86efac; border-radius:12px; padding:18px;">
            <div style="display:inline-block; background:#dcfce7; color:#15803d; padding:4px 10px; border-radius:6px; font-size:11.5px; font-weight:800; margin-bottom:8px;">JEE / COMPETITIVE LEVEL</div>
            <p style="font-size:13.5px; color:#14532d; line-height:1.6; margin:0 0 10px 0;">
              "A $150\text{m}$ long train traveling at $54\text{ km/h}$ enters a $250\text{m}$ long tunnel. How many seconds elapse from when the engine enters to when the rear carriage clears?"
            </p>
            <div style="background:#ffffff; border:1px solid #bbf7d0; border-radius:8px; padding:12px; font-size:13px; color:#0f172a;">
              <strong>Trap 1:</strong> Units must be converted: $54 \times \frac{5}{18} = 15\text{ m/s}$.<br>
              <strong>Trap 2:</strong> Total distance = Train + Tunnel = $150 + 250 = 400\text{ m}$!<br>
              <strong>Step 3:</strong> $t = \frac{400}{15} = 26.67\text{ seconds}$.<br>
              <span style="color:#2563eb; font-weight:700;">➔ Requires geometric modeling + unit conversion.</span>
            </div>
          </div>
        </div>

        <div class="iit-m8-callout amber">
          <strong>⚠️ The Decoy Trap:</strong> The competitive paper will deliberately include $16.67\text{ s}$ as Option B (calculated using only $250\text{m}$ tunnel length). Over 40% of hurried students pick B and lose negative marks!
        </div>
      </div>

      <!-- SECTION 3: DECONSTRUCTING MULTI-CONCEPT PROBLEMS -->
      <div class="iit-m8-section-card">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
          <span style="background:#faf5ff; color:#7e22ce; width:36px; height:36px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; font-size:18px; font-weight:850;">3</span>
          <h3 style="font-size:20px; font-weight:850; color:#0f172a !important; margin:0;">Deconstructing Multi-Concept Problems: The 4-Stage Protocol</h3>
        </div>
        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:16px;">
          When an advanced problem looks overwhelming, top rankers never freeze. They deploy a structured deconstruction heuristic:
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:14px; margin-bottom:16px;">
          <div class="iit-m8-subcard">
            <strong style="color:#0f172a !important;">Stage 1: The First-Principles Blueprint:</strong>
            <div style="margin-top:4px;">Draw a clean physical diagram. Label all forces, vectors, lengths, and coordinate axes. Never compute in your head!</div>
          </div>
          <div class="iit-m8-subcard">
            <strong style="color:#0f172a !important;">Stage 2: Isolate the Bridge Variables:</strong>
            <div style="margin-top:4px;">Identify which unknown variable links Concept A to Concept B (e.g. Work-Energy theorem yields velocity $v$, which then feeds centripetal acceleration $a_c = \frac{v^2}{r}$).</div>
          </div>
          <div class="iit-m8-subcard">
            <strong style="color:#0f172a !important;">Stage 3: Dimensional Sanity Check:</strong>
            <div style="margin-top:4px;">Verify that the algebraic formula is dimensionally homogenous before plugging in raw numbers.</div>
          </div>
          <div class="iit-m8-subcard">
            <strong style="color:#0f172a !important;">Stage 4: Extreme Case Limiting Analysis:</strong>
            <div style="margin-top:4px;">Test edge cases: What happens if mass $m \to 0$ or angle $\theta \to 0^\circ$? Does the equation behave as expected?</div>
          </div>
        </div>
      </div>

      <!-- KNOWLEDGE CHECK & COMPLETION -->
      <div class="iit-m8-section-card">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:18px;">
          <span style="background:#4338ca; color:#ffffff !important; width:36px; height:36px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; font-size:18px; font-weight:850;">✓</span>
          <h3 style="font-size:20px; font-weight:850; color:#0f172a !important; margin:0;">Chapter 1 Knowledge Check & Mastery</h3>
        </div>
        <div id="m7-kc-container-1"></div>

        <div style="margin-top:28px; text-align:right;">
          <button id="btn-complete-m7-c1" class="fn-btn-primary-start" style="padding:14px 34px; font-size:15px; font-weight:800; background:#4338ca; border-color:#4338ca;">
            <span>${isCompleted ? "Chapter 1 Completed ✓ (Review)" : "Complete Chapter 1 & Unlock Speed + Accuracy ➔"}</span>
          </button>
        </div>
      </div>
    </div>
  `;
};

// 4. CHAPTER 2: SPEED + ACCURACY BALANCE
window.renderIITM7Chapter2 = function(state, ch, isCompleted, isUnlocked) {
  return `
    <div class="iit-chapter-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 16px;">
      
      <!-- CHAPTER HERO -->
      <div class="iit-m7-theme-hero" style="background:linear-gradient(135deg, #0369a1 0%, #0284c7 45%, #0ea5e9 100%) !important; border-radius:20px; padding:32px 36px; margin-bottom:28px; box-shadow:0 12px 32px rgba(2, 132, 199, 0.28); color:#ffffff !important; border:1px solid rgba(255,255,255,0.15);">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:6px 14px; border-radius:999px; font-size:12px; font-weight:800; letter-spacing:0.8px; text-transform:uppercase; margin-bottom:12px; color:#ffffff !important;">
          <span>⚡ CHAPTER 02 • FUTURE JEE & IIT PREPARATION SKILLS</span>
          <span style="opacity:0.6;">|</span>
          <span>CALIBRATED EXECUTION</span>
        </div>
        <h1 style="font-size:32px; font-weight:900; margin:0 0 12px 0; color:#ffffff !important; letter-spacing:-0.5px;">Balancing Speed and Accuracy</h1>
        <p style="font-size:15px; color:#e0f2fe !important; margin:0 0 20px 0; max-width:840px; line-height:1.65;">
          The single biggest myth in competitive examinations is that the fastest student wins. In reality, rushing without accuracy destroys scores through negative marking. True competitive speed is calm, disciplined efficiency built on deep conceptual mastery.
        </p>

        <!-- Accuracy Rule Callout -->
        <div style="background:rgba(15, 23, 42, 0.5); border:1px solid rgba(186, 230, 253, 0.25); border-radius:14px; padding:16px 20px;">
          <div style="font-size:13px; font-weight:800; color:#38bdf8 !important;">THE ACCURACY LAW:</div>
          <div style="font-size:14px; color:#f0f9ff; margin-top:4px; line-height:1.6;">
            Accuracy is the foundation; speed is the ceiling. You must build high accuracy (90%+) first before trying to shave seconds off your solving time. Speed built on weak accuracy only accelerates failure.
          </div>
        </div>
      </div>

      <!-- SECTION 1: THE SPEED-ACCURACY PARADOX -->
      <div class="iit-m8-section-card">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
          <span style="background:#e0f2fe; color:#0369a1; width:36px; height:36px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; font-size:18px; font-weight:850;">1</span>
          <h3 style="font-size:20px; font-weight:850; color:#0f172a !important; margin:0;">The Speed-Accuracy Paradox: Mathematical Proof</h3>
        </div>
        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:16px;">
          Consider two students taking a 30-question test with +4 marks for a correct answer and -1 mark for an incorrect answer:
        </p>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:18px;">
          <div style="background:#fef2f2; border:1.5px solid #fecaca; border-radius:12px; padding:18px;">
            <div style="font-size:12px; font-weight:800; color:#dc2626;">STUDENT A (THE HURRIED RUSHER)</div>
            <div style="font-size:14px; color:#1e293b; margin-top:6px;">Attempted: <strong>30 questions (100% test)</strong></div>
            <div style="font-size:14px; color:#1e293b;">Correct: 15 | Incorrect: 15 (Accuracy = 50%)</div>
            <div style="font-size:18px; font-weight:900; color:#dc2626; margin-top:8px; font-family:monospace;">
              Net Score = (15 × 4) - (15 × 1) = 60 - 15 = 45 marks
            </div>
            <div style="font-size:12.5px; color:#ef4444; margin-top:4px;">Lost 15 marks to negative penalties + forfeited 60 marks!</div>
          </div>

          <div style="background:#f0fdf4; border:1.5px solid #bbf7d0; border-radius:12px; padding:18px;">
            <div style="font-size:12px; font-weight:800; color:#15803d;">STUDENT B (THE CALIBRATED SOLVER)</div>
            <div style="font-size:14px; color:#1e293b; margin-top:6px;">Attempted: <strong>20 questions (Carefully selected)</strong></div>
            <div style="font-size:14px; color:#1e293b;">Correct: 19 | Incorrect: 1 (Accuracy = 95%)</div>
            <div style="font-size:18px; font-weight:900; color:#15803d; margin-top:8px; font-family:monospace;">
              Net Score = (19 × 4) - (1 × 1) = 76 - 1 = 75 marks
            </div>
            <div style="font-size:12.5px; color:#16a34a; margin-top:4px;">Scored <strong>+30 marks higher (67% higher rank!)</strong> with fewer attempts!</div>
          </div>
        </div>
      </div>

      <!-- SECTION 2: 4 AVOIDABLE ERROR TRIGGERS -->
      <div class="iit-m8-section-card">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
          <span style="background:#fee2e2; color:#dc2626; width:36px; height:36px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; font-size:18px; font-weight:850;">2</span>
          <h3 style="font-size:20px; font-weight:850; color:#0f172a !important; margin:0;">The 4 Root Causes of Avoidable Exam Errors</h3>
        </div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px;">
          <div class="iit-m8-subcard">
            <strong style="color:#0f172a !important;">1. Qualifier Blindness:</strong>
            <div style="margin-top:4px;">Skipping words like <em>"NOT", "EXCEPT", "MINIMUM", "STATIONARY"</em>. You solve for the true condition and pick the exact wrong option!</div>
          </div>
          <div class="iit-m8-subcard">
            <strong style="color:#0f172a !important;">2. Scratchpad Chaos:</strong>
            <div style="margin-top:4px;">Cramming calculations in messy corner margins. You drop minus signs or misread your own '7' as a '1'.</div>
          </div>
          <div class="iit-m8-subcard">
            <strong style="color:#0f172a !important;">3. Unit Mismatch Slips:</strong>
            <div style="margin-top:4px;">Mixing centimeters with meters or minutes with seconds. Forgetting to convert $km/h \to m/s$ ($\times \frac{5}{18}$).</div>
          </div>
          <div class="iit-m8-subcard">
            <strong style="color:#0f172a !important;">4. Mental Arithmetic Rush:</strong>
            <div style="margin-top:4px;">Trying to compute three lines of algebra mentally without writing intermediate expressions.</div>
          </div>
        </div>
      </div>

      <!-- SECTION 3: THE 3-TIER QUESTION TRIAGE SYSTEM -->
      <div class="iit-m8-section-card">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
          <span style="background:#fef3c7; color:#b45309; width:36px; height:36px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; font-size:18px; font-weight:850;">3</span>
          <h3 style="font-size:20px; font-weight:850; color:#0f172a !important; margin:0;">The 3-Tier Question Triage Framework</h3>
        </div>
        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:16px;">
          Top rankers never solve questions in simple sequential order (1 to 30). They triage the exam into three distinct difficulty rounds:
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:14px; margin-bottom:18px;">
          <div style="background:#f0fdf4; border:1.5px solid #86efac; border-radius:12px; padding:18px;">
            <div style="display:inline-block; background:#dcfce7; color:#15803d; padding:3px 10px; border-radius:6px; font-size:11.5px; font-weight:800;">ROUND 1 • INSTANT WINS</div>
            <h4 style="margin:8px 0 4px 0; color:#0f172a !important; font-size:16px;">Tier 1: Easy Questions</h4>
            <div style="font-size:13px; color:#475569; line-height:1.6;">
              Method is immediately obvious. Requires 1 or 2 standard steps. Solve immediately to build psychological momentum and guarantee marks!
            </div>
          </div>

          <div style="background:#eff6ff; border:1.5px solid #93c5fd; border-radius:12px; padding:18px;">
            <div style="display:inline-block; background:#dbeafe; color:#1d4ed8; padding:3px 10px; border-radius:6px; font-size:11.5px; font-weight:800;">ROUND 2 • STRATEGIC SOLVES</div>
            <h4 style="margin:8px 0 4px 0; color:#0f172a !important; font-size:16px;">Tier 2: Medium Questions</h4>
            <div style="font-size:13px; color:#475569; line-height:1.6;">
              Concept is familiar, but requires 3 to 4 algebraic steps or intermediate variables. Mark and solve systematically in your second pass.
            </div>
          </div>

          <div style="background:#fffbeb; border:1.5px solid #fde68a; border-radius:12px; padding:18px;">
            <div style="display:inline-block; background:#fef3c7; color:#92400e; padding:3px 10px; border-radius:6px; font-size:11.5px; font-weight:800;">ROUND 3 • TIME TRAPS</div>
            <h4 style="margin:8px 0 4px 0; color:#0f172a !important; font-size:16px;">Tier 3: Difficult Traps</h4>
            <div style="font-size:13px; color:#475569; line-height:1.6;">
              Unfamiliar geometry, complex algebraic roots, or heavy text. Skip immediately! Never sacrifice 3 easy questions for 1 high-friction problem.
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 4: THE 3-PASS EXAM PROTOCOL -->
      <div class="iit-m8-section-card">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
          <span style="background:#faf5ff; color:#7e22ce; width:36px; height:36px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; font-size:18px; font-weight:850;">4</span>
          <h3 style="font-size:20px; font-weight:850; color:#0f172a !important; margin:0;">The 3-Pass Exam Time Allocation Protocol</h3>
        </div>
        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
          For a standard 90-minute examination paper, divide your time into three non-negotiable phases:
        </p>
        <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:12px; padding:18px; margin-bottom:16px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <strong style="color:#0f172a !important; font-size:14px;">• Pass 1 (0 to 35 mins):</strong>
            <span style="color:#2563eb; font-weight:800; font-size:13px;">Secure 50% Marks</span>
          </div>
          <div style="font-size:13px; color:#475569; line-height:1.6; margin-bottom:12px;">
            Sweep through questions 1 to 30. Solve ONLY Easy questions. If a problem stalls for $>90\text{ seconds}$, mark it as Medium or Hard and skip instantly.
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <strong style="color:#0f172a !important; font-size:14px;">• Pass 2 (35 to 75 mins):</strong>
            <span style="color:#16a34a; font-weight:800; font-size:13px;">Push to 80%+ Marks</span>
          </div>
          <div style="font-size:13px; color:#475569; line-height:1.6; margin-bottom:12px;">
            Return to the flagged Medium questions. Since you already secured base marks, cognitive anxiety is low and problem-solving channels are primed.
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <strong style="color:#0f172a !important; font-size:14px;">• Pass 3 (75 to 90 mins):</strong>
            <span style="color:#7e22ce; font-weight:800; font-size:13px;">Verification & Sanity Checks</span>
          </div>
          <div style="font-size:13px; color:#475569; line-height:1.6;">
            Perform dimensional checks, verify units, and re-read qualifiers on answered questions. Attempt 1 or 2 solvable Hard questions only if time permits.
          </div>
        </div>
      </div>

      <!-- SECTION 5: THE SCRATCHPAD CLEANLINESS PROTOCOL -->
      <div class="iit-m8-section-card">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
          <span style="background:#ecfeff; color:#0e7490; width:36px; height:36px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; font-size:18px; font-weight:850;">5</span>
          <h3 style="font-size:20px; font-weight:850; color:#0f172a !important; margin:0;">The Scratchpad Cleanliness Protocol</h3>
        </div>
        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:16px;">
          Empirical research on exam performance shows that over <strong>35% of calculation errors</strong> occur because students scribble illegibly across scratch paper and misread their own handwriting.
        </p>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:16px;">
          <div style="background:#fef2f2; border:1px solid #fecaca; border-radius:10px; padding:16px;">
            <strong style="color:#dc2626; font-size:14px;">❌ The Chaos Scratchpad:</strong>
            <ul style="margin:8px 0 0 16px; padding:0; font-size:13px; color:#475569; line-height:1.6;">
              <li>Writing sideways in random margins</li>
              <li>Mixing Q3 math with Q7 calculations</li>
              <li>Scribbling numbers over previous lines</li>
              <li>No question numbers written beside work</li>
            </ul>
          </div>
          <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:10px; padding:16px;">
            <strong style="color:#15803d; font-size:14px;">✓ The Grid Scratchpad Protocol:</strong>
            <ul style="margin:8px 0 0 16px; padding:0; font-size:13px; color:#475569; line-height:1.6;">
              <li>Divide each page into 4 ruled quadrants</li>
              <li>Write big bold question number (e.g. <strong>[Q14]</strong>)</li>
              <li>Write clear algebraic steps sequentially downwards</li>
              <li>Box the final numerical result with units</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- SECTION 6: DIMENSIONAL ANALYSIS & SANITY CHECKS -->
      <div class="iit-m8-section-card">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
          <span style="background:#fdf2f8; color:#be185d; width:36px; height:36px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; font-size:18px; font-weight:850;">6</span>
          <h3 style="font-size:20px; font-weight:850; color:#0f172a !important; margin:0;">Dimensional Analysis: The 10-Second Sanity Check</h3>
        </div>
        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
          Before bubbling in an answer or moving to the next question, perform a 10-second dimensional check. In physics, both sides of any valid equation must possess identical physical dimensions:
        </p>
        <div class="iit-m8-callout amber">
          <strong>⚡ Example:</strong> You derive a formula for escape velocity and obtain $v = \sqrt{\frac{G M}{R^2}}$. Check dimensions:<br>
          $[v] = \text{m/s} = [L T^{-1}]$<br>
          $\left[\sqrt{\frac{G M}{R^2}}\right] = \sqrt{\frac{[L^3 M^{-1} T^{-2}][M]}{[L^2]}} = \sqrt{[L T^{-2}]} = [L^{1/2} T^{-1}] \neq [L T^{-1}]$!<br>
          The units do not match! You instantly know the exponent on $R$ in the denominator must be $1$, not $2$ ($v = \sqrt{\frac{2GM}{R}}$). You just saved 5 marks without re-solving from scratch!
        </div>
      </div>

      <!-- KNOWLEDGE CHECK & COMPLETION -->
      <div class="iit-m8-section-card">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:18px;">
          <span style="background:#0284c7; color:#ffffff !important; width:36px; height:36px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; font-size:18px; font-weight:850;">✓</span>
          <h3 style="font-size:20px; font-weight:850; color:#0f172a !important; margin:0;">Chapter 2 Knowledge Check & Mastery</h3>
        </div>
        <div id="m7-kc-container-2"></div>

        <div style="margin-top:28px; text-align:right;">
          <button id="btn-complete-m7-c2" class="fn-btn-primary-start" style="padding:14px 34px; font-size:15px; font-weight:800; background:#0284c7; border-color:#0284c7;">
            <span>${isCompleted ? "Chapter 2 Completed ✓ (Review)" : "Complete Chapter 2 & Unlock Mistake Analysis ➔"}</span>
          </button>
        </div>
      </div>
    </div>
  `;
};

// 5. CHAPTER 3: MISTAKE ANALYSIS AS AN ENGINE OF GROWTH
window.renderIITM7Chapter3 = function(state, ch, isCompleted, isUnlocked) {
  return `
    <div class="iit-chapter-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 16px;">
      
      <!-- CHAPTER HERO -->
      <div class="iit-m7-theme-hero" style="background:linear-gradient(135deg, #9f1239 0%, #be123c 45%, #e11d48 100%) !important; border-radius:20px; padding:32px 36px; margin-bottom:28px; box-shadow:0 12px 32px rgba(190, 18, 60, 0.28); color:#ffffff !important; border:1px solid rgba(255,255,255,0.15);">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:6px 14px; border-radius:999px; font-size:12px; font-weight:800; letter-spacing:0.8px; text-transform:uppercase; margin-bottom:12px; color:#ffffff !important;">
          <span>🔍 CHAPTER 03 • FUTURE JEE & IIT PREPARATION SKILLS</span>
          <span style="opacity:0.6;">|</span>
          <span>DIAGNOSTIC ERROR DEBUGGING</span>
        </div>
        <h1 style="font-size:32px; font-weight:900; margin:0 0 12px 0; color:#ffffff !important; letter-spacing:-0.5px;">Mistake Analysis as Growth</h1>
        <p style="font-size:15px; color:#ffe4e6 !important; margin:0 0 20px 0; max-width:840px; line-height:1.65;">
          A mistake is not proof of failure; it is high-value diagnostic telemetry. Top rankers do not avoid mistakes—they systematically catalog, analyze, classify, and eliminate them so they never recur in an actual examination.
        </p>

        <!-- Telemetry Callout -->
        <div style="background:rgba(15, 23, 42, 0.5); border:1px solid rgba(254, 205, 211, 0.25); border-radius:14px; padding:16px 20px;">
          <div style="font-size:13px; font-weight:800; color:#fda4af !important;">THE ENGINEERING MINDSET ON MISTAKES:</div>
          <div style="font-size:14px; color:#fff1f2; margin-top:4px; line-height:1.6;">
            When a rocket engine prototype fails on the test stand, engineers celebrate the data: the telemetry revealed exactly which valve jammed under thermal stress. Treat every incorrect practice question as a telemetry readout for your brain.
          </div>
        </div>
      </div>

      <!-- SECTION 1: THE 6 CORE MISTAKE CLASSIFICATIONS -->
      <div class="iit-m8-section-card">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
          <span style="background:#fee2e2; color:#dc2626; width:36px; height:36px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; font-size:18px; font-weight:850;">1</span>
          <h3 style="font-size:20px; font-weight:850; color:#0f172a !important; margin:0;">The 6 Core Mistake Classifications</h3>
        </div>
        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:16px;">
          Never write off a wrong answer as "just careless". Diagnose its exact neurological and mechanical root cause:
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:14px; margin-bottom:18px;">
          <div class="iit-m8-subcard">
            <strong style="color:#0f172a !important;">1. Conceptual Blind Spot:</strong>
            <div style="margin-top:4px;">You fundamentally misunderstood the governing physical law (e.g. assuming normal force always equals $mg$ on an inclined plane).</div>
          </div>
          <div class="iit-m8-subcard">
            <strong style="color:#0f172a !important;">2. Reading & Qualifier Slip:</strong>
            <div style="margin-top:4px;">You read "Which of the following is INCORRECT" as "Which is correct".</div>
          </div>
          <div class="iit-m8-subcard">
            <strong style="color:#0f172a !important;">3. Arithmetic & Sign Blunder:</strong>
            <div style="margin-top:4px;">$-3 \times -4 = -12$ slip, or misplacing a decimal point by one order of magnitude.</div>
          </div>
          <div class="iit-m8-subcard">
            <strong style="color:#0f172a !important;">4. Strategic Time Misallocation:</strong>
            <div style="margin-top:4px;">Spent 9 minutes stubbornly battling one question and then rushed the final 6 easy questions in a panic.</div>
          </div>
          <div class="iit-m8-subcard">
            <strong style="color:#0f172a !important;">5. Scratchpad Disorganization:</strong>
            <div style="margin-top:4px;">Illegible handwriting caused you to copy a variable incorrectly from step 2 to step 3.</div>
          </div>
          <div class="iit-m8-subcard">
            <strong style="color:#0f172a !important;">6. Cognitive Second-Guessing:</strong>
            <div style="margin-top:4px;">You arrived at the correct answer first, panicked, overthought the question, and switched to a trap option.</div>
          </div>
        </div>
      </div>

      <!-- SECTION 2: MAINTAINING AN ACTIVE MISTAKE NOTEBOOK -->
      <div class="iit-m8-section-card">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
          <span style="background:#e0f2fe; color:#0369a1; width:36px; height:36px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; font-size:18px; font-weight:850;">2</span>
          <h3 style="font-size:20px; font-weight:850; color:#0f172a !important; margin:0;">The 6-Column Active Mistake Log Template</h3>
        </div>
        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:16px;">
          Every serious aspirant maintains a dedicated "Mistake Log" notebook. Use this systematic format:
        </p>

        <div style="overflow-x:auto; margin-bottom:16px;">
          <table style="width:100%; border-collapse:collapse; font-size:13.5px; border:1px solid #cbd5e1; border-radius:10px;">
            <thead>
              <tr style="background:#f1f5f9; border-bottom:2px solid #cbd5e1; text-align:left;">
                <th style="padding:10px; color:#1e293b;">Date & Source</th>
                <th style="padding:10px; color:#1e293b;">Target Concept</th>
                <th style="padding:10px; color:#1e293b;">Mistake Type</th>
                <th style="padding:10px; color:#1e293b;">Why I Made It</th>
                <th style="padding:10px; color:#1e293b;">First-Principles Insight</th>
                <th style="padding:10px; color:#1e293b;">Reattempt Status</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom:1px solid #e2e8f0;">
                <td style="padding:10px; font-weight:bold;">Mock 3, Q14</td>
                <td style="padding:10px;">Relative Speed</td>
                <td style="padding:10px; color:#dc2626; font-weight:bold;">Reading Slip</td>
                <td style="padding:10px;">Did not notice trains moved in OPPOSITE directions.</td>
                <td style="padding:10px; color:#15803d;">Opposite directions: $v_{\text{rel}} = v_1 + v_2$. Same direction: $|v_1 - v_2|$.</td>
                <td style="padding:10px; color:#16a34a; font-weight:bold;">Resolved ✓</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- SECTION 3: THE FIVE WHYS ROOT CAUSE ANALYSIS -->
      <div class="iit-m8-section-card">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
          <span style="background:#fef3c7; color:#b45309; width:36px; height:36px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; font-size:18px; font-weight:850;">3</span>
          <h3 style="font-size:20px; font-weight:850; color:#0f172a !important; margin:0;">The 'Five Whys' Root Cause Protocol</h3>
        </div>
        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:16px;">
          Originated by Sakichi Toyoda for industrial manufacturing quality control, the Five Whys protocol drills through superficial excuses to reach the foundational psychological or mechanical cause:
        </p>
        <div style="background:#f8fafc; border:1.5px solid #cbd5e1; border-radius:12px; padding:18px; font-size:13.5px; color:#334155; line-height:1.8;">
          <div><strong>• Why 1:</strong> Why did I get Question 18 wrong? <em>Because my calculation of acceleration was incorrect.</em></div>
          <div><strong>• Why 2:</strong> Why was the acceleration calculation incorrect? <em>Because I plugged in mass as 500 grams instead of 0.5 kg.</em></div>
          <div><strong>• Why 3:</strong> Why did I forget to convert grams to kilograms? <em>Because I rushed to calculate the formula without writing down the given values first.</em></div>
          <div><strong>• Why 4:</strong> Why did I rush without writing given values? <em>Because I saw only 8 minutes left on the mock timer and felt anxious.</em></div>
          <div><strong>• Why 5 (ROOT CAUSE):</strong> Why was I running out of time? <em>Because in Round 1, I spent 7 stubborn minutes fighting Question 6 instead of skipping it!</em></div>
        </div>
        <p style="font-size:14px; color:#15803d; font-weight:700; margin-top:12px;">
          ➔ The real cure for Question 18 was not studying more physics; it was fixing test triage discipline in Round 1!
        </p>
      </div>

      <!-- SECTION 4: THE 48-HOUR REATTEMPT PROTOCOL -->
      <div class="iit-m8-section-card">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:14px;">
          <span style="background:#ecfdf5; color:#059669; width:36px; height:36px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; font-size:18px; font-weight:850;">4</span>
          <h3 style="font-size:20px; font-weight:850; color:#0f172a !important; margin:0;">The 48-Hour Unassisted Reattempt Protocol</h3>
        </div>
        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
          Reading a printed solution creates an <strong>illusion of competence</strong>. You nod along and think "Oh, that makes sense," but your brain has not built the neural pathways to solve it independently.
        </p>
        <div class="iit-m8-callout emerald">
          <strong>🔁 The Protocol:</strong> When you miss a question, read the explanation once. Then <strong>close the book</strong>. Wait 48 hours. Reattempt the question from a blank scratchpad without peeking. If you can solve it cleanly from first principles, the concept is permanently mastered!
        </div>
      </div>

      <!-- KNOWLEDGE CHECK & COMPLETION -->
      <div class="iit-m8-section-card">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:18px;">
          <span style="background:#be123c; color:#ffffff !important; width:36px; height:36px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; font-size:18px; font-weight:850;">✓</span>
          <h3 style="font-size:20px; font-weight:850; color:#0f172a !important; margin:0;">Chapter 3 Knowledge Check & Mastery</h3>
        </div>
        <div id="m7-kc-container-3"></div>

        <div style="margin-top:28px; text-align:right;">
          <button id="btn-complete-m7-c3" class="fn-btn-primary-start" style="padding:14px 34px; font-size:15px; font-weight:800; background:#be123c; border-color:#be123c;">
            <span>${isCompleted ? "Chapter 3 Completed ✓ (Review)" : "Complete Chapter 3 & Unlock Study Strategy ➔"}</span>
          </button>
        </div>
      </div>
    </div>
  `;
};

// 6. CHAPTER 4: LONG-TERM STUDY STRATEGY & COGNITIVE STAMINA
window.renderIITM7Chapter4 = function(state, ch, isCompleted, isUnlocked) {
  return `
    <div class="iit-chapter-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 16px;">
      
      <!-- CHAPTER HERO -->
      <div class="iit-m7-theme-hero" style="background:linear-gradient(135deg, #4338ca 0%, #6366f1 45%, #818cf8 100%) !important; border-radius:20px; padding:32px 36px; margin-bottom:28px; box-shadow:0 12px 32px rgba(99, 102, 241, 0.28); color:#ffffff !important; border:1px solid rgba(255,255,255,0.15);">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:6px 14px; border-radius:999px; font-size:12px; font-weight:800; letter-spacing:0.8px; text-transform:uppercase; margin-bottom:12px; color:#ffffff !important;">
          <span>🧠 CHAPTER 04 • FUTURE JEE & IIT PREPARATION SKILLS</span>
          <span style="opacity:0.6;">|</span>
          <span>STRATEGIC TIME & ENERGY MANAGEMENT</span>
        </div>
        <h1 style="font-size:32px; font-weight:900; margin:0 0 12px 0; color:#ffffff !important; letter-spacing:-0.5px;">Long-Term Study Strategy</h1>
        <p style="font-size:15px; color:#e0e7ff !important; margin:0 0 20px 0; max-width:840px; line-height:1.65;">
          Preparing for competitive engineering examinations is a multi-year marathon, not an overnight sprint. Success belongs to students with structured daily study architecture, disciplined prioritization boards, active recall habits, and protected sleep schedules.
        </p>

        <!-- Long-Term Strategy Callout -->
        <div style="background:rgba(15, 23, 42, 0.5); border:1px solid rgba(224, 231, 255, 0.25); border-radius:14px; padding:16px 20px;">
          <div style="font-size:13px; font-weight:800; color:#a5b4fc !important;">THE CONSISTENCY LAW:</div>
          <div style="font-size:14px; color:#f5f3ff; margin-top:4px; line-height:1.6;">
            Two hours of focused, active problem solving every single day for 6 months beats studying 14 hours on weekends while burning out by month two. Consistency is the true multiplier of human intelligence.
          </div>
        </div>
      </div>

      <!-- SECTION 1: STRATEGIC PLANNING & BACKWARD SCHEDULING -->
      <div class="iit-m8-section-card">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
          <span style="background:#e0e7ff; color:#4338ca; width:36px; height:36px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; font-size:18px; font-weight:850;">1</span>
          <h3 style="font-size:20px; font-weight:850; color:#0f172a !important; margin:0;">Backward Milestone Planning from Long-Term Deadlines</h3>
        </div>
        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:16px;">
          Never plan forward from today by guessing what you feel like studying. Plan backward from your target milestone:
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px; margin-bottom:18px;">
          <div class="iit-m8-subcard">
            <strong style="color:#0f172a !important;">1. Six-Month Vision:</strong>
            <div style="margin-top:4px;">Establish broad mastery goals across Physics, Chemistry, and Math foundations.</div>
          </div>
          <div class="iit-m8-subcard">
            <strong style="color:#0f172a !important;">2. Monthly Block Milestones:</strong>
            <div style="margin-top:4px;">Allocate 4-week thematic sprints: Weeks 1-3 for deep learning, Week 4 for integrated diagnostic testing.</div>
          </div>
          <div class="iit-m8-subcard">
            <strong style="color:#0f172a !important;">3. Weekly Sprint Commitments:</strong>
            <div style="margin-top:4px;">Break chapters into concrete deliverables (e.g. "Solve 25 mechanics problems and update mistake log").</div>
          </div>
          <div class="iit-m8-subcard">
            <strong style="color:#0f172a !important;">4. Daily 90-Minute Focus Blocks:</strong>
            <div style="margin-top:4px;">Two uninterrupted 45-minute deep work intervals separated by a 10-minute physical walk. Zero phones or notifications!</div>
          </div>
        </div>
      </div>

      <!-- SECTION 2: THE 3-TIER ACADEMIC PRIORITY BOARD -->
      <div class="iit-m8-section-card">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
          <span style="background:#eff6ff; color:#2563eb; width:36px; height:36px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; font-size:18px; font-weight:850;">2</span>
          <h3 style="font-size:20px; font-weight:850; color:#0f172a !important; margin:0;">The 3-Tier Academic Priority Board</h3>
        </div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:14px; margin-bottom:16px;">
          <div style="background:#fee2e2; border:1.5px solid #fecdd3; border-radius:12px; padding:18px;">
            <div style="font-size:11.5px; font-weight:850; color:#dc2626;">TIER 1 • TOP IMPACT</div>
            <h4 style="margin:6px 0 4px 0; color:#0f172a !important; font-size:16px;">Must Master (Core Bottlenecks)</h4>
            <div style="font-size:13px; color:#475569; line-height:1.6;">
              Foundational concepts you currently struggle with. If Kinematics or Factorization is shaky, everything built on top will collapse. Spend 60% of weekly effort here.
            </div>
          </div>

          <div style="background:#eff6ff; border:1.5px solid #bfdbfe; border-radius:12px; padding:18px;">
            <div style="font-size:11.5px; font-weight:850; color:#1d4ed8;">TIER 2 • PRACTICE & EXPANSION</div>
            <h4 style="margin:6px 0 4px 0; color:#0f172a !important; font-size:16px;">Should Practise (Solidifying)</h4>
            <div style="font-size:13px; color:#475569; line-height:1.6;">
              Topics you understand conceptually, but where solving speed or multi-step accuracy needs sharpening. Spend 30% of weekly effort here.
            </div>
          </div>

          <div style="background:#f0fdf4; border:1.5px solid #bbf7d0; border-radius:12px; padding:18px;">
            <div style="font-size:11.5px; font-weight:850; color:#166534;">TIER 3 • PRESERVE</div>
            <h4 style="margin:6px 0 4px 0; color:#0f172a !important; font-size:16px;">Can Review Later (Mastered)</h4>
            <div style="font-size:13px; color:#475569; line-height:1.6;">
              Topics where your accuracy is consistently 95%+. Do not waste hours re-reading mastered notes. Review lightly every 3 weeks for 10% of total time.
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 3: ACTIVE RECALL VS PASSIVE ILLUSION -->
      <div class="iit-m8-section-card">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
          <span style="background:#faf5ff; color:#7e22ce; width:36px; height:36px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; font-size:18px; font-weight:850;">3</span>
          <h3 style="font-size:20px; font-weight:850; color:#0f172a !important; margin:0;">Active Recall vs Passive Reading (The Feynman Technique)</h3>
        </div>
        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:16px;">
          Passive reading (highlighting textbooks, re-watching lecture videos without solving) activates recognition memory, not generative problem-solving memory.
        </p>
        <div style="background:#f8fafc; border:1.5px solid #cbd5e1; border-radius:12px; padding:18px; margin-bottom:16px;">
          <strong style="color:#0f172a !important; font-size:15px;">The 4-Step Feynman Technique for STEM:</strong>
          <ol style="margin:8px 0 0 20px; padding:0; color:#475569; font-size:13.5px; line-height:1.7;">
            <li><strong>Select Target Concept:</strong> Choose one specific law (e.g. Archimedes' Principle).</li>
            <li><strong>Explain Without Notes:</strong> Teach the concept out loud to a blank wall as if explaining to a 10-year-old child. Use simple words and analogies.</li>
            <li><strong>Identify Cognitive Gaps:</strong> The exact moment you hesitate, use jargon, or cannot explain "WHY", you have discovered your true knowledge gap!</li>
            <li><strong>Refine & Simplify:</strong> Return to the source text, fill the gap, and re-explain cleanly.</li>
          </ol>
        </div>
      </div>

      <!-- SECTION 4: SLEEP ARCHITECTURE & NEURO-CONSOLIDATION -->
      <div class="iit-m8-section-card">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:14px;">
          <span style="background:#ecfeff; color:#0e7490; width:36px; height:36px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; font-size:18px; font-weight:850;">4</span>
          <h3 style="font-size:20px; font-weight:850; color:#0f172a !important; margin:0;">Sleep Architecture & Memory Consolidation</h3>
        </div>
        <div class="iit-m8-callout amber">
          <strong>🧠 Neuroscience Fact:</strong> You do not master concepts while you study them—you master them while you <strong>sleep</strong>! During slow-wave and REM sleep, the hippocampus replays synaptic firings from study sessions, transferring short-term working memory into permanent long-term cortical networks. Cutting sleep to 5 hours destroys memory retention by up to 40%! Protect 8 hours of sleep nightly.
        </div>
      </div>

      <!-- SECTION 5: SPACED REPETITION TIMELINE (THE EBBINGHAUS FORGETTING CURVE) -->
      <div class="iit-m8-section-card">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
          <span style="background:#f0fdf4; color:#15803d; width:36px; height:36px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; font-size:18px; font-weight:850;">5</span>
          <h3 style="font-size:20px; font-weight:850; color:#0f172a !important; margin:0;">Spaced Repetition: Defeating the Forgetting Curve</h3>
        </div>
        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:16px;">
          Without systematic review, the human brain forgets 75% of newly learned information within 48 hours. Follow the 5-checkpoint spaced review schedule:
        </p>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:10px; font-size:13px; text-align:center;">
          <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; padding:12px;">
            <strong style="color:#0f172a !important;">Review 1:</strong>
            <div style="color:#2563eb; font-weight:800; margin-top:2px;">Day 1 (24 hrs)</div>
            <div style="font-size:11px; color:#64748b;">10-min formula recall</div>
          </div>
          <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; padding:12px;">
            <strong style="color:#0f172a !important;">Review 2:</strong>
            <div style="color:#2563eb; font-weight:800; margin-top:2px;">Day 3 (72 hrs)</div>
            <div style="font-size:11px; color:#64748b;">Solve 3 practice problems</div>
          </div>
          <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; padding:12px;">
            <strong style="color:#0f172a !important;">Review 3:</strong>
            <div style="color:#2563eb; font-weight:800; margin-top:2px;">Day 7 (1 week)</div>
            <div style="font-size:11px; color:#64748b;">Review mistake log entries</div>
          </div>
          <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; padding:12px;">
            <strong style="color:#0f172a !important;">Review 4:</strong>
            <div style="color:#2563eb; font-weight:800; margin-top:2px;">Day 21 (3 wks)</div>
            <div style="font-size:11px; color:#64748b;">Timed mock quiz</div>
          </div>
          <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; padding:12px;">
            <strong style="color:#0f172a !important;">Review 5:</strong>
            <div style="color:#15803d; font-weight:800; margin-top:2px;">Day 60 (2 mos)</div>
            <div style="font-size:11px; color:#64748b;">Permanent neural lock</div>
          </div>
        </div>
      </div>

      <!-- KNOWLEDGE CHECK & COMPLETION -->
      <div class="iit-m8-section-card">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:18px;">
          <span style="background:#4338ca; color:#ffffff !important; width:36px; height:36px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; font-size:18px; font-weight:850;">✓</span>
          <h3 style="font-size:20px; font-weight:850; color:#0f172a !important; margin:0;">Chapter 4 Knowledge Check & Mastery</h3>
        </div>
        <div id="m7-kc-container-4"></div>

        <div style="margin-top:28px; text-align:right;">
          <button id="btn-complete-m7-c4" class="fn-btn-primary-start" style="padding:14px 34px; font-size:15px; font-weight:800; background:#4338ca; border-color:#4338ca;">
            <span>${isCompleted ? "Chapter 4 Completed ✓ (Review)" : "Complete Chapter 4 & Master Module 7 ➔"}</span>
          </button>
        </div>
      </div>
    </div>
  `;
};

// 7. CENTRAL CHAPTER ROUTER FOR MODULE 7
window.renderIITModule7ChapterContent = function(seq, state) {
  const ch = (state.chapters && state.chapters.find(c => (c.sequence_order === seq || c.chapter_number === seq))) || { sequence_order: seq, chapter_number: seq };
  const isDone = Boolean(ch.is_completed || ch.completed);
  const isUnlocked = true;

  if (seq === 2) return window.renderIITM7Chapter2(state, ch, isDone, isUnlocked);
  if (seq === 3) return window.renderIITM7Chapter3(state, ch, isDone, isUnlocked);
  if (seq === 4) return window.renderIITM7Chapter4(state, ch, isDone, isUnlocked);
  return window.renderIITM7Chapter1(state, ch, isDone, isUnlocked);
};

// 8. INTERACTIVE LISTENER ATTACHMENT FOR MODULE 7
window.attachM7InteractiveListeners = function(container, state, refreshIITView) {
  if (!container || !state) return;
  const activeSeq = state.activeChapterSeq || 1;

  // Render knowledge check for the active chapter
  if (typeof window.renderM7KnowledgeCheck === "function") {
    window.renderM7KnowledgeCheck(activeSeq, state);
  }

  // BIND COMPLETE CHAPTER BUTTONS (1 to 4)
  for (let c = 1; c <= 4; c++) {
    const btn = document.getElementById(`btn-complete-m7-c${c}`);
    if (btn) {
      btn.onclick = async () => {
        btn.disabled = true;
        btn.textContent = "Recording Completion...";
        try {
          const studentId = (state.studentProfile && state.studentProfile.id) || 6;
          const chapterObj = state.chapters && state.chapters.find(ch => (ch.sequence_order === c || ch.chapter_number === c));
          const chapterId = chapterObj ? chapterObj.id : (333 + c);

          const res = await fetch(`/api/iit/chapters/${chapterId}/complete`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              studentId: studentId,
              contentViewed: true,
              interactiveCompleted: true,
              knowledgeCheckCompleted: true,
              score: 3
            })
          });
          const data = await res.json();
          if (data.success || res.ok) {
            if (chapterObj) {
              chapterObj.completed = true;
              chapterObj.is_completed = true;
            }
            if (c < 4) {
              state.activeChapterSeq = c + 1;
            } else {
              alert("🎉 Congratulations! You have completed Module 7: Future JEE & IIT Preparation Skills!");
            }
            if (typeof refreshIITView === "function") refreshIITView();
            else if (typeof window.refreshIITView === "function") window.refreshIITView();
          } else {
            alert(data.error || "Could not complete chapter.");
            btn.disabled = false;
            btn.textContent = `Complete Chapter ${c} ➔`;
          }
        } catch (err) {
          console.error("Completion error:", err);
          btn.disabled = false;
          btn.textContent = `Complete Chapter ${c} ➔`;
        }
      };
    }
  }
};
