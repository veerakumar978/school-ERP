/**
 * =======================================================================
 * NEET FOUNDATION MODULE 7: FUTURE NEET & MEDICAL PREPARATION SKILLS
 * "From understanding how to learn to mastering scientific problem-solving"
 * 
 * Production educational module for Mount Carmel Student Learning Platform.
 * 7 In-depth digital textbook chapters, 28 structured clinical worked examples,
 * interactive simulation engines, progressive guided practice, 2 challenges/ch,
 * 4-question server-scored knowledge checks, and Future Medical Learner Lab.
 * 
 * Strict constraints: Zero emojis, Zero point inflation, Medical Green theme (#0F766E).
 * Version: 20260917_neet_m7_v1
 * =======================================================================
 */


// ================= SECTION 1: SIMULATION & VISUALIZATION ENGINES ================


(function() {
  window.NEET_M7_VISUALS = window.NEET_M7_VISUALS || {};

  // Active animation frame references for clean unmounting
  const animFrames = {};
  const activeTimers = {};

  function cancelAnim(key) {
    if (animFrames[key]) {
      cancelAnimationFrame(animFrames[key]);
      delete animFrames[key];
    }
    if (activeTimers[key]) {
      clearInterval(activeTimers[key]);
      clearTimeout(activeTimers[key]);
      delete activeTimers[key];
    }
  }

  window.cancelNEETM7Anims = function() {
    Object.keys(animFrames).forEach(k => cancelAnim(k));
    Object.keys(activeTimers).forEach(k => cancelAnim(k));
  };

  // Safe canvas helper with fallback renderer
  function getCanvasCtx(canvasId, fallbackContainerId, fallbackHtml) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) {
      const fb = document.getElementById(fallbackContainerId);
      if (fb && fallbackHtml) fb.innerHTML = fallbackHtml;
      return null;
    }
    try {
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error("2D context not available");
      return { canvas, ctx };
    } catch (e) {
      console.warn("Canvas context failed for " + canvasId + ", showing fallback:", e);
      if (canvas.parentElement) {
        canvas.style.display = 'none';
        const fbDiv = document.createElement('div');
        fbDiv.className = 'm7-fallback-container';
        fbDiv.innerHTML = fallbackHtml || `
          <div style="background:#F8FAFC; border:1.5px solid #0F766E; border-radius:12px; padding:20px; text-align:center;">
            <p style="color:#0F766E; font-weight:700; margin:0 0 6px 0;">Interactive Visualization Fallback</p>
            <p style="color:#475569; font-size:13px; margin:0 0 12px 0;">Graphical hardware acceleration is unavailable. A structured educational representation is provided.</p>
            <button class="m7-btn-retry" onclick="window.location.reload()" style="background:#0F766E; color:#fff; border:none; padding:8px 16px; border-radius:8px; font-weight:700; cursor:pointer;">Retry Visualization</button>
          </div>
        `;
        canvas.parentElement.appendChild(fbDiv);
      }
      return null;
    }
  }

  // -------------------------------------------------------------------------
  // 1. CHAPTER 1: THE UNDERSTANDING LADDER & METACOGNITIVE CLASSIFIER
  // -------------------------------------------------------------------------
  window.initNEETM7Ch1Ladder = function(canvasId, infoPanelId) {
    const res = getCanvasCtx(canvasId, infoPanelId);
    if (!res) return;
    const { canvas, ctx } = res;

    cancelAnim('m7_ladder');

    let currentTier = 0; // 0: Remember, 1: Explain, 2: Apply, 3: Analyze, 4: Predict
    let animProgress = 0;

    const tiers = [
      {
        name: "Level 1: Remember",
        verb: "Recall factual property",
        question: "Fact: Alveoli provide an estimated 70–100 m² of total surface area with an ultra-thin barrier (~0.5 µm).",
        task: "What physiological structure provides this surface area?",
        answer: "The alveolar-capillary respiratory membrane.",
        feedback: "Correct. Remembering is the base tier: holding accurate empirical constants and anatomical facts in memory.",
        color: "#64748B"
      },
      {
        name: "Level 2: Explain",
        verb: "Describe underlying mechanism",
        question: "Mechanism: How does this massive surface area facilitate gas exchange?",
        task: "Why does greater area speed up diffusion according to physical laws?",
        answer: "Fick's Law of Diffusion states that rate of diffusion is directly proportional to surface area and concentration gradient.",
        feedback: "Correct. Explaining connects the structural fact to physical and biological mechanisms.",
        color: "#0284C7"
      },
      {
        name: "Level 3: Apply",
        verb: "Execute in standard clinical context",
        question: "Application: In pulmonary emphysema, alveolar septal walls are destroyed, coalescing smaller alveoli into larger spaces.",
        task: "What happens to the rate of arterial oxygenation in this patient?",
        answer: "Arterial PO2 drops because total available surface area (A) has drastically decreased while diffusion distance may increase.",
        feedback: "Correct. Application tests whether you can use the mechanistic model to solve a direct clinical scenario.",
        color: "#0F766E"
      },
      {
        name: "Level 4: Analyze",
        verb: "Dissect multi-variable trade-offs",
        question: "Analysis: A patient with pulmonary edema develops fluid accumulation in the interstitial space between alveoli and capillaries.",
        task: "Which parameter in Fick's Law (V = [A × D × ΔP] / T) is primarily altered?",
        answer: "Membrane thickness (T) increases from 0.5 µm to several micrometers, drastically lowering diffusion rate (V) despite intact surface area.",
        feedback: "Correct. Analysis isolates which specific physical variable broke down among multiple interacting factors.",
        color: "#D97706"
      },
      {
        name: "Level 5: Predict",
        verb: "Transfer and synthesize in novel systems",
        question: "Prediction: Consider intestinal microvilli or renal proximal tubule brush borders.",
        task: "Can the same geometric principle (high surface-area-to-volume ratio) be applied to nutrient and solute reabsorption?",
        answer: "Yes! High fold density maximizes apical membrane transport proteins (SGLT, GLUT, ion channels) per unit epithelial volume.",
        feedback: "Exemplary! Transfer represents the apex of NEET scientific mastery: recognizing universal physiological principles across organ systems.",
        color: "#7C3AED"
      }
    ];

    function renderInfo(tierIdx) {
      const panel = document.getElementById(infoPanelId);
      if (!panel) return;
      const t = tiers[tierIdx];
      panel.innerHTML = `
        <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:18px; text-align:left;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <span style="font-size:12px; font-weight:800; text-transform:uppercase; letter-spacing:0.05em; color:${t.color}; background:#FFFFFF; border:1px solid ${t.color}; padding:3px 10px; border-radius:20px;">
              ${t.name}
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:600;">Tier ${tierIdx + 1} of 5</span>
          </div>
          <h4 style="font-size:15px; font-weight:700; color:#0F172A; margin:0 0 6px 0;">${t.verb}</h4>
          <p style="font-size:13px; color:#334155; margin:0 0 10px 0; line-height:1.5;">${t.question}</p>
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px; margin-bottom:12px;">
            <p style="font-size:12px; font-weight:700; color:#475569; margin:0 0 4px 0;">Scientific Question:</p>
            <p style="font-size:13px; font-weight:600; color:#0F172A; margin:0;">${t.task}</p>
          </div>
          <div id="m7_ladder_feedback" style="background:#F0FDFA; border:1px solid #0F766E; border-radius:8px; padding:10px; margin-bottom:14px;">
            <p style="font-size:12px; font-weight:700; color:#0F766E; margin:0 0 2px 0;">Scientific Solution & Rationale:</p>
            <p style="font-size:13px; color:#134E4A; margin:0 0 4px 0;"><strong>Answer:</strong> ${t.answer}</p>
            <p style="font-size:12px; color:#0F766E; margin:0; line-height:1.4;">${t.feedback}</p>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button id="m7_btn_ladder_prev" style="background:#FFFFFF; border:1.5px solid #CBD5E1; color:#334155; padding:8px 14px; border-radius:8px; font-weight:700; font-size:13px; cursor:pointer;" ${tierIdx === 0 ? 'disabled' : ''}>Previous Tier</button>
            <button id="m7_btn_ladder_next" style="background:#0F766E; border:none; color:#FFFFFF; padding:8px 16px; border-radius:8px; font-weight:700; font-size:13px; cursor:pointer;" ${tierIdx === tiers.length - 1 ? 'disabled' : ''}>Next Tier: Deeper Reasoning</button>
          </div>
        </div>
      `;

      const prevBtn = document.getElementById('m7_btn_ladder_prev');
      const nextBtn = document.getElementById('m7_btn_ladder_next');
      if (prevBtn) {
        prevBtn.onclick = () => {
          if (currentTier > 0) {
            currentTier--;
            renderInfo(currentTier);
            draw();
          }
        };
      }
      if (nextBtn) {
        nextBtn.onclick = () => {
          if (currentTier < tiers.length - 1) {
            currentTier++;
            renderInfo(currentTier);
            draw();
          }
        };
      }
    }

    function draw() {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      // Background gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
      bgGrad.addColorStop(0, "#0F172A");
      bgGrad.addColorStop(1, "#1E293B");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // Draw ladder rails
      const railLeft = W * 0.22;
      const railRight = W * 0.78;
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(railLeft, 25);
      ctx.lineTo(railLeft, H - 25);
      ctx.moveTo(railRight, 25);
      ctx.lineTo(railRight, H - 25);
      ctx.stroke();

      // Draw 5 Rungs (from bottom=0 to top=4)
      const numTiers = 5;
      const stepY = (H - 70) / (numTiers - 1);

      for (let i = 0; i < numTiers; i++) {
        const y = H - 35 - i * stepY;
        const isActive = i === currentTier;
        const isPassed = i < currentTier;

        // Rung bar
        ctx.beginPath();
        ctx.moveTo(railLeft, y);
        ctx.lineTo(railRight, y);
        ctx.strokeStyle = isActive ? tiers[i].color : (isPassed ? "#0F766E" : "#334155");
        ctx.lineWidth = isActive ? 8 : (isPassed ? 5 : 4);
        ctx.stroke();

        // Node center
        const centerX = W * 0.5;
        ctx.beginPath();
        ctx.arc(centerX, y, isActive ? 18 : 12, 0, Math.PI * 2);
        ctx.fillStyle = isActive ? tiers[i].color : (isPassed ? "#0D9488" : "#1E293B");
        ctx.fill();
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = isActive ? 3 : 2;
        ctx.stroke();

        // Text labels
        ctx.fillStyle = isActive ? "#FFFFFF" : (isPassed ? "#94A3B8" : "#64748B");
        ctx.font = isActive ? "bold 13px Inter, sans-serif" : "600 12px Inter, sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(tiers[i].name, railRight + 16, y + 4);

        ctx.textAlign = "right";
        ctx.font = "11px Inter, sans-serif";
        ctx.fillStyle = "#94A3B8";
        ctx.fillText(tiers[i].verb, railLeft - 16, y + 4);
      }

      // Title
      ctx.textAlign = "center";
      ctx.fillStyle = "#F8FAFC";
      ctx.font = "bold 13px Inter, sans-serif";
      ctx.fillText("COGNITIVE UNDERSTANDING LADDER (FICK'S LAW CASE STUDY)", W / 2, 20);
    }

    renderInfo(currentTier);
    draw();

    canvas.onclick = function(e) {
      const rect = canvas.getBoundingClientRect();
      const clickY = e.clientY - rect.top;
      const H = canvas.height;
      const stepY = (H - 70) / 4;
      for (let i = 0; i < 5; i++) {
        const rungY = H - 35 - i * stepY;
        if (Math.abs(clickY - rungY) < 22) {
          currentTier = i;
          renderInfo(currentTier);
          draw();
          break;
        }
      }
    };
  };

  // -------------------------------------------------------------------------
  // 2. CHAPTER 2: DISTRACTOR DETECTIVE & THE OPTION FILTER
  // -------------------------------------------------------------------------
  window.initNEETM7Ch2DistractorDetective = function(canvasId, infoPanelId) {
    const res = getCanvasCtx(canvasId, infoPanelId);
    if (!res) return;
    const { canvas, ctx } = res;

    cancelAnim('m7_ch2_distractor');

    const question = {
      stem: "During the cardiac cycle, which event immediately follows the closure of the atrioventricular (mitral and tricuspid) valves?",
      options: [
        {
          id: "A",
          text: "Rapid ejection of blood into the aorta and pulmonary artery",
          type: "Wrong Sequence",
          status: "ELIMINATED",
          rationale: "Rapid ejection occurs ONLY after ventricular pressure exceeds arterial diastolic pressure, opening semilunar valves. Isovolumetric contraction must occur first."
        },
        {
          id: "B",
          text: "Isovolumetric ventricular contraction",
          type: "Scientifically Valid Target",
          status: "KEEP",
          rationale: "Correct! When AV valves close, all four valves are momentarily closed while ventricular myocardium contracts, dramatically building chamber pressure without volume change."
        },
        {
          id: "C",
          text: "Atrial systole completing ventricular end-diastolic filling",
          type: "Contradiction / Reverse Sequence",
          status: "ELIMINATED",
          rationale: "Atrial systole PRECEDES AV valve closure. AV valves close because ventricular pressure rises above atrial pressure at the conclusion of filling."
        },
        {
          id: "D",
          text: "Opening of the aortic valve causing the first heart sound (S1)",
          type: "Factually Inverted Definition",
          status: "ELIMINATED",
          rationale: "S1 is caused by the closure and vibration of AV valves, NOT opening of the aortic valve. Semilunar opening is normally silent."
        }
      ]
    };

    let selectedOption = 1; // Default option B
    let eliminatedSet = new Set(["A", "C", "D"]);

    function renderPanel() {
      const panel = document.getElementById(infoPanelId);
      if (!panel) return;
      const opt = question.options[selectedOption];

      panel.innerHTML = `
        <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:18px; text-align:left;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase;">Option ${opt.id} Anatomy</span>
            <span style="font-size:12px; font-weight:700; color:${opt.status === 'KEEP' ? '#16A34A' : '#DC2626'}; background:#FFFFFF; border:1px solid ${opt.status === 'KEEP' ? '#86EFAC' : '#FECACA'}; padding:2px 8px; border-radius:12px;">
              ${opt.status}
            </span>
          </div>
          <p style="font-size:14px; font-weight:700; color:#0F172A; margin:0 0 6px 0;">"${opt.text}"</p>
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:10px; margin-bottom:10px;">
            <p style="font-size:12px; font-weight:700; color:#475569; margin:0 0 2px 0;">Diagnostic Distractor Archetype:</p>
            <p style="font-size:13px; font-weight:600; color:#0F766E; margin:0;">${opt.type}</p>
          </div>
          <div style="background:${opt.status === 'KEEP' ? '#F0FDF4' : '#FEF2F2'}; border:1px solid ${opt.status === 'KEEP' ? '#86EFAC' : '#FCA5A5'}; border-radius:8px; padding:12px;">
            <p style="font-size:12px; font-weight:700; color:${opt.status === 'KEEP' ? '#166534' : '#991B1B'}; margin:0 0 4px 0;">Mechanistic Rationale:</p>
            <p style="font-size:13px; color:#334155; margin:0; line-height:1.45;">${opt.rationale}</p>
          </div>
          <div style="margin-top:14px; display:flex; gap:8px; flex-wrap:wrap;">
            ${question.options.map((o, idx) => `
              <button class="m7-ch2-opt-btn" data-idx="${idx}" style="background:${selectedOption === idx ? '#0F766E' : '#FFFFFF'}; color:${selectedOption === idx ? '#FFFFFF' : '#334155'}; border:1.5px solid ${selectedOption === idx ? '#0F766E' : '#CBD5E1'}; padding:6px 12px; border-radius:8px; font-weight:700; font-size:12px; cursor:pointer;">
                Inspect Option ${o.id}
              </button>
            `).join('')}
          </div>
        </div>
      `;

      panel.querySelectorAll('.m7-ch2-opt-btn').forEach(btn => {
        btn.onclick = () => {
          selectedOption = parseInt(btn.getAttribute('data-idx'), 10);
          renderPanel();
          draw();
        };
      });
    }

    function draw() {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      // Dark background
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(0, 0, W, H);

      // Funnel schematic
      ctx.fillStyle = "#1E293B";
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 2;

      // Draw 4 option filter lanes
      const laneH = 45;
      const startY = 35;

      question.options.forEach((opt, idx) => {
        const y = startY + idx * 55;
        const isSelected = selectedOption === idx;
        const isKeep = opt.status === "KEEP";

        // Card box
        ctx.fillStyle = isSelected ? (isKeep ? "#064E3B" : "#450A0A") : "#1E293B";
        ctx.strokeStyle = isSelected ? (isKeep ? "#10B981" : "#EF4444") : "#334155";
        ctx.lineWidth = isSelected ? 2.5 : 1;

        // Rounded rect
        const rx = 20, ry = y, rw = W - 40, rh = laneH;
        ctx.beginPath();
        ctx.roundRect(rx, ry, rw, rh, 8);
        ctx.fill();
        ctx.stroke();

        // Option letter circle
        ctx.beginPath();
        ctx.arc(rx + 24, ry + laneH / 2, 14, 0, Math.PI * 2);
        ctx.fillStyle = isKeep ? "#10B981" : "#EF4444";
        ctx.fill();

        ctx.fillStyle = "#FFFFFF";
        ctx.font = "bold 12px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(opt.id, rx + 24, ry + laneH / 2 + 4);

        // Text summary
        ctx.textAlign = "left";
        ctx.font = isSelected ? "bold 12px Inter, sans-serif" : "12px Inter, sans-serif";
        ctx.fillStyle = "#F8FAFC";
        const truncated = opt.text.length > 55 ? opt.text.substring(0, 52) + "..." : opt.text;
        ctx.fillText(truncated, rx + 48, ry + 22);

        ctx.font = "11px Inter, sans-serif";
        ctx.fillStyle = isKeep ? "#86EFAC" : "#FCA5A5";
        ctx.fillText(opt.type + " — [" + opt.status + "]", rx + 48, ry + 38);
      });

      // Header
      ctx.textAlign = "center";
      ctx.fillStyle = "#F8FAFC";
      ctx.font = "bold 12px Inter, sans-serif";
      ctx.fillText("DISTRACTOR DECONSTRUCTION & SCIENTIFIC FUNNEL", W / 2, 20);
    }

    renderPanel();
    draw();

    canvas.onclick = function(e) {
      const rect = canvas.getBoundingClientRect();
      const y = e.clientY - rect.top;
      const idx = Math.floor((y - 35) / 55);
      if (idx >= 0 && idx < 4) {
        selectedOption = idx;
        renderPanel();
        draw();
      }
    };
  };

  // -------------------------------------------------------------------------
  // 3. CHAPTER 3: READING SCIENCE — LIVE GRAPH LAB (O2-HB BOHR SHIFT)
  // -------------------------------------------------------------------------
  window.initNEETM7Ch3LiveGraphLab = function(canvasId, infoPanelId) {
    const res = getCanvasCtx(canvasId, infoPanelId);
    if (!res) return;
    const { canvas, ctx } = res;

    cancelAnim('m7_ch3_graph');

    let condition = "normal"; // normal (pH 7.4), acidosis (pH 7.2 - right shift), alkalosis (pH 7.6 - left shift)
    let hoveredPO2 = 40; // mmHg

    // Hill Equation for O2-Hb saturation: S = (PO2^n) / (PO2^n + P50^n)
    function calcSat(po2, p50) {
      const n = 2.7; // Hill coefficient
      return (Math.pow(po2, n) / (Math.pow(po2, n) + Math.pow(p50, n))) * 100;
    }

    const p50Values = {
      alkalosis: 20, // left shift: higher affinity
      normal: 26.6,  // physiological baseline
      acidosis: 36   // right shift: lower affinity, promotes unloading
    };

    function renderPanel() {
      const panel = document.getElementById(infoPanelId);
      if (!panel) return;
      const p50 = p50Values[condition];
      const sat = calcSat(hoveredPO2, p50).toFixed(1);

      panel.innerHTML = `
        <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:18px; text-align:left;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <span style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase;">Telemetry & Scientific Curve Readout</span>
            <span style="font-size:12px; font-weight:700; color:#1E40AF; background:#DBEAFE; padding:2px 8px; border-radius:12px;">
              P50: ${p50} mmHg
            </span>
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:12px;">
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:10px;">
              <p style="font-size:11px; color:#64748B; font-weight:700; margin:0 0 2px 0;">Partial Pressure (PO2):</p>
              <p style="font-size:18px; font-weight:800; color:#0F172A; margin:0;">${hoveredPO2} <span style="font-size:12px; font-weight:600; color:#64748B;">mmHg</span></p>
            </div>
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:10px;">
              <p style="font-size:11px; color:#64748B; font-weight:700; margin:0 0 2px 0;">Hemoglobin Saturation (SpO2):</p>
              <p style="font-size:18px; font-weight:800; color:#0F766E; margin:0;">${sat}%</p>
            </div>
          </div>
          <p style="font-size:13px; color:#334155; margin:0 0 10px 0; line-height:1.45;">
            ${condition === 'acidosis' ? 
              '<strong>Right Shift (Bohr Effect):</strong> Acidosis, elevated PCO2, elevated 2,3-BPG, and fever decrease oxygen affinity, shifting curve to the right. This facilitates oxygen unloading in active exercising tissues.' :
              condition === 'alkalosis' ?
              '<strong>Left Shift:</strong> Alkalosis, hypothermia, and low PCO2 increase hemoglobin oxygen affinity, shifting curve left. Hemoglobin binds oxygen avidly, which impairs tissue unloading.' :
              '<strong>Physiological Baseline (pH 7.4, 37°C):</strong> Standard sigmoidal cooperativity curve. In systemic veins (PO2 ~40 mmHg), saturation is ~75%, leaving a substantial oxygen reserve.'
            }
          </p>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="m7-graph-cond-btn" data-cond="alkalosis" style="background:${condition === 'alkalosis' ? '#0284C7' : '#FFFFFF'}; color:${condition === 'alkalosis' ? '#FFF' : '#334155'}; border:1.5px solid #0284C7; padding:6px 12px; border-radius:8px; font-weight:700; font-size:12px; cursor:pointer;">
              Alkalosis / Low Temp (Left Shift)
            </button>
            <button class="m7-graph-cond-btn" data-cond="normal" style="background:${condition === 'normal' ? '#0F766E' : '#FFFFFF'}; color:${condition === 'normal' ? '#FFF' : '#334155'}; border:1.5px solid #0F766E; padding:6px 12px; border-radius:8px; font-weight:700; font-size:12px; cursor:pointer;">
              Normal Baseline (pH 7.4)
            </button>
            <button class="m7-graph-cond-btn" data-cond="acidosis" style="background:${condition === 'acidosis' ? '#D97706' : '#FFFFFF'}; color:${condition === 'acidosis' ? '#FFF' : '#334155'}; border:1.5px solid #D97706; padding:6px 12px; border-radius:8px; font-weight:700; font-size:12px; cursor:pointer;">
              Acidosis / Exertion (Right Shift)
            </button>
          </div>
        </div>
      `;

      panel.querySelectorAll('.m7-graph-cond-btn').forEach(b => {
        b.onclick = () => {
          condition = b.getAttribute('data-cond');
          renderPanel();
          draw();
        };
      });
    }

    function draw() {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      // Background
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(0, 0, W, H);

      // Plot margins
      const padL = 50, padR = 25, padT = 30, padB = 40;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;

      // Draw grid
      ctx.strokeStyle = "#1E293B";
      ctx.lineWidth = 1;
      for (let yVal = 0; yVal <= 100; yVal += 25) {
        const y = padT + plotH - (yVal / 100) * plotH;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(padL + plotW, y);
        ctx.stroke();

        ctx.fillStyle = "#64748B";
        ctx.font = "10px Inter, sans-serif";
        ctx.textAlign = "right";
        ctx.fillText(yVal + "%", padL - 8, y + 3);
      }

      for (let xVal = 0; xVal <= 100; xVal += 20) {
        const x = padL + (xVal / 100) * plotW;
        ctx.beginPath();
        ctx.moveTo(x, padT);
        ctx.lineTo(x, padT + plotH);
        ctx.stroke();

        ctx.fillStyle = "#64748B";
        ctx.font = "10px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(xVal, x, padT + plotH + 16);
      }

      // Axes
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(padL, padT);
      ctx.lineTo(padL, padT + plotH);
      ctx.lineTo(padL + plotW, padT + plotH);
      ctx.stroke();

      // Axis labels
      ctx.fillStyle = "#94A3B8";
      ctx.font = "bold 11px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("PO2 (Partial Pressure of Oxygen, mmHg)", padL + plotW / 2, H - 8);

      ctx.save();
      ctx.translate(14, padT + plotH / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText("Hb Saturation (%)", 0, 0);
      ctx.restore();

      // Draw Reference Baseline (Normal) in light dashed line if not currently selected
      if (condition !== "normal") {
        ctx.strokeStyle = "#334155";
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let xVal = 0; xVal <= 100; xVal += 2) {
          const yVal = calcSat(xVal, p50Values.normal);
          const px = padL + (xVal / 100) * plotW;
          const py = padT + plotH - (yVal / 100) * plotH;
          if (xVal === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Draw active condition curve
      const curP50 = p50Values[condition];
      const curveColor = condition === 'acidosis' ? '#F59E0B' : (condition === 'alkalosis' ? '#38BDF8' : '#14B8A6');

      ctx.strokeStyle = curveColor;
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let xVal = 0; xVal <= 100; xVal += 1) {
        const yVal = calcSat(xVal, curP50);
        const px = padL + (xVal / 100) * plotW;
        const py = padT + plotH - (yVal / 100) * plotH;
        if (xVal === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Crosshair for hoveredPO2
      const curSat = calcSat(hoveredPO2, curP50);
      const cx = padL + (hoveredPO2 / 100) * plotW;
      const cy = padT + plotH - (curSat / 100) * plotH;

      ctx.strokeStyle = "#FFFFFF";
      ctx.setLineDash([2, 2]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, padT + plotH);
      ctx.lineTo(cx, cy);
      ctx.lineTo(padL, cy);
      ctx.stroke();
      ctx.setLineDash([]);

      // Point circle
      ctx.beginPath();
      ctx.arc(cx, cy, 6, 0, Math.PI * 2);
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
      ctx.strokeStyle = curveColor;
      ctx.lineWidth = 3;
      ctx.stroke();

      // Title
      ctx.textAlign = "center";
      ctx.fillStyle = "#F8FAFC";
      ctx.font = "bold 12px Inter, sans-serif";
      ctx.fillText("OXYGEN-HEMOGLOBIN DISSOCIATION CURVE & ALLOSTERY", W / 2, 18);
    }

    renderPanel();
    draw();

    canvas.onmousemove = function(e) {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const padL = 50, padR = 25;
      const plotW = canvas.width - padL - padR;
      const relX = mouseX - padL;
      if (relX >= 0 && relX <= plotW) {
        hoveredPO2 = Math.round((relX / plotW) * 100);
        renderPanel();
        draw();
      }
    };
  };

  // -------------------------------------------------------------------------
  // 4. CHAPTER 4: PROBLEM-SOLVING LAB — QUESTION DISSECTION & LOGIC BLOCKS
  // -------------------------------------------------------------------------
  window.initNEETM7Ch4ProblemSolverLab = function(canvasId, infoPanelId) {
    const res = getCanvasCtx(canvasId, infoPanelId);
    if (!res) return;
    const { canvas, ctx } = res;

    cancelAnim('m7_ch4_solver');

    let activeFilter = "all"; // all, known, target, concept, distractor

    const blocks = [
      { id: 1, tag: "known", label: "Known Value", text: "Competitive runner accelerates; quadriceps muscle ATP consumption increases by 800%." },
      { id: 2, tag: "concept", label: "Physiological Principle", text: "Rate of oxidative phosphorylation increases; ADP and inorganic phosphate rise sharply." },
      { id: 3, tag: "distractor", label: "Clinical Distractor", text: "Ambient room temperature is 24°C with a relative humidity of 55% (Unrelated to cellular stoichiometry)." },
      { id: 4, tag: "concept", label: "Vascular Response", text: "Local tissue hypoxia, accumulation of H+, adenosine, and CO2 induce arteriole vasodilation." },
      { id: 5, tag: "target", label: "Problem Target", text: "Calculate the required cardiac output (Q) given an arterio-venous oxygen difference of 10 mL/dL." }
    ];

    function renderPanel() {
      const panel = document.getElementById(infoPanelId);
      if (!panel) return;

      panel.innerHTML = `
        <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:18px; text-align:left;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <span style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase;">Question Stem Decomposition Workbench</span>
            <span style="font-size:12px; font-weight:700; color:#475569;">Fick Principle Problem</span>
          </div>
          <p style="font-size:13px; color:#334155; margin:0 0 12px 0;">
            Complex clinical stems contain essential data, underlying principles, target questions, and deliberate distractor noise. Click a filter to isolate each element:
          </p>
          <div style="display:flex; gap:8px; margin-bottom:14px; flex-wrap:wrap;">
            <button class="m7-ps-btn" data-tag="all" style="background:${activeFilter === 'all' ? '#0F172A' : '#FFF'}; color:${activeFilter === 'all' ? '#FFF' : '#334155'}; border:1px solid #0F172A; padding:5px 10px; border-radius:6px; font-size:12px; font-weight:700; cursor:pointer;">Show All Elements</button>
            <button class="m7-ps-btn" data-tag="known" style="background:${activeFilter === 'known' ? '#0284C7' : '#FFF'}; color:${activeFilter === 'known' ? '#FFF' : '#0284C7'}; border:1px solid #0284C7; padding:5px 10px; border-radius:6px; font-size:12px; font-weight:700; cursor:pointer;">Knowns (Signal)</button>
            <button class="m7-ps-btn" data-tag="concept" style="background:${activeFilter === 'concept' ? '#0F766E' : '#FFF'}; color:${activeFilter === 'concept' ? '#FFF' : '#0F766E'}; border:1px solid #0F766E; padding:5px 10px; border-radius:6px; font-size:12px; font-weight:700; cursor:pointer;">Concepts (Laws)</button>
            <button class="m7-ps-btn" data-tag="target" style="background:${activeFilter === 'target' ? '#D97706' : '#FFF'}; color:${activeFilter === 'target' ? '#FFF' : '#D97706'}; border:1px solid #D97706; padding:5px 10px; border-radius:6px; font-size:12px; font-weight:700; cursor:pointer;">Target Target</button>
            <button class="m7-ps-btn" data-tag="distractor" style="background:${activeFilter === 'distractor' ? '#DC2626' : '#FFF'}; color:${activeFilter === 'distractor' ? '#FFF' : '#DC2626'}; border:1px solid #DC2626; padding:5px 10px; border-radius:6px; font-size:12px; font-weight:700; cursor:pointer;">Distractor (Noise)</button>
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            ${blocks.map(b => {
              const dimmed = activeFilter !== 'all' && activeFilter !== b.tag;
              const color = b.tag === 'known' ? '#0284C7' : (b.tag === 'concept' ? '#0F766E' : (b.tag === 'target' ? '#D97706' : '#DC2626'));
              return `
                <div style="background:#FFFFFF; border:1.5px solid ${dimmed ? '#E2E8F0' : color}; border-radius:8px; padding:10px 12px; opacity:${dimmed ? '0.35' : '1.0'}; transition:opacity 0.2s;">
                  <span style="font-size:10px; font-weight:800; text-transform:uppercase; color:${color}; margin-bottom:2px; display:block;">${b.label}</span>
                  <p style="font-size:13px; color:#1E293B; margin:0; line-height:1.4;">${b.text}</p>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;

      panel.querySelectorAll('.m7-ps-btn').forEach(btn => {
        btn.onclick = () => {
          activeFilter = btn.getAttribute('data-tag');
          renderPanel();
          draw();
        };
      });
    }

    function draw() {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      ctx.fillStyle = "#0F172A";
      ctx.fillRect(0, 0, W, H);

      // Draw 7-Step Problem Solving Framework Flowchart
      const steps = ["1. READ", "2. IDENTIFY", "3. REPRESENT", "4. PLAN", "5. SOLVE", "6. CHECK", "7. EXPLAIN"];
      const blockW = (W - 40 - (steps.length - 1) * 8) / steps.length;
      const blockH = 45;
      const y = H / 2 - blockH / 2;

      steps.forEach((s, idx) => {
        const x = 20 + idx * (blockW + 8);
        ctx.fillStyle = idx === 1 ? "#0F766E" : "#1E293B";
        ctx.strokeStyle = idx === 1 ? "#14B8A6" : "#475569";
        ctx.lineWidth = 1.5;

        ctx.beginPath();
        ctx.roundRect(x, y, blockW, blockH, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#FFFFFF";
        ctx.font = "bold 11px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(s, x + blockW / 2, y + 26);
      });

      // Header
      ctx.fillStyle = "#F8FAFC";
      ctx.font = "bold 12px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("7-STEP PROBLEM DECOMPOSITION FRAMEWORK (STEP 2 ACTIVE)", W / 2, 22);

      // Bottom guidance note
      ctx.fillStyle = "#94A3B8";
      ctx.font = "11px Inter, sans-serif";
      ctx.fillText("Active Step: Deconstruct clinical stem into signal parameters and eliminate non-contributory variables.", W / 2, H - 20);
    }

    renderPanel();
    draw();
  };

  // -------------------------------------------------------------------------
  // 5. CHAPTER 5: LEARNING SYSTEM LAB — REVISION TAXONOMY & RETENTION CYCLE
  // -------------------------------------------------------------------------
  window.initNEETM7Ch5LearningSystemLab = function(canvasId, infoPanelId) {
    const res = getCanvasCtx(canvasId, infoPanelId);
    if (!res) return;
    const { canvas, ctx } = res;

    cancelAnim('m7_ch5_sys');

    let activeStage = 0;
    const cycleStages = [
      { name: "1. LEARN", action: "Understand Mechanism", desc: "Build mental models and verify biological principles before memorizing formulas.", color: "#0284C7" },
      { name: "2. RECALL", action: "Active Retrieval", desc: "Close the textbook and reconstruct pathways or diagrams from memory on blank paper.", color: "#0F766E" },
      { name: "3. PRACTICE", action: "Varied Problem Sets", desc: "Solve interleaved questions across multiple topics rather than repetitive single-concept blocks.", color: "#16A34A" },
      { name: "4. CHECK", action: "Diagnostic Review", desc: "Evaluate accuracy objectively. Categorize every error using the 7-Factor Mistake Taxonomy.", color: "#D97706" },
      { name: "5. CORRECT", action: "Fix Root Conception", desc: "Re-derive the problem from first principles. Never just read the answer key passively.", color: "#EA580C" },
      { name: "6. REVISIT", action: "Spaced Intervals", desc: "Schedule re-testing at Day 1, Day 3, Day 7, and Day 21 to counteract the Ebbinghaus forgetting curve.", color: "#7C3AED" },
      { name: "7. APPLY", action: "Clinical Transfer", desc: "Apply the consolidated principle to unfamiliar or multi-disciplinary NEET capstone problems.", color: "#4F46E5" }
    ];

    function renderPanel() {
      const panel = document.getElementById(infoPanelId);
      if (!panel) return;
      const s = cycleStages[activeStage];

      panel.innerHTML = `
        <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:18px; text-align:left;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <span style="font-size:12px; font-weight:800; color:${s.color}; text-transform:uppercase;">${s.name} Phase</span>
            <span style="font-size:12px; font-weight:700; color:#64748B;">Stage ${activeStage + 1} of 7</span>
          </div>
          <h4 style="font-size:15px; font-weight:800; color:#0F172A; margin:0 0 6px 0;">${s.action}</h4>
          <p style="font-size:13px; color:#334155; margin:0 0 14px 0; line-height:1.5;">${s.desc}</p>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${cycleStages.map((stage, idx) => `
              <button class="m7-stage-btn" data-idx="${idx}" style="background:${activeStage === idx ? stage.color : '#FFFFFF'}; color:${activeStage === idx ? '#FFF' : '#334155'}; border:1px solid ${stage.color}; padding:5px 10px; border-radius:6px; font-size:11px; font-weight:700; cursor:pointer;">
                ${stage.name.split('.')[1]}
              </button>
            `).join('')}
          </div>
        </div>
      `;

      panel.querySelectorAll('.m7-stage-btn').forEach(btn => {
        btn.onclick = () => {
          activeStage = parseInt(btn.getAttribute('data-idx'), 10);
          renderPanel();
          draw();
        };
      });
    }

    function draw() {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      ctx.fillStyle = "#0F172A";
      ctx.fillRect(0, 0, W, H);

      // Draw Circular Retention Cycle
      const cx = W / 2;
      const cy = H / 2 + 10;
      const radius = Math.min(W, H) * 0.35;

      // Draw outer connecting ring
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Nodes around ring
      const N = cycleStages.length;
      for (let i = 0; i < N; i++) {
        const angle = (i / N) * Math.PI * 2 - Math.PI / 2;
        const nx = cx + Math.cos(angle) * radius;
        const ny = cy + Math.sin(angle) * radius;

        const isCurrent = i === activeStage;
        ctx.beginPath();
        ctx.arc(nx, ny, isCurrent ? 20 : 14, 0, Math.PI * 2);
        ctx.fillStyle = isCurrent ? cycleStages[i].color : "#1E293B";
        ctx.fill();
        ctx.strokeStyle = isCurrent ? "#FFFFFF" : cycleStages[i].color;
        ctx.lineWidth = isCurrent ? 3 : 2;
        ctx.stroke();

        ctx.fillStyle = "#FFFFFF";
        ctx.font = isCurrent ? "bold 11px Inter, sans-serif" : "10px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText((i + 1).toString(), nx, ny + 4);
      }

      // Center summary
      ctx.fillStyle = "#F8FAFC";
      ctx.font = "bold 13px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(cycleStages[activeStage].name, cx, cy - 6);
      ctx.font = "11px Inter, sans-serif";
      ctx.fillStyle = cycleStages[activeStage].color;
      ctx.fillText(cycleStages[activeStage].action, cx, cy + 12);

      // Title
      ctx.fillStyle = "#F8FAFC";
      ctx.font = "bold 12px Inter, sans-serif";
      ctx.fillText("7-STAGE COGNITIVE RETENTION & REVISION CYCLE", cx, 22);
    }

    renderPanel();
    draw();

    canvas.onclick = function(e) {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const cx = canvas.width / 2;
      const cy = canvas.height / 2 + 10;
      const radius = Math.min(canvas.width, canvas.height) * 0.35;
      const N = cycleStages.length;

      for (let i = 0; i < N; i++) {
        const angle = (i / N) * Math.PI * 2 - Math.PI / 2;
        const nx = cx + Math.cos(angle) * radius;
        const ny = cy + Math.sin(angle) * radius;
        const dist = Math.hypot(mx - nx, my - ny);
        if (dist < 25) {
          activeStage = i;
          renderPanel();
          draw();
          break;
        }
      }
    };
  };

  // -------------------------------------------------------------------------
  // 6. CHAPTER 6: FUTURE NEET STRATEGY LAB — TIME VS ACCURACY CURVE
  // -------------------------------------------------------------------------
  window.initNEETM7Ch6StrategyLab = function(canvasId, infoPanelId) {
    const res = getCanvasCtx(canvasId, infoPanelId);
    if (!res) return;
    const { canvas, ctx } = res;

    cancelAnim('m7_ch6_strat');

    let secondsSpent = 60; // 10s to 180s slider

    // Logistic model for accuracy: Acc = MaxAcc / (1 + exp(-k * (t - t0)))
    function calcAcc(t) {
      const maxAcc = 88; // %
      const k = 0.045;
      const t0 = 40;
      const acc = maxAcc / (1 + Math.exp(-k * (t - t0)));
      // Subtract penalty for excessive time (sunk-cost exhaustion & over-thinking)
      const penalty = t > 110 ? (t - 110) * 0.18 : 0;
      return Math.max(10, Math.min(88, acc - penalty));
    }

    function renderPanel() {
      const panel = document.getElementById(infoPanelId);
      if (!panel) return;
      const acc = calcAcc(secondsSpent).toFixed(1);

      let strategyAssessment = "";
      if (secondsSpent < 35) {
        strategyAssessment = "Rush Hazard: You are moving too fast. Reading speed exceeds cognitive verification threshold, risking misreading negative operators (NOT, EXCEPT).";
      } else if (secondsSpent <= 80) {
        strategyAssessment = "Optimal Sweet Spot: High accuracy achieved with prudent time investment (~50–70s per question), leaving time for paper review.";
      } else {
        strategyAssessment = "Sunk-Cost Trap: Spending >90s on a single MCQ yields rapidly diminishing accuracy returns and deprives accessible future questions of needed time.";
      }

      panel.innerHTML = `
        <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:18px; text-align:left;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <span style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase;">Time Allocation vs Accuracy Simulator</span>
            <span style="font-size:12px; font-weight:700; color:#1E40AF; background:#DBEAFE; padding:2px 8px; border-radius:12px;">
              ${secondsSpent} Seconds Invested
            </span>
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:12px;">
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:10px;">
              <p style="font-size:11px; color:#64748B; font-weight:700; margin:0 0 2px 0;">Simulated Accuracy:</p>
              <p style="font-size:18px; font-weight:800; color:${acc > 70 ? '#16A34A' : '#D97706'}; margin:0;">${acc}%</p>
            </div>
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:10px;">
              <p style="font-size:11px; color:#64748B; font-weight:700; margin:0 0 2px 0;">Pacing Efficiency:</p>
              <p style="font-size:14px; font-weight:700; color:#0F172A; margin:4px 0 0 0;">${secondsSpent <= 80 ? 'Well Balanced' : 'Unprofitable Sunk Cost'}</p>
            </div>
          </div>
          <p style="font-size:13px; color:#334155; margin:0 0 12px 0; line-height:1.45;">${strategyAssessment}</p>
          <div>
            <label style="font-size:12px; font-weight:700; color:#475569; display:block; margin-bottom:4px;">Adjust Time Invested per Question (10s to 180s):</label>
            <input type="range" id="m7_time_slider" min="15" max="180" value="${secondsSpent}" style="width:100%; accent-color:#0F766E; cursor:pointer;" />
          </div>
        </div>
      `;

      const slider = document.getElementById('m7_time_slider');
      if (slider) {
        slider.oninput = (e) => {
          secondsSpent = parseInt(e.target.value, 10);
          renderPanel();
          draw();
        };
      }
    }

    function draw() {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      ctx.fillStyle = "#0F172A";
      ctx.fillRect(0, 0, W, H);

      const padL = 50, padR = 25, padT = 30, padB = 40;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;

      // Draw Grid
      ctx.strokeStyle = "#1E293B";
      ctx.lineWidth = 1;
      for (let y = 0; y <= 100; y += 20) {
        const py = padT + plotH - (y / 100) * plotH;
        ctx.beginPath();
        ctx.moveTo(padL, py);
        ctx.lineTo(padL + plotW, py);
        ctx.stroke();

        ctx.fillStyle = "#64748B";
        ctx.font = "10px Inter, sans-serif";
        ctx.textAlign = "right";
        ctx.fillText(y + "%", padL - 8, py + 3);
      }

      for (let x = 0; x <= 180; x += 30) {
        const px = padL + (x / 180) * plotW;
        ctx.beginPath();
        ctx.moveTo(px, padT);
        ctx.lineTo(px, padT + plotH);
        ctx.stroke();

        ctx.fillStyle = "#64748B";
        ctx.font = "10px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(x + "s", px, padT + plotH + 16);
      }

      // Sweet Spot Zone highlight (45s to 75s)
      const sweetL = padL + (45 / 180) * plotW;
      const sweetW = (30 / 180) * plotW;
      ctx.fillStyle = "rgba(16, 185, 129, 0.12)";
      ctx.fillRect(sweetL, padT, sweetW, plotH);

      // Axes
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(padL, padT);
      ctx.lineTo(padL, padT + plotH);
      ctx.lineTo(padL + plotW, padT + plotH);
      ctx.stroke();

      // Axis labels
      ctx.fillStyle = "#94A3B8";
      ctx.font = "bold 11px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Time Spent on Single Question (Seconds)", padL + plotW / 2, H - 8);

      ctx.save();
      ctx.translate(14, padT + plotH / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText("Simulated Accuracy (%)", 0, 0);
      ctx.restore();

      // Draw Curve
      ctx.strokeStyle = "#38BDF8";
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let t = 10; t <= 180; t += 2) {
        const acc = calcAcc(t);
        const px = padL + (t / 180) * plotW;
        const py = padT + plotH - (acc / 100) * plotH;
        if (t === 10) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Point circle for secondsSpent
      const curAcc = calcAcc(secondsSpent);
      const cx = padL + (secondsSpent / 180) * plotW;
      const cy = padT + plotH - (curAcc / 100) * plotH;

      ctx.beginPath();
      ctx.arc(cx, cy, 6, 0, Math.PI * 2);
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
      ctx.strokeStyle = "#0284C7";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Title
      ctx.fillStyle = "#F8FAFC";
      ctx.font = "bold 12px Inter, sans-serif";
      ctx.fillText("EXAM DECISION THEORY: TIME INVESTED VS ACCURACY RETURN", W / 2, 18);
    }

    renderPanel();
    draw();
  };

  // -------------------------------------------------------------------------
  // 7. CHAPTER 7: BECOMING A SCIENTIFIC THINKER — EVIDENCE & CLAIM DETECTIVE
  // -------------------------------------------------------------------------
  window.initNEETM7Ch7ScientificThinkerLab = function(canvasId, infoPanelId) {
    const res = getCanvasCtx(canvasId, infoPanelId);
    if (!res) return;
    const { canvas, ctx } = res;

    cancelAnim('m7_ch7_think');

    let activeChainStep = 0;
    const chain = [
      {
        tier: "1. CLAIM",
        title: "Commercial or Observational Statement",
        example: '"Students who consume Product X beverage achieve 25% higher marks on biology tests."',
        critique: "A naked statistical claim lacking context, blinding, or control.",
        color: "#EF4444"
      },
      {
        tier: "2. OBSERVATION",
        title: "Empirical Signal Identification",
        example: "Researchers recorded that students in top score percentiles frequently drank this beverage.",
        critique: "Observation is factual reporting of an association. It is not an explanation.",
        color: "#F59E0B"
      },
      {
        tier: "3. CONFOUNDING VARIABLES",
        title: "Alternative Explanation Analysis",
        example: "Students buying the beverage also slept 8 hours and attended targeted tutoring classes.",
        critique: "Socioeconomic status, study hours, and sleep are major confounders.",
        color: "#06B6D4"
      },
      {
        tier: "4. CONTROLLED EXPERIMENT",
        title: "Rigorous Falsification Setup",
        example: "Double-blind randomized controlled trial (RCT) with identical placebo beverage and controlled sleep.",
        critique: "Isolates the single independent variable from all potential confounds.",
        color: "#0F766E"
      },
      {
        tier: "5. CAUTIOUS CONCLUSION",
        title: "Evidence-Based Formulation",
        example: "No statistically significant difference (p > 0.05) between active beverage and placebo groups.",
        critique: "Scientific thinking rejects false causality in favor of empirical verification.",
        color: "#10B981"
      }
    ];

    function renderPanel() {
      const panel = document.getElementById(infoPanelId);
      if (!panel) return;
      const c = chain[activeChainStep];

      panel.innerHTML = `
        <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:18px; text-align:left;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size:12px; font-weight:800; color:${c.color}; text-transform:uppercase;">${c.tier}</span>
            <span style="font-size:12px; font-weight:600; color:#64748B;">Step ${activeChainStep + 1} of 5</span>
          </div>
          <h4 style="font-size:15px; font-weight:800; color:#0F172A; margin:0 0 6px 0;">${c.title}</h4>
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px; margin-bottom:10px;">
            <p style="font-size:11px; font-weight:700; color:#475569; margin:0 0 2px 0;">Case Study Progression:</p>
            <p style="font-size:13px; font-style:italic; color:#0F172A; margin:0;">${c.example}</p>
          </div>
          <div style="background:#F0FDFA; border:1px solid #0F766E; border-radius:8px; padding:10px; margin-bottom:12px;">
            <p style="font-size:12px; font-weight:700; color:#0F766E; margin:0 0 2px 0;">Medical Scientific Critique:</p>
            <p style="font-size:13px; color:#134E4A; margin:0;">${c.critique}</p>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${chain.map((step, idx) => `
              <button class="m7-chain-btn" data-idx="${idx}" style="background:${activeChainStep === idx ? step.color : '#FFFFFF'}; color:${activeChainStep === idx ? '#FFF' : '#334155'}; border:1px solid ${step.color}; padding:6px 12px; border-radius:8px; font-size:11px; font-weight:700; cursor:pointer;">
                ${step.tier.split('.')[1]}
              </button>
            `).join('')}
          </div>
        </div>
      `;

      panel.querySelectorAll('.m7-chain-btn').forEach(btn => {
        btn.onclick = () => {
          activeChainStep = parseInt(btn.getAttribute('data-idx'), 10);
          renderPanel();
          draw();
        };
      });
    }

    function draw() {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      ctx.fillStyle = "#0F172A";
      ctx.fillRect(0, 0, W, H);

      // Horizontal Evidence Chain
      const N = chain.length;
      const blockW = (W - 50 - (N - 1) * 12) / N;
      const blockH = 65;
      const y = H / 2 - blockH / 2;

      for (let i = 0; i < N; i++) {
        const x = 25 + i * (blockW + 12);
        const isCurrent = i === activeChainStep;

        ctx.fillStyle = isCurrent ? chain[i].color : "#1E293B";
        ctx.strokeStyle = isCurrent ? "#FFFFFF" : chain[i].color;
        ctx.lineWidth = isCurrent ? 2.5 : 1.5;

        ctx.beginPath();
        ctx.roundRect(x, y, blockW, blockH, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#FFFFFF";
        ctx.font = isCurrent ? "bold 11px Inter, sans-serif" : "600 10px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(chain[i].tier, x + blockW / 2, y + 25);

        ctx.font = "9px Inter, sans-serif";
        ctx.fillStyle = isCurrent ? "#FFFFFF" : "#94A3B8";
        const sub = chain[i].title.split(" ")[0];
        ctx.fillText(sub, x + blockW / 2, y + 42);

        // Arrow connecting to next
        if (i < N - 1) {
          ctx.strokeStyle = "#475569";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x + blockW + 2, y + blockH / 2);
          ctx.lineTo(x + blockW + 10, y + blockH / 2);
          ctx.stroke();
        }
      }

      // Title
      ctx.fillStyle = "#F8FAFC";
      ctx.font = "bold 12px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("EVIDENCE CHAIN: FROM UNVERIFIED CLAIM TO CLINICAL CAUSATION", W / 2, 22);
    }

    renderPanel();
    draw();

    canvas.onclick = function(e) {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const N = chain.length;
      const blockW = (canvas.width - 50 - (N - 1) * 12) / N;
      for (let i = 0; i < N; i++) {
        const x = 25 + i * (blockW + 12);
        if (mx >= x && mx <= x + blockW) {
          activeChainStep = i;
          renderPanel();
          draw();
          break;
        }
      }
    };
  };

  // -------------------------------------------------------------------------
  // 8. MASTER DISPATCHER: window.initNEETM7Visualizer(seq)
  // -------------------------------------------------------------------------
  window.initNEETM7Visualizer = function(seq) {
    window.cancelNEETM7Anims();
    const chSeq = parseInt(seq, 10);
    const canvasId = `m7_ch${chSeq}_canvas`;
    const panelId = `m7_ch${chSeq}_info_panel`;

    setTimeout(() => {
      switch (chSeq) {
        case 1:
          window.initNEETM7Ch1Ladder(canvasId, panelId);
          break;
        case 2:
          window.initNEETM7Ch2DistractorDetective(canvasId, panelId);
          break;
        case 3:
          window.initNEETM7Ch3LiveGraphLab(canvasId, panelId);
          break;
        case 4:
          window.initNEETM7Ch4ProblemSolverLab(canvasId, panelId);
          break;
        case 5:
          window.initNEETM7Ch5LearningSystemLab(canvasId, panelId);
          break;
        case 6:
          window.initNEETM7Ch6StrategyLab(canvasId, panelId);
          break;
        case 7:
          window.initNEETM7Ch7ScientificThinkerLab(canvasId, panelId);
          break;
        default:
          console.warn("No specific visualizer registered for NEET Module 7 Chapter", chSeq);
      }
    }, 50);
  };

  console.log("NEET Foundation Module 7 Visualizations and Simulation Engines loaded successfully.");
})();


// ================= SECTION 2: CHAPTER 1 TEXTBOOK & EXAMPLES ================


window.renderNEETM7Chapter1 = function() {
  return `
    <div class="neet-chapter-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 20px;">
      
      <!-- HERO HEADER -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #0D9488 50%, #1E40AF 100%); border-radius:20px; padding:36px 32px; color:#ffffff; margin-bottom:30px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:5px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.5px; margin-bottom:12px;">
          <span>MODULE 7 • CHAPTER 1</span>
        </div>
        <h1 style="font-size:30px; font-weight:900; margin:0 0 10px; line-height:1.25; color:#FFFFFF !important;">
          THE NEET LEARNER'S MINDSET
        </h1>
        <p style="font-size:16px; font-weight:700; color:#CCFBF1; margin:0 0 8px;">From Memorizing to Understanding</p>
        <p style="font-size:15px; line-height:1.7; max-width:840px; margin:0; opacity:0.95; color:#E8F7F3;">
          How does a future medical aspirant transform passive factual recall into deep, predictive conceptual mastery? Discover the cognitive continuum from rote memory to biological transfer, master the 5-tier Understanding Ladder, and cultivate diagnostic metacognition.
        </p>
      </div>

      <!-- SECTION 1: INTRODUCTION & WHY THIS MATTERS -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 12px; display:flex; align-items:center; gap:10px;">
          <span>1. What Does It Mean to Truly Understand?</span>
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
          In elementary science learning, students frequently rely on <strong>rote memorization</strong>—committing definitions, diagrams, and formulas to memory as isolated fragments of text. In competitive medical entrance exams like NEET, however, examiners rarely ask for raw dictionary definitions. Instead, questions assess whether you possess an <strong>operational mental model</strong> of physical and physiological principles.
        </p>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
          Understanding is not a binary state ("I know it" or "I don't know it"). It is an active cognitive continuum that progresses through five distinct stages:
        </p>
        
        <div style="display:grid; grid-template-columns:repeat(5, minmax(0, 1fr)); gap:12px; margin-top:16px;">
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:12px; text-align:center;">
            <div style="font-size:11px; font-weight:800; color:#64748B; text-transform:uppercase;">Tier 1</div>
            <div style="font-size:14px; font-weight:800; color:#0F172A; margin:4px 0;">REMEMBER</div>
            <div style="font-size:12px; color:#475569;">Recalling factual terms, units, and anatomical labels verbatim.</div>
          </div>
          <div style="background:#F0F9FF; border:1px solid #BAE6FD; border-radius:10px; padding:12px; text-align:center;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase;">Tier 2</div>
            <div style="font-size:14px; font-weight:800; color:#0369A1; margin:4px 0;">EXPLAIN</div>
            <div style="font-size:12px; color:#334155;">Articulating the biological or chemical mechanism in your own words.</div>
          </div>
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px; text-align:center;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase;">Tier 3</div>
            <div style="font-size:14px; font-weight:800; color:#115E59; margin:4px 0;">APPLY</div>
            <div style="font-size:12px; color:#334155;">Executing the principle to solve standard clinical or numerical cases.</div>
          </div>
          <div style="background:#FEF3C7; border:1px solid #FDE68A; border-radius:10px; padding:12px; text-align:center;">
            <div style="font-size:11px; font-weight:800; color:#D97706; text-transform:uppercase;">Tier 4</div>
            <div style="font-size:14px; font-weight:800; color:#92400E; margin:4px 0;">ANALYZE</div>
            <div style="font-size:12px; color:#334155;">Dissecting multi-variable changes, trade-offs, and counter-regulations.</div>
          </div>
          <div style="background:#F5F3FF; border:1px solid #DDD6FE; border-radius:10px; padding:12px; text-align:center;">
            <div style="font-size:11px; font-weight:800; color:#7C3AED; text-transform:uppercase;">Tier 5</div>
            <div style="font-size:14px; font-weight:800; color:#5B21B6; margin:4px 0;">TRANSFER</div>
            <div style="font-size:12px; color:#334155;">Predicting outcomes when the core principle is applied to a novel organ system.</div>
          </div>
        </div>
      </div>

      <!-- SECTION 2: THE COGNITIVE PROGRESSION EXAMPLE -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          2. The Cognitive Progression in Action
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
          Observe how a simple foundational concept matures from a passive statement into a powerful clinical diagnostic tool:
        </p>

        <div style="display:flex; flex-direction:column; gap:12px; margin-bottom:18px;">
          <div style="background:#F8FAFC; border-left:4px solid #64748B; border-radius:0 8px 8px 0; padding:12px 16px;">
            <strong style="color:#475569; font-size:12px; text-transform:uppercase;">Fact (Rote Memory):</strong>
            <p style="font-size:14px; color:#1E293B; margin:4px 0 0; font-weight:600;">"Plants require light for photosynthesis."</p>
            <span style="font-size:12.5px; color:#64748B; display:block; margin-top:2px;">Simple recall of an empirical fact without mechanistic awareness.</span>
          </div>

          <div style="background:#F0F9FF; border-left:4px solid #0284C7; border-radius:0 8px 8px 0; padding:12px 16px;">
            <strong style="color:#0284C7; font-size:12px; text-transform:uppercase;">Understanding (Mechanistic Insight):</strong>
            <p style="font-size:14px; color:#0F172A; margin:4px 0 0; font-weight:600;">"Photons excite electrons in chlorophyll P680 within Photosystem II, driving photolysis of water to generate a proton gradient and synthesize ATP and NADPH."</p>
            <span style="font-size:12.5px; color:#475569; display:block; margin-top:2px;">Connects the macroscopic requirement to molecular energetic machinery.</span>
          </div>

          <div style="background:#F0FDFA; border-left:4px solid #0F766E; border-radius:0 8px 8px 0; padding:12px 16px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">Application (Direct Scenario):</strong>
            <p style="font-size:14px; color:#0F172A; margin:4px 0 0; font-weight:600;">"If light intensity is halved in a greenhouse, what happens to the rate of carbohydrate fixation in C3 plants?"</p>
            <span style="font-size:12.5px; color:#475569; display:block; margin-top:2px;">Light becomes the rate-limiting factor according to Blackman's Law of Limiting Factors.</span>
          </div>

          <div style="background:#FEF3C7; border-left:4px solid #D97706; border-radius:0 8px 8px 0; padding:12px 16px;">
            <strong style="color:#D97706; font-size:12px; text-transform:uppercase;">Reasoning (Multi-Variable Dissection):</strong>
            <p style="font-size:14px; color:#0F172A; margin:4px 0 0; font-weight:600;">"Why does increasing light beyond the saturation point fail to increase photosynthetic rate further?"</p>
            <span style="font-size:12.5px; color:#475569; display:block; margin-top:2px;">Enzymatic saturation of RuBisCO in the stroma and electron transport chain capacity become the new rate-limiting constraints.</span>
          </div>

          <div style="background:#F5F3FF; border-left:4px solid #7C3AED; border-radius:0 8px 8px 0; padding:12px 16px;">
            <strong style="color:#7C3AED; font-size:12px; text-transform:uppercase;">Transfer (Domain Synthesis):</strong>
            <p style="font-size:14px; color:#0F172A; margin:4px 0 0; font-weight:600;">"Can the principle of a 'saturable rate-limiting step' be applied to human renal glucose clearance?"</p>
            <span style="font-size:12.5px; color:#475569; display:block; margin-top:2px;">Yes! When blood glucose exceeds the Transport Maximum (Tm ~375 mg/min) of SGLT-2 transporters, glucose spills into urine (glycosuria).</span>
          </div>
        </div>
      </div>

      <!-- SECTION 3: INTERACTIVE VISUALIZER — THE UNDERSTANDING LADDER -->
      <div class="visualization-shell" style="background:#ffffff; border:1.5px solid #0F766E; border-radius:16px; padding:24px; margin-bottom:30px; box-shadow:0 8px 24px rgba(15,118,110,0.1);">
        <div class="visualization-header" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
          <div>
            <span style="font-size:11.5px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:3px 10px; border-radius:999px; font-weight:800;">
              INTERACTIVE COGNITIVE LABORATORY
            </span>
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">The Understanding Ladder</h3>
          </div>
          <span style="font-size:12.5px; color:#64748B; font-weight:700;">Click any rung to inspect cognitive depth</span>
        </div>

        <div style="display:grid; grid-template-columns: 1fr; gap:16px; margin-bottom:16px;">
          <canvas id="m7_ch1_canvas" width="800" height="280" style="width:100%; height:280px; display:block; border-radius:12px; background:#0F172A;"></canvas>
          <div id="m7_ch1_info_panel"></div>
        </div>
      </div>

      <!-- SECTION 4: METACOGNITIVE TOOL — WHY IS THIS ANSWER CORRECT? -->
      <div class="neet-card-standard" style="background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 10px;">
          3. Metacognition: "Why Is This Answer Correct?"
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
          In high-scoring medical aspirants, answering an MCQ is not merely selecting a letter. It involves <strong>metacognitive calibration</strong>: knowing with certainty <em>why</em> your answer is scientifically sound and recognizing which mental strategy produced it.
        </p>

        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:6px;">Sample MCQ Investigation</div>
          <p style="font-size:14.5px; font-weight:700; color:#0F172A; margin:0 0 10px;">
            "Which factor causes the greatest decrease in vascular resistance across systemic arterioles?"
          </p>
          <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px; font-size:13px; color:#334155;">
            <div style="background:#FFFFFF; border:1px solid #CBD5E1; padding:10px; border-radius:8px;">A. Doubling blood vessel length (L)</div>
            <div style="background:#FFFFFF; border:1.5px solid #16A34A; color:#14532D; font-weight:700; padding:10px; border-radius:8px; background:#F0FDF4;">B. Doubling vessel radius (r) ✓</div>
            <div style="background:#FFFFFF; border:1px solid #CBD5E1; padding:10px; border-radius:8px;">C. Doubling blood hematocrit / viscosity (η)</div>
            <div style="background:#FFFFFF; border:1px solid #CBD5E1; padding:10px; border-radius:8px;">D. Halving mean arterial perfusion pressure</div>
          </div>
        </div>

        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px;">
          <strong style="color:#0F766E; font-size:13px; text-transform:uppercase; display:block; margin-bottom:8px;">The Metacognitive Diagnostic Spectrum:</strong>
          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap:10px;">
            <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:10px;">
              <strong style="color:#0F766E; font-size:12px; display:block;">By Formula Law (Poiseuille)</strong>
              <span style="font-size:12px; color:#475569;">R ∝ 1 / r⁴. Doubling radius decreases resistance by 2⁴ = 16-fold. Mathematically dominant.</span>
            </div>
            <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:10px;">
              <strong style="color:#0284C7; font-size:12px; display:block;">By Elimination</strong>
              <span style="font-size:12px; color:#475569;">Increasing length and viscosity INCREASE resistance. Eliminating A and C leaves only B as a decrease.</span>
            </div>
            <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:10px;">
              <strong style="color:#D97706; font-size:12px; display:block;">By Clinical Schema</strong>
              <span style="font-size:12px; color:#475569;">Arterioles are the primary resistance vessels; physiological vasodilation drastically elevates organ perfusion.</span>
            </div>
          </div>
          <p style="font-size:12.5px; color:#115E59; margin:10px 0 0 0; line-height:1.5;">
            <strong>Key Lesson:</strong> Knowing <em>why</em> an answer is correct is exponentially more durable than remembering which option was correct. Elimination, physical laws, and physiological schemas should mutually reinforce each other.
          </p>
        </div>
      </div>

      <!-- SECTION 5: 4 DETAILED WORKED CLINICAL EXAMPLES -->
      <div style="margin-bottom:30px;">
        <h3 style="color:#0F766E; font-size:22px; margin:0 0 16px; display:flex; align-items:center; gap:10px;">
          <span>4. Structured Worked Clinical Examples</span>
        </h3>
        <p style="font-size:14.5px; line-height:1.7; color:#475569; margin:0 0 20px;">
          Study each example's complete 10-point scientific progression from known values to transfer predictions:
        </p>

        <!-- WORKED EXAMPLE 1 -->
        
        <!-- INTERACTIVE WORKED EXAMPLE SELECTOR TABS -->
        <div class="m7-ex-tabs-bar" style="display:flex; gap:8px; margin-bottom:20px; flex-wrap:wrap;">
          
          <button type="button" class="m7-ex-tab active" data-ch="1" data-ex="1" style="background:#0F766E; color:#FFFFFF; border:1.5px solid #0F766E; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 1: Pulmonary Gas Exchange</span>
          </button>
        
          <button type="button" class="m7-ex-tab" data-ch="1" data-ex="2" style="background:#FFFFFF; color:#475569; border:1.5px solid #CBD5E1; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 2: Bicarbonate Buffer Equilib...</span>
          </button>
        
          <button type="button" class="m7-ex-tab" data-ch="1" data-ex="3" style="background:#FFFFFF; color:#475569; border:1.5px solid #CBD5E1; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 3: Poiseuille's Law & Vascula...</span>
          </button>
        
          <button type="button" class="m7-ex-tab" data-ch="1" data-ex="4" style="background:#FFFFFF; color:#475569; border:1.5px solid #CBD5E1; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 4: RAAS Endocrine Feedback</span>
          </button>
        
        </div>
    

        <!-- WORKED EXAMPLE 1 PANEL -->
        <div id="m7-ch1-ex1-panel" class="m7-ex-panel" style="display:block;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 1: BIOLOGY TO APPLICATION
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Pulmonary Gas Exchange
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: An elderly patient with chronic severe emphysema exhibits destruction of alveolar interalveolar septa. Explain why arterial oxygen saturation falls while arterial PaCO2 may remain normal during early stages.
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                1. Normal alveolar surface area is ~70–100 m².<br>
              2. Fick's Law: Net rate of diffusion (V) = (A × D × ΔP) / T.<br>
              3. Carbon dioxide is ~20 to 24 times more soluble in aqueous physiological fluids than oxygen (D_CO2 >> D_O2).
              </div>
            </div>
            

            
            <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:14px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase; display:block; margin-bottom:6px;">What Is the Question Really Asking?</strong>
            <p style="font-size:13.5px; color:#134E4A; margin:0; line-height:1.5;">
              Identify which parameter in Fick's Law is compromised by septal destruction, and explain how differing gas diffusion constants (D) produce unequal clinical impairments between O2 and CO2.
            </p>
          </div>
            </div>
            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1 (Physical Law)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                In Fick's equation, loss of alveolar septa dramatically decreases total membrane area (A). Diffusion rate (V) decreases proportionally for both gases.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2 (Solubility Discrepancy)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Oxygen has a low solubility coefficient, so it requires the full transit time (~0.75 s) of blood through the alveolar capillary to reach equilibrium. When surface area drops, oxygen equilibration fails, resulting in hypoxemia (low PaO2).
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3 (Compensatory Mechanics)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Carbon dioxide has 20-fold greater solubility (D), diffusing across the remaining alveolar area within ~0.25 s. Compensatory hyperventilation clears CO2 efficiently, keeping PaCO2 normal until terminal stages.
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                Decreased surface area (A) reduces oxygen diffusion across the alveolar-capillary barrier because oxygen is diffusion-limited under reduced area. CO2 is protected by its 20-fold higher solubility constant, diffusing adequately across the remaining membrane.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Assuming oxygen and carbon dioxide diffuse at equal rates because their molecular weights are similar (32 vs 44 g/mol). In biological systems, Henry's solubility constant dominates Graham's Law of effusion.
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>In pulmonary fibrosis, surface area (A) is normal, but interstitial collagen deposition increases membrane thickness (T). Which gas diffusion will be impaired first and why? (Answer: Oxygen, because T is in the denominator and O2 has lower solubility).</div>
            </div>
            

          </div>
        </div>
        

        <!-- WORKED EXAMPLE 2 PANEL -->
        <div id="m7-ch1-ex2-panel" class="m7-ex-panel" style="display:none;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 2: CHEMISTRY TO REASONING
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Bicarbonate Buffer Equilibrium
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: An anxious student hyperventilates before an exam, exhaling large volumes of CO2. Predict the resulting shift in plasma pH and explain the chemical equilibrium response.
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Reversible carbonic acid equilibrium in blood: CO2 + H2O ⇌ H2CO3 ⇌ H+ + HCO3-.<br>
              Normal arterial PaCO2 is ~40 mmHg; normal arterial pH is 7.35–7.45.
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1 (Chemical Perturbation)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Excessive minute ventilation rapidly expels volatile carbon dioxide gas, driving arterial PaCO2 down below 30 mmHg (hypocapnia).
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2 (Le Chatelier's Principle)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Removing a chemical product (CO2) shifts the dynamic equilibrium toward the left to replace the lost reactant: H+ + HCO3- → H2CO3 → CO2 + H2O.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3 (Proton Concentration & pH)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Free hydrogen ions (H+) are consumed in the leftward shift. Because pH = -log10[H+], a drop in [H+] produces an elevation in arterial pH (>7.45), creating acute respiratory alkalosis.
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                Hyperventilation produces respiratory alkalosis (plasma pH > 7.45). By Le Chatelier's principle, rapid exhalation of CO2 drives consumption of free H+ ions to regenerate carbonic acid, raising the solution pH.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Confusing the direction of pH change with the direction of hydrogen ion concentration. Lower [H+] means higher pH.
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>What chemical shift occurs during acute severe hypoventilation (e.g. opioid depression)? (Answer: Trapped CO2 shifts equilibrium right, releasing H+ ions and causing respiratory acidosis).</div>
            </div>
            

          </div>
        </div>
        

        <!-- WORKED EXAMPLE 3 PANEL -->
        <div id="m7-ch1-ex3-panel" class="m7-ex-panel" style="display:none;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 3: PHYSICS TO PREDICTION
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Poiseuille's Law & Vascular Resistance
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: A coronary artery develops an atherosclerotic plaque that reduces its lumen radius by 50% (r2 = 0.5 r1). Assuming constant perfusion pressure gradient, by what factor does blood flow through the vessel decrease?
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Poiseuille's equation for laminar fluid flow: Q = (ΔP × π × r⁴) / (8 × η × L).<br>
              Lumen radius is halved: r_new = r / 2. Pressure gradient (ΔP), length (L), and blood viscosity (η) remain constant.
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Identify the dependency: Volume flow rate (Q) is directly proportional to the fourth power of vessel radius: Q ∝ r⁴.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Calculate the new flow ratio: Q_new / Q_orig = (r_new / r_orig)⁴ = (0.5)⁴ = 0.0625 = 1/16.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Invert for vascular resistance: Resistance R = (8 η L) / (π r⁴). Resistance increases by 1 / (0.5)⁴ = 16-fold.
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                Blood flow drops to 1/16th (6.25%) of its initial value, a catastrophic 93.75% reduction in tissue perfusion. Small reductions in arterial diameter produce massive increases in hydraulic resistance due to the fourth-power relationship.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Assuming flow decreases linearly by half (50%) or quadratically by 1/4 (25%). Forgetting that Poiseuille flow depends on the fourth power (r⁴) leads to gross clinical underestimation of stenosis severity.
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>If arteriolar smooth muscle dilates, increasing radius by 20% (r = 1.2), by what factor does flow increase? (Answer: (1.2)⁴ ≈ 2.07, more than doubling flow).</div>
            </div>
            

          </div>
        </div>
        

        <!-- WORKED EXAMPLE 4 PANEL -->
        <div id="m7-ch1-ex4-panel" class="m7-ex-panel" style="display:none;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 4: INTEGRATED HUMAN PHYSIOLOGY
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                RAAS Endocrine Feedback
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: A patient experiences acute blood loss from trauma, reducing mean arterial pressure from 95 to 70 mmHg. Trace the integrated multi-organ cascade that restores arterial blood pressure.
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Blood Pressure = Cardiac Output (CO) × Total Peripheral Resistance (TPR).<br>
              Sensors: Carotid/aortic baroreceptors and renal juxtaglomerular apparatus (JGA).
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1 (Immediate Neural Baroreflex, Seconds)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Reduced stretch on carotid sinus baroreceptors diminishes glossopharyngeal afferents to the medulla, unleashing sympathetic outflow: heart rate and myocardial contractility rise to support cardiac output.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2 (Renal Endocrine Cascade, Minutes)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Reduced renal perfusion pressure triggers JG granular cells to cleave prorenin and release active renin into renal veins.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3 (Enzymatic Cleavage)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Circulating renin cleaves hepatic angiotensinogen into Angiotensin I. Pulmonary vascular endothelial Angiotensin Converting Enzyme (ACE) cleaves Ang I into Angiotensin II.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 4 (Effector Actions, Hours to Days)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Angiotensin II acts as a potent direct systemic vasoconstrictor (elevating TPR), stimulates hypothalamic thirst and posterior pituitary ADH release, and triggers adrenal cortical zona glomerulosa to secrete aldosterone, driving renal tubular Na+ and water retention.
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                Blood pressure is restored via a dual-phase feedback architecture: immediate autonomic neural tachycardia to preserve perfusion, followed by the renal-endocrine RAAS cascade that elevates systemic vascular resistance and expands intravascular volume.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Believing aldosterone causes vasoconstriction directly. Aldosterone is a mineralocorticoid steroid hormone that acts via nuclear receptors to synthesize epithelial sodium channels (ENaC), driving fluid retention over hours to days. Angiotensin II is the rapid vasoconstrictor.
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>Why do ACE inhibitor medications lower blood pressure in hypertensive patients? (Answer: Blocking ACE prevents conversion of Ang I to Ang II, reducing vasoconstriction and aldosterone-mediated fluid retention).</div>
            </div>
            

          </div>
        </div>
        
      </div>

      <!-- SECTION 6: GUIDED PRACTICE WITH PROGRESSIVE HINTS -->
      <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:24px; margin-bottom:28px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <span style="font-size:12px; color:#166534; background:#DCFCE7; border:1px solid #BBF7D0; padding:4px 12px; border-radius:999px; font-weight:800;">
            GUIDED PRACTICE CASE
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:700;">Progressive Hint System</span>
        </div>

        <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
          Practice Case: High-Altitude Polycythemia
        </h4>
        <p style="font-size:14px; color:#334155; line-height:1.7; margin:0 0 14px;">
          A lowlander ascends to 4,000 meters elevation. Ambient PO2 is reduced by 40%. Over the next three weeks, their hematocrit rises from 42% to 56%. Trace the cellular sensor, endocrine signaling pathway, and bone marrow target that orchestrates this acclimatization.
        </p>

        <!-- Progressive Hints -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
          <button type="button" id="btn-m7-ch1-hint1" class="m7-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 1: Cellular Oxygen Sensor</button>
          <button type="button" id="btn-m7-ch1-hint2" class="m7-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 2: Renal Glycoprotein Hormone</button>
          <button type="button" id="btn-m7-ch1-hint-sol" class="m7-hint-btn" style="background:#12355B; color:#FFFFFF; border:none; border-radius:8px; padding:8px 16px; font-size:12.5px; font-weight:700; cursor:pointer;">Reveal Complete Solution</button>
        </div>

        <div id="m7-ch1-hint-panel" style="display:none; background:#F0FDFA; border:1.5px solid #0F766E; border-radius:10px; padding:16px; animation:fadeIn 0.2s ease;"></div>
      </div>

      <!-- SECTION 7: INTERACTIVE CHALLENGES -->
      <div style="margin-bottom:30px;">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          5. Metacognitive Reasoning Challenges
        </h3>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:18px;">
          <!-- CHALLENGE 1 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 1</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Identify the Cognitive Tier</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              "Given that the loop of Henle establishes a hypertonic medullary gradient via countercurrent multiplication, predict the effect of a loop diuretic (furosemide) on urinary volume and concentration."
            </p>
            <div style="display:flex; gap:8px;">
              <button type="button" class="m7-ch1-c1-btn" data-type="recall" style="flex:1; background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; border-radius:6px; padding:8px; font-size:12.5px; font-weight:700; cursor:pointer;">Level 1: Rote Recall</button>
              <button type="button" class="m7-ch1-c1-btn" data-type="predict" style="flex:1; background:#0F766E; color:#ffffff; border:none; border-radius:6px; padding:8px; font-size:12.5px; font-weight:700; cursor:pointer;">Level 5: Mechanistic Prediction</button>
            </div>
            <div id="m7-ch1-c1-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
          </div>

          <!-- CHALLENGE 2 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 2</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Fick's Law Variable Diagnostic</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              In severe acute pulmonary edema, which parameter change directly slows oxygen diffusion across the blood-gas barrier?
            </p>
            <div style="display:flex; flex-direction:column; gap:6px;">
              <button type="button" class="m7-ch1-c2-btn" data-ans="thickness" style="background:#F0FDFA; border:1px solid #0F766E; color:#0F766E; border-radius:6px; padding:8px 10px; font-size:12.5px; font-weight:700; text-align:left; cursor:pointer;">
                Increased diffusion distance / membrane thickness (T) due to interstitial fluid
              </button>
              <button type="button" class="m7-ch1-c2-btn" data-ans="constant" style="background:#F8FAFC; border:1px solid #CBD5E1; color:#334155; border-radius:6px; padding:8px 10px; font-size:12.5px; font-weight:700; text-align:left; cursor:pointer;">
                Decreased solubility diffusion constant (D) of oxygen molecules
              </button>
            </div>
            <div id="m7-ch1-c2-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
          </div>
        </div>
      </div>

      <!-- SECTION 8: 4-QUESTION KNOWLEDGE CHECK -->
      <div style="background:#ffffff; border:1.5px solid #0F766E; border-radius:16px; padding:26px; margin-bottom:30px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <div>
            <span style="font-size:12px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:4px 12px; border-radius:999px; font-weight:850;">
              CHAPTER ASSESSMENT
            </span>
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">Knowledge Check: The NEET Learner's Mindset</h3>
          </div>
          <span style="font-size:12px; color:#64748B; font-weight:700;">4 Questions • Pass Mark: 75%</span>
        </div>

        <form id="form-neet-m7-ch1-quiz" class="neet-quiz-form" onsubmit="return false;">
          
          <!-- Q1 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              1. What distinguishes conceptual understanding from rote memorization in biological sciences?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch1_q1" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Memorization allows instant calculation, while conceptual understanding requires opening textbooks.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch1_q1" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Conceptual understanding builds an operational predictive model that transfers to unfamiliar clinical contexts.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch1_q1" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Rote memorization is always scientifically incorrect, whereas understanding is completely non-factual.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch1_q1" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Conceptual understanding applies only to physics, while biology relies exclusively on memorizing facts.</span>
              </label>
            </div>
            <div id="m7-ch1-q1-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q2 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              2. Which sequence accurately reflects the 5 tiers of the Understanding Ladder from base to apex?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch1_q2" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Predict → Apply → Remember → Analyze → Explain</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch1_q2" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Remember → Predict → Explain → Apply → Analyze</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch1_q2" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Remember → Explain → Apply → Analyze → Predict (Transfer)</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch1_q2" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Explain → Remember → Analyze → Predict → Apply</span>
              </label>
            </div>
            <div id="m7-ch1-q2-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q3 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              3. Why is asking "What helped me choose this answer?" more educational than merely confirming a correct option?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch1_q3" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. It builds metacognitive calibration, helping learners distinguish reliable mechanistic deductions from lucky guesses.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch1_q3" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. It allows students to argue with the test examiners if their personal intuition was different.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch1_q3" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. It is a psychological test to assess whether the student prefers physics or biology.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch1_q3" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. It automatically doubles the exam marks awarded for that question.</span>
              </label>
            </div>
            <div id="m7-ch1-q3-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q4 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              4. According to Fick's Law of diffusion, what geometric parameter modifications maximize rate of solute or gas transport across biological membranes?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch1_q4" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Maximizing membrane thickness while minimizing surface area.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch1_q4" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Minimizing concentration gradient while maximizing distance.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch1_q4" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Lowering temperature to absolute zero to prevent kinetic vibration.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch1_q4" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Maximizing membrane surface area and concentration gradient while minimizing diffusion distance.</span>
              </label>
            </div>
            <div id="m7-ch1-q4-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
            <button type="button" id="btn-submit-m7-ch1-quiz" class="btn-submit-m7-quiz" data-ch="1" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 28px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
              Submit Chapter 1 Assessment
            </button>
            <div id="m7-ch1-quiz-score-badge" style="display:none; font-size:14px; font-weight:800; padding:6px 16px; border-radius:999px;"></div>
          </div>
        </form>
      </div>

      <!-- SECTION 9: SUMMARY & COMPLETION -->
      <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:16px; padding:26px; margin-bottom:30px;">
        <h4 style="font-size:18px; color:#0F766E; margin:0 0 10px;">Chapter 1 Summary: What You Have Mastered</h4>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; margin-bottom:18px;">
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Transformed isolated facts into predictive, mechanistic physiological models.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Navigated all 5 tiers of the Understanding Ladder from recall to domain transfer.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Practiced metacognitive answer diagnosis to calibrate certainty and eliminate guesswork.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Solved multi-step clinical cases connecting Fick's Law, buffer equilibrium, and Poiseuille flow.
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <span style="font-size:13px; color:#115E59; font-weight:700;">Record verified progress in your student profile:</span>
          <button type="button" id="btn-complete-neet-m7-ch1" class="btn-complete-neet-m7-ch" data-ch="1" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
            Complete Chapter 1 & Return to Overview
          </button>
        </div>
      </div>

    </div>
  `;
};


// ================= SECTION 3: CHAPTER 2 TEXTBOOK & EXAMPLES ================


window.renderNEETM7Chapter2 = function() {
  return `
    <div class="neet-chapter-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 20px;">
      
      <!-- HERO HEADER -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #0D9488 50%, #1E40AF 100%); border-radius:20px; padding:36px 32px; color:#ffffff; margin-bottom:30px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:5px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.5px; margin-bottom:12px;">
          <span>MODULE 7 • CHAPTER 2</span>
        </div>
        <h1 style="font-size:30px; font-weight:900; margin:0 0 10px; line-height:1.25; color:#FFFFFF !important;">
          MASTERING MULTIPLE-CHOICE QUESTIONS
        </h1>
        <p style="font-size:16px; font-weight:700; color:#CCFBF1; margin:0 0 8px;">Think, Eliminate & Decide</p>
        <p style="font-size:15px; line-height:1.7; max-width:840px; margin:0; opacity:0.95; color:#E8F7F3;">
          How do top medical aspirants dissect competitive MCQs with surgical precision? Learn to deconstruct complex stems, detect restrictive operators, categorize the 9 question archetypes, and apply rigorous scientific elimination rather than guesswork.
        </p>
      </div>

      <!-- SECTION 1: READ BEFORE SOLVING -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 12px; display:flex; align-items:center; gap:10px;">
          <span>1. Read Before Solving: Deconstructing the Question Stem</span>
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
          The most prevalent source of unforced errors in competitive medical examinations is <strong>premature pattern matching</strong>—glancing at the first two lines of a problem and jumping straight to the options before comprehending the true clinical task.
        </p>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
          A systematic reader executes four rapid micro-checks on every stem before evaluating a single option:
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px; margin-top:16px;">
          <div style="background:#F8FAFC; border-left:4px solid #0F766E; border-radius:0 8px 8px 0; padding:12px 14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase; display:block; margin-bottom:4px;">1. Isolate the Clinical Task</strong>
            <span style="font-size:13px; color:#334155; line-height:1.5;">What exact parameter, mechanism, or physiological state is the question demanding? Ignore narrative setting.</span>
          </div>
          <div style="background:#F8FAFC; border-left:4px solid #DC2626; border-radius:0 8px 8px 0; padding:12px 14px;">
            <strong style="color:#DC2626; font-size:12px; text-transform:uppercase; display:block; margin-bottom:4px;">2. Flag Restrictive Operators</strong>
            <span style="font-size:13px; color:#334155; line-height:1.5;">Hunt aggressively for operators: <strong>"NOT"</strong>, <strong>"EXCEPT"</strong>, <strong>"INCORRECT"</strong>, <strong>"LEAST LIKELY"</strong>.</span>
          </div>
          <div style="background:#F8FAFC; border-left:4px solid #0284C7; border-radius:0 8px 8px 0; padding:12px 14px;">
            <strong style="color:#0284C7; font-size:12px; text-transform:uppercase; display:block; margin-bottom:4px;">3. Extract Essential Givens</strong>
            <span style="font-size:13px; color:#334155; line-height:1.5;">Identify numerical constants, anatomical locations, pH values, or baseline states that define boundary conditions.</span>
          </div>
          <div style="background:#F8FAFC; border-left:4px solid #D97706; border-radius:0 8px 8px 0; padding:12px 14px;">
            <strong style="color:#D97706; font-size:12px; text-transform:uppercase; display:block; margin-bottom:4px;">4. Predict Before Peeking</strong>
            <span style="font-size:13px; color:#334155; line-height:1.5;">Formulate a brief 3-second mental expectation of the correct answer before your eyes encounter distractors.</span>
          </div>
        </div>
      </div>

      <!-- SECTION 2: 9 QUESTION ARCHETYPES -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          2. The 9 Question Taxonomy Archetypes
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
          Competitive exam questions are not random. Over 95% of NEET questions conform to nine predictable cognitive architectures:
        </p>

        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:14px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
            <strong style="color:#0F766E; font-size:13px;">1. Direct Concept:</strong>
            <span style="font-size:12.5px; color:#334155; display:block; margin-top:2px;">Targeted verification of a biological definition, organelle role, or anatomical boundary.</span>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
            <strong style="color:#0F766E; font-size:13px;">2. Application / Scenario:</strong>
            <span style="font-size:12.5px; color:#334155; display:block; margin-top:2px;">Applying a physical/chemical law to a clinical case, disease manifestation, or environmental shift.</span>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
            <strong style="color:#0F766E; font-size:13px;">3. Comparative Matrix:</strong>
            <span style="font-size:12.5px; color:#334155; display:block; margin-top:2px;">Contrasting two related entities: DNA vs RNA, C3 vs C4 plants, sympathetic vs parasympathetic tone.</span>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
            <strong style="color:#0284C7; font-size:13px;">4. Cause-and-Effect:</strong>
            <span style="font-size:12.5px; color:#334155; display:block; margin-top:2px;">Tracing how a specific physiological perturbation cascades to downstream consequences.</span>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
            <strong style="color:#0284C7; font-size:13px;">5. Sequential Pathway:</strong>
            <span style="font-size:12.5px; color:#334155; display:block; margin-top:2px;">Ordering physiological steps: cardiac conduction, action potential phases, or clotting cascades.</span>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
            <strong style="color:#0284C7; font-size:13px;">6. Data / Graph Interpretation:</strong>
            <span style="font-size:12.5px; color:#334155; display:block; margin-top:2px;">Extracting rates, saturation thresholds, and allosteric shifts from numerical tables or curves.</span>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
            <strong style="color:#D97706; font-size:13px;">7. Stoichiometric / Physical Calculation:</strong>
            <span style="font-size:12.5px; color:#334155; display:block; margin-top:2px;">Multi-step arithmetic: cardiac output, buffer pH, renal clearance, or genetics pedigree probability.</span>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
            <strong style="color:#D97706; font-size:13px;">8. Assertion-Reasoning:</strong>
            <span style="font-size:12.5px; color:#334155; display:block; margin-top:2px;">Evaluating truth value of two independent propositions and testing whether Reason explains Assertion.</span>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
            <strong style="color:#D97706; font-size:13px;">9. Diagrammatic Spatial Reasoning:</strong>
            <span style="font-size:12.5px; color:#334155; display:block; margin-top:2px;">Interpreting arrows, vectors, anatomical cross-sections, and circuit schematics.</span>
          </div>
        </div>
      </div>

      <!-- SECTION 3: SCIENTIFIC ELIMINATION METHODOLOGY -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 12px;">
          3. Legitimate Scientific Elimination vs. Arbitrary Guesswork
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
          Unscientific coaching tropes often promise "tricks" like "always pick option C" or "choose the longest option." These myths are empirically disproven and cause catastrophic negative marking in modern competitive testing.
        </p>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
          True elimination is <strong>systematic hypothesis falsification</strong>. You eliminate an option only when you identify a verifiable scientific contradiction:
        </p>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:14px;">
          <div style="background:#FEF2F2; border:1.5px solid #FECACA; border-radius:10px; padding:14px;">
            <strong style="color:#991B1B; font-size:12.5px; text-transform:uppercase; display:block; margin-bottom:4px;">1. The Direct Biological Contradiction</strong>
            <span style="font-size:13px; color:#334155; line-height:1.5;">An option that directly violates a conservation law or known cellular fact (e.g. claiming prokaryotes have mitochondria).</span>
          </div>
          <div style="background:#FEF2F2; border:1.5px solid #FECACA; border-radius:10px; padding:14px;">
            <strong style="color:#991B1B; font-size:12.5px; text-transform:uppercase; display:block; margin-bottom:4px;">2. The Inverse Relationship Trap</strong>
            <span style="font-size:13px; color:#334155; line-height:1.5;">Reversing proportionality (e.g. claiming increasing vessel radius increases vascular resistance).</span>
          </div>
          <div style="background:#FEF2F2; border:1.5px solid #FECACA; border-radius:10px; padding:14px;">
            <strong style="color:#991B1B; font-size:12.5px; text-transform:uppercase; display:block; margin-bottom:4px;">3. The Inverted Chronological Sequence</strong>
            <span style="font-size:13px; color:#334155; line-height:1.5;">Stating that ventricular ejection occurs before isovolumetric contraction, violating hydrostatic mechanics.</span>
          </div>
          <div style="background:#FEF2F2; border:1.5px solid #FECACA; border-radius:10px; padding:14px;">
            <strong style="color:#991B1B; font-size:12.5px; text-transform:uppercase; display:block; margin-bottom:4px;">4. The Absolutist / Overgeneralized Claim</strong>
            <span style="font-size:13px; color:#334155; line-height:1.5;">Using non-biological absolutes like "always", "every single cell", or "completely impossible" where known biological exceptions exist.</span>
          </div>
        </div>
      </div>

      <!-- SECTION 4: INTERACTIVE VISUALIZER — DISTRACTOR DETECTIVE -->
      <div class="visualization-shell" style="background:#ffffff; border:1.5px solid #0F766E; border-radius:16px; padding:24px; margin-bottom:30px; box-shadow:0 8px 24px rgba(15,118,110,0.1);">
        <div class="visualization-header" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
          <div>
            <span style="font-size:11.5px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:3px 10px; border-radius:999px; font-weight:800;">
              INTERACTIVE MCQ LAB
            </span>
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">Distractor Detective & The Option Funnel</h3>
          </div>
          <span style="font-size:12.5px; color:#64748B; font-weight:700;">Inspect each option to deconstruct distractor anatomy</span>
        </div>

        <div style="display:grid; grid-template-columns: 1fr; gap:16px; margin-bottom:16px;">
          <canvas id="m7_ch2_canvas" width="800" height="270" style="width:100%; height:270px; display:block; border-radius:12px; background:#0F172A;"></canvas>
          <div id="m7_ch2_info_panel"></div>
        </div>
      </div>

      <!-- SECTION 5: SAME QUESTION — 3 APPROACHES -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          4. Same Question — Three Cognitive Approaches
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
          Observe how three different candidates process the exact same difficult question under competitive conditions:
        </p>

        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap:14px;">
          <div style="background:#FEF2F2; border:1.5px solid #FECACA; border-radius:10px; padding:16px;">
            <div style="font-size:11px; font-weight:800; color:#DC2626; text-transform:uppercase;">Candidate A: Impulsive Guesser</div>
            <p style="font-size:13.5px; color:#334155; margin:6px 0 10px; line-height:1.5;">
              Glances at the paragraph stem. Sees familiar word "ventricle". Immediately marks Option A ("Rapid ejection") because it sounds familiar from class notes.
            </p>
            <div style="font-size:12px; color:#991B1B; background:#FEE2E2; padding:6px 10px; border-radius:6px;">
              <strong>Outcome:</strong> Falls directly into the "Wrong Sequence" distractor trap. Loss of 1 mark via negative penalty (-1).
            </div>
          </div>

          <div style="background:#FFFBEB; border:1.5px solid #FDE68A; border-radius:10px; padding:16px;">
            <div style="font-size:11px; font-weight:800; color:#D97706; text-transform:uppercase;">Candidate B: Single-Fact Memorizer</div>
            <p style="font-size:13.5px; color:#334155; margin:6px 0 10px; line-height:1.5;">
              Remembers the fact: "First heart sound S1 is associated with AV valves." Searches for option mentioning heart sounds and chooses Option D ("Opening of aortic valve causing S1").
            </p>
            <div style="font-size:12px; color:#92400E; background:#FEF3C7; padding:6px 10px; border-radius:6px;">
              <strong>Outcome:</strong> Failed to notice that Option D claimed valve *opening* caused S1. Misconception trap triggered (-1).
            </div>
          </div>

          <div style="background:#F0FDF4; border:1.5px solid #86EFAC; border-radius:10px; padding:16px;">
            <div style="font-size:11px; font-weight:800; color:#16A34A; text-transform:uppercase;">Candidate C: Structured Scientific Thinker</div>
            <p style="font-size:13.5px; color:#334155; margin:6px 0 10px; line-height:1.5;">
              Identifies task: "Immediate event after AV closure." Visualizes pressure chamber: Ventricles full, pressure rising, semilunar valves not yet open. Must be isovolumetric contraction (B). Verifies A, C, D are impossible.
            </p>
            <div style="font-size:12px; color:#166534; background:#DCFCE7; padding:6px 10px; border-radius:6px;">
              <strong>Outcome:</strong> 100% verified correct answer (+4 marks). Zero reliance on luck.
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 6: 4 DETAILED WORKED CLINICAL EXAMPLES -->
      <div style="margin-bottom:30px;">
        <h3 style="color:#0F766E; font-size:22px; margin:0 0 16px; display:flex; align-items:center; gap:10px;">
          <span>5. Structured Worked Clinical MCQ Examples</span>
        </h3>

        <!-- WORKED EXAMPLE 1 -->
        
        <!-- INTERACTIVE WORKED EXAMPLE SELECTOR TABS -->
        <div class="m7-ex-tabs-bar" style="display:flex; gap:8px; margin-bottom:20px; flex-wrap:wrap;">
          
          <button type="button" class="m7-ex-tab active" data-ch="2" data-ex="1" style="background:#0F766E; color:#FFFFFF; border:1.5px solid #0F766E; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 1: Molecular Genetics Fidelity</span>
          </button>
        
          <button type="button" class="m7-ex-tab" data-ch="2" data-ex="2" style="background:#FFFFFF; color:#475569; border:1.5px solid #CBD5E1; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 2: Henderson-Hasselbalch</span>
          </button>
        
          <button type="button" class="m7-ex-tab" data-ch="2" data-ex="3" style="background:#FFFFFF; color:#475569; border:1.5px solid #CBD5E1; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 3: Aortic Stenosis Jet</span>
          </button>
        
          <button type="button" class="m7-ex-tab" data-ch="2" data-ex="4" style="background:#FFFFFF; color:#475569; border:1.5px solid #CBD5E1; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 4: Acoustic & Mechanical Corr...</span>
          </button>
        
        </div>
    

        <!-- WORKED EXAMPLE 1 PANEL -->
        <div id="m7-ch2-ex1-panel" class="m7-ex-panel" style="display:block;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 1: BIOLOGY MCQ
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Molecular Genetics Fidelity
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: Which of the following statements regarding enzymatic proofreading during DNA replication in prokaryotes is INCORRECT?
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                DNA Polymerase III synthesizes DNA in the 5' → 3' direction. Its ε (epsilon) subunit possesses intrinsic 3' → 5' exonuclease proofreading activity that excises mismatched terminal bases.
              </div>
            </div>
            

            
            <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="background:#FEF2F2; border:1px solid #FECACA; border-radius:10px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#DC2626; font-size:12px; text-transform:uppercase;">Flagging Restrictive Operator:</strong>
            <p style="font-size:13.5px; color:#991B1B; margin:4px 0 0; font-weight:700;">
              Task: Identify the statement that is FALSE (INCORRECT). Three options will be factually true.
            </p>
          </div>
            </div>
            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
            <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
              
              <div style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 14px; box-shadow:0 1px 4px rgba(0,0,0,0.02);">
                <div style="width:28px; height:28px; border-radius:50%; background:#0F766E; color:#FFFFFF; display:flex; align-items:center; justify-content:center; font-weight:850; font-size:12px; flex-shrink:0;">
                  A
                </div>
                <div style="flex:1;">
                  <div style="font-size:13.5px; font-weight:750; color:#0F172A; margin-bottom:4px; line-height:1.5;">
                    "DNA Pol III synthesizes new DNA strictly in the 5' to 3' direction." (TRUE — phosphodiester bond formation requires free 3'-OH attacking 5'-triphosphate).
                  </div>
                  <div style="font-size:12px; font-weight:800; color:#166534; background:#DCFCE7; display:inline-block; padding:2px 8px; border-radius:4px;">
                    TRUE (Scientific Fact)
                  </div>
                </div>
              </div>
                
              <div style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 14px; box-shadow:0 1px 4px rgba(0,0,0,0.02);">
                <div style="width:28px; height:28px; border-radius:50%; background:#0F766E; color:#FFFFFF; display:flex; align-items:center; justify-content:center; font-weight:850; font-size:12px; flex-shrink:0;">
                  B
                </div>
                <div style="flex:1;">
                  <div style="font-size:13.5px; font-weight:750; color:#0F172A; margin-bottom:4px; line-height:1.5;">
                    "Proofreading exonuclease activity removes mismatched nucleotides in the 5' to 3' direction." (FALSE — proofreading reverses back one nucleotide, which is 3' → 5' exonuclease activity!).
                  </div>
                  <div style="font-size:12px; font-weight:800; color:#991B1B; background:#FEE2E2; display:inline-block; padding:2px 8px; border-radius:4px;">
                    FALSE (Incorrect Statement)
                  </div>
                </div>
              </div>
                
              <div style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 14px; box-shadow:0 1px 4px rgba(0,0,0,0.02);">
                <div style="width:28px; height:28px; border-radius:50%; background:#0F766E; color:#FFFFFF; display:flex; align-items:center; justify-content:center; font-weight:850; font-size:12px; flex-shrink:0;">
                  C
                </div>
                <div style="flex:1;">
                  <div style="font-size:13.5px; font-weight:750; color:#0F172A; margin-bottom:4px; line-height:1.5;">
                    "Proofreading reduces replication error rates by ~100- to 1000-fold." (TRUE — from 1 in 10⁴ to 1 in 10⁷).
                  </div>
                  <div style="font-size:12px; font-weight:800; color:#166534; background:#DCFCE7; display:inline-block; padding:2px 8px; border-radius:4px;">
                    TRUE (Scientific Fact)
                  </div>
                </div>
              </div>
                
              <div style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 14px; box-shadow:0 1px 4px rgba(0,0,0,0.02);">
                <div style="width:28px; height:28px; border-radius:50%; background:#0F766E; color:#FFFFFF; display:flex; align-items:center; justify-content:center; font-weight:850; font-size:12px; flex-shrink:0;">
                  D
                </div>
                <div style="flex:1;">
                  <div style="font-size:13.5px; font-weight:750; color:#0F172A; margin-bottom:4px; line-height:1.5;">
                    "DNA Pol I possesses 5' → 3' exonuclease activity utilized for RNA primer removal." (TRUE — unique nick translation ability of Pol I).
                  </div>
                  <div style="font-size:12px; font-weight:800; color:#166534; background:#DCFCE7; display:inline-block; padding:2px 8px; border-radius:4px;">
                    TRUE (Scientific Fact)
                  </div>
                </div>
              </div>
                
            </div>
            
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                Option B is the correct choice because it is the INCORRECT statement. Proofreading exonuclease activity operates in the 3' → 5' direction, not 5' → 3'.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Reading Option A, recognizing it as a true biological fact, and immediately selecting it because they forgot the stem asked for the INCORRECT statement!
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>In mismatch repair (MMR) occurring *after* replication forks pass, what enzymes recognize hemimethylated GATC sequences in E. coli? (Answer: MutS, MutL, MutH complex).</div>
            </div>
            

          </div>
        </div>
        

        <!-- WORKED EXAMPLE 2 PANEL -->
        <div id="m7-ch2-ex2-panel" class="m7-ex-panel" style="display:none;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 2: CHEMISTRY BUFFER MCQ
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Henderson-Hasselbalch
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: In human blood plasma, the carbonic acid/bicarbonate buffer system has a pKa of 6.10. At normal arterial pH 7.40, what is the exact molar ratio of [HCO3-] to dissolved [CO2]?
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Henderson-Hasselbalch equation: pH = pKa + log10([Conjugate Base] / [Weak Acid]).<br>
              pH = 7.40, pKa = 6.10.
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Substitute given physiological parameters: 7.40 = 6.10 + log10([HCO3-] / [CO2]).
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Isolate the logarithmic ratio term: log10([HCO3-] / [CO2]) = 7.40 - 6.10 = 1.30.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Invert the logarithm (antilog): Ratio = 10^(1.30) = 10^(1.0) × 10^(0.30) = 10 × 2.0 = 20:1.
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                The ratio is 20:1 ([HCO3-] = 24 mM, dissolved [CO2] = 1.2 mM). This 20:1 reserve provides massive buffering capacity specifically against metabolic acid loads.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Setting the ratio to 1:1 because they memorized that buffers work best when pH = pKa. Human blood intentionally operates at a 20:1 ratio because daily metabolism generates far more fixed acids than bases.
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>If a diabetic ketoacidosis patient consumes bicarbonate, dropping [HCO3-] to 12 mM at PaCO2 40 mmHg, what is the new pH? (Answer: pH = 6.10 + log(10) = 7.10, severe metabolic acidosis).</div>
            </div>
            

          </div>
        </div>
        

        <!-- WORKED EXAMPLE 3 PANEL -->
        <div id="m7-ch2-ex3-panel" class="m7-ex-panel" style="display:none;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 3: PHYSICS CONTINUITY & BERNOULLI
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Aortic Stenosis Jet
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: Blood flows through the left ventricular outflow tract (area A1 = 3.0 cm²) at velocity v1 = 1.0 m/s. It traverses a calcified stenotic aortic valve orifice (area A2 = 0.75 cm²). Calculate the jet velocity across the valve and explain the lateral pressure change using Bernoulli's equation.
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Continuity Equation: A1 × v1 = A2 × v2.<br>
              Bernoulli's Principle: P + 0.5 ρ v² = Constant.
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1 (Continuity)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                v2 = (A1 / A2) × v1 = (3.0 cm² / 0.75 cm²) × 1.0 m/s = 4 × 1.0 = 4.0 m/s.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2 (Kinetic Energy & Pressure)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Blood velocity quadruples from 1.0 to 4.0 m/s. Kinetic energy density increases by (4.0)² / (1.0)² = 16-fold.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3 (Bernoulli Effect)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                By conservation of mechanical energy, lateral hydrostatic pressure (P) within the narrow jet must DROP sharply as potential energy is converted into kinetic energy.
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                The jet velocity is 4.0 m/s. By Bernoulli's principle, lateral pressure within the narrowest orifice drops significantly to balance the dramatic increase in kinetic energy density.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Intuitively thinking that narrow constriction increases fluid pressure *inside* the jet. It increases upstream driving pressure, but *inside* the constricted fluid jet, lateral hydrostatic pressure decreases (Bernoulli effect).
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>In echocardiography, physicians use the simplified Bernoulli equation ΔP = 4 v² to measure pressure drop across heart valves. For v = 4.0 m/s, what is ΔP? (Answer: ΔP = 4 × 4² = 64 mmHg).</div>
            </div>
            

          </div>
        </div>
        

        <!-- WORKED EXAMPLE 4 PANEL -->
        <div id="m7-ch2-ex4-panel" class="m7-ex-panel" style="display:none;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 4: WIGGERS CARDIAC CYCLE MCQ
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Acoustic & Mechanical Correlation
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: On a synchronous electrocardiogram and phonocardiogram recording, the first heart sound (S1) is heard at the onset of which mechanical phase of the left ventricle?
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Heart sound S1 is produced by turbulence following atrioventricular (mitral and tricuspid) valve closure. Occurs just after the QRS complex (ventricular depolarization).
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Ventricular depolarization (QRS complex) triggers excitation-contraction coupling in ventricular myocytes.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Left ventricular pressure rapidly exceeds left atrial pressure (~10 mmHg), snapping the mitral valve shut to prevent retrograde regurgitation.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Closure of the mitral valve produces acoustic vibrations (S1) and initiates <strong>isovolumetric ventricular contraction</strong>—the period where pressure rises with all four valves sealed.
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                Isovolumetric ventricular contraction. S1 marks the exact transition from ventricular filling (end-diastole) to active pressure generation before aortic valve opening.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Choosing "rapid ejection phase." Rapid ejection cannot begin until ventricular pressure surpasses aortic diastolic pressure (~80 mmHg) to push open the aortic valve.
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>Which phase is initiated by the closure of the aortic and pulmonary valves (S2)? (Answer: Isovolumetric ventricular relaxation).</div>
            </div>
            

          </div>
        </div>
        
      </div>

      <!-- SECTION 7: GUIDED PRACTICE WITH PROGRESSIVE HINTS -->
      <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:24px; margin-bottom:28px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <span style="font-size:12px; color:#166534; background:#DCFCE7; border:1px solid #BBF7D0; padding:4px 12px; border-radius:999px; font-weight:800;">
            GUIDED PRACTICE MCQ
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:700;">Progressive Hint System</span>
        </div>

        <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
          Practice Case: Competitive Enzyme Kinetics MCQ
        </h4>
        <p style="font-size:14px; color:#334155; line-height:1.7; margin:0 0 14px;">
          In an in vitro enzymatic assay, an investigator adds an unknown chemical agent. At high substrate concentrations, the reaction reaches the original uninhibited maximal velocity (Vmax). However, the apparent Michaelis constant (Km) increases by 3-fold. Which category of inhibitor was added, and what is its mechanism?
        </p>

        <!-- Progressive Hints -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
          <button type="button" id="btn-m7-ch2-hint1" class="m7-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 1: Effect on Vmax</button>
          <button type="button" id="btn-m7-ch2-hint2" class="m7-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 2: Substrate Competition</button>
          <button type="button" id="btn-m7-ch2-hint-sol" class="m7-hint-btn" style="background:#12355B; color:#FFFFFF; border:none; border-radius:8px; padding:8px 16px; font-size:12.5px; font-weight:700; cursor:pointer;">Reveal Complete Solution</button>
        </div>

        <div id="m7-ch2-hint-panel" style="display:none; background:#F0FDFA; border:1.5px solid #0F766E; border-radius:10px; padding:16px; animation:fadeIn 0.2s ease;"></div>
      </div>

      <!-- SECTION 8: 2 INTERACTIVE CHALLENGES -->
      <div style="margin-bottom:30px;">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          6. MCQ Elimination Challenges
        </h3>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:18px;">
          <!-- CHALLENGE 1 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 1</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Spot the Restrictive Operator</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              "All of the following amino acids possess positively charged basic side chains at physiological pH (7.4) EXCEPT:"
            </p>
            <div style="display:flex; gap:8px;">
              <button type="button" class="m7-ch2-c1-btn" data-type="positive" style="flex:1; background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; border-radius:6px; padding:8px; font-size:12.5px; font-weight:700; cursor:pointer;">Select Basic (Pos)</button>
              <button type="button" class="m7-ch2-c1-btn" data-type="except" style="flex:1; background:#0F766E; color:#ffffff; border:none; border-radius:6px; padding:8px; font-size:12.5px; font-weight:700; cursor:pointer;">Select Acidic/Neutral (EXCEPT)</button>
            </div>
            <div id="m7-ch2-c1-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
          </div>

          <!-- CHALLENGE 2 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 2</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Diagnose Distractor Type</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              In a question about pulmonary respiration, Option A states: "Atmospheric oxygen content drops to 5% at sea level." What distractor flaw is this?
            </p>
            <div style="display:flex; flex-direction:column; gap:6px;">
              <button type="button" class="m7-ch2-c2-btn" data-ans="fact" style="background:#F0FDFA; border:1px solid #0F766E; color:#0F766E; border-radius:6px; padding:8px 10px; font-size:12.5px; font-weight:700; text-align:left; cursor:pointer;">
                Scientifically Impossible Fact (Sea level O2 is ~21%)
              </button>
              <button type="button" class="m7-ch2-c2-btn" data-ans="sequence" style="background:#F8FAFC; border:1px solid #CBD5E1; color:#334155; border-radius:6px; padding:8px 10px; font-size:12.5px; font-weight:700; text-align:left; cursor:pointer;">
                Inverted Chronological Sequence
              </button>
            </div>
            <div id="m7-ch2-c2-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
          </div>
        </div>
      </div>

      <!-- SECTION 9: 4-QUESTION KNOWLEDGE CHECK -->
      <div style="background:#ffffff; border:1.5px solid #0F766E; border-radius:16px; padding:26px; margin-bottom:30px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <div>
            <span style="font-size:12px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:4px 12px; border-radius:999px; font-weight:850;">
              CHAPTER ASSESSMENT
            </span>
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">Knowledge Check: Mastering Multiple-Choice Questions</h3>
          </div>
          <span style="font-size:12px; color:#64748B; font-weight:700;">4 Questions • Pass Mark: 75%</span>
        </div>

        <form id="form-neet-m7-ch2-quiz" class="neet-quiz-form" onsubmit="return false;">
          
          <!-- Q1 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              1. What is the primary operational danger of ignoring restrictive operators such as "EXCEPT" or "NOT" in a question stem?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch2_q1" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. It causes the exam software to crash during automatic evaluation.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch2_q1" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. The student mistakenly selects the first factually true statement, falling into an inverted-task trap and losing marks.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch2_q1" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. It changes the physical units of the calculation from meters to seconds.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch2_q1" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. It proves that all four options are mathematically identical.</span>
              </label>
            </div>
            <div id="m7-ch2-q1-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q2 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              2. How does classifying a question into its cognitive archetype (e.g. Cause-and-Effect vs Comparative Matrix) optimize problem-solving speed?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch2_q2" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. It tells you which letter option the examiner prefers.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch2_q2" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. It allows you to solve the question without reading any options.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch2_q2" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. It activates the appropriate mental schema and elimination protocol, avoiding irrelevant mental detours.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch2_q2" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. It automatically marks the question for post-exam re-evaluation.</span>
              </label>
            </div>
            <div id="m7-ch2-q2-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q3 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              3. Which of the following represents a scientifically valid distractor elimination technique?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch2_q3" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Eliminating an option because it contains an odd number of words.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch2_q3" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Rejecting any option that starts with a vowel.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch2_q3" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Assuming option B is always correct on questions involving genetics.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch2_q3" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Falsifying an option based on physical contradictions, wrong dimensional units, inverted causality, or overgeneralization.</span>
              </label>
            </div>
            <div id="m7-ch2-q3-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q4 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              4. In the cardiac cycle, which mechanical phase immediately succeeds the closure of the atrioventricular valves?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch2_q4" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Isovolumetric ventricular contraction</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch2_q4" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Rapid ventricular ejection</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch2_q4" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Active atrial systole</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch2_q4" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Isovolumetric ventricular relaxation</span>
              </label>
            </div>
            <div id="m7-ch2-q4-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
            <button type="button" id="btn-submit-m7-ch2-quiz" class="btn-submit-m7-quiz" data-ch="2" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 28px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
              Submit Chapter 2 Assessment
            </button>
            <div id="m7-ch2-quiz-score-badge" style="display:none; font-size:14px; font-weight:800; padding:6px 16px; border-radius:999px;"></div>
          </div>
        </form>
      </div>

      <!-- SECTION 10: SUMMARY & COMPLETION -->
      <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:16px; padding:26px; margin-bottom:30px;">
        <h4 style="font-size:18px; color:#0F766E; margin:0 0 10px;">Chapter 2 Summary: What You Have Mastered</h4>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; margin-bottom:18px;">
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Deconstructed stems into task, restrictions, givens, and mental predictions.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Identified the 9 question taxonomy archetypes to select optimal solving strategies.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Replaced arbitrary guessing tricks with systematic scientific distractor elimination.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Solved clinical MCQs in DNA replication, physiological buffers, and cardiovascular hemodynamics.
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <span style="font-size:13px; color:#115E59; font-weight:700;">Record verified progress in your student profile:</span>
          <button type="button" id="btn-complete-neet-m7-ch2" class="btn-complete-neet-m7-ch" data-ch="2" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
            Complete Chapter 2 & Return to Overview
          </button>
        </div>
      </div>

    </div>
  `;
};


// ================= SECTION 4: CHAPTER 3 TEXTBOOK & EXAMPLES ================


window.renderNEETM7Chapter3 = function() {
  return `
    <div class="neet-chapter-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 20px;">
      
      <!-- HERO HEADER -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #0D9488 50%, #1E40AF 100%); border-radius:20px; padding:36px 32px; color:#ffffff; margin-bottom:30px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:5px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.5px; margin-bottom:12px;">
          <span>MODULE 7 • CHAPTER 3</span>
        </div>
        <h1 style="font-size:30px; font-weight:900; margin:0 0 10px; line-height:1.25; color:#FFFFFF !important;">
          READING SCIENCE
        </h1>
        <p style="font-size:16px; font-weight:700; color:#CCFBF1; margin:0 0 8px;">Graphs, Tables, Diagrams & Data</p>
        <p style="font-size:15px; line-height:1.7; max-width:840px; margin:0; opacity:0.95; color:#E8F7F3;">
          A scientific graph is never decorative illustration—it is a compact, mathematically dense encoding of empirical reality. Master axis calibration, variable relationships, Lineweaver-Burk double reciprocals, and clinical data interpretation.
        </p>
      </div>

      <!-- SECTION 1: ANATOMY OF SCIENTIFIC REPRESENTATIONS -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 12px; display:flex; align-items:center; gap:10px;">
          <span>1. The Anatomy of Scientific Representations</span>
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
          Scientific literacy in medical science begins with the realization that <strong>data visualizers are mathematical arguments</strong>. When viewing an unknown physiological plot, high-scoring students never jump straight to the curve shapes; they first inspect the physical axes and scale limits.
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px; margin-top:16px;">
          <div style="background:#F8FAFC; border-left:4px solid #0F766E; border-radius:0 8px 8px 0; padding:12px 14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase; display:block; margin-bottom:4px;">1. Independent Variable (X-Axis)</strong>
            <span style="font-size:13px; color:#334155; line-height:1.5;">The parameter deliberately varied or tracked by the investigator (e.g. time, substrate concentration [S], PO2).</span>
          </div>
          <div style="background:#F8FAFC; border-left:4px solid #0284C7; border-radius:0 8px 8px 0; padding:12px 14px;">
            <strong style="color:#0284C7; font-size:12px; text-transform:uppercase; display:block; margin-bottom:4px;">2. Dependent Variable (Y-Axis)</strong>
            <span style="font-size:13px; color:#334155; line-height:1.5;">The measured biological or physical outcome that responds (e.g. enzyme velocity V, % hemoglobin saturation, heart rate).</span>
          </div>
          <div style="background:#F8FAFC; border-left:4px solid #D97706; border-radius:0 8px 8px 0; padding:12px 14px;">
            <strong style="color:#D97706; font-size:12px; text-transform:uppercase; display:block; margin-bottom:4px;">3. Units & Dimensional Scale</strong>
            <span style="font-size:13px; color:#334155; line-height:1.5;">Always check physical units: is time in milliseconds (action potentials) or hours (renal clearance)? Are scales linear or logarithmic?</span>
          </div>
          <div style="background:#F8FAFC; border-left:4px solid #DC2626; border-radius:0 8px 8px 0; padding:12px 14px;">
            <strong style="color:#DC2626; font-size:12px; text-transform:uppercase; display:block; margin-bottom:4px;">4. Zero-Origin Integrity</strong>
            <span style="font-size:13px; color:#334155; line-height:1.5;">Does the axis begin at zero (0,0)? Truncated axes exaggerate slope steepness, creating visual illusions of drastic changes.</span>
          </div>
        </div>
      </div>

      <!-- SECTION 2: INTERACTIVE VISUALIZER — LIVE GRAPH LAB -->
      <div class="visualization-shell" style="background:#ffffff; border:1.5px solid #0F766E; border-radius:16px; padding:24px; margin-bottom:30px; box-shadow:0 8px 24px rgba(15,118,110,0.1);">
        <div class="visualization-header" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
          <div>
            <span style="font-size:11.5px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:3px 10px; border-radius:999px; font-weight:800;">
              LIVE GRAPH LABORATORY
            </span>
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">Hemoglobin-Oxygen Dissociation & Allosteric Bohr Shift</h3>
          </div>
          <span style="font-size:12.5px; color:#64748B; font-weight:700;">Hover cursor to inspect coordinates; click buttons to toggle shifts</span>
        </div>

        <div style="display:grid; grid-template-columns: 1fr; gap:16px; margin-bottom:16px;">
          <canvas id="m7_ch3_canvas" width="800" height="270" style="width:100%; height:270px; display:block; border-radius:12px; background:#0F172A;"></canvas>
          <div id="m7_ch3_info_panel"></div>
        </div>
      </div>

      <!-- SECTION 3: DATA DETECTIVE TABLE ACTIVITY -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 12px;">
          2. The Data Detective: Observation vs. Interpretation vs. Causation
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
          Study this empirical clinical data table collected during a treadmill exercise test:
        </p>

        <div style="overflow-x:auto; margin-bottom:18px;">
          <table style="width:100%; border-collapse:collapse; text-align:center; font-size:13.5px;">
            <thead>
              <tr style="background:#0F766E; color:#FFFFFF;">
                <th style="padding:10px 14px; border:1px solid #0D9488;">Time (min)</th>
                <th style="padding:10px 14px; border:1px solid #0D9488;">Workload (Watts)</th>
                <th style="padding:10px 14px; border:1px solid #0D9488;">Heart Rate (bpm)</th>
                <th style="padding:10px 14px; border:1px solid #0D9488;">Blood Lactate (mmol/L)</th>
                <th style="padding:10px 14px; border:1px solid #0D9488;">Systolic BP (mmHg)</th>
              </tr>
            </thead>
            <tbody>
              <tr style="background:#FFFFFF;">
                <td style="padding:8px 12px; border:1px solid #E2E8F0; font-weight:700;">0 (Rest)</td>
                <td style="padding:8px 12px; border:1px solid #E2E8F0;">0 W</td>
                <td style="padding:8px 12px; border:1px solid #E2E8F0;">72</td>
                <td style="padding:8px 12px; border:1px solid #E2E8F0;">1.2</td>
                <td style="padding:8px 12px; border:1px solid #E2E8F0;">120</td>
              </tr>
              <tr style="background:#F8FAFC;">
                <td style="padding:8px 12px; border:1px solid #E2E8F0; font-weight:700;">2</td>
                <td style="padding:8px 12px; border:1px solid #E2E8F0;">50 W</td>
                <td style="padding:8px 12px; border:1px solid #E2E8F0;">88</td>
                <td style="padding:8px 12px; border:1px solid #E2E8F0;">1.4</td>
                <td style="padding:8px 12px; border:1px solid #E2E8F0;">132</td>
              </tr>
              <tr style="background:#FFFFFF;">
                <td style="padding:8px 12px; border:1px solid #E2E8F0; font-weight:700;">4</td>
                <td style="padding:8px 12px; border:1px solid #E2E8F0;">100 W</td>
                <td style="padding:8px 12px; border:1px solid #E2E8F0;">114</td>
                <td style="padding:8px 12px; border:1px solid #E2E8F0;">1.8</td>
                <td style="padding:8px 12px; border:1px solid #E2E8F0;">146</td>
              </tr>
              <tr style="background:#F8FAFC;">
                <td style="padding:8px 12px; border:1px solid #E2E8F0; font-weight:700;">6</td>
                <td style="padding:8px 12px; border:1px solid #E2E8F0;">150 W</td>
                <td style="padding:8px 12px; border:1px solid #E2E8F0;">148</td>
                <td style="padding:8px 12px; border:1px solid #E2E8F0;">3.8</td>
                <td style="padding:8px 12px; border:1px solid #E2E8F0;">164</td>
              </tr>
              <tr style="background:#FEF3C7;">
                <td style="padding:8px 12px; border:1px solid #FDE68A; font-weight:700; color:#92400E;">8 (Peak)</td>
                <td style="padding:8px 12px; border:1px solid #FDE68A; font-weight:700; color:#92400E;">200 W</td>
                <td style="padding:8px 12px; border:1px solid #FDE68A; font-weight:700; color:#92400E;">176</td>
                <td style="padding:8px 12px; border:1px solid #FDE68A; font-weight:700; color:#92400E;">7.4</td>
                <td style="padding:8px 12px; border:1px solid #FDE68A; font-weight:700; color:#92400E;">186</td>
              </tr>
              <tr style="background:#F0FDFA;">
                <td style="padding:8px 12px; border:1px solid #99F6E4; font-weight:700; color:#0F766E;">10 (Recovery)</td>
                <td style="padding:8px 12px; border:1px solid #99F6E4; color:#0F766E;">0 W</td>
                <td style="padding:8px 12px; border:1px solid #99F6E4; font-weight:700; color:#0F766E;">118</td>
                <td style="padding:8px 12px; border:1px solid #99F6E4; color:#0F766E;">6.9</td>
                <td style="padding:8px 12px; border:1px solid #99F6E4; color:#0F766E;">140</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:16px;">
          <strong style="color:#0F766E; font-size:13px; text-transform:uppercase; display:block; margin-bottom:8px;">Three Levels of Data Reasoning:</strong>
          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap:12px;">
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
              <strong style="color:#0284C7; font-size:12px; display:block;">Level 1: Pure Empirical Observation</strong>
              <span style="font-size:12.5px; color:#334155;">"Between minute 4 and minute 8, blood lactate rose sharply from 1.8 to 7.4 mmol/L." (Objective statement of fact directly from table).</span>
            </div>
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
              <strong style="color:#0F766E; font-size:12px; display:block;">Level 2: Physiological Interpretation</strong>
              <span style="font-size:12.5px; color:#334155;">"The inflection point around Minute 6 represents the Lactate Threshold (anaerobic threshold), where glycolysis exceeds mitochondrial oxidative capacity."</span>
            </div>
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
              <strong style="color:#D97706; font-size:12px; display:block;">Level 3: Causation Discipline</strong>
              <span style="font-size:12.5px; color:#334155;">Does elevated heart rate *cause* elevated lactate? NO! Both are downstream consequences of increased muscular ATP turnover and sympathetic outflow.</span>
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 4: 4 DETAILED WORKED CLINICAL EXAMPLES -->
      <div style="margin-bottom:30px;">
        <h3 style="color:#0F766E; font-size:22px; margin:0 0 16px; display:flex; align-items:center; gap:10px;">
          <span>3. Structured Worked Data Interpretation Examples</span>
        </h3>

        <!-- WORKED EXAMPLE 1 -->
        
        <!-- INTERACTIVE WORKED EXAMPLE SELECTOR TABS -->
        <div class="m7-ex-tabs-bar" style="display:flex; gap:8px; margin-bottom:20px; flex-wrap:wrap;">
          
          <button type="button" class="m7-ex-tab active" data-ch="3" data-ex="1" style="background:#0F766E; color:#FFFFFF; border:1.5px solid #0F766E; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 1: Hemoglobin Allostery & P50</span>
          </button>
        
          <button type="button" class="m7-ex-tab" data-ch="3" data-ex="2" style="background:#FFFFFF; color:#475569; border:1.5px solid #CBD5E1; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 2: Enzyme Inhibition Coordina...</span>
          </button>
        
          <button type="button" class="m7-ex-tab" data-ch="3" data-ex="3" style="background:#FFFFFF; color:#475569; border:1.5px solid #CBD5E1; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 3: Ventricular Action Potential</span>
          </button>
        
          <button type="button" class="m7-ex-tab" data-ch="3" data-ex="4" style="background:#FFFFFF; color:#475569; border:1.5px solid #CBD5E1; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 4: Glomerular Dynamics</span>
          </button>
        
        </div>
    

        <!-- WORKED EXAMPLE 1 PANEL -->
        <div id="m7-ch3-ex1-panel" class="m7-ex-panel" style="display:block;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 1: BIOLOGY GRAPH
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Hemoglobin Allostery & P50
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: An arterial blood sample reveals a P50 of 36 mmHg (normal baseline = 26.6 mmHg). Identify which direction the oxygen-hemoglobin dissociation curve has shifted, and deduce three physiological factors that produce this state.
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                P50 is the partial pressure of oxygen at which 50% of hemoglobin binding sites are saturated. A higher P50 means a higher PO2 is required to achieve 50% saturation.
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Compare P50 values: 36 mmHg > 26.6 mmHg. The curve has shifted to the <strong>RIGHT</strong> along the x-axis.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Interpret affinity: Shifting right means hemoglobin has a <em>lower affinity</em> for oxygen at any given PO2, which promotes oxygen unloading into capillary tissues.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Identify allosteric effectors that stabilize the T (Tense / deoxygenated) state of hemoglobin: elevated H+ (acidosis / low pH), elevated PaCO2, elevated 2,3-bisphosphoglycerate (2,3-BPG), and elevated temperature.
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                The curve is shifted to the RIGHT. This reflects the Bohr effect in metabolically active or acidotic tissue, driven by: (1) elevated [H+] (acidosis), (2) hypercapnia (elevated PCO2), (3) hyperthermia (fever/exercise), and (4) elevated 2,3-BPG.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Thinking that a "higher P50" means "higher affinity." P50 is an inverse indicator of affinity: higher P50 = lower affinity!
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>Fetal hemoglobin (HbF) contains γ (gamma) globin chains that cannot bind 2,3-BPG. What direction is the HbF curve shifted relative to maternal HbA? (Answer: Shifted LEFT, P50 ~19 mmHg, allowing fetus to extract O2 across the placenta).</div>
            </div>
            

          </div>
        </div>
        

        <!-- WORKED EXAMPLE 2 PANEL -->
        <div id="m7-ch3-ex2-panel" class="m7-ex-panel" style="display:none;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 2: CHEMISTRY LINEWEAVER-BURK PLOT
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Enzyme Inhibition Coordinates
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: In a Lineweaver-Burk double reciprocal plot (1/V vs 1/[S]), an uninhibited enzyme has a y-intercept of 0.10 (µmol/min)⁻¹ and an x-intercept of -0.20 (mM)⁻¹. When a reversible inhibitor is added, the y-intercept remains 0.10 (µmol/min)⁻¹ while the x-intercept moves to -0.05 (mM)⁻¹. Determine Vmax, Km, and classify the inhibition.
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Lineweaver-Burk Equation: 1/V = (Km / Vmax) × (1/[S]) + (1 / Vmax).<br>
              y-intercept = 1 / Vmax.<br>
              x-intercept = -1 / Km.
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1 (Uninhibited Parameters)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Vmax = 1 / (y-intercept) = 1 / 0.10 = 10 µmol/min. Km = -1 / (x-intercept) = -1 / (-0.20) = 5.0 mM.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2 (Inhibited Parameters)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                y-intercept is unchanged (0.10) → Vmax remains 10 µmol/min! New x-intercept is -0.05 → Apparent Km = -1 / (-0.05) = 20.0 mM.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3 (Classification)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Unchanged Vmax with increased apparent Km is the diagnostic signature of <strong>competitive inhibition</strong>, where the inhibitor competes with substrate for the active catalytic site.
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                Vmax = 10 µmol/min, original Km = 5.0 mM, apparent inhibited Km = 20.0 mM. The mechanism is competitive inhibition.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Forgetting the negative sign on the x-axis. Because x-intercept is -1/Km, an intercept closer to zero (-0.05 vs -0.20) represents a *larger* Km (20 mM vs 5 mM).
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>In non-competitive inhibition, what changes on the plot? (Answer: x-intercept is unchanged because Km is unaffected; y-intercept shifts upward because Vmax decreases).</div>
            </div>
            

          </div>
        </div>
        

        <!-- WORKED EXAMPLE 3 PANEL -->
        <div id="m7-ch3-ex3-panel" class="m7-ex-panel" style="display:none;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 3: PHYSICS OSCILLOSCOPE TRACE
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Ventricular Action Potential
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: On an intracellular recording of a ventricular cardiac myocyte, Phase 2 displays a prolonged electrical plateau (~250 ms) near 0 mV. Explain the two opposing ionic currents responsible for this plateau.
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Resting potential is -90 mV. Phase 0 is rapid Na+ influx (+20 mV). Phase 2 is the plateau phase unique to cardiac muscle.
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1 (Inward Current)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Depolarization opens voltage-gated L-type calcium channels (Cav1.2), driving a steady inward flux of Ca2+ ions into the sarcoplasm.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2 (Outward Current)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Simultaneously, delayed rectifier potassium channels (IKr and IKs) conduct an outward flux of K+ ions out of the myocyte.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3 (Current Balance)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Inward positive charge (Ca2+) precisely balances outward positive charge (K+), creating a flat net current (dE/dt ≈ 0) that sustains myocyte depolarization.
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                Phase 2 plateau is maintained by electrical equilibrium between inward L-type Ca2+ current (ICa,L) and outward delayed rectifier K+ current (IK). This ensures a long effective refractory period, preventing fatal tetanic contractions of cardiac ventricles.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Confusing cardiac muscle with skeletal muscle action potentials. Skeletal muscle action potentials last only 2–5 ms without a Ca2+ plateau, allowing mechanical tetanus.
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>What happens to the action potential duration if a calcium channel blocker (e.g. verapamil) is administered? (Answer: Phase 2 plateau is abbreviated, shortening action potential duration and reducing contractility).</div>
            </div>
            

          </div>
        </div>
        

        <!-- WORKED EXAMPLE 4 PANEL -->
        <div id="m7-ch3-ex4-panel" class="m7-ex-panel" style="display:none;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 4: RENAL CLEARANCE DATASET
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Glomerular Dynamics
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: A renal physiologist measures plasma concentration (P), urine concentration (U), and urine flow rate (V = 1.0 mL/min) for three substances: Inulin (P = 1 mg/mL, U = 125 mg/mL), Glucose (P = 1 mg/mL, U = 0 mg/mL), and Para-aminohippuric acid (PAH: P = 0.02 mg/mL, U = 12.5 mg/mL). Calculate their clearances and explain tubular handling.
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Clearance formula: C = (U × V) / P.<br>
              V = 1.0 mL/min.
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1 (Inulin)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                C_inulin = (125 mg/mL × 1.0 mL/min) / 1 mg/mL = 125 mL/min. Inulin is freely filtered, neither reabsorbed nor secreted; its clearance equals the true Glomerular Filtration Rate (GFR = 125 mL/min).
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2 (Glucose)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                C_glucose = (0 mg/mL × 1.0 mL/min) / 1 mg/mL = 0 mL/min. Glucose is freely filtered but completely reabsorbed in proximal tubules via SGLT-2/SGLT-1.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3 (PAH)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                C_PAH = (12.5 mg/mL × 1.0 mL/min) / 0.02 mg/mL = 625 mL/min. Clearance exceeds GFR by 5-fold, demonstrating avid active tubular secretion. C_PAH estimates Effective Renal Plasma Flow (ERPF).
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                C_inulin = 125 mL/min (filtration benchmark / GFR), C_glucose = 0 mL/min (complete reabsorption), C_PAH = 625 mL/min (filtration + extensive tubular secretion).
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Confusing renal plasma clearance (volume of plasma cleared of substance per minute) with the total excretion rate (mass excreted per minute = U × V).
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>If a substance has clearance C = 70 mL/min, what can you conclude about its tubular handling? (Answer: Because C < GFR (125 mL/min), net tubular reabsorption has occurred).</div>
            </div>
            

          </div>
        </div>
        
      </div>

      <!-- SECTION 5: GUIDED PRACTICE WITH PROGRESSIVE HINTS -->
      <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:24px; margin-bottom:28px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <span style="font-size:12px; color:#166534; background:#DCFCE7; border:1px solid #BBF7D0; padding:4px 12px; border-radius:999px; font-weight:800;">
            GUIDED PRACTICE GRAPH
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:700;">Progressive Hint System</span>
        </div>

        <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
          Practice Case: Pulmonary Compliance Pressure-Volume Curve
        </h4>
        <p style="font-size:14px; color:#334155; line-height:1.7; margin:0 0 14px;">
          A respiratory physiologist records a static lung pressure-volume compliance curve (ΔV / ΔP). In a patient with idiopathic pulmonary fibrosis, the slope of the curve is markedly flattened across all transpulmonary pressures. In another patient with severe emphysema, the curve is shifted upward and exhibits a steeper slope at lower pressures. What physical property of lung tissue accounts for these two opposite curve morphologies?
        </p>

        <!-- Progressive Hints -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
          <button type="button" id="btn-m7-ch3-hint1" class="m7-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 1: Definition of Compliance</button>
          <button type="button" id="btn-m7-ch3-hint2" class="m7-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 2: Elastic Recoil vs Stiffness</button>
          <button type="button" id="btn-m7-ch3-hint-sol" class="m7-hint-btn" style="background:#12355B; color:#FFFFFF; border:none; border-radius:8px; padding:8px 16px; font-size:12.5px; font-weight:700; cursor:pointer;">Reveal Complete Solution</button>
        </div>

        <div id="m7-ch3-hint-panel" style="display:none; background:#F0FDFA; border:1.5px solid #0F766E; border-radius:10px; padding:16px; animation:fadeIn 0.2s ease;"></div>
      </div>

      <!-- SECTION 6: 2 INTERACTIVE CHALLENGES -->
      <div style="margin-bottom:30px;">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          4. Data Interpretation Challenges
        </h3>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:18px;">
          <!-- CHALLENGE 1 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 1</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Identify the Independent Variable</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              An experiment evaluates bacterial colony growth rate at temperatures ranging from 10°C to 50°C. Which is the independent variable?
            </p>
            <div style="display:flex; gap:8px;">
              <button type="button" class="m7-ch3-c1-btn" data-type="temp" style="flex:1; background:#0F766E; color:#ffffff; border:none; border-radius:6px; padding:8px; font-size:12.5px; font-weight:700; cursor:pointer;">Incubation Temperature</button>
              <button type="button" class="m7-ch3-c1-btn" data-type="growth" style="flex:1; background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; border-radius:6px; padding:8px; font-size:12.5px; font-weight:700; cursor:pointer;">Colony Count / Growth Rate</button>
            </div>
            <div id="m7-ch3-c1-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
          </div>

          <!-- CHALLENGE 2 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 2</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Axis Origin Distortion</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              A bar graph shows hospital recovery rates: Drug A = 94%, Drug B = 96%. The y-axis starts at 90% instead of 0%. How does this visually distort the viewer's perception?
            </p>
            <div style="display:flex; flex-direction:column; gap:6px;">
              <button type="button" class="m7-ch3-c2-btn" data-ans="exaggerate" style="background:#F0FDFA; border:1px solid #0F766E; color:#0F766E; border-radius:6px; padding:8px 10px; font-size:12.5px; font-weight:700; text-align:left; cursor:pointer;">
                It visually exaggerates the difference, making Drug B appear 3x taller than Drug A
              </button>
              <button type="button" class="m7-ch3-c2-btn" data-ans="accurate" style="background:#F8FAFC; border:1px solid #CBD5E1; color:#334155; border-radius:6px; padding:8px 10px; font-size:12.5px; font-weight:700; text-align:left; cursor:pointer;">
                It accurately conveys the 2% absolute statistical difference
              </button>
            </div>
            <div id="m7-ch3-c2-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
          </div>
        </div>
      </div>

      <!-- SECTION 7: 4-QUESTION KNOWLEDGE CHECK -->
      <div style="background:#ffffff; border:1.5px solid #0F766E; border-radius:16px; padding:26px; margin-bottom:30px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <div>
            <span style="font-size:12px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:4px 12px; border-radius:999px; font-weight:850;">
              CHAPTER ASSESSMENT
            </span>
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">Knowledge Check: Reading Science & Data</h3>
          </div>
          <span style="font-size:12px; color:#64748B; font-weight:700;">4 Questions • Pass Mark: 75%</span>
        </div>

        <form id="form-neet-m7-ch3-quiz" class="neet-quiz-form" onsubmit="return false;">
          
          <!-- Q1 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              1. In standard scientific Cartesian coordinate systems, how are independent and dependent variables conventionally arranged?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch3_q1" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Independent variable on the horizontal x-axis; dependent measured outcome on the vertical y-axis.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch3_q1" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Independent variable on the vertical y-axis; measured response on the horizontal x-axis.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch3_q1" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Both variables must be plotted on the z-axis in polar coordinates.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch3_q1" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Placement is completely arbitrary and has zero scientific convention.</span>
              </label>
            </div>
            <div id="m7-ch3-q1-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q2 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              2. What cognitive error occurs when an examiner presents a graph with a truncated non-zero vertical origin (e.g. y-axis starting at 85 instead of 0)?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch3_q2" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. The mathematical area under the curve is automatically converted into seconds.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch3_q2" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. The curve becomes invisible on liquid crystal displays.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch3_q2" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Minor baseline percentage shifts are visually exaggerated into dramatic slope cliffs, misleading the reader.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch3_q2" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. The independent and dependent variables exchange places.</span>
              </label>
            </div>
            <div id="m7-ch3-q2-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q3 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              3. A table shows that patients who sleep fewer than 5 hours per night have higher resting salivary cortisol levels. What can you scientifically conclude from this table alone?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch3_q3" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Sleep deprivation causes adrenal hyperplasia in 100% of human beings.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch3_q3" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. There is a statistical correlation between short sleep and elevated cortisol; proving direct causation requires controlled mechanistic experiments.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch3_q3" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. High cortisol causes individuals to deliberately set early alarms.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch3_q3" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Saliva contains zero endocrine hormones.</span>
              </label>
            </div>
            <div id="m7-ch3-q3-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q4 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              4. In the oxygen-hemoglobin dissociation curve, what molecular event causes the sigmoidal curve to shift to the RIGHT (Bohr shift)?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch3_q4" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Hypothermia and severe respiratory alkalosis (pH 7.65).</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch3_q4" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Carbon monoxide poisoning locking hemoglobin in the relaxed R-state.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch3_q4" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Fetal hemoglobin expression replacing adult alpha chains.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch3_q4" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Increased H+ (acidosis), PaCO2, temperature, and 2,3-BPG stabilizing the deoxygenated T-state to promote peripheral oxygen unloading.</span>
              </label>
            </div>
            <div id="m7-ch3-q4-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
            <button type="button" id="btn-submit-m7-ch3-quiz" class="btn-submit-m7-quiz" data-ch="3" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 28px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
              Submit Chapter 3 Assessment
            </button>
            <div id="m7-ch3-quiz-score-badge" style="display:none; font-size:14px; font-weight:800; padding:6px 16px; border-radius:999px;"></div>
          </div>
        </form>
      </div>

      <!-- SECTION 8: SUMMARY & COMPLETION -->
      <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:16px; padding:26px; margin-bottom:30px;">
        <h4 style="font-size:18px; color:#0F766E; margin:0 0 10px;">Chapter 3 Summary: What You Have Mastered</h4>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; margin-bottom:18px;">
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Decoded axes, units, scales, independent vs dependent variables.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Mastered sigmoidal cooperativity and P50 allosteric Bohr shifts.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Differentiated empirical observations from clinical interpretations and causation.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Solved Lineweaver-Burk plots, cardiac action potentials, and renal clearance datasets.
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <span style="font-size:13px; color:#115E59; font-weight:700;">Record verified progress in your student profile:</span>
          <button type="button" id="btn-complete-neet-m7-ch3" class="btn-complete-neet-m7-ch" data-ch="3" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
            Complete Chapter 3 & Return to Overview
          </button>
        </div>
      </div>

    </div>
  `;
};


// ================= SECTION 5: CHAPTER 4 TEXTBOOK & EXAMPLES ================


window.renderNEETM7Chapter4 = function() {
  return `
    <div class="neet-chapter-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 20px;">
      
      <!-- HERO HEADER -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #0D9488 50%, #1E40AF 100%); border-radius:20px; padding:36px 32px; color:#ffffff; margin-bottom:30px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:5px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.5px; margin-bottom:12px;">
          <span>MODULE 7 • CHAPTER 4</span>
        </div>
        <h1 style="font-size:30px; font-weight:900; margin:0 0 10px; line-height:1.25; color:#FFFFFF !important;">
          THE PROBLEM-SOLVING LABORATORY
        </h1>
        <p style="font-size:16px; font-weight:700; color:#CCFBF1; margin:0 0 8px;">From Difficult Question to Solution</p>
        <p style="font-size:15px; line-height:1.7; max-width:840px; margin:0; opacity:0.95; color:#E8F7F3;">
          A complex problem is never a single monolithic barrier—it is simply a network of manageable foundational principles. Master the 7-step Problem Decomposition Framework, dissect intricate stems, debug multi-tier solutions, and conquer multi-science clinical integrations.
        </p>
      </div>

      <!-- SECTION 1: THE 7-STEP PROBLEM DECOMPOSITION FRAMEWORK -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 12px; display:flex; align-items:center; gap:10px;">
          <span>1. The 7-Step Problem Decomposition Framework</span>
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
          When confronted with a 150-word multi-part clinical problem, novice candidates freeze due to cognitive overload. High-performing medical aspirants deploy an automated 7-step decomposition sequence that systematically transforms intimidating questions into straightforward linear calculations:
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-top:16px;">
          <div style="background:#F8FAFC; border-left:4px solid #64748B; border-radius:0 8px 8px 0; padding:12px 14px;">
            <strong style="color:#475569; font-size:12.5px; text-transform:uppercase;">1. READ:</strong>
            <span style="font-size:13px; color:#334155; display:block; margin-top:2px;">Scan the full stem without computing. Identify what physiological story is unfolding.</span>
          </div>
          <div style="background:#F8FAFC; border-left:4px solid #0284C7; border-radius:0 8px 8px 0; padding:12px 14px;">
            <strong style="color:#0284C7; font-size:12.5px; text-transform:uppercase;">2. IDENTIFY:</strong>
            <span style="font-size:13px; color:#334155; display:block; margin-top:2px;">Isolate known variables, target question, underlying physical laws, and clinical noise.</span>
          </div>
          <div style="background:#F8FAFC; border-left:4px solid #0F766E; border-radius:0 8px 8px 0; padding:12px 14px;">
            <strong style="color:#0F766E; font-size:12.5px; text-transform:uppercase;">3. REPRESENT:</strong>
            <span style="font-size:13px; color:#334155; display:block; margin-top:2px;">Sketch a quick free-body diagram, pathway flow, or coordinate equation on scratch paper.</span>
          </div>
          <div style="background:#F8FAFC; border-left:4px solid #D97706; border-radius:0 8px 8px 0; padding:12px 14px;">
            <strong style="color:#D97706; font-size:12.5px; text-transform:uppercase;">4. PLAN:</strong>
            <span style="font-size:13px; color:#334155; display:block; margin-top:2px;">Establish the bridging equation or logical chain connecting known inputs to the target.</span>
          </div>
          <div style="background:#F8FAFC; border-left:4px solid #16A34A; border-radius:0 8px 8px 0; padding:12px 14px;">
            <strong style="color:#16A34A; font-size:12.5px; text-transform:uppercase;">5. SOLVE:</strong>
            <span style="font-size:13px; color:#334155; display:block; margin-top:2px;">Execute algebra or stoichiometric calculations cleanly. Maintain scientific units at every step.</span>
          </div>
          <div style="background:#F8FAFC; border-left:4px solid #7C3AED; border-radius:0 8px 8px 0; padding:12px 14px;">
            <strong style="color:#7C3AED; font-size:12.5px; text-transform:uppercase;">6. CHECK:</strong>
            <span style="font-size:13px; color:#334155; display:block; margin-top:2px;">Sanity-check the result: Is a cardiac output of 45 L/min physiologically possible? (No, normal is ~5 L/min).</span>
          </div>
          <div style="background:#F8FAFC; border-left:4px solid #DC2626; border-radius:0 8px 8px 0; padding:12px 14px;">
            <strong style="color:#DC2626; font-size:12.5px; text-transform:uppercase;">7. EXPLAIN:</strong>
            <span style="font-size:13px; color:#334155; display:block; margin-top:2px;">Verify why the final chosen answer matches clinical reality and why distractors fail.</span>
          </div>
        </div>
      </div>

      <!-- SECTION 2: INTERACTIVE VISUALIZER — PROBLEM DECOMPOSITION WORKBENCH -->
      <div class="visualization-shell" style="background:#ffffff; border:1.5px solid #0F766E; border-radius:16px; padding:24px; margin-bottom:30px; box-shadow:0 8px 24px rgba(15,118,110,0.1);">
        <div class="visualization-header" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
          <div>
            <span style="font-size:11.5px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:3px 10px; border-radius:999px; font-weight:800;">
              INTERACTIVE DECOMPOSITION LAB
            </span>
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">Question Dissection & Signal Filtering</h3>
          </div>
          <span style="font-size:12.5px; color:#64748B; font-weight:700;">Filter stem blocks by signal vs noise</span>
        </div>

        <div style="display:grid; grid-template-columns: 1fr; gap:16px; margin-bottom:16px;">
          <canvas id="m7_ch4_canvas" width="800" height="260" style="width:100%; height:260px; display:block; border-radius:12px; background:#0F172A;"></canvas>
          <div id="m7_ch4_info_panel"></div>
        </div>
      </div>

      <!-- SECTION 3: MULTI-SUBJECT CASE STUDY — THE MARATHON RUNNER -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          2. Multi-Subject Integration: The Physiology of a Marathon Runner
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
          The highest-scoring NEET questions seamlessly connect Biology, Chemistry, and Physics inside a single human physiological event:
        </p>

        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap:14px;">
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase;">Cellular Biology</div>
            <strong style="font-size:14px; color:#115E59; display:block; margin:4px 0 6px;">Mitochondrial ATP Turnover</strong>
            <p style="font-size:12.5px; color:#334155; margin:0; line-height:1.5;">
              Myocytes undergo beta-oxidation and Krebs cycle turnover. As NADH accumulates, the electron transport chain demands an 8-fold increase in O2 delivery.
            </p>
          </div>

          <div style="background:#F0F9FF; border:1px solid #BAE6FD; border-radius:10px; padding:16px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase;">Physiological Chemistry</div>
            <strong style="font-size:14px; color:#0369A1; display:block; margin:4px 0 6px;">Acid-Base Homeostasis</strong>
            <p style="font-size:12.5px; color:#334155; margin:0; line-height:1.5;">
              Lactic acid dissociates into lactate and H+. Free protons titrate plasma bicarbonate (HCO3-), generating volatile CO2 that stimulates central chemoreceptors.
            </p>
          </div>

          <div style="background:#FEF3C7; border:1px solid #FDE68A; border-radius:10px; padding:16px;">
            <div style="font-size:11px; font-weight:800; color:#D97706; text-transform:uppercase;">Fluid Physics</div>
            <strong style="font-size:14px; color:#92400E; display:block; margin:4px 0 6px;">Poiseuille & Hydraulic Work</strong>
            <p style="font-size:12.5px; color:#334155; margin:0; line-height:1.5;">
              Local metabolic vasodilators double muscle arteriolar radius (r), increasing local blood flow by 16-fold. Left ventricular stroke work increases 3-fold.
            </p>
          </div>

          <div style="background:#F5F3FF; border:1px solid #DDD6FE; border-radius:10px; padding:16px;">
            <div style="font-size:11px; font-weight:800; color:#7C3AED; text-transform:uppercase;">Integrated Physiology</div>
            <strong style="font-size:14px; color:#5B21B6; display:block; margin:4px 0 6px;">Sympathetic Autonomic Drive</strong>
            <p style="font-size:12.5px; color:#334155; margin:0; line-height:1.5;">
              Sympathetic tone elevates heart rate from 70 to 160 bpm while splanchnic and renal blood vessels constrict to redirect 85% of cardiac output directly to skeletal muscle.
            </p>
          </div>
        </div>
      </div>

      <!-- SECTION 4: 4 DETAILED WORKED CLINICAL EXAMPLES -->
      <div style="margin-bottom:30px;">
        <h3 style="color:#0F766E; font-size:22px; margin:0 0 16px; display:flex; align-items:center; gap:10px;">
          <span>3. Structured Worked Problem-Solving Examples</span>
        </h3>

        <!-- WORKED EXAMPLE 1 -->
        
        <!-- INTERACTIVE WORKED EXAMPLE SELECTOR TABS -->
        <div class="m7-ex-tabs-bar" style="display:flex; gap:8px; margin-bottom:20px; flex-wrap:wrap;">
          
          <button type="button" class="m7-ex-tab active" data-ch="4" data-ex="1" style="background:#0F766E; color:#FFFFFF; border:1.5px solid #0F766E; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 1: Autosomal Recessive Pedigree</span>
          </button>
        
          <button type="button" class="m7-ex-tab" data-ch="4" data-ex="2" style="background:#FFFFFF; color:#475569; border:1.5px solid #CBD5E1; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 2: Respiratory Acidosis Compe...</span>
          </button>
        
          <button type="button" class="m7-ex-tab" data-ch="4" data-ex="3" style="background:#FFFFFF; color:#475569; border:1.5px solid #CBD5E1; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 3: Hemodynamic Power Output</span>
          </button>
        
          <button type="button" class="m7-ex-tab" data-ch="4" data-ex="4" style="background:#FFFFFF; color:#475569; border:1.5px solid #CBD5E1; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 4: Hypobaric Hypoxia Cascade</span>
          </button>
        
        </div>
    

        <!-- WORKED EXAMPLE 1 PANEL -->
        <div id="m7-ch4-ex1-panel" class="m7-ex-panel" style="display:block;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 1: GENETICS PROBABILITY
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Autosomal Recessive Pedigree
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: A couple seeks genetic counseling. Both have healthy carrier parents (Aa × Aa) for cystic fibrosis (autosomal recessive). Neither partner exhibits symptoms. What is the probability that their first child will be affected with cystic fibrosis (aa)?
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Autosomal recessive condition (aa). Parents of both partners were confirmed heterozygous carriers (Aa). Both partners are healthy (phenotypically unaffected).
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1 (Conditional Carrier Probability of Mother)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                From cross Aa × Aa, offspring genotypes are 1 AA : 2 Aa : 1 aa. Because the mother is unaffected, the 'aa' outcome is eliminated! Among remaining healthy outcomes (1 AA + 2 Aa = 3), P(Mother is Aa) = <strong>2/3</strong>.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2 (Conditional Carrier Probability of Father)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Identical logic applies: P(Father is Aa) = <strong>2/3</strong>.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3 (Mating Probability)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                If both are carriers (Aa × Aa), the probability of producing an affected 'aa' child is <strong>1/4</strong>.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 4 (Compound Probability)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                P(Total) = P(Mom is Aa) × P(Dad is Aa) × P(Child is aa) = (2/3) × (2/3) × (1/4) = 4/36 = <strong>1/9 (11.1%)</strong>.
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                The probability is exactly 1/9 (11.1%). Conditioning on phenotypic normalcy eliminates the recessive homozygous possibility, adjusting carrier odds to 2/3 rather than 1/2.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Multiplying (1/2) × (1/2) × (1/4) = 1/16. Unaffected offspring of carrier parents have a 2/3 (not 1/2) carrier probability because 'aa' cannot exist.
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>If the couple already has one affected child with cystic fibrosis, what is the probability their second child will be affected? (Answer: 1/4 or 25%, because having an affected child proves both parents ARE carriers, P = 1.0).</div>
            </div>
            

          </div>
        </div>
        

        <!-- WORKED EXAMPLE 2 PANEL -->
        <div id="m7-ch4-ex2-panel" class="m7-ex-panel" style="display:none;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 2: CHEMISTRY ACID-BASE PROBLEM
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Respiratory Acidosis Compensation
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: An acute asthma patient arrives in emergency with arterial blood gases showing PaCO2 = 80 mmHg (normal = 40 mmHg) and [HCO3-] = 28 mM (normal = 24 mM). Given pKa = 6.1 and dissolved CO2 = 0.03 × PaCO2, calculate arterial pH and classify the acid-base disorder.
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                pH = pKa + log10([HCO3-] / [dissolved CO2]).<br>
              [dissolved CO2] = 0.03 × 80 = 2.4 mM.<br>
              [HCO3-] = 28 mM, pKa = 6.10.
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Calculate molar ratio: [HCO3-] / [CO2] = 28 / 2.4 = 11.67.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Evaluate log10(11.67): log10(11.67) ≈ 1.067.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Substitute into Henderson-Hasselbalch: pH = 6.10 + 1.067 = <strong>7.17</strong>.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 4
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Classify disorder: pH 7.17 < 7.35 (acidemia). Primary perturbation is PaCO2 80 mmHg >> 40 mmHg. This is <strong>acute respiratory acidosis with partial renal compensation</strong>.
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                Arterial pH = 7.17. The patient has uncompensated/partially compensated acute respiratory acidosis secondary to severe bronchoconstriction and alveolar hypoventilation.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Forgetting to multiply PaCO2 by the solubility coefficient 0.03 to obtain dissolved molar concentration in mM before evaluating the ratio.
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>In chronic respiratory acidosis, how will the kidneys compensate over 3–5 days? (Answer: Proximal tubule ammoniagenesis and H+ secretion elevate serum [HCO3-] to ~36 mM, restoring pH toward 7.36).</div>
            </div>
            

          </div>
        </div>
        

        <!-- WORKED EXAMPLE 3 PANEL -->
        <div id="m7-ch4-ex3-panel" class="m7-ex-panel" style="display:none;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 3: PHYSICS CARDIAC WORK
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Hemodynamic Power Output
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: A hypertensive patient has mean arterial pressure MAP = 130 mmHg (17,330 Pa) and stroke volume SV = 70 mL (7.0 × 10⁻⁵ m³). If heart rate is 75 bpm, calculate the mechanical stroke work per beat and total ventricular power output in Watts.
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Mechanical Work W = Pressure × Volume = P × ΔV.<br>
              Power P = Work / Time = Work per beat × (Heart Rate in Hz).<br>
              1 mmHg ≈ 133.32 Pa. SV = 7.0 × 10⁻⁵ m³.
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1 (Stroke Work per Beat)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                W = MAP × SV = 17,330 N/m² × 7.0 × 10⁻⁵ m³ = <strong>1.213 Joules/beat</strong>.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2 (Heart Rate Frequency)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                f = 75 beats/min = 75 / 60 s = <strong>1.25 beats/second (Hz)</strong>.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3 (Power Output)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Power = Work × f = 1.213 J × 1.25 s⁻¹ = <strong>1.516 Watts</strong> (Joules/sec).
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                Left ventricular stroke work is 1.21 Joules per beat; cardiac hydraulic power output is 1.52 Watts. Chronic hypertension forces the myocardium to expend significantly higher mechanical power, driving concentric left ventricular hypertrophy.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Calculating work using milliliters and mmHg directly without converting to SI units (Joules = Pascals × cubic meters).
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>If blood pressure is normalized to MAP = 95 mmHg (12,665 Pa), what is the new power output? (Answer: 12,665 × 7.0×10⁻⁵ × 1.25 ≈ 1.11 W, reducing myocardial workload by 27%).</div>
            </div>
            

          </div>
        </div>
        

        <!-- WORKED EXAMPLE 4 PANEL -->
        <div id="m7-ch4-ex4-panel" class="m7-ex-panel" style="display:none;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 4: INTEGRATED ALTITUDE PHYSIOLOGY
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Hypobaric Hypoxia Cascade
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: An alpine expedition climbs from sea level (PB = 760 mmHg) to 5,500 meters (PB = 380 mmHg). Fractional concentration of inspired O2 (FiO2) is 0.21. Calculate inspired tracheal PO2 (PiO2) assuming body temperature water vapor saturation (PH2O = 47 mmHg), and trace the acclimatization cascade.
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Dalton's Law of partial pressures with water vapor: PiO2 = FiO2 × (PB - PH2O).<br>
              Sea level PiO2 = 0.21 × (760 - 47) = 150 mmHg.
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Calculate humidified inspired oxygen at 5,500 m: PiO2 = 0.21 × (380 - 47) = 0.21 × 333 = <strong>69.9 mmHg</strong> (less than half of sea level!).
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2 (Immediate Reflex)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Low arterial PaO2 activates peripheral carotid body glomus cells, increasing minute ventilation by 2- to 3-fold (hypoxic ventilatory response).
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3 (Secondary Acid-Base Constraint)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Hyperventilation blows off CO2, producing respiratory alkalosis, which acts as a brake on central chemoreceptors until kidneys excrete excess HCO3- over 48 hours.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 4 (Long-Term Endocrine Acclimatization)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Renal interstitial fibroblasts stabilize Hypoxia-Inducible Factor 1-alpha (HIF-1α), synthesizing erythropoietin (EPO) to stimulate proerythroblast proliferation in marrow, increasing red cell mass.
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                Tracheal PiO2 drops to 69.9 mmHg. The physiological response unfolds across three distinct time domains: immediate peripheral hyperventilation (minutes), renal bicarbonate excretion (days), and polycythemic erythropoiesis (weeks).
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Assuming the percentage of oxygen in atmospheric air changes at high altitude. FiO2 is 21% everywhere on Earth; only the total barometric pressure (PB) decreases.
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>Why do climbers take acetazolamide (carbonic anhydrase inhibitor) to prevent acute mountain sickness? (Answer: Acetazolamide forces renal bicarbonate excretion, inducing metabolic acidosis that stimulates central ventilation).</div>
            </div>
            

          </div>
        </div>
        
      </div>

      <!-- SECTION 5: GUIDED PRACTICE WITH PROGRESSIVE HINTS -->
      <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:24px; margin-bottom:28px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <span style="font-size:12px; color:#166534; background:#DCFCE7; border:1px solid #BBF7D0; padding:4px 12px; border-radius:999px; font-weight:800;">
            GUIDED PRACTICE PROBLEM
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:700;">Progressive Hint System</span>
        </div>

        <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
          Practice Case: Osmotic Equilibrium Across Capillaries
        </h4>
        <p style="font-size:14px; color:#334155; line-height:1.7; margin:0 0 14px;">
          A patient with advanced liver cirrhosis has impaired albumin synthesis, dropping serum albumin from 4.0 g/dL to 1.5 g/dL. Plasma colloid osmotic pressure (oncotic pressure, π_c) falls from 28 mmHg to 14 mmHg. Hydrostatic capillary pressure (P_c = 32 mmHg) and interstitial pressures remain baseline. Using Starling's equation of filtration (Jv = Kf × [(Pc - Pi) - σ(πc - πi)]), calculate the net filtration pressure shift and predict clinical fluid movement.
        </p>

        <!-- Progressive Hints -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
          <button type="button" id="btn-m7-ch4-hint1" class="m7-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 1: Role of Oncotic Pressure</button>
          <button type="button" id="btn-m7-ch4-hint2" class="m7-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 2: Net Filtration Pressure Delta</button>
          <button type="button" id="btn-m7-ch4-hint-sol" class="m7-hint-btn" style="background:#12355B; color:#FFFFFF; border:none; border-radius:8px; padding:8px 16px; font-size:12.5px; font-weight:700; cursor:pointer;">Reveal Complete Solution</button>
        </div>

        <div id="m7-ch4-hint-panel" style="display:none; background:#F0FDFA; border:1.5px solid #0F766E; border-radius:10px; padding:16px; animation:fadeIn 0.2s ease;"></div>
      </div>

      <!-- SECTION 6: 2 INTERACTIVE CHALLENGES -->
      <div style="margin-bottom:30px;">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          4. Error Hunter Challenges
        </h3>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:18px;">
          <!-- CHALLENGE 1 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 1</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Error Hunter: Renal Clearance</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              A worked derivation states: "Step 1: Urine concentration U = 50 mg/mL, V = 2 mL/min. Excretion rate = 100 mg/min. Step 2: Plasma P = 2 mg/mL. Clearance C = P / (U × V) = 2 / 100 = 0.02 mL/min." Where is the error?
            </p>
            <div style="display:flex; gap:8px;">
              <button type="button" class="m7-ch4-c1-btn" data-step="1" style="flex:1; background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; border-radius:6px; padding:8px; font-size:12.5px; font-weight:700; cursor:pointer;">Step 1 Error</button>
              <button type="button" class="m7-ch4-c1-btn" data-step="2" style="flex:1; background:#0F766E; color:#ffffff; border:none; border-radius:6px; padding:8px; font-size:12.5px; font-weight:700; cursor:pointer;">Step 2 Inverted Formula</button>
            </div>
            <div id="m7-ch4-c1-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
          </div>

          <!-- CHALLENGE 2 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 2</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Decomposition Sequence</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              In the 7-step Problem Decomposition Framework, should mathematical substitution (SOLVE) occur before or after conceptual representation (REPRESENT)?
            </p>
            <div style="display:flex; flex-direction:column; gap:6px;">
              <button type="button" class="m7-ch4-c2-btn" data-ans="after" style="background:#F0FDFA; border:1px solid #0F766E; color:#0F766E; border-radius:6px; padding:8px 10px; font-size:12.5px; font-weight:700; text-align:left; cursor:pointer;">
                AFTER: Diagrammatic representation and planning must precede arithmetic execution
              </button>
              <button type="button" class="m7-ch4-c2-btn" data-ans="before" style="background:#F8FAFC; border:1px solid #CBD5E1; color:#334155; border-radius:6px; padding:8px 10px; font-size:12.5px; font-weight:700; text-align:left; cursor:pointer;">
                BEFORE: Calculate numbers first, then draw diagrams later
              </button>
            </div>
            <div id="m7-ch4-c2-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
          </div>
        </div>
      </div>

      <!-- SECTION 7: 4-QUESTION KNOWLEDGE CHECK -->
      <div style="background:#ffffff; border:1.5px solid #0F766E; border-radius:16px; padding:26px; margin-bottom:30px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <div>
            <span style="font-size:12px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:4px 12px; border-radius:999px; font-weight:850;">
              CHAPTER ASSESSMENT
            </span>
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">Knowledge Check: Problem-Solving Laboratory</h3>
          </div>
          <span style="font-size:12px; color:#64748B; font-weight:700;">4 Questions • Pass Mark: 75%</span>
        </div>

        <form id="form-neet-m7-ch4-quiz" class="neet-quiz-form" onsubmit="return false;">
          
          <!-- Q1 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              1. What is the core pedagogical objective of the 7-step Problem Decomposition Framework?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch4_q1" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. To ensure every problem takes at least 15 minutes to write out on exam booklets.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch4_q1" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. To convert multiple-choice questions into long subjective essay formats.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch4_q1" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. To prevent cognitive overload by breaking complex multi-tier problems into disciplined, sequential analytical phases.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch4_q1" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. To replace all scientific thinking with pre-programmed pocket calculators.</span>
              </label>
            </div>
            <div id="m7-ch4-q1-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q2 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              2. During the "IDENTIFY" stage of stem dissection, why is isolating "clinical noise" critical?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch4_q2" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Because noise variables can be multiplied by zero to produce easy answers.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch4_q2" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. It strips away non-contributory background narrative, preventing the student from entering irrelevant equations.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch4_q2" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Examiners subtract points if clinical noise is written on the question paper.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch4_q2" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. It proves that all clinical case vignettes are fabricated.</span>
              </label>
            </div>
            <div id="m7-ch4-q2-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q3 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              3. In the Error Hunter practice, why is diagnosing the *exact earliest step* of an error more educational than starting over from scratch?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch4_q3" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. It exposes the specific physical assumption, unit inversion, or formula flaw that triggered cascading errors down the chain.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch4_q3" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Starting from scratch is forbidden under competitive examination testing rules.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch4_q3" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. It proves that the teacher made an error when writing the question key.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch4_q3" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. It allows the student to erase only one number on their worksheet.</span>
              </label>
            </div>
            <div id="m7-ch4-q3-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q4 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              4. In the multi-subject case of an exercising runner, which sequence reflects the true physiological trigger cascade?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch4_q4" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Lungs hyperventilate first → Myocytes run out of blood → Heart rate falls to zero.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch4_q4" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Kidneys stop filtering blood → Systemic blood pressure drops to zero → Oxygen delivery stops.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch4_q4" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Blood pH rises to 8.0 → Hemoglobin freezes → Muscle ATP synthesis terminates.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch4_q4" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Muscular ATP hydrolysis produces ADP and H+ → Local arteriolar vasodilation occurs → Sympathetic tone elevates cardiac output and minute ventilation to clear CO2 and maintain perfusion.</span>
              </label>
            </div>
            <div id="m7-ch4-q4-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
            <button type="button" id="btn-submit-m7-ch4-quiz" class="btn-submit-m7-quiz" data-ch="4" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 28px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
              Submit Chapter 4 Assessment
            </button>
            <div id="m7-ch4-quiz-score-badge" style="display:none; font-size:14px; font-weight:800; padding:6px 16px; border-radius:999px;"></div>
          </div>
        </form>
      </div>

      <!-- SECTION 8: SUMMARY & COMPLETION -->
      <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:16px; padding:26px; margin-bottom:30px;">
        <h4 style="font-size:18px; color:#0F766E; margin:0 0 10px;">Chapter 4 Summary: What You Have Mastered</h4>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; margin-bottom:18px;">
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Deconstructed complex stems using the 7-step Read → Explain framework.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Dissected signal variables from distracting clinical noise.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Integrated Biology, Chemistry, and Physics in the marathon runner scenario.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Solved genetics pedigrees, Henderson-Hasselbalch compensation, and altitude mechanics.
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <span style="font-size:13px; color:#115E59; font-weight:700;">Record verified progress in your student profile:</span>
          <button type="button" id="btn-complete-neet-m7-ch4" class="btn-complete-neet-m7-ch" data-ch="4" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
            Complete Chapter 4 & Return to Overview
          </button>
        </div>
      </div>

    </div>
  `;
};


// ================= SECTION 6: CHAPTER 5 TEXTBOOK & EXAMPLES ================


window.renderNEETM7Chapter5 = function() {
  return `
    <div class="neet-chapter-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 20px;">
      
      <!-- HERO HEADER -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #0D9488 50%, #1E40AF 100%); border-radius:20px; padding:36px 32px; color:#ffffff; margin-bottom:30px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:5px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.5px; margin-bottom:12px;">
          <span>MODULE 7 • CHAPTER 5</span>
        </div>
        <h1 style="font-size:30px; font-weight:900; margin:0 0 10px; line-height:1.25; color:#FFFFFF !important;">
          BUILDING YOUR LEARNING SYSTEM
        </h1>
        <p style="font-size:16px; font-weight:700; color:#CCFBF1; margin:0 0 8px;">Revision, Memory & Mistake Analysis</p>
        <p style="font-size:15px; line-height:1.7; max-width:840px; margin:0; opacity:0.95; color:#E8F7F3;">
          Preparing for competitive medicine requires an evidence-based personal learning architecture. Replace passive re-reading with active cognitive retrieval, flatten the Ebbinghaus forgetting curve with spaced intervals, and convert test mistakes into diagnostic clinical assets.
        </p>
      </div>

      <!-- SECTION 1: COGNITIVE SCIENCE OF MEMORY & RETRIEVAL -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 12px; display:flex; align-items:center; gap:10px;">
          <span>1. The Cognitive Science of Long-Term Memory</span>
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
          Hundreds of empirical psychological studies have demonstrated that <strong>passive rereading and text highlighting create an "illusion of competence"</strong>: when your eyes re-scan familiar text, cognitive fluency feels high, but retrieval pathways remain unexercised. When tested under exam conditions without the book, recall collapses.
        </p>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
          True synaptic consolidation requires three evidence-based cognitive strategies:
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px; margin-top:16px;">
          <div style="background:#F0FDFA; border-left:4px solid #0F766E; border-radius:0 8px 8px 0; padding:14px 16px;">
            <strong style="color:#0F766E; font-size:13px; text-transform:uppercase; display:block; margin-bottom:4px;">1. Active Retrieval Practice</strong>
            <span style="font-size:13px; color:#334155; line-height:1.6;">Forcing your brain to reconstruct concepts from blank memory strengthens hippocampal-cortical retrieval pathways far more effectively than passive input.</span>
          </div>
          <div style="background:#F0F9FF; border-left:4px solid #0284C7; border-radius:0 8px 8px 0; padding:14px 16px;">
            <strong style="color:#0284C7; font-size:13px; text-transform:uppercase; display:block; margin-bottom:4px;">2. Spaced Repetition (Intervals)</strong>
            <span style="font-size:13px; color:#334155; line-height:1.6;">Timing retrieval sessions just as memory begins to decay flattens the Ebbinghaus forgetting curve, transferring knowledge into permanent long-term storage.</span>
          </div>
          <div style="background:#FEF3C7; border-left:4px solid #D97706; border-radius:0 8px 8px 0; padding:14px 16px;">
            <strong style="color:#D97706; font-size:13px; text-transform:uppercase; display:block; margin-bottom:4px;">3. Interleaved Practice</strong>
            <span style="font-size:13px; color:#334155; line-height:1.6;">Alternating between Biology, Physics, and Chemistry problem sets trains your brain to categorize underlying principles rather than relying on autopilot repetition.</span>
          </div>
        </div>
      </div>

      <!-- SECTION 2: THE 7-FACTOR MISTAKE ETIOLOGY TAXONOMY -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          2. The 7-Factor Mistake Etiology Taxonomy
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
          An incorrect answer is not a personal failure; it is a vital diagnostic signal. To fix an error, you must identify its true cognitive etiology:
        </p>

        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:14px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
            <strong style="color:#DC2626; font-size:12px; text-transform:uppercase;">1. Conceptual Knowledge Gap</strong>
            <p style="font-size:12.5px; color:#334155; margin:4px 0 0; line-height:1.5;">You had never learned the underlying biological law or enzyme mechanism. Remediation: Re-study textbook core theory from first principles.</p>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
            <strong style="color:#EA580C; font-size:12px; text-transform:uppercase;">2. Question Stem Misinterpretation</strong>
            <p style="font-size:12.5px; color:#334155; margin:4px 0 0; line-height:1.5;">Missed restrictive operator (NOT, EXCEPT) or misidentified target. Remediation: Deploy the 4-point stem deconstruction protocol on every question.</p>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
            <strong style="color:#D97706; font-size:12px; text-transform:uppercase;">3. Dual Concept Confusion</strong>
            <p style="font-size:12.5px; color:#334155; margin:4px 0 0; line-height:1.5;">Confused two adjacent terms (e.g. Rods vs Cones, Mitral vs Tricuspid, Sensitivity vs Specificity). Remediation: Construct a side-by-side comparative matrix.</p>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
            <strong style="color:#0284C7; font-size:12px; text-transform:uppercase;">4. Arithmetic & Execution Error</strong>
            <p style="font-size:12.5px; color:#334155; margin:4px 0 0; line-height:1.5;">Concept was 100% correct, but an arithmetic slip or sign reversal occurred. Remediation: Keep clean, numbered scratchwork columns; do not calculate in margins.</p>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">5. Dimensional & Unit Failure</strong>
            <p style="font-size:12.5px; color:#334155; margin:4px 0 0; line-height:1.5;">Substituted milliliters instead of liters or mmHg instead of Pascals. Remediation: Write explicit dimensional units alongside every numerical constant.</p>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
            <strong style="color:#7C3AED; font-size:12px; text-transform:uppercase;">6. Impulsive Option Selection</strong>
            <p style="font-size:12.5px; color:#334155; margin:4px 0 0; line-height:1.5;">Rushed to pick the first plausible-sounding option without evaluating options B, C, D. Remediation: Force yourself to eliminate 3 options before confirming 1.</p>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
            <strong style="color:#4F46E5; font-size:12px; text-transform:uppercase;">7. Unnecessary Answer Modification</strong>
            <p style="font-size:12.5px; color:#334155; margin:4px 0 0; line-height:1.5;">Second-guessed a correct initial deduction during the final 5 minutes based on vague panic. Remediation: Never change an answer without concrete, newly found evidence.</p>
          </div>
        </div>
      </div>

      <!-- SECTION 3: INTERACTIVE VISUALIZER — RETENTION CYCLE -->
      <div class="visualization-shell" style="background:#ffffff; border:1.5px solid #0F766E; border-radius:16px; padding:24px; margin-bottom:30px; box-shadow:0 8px 24px rgba(15,118,110,0.1);">
        <div class="visualization-header" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
          <div>
            <span style="font-size:11.5px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:3px 10px; border-radius:999px; font-weight:800;">
              COGNITIVE RETENTION LABORATORY
            </span>
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">The 7-Stage Retention & Mastery Cycle</h3>
          </div>
          <span style="font-size:12.5px; color:#64748B; font-weight:700;">Click nodes to trace the learning-to-mastery circuit</span>
        </div>

        <div style="display:grid; grid-template-columns: 1fr; gap:16px; margin-bottom:16px;">
          <canvas id="m7_ch5_canvas" width="800" height="270" style="width:100%; height:270px; display:block; border-radius:12px; background:#0F172A;"></canvas>
          <div id="m7_ch5_info_panel"></div>
        </div>
      </div>

      <!-- SECTION 4: 4 DETAILED WORKED CLINICAL EXAMPLES -->
      <div style="margin-bottom:30px;">
        <h3 style="color:#0F766E; font-size:22px; margin:0 0 16px; display:flex; align-items:center; gap:10px;">
          <span>3. Structured Worked Learning System Examples</span>
        </h3>

        <!-- WORKED EXAMPLE 1 -->
        
        <!-- INTERACTIVE WORKED EXAMPLE SELECTOR TABS -->
        <div class="m7-ex-tabs-bar" style="display:flex; gap:8px; margin-bottom:20px; flex-wrap:wrap;">
          
          <button type="button" class="m7-ex-tab active" data-ch="5" data-ex="1" style="background:#0F766E; color:#FFFFFF; border:1.5px solid #0F766E; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 1: Cell-Mediated vs Humoral I...</span>
          </button>
        
          <button type="button" class="m7-ex-tab" data-ch="5" data-ex="2" style="background:#FFFFFF; color:#475569; border:1.5px solid #CBD5E1; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 2: Ionization Energy Anomalies</span>
          </button>
        
          <button type="button" class="m7-ex-tab" data-ch="5" data-ex="3" style="background:#FFFFFF; color:#475569; border:1.5px solid #CBD5E1; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 3: Radioactive Decay Kinetics</span>
          </button>
        
          <button type="button" class="m7-ex-tab" data-ch="5" data-ex="4" style="background:#FFFFFF; color:#475569; border:1.5px solid #CBD5E1; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 4: Osmolality vs Molarity</span>
          </button>
        
        </div>
    

        <!-- WORKED EXAMPLE 1 PANEL -->
        <div id="m7-ch5-ex1-panel" class="m7-ex-panel" style="display:block;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 1: ACTIVE RETRIEVAL SYSTEM
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Cell-Mediated vs Humoral Immunity
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: A student keeps confusing the receptor targets, MHC restriction, and effector molecules of T-helper (CD4+) and Cytotoxic T (CD8+) lymphocytes. Design an active retrieval matrix to permanently consolidate this topic.
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Rule of 8: CD4 × MHC-II = 8; CD8 × MHC-I = 8.<br>
              CD4+ Th cells secrete cytokines (IL-2, IFN-γ, IL-4). CD8+ CTLs release perforin and granzymes.
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1 (Encoding Mnemonic)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Apply the mathematical Rule of Eight: CD4 recognizes MHC Class II (4 × 2 = 8); CD8 recognizes MHC Class I (8 × 1 = 8).
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2 (Active Recall Grid)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Create a 2×4 blank matrix on scratch paper with headers: Cell Type, MHC Partner, Co-receptor, Primary Effector Mechanism.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3 (Filling from Blank Memory)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Row 1: CD4+ | MHC-II on professional APCs | T-Cell Receptor (TCR) + CD4 | Cytokine release to activate B-cells & macrophages. Row 2: CD8+ | MHC-I on all nucleated cells | TCR + CD8 | Direct apoptosis via perforin, granzyme, and Fas ligand.
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                Active generation of the comparative matrix using the Rule of Eight mnemonic eliminates confusion. Practicing retrieval on Day 1, Day 3, and Day 7 ensures complete long-term synaptic consolidation.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Highlighting immune pathways in color markers. Color highlighting does not test retrieval capability; generating the blank grid from memory does.
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>Which MHC class presents intracellular viral antigens to CD8+ T cells? (Answer: MHC Class I, present on all nucleated human cells).</div>
            </div>
            

          </div>
        </div>
        

        <!-- WORKED EXAMPLE 2 PANEL -->
        <div id="m7-ch5-ex2-panel" class="m7-ex-panel" style="display:none;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 2: CHEMISTRY INTERLEAVED REVISION
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Ionization Energy Anomalies
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: Why is the first ionization energy of Nitrogen (1402 kJ/mol) higher than that of Oxygen (1314 kJ/mol), despite Oxygen having a higher effective nuclear charge (Zeff)? How should this concept be revised?
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Nitrogen: 1s² 2s² 2p³ (half-filled 2p subshell).<br>
              Oxygen: 1s² 2s² 2p⁴ (one paired electron in 2p orbital).
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1 (Hund's Rule)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Nitrogen has three unpaired electrons with parallel spins in separate 2p orbitals (2px¹ 2py¹ 2pz¹), achieving extra exchange energy stability.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2 (Inter-electronic Repulsion)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Oxygen has four 2p electrons (2px² 2py¹ 2pz¹). The paired electrons in the 2px orbital experience significant electrostatic repulsion, making it easier to expel one electron.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3 (Revision System Strategy)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Do not memorize this in isolation! Interleave it with the Beryllium vs Boron anomaly (Be: 2s² full subshell vs B: 2p¹ single electron) to build a unified schema of electronic configuration stability.
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                Nitrogen's half-filled 2p³ configuration has higher exchange energy stability, while Oxygen's paired 2p⁴ electron experiences mutual repulsion, lowering its ionization energy below Nitrogen.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Overgeneralizing the periodic trend ("ionization energy always increases across a period") and assuming Oxygen must be higher than Nitrogen.
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>Which element has higher first ionization energy: Phosphorus (P) or Sulfur (S)? (Answer: Phosphorus, by the exact same half-filled 3p³ subshell stability mechanism).</div>
            </div>
            

          </div>
        </div>
        

        <!-- WORKED EXAMPLE 3 PANEL -->
        <div id="m7-ch5-ex3-panel" class="m7-ex-panel" style="display:none;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 3: PHYSICS PROBLEM REVISION
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Radioactive Decay Kinetics
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: A radiopharmaceutical medical tracer (Iodine-131) has a half-life of 8.0 days. A hospital receives a sample with activity A0 = 64 mCi. What is the remaining activity after 32 days, and how do you systematically solve this without exponential calculator keys?
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Half-life T1/2 = 8.0 days. Elapsed time t = 32 days. Initial activity A0 = 64 mCi.
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1 (Number of Half-Lives)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                n = t / T1/2 = 32 days / 8.0 days = <strong>4 half-lives</strong>.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2 (Binary Halving Chain)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                64 mCi → (Day 8: 32 mCi) → (Day 16: 16 mCi) → (Day 24: 8 mCi) → (Day 32: <strong>4 mCi</strong>).
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3 (Mathematical Verification)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                A(t) = A0 × (1/2)^n = 64 × (1/2)⁴ = 64 / 16 = 4.0 mCi.
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                Remaining activity after 32 days is 4.0 mCi (6.25% of original activity). The binary halving chain is instantaneous and eliminates calculation errors on integer half-life problems.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Multiplying half-life by elapsed time or dividing initial activity by 4 instead of (2⁴ = 16).
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>What fraction of Technetium-99m (T1/2 = 6.0 hours) remains in a patient after 24 hours? (Answer: 24/6 = 4 half-lives → 1/16th or 6.25%).</div>
            </div>
            

          </div>
        </div>
        

        <!-- WORKED EXAMPLE 4 PANEL -->
        <div id="m7-ch5-ex4-panel" class="m7-ex-panel" style="display:none;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 4: MISTAKE DIAGNOSTIC REMEDIATION
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Osmolality vs Molarity
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: A student solved an osmolarity problem and incorrectly marked that 1.0 M NaCl and 1.0 M Glucose exert the exact same osmotic pressure. Trace the 7-Factor Mistake Diagnosis and construct the permanent remediation card.
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Van 't Hoff Factor (i): Osmolarity = Molarity × i.<br>
              Glucose is non-ionizing (i = 1). NaCl dissociates into Na+ and Cl- ions (i ≈ 2).
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1 (Diagnose Etiology)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Category 3 Error: Dual Concept Confusion (confusing molar concentration of solute molecules with osmolar concentration of active particles).
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2 (Physical Mechanism)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Osmotic pressure depends strictly on the total number of dissolved particles per unit volume (colligative property). 1.0 M Glucose yields 1.0 Osm/L. 1.0 M NaCl yields 1.0 M Na+ + 1.0 M Cl- = 2.0 Osm/L!
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3 (Remediation Card Creation)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Front of Flashcard: "Why does 1 M CaCl2 exert 3x the osmotic pressure of 1 M Glucose?" Back: "CaCl2 dissociates into 1 Ca2+ + 2 Cl- (i = 3 particles); Osmotic pressure is colligative, depending on particle count, not compound mass."
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                By diagnosing the root mistake as a colligative dissociation omission (Van 't Hoff factor i), the error is transformed into an active-retrieval flashcard, permanently eliminating the misconception.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Believing that larger organic molecules like glucose must have higher osmolarity than small inorganic ions like Na+ and Cl-. Colligative properties depend solely on particle number, not size.
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>What is the osmolarity of 0.15 M (0.9%) normal saline (NaCl)? (Answer: 0.15 M × 2 = 0.30 Osm/L = 300 mOsm/L, which is isotonic with human blood plasma).</div>
            </div>
            

          </div>
        </div>
        
      </div>

      <!-- SECTION 5: GUIDED PRACTICE WITH PROGRESSIVE HINTS -->
      <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:24px; margin-bottom:28px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <span style="font-size:12px; color:#166534; background:#DCFCE7; border:1px solid #BBF7D0; padding:4px 12px; border-radius:999px; font-weight:800;">
            GUIDED PRACTICE CASE
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:700;">Progressive Hint System</span>
        </div>

        <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
          Practice Case: Designing a Spaced Revision Schedule
        </h4>
        <p style="font-size:14px; color:#334155; line-height:1.7; margin:0 0 14px;">
          A student completes studying the Renal Physiology chapter on Monday. They want to ensure 90%+ retention 6 months from now for the NEET exam. Based on the Ebbinghaus forgetting curve, design their exact spaced retrieval schedule over the subsequent 30 days.
        </p>

        <!-- Progressive Hints -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
          <button type="button" id="btn-m7-ch5-hint1" class="m7-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 1: First Retrieval Timing</button>
          <button type="button" id="btn-m7-ch5-hint2" class="m7-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 2: Expanding Multiplier Intervals</button>
          <button type="button" id="btn-m7-ch5-hint-sol" class="m7-hint-btn" style="background:#12355B; color:#FFFFFF; border:none; border-radius:8px; padding:8px 16px; font-size:12.5px; font-weight:700; cursor:pointer;">Reveal Complete Solution</button>
        </div>

        <div id="m7-ch5-hint-panel" style="display:none; background:#F0FDFA; border:1.5px solid #0F766E; border-radius:10px; padding:16px; animation:fadeIn 0.2s ease;"></div>
      </div>

      <!-- SECTION 6: 2 INTERACTIVE CHALLENGES -->
      <div style="margin-bottom:30px;">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          4. Mistake Diagnosis Challenges
        </h3>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:18px;">
          <!-- CHALLENGE 1 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 1</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Classify Mistake Etiology</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              A student knows the formula for cardiac output Q = HR × SV. When computing 75 × 70 mL, they wrote 4250 mL instead of 5250 mL. What mistake category is this?
            </p>
            <div style="display:flex; gap:8px;">
              <button type="button" class="m7-ch5-c1-btn" data-type="concept" style="flex:1; background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; border-radius:6px; padding:8px; font-size:12.5px; font-weight:700; cursor:pointer;">Conceptual Gap</button>
              <button type="button" class="m7-ch5-c1-btn" data-type="arithmetic" style="flex:1; background:#0F766E; color:#ffffff; border:none; border-radius:6px; padding:8px; font-size:12.5px; font-weight:700; cursor:pointer;">Arithmetic Execution Error</button>
            </div>
            <div id="m7-ch5-c1-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
          </div>

          <!-- CHALLENGE 2 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 2</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Interleaved vs Blocked</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              Which study protocol produces superior long-term diagnostic discrimination on mixed competitive exams?
            </p>
            <div style="display:flex; flex-direction:column; gap:6px;">
              <button type="button" class="m7-ch5-c2-btn" data-ans="interleave" style="background:#F0FDFA; border:1px solid #0F766E; color:#0F766E; border-radius:6px; padding:8px 10px; font-size:12.5px; font-weight:700; text-align:left; cursor:pointer;">
                Interleaved: Mixing genetics, organic chemistry, and optics problems in single sessions
              </button>
              <button type="button" class="m7-ch5-c2-btn" data-ans="blocked" style="background:#F8FAFC; border:1px solid #CBD5E1; color:#334155; border-radius:6px; padding:8px 10px; font-size:12.5px; font-weight:700; text-align:left; cursor:pointer;">
                Blocked: Solving 100 identical Punnett square problems for 6 hours straight
              </button>
            </div>
            <div id="m7-ch5-c2-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
          </div>
        </div>
      </div>

      <!-- SECTION 7: 4-QUESTION KNOWLEDGE CHECK -->
      <div style="background:#ffffff; border:1.5px solid #0F766E; border-radius:16px; padding:26px; margin-bottom:30px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <div>
            <span style="font-size:12px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:4px 12px; border-radius:999px; font-weight:850;">
              CHAPTER ASSESSMENT
            </span>
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">Knowledge Check: Building Your Learning System</h3>
          </div>
          <span style="font-size:12px; color:#64748B; font-weight:700;">4 Questions • Pass Mark: 75%</span>
        </div>

        <form id="form-neet-m7-ch5-quiz" class="neet-quiz-form" onsubmit="return false;">
          
          <!-- Q1 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              1. Why is active retrieval practice scientifically superior to passive textbook rereading?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch5_q1" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Passive rereading causes brain cells to physically dissolve.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch5_q1" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Forcing cognitive retrieval strengthens synaptic connections and diagnostic recall pathways far more effectively than passive re-exposure.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch5_q1" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Active retrieval eliminates the need to study any chemistry or physics.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch5_q1" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Rereading text is forbidden under medical council guidelines.</span>
              </label>
            </div>
            <div id="m7-ch5-q1-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q2 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              2. According to the Ebbinghaus forgetting curve, what effect does spaced retrieval practice have on memory decay?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch5_q2" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. It accelerates forgetting so outdated information is erased faster.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch5_q2" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. It has zero effect; human memory is fixed genetically at birth.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch5_q2" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Each retrieval session timed just before decay flattens the curve, significantly extending memory retention half-life into permanent storage.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch5_q2" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. It converts declarative facts into non-functional muscle memory.</span>
              </label>
            </div>
            <div id="m7-ch5-q2-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q3 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              3. Why is classifying a test mistake using a 7-factor etiology taxonomy more effective than simply re-solving the problem?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch5_q3" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Diagnosing the specific root cause (conceptual gap vs stem misread vs unit slip) prescribes the exact corrective intervention needed.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch5_q3" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. It allows students to file formal appeals with test administrators.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch5_q3" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. It permanently labels the student so they avoid difficult questions.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch5_q3" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. It automatically corrects the score in the examination database.</span>
              </label>
            </div>
            <div id="m7-ch5-q3-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q4 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              4. How does interleaving different subjects (Biology, Chemistry, Physics) during revision enhance competitive performance?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch5_q4" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. It confuses the brain so the student stops thinking about difficult problems.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch5_q4" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. It reduces the total syllabus content by 50%.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch5_q4" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. It guarantees that all formulas will be provided on the exam cover sheet.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch5_q4" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. It forces the brain to actively discriminate underlying principles and choose appropriate formulas, mirroring real exam conditions.</span>
              </label>
            </div>
            <div id="m7-ch5-q4-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
            <button type="button" id="btn-submit-m7-ch5-quiz" class="btn-submit-m7-quiz" data-ch="5" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 28px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
              Submit Chapter 5 Assessment
            </button>
            <div id="m7-ch5-quiz-score-badge" style="display:none; font-size:14px; font-weight:800; padding:6px 16px; border-radius:999px;"></div>
          </div>
        </form>
      </div>

      <!-- SECTION 8: SUMMARY & COMPLETION -->
      <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:16px; padding:26px; margin-bottom:30px;">
        <h4 style="font-size:18px; color:#0F766E; margin:0 0 10px;">Chapter 5 Summary: What You Have Mastered</h4>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; margin-bottom:18px;">
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Deployed active retrieval practice and spaced intervals to defeat memory decay.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Categorized mistakes using the 7-factor diagnostic taxonomy.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Navigated the 7-stage Retention Cycle from encoding to clinical transfer.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Applied interleaved revision across immunology, ionization anomalies, and radioactive kinetics.
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <span style="font-size:13px; color:#115E59; font-weight:700;">Record verified progress in your student profile:</span>
          <button type="button" id="btn-complete-neet-m7-ch5" class="btn-complete-neet-m7-ch" data-ch="5" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
            Complete Chapter 5 & Return to Overview
          </button>
        </div>
      </div>

    </div>
  `;
};


// ================= SECTION 7: CHAPTER 6 TEXTBOOK & EXAMPLES ================


window.renderNEETM7Chapter6 = function() {
  return `
    <div class="neet-chapter-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 20px;">
      
      <!-- HERO HEADER -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #0D9488 50%, #1E40AF 100%); border-radius:20px; padding:36px 32px; color:#ffffff; margin-bottom:30px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:5px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.5px; margin-bottom:12px;">
          <span>MODULE 7 • CHAPTER 6</span>
        </div>
        <h1 style="font-size:30px; font-weight:900; margin:0 0 10px; line-height:1.25; color:#FFFFFF !important;">
          THE FUTURE NEET STRATEGY LAB
        </h1>
        <p style="font-size:16px; font-weight:700; color:#CCFBF1; margin:0 0 8px;">Time, Accuracy & Exam Decisions</p>
        <p style="font-size:15px; line-height:1.7; max-width:840px; margin:0; opacity:0.95; color:#E8F7F3;">
          Competitive exam performance is governed as much by disciplined tactical decision-making as by raw subject knowledge. Master paper navigation, question triage heuristics, the Time vs Accuracy curve, and evidence-driven answer review.
        </p>
      </div>

      <!-- SECTION 1: EXAM DECISION THEORY & PACING -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 12px; display:flex; align-items:center; gap:10px;">
          <span>1. Exam Decision Theory Under Timed Constraints</span>
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
          A standard NEET paper presents 200 questions (180 to attempt) across 200 minutes—allocating an average of <strong>exactly 60 seconds per question</strong>. In this timed environment, spending 4 minutes to battle an ambiguous physics calculation is not an act of persistence; it is an act of mathematical self-sabotage.
        </p>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
          Every extra minute wasted defending a stuck question robs you of the opportunity to read and solve two accessible biology or chemistry questions at the end of the test. Competitive mastery requires escaping the <strong>Sunk-Cost Fallacy</strong>.
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px; margin-top:16px;">
          <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 8px 8px 0; padding:14px 16px;">
            <strong style="color:#166534; font-size:13px; text-transform:uppercase; display:block; margin-bottom:4px;">GREEN TIER: IMMEDIATE</strong>
            <span style="font-size:13px; color:#334155; line-height:1.5;">High conceptual certainty. Read, verify stem restrictions, and solve within 35–50 seconds. Secures foundational marks.</span>
          </div>
          <div style="background:#FEF3C7; border-left:4px solid #D97706; border-radius:0 8px 8px 0; padding:14px 16px;">
            <strong style="color:#92400E; font-size:13px; text-transform:uppercase; display:block; margin-bottom:4px;">YELLOW TIER: REVIEW / ROUND 2</strong>
            <span style="font-size:13px; color:#334155; line-height:1.5;">Requires multi-step calculation or careful elimination between two close options. Flag, complete Round 1, and return with clear head.</span>
          </div>
          <div style="background:#FEF2F2; border-left:4px solid #DC2626; border-radius:0 8px 8px 0; padding:14px 16px;">
            <strong style="color:#991B1B; font-size:13px; text-transform:uppercase; display:block; margin-bottom:4px;">RED TIER: SUNK-COST TRAP</strong>
            <span style="font-size:13px; color:#334155; line-height:1.5;">Unfamiliar derivation, highly intricate 4-tier calculation, or confusing stem. Skip immediately during Round 1. Defend your time budget.</span>
          </div>
        </div>
      </div>

      <!-- SECTION 2: INTERACTIVE VISUALIZER — TIME VS ACCURACY CURVE -->
      <div class="visualization-shell" style="background:#ffffff; border:1.5px solid #0F766E; border-radius:16px; padding:24px; margin-bottom:30px; box-shadow:0 8px 24px rgba(15,118,110,0.1);">
        <div class="visualization-header" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
          <div>
            <span style="font-size:11.5px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:3px 10px; border-radius:999px; font-weight:800;">
              TACTICAL SIMULATOR
            </span>
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">Time Invested vs. Accuracy Return</h3>
          </div>
          <span style="font-size:12.5px; color:#64748B; font-weight:700;">Adjust slider to observe point of diminishing returns</span>
        </div>

        <div style="display:grid; grid-template-columns: 1fr; gap:16px; margin-bottom:16px;">
          <canvas id="m7_ch6_canvas" width="800" height="260" style="width:100%; height:260px; display:block; border-radius:12px; background:#0F172A;"></canvas>
          <div id="m7_ch6_info_panel"></div>
        </div>
      </div>

      <!-- SECTION 3: THE ONE-MINUTE RESCUE PROTOCOL -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          2. The One-Minute Rescue Protocol
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
          When working through a challenging question, check your internal clock at exactly <strong>60 seconds</strong>. Ask yourself one decisive tactical question:
        </p>

        <div style="background:#F0FDFA; border:1.5px solid #0F766E; border-radius:12px; padding:18px; margin-bottom:16px;">
          <p style="font-size:16px; font-weight:800; color:#0F766E; margin:0 0 6px;">
            "Is a clear, verifiable mathematical or physiological solution path currently visible to me?"
          </p>
          <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; margin-top:12px;">
            <div style="background:#FFFFFF; border:1px solid #99F6E4; border-radius:8px; padding:12px;">
              <strong style="color:#16A34A; font-size:13px; display:block; margin-bottom:2px;">IF YES (PATH IS CLEAR):</strong>
              <span style="font-size:12.5px; color:#334155;">Invest an additional 30 seconds to execute the final calculation and confirm the result. Total investment ~90s. Profitable.</span>
            </div>
            <div style="background:#FFFFFF; border:1px solid #99F6E4; border-radius:8px; padding:12px;">
              <strong style="color:#DC2626; font-size:13px; display:block; margin-bottom:2px;">IF NO (PATH IS FOGGY / STUCK):</strong>
              <span style="font-size:12.5px; color:#334155;">Execute the One-Minute Rescue immediately! Eliminate any obviously impossible options, flag the question, and MOVE FORWARD to the next item.</span>
            </div>
          </div>
        </div>

        <div style="background:#F8FAFC; border-left:4px solid #D97706; border-radius:0 8px 8px 0; padding:14px 18px;">
          <strong style="color:#D97706; font-size:13px; text-transform:uppercase;">Evidence-Based Answer Modification Protocol:</strong>
          <p style="font-size:13.5px; color:#334155; line-height:1.65; margin:4px 0 0;">
            Psychological test analysis demonstrates that when students randomly change answers during final review due to anxiety, they convert correct answers to incorrect answers in over 65% of cases! <strong>Rule of thumb:</strong> Only change an answer if you discover an undeniable factual error or realize you completely misread a negative operator in the stem. Never change based on vague intuition.
          </p>
        </div>
      </div>

      <!-- SECTION 4: 4 DETAILED WORKED CLINICAL EXAMPLES -->
      <div style="margin-bottom:30px;">
        <h3 style="color:#0F766E; font-size:22px; margin:0 0 16px; display:flex; align-items:center; gap:10px;">
          <span>3. Structured Worked Exam Decision Examples</span>
        </h3>

        <!-- WORKED EXAMPLE 1 -->
        
        <!-- INTERACTIVE WORKED EXAMPLE SELECTOR TABS -->
        <div class="m7-ex-tabs-bar" style="display:flex; gap:8px; margin-bottom:20px; flex-wrap:wrap;">
          
          <button type="button" class="m7-ex-tab active" data-ch="6" data-ex="1" style="background:#0F766E; color:#FFFFFF; border:1.5px solid #0F766E; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 1: Paper Navigation</span>
          </button>
        
          <button type="button" class="m7-ex-tab" data-ch="6" data-ex="2" style="background:#FFFFFF; color:#475569; border:1.5px solid #CBD5E1; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 2: Physics Optimization</span>
          </button>
        
          <button type="button" class="m7-ex-tab" data-ch="6" data-ex="3" style="background:#FFFFFF; color:#475569; border:1.5px solid #CBD5E1; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 3: Noise Filtration</span>
          </button>
        
          <button type="button" class="m7-ex-tab" data-ch="6" data-ex="4" style="background:#FFFFFF; color:#475569; border:1.5px solid #CBD5E1; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 4: Answer Review Decision</span>
          </button>
        
        </div>
    

        <!-- WORKED EXAMPLE 1 PANEL -->
        <div id="m7-ch6-ex1-panel" class="m7-ex-panel" style="display:block;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 1: ROUND 1 SELECTION STRATEGY
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Paper Navigation
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: A candidate opens Section B and encounters two questions: Question 161 is a 3-line direct genetics definition regarding Okazaki fragments. Question 162 is a 12-line circuit problem with 4 resistors, an internal battery resistance, and a switch capacitor requiring differential calculus. How should they triage their time?
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                In NEET, every correct question yields exactly +4 marks, regardless of whether it took 20 seconds or 6 minutes to solve. Incorrect questions penalize -1 mark.
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1 (Value-to-Time Ratio)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Question 161: Expected time = 25 seconds. Accuracy probability = 95%. Expected mark yield = +3.8 marks.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2 (Risk Evaluation)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Question 162: Expected time = 4.5 minutes (270 seconds). High calculation complexity risks arithmetic slips. Accuracy probability = 60%. Expected mark yield = +2.0 marks.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3 (Tactical Decision)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Solve Question 161 immediately (Green). Categorize Question 162 as Red/Yellow. Move forward through the entire paper to collect all high-yield Green questions before allocating surplus time to Question 162.
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                Solve Question 161 immediately in Round 1; flag Question 162 for Round 2. Maximizing total exam score requires treating time as currency and harvesting high-yield questions first.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Solving questions in strict linear numerical order (1, 2, 3...) regardless of difficulty, getting bogged down on Question 15 and running out of time before reaching easy biology questions at the end.
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>In a section where 10 out of 15 questions must be answered, how do you choose? (Answer: Read all 15 stems briefly, select the 10 shortest/most certain items, and ignore the 5 most calculation-heavy questions completely).</div>
            </div>
            

          </div>
        </div>
        

        <!-- WORKED EXAMPLE 2 PANEL -->
        <div id="m7-ch6-ex2-panel" class="m7-ex-panel" style="display:none;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 2: ESTIMATION VS ARITHMETIC
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Physics Optimization
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: Calculate the electrostatic force between two point charges q1 = 1.95 × 10⁻⁶ C and q2 = 3.08 × 10⁻⁶ C separated by r = 0.495 meters in vacuum. The options are: A: 0.22 N, B: 2.21 N, C: 22.1 N, D: 221 N. How do you solve this in under 20 seconds without long decimal multiplication?
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Coulomb's Law: F = (k × q1 × q2) / r².<br>
              k = 8.99 × 10⁹ N·m²/C² ≈ 9 × 10⁹.<br>
              Options differ by orders of magnitude (10x factors: 0.22 vs 2.21 vs 22.1 vs 221).
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1 (Scan Options First)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Notice that the options have the exact same significant figures (2.2) but differ purely by exponents of 10! You do NOT need exact decimal arithmetic.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2 (Round Numbers Generously)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                q1 ≈ 2.0 × 10⁻⁶ C; q2 ≈ 3.0 × 10⁻⁶ C; r ≈ 0.50 m (so r² ≈ 0.25 m² = 1/4 m²).
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3 (Mental Power-of-Ten Estimation)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                F ≈ [9 × 10⁹ × 2 × 10⁻⁶ × 3 × 10⁻⁶] / 0.25 = [54 × 10⁻³] / (1/4) = 54 × 4 × 10⁻³ = 216 × 10⁻³ = <strong>0.216 N ≈ 0.22 N</strong>.
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                Option A (0.22 N) is unambiguously correct. By inspecting the options and using order-of-magnitude rounding, the problem is solved in 15 seconds with zero arithmetic stress.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Writing out 8.987 × 1.95 × 3.08 / (0.495)² longhand on scratch paper, spending 3 minutes and making an arithmetic division error.
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>When are you forced to use precise arithmetic? (Answer: Only when options are closely spaced, e.g. 2.15 N vs 2.21 N vs 2.28 N).</div>
            </div>
            

          </div>
        </div>
        

        <!-- WORKED EXAMPLE 3 PANEL -->
        <div id="m7-ch6-ex3-panel" class="m7-ex-panel" style="display:none;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 3: PARSING COMPLEX STEMS
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Noise Filtration
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: A 62-year-old retired carpenter with a 30-pack-year smoking history presents to the pulmonary clinic complaining of exertional dyspnea and productive morning cough. Physical examination reveals barrel chest and hyper-resonant lung fields. Spirometry demonstrates FEV1/FVC = 0.55. Which of the following is the primary histological lesion responsible for the irreversible airflow limitation?
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Patient has COPD / emphysema (smoking history, barrel chest, obstructive spirometry FEV1/FVC < 0.70).
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1 (Filter Clinical Narrative)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                "Retired carpenter", "morning cough", and "hyper-resonant fields" are contextual clinical descriptors. The single essential diagnostic signal is: <em>Emphysema / irreversible airflow limitation</em>.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2 (Identify Target Biological Question)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                "What is the primary histological lesion in emphysema?"
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3 (Recall Cellular Pathology)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Cigarette oxidants recruit alveolar macrophages and neutrophils, which secrete excess elastase and matrix metalloproteinases, destroying alveolar elastin walls and alveolar attachments that hold small airways open.
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                Enzymatic destruction of elastic fibers in alveolar septal walls resulting in loss of radial traction and permanent enlargement of airspaces distal to terminal bronchioles.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Panicking over the clinical vignette style and thinking this is a medical residency question. In reality, it is a straightforward NCERT biology question about alveolar histology wrapped in a clinical patient wrapper.
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>What genetic enzyme deficiency causes premature panacinar emphysema in non-smokers? (Answer: Alpha-1 Antitrypsin deficiency, leaving neutrophil elastase unopposed).</div>
            </div>
            

          </div>
        </div>
        

        <!-- WORKED EXAMPLE 4 PANEL -->
        <div id="m7-ch6-ex4-panel" class="m7-ex-panel" style="display:none;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 4: FINAL REVIEW PROTOCOL
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Answer Review Decision
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: With 5 minutes remaining, a student reviews Question 42: "Which hormone stimulates gluconeogenesis in hepatocytes during prolonged fasting?" They previously marked Cortisol. They suddenly feel anxious and consider changing their answer to Insulin. How should they evaluate this decision?
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Insulin is an anabolic fed-state hormone that promotes glycogen synthesis and glycolysis, suppressing gluconeogenesis.<br>
              Cortisol is a glucocorticoid counter-regulatory hormone that upregulates PEPCK and stimulates hepatic gluconeogenesis.
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1 (Check for Evidence)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Does the student possess clear, newly discovered factual evidence that Cortisol is incorrect? No—their hesitation is driven by panic and fatigue.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2 (Scientific Verification)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Review insulin's physiological definition: Insulin LOWERS blood glucose by stimulating GLUT-4 translocation into skeletal muscle and adipose. It strongly inhibits gluconeogenesis.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3 (Protocol Execution)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Changing Cortisol to Insulin would transform a completely correct answer (+4) into an unforced negative blunder (-1), a net 5-mark disaster. The Answer Modification Protocol forbids altering an answer without rigorous, objective proof.
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                KEEP the original answer (Cortisol). Never modify an answer in the final review period unless you can write down an explicit physical or biochemical contradiction proving your first choice was wrong.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Confusing end-of-exam fatigue with "new intuition" and impulsively altering 4 to 6 answers in the final 5 minutes, severely dropping their final score.
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>Which other counter-regulatory hormones stimulate gluconeogenesis alongside cortisol? (Answer: Glucagon and epinephrine).</div>
            </div>
            

          </div>
        </div>
        
      </div>

      <!-- SECTION 5: GUIDED PRACTICE WITH PROGRESSIVE HINTS -->
      <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:24px; margin-bottom:28px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <span style="font-size:12px; color:#166534; background:#DCFCE7; border:1px solid #BBF7D0; padding:4px 12px; border-radius:999px; font-weight:800;">
            GUIDED PRACTICE STRATEGY
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:700;">Progressive Hint System</span>
        </div>

        <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
          Practice Case: The 3-Hour Exam Pacing Protocol
        </h4>
        <p style="font-size:14px; color:#334155; line-height:1.7; margin:0 0 14px;">
          A student wants to establish a bulletproof round-based pacing strategy for the 200-minute NEET exam (Biology, Chemistry, Physics). Design a 3-round protocol specifying time budgets for Round 1 (Harvesting Greens), Round 2 (Solving Yellows), and Round 3 (OMR Bubble Audit & Red Review).
        </p>

        <!-- Progressive Hints -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
          <button type="button" id="btn-m7-ch6-hint1" class="m7-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 1: Round 1 Time Allocation</button>
          <button type="button" id="btn-m7-ch6-hint2" class="m7-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 2: Round 2 Problem Selection</button>
          <button type="button" id="btn-m7-ch6-hint-sol" class="m7-hint-btn" style="background:#12355B; color:#FFFFFF; border:none; border-radius:8px; padding:8px 16px; font-size:12.5px; font-weight:700; cursor:pointer;">Reveal Complete Solution</button>
        </div>

        <div id="m7-ch6-hint-panel" style="display:none; background:#F0FDFA; border:1.5px solid #0F766E; border-radius:10px; padding:16px; animation:fadeIn 0.2s ease;"></div>
      </div>

      <!-- SECTION 6: 2 INTERACTIVE CHALLENGES -->
      <div style="margin-bottom:30px;">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          4. Exam Strategy Challenges
        </h3>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:18px;">
          <!-- CHALLENGE 1 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 1</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Triage Question Tier</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              You encounter a question requiring calculation of moment of inertia for an asymmetric solid using triple integration. Which tier should you assign?
            </p>
            <div style="display:flex; gap:8px;">
              <button type="button" class="m7-ch6-c1-btn" data-tier="green" style="flex:1; background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; border-radius:6px; padding:8px; font-size:12.5px; font-weight:700; cursor:pointer;">Green (Solve Now)</button>
              <button type="button" class="m7-ch6-c1-btn" data-tier="red" style="flex:1; background:#DC2626; color:#ffffff; border:none; border-radius:6px; padding:8px; font-size:12.5px; font-weight:700; cursor:pointer;">Red (Skip / Sunk Cost)</button>
            </div>
            <div id="m7-ch6-c1-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
          </div>

          <!-- CHALLENGE 2 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 2</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">60-Second Tactical Decision</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              You have spent 60 seconds reading and attempting a chemistry thermodynamics problem, but realize you cannot remember the formula for non-ideal entropy of mixing. What should you do?
            </p>
            <div style="display:flex; flex-direction:column; gap:6px;">
              <button type="button" class="m7-ch6-c2-btn" data-ans="rescue" style="background:#F0FDFA; border:1px solid #0F766E; color:#0F766E; border-radius:6px; padding:8px 10px; font-size:12.5px; font-weight:700; text-align:left; cursor:pointer;">
                Deploy One-Minute Rescue: Flag, leave blank, and move immediately to next question
              </button>
              <button type="button" class="m7-ch6-c2-btn" data-ans="persist" style="background:#F8FAFC; border:1px solid #CBD5E1; color:#334155; border-radius:6px; padding:8px 10px; font-size:12.5px; font-weight:700; text-align:left; cursor:pointer;">
                Spend 5 minutes trying to re-derive the formula from scratch
              </button>
            </div>
            <div id="m7-ch6-c2-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
          </div>
        </div>
      </div>

      <!-- SECTION 7: 4-QUESTION KNOWLEDGE CHECK -->
      <div style="background:#ffffff; border:1.5px solid #0F766E; border-radius:16px; padding:26px; margin-bottom:30px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <div>
            <span style="font-size:12px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:4px 12px; border-radius:999px; font-weight:850;">
              CHAPTER ASSESSMENT
            </span>
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">Knowledge Check: Future NEET Strategy Lab</h3>
          </div>
          <span style="font-size:12px; color:#64748B; font-weight:700;">4 Questions • Pass Mark: 75%</span>
        </div>

        <form id="form-neet-m7-ch6-quiz" class="neet-quiz-form" onsubmit="return false;">
          
          <!-- Q1 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              1. What is the tactical purpose of the 3-Tier Question Triage protocol (Green, Yellow, Red) during Round 1?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch6_q1" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. To ensure the student writes their exam roll number on every page.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch6_q1" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. To harvest high-certainty Green marks rapidly, building psychological momentum and securing foundational score before tackling moderate Yellow items.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch6_q1" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. To mark all physics questions as Red and never attempt any physics.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch6_q1" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. To prove that all multiple-choice questions have equal difficulty.</span>
              </label>
            </div>
            <div id="m7-ch6-q1-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q2 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              2. How does the "Sunk-Cost Fallacy" damage a candidate's competitive examination score?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch6_q2" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. It forces the candidate to pay higher application fees.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch6_q2" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. It causes pencils to wear down faster on the answer sheet.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch6_q2" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. The candidate spends excessive minutes defending time already invested in a stuck problem, depriving remaining accessible questions of needed time.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch6_q2" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. It automatically disqualifies the candidate from biology sections.</span>
              </label>
            </div>
            <div id="m7-ch6-q2-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q3 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              3. Under the One-Minute Rescue protocol, what action should you take if no clear solution path is visible after 60 seconds?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch6_q3" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Flag the question, eliminate impossible options if obvious, and immediately move forward to preserve time.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch6_q3" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Put your head on the desk and take a 20-minute nap.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch6_q3" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Guess option B immediately without reading.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch6_q3" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Tear the question paper in half.</span>
              </label>
            </div>
            <div id="m7-ch6-q3-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q4 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              4. When reviewing flagged answers during the final 10 minutes of an examination, what is the scientifically proven rule regarding changing answers?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch6_q4" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Always change every flagged answer to Option C.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch6_q4" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Change answers whenever you feel nervous about your total score.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch6_q4" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Randomly alternate between options A and D.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch6_q4" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Only modify an answer if you identify an explicit factual contradiction, misread operator, or concrete arithmetic slip. Never change based on vague second-guessing.</span>
              </label>
            </div>
            <div id="m7-ch6-q4-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
            <button type="button" id="btn-submit-m7-ch6-quiz" class="btn-submit-m7-quiz" data-ch="6" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 28px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
              Submit Chapter 6 Assessment
            </button>
            <div id="m7-ch6-quiz-score-badge" style="display:none; font-size:14px; font-weight:800; padding:6px 16px; border-radius:999px;"></div>
          </div>
        </form>
      </div>

      <!-- SECTION 8: SUMMARY & COMPLETION -->
      <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:16px; padding:26px; margin-bottom:30px;">
        <h4 style="font-size:18px; color:#0F766E; margin:0 0 10px;">Chapter 6 Summary: What You Have Mastered</h4>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; margin-bottom:18px;">
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Deployed the 3-Tier Question Triage (Green/Yellow/Red) for paper navigation.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Analyzed the Time vs Accuracy trade-off curve and escaped the Sunk-Cost Fallacy.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Executed the One-Minute Rescue protocol to defend exam time budgets.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Applied evidence-based criteria to review and prevent answer modification errors.
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <span style="font-size:13px; color:#115E59; font-weight:700;">Record verified progress in your student profile:</span>
          <button type="button" id="btn-complete-neet-m7-ch6" class="btn-complete-neet-m7-ch" data-ch="6" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
            Complete Chapter 6 & Return to Overview
          </button>
        </div>
      </div>

    </div>
  `;
};


// ================= SECTION 8: CHAPTER 7 TEXTBOOK & EXAMPLES ================


window.renderNEETM7Chapter7 = function() {
  return `
    <div class="neet-chapter-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 20px;">
      
      <!-- HERO HEADER -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #0D9488 50%, #1E40AF 100%); border-radius:20px; padding:36px 32px; color:#ffffff; margin-bottom:30px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:5px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.5px; margin-bottom:12px;">
          <span>MODULE 7 • CHAPTER 7 • CAPSTONE</span>
        </div>
        <h1 style="font-size:30px; font-weight:900; margin:0 0 10px; line-height:1.25; color:#FFFFFF !important;">
          BECOMING A SCIENTIFIC THINKER
        </h1>
        <p style="font-size:16px; font-weight:700; color:#CCFBF1; margin:0 0 8px;">Evidence, Reasoning & Medical Thinking</p>
        <p style="font-size:15px; line-height:1.7; max-width:840px; margin:0; opacity:0.95; color:#E8F7F3;">
          The culmination of NEET Foundation learning. Connect biology, chemistry, physics, and clinical inquiry into an integrated scientific mindset. Master falsifiable hypotheses, experimental controls, sampling bias detection, and cautious evidence-based medical conclusions.
        </p>
      </div>

      <!-- SECTION 1: CORE FOUNDATIONS OF SCIENTIFIC INQUIRY -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 12px; display:flex; align-items:center; gap:10px;">
          <span>1. The Core Architecture of Scientific Inquiry</span>
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
          In competitive medical training, being a "scientific thinker" is not an abstract personality trait. It is a precise intellectual discipline defined by nine rigorous methodological concepts:
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-top:16px;">
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:8px; padding:12px;">
            <strong style="color:#0F766E; font-size:12.5px; text-transform:uppercase;">1. Empirical Observation:</strong>
            <span style="font-size:12.5px; color:#334155; display:block; margin-top:2px;">Objective, verifiable recording of natural phenomena using calibrated instruments without premature speculation.</span>
          </div>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:8px; padding:12px;">
            <strong style="color:#0F766E; font-size:12.5px; text-transform:uppercase;">2. Verifiable Evidence:</strong>
            <span style="font-size:12.5px; color:#334155; display:block; margin-top:2px;">Replicable measurements, biochemical assays, or clinical trial data that substantiate or refute a claim.</span>
          </div>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:8px; padding:12px;">
            <strong style="color:#0F766E; font-size:12.5px; text-transform:uppercase;">3. Falsifiable Hypothesis:</strong>
            <span style="font-size:12.5px; color:#334155; display:block; margin-top:2px;">A proposed mechanistic explanation that makes specific, testable predictions capable of being proven false.</span>
          </div>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:8px; padding:12px;">
            <strong style="color:#0284C7; font-size:12.5px; text-transform:uppercase;">4. Controlled Variables:</strong>
            <span style="font-size:12.5px; color:#334155; display:block; margin-top:2px;">Maintaining temperature, pH, pressure, and ionic strength strictly constant so only the independent factor changes.</span>
          </div>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:8px; padding:12px;">
            <strong style="color:#0284C7; font-size:12.5px; text-transform:uppercase;">5. Positive & Negative Controls:</strong>
            <span style="font-size:12.5px; color:#334155; display:block; margin-top:2px;">A negative control verifies baseline response without treatment; a positive control proves the assay can detect a known signal.</span>
          </div>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:8px; padding:12px;">
            <strong style="color:#0284C7; font-size:12.5px; text-transform:uppercase;">6. Correlation vs. Causation:</strong>
            <span style="font-size:12.5px; color:#334155; display:block; margin-top:2px;">Two variables rising together indicates statistical association; causation requires isolated mechanistic proof.</span>
          </div>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:8px; padding:12px;">
            <strong style="color:#D97706; font-size:12.5px; text-transform:uppercase;">7. Replicability & Sample Size:</strong>
            <span style="font-size:12.5px; color:#334155; display:block; margin-top:2px;">Results must be independently reproducible across distinct cohorts with adequate statistical power (n).</span>
          </div>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:8px; padding:12px;">
            <strong style="color:#D97706; font-size:12.5px; text-transform:uppercase;">8. Selection & Attrition Bias:</strong>
            <span style="font-size:12.5px; color:#334155; display:block; margin-top:2px;">Non-random patient recruitment or dropout rates distort dataset reality, producing false clinical conclusions.</span>
          </div>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:8px; padding:12px;">
            <strong style="color:#D97706; font-size:12.5px; text-transform:uppercase;">9. Epistemic Uncertainty:</strong>
            <span style="font-size:12.5px; color:#334155; display:block; margin-top:2px;">Recognizing the limitations, boundary conditions, and residual margins of error in any scientific model.</span>
          </div>
        </div>
      </div>

      <!-- SECTION 2: INTERACTIVE VISUALIZER — EVIDENCE CHAIN LAB -->
      <div class="visualization-shell" style="background:#ffffff; border:1.5px solid #0F766E; border-radius:16px; padding:24px; margin-bottom:30px; box-shadow:0 8px 24px rgba(15,118,110,0.1);">
        <div class="visualization-header" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
          <div>
            <span style="font-size:11.5px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:3px 10px; border-radius:999px; font-weight:800;">
              SCIENTIFIC REASONING LABORATORY
            </span>
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">The Evidence Chain: Deconstructing Medical Claims</h3>
          </div>
          <span style="font-size:12.5px; color:#64748B; font-weight:700;">Click blocks to trace claim to scientific proof</span>
        </div>

        <div style="display:grid; grid-template-columns: 1fr; gap:16px; margin-bottom:16px;">
          <canvas id="m7_ch7_canvas" width="800" height="260" style="width:100%; height:260px; display:block; border-radius:12px; background:#0F172A;"></canvas>
          <div id="m7_ch7_info_panel"></div>
        </div>
      </div>

      <!-- SECTION 3: EXPERIMENTAL DESIGN WORKBENCH -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          2. The Experimental Design Architecture
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
          Consider the fundamental question: <em>"Does light intensity alter the photosynthetic oxygen evolution rate in aquatic Elodea plants?"</em> Notice how a scientist designs the experiment:
        </p>

        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap:14px; margin-bottom:16px;">
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">Independent Variable:</strong>
            <p style="font-size:13.5px; color:#115E59; margin:4px 0 0; font-weight:600;">Distance from LED light source (20 cm, 40 cm, 60 cm, 80 cm, 100 cm) giving varying lux levels.</p>
          </div>
          <div style="background:#F0F9FF; border:1px solid #BAE6FD; border-radius:10px; padding:14px;">
            <strong style="color:#0284C7; font-size:12px; text-transform:uppercase;">Dependent Variable:</strong>
            <p style="font-size:13.5px; color:#0369A1; margin:4px 0 0; font-weight:600;">Volume of O2 gas collected in calibrated micro-burette per 10 minutes (mL/min).</p>
          </div>
          <div style="background:#FEF3C7; border:1px solid #FDE68A; border-radius:10px; padding:14px;">
            <strong style="color:#D97706; font-size:12px; text-transform:uppercase;">Controlled Constants:</strong>
            <p style="font-size:13.5px; color:#92400E; margin:4px 0 0; font-weight:600;">Water bath temperature (22°C via heat shield), dissolved [NaHCO3] (0.2% CO2 source), Elodea wet mass (5.0 g).</p>
          </div>
          <div style="background:#F5F3FF; border:1px solid #DDD6FE; border-radius:10px; padding:14px;">
            <strong style="color:#7C3AED; font-size:12px; text-transform:uppercase;">Negative Control:</strong>
            <p style="font-size:13.5px; color:#5B21B6; margin:4px 0 0; font-weight:600;">Elodea in complete darkness (0 lux). O2 evolution should be zero or negative (cellular respiration uptake).</p>
          </div>
        </div>
      </div>

      <!-- SECTION 4: 4 DETAILED WORKED CLINICAL EXAMPLES -->
      <div style="margin-bottom:30px;">
        <h3 style="color:#0F766E; font-size:22px; margin:0 0 16px; display:flex; align-items:center; gap:10px;">
          <span>3. Structured Worked Scientific Thinking Examples</span>
        </h3>

        <!-- WORKED EXAMPLE 1 -->
        
        <!-- INTERACTIVE WORKED EXAMPLE SELECTOR TABS -->
        <div class="m7-ex-tabs-bar" style="display:flex; gap:8px; margin-bottom:20px; flex-wrap:wrap;">
          
          <button type="button" class="m7-ex-tab active" data-ch="7" data-ex="1" style="background:#0F766E; color:#FFFFFF; border:1.5px solid #0F766E; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 1: Correlation vs Causation</span>
          </button>
        
          <button type="button" class="m7-ex-tab" data-ch="7" data-ex="2" style="background:#FFFFFF; color:#475569; border:1.5px solid #CBD5E1; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 2: Diagnostic Assays</span>
          </button>
        
          <button type="button" class="m7-ex-tab" data-ch="7" data-ex="3" style="background:#FFFFFF; color:#475569; border:1.5px solid #CBD5E1; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 3: Sampling Integrity</span>
          </button>
        
          <button type="button" class="m7-ex-tab" data-ch="7" data-ex="4" style="background:#FFFFFF; color:#475569; border:1.5px solid #CBD5E1; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s ease; display:inline-flex; align-items:center; gap:6px;">
            <span>Example 4: Bayesian Diagnostic Accuracy</span>
          </button>
        
        </div>
    

        <!-- WORKED EXAMPLE 1 PANEL -->
        <div id="m7-ch7-ex1-panel" class="m7-ex-panel" style="display:block;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 1: SCIENTIFIC INQUIRY
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Correlation vs Causation
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: An observational study tracking 10,000 adults reports that individuals who regularly drink green tea have a 30% lower incidence of coronary artery disease. Can a physician conclude that green tea directly prevents atherosclerosis?
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Study design: Observational cohort survey. Outcome: Significant statistical association between green tea consumption and lower cardiac events.
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1 (Identify Study Design)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Observational studies record natural consumer habits. They do not randomize treatments and do not blind participants.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2 (Identify Confounding Variables)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Adults who regularly drink green tea often engage in healthier lifestyle behaviors: lower smoking rates, higher dietary fiber intake, regular aerobic exercise, and lower body mass index. These unmeasured factors are powerful confounders.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3 (Apply Causation Criteria)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Hill's criteria for causation require biological gradient, temporality, and experiment. While tea polyphenols (EGCG) show antioxidant properties in vitro, an observational survey cannot prove that green tea was the causal mechanism.
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                No, a physician cannot conclude direct causation. The study demonstrates statistical correlation, which may be explained by healthy-user confounding variables. Proving causation requires double-blind randomized clinical trials.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Confusing statistical significance (p < 0.05) with biological causation. A tiny p-value proves an association is unlikely due to random chance, but does NOT prove causation.
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>What experiment would prove causation? (Answer: A double-blind RCT randomizing 5,000 adults to receive green tea extract vs matching placebo for 5 years while monitoring coronary events).</div>
            </div>
            

          </div>
        </div>
        

        <!-- WORKED EXAMPLE 2 PANEL -->
        <div id="m7-ch7-ex2-panel" class="m7-ex-panel" style="display:none;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 2: EXPERIMENTAL CONTROL DESIGN
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Diagnostic Assays
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: A laboratory develops an ELISA antibody assay to detect dengue NS1 viral antigen in serum. Why must every microplate batch run include both a validated positive control and a negative control?
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                ELISA relies on enzyme-conjugated antibodies that bind antigen, followed by chromogenic substrate addition to yield a spectrophotometric optical density (OD) signal.
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1 (Negative Control Role)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Serum lacking dengue NS1 is processed. If the negative control produces color (high OD), it reveals non-specific antibody cross-binding or defective plate washing. This prevents <strong>false positive</strong> patient misdiagnoses.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2 (Positive Control Role)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Serum with a known concentration of purified NS1 is tested. If the positive control fails to produce color (low OD), it proves that enzyme reagents expired or were denatured. This prevents <strong>false negative</strong> misses.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3 (Quality Threshold)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Patient results are only validated if negative control OD < 0.10 and positive control OD > 1.50.
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                Negative controls guard against false-positive artifactual binding, while positive controls verify reagent enzymatic activity and assay sensitivity, ensuring clinical diagnostic validity.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Thinking controls are only needed during initial test development. Controls must be included in every single clinical run to catch daily laboratory batch variations.
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>In PCR tests for infectious pathogens, what does a positive result in the negative water control indicate? (Answer: Amplicon contamination of the laboratory bench/pipettes; all patient results in that batch must be discarded).</div>
            </div>
            

          </div>
        </div>
        

        <!-- WORKED EXAMPLE 3 PANEL -->
        <div id="m7-ch7-ex3-panel" class="m7-ex-panel" style="display:none;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 3: DETECTING SELECTION BIAS
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Sampling Integrity
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: A research team recruits 500 hospital in-patients admitted to the cardiology ward to investigate the prevalence of hypertension in the city. Why does this sampling method produce Berkson's selection bias?
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Target population: The general urban community (healthy and sick individuals).<br>
              Sample frame: In-patients admitted to tertiary hospital cardiology wards.
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1 (Evaluate Sampling Frame)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Hospitalized cardiology patients have severe vascular morbidity, advanced age, and acute symptoms that prompted admission.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2 (Identify Non-Representation)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Healthy, asymptomatic, younger urban residents who never visit tertiary hospitals are completely excluded from the sample.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3 (Detect Systematic Error)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                The hospital cohort exhibits a massive artificial inflation of hypertension prevalence (e.g. 75%), which cannot be generalized to the true city population (e.g. 24%). This systematic distortion is <strong>Berkson's bias (hospital selection bias)</strong>.
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                The study suffers from Berkson's selection bias because hospitalized patients have systematically higher disease rates than the general public. Valid population conclusions require randomized community stratified sampling.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Believing that increasing the sample size to 5,000 hospital patients fixes the problem. Increasing sample size in a biased sample merely produces a more precisely incorrect estimate!
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>What is attrition bias in longitudinal clinical trials? (Answer: Systematic dropout of patients due to severe adverse drug side effects, making the remaining cohort appear artificially healthier).</div>
            </div>
            

          </div>
        </div>
        

        <!-- WORKED EXAMPLE 4 PANEL -->
        <div id="m7-ch7-ex4-panel" class="m7-ex-panel" style="display:none;">
          <div class="neet-worked-example-card neet-worked-ex-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:26px 28px; margin-bottom:20px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
              <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                WORKED CLINICAL EXAMPLE 4: DIAGNOSTIC EVIDENCE SYNTHESIS
              </span>
              <span style="font-size:12.5px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
                Bayesian Diagnostic Accuracy
              </span>
            </div>

            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px; line-height:1.45;">
              QUESTION / SCENARIO: A rapid blood test for a rare viral infection has 95% sensitivity and 95% specificity. In a population of 10,000 individuals where disease prevalence is 1.0% (100 infected, 9,900 healthy), what is the Positive Predictive Value (PPV)—the probability that a patient testing positive truly has the disease?
            </h4>

            
            <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:14px 18px; margin-bottom:16px;">
              <div style="font-size:11.5px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:6px;">
                Parameters & Clinical Givens
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                Total = 10,000. True Diseased = 100. True Healthy = 9,900.<br>
              Sensitivity = 95% (detects 95% of diseased).<br>
              Specificity = 95% (detects 95% of healthy; 5% false positive rate).
              </div>
            </div>
            

            

            <!-- Step-by-Step Structured Solution -->
            <div style="margin-bottom:8px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
                Step-by-Step Scientific Progression
              </div>
              
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
            
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 1 (True Positives, TP)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                95% of 100 infected individuals test positive = <strong>95 True Positives</strong>.
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 2 (False Positives, FP)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                5% of 9,900 healthy individuals test positive = 0.05 × 9,900 = <strong>495 False Positives</strong>!
              </div>
            </div>
        
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; box-shadow:0 2px 6px rgba(0,0,0,0.02);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                  Step 3 (Calculate Positive Predictive Value)
                </span>
              </div>
              <div style="font-size:13.5px; color:#334155; line-height:1.65;">
                PPV = TP / (TP + FP) = 95 / (95 + 495) = 95 / 590 = <strong>0.161 = 16.1%</strong>!
              </div>
            </div>
        
          </div>
    
            </div>

            <!-- Authoritative Answer / Conclusion -->
            <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
              <strong style="color:#166534; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">
                Authoritative Conclusion & Scientific Rationale:
              </strong>
              <div style="font-size:13.5px; color:#14532D; line-height:1.65; font-weight:600;">
                The Positive Predictive Value is only 16.1%. Despite a test with 95% sensitivity and 95% specificity, over 83% of positive results in a low-prevalence screening setting are FALSE POSITIVES. Clinicians must confirm positive screenings with high-specificity confirmatory diagnostics.
              </div>
            </div>

            <!-- Common Student Mistake / Trap -->
            <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#991B1B; margin-bottom:12px;">
              <strong style="color:#B91C1C; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">
                NEET Exam Pitfall / Common Trap:
              </strong>
              <div style="line-height:1.55;">
                Assuming that a 95% sensitive and 95% specific test means a positive result is 95% accurate. In low-prevalence diseases, false positives from the large healthy population massively overwhelm true positives.
              </div>
            </div>

            
            <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px; font-size:13px; color:#1E40AF; margin-top:10px;">
              <strong style="color:#1D4ED8; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:3px;">Clinical Transfer & Knowledge Application:</strong>
              <div>What happens to PPV if the same test is applied to a high-risk hospital ward where prevalence is 50%? (Answer: PPV jumps to 95/100 = 95.0%).</div>
            </div>
            

          </div>
        </div>
        
      </div>

      <!-- SECTION 5: GUIDED PRACTICE WITH PROGRESSIVE HINTS -->
      <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:24px; margin-bottom:28px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <span style="font-size:12px; color:#166534; background:#DCFCE7; border:1px solid #BBF7D0; padding:4px 12px; border-radius:999px; font-weight:800;">
            GUIDED PRACTICE CASE
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:700;">Progressive Hint System</span>
        </div>

        <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
          Practice Case: Formulating a Falsifiable Pharmacological Hypothesis
        </h4>
        <p style="font-size:14px; color:#334155; line-height:1.7; margin:0 0 14px;">
          A pharmaceutical laboratory synthesizes a synthetic molecule, Compound M-7. The team hypothesizes that M-7 acts as a competitive antagonist of human beta-1 adrenergic receptors in cardiac ventricular myocytes. Design the in vitro binding and functional assay protocol to rigorously test and potentially falsify this hypothesis.
        </p>

        <!-- Progressive Hints -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
          <button type="button" id="btn-m7-ch7-hint1" class="m7-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 1: Agonist Concentration-Response Curve</button>
          <button type="button" id="btn-m7-ch7-hint2" class="m7-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 2: Parallel Rightward Shift vs Emax</button>
          <button type="button" id="btn-m7-ch7-hint-sol" class="m7-hint-btn" style="background:#12355B; color:#FFFFFF; border:none; border-radius:8px; padding:8px 16px; font-size:12.5px; font-weight:700; cursor:pointer;">Reveal Complete Solution</button>
        </div>

        <div id="m7-ch7-hint-panel" style="display:none; background:#F0FDFA; border:1.5px solid #0F766E; border-radius:10px; padding:16px; animation:fadeIn 0.2s ease;"></div>
      </div>

      <!-- SECTION 6: 2 INTERACTIVE CHALLENGES -->
      <div style="margin-bottom:30px;">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          4. Scientific Thinking Challenges
        </h3>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:18px;">
          <!-- CHALLENGE 1 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 1</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Falsifiable Scientific Hypothesis</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              Which statement represents a genuine, empirically falsifiable scientific hypothesis?
            </p>
            <div style="display:flex; gap:8px;">
              <button type="button" class="m7-ch7-c1-btn" data-type="falsifiable" style="flex:1; background:#0F766E; color:#ffffff; border:none; border-radius:6px; padding:8px; font-size:12.5px; font-weight:700; cursor:pointer;">
                Inhibiting Na+/K+ ATPase elevates intracellular calcium via Na+/Ca2+ exchange
              </button>
              <button type="button" class="m7-ch7-c1-btn" data-type="unfalsifiable" style="flex:1; background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; border-radius:6px; padding:8px; font-size:12.5px; font-weight:700; cursor:pointer;">
                The human cardiovascular system is governed by invisible unmeasurable energy
              </button>
            </div>
            <div id="m7-ch7-c1-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
          </div>

          <!-- CHALLENGE 2 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 2</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Negative Control Identification</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              In an experiment measuring antibiotic killing of Staphylococcus aureus, what serves as the negative control?
            </p>
            <div style="display:flex; flex-direction:column; gap:6px;">
              <button type="button" class="m7-ch7-c2-btn" data-ans="neg" style="background:#F0FDFA; border:1px solid #0F766E; color:#0F766E; border-radius:6px; padding:8px 10px; font-size:12.5px; font-weight:700; text-align:left; cursor:pointer;">
                Bacterial culture treated with sterile saline solvent containing zero antibiotic
              </button>
              <button type="button" class="m7-ch7-c2-btn" data-ans="pos" style="background:#F8FAFC; border:1px solid #CBD5E1; color:#334155; border-radius:6px; padding:8px 10px; font-size:12.5px; font-weight:700; text-align:left; cursor:pointer;">
                Bacterial culture treated with high-dose penicillin
              </button>
            </div>
            <div id="m7-ch7-c2-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
          </div>
        </div>
      </div>

      <!-- SECTION 7: 4-QUESTION KNOWLEDGE CHECK -->
      <div style="background:#ffffff; border:1.5px solid #0F766E; border-radius:16px; padding:26px; margin-bottom:30px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <div>
            <span style="font-size:12px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:4px 12px; border-radius:999px; font-weight:850;">
              CAPSTONE ASSESSMENT
            </span>
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">Knowledge Check: Becoming a Scientific Thinker</h3>
          </div>
          <span style="font-size:12px; color:#64748B; font-weight:700;">4 Questions • Pass Mark: 75%</span>
        </div>

        <form id="form-neet-m7-ch7-quiz" class="neet-quiz-form" onsubmit="return false;">
          
          <!-- Q1 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              1. What is the fundamental scientific requirement of an acceptable biological hypothesis?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch7_q1" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. It must make specific, empirically falsifiable predictions under controlled experimental conditions.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch7_q1" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. It must be endorsed by popular consensus on social media platforms.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch7_q1" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. It must promise a 100% cure for a human disease within 30 days.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch7_q1" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. It must avoid using any mathematical numbers.</span>
              </label>
            </div>
            <div id="m7-ch7-q1-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q2 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              2. In experimental science, what complementary roles are served by positive and negative controls?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch7_q2" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Negative controls generate bonus points on examinations.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch7_q2" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Positive controls are only run when experiments fail.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch7_q2" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. A negative control establishes the baseline response without active agent to prevent false positives; a positive control proves the assay is functioning to prevent false negatives.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch7_q2" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Controls are purely decorative additions to laboratory benches.</span>
              </label>
            </div>
            <div id="m7-ch7-q2-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q3 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              3. Why does non-random cohort recruitment (sampling bias) invalidate clinical research conclusions?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch7_q3" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. It causes laboratory computers to run out of electrical memory.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch7_q3" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Non-random sampling selects a skewed subset of the population, generating spurious associations that fail to replicate in general populations.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch7_q3" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. It changes the atomic mass of carbon from 12 to 14.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch7_q3" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. It makes the test paper unreadable by optical scanners.</span>
              </label>
            </div>
            <div id="m7-ch7-q3-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q4 -->
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:700; font-size:14.5px; color:#0F172A; margin-bottom:10px;">
              4. In clinical diagnostic evidence synthesis, why can a test with 95% sensitivity and 95% specificity still yield more false positives than true positives?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              <label class="m7-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch7_q4" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Because the test reagents expire within 5 seconds of opening.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch7_q4" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Because laboratory technicians make intentional errors on 50% of samples.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch7_q4" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Because sensitivity is only applicable to pediatric patients.</span>
              </label>
              <label class="m7-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m7_ch7_q4" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. In low-prevalence screening populations, the 5% false-positive fraction of the massive healthy cohort numerically exceeds the 95% true-positive fraction of the small diseased cohort.</span>
              </label>
            </div>
            <div id="m7-ch7-q4-fb" class="m7-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
            <button type="button" id="btn-submit-m7-ch7-quiz" class="btn-submit-m7-quiz" data-ch="7" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 28px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
              Submit Chapter 7 Assessment
            </button>
            <div id="m7-ch7-quiz-score-badge" style="display:none; font-size:14px; font-weight:800; padding:6px 16px; border-radius:999px;"></div>
          </div>
        </form>
      </div>

      <!-- SECTION 8: SUMMARY & COMPLETION -->
      <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:16px; padding:26px; margin-bottom:30px;">
        <h4 style="font-size:18px; color:#0F766E; margin:0 0 10px;">Chapter 7 Summary: What You Have Mastered</h4>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; margin-bottom:18px;">
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Formulated falsifiable hypotheses and differentiated observation from causation.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Constructed positive and negative controls for biological and diagnostic assays.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Detected sampling, selection, and Berkson's bias in observational medical research.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Synthesized diagnostic sensitivity, specificity, and Bayesian predictive values.
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <span style="font-size:13px; color:#115E59; font-weight:700;">Record verified progress in your student profile:</span>
          <button type="button" id="btn-complete-neet-m7-ch7" class="btn-complete-neet-m7-ch" data-ch="7" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
            Complete Chapter 7 & Return to Overview
          </button>
        </div>
      </div>

    </div>
  `;
};


// ================= SECTION 9: CORE RUNTIME, ROUTING & DISPATCHER ================


// =========================================================================
// NEET FOUNDATION MODULE 7: CORE ROUTING, BIG MODULE MOCK & EVENT DELEGATION
// FUTURE NEET & MEDICAL PREPARATION SKILLS
// =========================================================================

(function() {
  // -----------------------------------------------------------------------
  // 1. CHAPTER CATALOG METADATA (7 CHAPTERS)
  // -----------------------------------------------------------------------
  window.NEET_M7_CHAPTERS = [
    {
      num: 1,
      id: 151,
      title: "THE NEET LEARNER'S MINDSET",
      subtitle: "From Memorizing to Understanding",
      estTime: "50 mins",
      summary: "Transforming rote memorization into operational mental models. Discover the 5-tier Understanding Ladder, cultivate metacognitive 'why' reasoning, and build clinical conceptual transfer.",
      objectives: [
        "Contrast rote memory with predictive mental models in medical sciences",
        "Navigate the 5 tiers of cognitive processing: Remember, Explain, Apply, Analyze, Predict",
        "Perform metacognitive answer diagnosis to distinguish deduction from guesswork",
        "Solve multi-step clinical cases applying Fick's Law and physiological buffers"
      ]
    },
    {
      num: 2,
      id: 152,
      title: "MASTERING MULTIPLE-CHOICE QUESTIONS",
      subtitle: "Think, Eliminate & Decide",
      estTime: "55 mins",
      summary: "Stem deconstruction, identifying restrictive operators ('EXCEPT', 'NOT'), taxonomy of 9 question archetypes, distractor anatomy, and rigorous scientific elimination protocols.",
      objectives: [
        "Dissect complex question stems to isolate primary clinical requirements",
        "Spot and neutralize negative restriction traps in competitive questions",
        "Classify MCQs into 9 distinct archetypes to deploy optimal solution workflows",
        "Execute scientific elimination based on physical laws rather than intuition"
      ]
    },
    {
      num: 3,
      id: 153,
      title: "READING SCIENCE",
      subtitle: "Graphs, Tables, Diagrams & Data",
      estTime: "55 mins",
      summary: "Extracting quantitative insights from scientific representations. Axis scaling, proportionalities, slope inflection points, table analysis, and separating correlation from causation.",
      objectives: [
        "Systematically analyze independent vs dependent variables and axis scaling",
        "Interpret physiological graphs including oxygen dissociation and enzyme kinetics",
        "Detect visual distortions such as truncated non-zero origins and slope traps",
        "Differentiate empirical observation from mechanistic causal inference"
      ]
    },
    {
      num: 4,
      id: 154,
      title: "THE PROBLEM-SOLVING LABORATORY",
      subtitle: "From Difficult Question to Solution",
      estTime: "60 mins",
      summary: "The 7-step Problem Decomposition Framework (Read, Identify, Represent, Plan, Solve, Check, Explain), separating clinical signals from distractor noise, and building logic block cascades.",
      objectives: [
        "Execute the 7-step Problem Decomposition Framework on multi-tier questions",
        "Filter clinical signals and target variables from background distractor noise",
        "Map physiological cascades using directional logic block arrangements",
        "Debug flawed solutions using the step-by-step Error Hunter protocol"
      ]
    },
    {
      num: 5,
      id: 176,
      title: "BUILDING YOUR LEARNING SYSTEM",
      subtitle: "Revision, Memory & Mistake Analysis",
      estTime: "50 mins",
      summary: "Cognitive science of memory: active recall vs passive review, the forgetting curve, spaced repetition schedules, interleaving practice, and the 7-factor mistake diagnostic protocol.",
      objectives: [
        "Apply active retrieval to build durable neural pathways for high-yield concepts",
        "Schedule spaced repetition intervals to counteract the Ebbinghaus forgetting curve",
        "Construct a personalized 3-subject revision taxonomy map",
        "Diagnose and remediate test errors using the 7-factor mistake etiology protocol"
      ]
    },
    {
      num: 6,
      id: 177,
      title: "THE FUTURE NEET STRATEGY LAB",
      subtitle: "Time, Accuracy & Exam Decisions",
      estTime: "50 mins",
      summary: "Paper navigation strategy, decision theory under time constraints, Question Triage (Green, Yellow, Red), avoiding the sunk-cost trap, and the One-Minute Rescue protocol.",
      objectives: [
        "Implement 2-round question triage (Green = Solve Now, Yellow = Review, Red = Sunk Cost)",
        "Optimize the time-versus-accuracy curve to prevent careless errors and time crunches",
        "Execute the 60-second rescue rule when solution progress stalls",
        "Calibrate answer revision criteria based on empirical evidence rather than anxiety"
      ]
    },
    {
      num: 7,
      id: 178,
      title: "BECOMING A SCIENTIFIC THINKER",
      subtitle: "Evidence, Reasoning & Medical Thinking",
      estTime: "60 mins",
      summary: "The scientific method in clinical practice: formulating falsifiable hypotheses, designing positive/negative controls, identifying sampling/selection biases, and synthesizing clinical evidence.",
      objectives: [
        "Formulate specific, falsifiable scientific hypotheses for biological phenomena",
        "Design rigorous experimental controls to isolate independent variable effects",
        "Identify sampling, selection, and Berkson's bias in observational medical data",
        "Synthesize diagnostic sensitivity, specificity, and Bayesian predictive values"
      ]
    }
  ];

  // Helper safe refresh for Module 7 views
  function safeRefreshM7() {
    if (typeof window.refreshNEETView === "function") {
      window.refreshNEETView();
    } else if (typeof window.switchView === "function") {
      window.switchView("neet");
    } else if (typeof window.renderApp === "function") {
      window.renderApp();
    }
  }

  // -----------------------------------------------------------------------
  // 2. RENDER MODULE 7 DETAIL OVERVIEW
  // -----------------------------------------------------------------------
  window.renderNEETM7ModuleDetail = function(state) {
    if (!state) state = window.AppState || {};
    const chapters = window.NEET_M7_CHAPTERS;
    const completedSet = new Set((state.neetCompletedChapters || []).map(id => Number(id)));
    const completedCount = chapters.filter(c => completedSet.has(c.id) || (state.neetCompletedChapterNums && state.neetCompletedChapterNums.includes(c.num))).length;
    const percent = Math.round((completedCount / chapters.length) * 100);

    const chapterCardsHTML = chapters.map(ch => {
      const isDone = completedSet.has(ch.id) || (state.neetCompletedChapterNums && state.neetCompletedChapterNums.includes(ch.num));
      return `
        <div class="neet-chapter-card" data-ch="${ch.num}" style="background:#FFFFFF; border:1.5px solid ${isDone ? '#86EFAC' : '#CBD5E1'}; border-radius:18px; padding:24px; box-shadow:0 6px 20px rgba(18, 53, 91, 0.06); display:flex; flex-direction:column; justify-content:space-between; transition:transform 0.2s ease, box-shadow 0.2s ease;">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
              <span style="background:${isDone ? '#DCFCE7' : '#E8F7F3'}; color:${isDone ? '#166534' : '#0F766E'}; font-size:11px; font-weight:850; padding:4px 10px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                Chapter 0${ch.num}
              </span>
              <span style="font-size:12px; font-weight:800; color:${isDone ? '#166534' : '#64748B'};">
                ${isDone ? 'Completed ✓' : 'Ready'}
              </span>
            </div>
            <h3 style="font-size:17.5px; font-weight:850; color:#12355B; margin:0 0 6px; line-height:1.35;">
              ${ch.title}
            </h3>
            <div style="font-size:12px; font-weight:750; color:#0F766E; margin-bottom:10px;">
              ${ch.subtitle}
            </div>
            <p style="font-size:13.5px; line-height:1.6; color:#475569; margin:0 0 16px;">
              ${ch.summary}
            </p>
          </div>
          <div>
            <div style="display:flex; align-items:center; gap:8px; font-size:12px; color:#64748B; margin-bottom:16px;">
              <span style="font-weight:700; color:#0F766E;">Est. Time:</span> ${ch.estTime}
              <span style="opacity:0.4;">•</span>
              <span style="font-weight:700; color:#0F766E;">Content:</span> 4 Clinical Cases & 4 MCQs
            </div>
            <button class="neet-btn-open-chapter" data-mod="7" data-seq="${ch.num}" style="width:100%; padding:11px 16px; font-size:13.5px; font-weight:850; border-radius:10px; border:none; background:${isDone ? '#166534' : '#0F766E'}; color:#FFFFFF; cursor:pointer; box-shadow:0 4px 12px rgba(15,118,110,0.2); transition:all 0.2s ease;">
              ${isDone ? 'Review Chapter 0' + ch.num : 'Start Chapter 0' + ch.num} &rarr;
            </button>
          </div>
        </div>
      `;
    }).join("");

    // Module 7 Big Mock Milestone Assessment Card logic
    const studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 1;
    const mockStatus = (state && state.neetM7MockStatus) || (window.AppState && window.AppState.neetM7MockStatus);

    if (!mockStatus && !window._loadingNEETM7MockStatus) {
      window._loadingNEETM7MockStatus = true;
      fetch(`/api/neet/modules/7/mock/status?studentId=${studentId}`)
        .then(r => r.json())
        .then(d => {
          window._loadingNEETM7MockStatus = false;
          if (d && d.success) {
            if (state) state.neetM7MockStatus = d;
            if (window.AppState) window.AppState.neetM7MockStatus = d;
            safeRefreshM7();
          }
        })
        .catch(() => { window._loadingNEETM7MockStatus = false; });
    }

    const hasPassed = mockStatus && mockStatus.hasPassed;
    const bestScore = mockStatus ? (mockStatus.bestScore || 0) : 0;
    const attemptsCount = mockStatus ? (mockStatus.attemptsCount || 0) : 0;
    const hasActive = mockStatus && mockStatus.hasActiveAttempt;

    let statusBadgeHtml = "";
    let btnText = "START BIG MODULE MOCK &rarr;";
    if (hasActive) {
      statusBadgeHtml = `<span style="background:#FEF3C7; color:#B45309; border:1px solid #FDE68A; padding:4px 12px; border-radius:999px; font-size:11.5px; font-weight:850;">ACTIVE ATTEMPT IN PROGRESS • RESUME</span>`;
      btnText = "Resume Big Mock &rarr;";
    } else if (hasPassed) {
      statusBadgeHtml = `<span style="background:#DCFCE7; color:#166534; border:1px solid #BBF7D0; padding:4px 12px; border-radius:999px; font-size:11.5px; font-weight:850;">MODULE 7 BIG MOCK PASSED ✓ (${bestScore}/30)</span>`;
      btnText = "Retake Big Mock &rarr;";
    } else if (attemptsCount > 0) {
      const latestScore = mockStatus.latestAttempt ? mockStatus.latestAttempt.score : 0;
      statusBadgeHtml = `<span style="background:#FEE2E2; color:#B91C1C; border:1px solid #FECACA; padding:4px 12px; border-radius:999px; font-size:11.5px; font-weight:850;">NOT PASSED (${latestScore}/30) • RETRY</span>`;
      btnText = "Retry Big Mock &rarr;";
    } else {
      statusBadgeHtml = `<span style="background:#E8F7F3; color:#0F766E; border:1px solid #99F6E4; padding:4px 12px; border-radius:999px; font-size:11.5px; font-weight:850;">MILESTONE ASSESSMENT • READY</span>`;
      btnText = "START BIG MODULE MOCK &rarr;";
    }

    const mockBannerHTML = `
      <div id="neet-m7-mock-banner-card" style="background: linear-gradient(135deg, #F0FDFA 0%, #E8F7F3 50%, #E0F2FE 100%); border: 2px solid #0F766E; border-radius: 20px; padding: 28px 32px; box-shadow: 0 10px 25px -5px rgba(15, 118, 110, 0.12); margin-top:36px;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:20px;">
          <div style="max-width:740px;">
            <div style="display:inline-flex; align-items:center; gap:8px; background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:12px;">
              ${window.getNEETIcon ? window.getNEETIcon("award", 13, 2, "#ffffff") : ""}
              <span>NEET Foundation • Module 7 Milestone Assessment</span>
            </div>
            <h2 style="font-size:24px; font-weight:900; color:#12355B; margin:0 0 8px; line-height:1.3;">
              MODULE 7 BIG MODULE MOCK
            </h2>
            <div style="font-size:16px; font-weight:800; color:#0F766E; margin-bottom:10px;">
              Future NEET & Medical Preparation Skills
            </div>
            <p style="font-size:14px; line-height:1.6; color:#334155; margin:0 0 16px;">
              Rigorous 30-question assessment testing preparation skills, scientific reasoning, data interpretation, problem solving, revision strategy, and exam decision-making across all seven Module 7 chapters.
            </p>

            <!-- Topics Covered -->
            <div style="margin-bottom:16px;">
              <strong style="font-size:12.5px; color:#12355B; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:8px;">Topics Assessed:</strong>
              <div style="display:flex; flex-wrap:wrap; gap:6px;">
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">The NEET Learner's Mindset</span>
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">Mastering MCQs</span>
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">Reading Science</span>
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">Problem-Solving Laboratory</span>
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">Building Learning System</span>
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">Future NEET Strategy Lab</span>
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">Scientific Thinker</span>
              </div>
            </div>

            <!-- Rules Pills -->
            <div style="display:flex; flex-wrap:wrap; gap:10px; font-size:12.5px; font-weight:750;">
              <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; padding:5px 12px; border-radius:8px; display:inline-flex; align-items:center; gap:6px;">
                ${window.getNEETIcon ? window.getNEETIcon("clipboard", 13, 2, "#0F766E") : ""}
                30 Questions
              </span>
              <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; padding:5px 12px; border-radius:8px; display:inline-flex; align-items:center; gap:6px;">
                ${window.getNEETIcon ? window.getNEETIcon("clock", 13, 2, "#0F766E") : ""}
                40 Minutes
              </span>
              <span style="background:#ffffff; border:1px solid #CBD5E1; color:#166534; padding:5px 12px; border-radius:8px; display:inline-flex; align-items:center; gap:6px;">
                ${window.getNEETIcon ? window.getNEETIcon("check-circle", 13, 2, "#166534") : ""}
                70% to Pass (21/30)
              </span>
              <span style="background:#ffffff; border:1px solid #CBD5E1; color:#64748B; padding:5px 12px; border-radius:8px; display:inline-flex; align-items:center; gap:6px;">
                No Negative Marking
              </span>
              <span style="background:#ffffff; border:1px solid #CBD5E1; color:#64748B; padding:5px 12px; border-radius:8px; display:inline-flex; align-items:center; gap:6px;">
                Unlimited Retry
              </span>
            </div>
          </div>

          <div style="text-align:center; min-width:220px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px; padding-top:8px;">
            ${statusBadgeHtml}
            <button id="btn-start-neet-m7-mock" class="neet-btn-start-mock" data-mod="7" style="background:#0F766E; color:#ffffff; border:none; border-radius:12px; padding:14px 28px; font-size:15px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 6px 18px rgba(15, 118, 110, 0.25); transition:all 0.2s ease;">
              <span>${btnText}</span>
              ${window.getNEETIcon ? window.getNEETIcon("arrow-right", 16, 2.5, "#ffffff") : ""}
            </button>
            ${attemptsCount > 0 && mockStatus && mockStatus.latestAttempt ? `
              <button id="btn-view-neet-m7-latest-result" class="neet-btn-view-result" data-att-id="${mockStatus.latestAttempt.id}" data-mod="7" style="background:transparent; color:#0F766E; border:1.5px solid #0F766E; border-radius:8px; padding:6px 14px; font-size:12px; font-weight:800; cursor:pointer;">
                View Latest Attempt (${mockStatus.latestAttempt.score}/30)
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    `;

    return `
      <div class="neet-module-detail animate-fade-in" style="max-width:1160px; margin:0 auto; padding:24px 20px 80px;">
        
        <!-- TOP BREADCRUMB & BACK BUTTON -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px; font-size:13px; color:#64748B; font-weight:700;">
            <button class="neet-btn-back-to-modules neet-btn-back-to-roadmap" style="background:none; border:none; color:#0F766E; font-size:13px; font-weight:800; cursor:pointer; padding:0; display:flex; align-items:center; gap:4px;">
              &larr; Back to All NEET Modules
            </button>
            <span>/</span>
            <span>Module 07</span>
          </div>
          <div style="font-size:12px; font-weight:800; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:5px 12px; border-radius:999px;">
            NEET Foundation 2026 Curriculum
          </div>
        </div>

        <!-- HERO HEADER -->
        <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 50%, #12355B 100%); border-radius:24px; padding:40px 36px; color:#FFFFFF; margin-bottom:34px; box-shadow:0 12px 34px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
          <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:6px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.5px; margin-bottom:14px;">
            <span>NEET FOUNDATION • MODULE 07</span>
          </div>
          <h1 style="font-size:32px; font-weight:900; margin:0 0 12px; line-height:1.25; color:#FFFFFF !important;">
            Future NEET & Medical Preparation Skills
          </h1>
          <p style="font-size:16px; line-height:1.75; max-width:860px; margin:0 0 24px; opacity:0.95; color:#E8F7F3;">
            From understanding how to learn to mastering scientific problem-solving: cultivate cognitive stamina, question deconstruction, scientific data interpretation, distractor elimination, active retrieval systems, and exam decision theory across 7 rigorous chapters.
          </p>

          <!-- STATS BANNER -->
          <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:14px; max-width:880px;">
            <div style="background:rgba(255,255,255,0.14); border-radius:12px; padding:12px 16px; backdrop-filter:blur(6px);">
              <div style="font-size:22px; font-weight:900; color:#FFFFFF;">7 Chapters</div>
              <div style="font-size:12px; color:#CCFBF1; font-weight:700;">Complete Curriculum</div>
            </div>
            <div style="background:rgba(255,255,255,0.14); border-radius:12px; padding:12px 16px; backdrop-filter:blur(6px);">
              <div style="font-size:22px; font-weight:900; color:#FFFFFF;">28 Cases</div>
              <div style="font-size:12px; color:#CCFBF1; font-weight:700;">Structured Worked Examples</div>
            </div>
            <div style="background:rgba(255,255,255,0.14); border-radius:12px; padding:12px 16px; backdrop-filter:blur(6px);">
              <div style="font-size:22px; font-weight:900; color:#FFFFFF;">7 Sim Labs</div>
              <div style="font-size:12px; color:#CCFBF1; font-weight:700;">Diagnostic Engines</div>
            </div>
            <div style="background:rgba(255,255,255,0.14); border-radius:12px; padding:12px 16px; backdrop-filter:blur(6px);">
              <div style="font-size:22px; font-weight:900; color:#FFFFFF;">${percent}%</div>
              <div style="font-size:12px; color:#CCFBF1; font-weight:700;">Verified Progress (${completedCount}/7)</div>
            </div>
          </div>
        </div>

        <!-- CHAPTERS SECTION HEADING -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
          <div>
            <h2 style="font-size:22px; font-weight:900; color:#12355B; margin:0 0 4px;">
              Curriculum Chapters
            </h2>
            <p style="font-size:14px; color:#64748B; margin:0;">
              All 7 chapters are unlocked for open scientific study. Complete chapter assessments to record verified completion.
            </p>
          </div>
          <div style="font-size:13px; font-weight:800; color:#0F766E;">
            Progress: ${completedCount} of 7 Completed
          </div>
        </div>

        <!-- BALANCED RESPONSIVE GRID (Auto-fit avoids broken or single dangling items) -->
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap:22px; margin-bottom:40px;">
          ${chapterCardsHTML}
        </div>

        <!-- MODULE 7 BIG MOCK MILESTONE ASSESSMENT CARD (AT BOTTOM) -->
        ${mockBannerHTML}

      </div>
    `;
  };

  // -----------------------------------------------------------------------
  // 3. RENDER MODULE 7 CHAPTER VIEW
  // -----------------------------------------------------------------------
  window.renderNEETM7ChapterView = function(state, chSeq) {
    if (!state) state = window.AppState || {};
    const seq = parseInt(chSeq, 10) || 1;
    const chapters = window.NEET_M7_CHAPTERS;
    const curCh = chapters.find(c => c.num === seq) || chapters[0];

    let chapterBody = "";
    switch (seq) {
      case 1: chapterBody = window.renderNEETM7Chapter1 ? window.renderNEETM7Chapter1() : "<p>Loading Chapter 1...</p>"; break;
      case 2: chapterBody = window.renderNEETM7Chapter2 ? window.renderNEETM7Chapter2() : "<p>Loading Chapter 2...</p>"; break;
      case 3: chapterBody = window.renderNEETM7Chapter3 ? window.renderNEETM7Chapter3() : "<p>Loading Chapter 3...</p>"; break;
      case 4: chapterBody = window.renderNEETM7Chapter4 ? window.renderNEETM7Chapter4() : "<p>Loading Chapter 4...</p>"; break;
      case 5: chapterBody = window.renderNEETM7Chapter5 ? window.renderNEETM7Chapter5() : "<p>Loading Chapter 5...</p>"; break;
      case 6: chapterBody = window.renderNEETM7Chapter6 ? window.renderNEETM7Chapter6() : "<p>Loading Chapter 6...</p>"; break;
      case 7: chapterBody = window.renderNEETM7Chapter7 ? window.renderNEETM7Chapter7() : "<p>Loading Chapter 7...</p>"; break;
      default: chapterBody = window.renderNEETM7Chapter1 ? window.renderNEETM7Chapter1() : "<p>Invalid Chapter</p>";
    }

    // Trigger visualizer initialization right after DOM attachment
    setTimeout(() => {
      if (typeof window.initNEETM7Visualizer === "function") {
        window.initNEETM7Visualizer(seq);
      }
    }, 60);

    return `
      <div class="neet-chapter-view-wrapper" style="background:#F8FAFC; min-height:100vh; padding-bottom:60px;">
        
        <!-- TOP CHAPTER NAVIGATION BAR (Non-sticky to prevent covering section titles) -->
        <div style="background:#FFFFFF; border-bottom:1.5px solid #E2E8F0; padding:14px 24px; margin-bottom:24px; box-shadow:0 2px 8px rgba(18,53,91,0.04);">
          <div style="max-width:1040px; margin:0 auto; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
            
            <div style="display:flex; align-items:center; gap:12px;">
              <button type="button" class="neet-btn-back-to-m7-detail" style="background:#F1F5F9; color:#0F766E; border:1px solid #CBD5E1; padding:7px 14px; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer;">
                &larr; Module 7 Overview
              </button>
              <div style="font-size:13px; font-weight:800; color:#12355B;">
                <span style="color:#0F766E;">Chapter 0${seq}:</span> ${curCh.title}
              </div>
            </div>

            <div style="display:flex; align-items:center; gap:8px;">
              ${seq > 1 ? `
                <button type="button" class="neet-btn-open-chapter" data-mod="7" data-seq="${seq - 1}" style="background:#FFFFFF; color:#1E293B; border:1px solid #CBD5E1; padding:7px 12px; border-radius:8px; font-size:12px; font-weight:800; cursor:pointer;">
                  &larr; Prev
                </button>
              ` : ''}
              <span style="font-size:12px; font-weight:750; color:#64748B; padding:0 4px;">
                ${seq} of 7
              </span>
              ${seq < 7 ? `
                <button type="button" class="neet-btn-open-chapter" data-mod="7" data-seq="${seq + 1}" style="background:#0F766E; color:#FFFFFF; border:none; padding:7px 14px; border-radius:8px; font-size:12px; font-weight:800; cursor:pointer;">
                  Next &rarr;
                </button>
              ` : `
                <button type="button" class="neet-btn-back-to-m7-detail" style="background:#166534; color:#FFFFFF; border:none; padding:7px 14px; border-radius:8px; font-size:12px; font-weight:800; cursor:pointer;">
                  Finish &rarr;
                </button>
              `}
            </div>

          </div>
        </div>

        <!-- MAIN CHAPTER BODY -->
        <div style="max-width:1040px; margin:24px auto 0; padding:0 20px;">
          ${chapterBody}
        </div>

      </div>
    `;
  };

  // -----------------------------------------------------------------------
  // 4. RENDER MODULE 7 BIG MOCK EXAM VIEW (30 Questions, 40-minute timer)
  // -----------------------------------------------------------------------
  window.renderNEETM7MockExamHTML = function(state, modSeq = 7) {
    if (!state) state = window.AppState || {};
    const mock = state.activeNEETMock || (window.AppState && window.AppState.activeNEETMock);
    if (!mock || !mock.questions || mock.questions.length === 0) {
      return `
        <div style="padding:60px 20px; text-align:center; max-width:600px; margin:0 auto;">
          <div class="spinner color-primary" style="margin:0 auto 16px;"></div>
          <h3 style="font-size:18px; font-weight:800; color:#12355B;">Loading Module 7 Big Mock...</h3>
          <p style="color:#64748B; font-size:14px;">Preparing 30 authoritative questions on Future NEET & Medical Preparation Skills and server timer.</p>
        </div>
      `;
    }

    const qIndex = mock.currentQIndex || 0;
    const q = mock.questions[qIndex];
    const qNum = q.question_order;
    const totalQ = mock.questions.length;
    const answers = mock.answers || {};
    const selectedOpt = (answers[qNum] || "").toUpperCase();
    const answeredCount = Object.keys(answers).filter(k => Boolean(answers[k])).length;
    const unansweredCount = totalQ - answeredCount;

    // Module 7 Authoritative 7 Chapter Names
    const chNames = [
      "The NEET Learner's Mindset — From Memorizing to Understanding",
      "Mastering Multiple-Choice Questions — Think, Eliminate & Decide",
      "Reading Science — Graphs, Tables, Diagrams & Data",
      "The Problem-Solving Laboratory — From Difficult Question to Solution",
      "Building Your Learning System — Revision, Memory & Mistake Analysis",
      "The Future NEET Strategy Lab — Time, Accuracy & Exam Decisions",
      "Becoming a Scientific Thinker — Evidence, Reasoning & Medical Thinking"
    ];
    const chName = chNames[q.chapter_order - 1] || `Chapter ${q.chapter_order}`;
    const diff = (q.difficulty || "medium").toUpperCase();

    // Navigator Palette (01 to 30)
    const paletteBtnsHTML = mock.questions.map((item, idx) => {
      const num = item.question_order;
      const padNum = num < 10 ? `0${num}` : `${num}`;
      const isCurrent = idx === qIndex;
      const isAns = Boolean(answers[num]);
      let cls = "neet-mock-pal-btn";
      if (isCurrent) cls += " current";
      else if (isAns) cls += " answered";
      else cls += " unanswered";

      return `
        <button type="button" class="${cls}" data-goto-q="${idx}" title="Jump to Question ${num}">
          ${padNum}
        </button>
      `;
    }).join("");

    // Options A, B, C, D
    const options = [
      { key: "A", text: q.option_a },
      { key: "B", text: q.option_b },
      { key: "C", text: q.option_c },
      { key: "D", text: q.option_d }
    ];

    const optionsHTML = options.map(opt => {
      const isSelected = selectedOpt === opt.key;
      const cardBorder = isSelected ? "2px solid #0F766E" : "1.5px solid #CBD5E1";
      const cardBg = isSelected ? "#F0FDFA" : "#ffffff";
      const badgeBg = isSelected ? "#0F766E" : "#F1F5F9";
      const badgeColor = isSelected ? "#ffffff" : "#1E293B";

      return `
        <div class="neet-mock-opt-card ${isSelected ? 'selected' : ''}" 
             data-opt-key="${opt.key}"
             data-opt="${opt.key}"
             data-qnum="${qNum}"
             tabindex="0"
             role="radio"
             aria-checked="${isSelected}"
             style="border:${cardBorder}; background:${cardBg}; border-radius:12px; padding:14px 18px; margin-bottom:10px; cursor:pointer; display:flex; align-items:center; gap:14px; transition:all 0.15s ease; outline:none;">
          <div class="neet-mock-opt-badge" style="width:28px; height:28px; border-radius:50%; background:${badgeBg}; color:${badgeColor}; display:flex; align-items:center; justify-content:center; font-weight:850; font-size:13px; flex-shrink:0; pointer-events:none;">
            ${opt.key}
          </div>
          <div class="neet-mock-opt-text" style="font-size:14.5px; color:#1E293B; line-height:1.55; flex:1; pointer-events:none;">
            ${opt.text}
          </div>
        </div>
      `;
    }).join("");

    // Submit confirmation modal
    let confirmModalHTML = "";
    if (mock.showSubmitConfirm || state.showNEETMockSubmitModal || (window.AppState && window.AppState.showNEETMockSubmitModal)) {
      confirmModalHTML = `
        <div class="neet-mock-modal-overlay" style="position:fixed; inset:0; background:rgba(18,53,91,0.6); backdrop-filter:blur(3px); z-index:99999; display:flex; align-items:center; justify-content:center; padding:20px;">
          <div class="neet-mock-modal-card animate-scale-up" style="background:#ffffff; border-radius:20px; max-width:480px; width:100%; padding:32px; box-shadow:0 20px 40px rgba(0,0,0,0.2); text-align:center;">
            <div style="width:54px; height:54px; border-radius:50%; background:#F0FDFA; color:#0F766E; display:flex; align-items:center; justify-content:center; margin:0 auto 16px;">
              ${window.getNEETIcon ? window.getNEETIcon("award", 28, 2, "#0F766E") : ""}
            </div>
            <h3 style="font-size:20px; font-weight:900; color:#12355B; margin:0 0 10px;">
              Submit your Big Mock?
            </h3>
            <p style="font-size:14px; color:#475569; margin:0 0 20px; line-height:1.6;">
              You have answered <strong style="color:#0F766E;">${answeredCount} out of ${totalQ}</strong> questions.<br/>
              ${unansweredCount > 0 
                ? `<span style="display:inline-block; margin-top:10px; color:#B45309; font-weight:750; background:#FEF3C7; border:1px solid #FDE68A; padding:6px 14px; border-radius:8px; font-size:13px;">You have ${unansweredCount} unanswered question${unansweredCount > 1 ? 's' : ''}.</span>` 
                : '<span style="display:inline-block; margin-top:10px; color:#166534; font-weight:750; background:#DCFCE7; border:1px solid #BBF7D0; padding:6px 14px; border-radius:8px; font-size:13px;">All 30 questions answered!</span>'}
              <br/><br/>
              <span style="font-size:12.5px; color:#64748B;">You will not be able to modify this attempt after submission.</span>
            </p>

            <div style="display:flex; gap:12px; justify-content:center; align-items:center;">
              <button id="btn-cancel-neet-mock-submit" class="neet-btn-cancel-submit" style="padding:10px 18px; font-weight:750; font-size:13.5px; border-radius:10px; cursor:pointer; border:1.5px solid #CBD5E1; background:#ffffff; color:#475569;">
                Cancel
              </button>
              <button id="btn-confirm-neet-mock-submit" class="neet-btn-confirm-submit" style="padding:10px 22px; background:#0F766E; border:1.5px solid #0F766E; color:#ffffff; font-weight:850; font-size:13.5px; border-radius:10px; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
                Submit &rarr;
              </button>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="neet-mock-workspace animate-fade-in" style="max-width:1160px; margin:0 auto; padding:20px;">
        <!-- TOP EXAM BAR -->
        <div class="neet-mock-header-bar" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:16px 24px; margin-bottom:20px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px; box-shadow:0 4px 12px rgba(15,118,110,0.04);">
          <div style="display:flex; align-items:center; gap:12px;">
            <span style="background:#E8F7F3; color:#0F766E; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
              FUTURE NEET SKILLS • MODULE 7 BIG MOCK
            </span>
            <span style="font-size:14px; font-weight:800; color:#12355B;">
              Question ${qNum} of ${totalQ}
            </span>
          </div>

          <div style="display:flex; align-items:center; gap:16px;">
            <div class="neet-mock-timer-box" style="display:inline-flex; align-items:center; gap:8px; background:#F8FAFC; border:1.5px solid #CBD5E1; padding:6px 14px; border-radius:10px; font-size:13px; font-weight:700; color:#334155;">
              ${window.getNEETIcon ? window.getNEETIcon("clock", 15, 2, "#0F766E") : ""}
              <span>Time Remaining:</span>
              <strong id="neet-mock-timer-display" class="${mock.remainingSeconds <= 300 ? 'warning-pulse-neet' : ''}" style="font-size:15px; font-weight:900; color:#0F766E; font-variant-numeric:tabular-nums;">
                ${window.formatNEETMockTimer ? window.formatNEETMockTimer(mock.remainingSeconds) : Math.floor(mock.remainingSeconds/60) + ':' + (mock.remainingSeconds%60 < 10 ? '0' : '') + (mock.remainingSeconds%60)}
              </strong>
            </div>

            <button id="btn-trigger-neet-mock-submit" style="background:#0F766E; color:#ffffff; border:none; border-radius:10px; padding:8px 18px; font-size:13px; font-weight:800; cursor:pointer; display:inline-flex; align-items:center; gap:6px; box-shadow:0 4px 12px rgba(15,118,110,0.25);">
              <span>Submit Mock</span>
              ${window.getNEETIcon ? window.getNEETIcon("arrow-right", 14, 2, "#ffffff") : ""}
            </button>
          </div>
        </div>

        <!-- MAIN LAYOUT: QUESTION PANE + NAVIGATOR PANE -->
        <div class="neet-mock-main-layout" style="display:grid; grid-template-columns: 1fr 310px; gap:20px; align-items:start;">
          <!-- QUESTION PANE -->
          <div class="neet-mock-question-pane">
            <div class="neet-mock-question-card" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 32px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:18px; border-bottom:1px solid #F1F5F9; padding-bottom:12px;">
                <span style="font-size:12px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
                  Chapter 0${q.chapter_order}: ${chName}
                </span>
                <div style="display:flex; gap:8px; align-items:center;">
                  <span style="background:#F1F5F9; color:#475569; font-weight:750; font-size:11px; padding:3px 8px; border-radius:6px;">${diff}</span>
                  <span style="background:#DCFCE7; color:#166534; font-weight:750; font-size:11px; padding:3px 8px; border-radius:6px;">+1 Mark • 0 Neg</span>
                </div>
              </div>

              <div class="neet-mock-q-text" style="font-size:16px; font-weight:700; color:#0F172A; line-height:1.6; margin-bottom:22px;">
                <span style="font-weight:900; color:#0F766E; margin-right:6px;">Q${qNum}.</span>
                ${q.question_text.replace(/\n/g, "<br/>")}
              </div>

              <!-- OPTIONS A, B, C, D -->
              <div class="neet-mock-options-group" style="display:flex; flex-direction:column;">
                ${optionsHTML}
              </div>

              <!-- ACTION BUTTONS: PREVIOUS, CLEAR, NEXT -->
              <div style="display:flex; justify-content:space-between; align-items:center; margin-top:24px; padding-top:20px; border-top:1px solid #F1F5F9; flex-wrap:wrap; gap:12px;">
                <button id="btn-neet-mock-prev" style="padding:10px 20px; font-size:13.5px; font-weight:800; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; color:#334155; cursor:pointer;" ${qIndex === 0 ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : ''}>
                  ← Previous
                </button>
                <div style="display:flex; gap:10px;">
                  <button id="btn-neet-mock-clear" style="padding:10px 16px; font-size:13px; font-weight:750; border-radius:8px; border:1px solid #E2E8F0; background:#F8FAFC; color:#64748B; cursor:pointer;">
                    Clear Answer
                  </button>
                  <button id="btn-neet-mock-next" style="padding:10px 22px; font-size:13.5px; font-weight:850; border-radius:8px; border:none; background:#0F766E; color:#ffffff; cursor:pointer; box-shadow:0 4px 12px rgba(15,118,110,0.25);">
                    ${qIndex === totalQ - 1 ? 'Review & Submit &rarr;' : 'Next &rarr;'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- RIGHT NAVIGATOR PANE -->
          <div class="neet-mock-palette-pane">
            <div class="neet-mock-palette-card" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:22px; box-shadow:0 4px 16px rgba(18,53,91,0.05); position:sticky; top:20px;">
              <div style="font-size:14px; font-weight:850; color:#12355B; margin-bottom:10px;">
                Question Navigator
              </div>

              <div style="display:flex; gap:12px; margin-bottom:16px; font-size:11.5px; font-weight:700;">
                <div style="display:flex; align-items:center; gap:5px;">
                  <span style="display:inline-block; width:10px; height:10px; border-radius:3px; background:#16A34A;"></span>
                  <span>Answered (${answeredCount})</span>
                </div>
                <div style="display:flex; align-items:center; gap:5px;">
                  <span style="display:inline-block; width:10px; height:10px; border-radius:3px; background:#E2E8F0; border:1px solid #CBD5E1;"></span>
                  <span>Unanswered (${unansweredCount})</span>
                </div>
              </div>

              <div class="neet-mock-palette-grid" style="display:grid; grid-template-columns:repeat(5, 1fr); gap:8px;">
                ${paletteBtnsHTML}
              </div>

              <div style="margin-top:20px; padding-top:16px; border-top:1px solid #F1F5F9;">
                <button id="btn-palette-neet-submit" style="width:100%; justify-content:center; background:#0F766E; color:#ffffff; border:none; border-radius:10px; padding:11px 14px; font-size:13.5px; font-weight:850; cursor:pointer; display:flex; align-items:center; gap:6px; box-shadow:0 4px 12px rgba(15,118,110,0.25);">
                  <span>Submit Mock</span>
                  ${window.getNEETIcon ? window.getNEETIcon("check-circle", 15, 2, "#ffffff") : ""}
                </button>
              </div>
            </div>
          </div>
        </div>

        ${confirmModalHTML}
      </div>
    `;
  };

  // -----------------------------------------------------------------------
  // 5. RENDER MODULE 7 BIG MOCK RESULT DASHBOARD
  // -----------------------------------------------------------------------
  window.renderNEETM7MockResultHTML = function(state, modSeq = 7) {
    if (!state) state = window.AppState || {};
    const res = state.neetMockResult || (window.AppState && window.AppState.neetMockResult);
    if (!res) {
      return `
        <div style="padding:60px 20px; text-align:center; max-width:600px; margin:0 auto;">
          <p style="color:#64748B;">No mock test result found for Module 7.</p>
          <button id="btn-back-to-module7-from-result" class="neet-btn-back-module" data-mod="7" style="background:#0F766E; color:#ffffff; border:none; padding:10px 20px; border-radius:8px; font-weight:800; cursor:pointer;">
            ← Return to Module 7
          </button>
        </div>
      `;
    }

    const isPass = Boolean(res.passStatus || res.pass_status);
    const score = res.score !== undefined ? res.score : 0;
    const total = res.totalQuestions || 30;
    const pct = res.percentage !== undefined ? res.percentage : ((score / total) * 100).toFixed(2);
    const correctCount = res.correctCount !== undefined ? res.correctCount : (res.correct_count || 0);
    const incorrectCount = res.incorrectCount !== undefined ? res.incorrectCount : (res.incorrect_count || 0);
    const unansweredCount = res.unansweredCount !== undefined ? res.unansweredCount : (res.unanswered_count || 0);
    const timeUsedSec = res.timeUsedSeconds || res.time_used_seconds || 0;

    // Filter state for reviews
    const currentFilter = state.neetMockReviewFilter || (window.AppState && window.AppState.neetMockReviewFilter) || "all";
    const reviews = res.questionReviews || [];

    const filteredReviews = reviews.filter(r => {
      if (currentFilter === "correct") return r.is_correct;
      if (currentFilter === "incorrect") return !r.is_correct && Boolean(r.selected_option);
      if (currentFilter === "unanswered") return !r.selected_option;
      return true;
    });

    // Chapter Breakdown rows (Chapters 1 to 7)
    const chBreakdown = res.chapterBreakdown || [];
    const chRowsHTML = chBreakdown.map(cb => {
      const chPct = cb.percentage;
      const isStrong = chPct >= 75;
      const isAverage = chPct >= 60 && chPct < 75;
      const barColor = isStrong ? "#16A34A" : (isAverage ? "#0F766E" : "#D97706");

      return `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:14px; padding:10px 0; border-bottom:1px solid #F1F5F9;">
          <div style="flex:1; min-width:180px;">
            <div style="font-size:13.5px; font-weight:750; color:#12355B;">${cb.name}</div>
            <div style="font-size:11.5px; color:#64748B;">Chapter 0${cb.chapter_order}</div>
          </div>

          <div style="display:flex; align-items:center; gap:12px; width:220px;">
            <div style="flex:1; height:8px; background:#E2E8F0; border-radius:999px; overflow:hidden;">
              <div style="width:${chPct}%; height:100%; background:${barColor}; border-radius:999px;"></div>
            </div>
            <div style="font-size:13px; font-weight:800; color:#12355B; width:45px; text-align:right;">
              ${cb.correct}/${cb.total}
            </div>
            <div style="font-size:12px; font-weight:700; color:#64748B; width:45px; text-align:right;">
              ${chPct}%
            </div>
          </div>
        </div>
      `;
    }).join("");

    // Difficulty Breakdown (Easy X/12, Medium X/12, Hard X/6)
    const diffBreakdown = res.difficultyBreakdown || [];
    const diffPillsHTML = diffBreakdown.map(db => `
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:12px; padding:12px 16px; flex:1; min-width:110px; text-align:center;">
        <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#64748B;">${db.difficulty}</div>
        <div style="font-size:20px; font-weight:900; color:#12355B; margin:4px 0 2px;">${db.correct}/${db.total}</div>
        <div style="font-size:12px; font-weight:750; color:#0F766E;">${db.percentage}%</div>
      </div>
    `).join("");

    // Educational Recommendations
    const recs = res.recommendations || [];
    const recsHTML = recs.map(rec => `
      <div style="display:flex; align-items:flex-start; gap:10px; margin-bottom:10px; font-size:13.5px; color:#334155; line-height:1.55;">
        <span style="color:#0F766E; font-weight:900; font-size:16px;">•</span>
        <span>${rec}</span>
      </div>
    `).join("");

    // Full 30 Question Reviews cards
    const reviewCardsHTML = filteredReviews.map(r => {
      const qNum = r.question_order;
      const isCorrect = r.is_correct;
      const isUnanswered = !r.selected_option;
      const diff = (r.difficulty || "medium").toUpperCase();

      const opts = [
        { key: "A", text: r.option_a },
        { key: "B", text: r.option_b },
        { key: "C", text: r.option_c },
        { key: "D", text: r.option_d }
      ];

      const optReviewHTML = opts.map(o => {
        const isUser = r.selected_option === o.key;
        const isRight = r.correct_option === o.key;
        let border = "#E2E8F0";
        let bg = "#ffffff";
        let badgeColor = "#334155";
        let badgeBg = "#F1F5F9";

        if (isRight) {
          border = "#16A34A";
          bg = "#F0FDF4";
          badgeBg = "#16A34A";
          badgeColor = "#ffffff";
        } else if (isUser && !isCorrect) {
          border = "#DC2626";
          bg = "#FEF2F2";
          badgeBg = "#DC2626";
          badgeColor = "#ffffff";
        }

        return `
          <div style="display:flex; align-items:center; gap:12px; background:${bg}; border:1.5px solid ${border}; border-radius:10px; padding:10px 14px; margin-bottom:8px;">
            <div style="width:26px; height:26px; border-radius:50%; background:${badgeBg}; color:${badgeColor}; display:flex; align-items:center; justify-content:center; font-weight:850; font-size:12px; flex-shrink:0;">
              ${o.key}
            </div>
            <div style="font-size:14px; color:#1E293B; flex:1;">
              ${o.text}
            </div>
            ${isRight ? `<span style="font-size:11px; font-weight:850; color:#166534; background:#DCFCE7; padding:2px 8px; border-radius:4px;">Correct Answer</span>` : ''}
            ${isUser && !isRight ? `<span style="font-size:11px; font-weight:850; color:#991B1B; background:#FEE2E2; padding:2px 8px; border-radius:4px;">Your Answer</span>` : ''}
          </div>
        `;
      }).join("");

      return `
        <div class="neet-review-card" style="background:#ffffff; border:1.5px solid ${isCorrect ? '#86EFAC' : (isUnanswered ? '#CBD5E1' : '#FECACA')}; border-radius:16px; padding:24px; margin-bottom:20px; box-shadow:0 4px 14px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
            <div style="display:flex; align-items:center; gap:10px;">
              <span style="background:${isCorrect ? '#DCFCE7' : (isUnanswered ? '#F1F5F9' : '#FEE2E2')}; color:${isCorrect ? '#166534' : (isUnanswered ? '#475569' : '#991B1B')}; font-weight:850; font-size:12px; padding:4px 10px; border-radius:6px;">
                Question ${qNum} • ${isCorrect ? 'Correct' : (isUnanswered ? 'Not Answered' : 'Incorrect')}
              </span>
              <span style="font-size:12px; font-weight:750; color:#64748B;">Chapter 0${r.chapter_order}</span>
            </div>
            <div style="display:flex; gap:8px; align-items:center;">
              <span style="font-size:11px; font-weight:750; color:#64748B; background:#F8FAFC; border:1px solid #E2E8F0; padding:3px 8px; border-radius:6px;">
                ${diff}
              </span>
              <span style="font-size:12px; font-weight:750; color:#475569;">
                Your: <strong style="color:${isCorrect ? '#166534' : (isUnanswered ? '#64748B' : '#991B1B')};">${r.selected_option || 'Not Answered'}</strong> | Correct: <strong style="color:#166534;">${r.correct_option}</strong>
              </span>
            </div>
          </div>

          <div style="font-size:15px; font-weight:750; color:#0F172A; line-height:1.6; margin-bottom:18px;">
            ${r.question_text.replace(/\n/g, "<br/>")}
          </div>

          <!-- Options Breakdown -->
          <div style="margin-bottom:16px;">
            ${optReviewHTML}
          </div>

          <!-- Authoritative Explanation -->
          <div style="background:#F0FDFA; border-left:4px solid #0F766E; border-radius:0 10px 10px 0; padding:14px 18px; margin-top:14px;">
            <div style="font-size:12px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              Explanation:
            </div>
            <div style="font-size:13.5px; color:#134E4A; line-height:1.6;">
              ${r.explanation || "No explanation recorded."}
            </div>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="neet-mock-result-container animate-fade-in" style="max-width:1120px; margin:0 auto; padding:24px 16px 80px;">
        
        <!-- Breadcrumb & Back button -->
        <div style="margin-bottom:20px;">
          <button id="btn-back-to-module7-from-result" style="background:none; border:none; padding:0; color:#0F766E; cursor:pointer; font-weight:800; display:inline-flex; align-items:center; gap:4px;">
            ${window.getNEETIcon ? window.getNEETIcon("arrow-left", 14, 2, "#0F766E") : ""}
            <span>Back to Module 7 Overview</span>
          </button>
        </div>

        <!-- HERO SCORE CARD -->
        <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 50%, #12355B 100%); border-radius:24px; padding:36px 40px; color:#ffffff; box-shadow:0 12px 36px rgba(15,118,110,0.22); margin-bottom:32px;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:24px;">
            <div>
              <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.16); padding:4px 12px; border-radius:999px; font-size:11.5px; font-weight:850; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:12px;">
                ${window.getNEETIcon ? window.getNEETIcon("award", 13, 2, "#ffffff") : ""}
                <span>MODULE 7 BIG MOCK</span>
              </div>
              <h1 style="font-size:32px; font-weight:900; margin:0 0 6px; line-height:1.2; color:#FFFFFF !important;">
                Future NEET & Medical Preparation Skills
              </h1>
              <div style="font-size:15px; color:#E6F4F1; max-width:650px; line-height:1.6; margin-top:8px;">
                ${isPass 
                  ? "Module 7 Big Mock Passed. You demonstrated exceptional mastery across scientific reasoning, data interpretation, distractor elimination, and exam decision strategies."
                  : "You did not reach the passing score. Score: " + score + "/30. Required: 21/30. Review the detailed rationales below and retry."}
              </div>
            </div>

            <!-- Score Display Box -->
            <div style="background:rgba(255,255,255,0.12); border:2px solid rgba(255,255,255,0.25); border-radius:20px; padding:20px 32px; text-align:center; min-width:180px;">
              <div style="font-size:11px; font-weight:850; text-transform:uppercase; letter-spacing:0.5px; opacity:0.85; margin-bottom:4px;">Score</div>
              <div style="font-size:48px; font-weight:900; line-height:1; margin-bottom:4px;">
                ${score}<span style="font-size:24px; opacity:0.75;"> / 30</span>
              </div>
              <div style="font-size:14px; font-weight:800; color:${isPass ? '#86EFAC' : '#FCA5A5'};">
                ${pct}% • ${isPass ? 'PASSED' : 'NOT PASSED'}
              </div>
              ${!isPass ? `<div style="font-size:11.5px; opacity:0.9; margin-top:4px;">Passing score: 21/30</div>` : ''}
            </div>
          </div>

          <!-- Quick Metrics Bar -->
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(140px, 1fr)); gap:12px; margin-top:28px; padding-top:24px; border-top:1px solid rgba(255,255,255,0.15);">
            <div>
              <div style="font-size:11px; opacity:0.8;">Correct</div>
              <div style="font-size:18px; font-weight:850; color:#86EFAC;">${correctCount} Questions</div>
            </div>
            <div>
              <div style="font-size:11px; opacity:0.8;">Incorrect</div>
              <div style="font-size:18px; font-weight:850; color:#FCA5A5;">${incorrectCount} Questions</div>
            </div>
            <div>
              <div style="font-size:11px; opacity:0.8;">Unanswered</div>
              <div style="font-size:18px; font-weight:850; opacity:0.9;">${unansweredCount} Questions</div>
            </div>
            <div>
              <div style="font-size:11px; opacity:0.8;">Time Used</div>
              <div style="font-size:18px; font-weight:850;">${Math.floor(timeUsedSec/60)}m ${timeUsedSec%60}s</div>
            </div>
            <div>
              <div style="font-size:11px; opacity:0.8;">Status</div>
              <div style="font-size:18px; font-weight:850; color:${isPass ? '#86EFAC' : '#FCA5A5'};">${isPass ? 'PASSED' : 'NOT PASSED'}</div>
            </div>
          </div>
        </div>

        <!-- ACTION BUTTONS -->
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px; margin-bottom:32px;">
          <div style="display:flex; gap:12px;">
            <button id="btn-scroll-to-reviews" style="background:#0F766E; color:#ffffff; border:none; border-radius:10px; padding:12px 22px; font-size:14px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 12px rgba(15,118,110,0.25);">
              <span>Review Answers</span>
              ${window.getNEETIcon ? window.getNEETIcon("arrow-down", 14, 2, "#ffffff") : ""}
            </button>
            <button id="btn-result-retry-neet-mock" data-mod="7" style="background:#ffffff; color:#0F766E; border:1.5px solid #0F766E; border-radius:10px; padding:12px 22px; font-size:14px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px;">
              <span>Retry Mock</span>
              ${window.getNEETIcon ? window.getNEETIcon("activity", 14, 2, "#0F766E") : ""}
            </button>
          </div>

          <button id="btn-back-to-module7-from-result-bottom" style="background:transparent; color:#64748B; border:1px solid #CBD5E1; border-radius:10px; padding:12px 18px; font-size:13px; font-weight:750; cursor:pointer;">
            Back to Module
          </button>
        </div>

        <!-- TWO COLUMN ANALYTICS: CHAPTER BREAKDOWN + RECOMMENDATIONS -->
        <div style="display:grid; grid-template-columns: 1.2fr 1fr; gap:24px; margin-bottom:36px;">
          <!-- Chapter Performance -->
          <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:24px 28px; box-shadow:0 4px 14px rgba(18,53,91,0.04);">
            <div style="font-size:16px; font-weight:850; color:#12355B; margin-bottom:14px;">
              Chapter-Wise Analysis
            </div>
            <div>
              ${chRowsHTML}
            </div>
          </div>

          <!-- Difficulty Breakdown & Recommendations -->
          <div style="display:flex; flex-direction:column; gap:20px;">
            <!-- Difficulty Breakdown Cards -->
            <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:22px 24px; box-shadow:0 4px 14px rgba(18,53,91,0.04);">
              <div style="font-size:15px; font-weight:850; color:#12355B; margin-bottom:14px;">
                Difficulty Analysis
              </div>
              <div style="display:flex; gap:12px;">
                ${diffPillsHTML}
              </div>
            </div>

            <!-- Targeted Recommendations -->
            <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:22px 24px; box-shadow:0 4px 14px rgba(18,53,91,0.04); flex:1;">
              <div style="font-size:15px; font-weight:850; color:#12355B; margin-bottom:12px;">
                Targeted Recommendations
              </div>
              <div>
                ${recsHTML}
              </div>
            </div>
          </div>
        </div>

        <!-- FULL 30 QUESTION REVIEWS LIST -->
        <div id="neet-mock-reviews-anchor" style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:20px; padding:28px; box-shadow:0 6px 20px rgba(18,53,91,0.04);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:14px;">
            <div>
              <h3 style="font-size:20px; font-weight:850; color:#12355B; margin:0 0 4px;">
                Full Answer Review (All 30 Questions)
              </h3>
              <p style="font-size:13.5px; color:#64748B; margin:0;">
                Review each question with authoritative explanations and conceptual breakdowns.
              </p>
            </div>

            <!-- Review Filter Buttons -->
            <div style="display:flex; gap:8px; background:#F1F5F9; padding:4px; border-radius:10px;">
              <button class="neet-review-filter-btn" data-review-filter="all" style="padding:6px 14px; font-size:12px; font-weight:800; border-radius:7px; border:none; cursor:pointer; background:${currentFilter === 'all' ? '#0F766E' : 'transparent'}; color:${currentFilter === 'all' ? '#ffffff' : '#475569'};">
                All (30)
              </button>
              <button class="neet-review-filter-btn" data-review-filter="correct" style="padding:6px 14px; font-size:12px; font-weight:800; border-radius:7px; border:none; cursor:pointer; background:${currentFilter === 'correct' ? '#16A34A' : 'transparent'}; color:${currentFilter === 'correct' ? '#ffffff' : '#475569'};">
                Correct (${correctCount})
              </button>
              <button class="neet-review-filter-btn" data-review-filter="incorrect" style="padding:6px 14px; font-size:12px; font-weight:800; border-radius:7px; border:none; cursor:pointer; background:${currentFilter === 'incorrect' ? '#DC2626' : 'transparent'}; color:${currentFilter === 'incorrect' ? '#ffffff' : '#475569'};">
                Incorrect (${incorrectCount})
              </button>
              <button class="neet-review-filter-btn" data-review-filter="unanswered" style="padding:6px 14px; font-size:12px; font-weight:800; border-radius:7px; border:none; cursor:pointer; background:${currentFilter === 'unanswered' ? '#64748B' : 'transparent'}; color:${currentFilter === 'unanswered' ? '#ffffff' : '#475569'};">
                Unanswered (${unansweredCount})
              </button>
            </div>
          </div>

          <div class="neet-mock-reviews-list">
            ${reviewCardsHTML}
          </div>
        </div>

      </div>
    `;
  };

  // -----------------------------------------------------------------------
  // 6. CAPSTONE FUTURE MEDICAL LEARNER LAB
  // -----------------------------------------------------------------------
  window.renderNEETM7FutureLearnerLab = function(state) {
    return `
      <div class="animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 20px;">
        
        <!-- HEADER -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:12px;">
          <button type="button" class="neet-btn-back-to-m7-detail" style="background:#F1F5F9; color:#0F766E; border:1px solid #CBD5E1; padding:8px 16px; border-radius:10px; font-size:13px; font-weight:800; cursor:pointer;">
            &larr; Back to Module 7 Overview
          </button>
          <div style="display:inline-flex; align-items:center; gap:8px; background:#E8F7F3; color:#0F766E; padding:5px 14px; border-radius:999px; font-size:12px; font-weight:850;">
            <span>FUTURE MEDICAL LEARNER LAB • CAPSTONE</span>
          </div>
        </div>

        <!-- HERO -->
        <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 50%, #1E3A8A 100%); border-radius:20px; padding:32px 30px; color:#ffffff; margin-bottom:28px; box-shadow:0 10px 30px rgba(15,118,110,0.2);">
          <h1 style="font-size:28px; font-weight:900; margin:0 0 8px; color:#FFFFFF !important;">
            CAPSTONE INVESTIGATION: THE CLINICAL RESEARCH WORKBENCH
          </h1>
          <p style="font-size:15px; color:#CCFBF1; margin:0 0 12px; font-weight:700;">
            Applying All 7 Cognitive Preparation Skills to Solve a Complex Medical Scenario
          </p>
          <p style="font-size:14px; line-height:1.65; opacity:0.95; color:#E8F7F3; margin:0;">
            Step into the role of a junior clinician-scientist. Follow the structured 5-stage laboratory workflow: deconstruct patient findings, analyze curve data, assemble the physiological mechanism, eliminate deceptive diagnostic traps, and formulate a verifiable clinical trial control.
          </p>
        </div>

        <!-- LAB WORKBENCH STAGES -->
        <div id="m7-learner-lab-container" style="background:#FFFFFF; border:1.5px solid #0F766E; border-radius:18px; padding:28px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
          
          <!-- STEP TABS -->
          <div style="display:flex; gap:8px; overflow-x:auto; padding-bottom:12px; border-bottom:1.5px solid #E2E8F0; margin-bottom:24px;">
            <button type="button" class="m7-lab-tab active" data-step="1" style="background:#0F766E; color:#ffffff; border:none; padding:8px 16px; border-radius:8px; font-size:13px; font-weight:800; cursor:pointer;">
              1. Case Dissection
            </button>
            <button type="button" class="m7-lab-tab" data-step="2" style="background:#F1F5F9; color:#475569; border:1px solid #CBD5E1; padding:8px 16px; border-radius:8px; font-size:13px; font-weight:800; cursor:pointer;">
              2. Data & Graphs
            </button>
            <button type="button" class="m7-lab-tab" data-step="3" style="background:#F1F5F9; color:#475569; border:1px solid #CBD5E1; padding:8px 16px; border-radius:8px; font-size:13px; font-weight:800; cursor:pointer;">
              3. Logic Cascade
            </button>
            <button type="button" class="m7-lab-tab" data-step="4" style="background:#F1F5F9; color:#475569; border:1px solid #CBD5E1; padding:8px 16px; border-radius:8px; font-size:13px; font-weight:800; cursor:pointer;">
              4. Distractor Filter
            </button>
            <button type="button" class="m7-lab-tab" data-step="5" style="background:#F1F5F9; color:#475569; border:1px solid #CBD5E1; padding:8px 16px; border-radius:8px; font-size:13px; font-weight:800; cursor:pointer;">
              5. Evidence & Synthesis
            </button>
          </div>

          <!-- STEP 1 CONTENT -->
          <div id="m7-lab-step-1" class="m7-lab-step-content" style="display:block;">
            <h3 style="font-size:18px; color:#12355B; margin:0 0 10px;">Stage 1: Clinical Case Stem Deconstruction</h3>
            <p style="font-size:14px; color:#475569; line-height:1.6; margin:0 0 16px;">
              A 54-year-old marathon runner presents with acute substernal chest heaviness radiating to the left mandible during extreme exertion. Blood pressure is 92/58 mmHg, heart rate is 118 bpm, and arterial blood gas reveals pH 7.28, PaCO2 30 mmHg, and lactate 4.8 mmol/L. Click each token below to classify it into <strong>Clinical Signal</strong>, <strong>Pathological Target</strong>, or <strong>Background Noise</strong>.
            </p>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:20px;">
              <div class="m7-lab-token-card" data-cat="signal" style="background:#F0FDFA; border:1.5px solid #0F766E; border-radius:10px; padding:12px; cursor:pointer;">
                <div style="font-weight:800; color:#0F766E; font-size:13px;">Blood Pressure: 92/58 mmHg</div>
                <div style="font-size:12px; color:#334155;">Hypotension signifies impaired left ventricular stroke volume and forward cardiac output.</div>
              </div>
              <div class="m7-lab-token-card" data-cat="target" style="background:#F0FDFA; border:1.5px solid #0F766E; border-radius:10px; padding:12px; cursor:pointer;">
                <div style="font-weight:800; color:#0F766E; font-size:13px;">Lactate 4.8 mmol/L & pH 7.28</div>
                <div style="font-size:12px; color:#334155;">Primary metabolic lactic acidosis indicating systemic tissue hypoperfusion and anaerobic glycolysis.</div>
              </div>
              <div class="m7-lab-token-card" data-cat="signal" style="background:#F0FDFA; border:1.5px solid #0F766E; border-radius:10px; padding:12px; cursor:pointer;">
                <div style="font-weight:800; color:#0F766E; font-size:13px;">Substernal Chest Heaviness</div>
                <div style="font-size:12px; color:#334155;">Classic myocardial ischemic pain (angina) caused by adenosine and bradykinin nerve stimulation.</div>
              </div>
              <div class="m7-lab-token-card" data-cat="noise" style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:12px; cursor:pointer;">
                <div style="font-weight:800; color:#64748B; font-size:13px;">Marathon Running History</div>
                <div style="font-size:12px; color:#475569;">Baseline athletic conditioning that explains high baseline vagal tone but does not negate acute ischemia.</div>
              </div>
            </div>
            <button type="button" class="m7-btn-next-lab-step" data-next="2" style="background:#0F766E; color:#ffffff; border:none; padding:10px 22px; border-radius:8px; font-size:13.5px; font-weight:800; cursor:pointer;">
              Proceed to Stage 2: Data & Graphs &rarr;
            </button>
          </div>

          <!-- STEP 2 CONTENT -->
          <div id="m7-lab-step-2" class="m7-lab-step-content" style="display:none;">
            <h3 style="font-size:18px; color:#12355B; margin:0 0 10px;">Stage 2: Oxygen Dissociation & Hemodynamics</h3>
            <p style="font-size:14px; color:#475569; line-height:1.6; margin:0 0 16px;">
              With arterial blood pH 7.28 (acidosis), elevated temperature (38.8°C), and high 2,3-BPG in ischemic skeletal muscles, how does the Hemoglobin-Oxygen dissociation curve shift, and what is the physiological consequence?
            </p>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:20px;">
              <button type="button" class="m7-lab-q2-btn" data-ans="right" style="background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:10px; padding:14px; text-align:left; cursor:pointer;">
                <div style="font-weight:800; color:#12355B; font-size:13.5px; margin-bottom:4px;">A. Rightward Shift (Bohr Effect)</div>
                <div style="font-size:12px; color:#64748B;">Decreased Hb-O2 affinity, elevating P50 and promoting enhanced oxygen unloading into hypoxic cardiac and skeletal tissue.</div>
              </button>
              <button type="button" class="m7-lab-q2-btn" data-ans="left" style="background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:10px; padding:14px; text-align:left; cursor:pointer;">
                <div style="font-weight:800; color:#12355B; font-size:13.5px; margin-bottom:4px;">B. Leftward Shift (Haldane Effect)</div>
                <div style="font-size:12px; color:#64748B;">Increased Hb-O2 affinity, lowering P50 and binding oxygen tightly so tissues cannot extract it.</div>
              </button>
            </div>
            <div id="m7-lab-q2-fb" style="display:none; padding:10px 14px; border-radius:8px; margin-bottom:16px; font-size:13px;"></div>
            <button type="button" class="m7-btn-next-lab-step" data-next="3" style="background:#0F766E; color:#ffffff; border:none; padding:10px 22px; border-radius:8px; font-size:13.5px; font-weight:800; cursor:pointer;">
              Proceed to Stage 3: Logic Cascade &rarr;
            </button>
          </div>

          <!-- STEP 3 CONTENT -->
          <div id="m7-lab-step-3" class="m7-lab-step-content" style="display:none;">
            <h3 style="font-size:18px; color:#12355B; margin:0 0 10px;">Stage 3: Physiological Logic Cascade</h3>
            <p style="font-size:14px; color:#475569; line-height:1.6; margin:0 0 16px;">
              Arrange the physiological cascade in correct chronological sequence following coronary artery occlusion:
            </p>
            <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:20px;">
              <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:8px; padding:10px 14px; font-size:13px; color:#0F766E; font-weight:750;">
                1. Plaque rupture & acute coronary thrombosis obstructing left anterior descending artery.
              </div>
              <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:8px; padding:10px 14px; font-size:13px; color:#0F766E; font-weight:750;">
                2. Cessation of mitochondrial oxidative phosphorylation -> ATP depletion -> Na+/K+ ATPase failure.
              </div>
              <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:8px; padding:10px 14px; font-size:13px; color:#0F766E; font-weight:750;">
                3. Intracellular sodium and calcium overload -> cellular swelling, myocardial contractility failure.
              </div>
              <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:8px; padding:10px 14px; font-size:13px; color:#0F766E; font-weight:750;">
                4. Reduced Stroke Volume & Cardiac Output -> Hypotension (92/58) -> Reflex sympathetic tachycardia (118 bpm).
              </div>
            </div>
            <button type="button" class="m7-btn-next-lab-step" data-next="4" style="background:#0F766E; color:#ffffff; border:none; padding:10px 22px; border-radius:8px; font-size:13.5px; font-weight:800; cursor:pointer;">
              Proceed to Stage 4: Distractor Filter &rarr;
            </button>
          </div>

          <!-- STEP 4 CONTENT -->
          <div id="m7-lab-step-4" class="m7-lab-step-content" style="display:none;">
            <h3 style="font-size:18px; color:#12355B; margin:0 0 10px;">Stage 4: Distractor Detective & Diagnostic Elimination</h3>
            <p style="font-size:14px; color:#475569; line-height:1.6; margin:0 0 16px;">
              Which diagnostic investigation is <strong>CONTRAINDICATED</strong> in this acute presentation? Select the contraindicated test and review the scientific rationale for eliminating incorrect options:
            </p>
            <div style="display:grid; grid-template-columns:1fr; gap:10px; margin-bottom:20px;">
              <div class="m7-lab-q4-opt" data-opt="tmt" style="background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; cursor:pointer;">
                <div style="font-weight:800; color:#12355B; font-size:13.5px;">Treadmill Exercise Stress Test (TMT)</div>
                <div style="font-size:12px; color:#64748B;">Exercise stress testing is strictly contraindicated during active acute myocardial infarction due to fatal arrhythmia and rupture risk.</div>
              </div>
              <div class="m7-lab-q4-opt" data-opt="ecg" style="background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; cursor:pointer;">
                <div style="font-weight:800; color:#12355B; font-size:13.5px;">12-Lead Electrocardiogram (ECG)</div>
                <div style="font-size:12px; color:#64748B;">Immediate first-line diagnostic investigation (indicated within 10 minutes of arrival).</div>
              </div>
              <div class="m7-lab-q4-opt" data-opt="trop" style="background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; cursor:pointer;">
                <div style="font-weight:800; color:#12355B; font-size:13.5px;">High-Sensitivity Cardiac Troponin I/T</div>
                <div style="font-size:12px; color:#64748B;">Gold-standard biochemical marker of myocardial cell death (indicated immediately).</div>
              </div>
            </div>
            <div id="m7-lab-q4-fb" style="display:none; padding:10px 14px; border-radius:8px; margin-bottom:16px; font-size:13px;"></div>
            <button type="button" class="m7-btn-next-lab-step" data-next="5" style="background:#0F766E; color:#ffffff; border:none; padding:10px 22px; border-radius:8px; font-size:13.5px; font-weight:800; cursor:pointer;">
              Proceed to Stage 5: Evidence & Synthesis &rarr;
            </button>
          </div>

          <!-- STEP 5 CONTENT -->
          <div id="m7-lab-step-5" class="m7-lab-step-content" style="display:none;">
            <h3 style="font-size:18px; color:#12355B; margin:0 0 10px;">Stage 5: Scientific Inquiry & Clinical Evidence Synthesis</h3>
            <p style="font-size:14px; color:#475569; line-height:1.6; margin:0 0 16px;">
              You design a clinical trial evaluating whether a novel cardiac cardioprotective peptide reduces infarct size following percutaneous coronary intervention. What is the mandatory negative control?
            </p>
            <div style="background:#F0FDFA; border:1.5px solid #0F766E; border-radius:12px; padding:16px; margin-bottom:20px;">
              <div style="font-weight:800; color:#0F766E; font-size:14px; margin-bottom:6px;">Scientific Experimental Standard:</div>
              <p style="font-size:13px; color:#334155; line-height:1.6; margin:0;">
                A randomized, double-blind vehicle-placebo infusion (identical sterile saline solution delivered under identical perfusion protocol) to isolate the pharmacological biochemical activity of the peptide from catheterization/saline volume effects.
              </p>
            </div>
            <div style="background:#DCFCE7; border:1.5px solid #86EFAC; border-radius:12px; padding:20px; text-align:center;">
              <div style="font-size:18px; font-weight:900; color:#166534; margin-bottom:6px;">
                INVESTIGATION COMPLETE: 100% MASTERY
              </div>
              <p style="font-size:13.5px; color:#166534; margin:0 0 16px;">
                You have successfully executed all 5 stages of clinical reasoning, applying the principles of Chapter 1 through Chapter 7.
              </p>
              <button type="button" class="neet-btn-back-to-m7-detail" style="background:#166534; color:#FFFFFF; border:none; padding:12px 28px; border-radius:10px; font-size:14px; font-weight:850; cursor:pointer; box-shadow:0 4px 12px rgba(22,101,52,0.25);">
                Return to Module 7 Dashboard &rarr;
              </button>
            </div>
          </div>

        </div>

      </div>
    `;
  };

  // -----------------------------------------------------------------------
  // 7. CLIENT-SIDE QUIZ, HINT & CHALLENGE DATA
  // -----------------------------------------------------------------------
  window.NEET_M7_QUIZ_DATA = {
    1: {
      q1: { correct: 'B', exp: "Conceptual understanding transforms isolated facts into predictive explanatory models that generalize to novel physiological systems." },
      q2: { correct: 'C', exp: "The ladder progresses sequentially: Remembering facts -> Explaining mechanisms -> Applying to standard cases -> Analyzing multi-variable relationships -> Predicting outcomes in novel systems." },
      q3: { correct: 'A', exp: "Evaluating why a chosen answer is correct builds metacognitive calibration, helping students distinguish genuine mechanistic insight from lucky guesses." },
      q4: { correct: 'D', exp: "According to Fick's Law, diffusion rate is directly proportional to membrane surface area and concentration gradient, and inversely proportional to diffusion distance." }
    },
    2: {
      q1: { correct: 'B', exp: "Spotting restrictive operators such as 'EXCEPT', 'NOT', or 'INCORRECT' prevents reversing the intended scientific evaluation criteria." },
      q2: { correct: 'C', exp: "Classifying the question into archetypes (e.g. direct concept, data interpretation, assertion-reasoning) guides the most time-efficient problem-solving strategy." },
      q3: { correct: 'D', exp: "Rigorous scientific elimination relies on falsifying options via physical contradictions, incorrect units, or overgeneralizations, not arbitrary guesswork." },
      q4: { correct: 'A', exp: "Mitral valve closure occurs at end-diastole marking the onset of isovolumetric ventricular contraction before aortic valve opening." }
    },
    3: {
      q1: { correct: 'A', exp: "The independent variable is systematically manipulated by the experimenter (conventionally on the x-axis), while the dependent variable is the measured biological response (on the y-axis)." },
      q2: { correct: 'C', exp: "Truncating the vertical axis exaggerates visual slope differences, giving an illusion of drastic percentage change when baseline shifts are minimal." },
      q3: { correct: 'B', exp: "Observing that two variables rise concurrently in a data table indicates correlation; asserting causation requires controlled mechanistic evidence." },
      q4: { correct: 'D', exp: "Increased H+ (acidosis) and CO2 stabilize the T-state of hemoglobin, shifting the dissociation curve to the right and promoting oxygen unloading in metabolizing tissues." }
    },
    4: {
      q1: { correct: 'C', exp: "The sequence Read -> Identify -> Represent -> Plan -> Solve -> Check -> Explain prevents cognitive overload and calculation errors on complex multi-tier problems." },
      q2: { correct: 'B', exp: "Isolating given values, underlying physiological principles, and clinical distractors ensures effort is focused exclusively on the target variable." },
      q3: { correct: 'A', exp: "Locating the exact step where an erroneous physical assumption or arithmetic inversion occurred prevents cascading errors down the solution pathway." },
      q4: { correct: 'D', exp: "Muscle contraction increases ADP and H+, stimulating local vasodilation, sympathetic tachycardia, and increased minute ventilation to meet metabolic oxygen demand." }
    },
    5: {
      q1: { correct: 'B', exp: "Forcing cognitive retrieval strengthens synaptic connections and diagnostic recall pathways far more effectively than passive re-exposure." },
      q2: { correct: 'C', exp: "Spaced retrieval sessions timed just before memory decay flatten the Ebbinghaus forgetting curve, consolidating knowledge into long-term memory." },
      q3: { correct: 'A', exp: "Diagnosing whether an error arose from conceptual deficiency, misreading, or calculation failure dictates the specific corrective intervention needed." },
      q4: { correct: 'D', exp: "Interleaving different subjects and problem types forces the brain to actively discriminate underlying principles rather than relying on rote block repetition." }
    },
    6: {
      q1: { correct: 'B', exp: "Solving Green (immediate confidence) questions first secures foundational marks and builds exam momentum before tackling Yellow (moderate work) questions." },
      q2: { correct: 'C', exp: "Spending excessive minutes defending time already invested in a stuck problem robs valuable time from accessible remaining questions." },
      q3: { correct: 'A', exp: "If after 60 seconds no viable solution trajectory is established, strategically flagging and moving forward preserves paper-wide time management." },
      q4: { correct: 'D', exp: "Empirical exam research shows answers should only be changed when a clear misreading or factual contradiction is definitively recognized, not on vague second-guessing." }
    },
    7: {
      q1: { correct: 'A', exp: "A scientific hypothesis must make specific, empirically falsifiable predictions under controlled experimental conditions." },
      q2: { correct: 'C', exp: "A negative control confirms the baseline response in the absence of treatment, while a positive control demonstrates the assay can detect a known effect." },
      q3: { correct: 'B', exp: "Non-random cohort recruitment or high attrition distorts study outcomes, creating spurious associations that fail to replicate in general populations." },
      q4: { correct: 'D', exp: "Evaluating a diagnostic test requires balancing sensitivity, specificity, disease prevalence, and biological plausibility rather than relying on isolated metrics." }
    }
  };

  window.NEET_M7_HINT_DATA = {
    1: {
      h1: "<strong>Hint 1 (Cellular Oxygen Sensor):</strong> Normoxic cells target Hypoxia-Inducible Factor 1-alpha (HIF-1a) for proteasomal degradation via prolyl hydroxylase ubiquitination.",
      h2: "<strong>Hint 2 (Renal Glycoprotein Hormone):</strong> Hypoxia stabilizes HIF-1a, translocating it to the nucleus to induce renal Erythropoietin (EPO) transcription.",
      sol: "<strong>Complete Clinical Solution:</strong><br>1. <em>Cellular Level:</em> In hypoxia, prolyl hydroxylases lack oxygen substrate, allowing HIF-1a to dimerize with HIF-1b.<br>2. <em>Organ Level:</em> Interstitial fibroblasts in the renal cortex synthesize EPO and secrete it into the circulation.<br>3. <em>Systemic Response:</em> Circulating EPO binds receptors on erythroid progenitor cells in bone marrow, increasing hematocrit and oxygen-carrying capacity."
    },
    2: {
      h1: "<strong>Hint 1 (Negative Keyword):</strong> Carefully identify 'EXCEPT' or 'NOT' to invert the evaluation criteria from acidic to basic.",
      h2: "<strong>Hint 2 (Side-Chain Chemistry):</strong> Histidine, lysine, and arginine contain amino-containing positively charged basic side chains at physiological pH.",
      sol: "<strong>Complete Option Elimination Solution:</strong><br>1. <em>Stem Analysis:</em> 'Which of the following is NOT an essential basic amino acid?' requires finding either a non-basic or non-essential residue.<br>2. <em>Elimination:</em> Lysine and Arginine are positively charged basic residues. Glutamic acid has a carboxylic acid side chain (acidic), not basic.<br>3. <em>Verification:</em> Glutamic acid is correctly eliminated as the non-basic exception."
    },
    3: {
      h1: "<strong>Hint 1 (Axis Analysis):</strong> Verify that the x-axis represents substrate concentration [S] and y-axis represents reaction velocity (V).",
      h2: "<strong>Hint 2 (Enzyme Inhibition):</strong> Competitive inhibitors increase apparent Km (shifting curve rightward) while leaving Vmax unchanged at saturating substrate.",
      sol: "<strong>Complete Graph Interpretation Solution:</strong><br>1. <em>Independent Variable:</em> Substrate concentration [S] (mmol/L).<br>2. <em>Dependent Variable:</em> Initial velocity V0 (umol/min).<br>3. <em>Kinetic Deduction:</em> Because competitive inhibitors compete for the active site, high [S] displaces the inhibitor, allowing Vmax to remain identical while Km increases."
    },
    4: {
      h1: "<strong>Hint 1 (Stage 1 Read & Identify):</strong> Note all given physical quantities: Stroke Volume = 70 mL, Heart Rate = 72 bpm, Mean Arterial Pressure = 95 mmHg.",
      h2: "<strong>Hint 2 (Stage 2 Formulas):</strong> Cardiac Output = SV x HR = 70 x 72 = 5040 mL/min = 5.04 L/min. Systemic Vascular Resistance = MAP / CO.",
      sol: "<strong>Complete Decomposition Solution:</strong><br>1. <em>Step 1:</em> Calculate CO = 0.070 L x 72 bpm = 5.04 L/min.<br>2. <em>Step 2:</em> SVR = (95 mmHg - 5 mmHg) / 5.04 L/min = 17.8 mmHg/(L/min).<br>3. <em>Sanity Check:</em> Units and order of magnitude match normal physiological parameters."
    },
    5: {
      h1: "<strong>Hint 1 (Active Retrieval):</strong> Testing yourself generates strong retrieval cues, whereas passive re-reading only fosters fluency illusions.",
      h2: "<strong>Hint 2 (Error Taxonomy):</strong> Differentiate conceptual gaps from misreading or arithmetic execution failures.",
      sol: "<strong>Complete Learning System Solution:</strong><br>1. <em>Active Recall:</em> Blank-sheet retrieval strengthens synapses more than highlighting.<br>2. <em>Mistake Analysis:</em> Logging missed questions into error archetypes prevents recurrent calculation or conceptual traps."
    },
    6: {
      h1: "<strong>Hint 1 (Triage Strategy):</strong> Green questions are solved in pass 1 within 45 seconds. Yellow questions require structured work and are tagged for pass 2.",
      h2: "<strong>Hint 2 (Sunk Cost Rescue):</strong> If no progress is achieved after 60 seconds on a complex problem, immediately flag and move on.",
      sol: "<strong>Complete Strategy Solution:</strong><br>1. <em>Pass 1:</em> Secure 60-70% of straightforward questions first.<br>2. <em>Pass 2:</em> Tackle Yellow calculation questions with remaining time.<br>3. <em>Time Audit:</em> Preserves stamina and prevents missing easy marks at the end of the paper."
    },
    7: {
      h1: "<strong>Hint 1 (Hypothesis Criteria):</strong> A scientific hypothesis must be testable and capable of being proven false by empirical measurement.",
      h2: "<strong>Hint 2 (Control Utility):</strong> A negative control provides a baseline measurement in the absence of the independent variable.",
      sol: "<strong>Complete Scientific Thinking Solution:</strong><br>1. <em>Falsifiability:</em> Formulate 'If [Independent Variable], then [Dependent Variable] under controlled conditions.'<br>2. <em>Controls:</em> Parallel vehicle controls isolate active intervention effects from solvent or procedural artifacts."
    }
  };

  window.NEET_M7_CHALLENGE_DATA = {
    1: {
      c1: {
        recall: { correct: false, text: "Recalling definitions is Tier 1. Predicting functional consequences in an altered physiological state is Tier 5." },
        predict: { correct: true, text: "Mechanistic prediction requires integrating countercurrent multiplication with pharmacological transporter inhibition." }
      },
      c2: {
        thickness: { correct: true, text: "Pulmonary edema expands the interstitial fluid barrier, increasing diffusion distance (T) and reducing gas flux via Fick's Law." },
        constant: { correct: false, text: "The physical diffusion constant of oxygen in water/tissue is an invariant chemical property that does not change." }
      }
    },
    2: {
      c1: {
        positive: { correct: false, text: "Selecting a basic amino acid ignores the negative operator 'EXCEPT'." },
        except: { correct: true, text: "Spotting 'EXCEPT' inverts the task: identify the non-basic amino acid (glutamic acid, which is acidic)." }
      },
      c2: {
        fact: { correct: false, text: "Cardiac cycle phases are sequential physical events, not disconnected isolated facts." },
        sequence: { correct: true, text: "Classifying this as a Sequential Mechanism question directs you to map valve closure to ventricular pressure curves." }
      }
    },
    3: {
      c1: {
        temp: { correct: true, text: "Temperature is systematically manipulated across incubation chambers, making it the independent variable (x-axis)." },
        growth: { correct: false, text: "Colony count is the biological outcome measured in response to temperature (dependent variable, y-axis)." }
      },
      c2: {
        exaggerate: { correct: true, text: "Truncating the y-axis to start at 95 instead of 0 creates a misleading visual slope that exaggerates minor differences." },
        accurate: { correct: false, text: "Truncated origins visually distort percentage shifts, frequently misleading rapid readers." }
      }
    },
    4: {
      c1: {
        1: { correct: false, text: "Step 1 correctly identified the given variables." },
        2: { correct: true, text: "Step 2 inverted the formula (dividing resistance by pressure instead of pressure by flow)." }
      },
      c2: {
        after: { correct: true, text: "Filtering out clinical distractors AFTER reading the complete clinical question prevents premature diagnostic closure." },
        before: { correct: false, text: "Filtering before reading the full stem risks discarding essential context needed for proper problem formulation." }
      }
    },
    5: {
      c1: {
        concept: { correct: false, text: "The student correctly understood the biological mechanism; the final score suffered from arithmetic miscalculation." },
        arithmetic: { correct: true, text: "The error occurred during numerical computation, indicating an arithmetic execution fault rather than conceptual deficiency." }
      },
      c2: {
        interleave: { correct: true, text: "Interleaving forces the brain to actively identify which principle applies, enhancing long-term retrieval and discrimination." },
        blocked: { correct: false, text: "Massed blocking gives an illusion of mastery during practice but produces rapid memory decay." }
      }
    },
    6: {
      c1: {
        green: { correct: false, text: "Spending 4 minutes defending time already invested is a Red sunk-cost trap." },
        red: { correct: true, text: "Recognizing when to abandon an unproductive question preserves crucial minutes for the remainder of the exam." }
      },
      c2: {
        rescue: { correct: true, text: "The 60-second rescue rule dictates flagging stalled questions immediately to safeguard overall paper pacing." },
        persist: { correct: false, text: "Stubborn persistence on an intractable question causes severe time crises on accessible remaining questions." }
      }
    },
    7: {
      c1: {
        falsifiable: { correct: true, text: "A scientific hypothesis must generate clear, measurable predictions that empirical observation could disprove." },
        unfalsifiable: { correct: false, text: "Vague, non-testable claims cannot be evaluated using the empirical scientific method." }
      },
      c2: {
        neg: { correct: true, text: "A vehicle-negative control proves that observed pharmacological effects are not artifacts of the delivery solution." },
        pos: { correct: false, text: "A positive control verifies that the experimental assay works, but does not isolate baseline vehicle effects." }
      }
    }
  };

  // -----------------------------------------------------------------------
  // 8. GLOBAL EVENT DELEGATION FOR MODULE 7
  // -----------------------------------------------------------------------
  document.addEventListener("keydown", handleNEETM7GlobalKeydown);
  document.addEventListener("click", handleNEETM7GlobalClick);

  function handleNEETM7GlobalKeydown(e) {
    if (e.key === "Enter" || e.key === " ") {
      const optCard = document.activeElement && document.activeElement.closest(".neet-mock-opt-card");
      if (optCard) {
        e.preventDefault();
        optCard.click();
      }
    }
  }

  function handleNEETM7GlobalClick(e) {
    const t = e.target;
    if (!t) return;

    // A. Start / Resume / Retry Module 7 Mock Test
    const startM7MockBtn = t.closest("#btn-start-neet-m7-mock, .neet-btn-start-mock[data-mod='7']");
    if (startM7MockBtn) {
      e.preventDefault();
      e.stopPropagation();
      const mockStatus = (window.AppState && window.AppState.neetM7MockStatus);
      const isRetry = mockStatus && (mockStatus.hasPassed || (mockStatus.attemptsCount > 0 && !mockStatus.hasActiveAttempt));
      if (typeof window.startNEETModuleMock === "function") {
        window.startNEETModuleMock(7, Boolean(isRetry));
      }
      return;
    }

    // B. View Latest / Past Attempt Result
    const viewPastBtn = t.closest("#btn-view-neet-m7-latest-result, .neet-btn-view-result[data-mod='7']");
    if (viewPastBtn) {
      e.preventDefault();
      e.stopPropagation();
      const attId = parseInt(viewPastBtn.getAttribute("data-att-id"), 10);
      if (attId && typeof window.loadNEETMockAttemptReview === "function") {
        window.loadNEETMockAttemptReview(attId, 7);
      }
      return;
    }

    // C. Click Option Card in Active Module 7 Mock
    const optCard = t.closest(".neet-mock-opt-card");
    if (optCard) {
      const activeMock = (window.AppState && window.AppState.activeNEETMock);
      const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || (activeMock && activeMock.moduleId);
      if (curMod === 7 && activeMock) {
        e.preventDefault();
        e.stopPropagation();
        const optKey = optCard.getAttribute("data-opt-key") || optCard.getAttribute("data-opt");
        const qIndex = activeMock.currentQIndex || 0;
        const qNum = activeMock.questions[qIndex].question_order;
        if (!activeMock.answers) activeMock.answers = {};
        activeMock.answers[qNum] = optKey;
        if (typeof window.saveNEETMockAnswer === "function") {
          window.saveNEETMockAnswer(qNum, optKey);
        }

        // Visual update
        const parent = optCard.parentElement;
        if (parent) {
          parent.querySelectorAll(".neet-mock-opt-card").forEach(c => {
            c.classList.remove("selected");
            c.style.border = "1.5px solid #CBD5E1";
            c.style.background = "#ffffff";
            const b = c.querySelector(".neet-mock-opt-badge");
            if (b) { b.style.background = "#F1F5F9"; b.style.color = "#1E293B"; }
          });
        }
        optCard.classList.add("selected");
        optCard.style.border = "2px solid #0F766E";
        optCard.style.background = "#F0FDFA";
        const badge = optCard.querySelector(".neet-mock-opt-badge");
        if (badge) { badge.style.background = "#0F766E"; badge.style.color = "#ffffff"; }

        // Palette button update
        const palBtn = document.querySelector(`.neet-mock-pal-btn[data-goto-q="${qIndex}"]`);
        if (palBtn) {
          palBtn.classList.remove("unanswered");
          palBtn.classList.add("answered");
        }
      }
      return;
    }

    // D. Mock Previous Button
    const prevMockBtn = t.closest("#btn-neet-mock-prev");
    if (prevMockBtn) {
      const activeMock = (window.AppState && window.AppState.activeNEETMock);
      const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || (activeMock && activeMock.moduleId);
      if (curMod === 7 && activeMock && activeMock.currentQIndex > 0) {
        e.preventDefault();
        e.stopPropagation();
        activeMock.currentQIndex--;
        safeRefreshM7();
      }
      return;
    }

    // E. Mock Next Button
    const nextMockBtn = t.closest("#btn-neet-mock-next");
    if (nextMockBtn) {
      const activeMock = (window.AppState && window.AppState.activeNEETMock);
      const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || (activeMock && activeMock.moduleId);
      if (curMod === 7 && activeMock) {
        e.preventDefault();
        e.stopPropagation();
        if (activeMock.currentQIndex < activeMock.questions.length - 1) {
          activeMock.currentQIndex++;
          safeRefreshM7();
        } else {
          // Trigger submit confirmation modal
          activeMock.showSubmitConfirm = true;
          if (window.AppState) window.AppState.showNEETMockSubmitModal = true;
          safeRefreshM7();
        }
      }
      return;
    }

    // F. Clear Selection Button
    const clearMockBtn = t.closest("#btn-neet-mock-clear");
    if (clearMockBtn) {
      const activeMock = (window.AppState && window.AppState.activeNEETMock);
      const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || (activeMock && activeMock.moduleId);
      if (curMod === 7 && activeMock) {
        e.preventDefault();
        e.stopPropagation();
        const qIndex = activeMock.currentQIndex || 0;
        const qNum = activeMock.questions[qIndex].question_order;
        if (activeMock.answers) delete activeMock.answers[qNum];
        if (typeof window.saveNEETMockAnswer === "function") {
          window.saveNEETMockAnswer(qNum, "");
        }
        safeRefreshM7();
      }
      return;
    }

    // G. Palette Jump Buttons
    const palBtn = t.closest(".neet-mock-pal-btn[data-goto-q]");
    if (palBtn) {
      const activeMock = (window.AppState && window.AppState.activeNEETMock);
      const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || (activeMock && activeMock.moduleId);
      if (curMod === 7 && activeMock) {
        e.preventDefault();
        e.stopPropagation();
        const targetIdx = parseInt(palBtn.getAttribute("data-goto-q"), 10);
        if (!isNaN(targetIdx) && targetIdx >= 0 && targetIdx < activeMock.questions.length) {
          activeMock.currentQIndex = targetIdx;
          safeRefreshM7();
        }
      }
      return;
    }

    // H. Trigger Submit Modal Buttons
    const triggerSubmitBtn = t.closest("#btn-trigger-neet-mock-submit, #btn-palette-neet-submit");
    if (triggerSubmitBtn) {
      const activeMock = (window.AppState && window.AppState.activeNEETMock);
      const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || (activeMock && activeMock.moduleId);
      if (curMod === 7 && activeMock) {
        e.preventDefault();
        e.stopPropagation();
        activeMock.showSubmitConfirm = true;
        if (window.AppState) window.AppState.showNEETMockSubmitModal = true;
        safeRefreshM7();
      }
      return;
    }

    // I. Cancel Submit Modal
    const cancelSubmitBtn = t.closest("#btn-cancel-neet-mock-submit, .neet-btn-cancel-submit");
    if (cancelSubmitBtn) {
      const activeMock = (window.AppState && window.AppState.activeNEETMock);
      const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || (activeMock && activeMock.moduleId);
      if (curMod === 7 && activeMock) {
        e.preventDefault();
        e.stopPropagation();
        activeMock.showSubmitConfirm = false;
        if (window.AppState) window.AppState.showNEETMockSubmitModal = false;
        safeRefreshM7();
      }
      return;
    }

    // J. Confirm Final Submit
    const confirmSubmitBtn = t.closest("#btn-confirm-neet-mock-submit, .neet-btn-confirm-submit");
    if (confirmSubmitBtn) {
      const activeMock = (window.AppState && window.AppState.activeNEETMock);
      const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || (activeMock && activeMock.moduleId);
      if (curMod === 7 && activeMock) {
        e.preventDefault();
        e.stopPropagation();
        if (typeof window.submitNEETModuleMock === "function") {
          window.submitNEETModuleMock(7);
        }
      }
      return;
    }

    // K. Retake Mock from Result Screen
    const retryFromResBtn = t.closest("#btn-result-retry-neet-mock");
    if (retryFromResBtn) {
      e.preventDefault();
      e.stopPropagation();
      if (typeof window.startNEETModuleMock === "function") {
        window.startNEETModuleMock(7, true);
      }
      return;
    }

    // L. Return to Module 7 from Result Screen
    const backToM7FromRes = t.closest("#btn-back-to-module7-from-result, #btn-back-to-module7-from-result-bottom");
    if (backToM7FromRes) {
      e.preventDefault();
      e.stopPropagation();
      if (window.AppState) {
        window.AppState.neetViewMode = "module_detail";
        window.AppState.neetActiveModuleSeq = 7;
      }
      safeRefreshM7();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // M. Filter Buttons in Review Dashboard
    const filterBtn = t.closest(".neet-review-filter-btn");
    if (filterBtn) {
      e.preventDefault();
      e.stopPropagation();
      const f = filterBtn.getAttribute("data-review-filter") || "all";
      if (window.AppState) {
        window.AppState.neetMockReviewFilter = f;
      }
      safeRefreshM7();
      return;
    }

    // N. Scroll to Reviews Anchor
    const scrollRevBtn = t.closest("#btn-scroll-to-reviews");
    if (scrollRevBtn) {
      e.preventDefault();
      e.stopPropagation();
      const el = document.getElementById("neet-mock-reviews-anchor");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    // 0. Back to All Modules List (.neet-btn-back-to-modules, .neet-btn-back-to-roadmap, .neet-btn-back-modules)
    {
      if (t.closest(".neet-btn-back-to-modules, .neet-btn-back-to-roadmap, .neet-btn-back-modules")) {
        e.preventDefault();
        if (window.AppState) {
          window.AppState.neetViewMode = "modules";
          window.AppState.neetActiveModuleSeq = null;
          window.AppState.neetActiveChapterSeq = null;
          window.AppState.neetM7SubView = null;
        }
        safeRefreshM7();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }

    // 1. Open Chapter Button (.neet-btn-open-chapter[data-mod="7"])
    {
      const btn = t.closest(".neet-btn-open-chapter");
      if (btn && btn.getAttribute("data-mod") === "7") {
        e.preventDefault();
        const seq = parseInt(btn.getAttribute("data-seq"), 10) || 1;
        if (window.AppState) {
          window.AppState.neetViewMode = "chapter";
          window.AppState.neetM7SubView = null;
          window.AppState.neetActiveModuleSeq = 7;
          window.AppState.neetActiveChapterSeq = seq;
          window.AppState.neetActiveChapterNum = seq;
        }
        safeRefreshM7();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }

    // 2. Back to Module 7 Overview (.neet-btn-back-to-m7-detail)
    {
      if (t.closest(".neet-btn-back-to-m7-detail")) {
        e.preventDefault();
        if (window.AppState) {
          window.AppState.neetViewMode = "module_detail";
          window.AppState.neetM7SubView = null;
          window.AppState.neetActiveModuleSeq = 7;
        }
        safeRefreshM7();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }

    // 3. Launch Future Medical Learner Lab (.btn-launch-m7-learner-lab)
    {
      if (t.closest(".btn-launch-m7-learner-lab")) {
        e.preventDefault();
        if (window.AppState) {
          window.AppState.neetViewMode = "module_detail";
          window.AppState.neetM7SubView = "learner_lab";
          window.AppState.neetActiveModuleSeq = 7;
        }
        safeRefreshM7();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }

    // 4. Learner Lab Stage Switching
    {
      const tab = t.closest(".m7-lab-tab");
      if (tab) {
        e.preventDefault();
        const step = tab.getAttribute("data-step");
        document.querySelectorAll(".m7-lab-tab").forEach(tb => {
          tb.classList.remove("active");
          tb.style.background = "#F1F5F9";
          tb.style.color = "#475569";
        });
        tab.classList.add("active");
        tab.style.background = "#0F766E";
        tab.style.color = "#ffffff";

        document.querySelectorAll(".m7-lab-step-content").forEach(sc => { sc.style.display = "none"; });
        const targetStep = document.getElementById(`m7-lab-step-${step}`);
        if (targetStep) targetStep.style.display = "block";
        return;
      }

      const nextBtn = t.closest(".m7-btn-next-lab-step");
      if (nextBtn) {
        e.preventDefault();
        const nextStep = nextBtn.getAttribute("data-next");
        const nextTab = document.querySelector(`.m7-lab-tab[data-step="${nextStep}"]`);
        if (nextTab) nextTab.click();
        return;
      }

      // Stage 2 Question
      const q2Btn = t.closest(".m7-lab-q2-btn");
      if (q2Btn) {
        e.preventDefault();
        const ans = q2Btn.getAttribute("data-ans");
        const fb = document.getElementById("m7-lab-q2-fb");
        if (fb) {
          fb.style.display = "block";
          if (ans === "right") {
            fb.style.background = "#F0FDF4";
            fb.style.border = "1.5px solid #86EFAC";
            fb.style.color = "#166534";
            fb.innerHTML = "<strong>Correct!</strong> Acidosis and elevated temperature stabilize the T-state, shifting the Hb-O2 curve to the right to deliver oxygen to hypoxic tissues.";
          } else {
            fb.style.background = "#FEF2F2";
            fb.style.border = "1.5px solid #FECACA";
            fb.style.color = "#991B1B";
            fb.innerHTML = "<strong>Incorrect.</strong> Acidosis, elevated temperature, and 2,3-BPG induce a RIGHTWARD shift (Bohr effect), not leftward.";
          }
        }
        return;
      }

      // Stage 4 Question
      const q4Opt = t.closest(".m7-lab-q4-opt");
      if (q4Opt) {
        e.preventDefault();
        const opt = q4Opt.getAttribute("data-opt");
        const fb = document.getElementById("m7-lab-q4-fb");
        if (fb) {
          fb.style.display = "block";
          if (opt === "tmt") {
            fb.style.background = "#F0FDF4";
            fb.style.border = "1.5px solid #86EFAC";
            fb.style.color = "#166534";
            fb.innerHTML = "<strong>Correct Identification!</strong> Treadmill Stress Testing is strictly contraindicated in acute coronary syndrome. ECG and Troponin are mandatory first-line tests.";
          } else {
            fb.style.background = "#FEF2F2";
            fb.style.border = "1.5px solid #FECACA";
            fb.style.color = "#991B1B";
            fb.innerHTML = "<strong>Incorrect.</strong> This test is indicated and urgent. Exercise stress testing (TMT) is the test that is strictly contraindicated during active infarction.";
          }
        }
        return;
      }
    }

    // 5. Chapter Completion Button (.btn-complete-neet-m7-ch)
    {
      const completeBtn = t.closest(".btn-complete-neet-m7-ch");
      if (completeBtn) {
        e.preventDefault();
        const chSeq = parseInt(completeBtn.getAttribute("data-ch"), 10);
        const studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 1;
        const chInfo = window.NEET_M7_CHAPTERS.find(c => c.num === chSeq);
        const chapterId = chInfo ? chInfo.id : (150 + chSeq);

        fetch(`/api/neet/chapters/${chapterId}/complete`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            studentId,
            contentViewed: true,
            interactiveCompleted: true,
            knowledgeCheckCompleted: true
          })
        })
        .then(r => r.json())
        .then(res => {
          if (res.success) {
            completeBtn.style.background = "#15803D";
            completeBtn.innerHTML = "Chapter 0" + chSeq + " Verified & Completed!";
            if (window.AppState) {
              window.AppState.neetCompletedChapters = window.AppState.neetCompletedChapters || [];
              if (!window.AppState.neetCompletedChapters.includes(chapterId)) {
                window.AppState.neetCompletedChapters.push(chapterId);
              }
              window.AppState.neetCompletedChapterNums = window.AppState.neetCompletedChapterNums || [];
              if (!window.AppState.neetCompletedChapterNums.includes(chSeq)) {
                window.AppState.neetCompletedChapterNums.push(chSeq);
              }
            }
            setTimeout(() => {
              if (chSeq < 7) {
                if (window.AppState) {
                  window.AppState.neetActiveChapterSeq = chSeq + 1;
                  window.AppState.neetActiveChapterNum = chSeq + 1;
                }
                safeRefreshM7();
                window.scrollTo({ top: 0, behavior: "smooth" });
              } else {
                if (window.AppState) {
                  window.AppState.neetViewMode = "module_detail";
                  window.AppState.neetActiveModuleSeq = 7;
                }
                safeRefreshM7();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }, 700);
          } else {
            alert(res.error || "Could not mark chapter complete.");
          }
        })
        .catch(err => {
          console.error("Error completing chapter:", err);
        });
        return;
      }
    }

    // 5b. Worked Example Tab Switcher (.m7-ex-tab)
    {
      const exTab = t.closest(".m7-ex-tab");
      if (exTab) {
        e.preventDefault();
        const ch = exTab.getAttribute("data-ch");
        const ex = exTab.getAttribute("data-ex");
        const parentBar = exTab.parentElement;
        if (parentBar) {
          parentBar.querySelectorAll(".m7-ex-tab").forEach(tab => {
            tab.classList.remove("active");
            tab.style.background = "#FFFFFF";
            tab.style.color = "#475569";
            tab.style.borderColor = "#CBD5E1";
          });
        }
        exTab.classList.add("active");
        exTab.style.background = "#0F766E";
        exTab.style.color = "#FFFFFF";
        exTab.style.borderColor = "#0F766E";

        // Hide all 4 panels for this chapter, show selected
        for (let i = 1; i <= 4; i++) {
          const p = document.getElementById(`m7-ch${ch}-ex${i}-panel`);
          if (p) {
            p.style.display = (String(i) === String(ex)) ? "block" : "none";
          }
        }
        return;
      }
    }

    // 6. MCQ Option Card Selection (.m7-opt-card)
    {
      const chOptCard = t.closest(".m7-opt-card");
      if (chOptCard) {
        const parentGroup = chOptCard.parentElement;
        const radio = chOptCard.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;

        if (parentGroup) {
          parentGroup.querySelectorAll(".m7-opt-card").forEach(c => {
            c.classList.remove("selected");
            c.style.borderColor = "#CBD5E1";
            c.style.background = "#FFFFFF";
          });
        }
        chOptCard.classList.add("selected");
        chOptCard.style.borderColor = "#0F766E";
        chOptCard.style.background = "#F0FDFA";
        return;
      }
    }

    // 7. Progressive Hint Buttons (.m7-hint-btn)
    {
      const hintBtn = t.closest(".m7-hint-btn");
      if (hintBtn) {
        e.preventDefault();
        const id = hintBtn.id || "";
        const m = id.match(/btn-m7-ch(\d+)-hint(?:(\d+)|-sol)/);
        if (m) {
          const chSeq = parseInt(m[1], 10);
          const hintType = m[2] ? ("h" + m[2]) : "sol";
          const panel = document.getElementById(`m7-ch${chSeq}-hint-panel`);
          const hData = window.NEET_M7_HINT_DATA && window.NEET_M7_HINT_DATA[chSeq];
          if (panel && hData && hData[hintType]) {
            panel.style.display = "block";
            panel.style.background = "#F0FDFA";
            panel.style.border = "1.5px solid #0F766E";
            panel.style.borderRadius = "10px";
            panel.style.padding = "16px";
            panel.style.marginTop = "14px";
            panel.style.color = "#1E293B";
            panel.style.fontSize = "13.5px";
            panel.style.lineHeight = "1.65";
            panel.innerHTML = hData[hintType];
            panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        }
        return;
      }
    }

    // 8. Interactive Challenge Buttons (m7-chX-c1-btn, m7-chX-c2-btn)
    {
      const chBtn = t.closest('button[class*="m7-ch"]');
      if (chBtn) {
        const cls = chBtn.className;
        const m = cls.match(/m7-ch(\d+)-(c\d+)-btn/);
        if (m) {
          e.preventDefault();
          const chSeq = parseInt(m[1], 10);
          const cNum = m[2];
          const fb = document.getElementById(`m7-ch${chSeq}-${cNum}-fb`);
          const ansKey = chBtn.getAttribute("data-type") || chBtn.getAttribute("data-ans") || chBtn.getAttribute("data-tier") || chBtn.getAttribute("data-step");
          const cData = window.NEET_M7_CHALLENGE_DATA && window.NEET_M7_CHALLENGE_DATA[chSeq] && window.NEET_M7_CHALLENGE_DATA[chSeq][cNum];
          if (cData && cData[ansKey]) {
            const res = cData[ansKey];
            const parent = chBtn.parentElement;
            if (parent) {
              parent.querySelectorAll(`button[class*="m7-ch${chSeq}-${cNum}-btn"]`).forEach(b => {
                b.style.borderColor = "#CBD5E1";
                b.style.background = "#FFFFFF";
                b.style.color = "#334155";
              });
            }
            chBtn.style.background = res.correct ? "#F0FDF4" : "#FEF2F2";
            chBtn.style.borderColor = res.correct ? "#16A34A" : "#EF4444";
            chBtn.style.color = res.correct ? "#166534" : "#991B1B";
            if (fb) {
              fb.style.display = "block";
              fb.style.background = res.correct ? "#F0FDF4" : "#FEF2F2";
              fb.style.border = res.correct ? "1.5px solid #86EFAC" : "1.5px solid #FECACA";
              fb.style.color = res.correct ? "#166534" : "#991B1B";
              fb.innerHTML = (res.correct ? "<strong>Correct!</strong> " : "<strong>Incorrect.</strong> ") + res.text;
            }
          }
          return;
        }
      }
    }

    // 9. Submit Chapter Knowledge Check Assessment (.btn-submit-m7-quiz)
    {
      const quizSubmitBtn = t.closest(".btn-submit-m7-quiz");
      if (quizSubmitBtn) {
        e.preventDefault();
        const chSeq = parseInt(quizSubmitBtn.getAttribute("data-ch"), 10) || 1;
        const qData = window.NEET_M7_QUIZ_DATA && window.NEET_M7_QUIZ_DATA[chSeq];
        if (!qData) {
          console.warn("No quiz data for chapter", chSeq);
          return;
        }

        const studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 1;
        const answers = {};
        let score = 0;
        let allAnswered = true;

        for (let qNum = 1; qNum <= 4; qNum++) {
          const qKey = `m7_ch${chSeq}_q${qNum}`;
          const radios = document.querySelectorAll(`input[name="${qKey}"]`);
          let selectedVal = "";
          radios.forEach(r => { if (r.checked) selectedVal = r.value; });
          answers[qKey] = selectedVal;

          const fb = document.getElementById(`m7-ch${chSeq}-q${qNum}-fb`);
          const target = qData["q" + qNum];

          if (!selectedVal) {
            allAnswered = false;
            if (fb) {
              fb.style.display = "block";
              fb.style.background = "#FEF3C7";
              fb.style.border = "1.5px solid #FCD34D";
              fb.style.color = "#92400E";
              fb.innerHTML = `<strong>Attention:</strong> Please select an answer option for Question ${qNum} before submitting.`;
            }
          } else {
            const isCorrect = (selectedVal.toUpperCase() === target.correct.toUpperCase());
            if (isCorrect) score++;

            if (fb) {
              fb.style.display = "block";
              if (isCorrect) {
                fb.style.background = "#F0FDF4";
                fb.style.border = "1.5px solid #86EFAC";
                fb.style.color = "#166534";
                fb.innerHTML = `<strong>Correct (${target.correct}):</strong> ${target.exp}`;
              } else {
                fb.style.background = "#FEF2F2";
                fb.style.border = "1.5px solid #FECACA";
                fb.style.color = "#991B1B";
                fb.innerHTML = `<strong>Incorrect (Selected ${selectedVal}):</strong> The scientifically correct answer is <strong>Option ${target.correct}</strong>.<br>${target.exp}`;
              }
            }
          }
        }

        const badge = document.getElementById(`m7-ch${chSeq}-quiz-score-badge`);
        if (badge && allAnswered) {
          badge.style.display = "inline-block";
          if (score >= 3) {
            badge.style.background = "#DCFCE7";
            badge.style.color = "#166534";
            badge.style.border = "1.5px solid #86EFAC";
            badge.innerHTML = `Assessment Passed: ${score}/4 (${score * 25}%) — Excellent Concept Mastery!`;
          } else {
            badge.style.background = "#FEF3C7";
            badge.style.color = "#92400E";
            badge.style.border = "1.5px solid #FCD34D";
            badge.innerHTML = `Score: ${score}/4 (${score * 25}%) — Passing standard is 3/4 (75%). Review the clinical rationales above and retake.`;
          }
          badge.scrollIntoView({ behavior: "smooth", block: "nearest" });

          // Also submit to backend
          fetch(`/api/neet/modules/7/chapters/${chSeq}/quiz`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ studentId, answers })
          })
          .then(r => r.json())
          .then(res => {
            if (res && res.success && res.chapterId) {
              if (window.AppState) {
                window.AppState.neetCompletedChapters = window.AppState.neetCompletedChapters || [];
                if (!window.AppState.neetCompletedChapters.includes(res.chapterId)) {
                  window.AppState.neetCompletedChapters.push(res.chapterId);
                }
              }
            }
          })
          .catch(err => {
            console.warn("Quiz server submission fallback:", err);
          });
        }
        return;
      }
    }

  }

  // -----------------------------------------------------------------------
  // 9. DISPATCHER HOOK WRAPPERS
  // -----------------------------------------------------------------------
  const origRenderDetail = window.renderNEETModuleDetail;
  window.renderNEETModuleDetail = function(state, modSeq = 1) {
    const curMod = (state && state.neetActiveModuleSeq) || (window.AppState && window.AppState.neetActiveModuleSeq) || modSeq;
    if (curMod === 7) {
      if ((state && (state.neetViewMode === "m7_learner_lab" || state.neetM7SubView === "learner_lab")) ||
          (window.AppState && (window.AppState.neetViewMode === "m7_learner_lab" || window.AppState.neetM7SubView === "learner_lab"))) {
        return window.renderNEETM7FutureLearnerLab(state);
      }
      return window.renderNEETM7ModuleDetail(state);
    }
    if (typeof origRenderDetail === "function") {
      return origRenderDetail(state, modSeq);
    }
    return "";
  };

  const origRenderChapter = window.renderNEETChapterView;
  window.renderNEETChapterView = function(state, modSeq = 1, chSeq = 1) {
    const curMod = (state && state.neetActiveModuleSeq) || (window.AppState && window.AppState.neetActiveModuleSeq) || modSeq;
    const curCh = (state && state.neetActiveChapterSeq) || (window.AppState && window.AppState.neetActiveChapterSeq) || chSeq;
    if (curMod === 7) {
      if ((state && (state.neetViewMode === "m7_learner_lab" || state.neetM7SubView === "learner_lab")) ||
          (window.AppState && (window.AppState.neetViewMode === "m7_learner_lab" || window.AppState.neetM7SubView === "learner_lab"))) {
        return window.renderNEETM7FutureLearnerLab(state);
      }
      return window.renderNEETM7ChapterView(state, curCh);
    }
    if (typeof origRenderChapter === "function") {
      return origRenderChapter(state, modSeq, chSeq);
    }
    return "";
  };

  const origRenderExam = window.renderNEETMockExamHTML;
  window.renderNEETMockExamHTML = function(state, modSeq = 1) {
    const curMod = (state && state.neetActiveModuleSeq) || (window.AppState && window.AppState.neetActiveModuleSeq) || (state && state.activeNEETMock && state.activeNEETMock.moduleId) || modSeq;
    if (curMod === 7) {
      return window.renderNEETM7MockExamHTML(state, 7);
    }
    return origRenderExam ? origRenderExam(state, modSeq) : "";
  };

  const origRenderResult = window.renderNEETMockResultHTML;
  window.renderNEETMockResultHTML = function(state, modSeq = 1) {
    const curMod = (state && state.neetActiveModuleSeq) || (window.AppState && window.AppState.neetActiveModuleSeq) || (state && state.neetMockResult && state.neetMockResult.moduleId) || modSeq;
    if (curMod === 7) {
      return window.renderNEETM7MockResultHTML(state, 7);
    }
    return origRenderResult ? origRenderResult(state, modSeq) : "";
  };

  console.log("NEET Module 7: Future NEET & Medical Preparation Skills core engine & Big Mock successfully loaded.");
})();
