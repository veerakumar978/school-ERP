// ========================================================================

// NEET FOUNDATION — MODULE 3: HUMAN BODY & LIFE PROCESSES

// Auto-assembled by NEET M3 Builder Engine

// ========================================================================



// =========================================================================
// NEET FOUNDATION MODULE 3 — THE HUMAN BODY INTEGRATION LAB
// =========================================================================

window.renderNEETM3IntegrationLab = function(state) {
  const activeScenario = (state && state.neetM3ActiveScenario) || 'running';
  
  return `
    <div id="neet-m3-integration-lab-modal" class="neet-m3-lab-overlay" style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(15, 23, 42, 0.75); backdrop-filter:blur(6px); z-index:99999; display:flex; align-items:center; justify-content:center; padding:16px; box-sizing:border-box;">
      <div class="neet-m3-lab-card" style="background:#ffffff; width:100%; max-width:1160px; max-height:92vh; border-radius:20px; box-shadow:0 25px 60px rgba(0,0,0,0.3); display:flex; flex-direction:column; overflow:hidden; border:1px solid #CBD5E1;">
        
        <!-- LAB TOP HEADER -->
        <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 50%, #12355B 100%); padding:20px 28px; color:#ffffff; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div style="display:flex; align-items:center; gap:14px;">
            <div style="width:44px; height:44px; border-radius:12px; background:rgba(255,255,255,0.18); display:flex; align-items:center; justify-content:center;">
              ${window.getNEETIcon("activity", 24, 2, "#ffffff")}
            </div>
            <div>
              <div style="font-size:11px; font-weight:850; letter-spacing:0.8px; opacity:0.9; text-transform:uppercase;">
                NEET FOUNDATION MODULE 03 • SIGNATURE INTEGRATION LAB
              </div>
              <h2 style="font-size:22px; font-weight:900; margin:2px 0 0; line-height:1.2;">
                The Human Body Integration Lab
              </h2>
            </div>
          </div>

          <div style="display:flex; align-items:center; gap:12px;">
            <span style="font-size:12px; font-weight:750; background:rgba(255,255,255,0.15); padding:4px 12px; border-radius:999px;">
              Cross-System Physiology Simulator
            </span>
            <button type="button" id="btn-close-m3-integration-lab" style="background:rgba(255,255,255,0.2); border:none; color:#ffffff; width:36px; height:36px; border-radius:10px; cursor:pointer; display:flex; align-items:center; justify-content:center; font-size:18px; font-weight:900;">
              ✕
            </button>
          </div>
        </div>

        <!-- LAB SUB-BAR: SCENARIO TABS -->
        <div style="background:#F8FAFC; border-bottom:1.5px solid #E2E8F0; padding:12px 24px; display:flex; gap:10px; overflow-x:auto; align-items:center;">
          <span style="font-size:12px; font-weight:850; color:#64748B; text-transform:uppercase; margin-right:6px; white-space:nowrap;">
            Select Scenario:
          </span>

          <button type="button" class="btn-m3-lab-tab ${activeScenario === 'running' ? 'active' : ''}" data-scenario="running" style="padding:8px 16px; border-radius:8px; font-size:13px; font-weight:800; border:${activeScenario === 'running' ? '1.5px solid #0F766E' : '1.5px solid #CBD5E1'}; background:${activeScenario === 'running' ? '#E6FFFA' : '#ffffff'}; color:${activeScenario === 'running' ? '#0F766E' : '#475569'}; cursor:pointer; display:inline-flex; align-items:center; gap:6px; white-space:nowrap;">
            ${window.getNEETIcon("activity", 14, 2, activeScenario === 'running' ? '#0F766E' : '#64748B')}
            <span>1. You Go for a Run</span>
          </button>

          <button type="button" class="btn-m3-lab-tab ${activeScenario === 'meal' ? 'active' : ''}" data-scenario="meal" style="padding:8px 16px; border-radius:8px; font-size:13px; font-weight:800; border:${activeScenario === 'meal' ? '1.5px solid #0F766E' : '1.5px solid #CBD5E1'}; background:${activeScenario === 'meal' ? '#E6FFFA' : '#ffffff'}; color:${activeScenario === 'meal' ? '#0F766E' : '#475569'}; cursor:pointer; display:inline-flex; align-items:center; gap:6px; white-space:nowrap;">
            ${window.getNEETIcon("utensils", 14, 2, activeScenario === 'meal' ? '#0F766E' : '#64748B')}
            <span>2. You Eat a Meal</span>
          </button>

          <button type="button" class="btn-m3-lab-tab ${activeScenario === 'reflex' ? 'active' : ''}" data-scenario="reflex" style="padding:8px 16px; border-radius:8px; font-size:13px; font-weight:800; border:${activeScenario === 'reflex' ? '1.5px solid #0F766E' : '1.5px solid #CBD5E1'}; background:${activeScenario === 'reflex' ? '#E6FFFA' : '#ffffff'}; color:${activeScenario === 'reflex' ? '#0F766E' : '#475569'}; cursor:pointer; display:inline-flex; align-items:center; gap:6px; white-space:nowrap;">
            ${window.getNEETIcon("zap", 14, 2, activeScenario === 'reflex' ? '#0F766E' : '#64748B')}
            <span>3. You Touch Something Hot</span>
          </button>

          <button type="button" class="btn-m3-lab-tab ${activeScenario === 'water' ? 'active' : ''}" data-scenario="water" style="padding:8px 16px; border-radius:8px; font-size:13px; font-weight:800; border:${activeScenario === 'water' ? '1.5px solid #0F766E' : '1.5px solid #CBD5E1'}; background:${activeScenario === 'water' ? '#E6FFFA' : '#ffffff'}; color:${activeScenario === 'water' ? '#0F766E' : '#475569'}; cursor:pointer; display:inline-flex; align-items:center; gap:6px; white-space:nowrap;">
            ${window.getNEETIcon("droplet", 14, 2, activeScenario === 'water' ? '#0F766E' : '#64748B')}
            <span>4. Body Water Balance</span>
          </button>
        </div>

        <!-- LAB SCROLLABLE BODY CONTENT -->
        <div id="m3-lab-dynamic-content" style="flex:1; overflow-y:auto; padding:24px 28px;">
          ${window.getNEETM3ScenarioContent(activeScenario)}
        </div>

        <!-- LAB BOTTOM FOOTER -->
        <div style="background:#F1F5F9; border-top:1.5px solid #E2E8F0; padding:12px 28px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div style="font-size:12px; color:#64748B; font-weight:700;">
            Interactive Physiology Integration Engine • Educational Simulation Model
          </div>
          <div>
            <button type="button" id="btn-m3-lab-complete-all" style="background:#0F766E; color:#ffffff; border:none; border-radius:8px; padding:8px 18px; font-size:13px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:6px; box-shadow:0 2px 8px rgba(15,118,110,0.25);">
              <span>Complete Integration Lab Activity</span>
              ${window.getNEETIcon("check-circle", 14, 2, "#ffffff")}
            </button>
          </div>
        </div>

      </div>
    </div>
  `;
};

// Scenario Content Provider
window.getNEETM3ScenarioContent = function(scenarioId) {
  if (scenarioId === 'running') {
    return `
      <div class="m3-lab-scenario-running animate-fade-in">
        <div style="margin-bottom:20px;">
          <span style="background:#DCFCE7; color:#166534; font-size:11.5px; font-weight:850; padding:3px 10px; border-radius:6px;">
            PHYSIOLOGICAL SCENARIO 01
          </span>
          <h3 style="font-size:22px; font-weight:900; color:#12355B; margin:6px 0 4px;">
            You Go for a Run — Multi-System Homeostatic Response
          </h3>
          <p style="font-size:14px; color:#475569; line-height:1.6; margin:0;">
            When physical exercise begins, the body does not simply "work harder" in isolation. Billions of cells across 6 distinct organ systems must synchronize within seconds to sustain ATP turnover, exchange gases, dissipate metabolic heat, and prevent systemic acidosis.
          </p>
        </div>

        <!-- SIMULATION CONTROLS -->
        <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:14px; padding:18px 20px; margin-bottom:24px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
          <div style="display:flex; align-items:center; gap:16px;">
            <label style="font-size:13px; font-weight:850; color:#12355B;">Exercise Intensity:</label>
            <div style="display:inline-flex; background:#E2E8F0; padding:3px; border-radius:10px;">
              <button type="button" class="btn-m3-run-intensity active" data-intensity="rest" style="padding:6px 14px; border-radius:8px; border:none; background:#ffffff; font-size:12.5px; font-weight:800; color:#0F766E; cursor:pointer;">At Rest</button>
              <button type="button" class="btn-m3-run-intensity" data-intensity="jog" style="padding:6px 14px; border-radius:8px; border:none; background:transparent; font-size:12.5px; font-weight:800; color:#475569; cursor:pointer;">Moderate Jog</button>
              <button type="button" class="btn-m3-run-intensity" data-intensity="sprint" style="padding:6px 14px; border-radius:8px; border:none; background:transparent; font-size:12.5px; font-weight:800; color:#475569; cursor:pointer;">Maximal Sprint</button>
            </div>
          </div>

          <div id="m3-run-vital-badges" style="display:flex; gap:12px; flex-wrap:wrap;">
            <div style="background:#ffffff; border:1px solid #CBD5E1; border-radius:8px; padding:6px 12px; font-size:12px;">
              <span style="color:#64748B; font-weight:700;">Heart Rate:</span>
              <strong id="val-run-hr" style="color:#0F766E; font-weight:900; margin-left:4px;">72 bpm</strong>
            </div>
            <div style="background:#ffffff; border:1px solid #CBD5E1; border-radius:8px; padding:6px 12px; font-size:12px;">
              <span style="color:#64748B; font-weight:700;">Ventilation Rate:</span>
              <strong id="val-run-resp" style="color:#0F766E; font-weight:900; margin-left:4px;">14 /min</strong>
            </div>
            <div style="background:#ffffff; border:1px solid #CBD5E1; border-radius:8px; padding:6px 12px; font-size:12px;">
              <span style="color:#64748B; font-weight:700;">Muscle O₂ Demand:</span>
              <strong id="val-run-o2" style="color:#0F766E; font-weight:900; margin-left:4px;">Baseline (1x)</strong>
            </div>
          </div>
        </div>

        <!-- INTERACTIVE SYSTEM RESPONSE GRID -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:16px; margin-bottom:24px;">
          
          <!-- 1. MUSCULOSKELETAL SYSTEM -->
          <div class="m3-system-card" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:14px; padding:18px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
              <div style="width:32px; height:32px; border-radius:8px; background:#F0FDFA; display:flex; align-items:center; justify-content:center;">
                ${window.getNEETIcon("layers", 18, 2, "#0F766E")}
              </div>
              <div>
                <h4 style="font-size:15px; font-weight:850; color:#12355B; margin:0;">1. Musculoskeletal System</h4>
                <span style="font-size:11px; color:#0F766E; font-weight:750;">Primary Effector</span>
              </div>
            </div>
            <div id="desc-run-muscle" style="font-size:13px; color:#334155; line-height:1.5;">
              <strong>What Changed:</strong> Sliding filament cross-bridge cycling increases rapidly. Sarcomeres hydrolyze ATP at 15x baseline rate.<br/>
              <strong>Why:</strong> Myosin heads require ATP for power strokes and detachment.<br/>
              <strong>Connected To:</strong> Respiratory & Circulatory systems for O₂ delivery and CO₂ clearance.
            </div>
          </div>

          <!-- 2. RESPIRATORY SYSTEM -->
          <div class="m3-system-card" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:14px; padding:18px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
              <div style="width:32px; height:32px; border-radius:8px; background:#EFF6FF; display:flex; align-items:center; justify-content:center;">
                ${window.getNEETIcon("wind", 18, 2, "#2563EB")}
              </div>
              <div>
                <h4 style="font-size:15px; font-weight:850; color:#12355B; margin:0;">2. Respiratory System</h4>
                <span style="font-size:11px; color:#2563EB; font-weight:750;">Gas Exchange</span>
              </div>
            </div>
            <div id="desc-run-resp" style="font-size:13px; color:#334155; line-height:1.5;">
              <strong>What Changed:</strong> Tidal volume and respiratory rate escalate (hyperpnea). Alveolar capillary diffusion gradient steepens.<br/>
              <strong>Why:</strong> Muscle mitochondria generate excess CO₂ (carbonic acid precursor) and consume oxygen rapidly.<br/>
              <strong>Connected To:</strong> Brainstem medullary chemoreceptors sensing blood pH drop.
            </div>
          </div>

          <!-- 3. CIRCULATORY SYSTEM -->
          <div class="m3-system-card" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:14px; padding:18px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
              <div style="width:32px; height:32px; border-radius:8px; background:#FEF2F2; display:flex; align-items:center; justify-content:center;">
                ${window.getNEETIcon("heart", 18, 2, "#DC2626")}
              </div>
              <div>
                <h4 style="font-size:15px; font-weight:850; color:#12355B; margin:0;">3. Circulatory System</h4>
                <span style="font-size:11px; color:#DC2626; font-weight:750;">Convective Transport</span>
              </div>
            </div>
            <div id="desc-run-circ" style="font-size:13px; color:#334155; line-height:1.5;">
              <strong>What Changed:</strong> Cardiac output increases from 5 L/min up to 20 L/min. Arterioles in skeletal muscle dilate while renal/digestive vessels constrict.<br/>
              <strong>Why:</strong> Massive selective redistribution of blood volume to working muscle beds.<br/>
              <strong>Connected To:</strong> Skeletal muscle capillary beds and venous return muscle pump.
            </div>
          </div>

          <!-- 4. NERVOUS & ENDOCRINE SYSTEMS -->
          <div class="m3-system-card" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:14px; padding:18px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
              <div style="width:32px; height:32px; border-radius:8px; background:#FAF5FF; display:flex; align-items:center; justify-content:center;">
                ${window.getNEETIcon("zap", 18, 2, "#7C3AED")}
              </div>
              <div>
                <h4 style="font-size:15px; font-weight:850; color:#12355B; margin:0;">4. Nervous & Endocrine Control</h4>
                <span style="font-size:11px; color:#7C3AED; font-weight:750;">Coordination & Pacing</span>
              </div>
            </div>
            <div id="desc-run-nerve" style="font-size:13px; color:#334155; line-height:1.5;">
              <strong>What Changed:</strong> Sympathetic tone surges; adrenal medulla secretes epinephrine; motor cortex fires rhythmic action potentials.<br/>
              <strong>Why:</strong> Epinephrine stimulates glycogen breakdown into glucose; sympathetic nerves elevate SA node heart rate.<br/>
              <strong>Connected To:</strong> Heart pacemaker cells, liver hepatocytes, and muscle motor units.
            </div>
          </div>

          <!-- 5. EXCRETORY & THERMAL SYSTEMS -->
          <div class="m3-system-card" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:14px; padding:18px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
              <div style="width:32px; height:32px; border-radius:8px; background:#FFFBEB; display:flex; align-items:center; justify-content:center;">
                ${window.getNEETIcon("droplet", 18, 2, "#D97706")}
              </div>
              <div>
                <h4 style="font-size:15px; font-weight:850; color:#12355B; margin:0;">5. Excretory & Thermoregulation</h4>
                <span style="font-size:11px; color:#D97706; font-weight:750;">Osmotic & Heat Balance</span>
              </div>
            </div>
            <div id="desc-run-renal" style="font-size:13px; color:#334155; line-height:1.5;">
              <strong>What Changed:</strong> Eccrine sweat glands secrete hypotonic fluid for evaporative cooling; renal blood flow drops transiently.<br/>
              <strong>Why:</strong> Muscular contraction produces heat (thermodynamic inefficiency); sweating dissipates thermal energy.<br/>
              <strong>Connected To:</strong> Hypothalamus thermoregulatory center and posterior pituitary ADH release.
            </div>
          </div>

        </div>

        <!-- INTEGRATION SUMMARY TAKEAWAY -->
        <div style="background:#EFF6FF; border:1.5px solid #BFDBFE; border-radius:14px; padding:18px 22px;">
          <h4 style="font-size:14.5px; font-weight:850; color:#1E40AF; margin:0 0 6px;">
            First-Principles Integration Insight
          </h4>
          <p style="font-size:13.5px; color:#1E3A8A; line-height:1.6; margin:0;">
            No organ operates as a silo. A change initiated in the <em>musculoskeletal system</em> directly forces the <em>respiratory system</em> to vent carbon dioxide, prompts the <em>nervous system</em> to adjust vascular tone, drives the <em>circulatory system</em> to quadruple flow, and signals the <em>endocrine and renal systems</em> to safeguard cellular fuel and water homeostasis.
          </p>
        </div>
      </div>
    `;
  }

  if (scenarioId === 'meal') {
    return `
      <div class="m3-lab-scenario-meal animate-fade-in">
        <div style="margin-bottom:20px;">
          <span style="background:#FEF3C7; color:#92400E; font-size:11.5px; font-weight:850; padding:3px 10px; border-radius:6px;">
            PHYSIOLOGICAL SCENARIO 02
          </span>
          <h3 style="font-size:22px; font-weight:900; color:#12355B; margin:6px 0 4px;">
            You Eat a Meal — Digestion, Absorption & Metabolic Partitioning
          </h3>
          <p style="font-size:14px; color:#475569; line-height:1.6; margin:0;">
            Follow a standard meal (carbohydrates, proteins, fats) from initial mastication in the mouth through enzymatic cleavage, enterocyte uptake, hepatic processing, and cellular energy production.
          </p>
        </div>

        <!-- STEPPER INTERACTION -->
        <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:14px; padding:18px 22px; margin-bottom:24px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
            <span style="font-size:13px; font-weight:850; color:#12355B;">Digestive Timeline Stage:</span>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn-m3-meal-stage active" data-stage="1" style="padding:6px 12px; border-radius:6px; border:none; background:#0F766E; color:#ffffff; font-size:12px; font-weight:800; cursor:pointer;">1. Ingestion</button>
              <button type="button" class="btn-m3-meal-stage" data-stage="2" style="padding:6px 12px; border-radius:6px; border:none; background:#E2E8F0; color:#475569; font-size:12px; font-weight:800; cursor:pointer;">2. Stomach</button>
              <button type="button" class="btn-m3-meal-stage" data-stage="3" style="padding:6px 12px; border-radius:6px; border:none; background:#E2E8F0; color:#475569; font-size:12px; font-weight:800; cursor:pointer;">3. Small Intestine</button>
              <button type="button" class="btn-m3-meal-stage" data-stage="4" style="padding:6px 12px; border-radius:6px; border:none; background:#E2E8F0; color:#475569; font-size:12px; font-weight:800; cursor:pointer;">4. Absorption & Liver</button>
              <button type="button" class="btn-m3-meal-stage" data-stage="5" style="padding:6px 12px; border-radius:6px; border:none; background:#E2E8F0; color:#475569; font-size:12px; font-weight:800; cursor:pointer;">5. Cellular Delivery</button>
            </div>
          </div>

          <div id="m3-meal-stage-details" style="background:#ffffff; border:1px solid #CBD5E1; border-radius:10px; padding:18px; line-height:1.6; font-size:13.5px; color:#334155;">
            <div style="font-size:15px; font-weight:850; color:#0F766E; margin-bottom:6px;">Stage 1: Oral Cavity — Chewing & Salivary Amylase</div>
            <strong>Mechanical:</strong> Teeth shred and grind food into a bolus; tongue mixes saliva.<br/>
            <strong>Chemical:</strong> Salivary amylase begins starch hydrolysis into maltose; lysozyme provides antibacterial protection.<br/>
            <strong>System Connection:</strong> Nervous system parasympathetic salivatory nuclei stimulate salivary secretion.
          </div>
        </div>

        <!-- NUTRIENT ROUTE BREAKDOWN -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:16px;">
          <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:12px; padding:16px;">
            <h4 style="font-size:14px; font-weight:850; color:#12355B; margin:0 0 6px;">Carbohydrates → Glucose</h4>
            <p style="font-size:12.5px; color:#475569; line-height:1.5; margin:0;">
              Mouth (amylase) → Duodenum (pancreatic amylase) → Brush border (maltase) → Absorbed into capillaries → Hepatic portal vein → Liver glycogenesis or systemic circulation.
            </p>
          </div>
          <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:12px; padding:16px;">
            <h4 style="font-size:14px; font-weight:850; color:#12355B; margin:0 0 6px;">Proteins → Amino Acids</h4>
            <p style="font-size:12.5px; color:#475569; line-height:1.5; margin:0;">
              Stomach (pepsin + HCl) → Duodenum (trypsin, chymotrypsin) → Brush border (peptidases) → Capillary absorption → Protein synthesis in somatic cells.
            </p>
          </div>
          <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:12px; padding:16px;">
            <h4 style="font-size:14px; font-weight:850; color:#12355B; margin:0 0 6px;">Fats → Chylomicrons</h4>
            <p style="font-size:12.5px; color:#475569; line-height:1.5; margin:0;">
              Bile emulsification in duodenum → Pancreatic lipase → Micelles → Enterocyte packaging into chylomicrons → Central lacteals (lymph) → Thoracic duct into blood.
            </p>
          </div>
        </div>
      </div>
    `;
  }

  if (scenarioId === 'reflex') {
    return `
      <div class="m3-lab-scenario-reflex animate-fade-in">
        <div style="margin-bottom:20px;">
          <span style="background:#FEE2E2; color:#991B1B; font-size:11.5px; font-weight:850; padding:3px 10px; border-radius:6px;">
            PHYSIOLOGICAL SCENARIO 03
          </span>
          <h3 style="font-size:22px; font-weight:900; color:#12355B; margin:6px 0 4px;">
            You Touch Something Hot — The Protective Spinal Reflex Arc
          </h3>
          <p style="font-size:14px; color:#475569; line-height:1.6; margin:0;">
            Trace a noxious thermal stimulus from fingertip nociceptors through the spinal cord, motor withdrawal, and ascending thalamocortical perception.
          </p>
        </div>

        <!-- REFLEX ARC INTERACTIVE FLOW -->
        <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:22px; margin-bottom:24px;">
          <div style="font-size:14px; font-weight:850; color:#12355B; margin-bottom:14px;">
            Step-by-Step Chronological Sequence (Total Time: ~30 milliseconds)
          </div>

          <div style="display:flex; flex-direction:column; gap:12px;">
            <div style="display:flex; gap:14px; align-items:flex-start; padding:12px; background:#FEF2F2; border-radius:10px; border-left:4px solid #DC2626;">
              <span style="background:#DC2626; color:#ffffff; width:24px; height:24px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:900; flex-shrink:0;">1</span>
              <div style="font-size:13px; color:#334155;">
                <strong style="color:#991B1B;">Stimulus & Nociceptor Transduction:</strong> Pain receptors (free nerve endings) in finger skin detect extreme heat (>45°C) and generate local generator potentials.
              </div>
            </div>

            <div style="display:flex; gap:14px; align-items:flex-start; padding:12px; background:#F8FAFC; border-radius:10px; border-left:4px solid #0F766E;">
              <span style="background:#0F766E; color:#ffffff; width:24px; height:24px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:900; flex-shrink:0;">2</span>
              <div style="font-size:13px; color:#334155;">
                <strong style="color:#0F766E;">Afferent Conduction:</strong> A-delta and C sensory nerve fibers conduct action potentials along the arm via the dorsal root ganglion into the spinal cord.
              </div>
            </div>

            <div style="display:flex; gap:14px; align-items:flex-start; padding:12px; background:#F8FAFC; border-radius:10px; border-left:4px solid #7C3AED;">
              <span style="background:#7C3AED; color:#ffffff; width:24px; height:24px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:900; flex-shrink:0;">3</span>
              <div style="font-size:13px; color:#334155;">
                <strong style="color:#7C3AED;">Spinal Interneuron Integration:</strong> In the dorsal horn of gray matter, the sensory neuron synapses with an excitatory interneuron and an inhibitory interneuron.
              </div>
            </div>

            <div style="display:flex; gap:14px; align-items:flex-start; padding:12px; background:#F8FAFC; border-radius:10px; border-left:4px solid #16A34A;">
              <span style="background:#16A34A; color:#ffffff; width:24px; height:24px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:900; flex-shrink:0;">4</span>
              <div style="font-size:13px; color:#334155;">
                <strong style="color:#16A34A;">Efferent Motor Output:</strong> Motor neurons in ventral horn fire action potentials down peripheral nerves to flexor muscles (biceps), withdrawing hand.
              </div>
            </div>

            <div style="display:flex; gap:14px; align-items:flex-start; padding:12px; background:#EFF6FF; border-radius:10px; border-left:4px solid #2563EB;">
              <span style="background:#2563EB; color:#ffffff; width:24px; height:24px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:900; flex-shrink:0;">5</span>
              <div style="font-size:13px; color:#334155;">
                <strong style="color:#2563EB;">Ascending Pain Awareness:</strong> Simultaneously, collateral axonal branches ascend via spinothalamic tracts to the thalamus and primary somatosensory cortex, allowing conscious perception: <em>"That was burning hot!"</em>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // water balance
  return `
    <div class="m3-lab-scenario-water animate-fade-in">
      <div style="margin-bottom:20px;">
        <span style="background:#E0F2FE; color:#0369A1; font-size:11.5px; font-weight:850; padding:3px 10px; border-radius:6px;">
          PHYSIOLOGICAL SCENARIO 04
        </span>
        <h3 style="font-size:22px; font-weight:900; color:#12355B; margin:6px 0 4px;">
          Body Water Balance — Osmoreceptors, ADH & Renal Conservation
        </h3>
        <p style="font-size:14px; color:#475569; line-height:1.6; margin:0;">
          Explore how the hypothalamus, posterior pituitary, and kidney nephrons cooperate to maintain extracellular osmolarity around 290–300 mOsm/L.
        </p>
      </div>

      <!-- WATER BALANCE CONTROLS -->
      <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:14px; padding:18px 22px; margin-bottom:24px;">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:14px; margin-bottom:14px;">
          <label style="font-size:13px; font-weight:850; color:#12355B;">Hydration Status Simulation:</label>
          <div style="display:inline-flex; background:#E2E8F0; padding:3px; border-radius:10px;">
            <button type="button" class="btn-m3-water-status active" data-status="dehydrated" style="padding:6px 14px; border-radius:8px; border:none; background:#0F766E; color:#ffffff; font-size:12.5px; font-weight:800; cursor:pointer;">Water Deprived (Dehydration)</button>
            <button type="button" class="btn-m3-water-status" data-status="normal" style="padding:6px 14px; border-radius:8px; border:none; background:transparent; font-size:12.5px; font-weight:800; color:#475569; cursor:pointer;">Hydrated (Homeostasis)</button>
            <button type="button" class="btn-m3-water-status" data-status="overhydrated" style="padding:6px 14px; border-radius:8px; border:none; background:transparent; font-size:12.5px; font-weight:800; color:#475569; cursor:pointer;">Excess Water Intake</button>
          </div>
        </div>

        <div id="m3-water-feedback-card" style="background:#ffffff; border:1px solid #CBD5E1; border-radius:10px; padding:16px; line-height:1.6; font-size:13px; color:#334155;">
          <strong>Blood Osmolarity:</strong> Elevated (>305 mOsm/L) due to water loss.<br/>
          <strong>Hypothalamus:</strong> Osmoreceptor neurons shrink, triggering thirst and stimulating supraoptic nuclei.<br/>
          <strong>Posterior Pituitary:</strong> Secretes high levels of Antidiuretic Hormone (ADH / Vasopressin) into blood.<br/>
          <strong>Nephron Collecting Ducts:</strong> ADH binds V2 receptors, inserting aquaporin-2 channels. High water reabsorption occurs into hypertonic medullary interstitium.<br/>
          <strong>Result:</strong> Small volume of concentrated, hypertonic urine (up to 1200 mOsm/L); body fluid conserved.
        </div>
      </div>
    </div>
  `;
};



// =========================================================================
// NEET FOUNDATION MODULE 3 — LAB INTERACTIONS
// =========================================================================

window.openNEETM3IntegrationLab = function(scenarioId = 'running') {
  if (window.AppState) {
    window.AppState.neetM3ActiveScenario = scenarioId;
  }
  
  // Remove existing modal if any
  const existing = document.getElementById("neet-m3-integration-lab-modal");
  if (existing) existing.remove();

  const container = document.createElement("div");
  container.id = "m3-lab-modal-wrapper";
  container.innerHTML = window.renderNEETM3IntegrationLab(window.AppState);
  document.body.appendChild(container);

  // Attach modal internal event listeners
  window.attachNEETM3LabModalEvents();

  // Log to server
  const studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 6;
  fetch('/api/neet/modules/3/lab/activity', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      studentId: parseInt(studentId, 10),
      scenarioId: scenarioId,
      action: 'open_lab'
    })
  }).catch(() => {});
};

window.closeNEETM3IntegrationLab = function() {
  const modal = document.getElementById("neet-m3-integration-lab-modal");
  if (modal) {
    modal.remove();
  }
  const wrapper = document.getElementById("m3-lab-modal-wrapper");
  if (wrapper) wrapper.remove();
};

window.attachNEETM3LabModalEvents = function() {
  const modal = document.getElementById("neet-m3-integration-lab-modal");
  if (!modal) return;

  // 1. Close Button
  const closeBtn = document.getElementById("btn-close-m3-integration-lab");
  if (closeBtn) {
    closeBtn.onclick = () => window.closeNEETM3IntegrationLab();
  }

  // 2. Scenario Tabs
  modal.querySelectorAll(".btn-m3-lab-tab").forEach(tab => {
    tab.onclick = function() {
      const scen = tab.getAttribute("data-scenario");
      if (window.AppState) window.AppState.neetM3ActiveScenario = scen;
      modal.querySelectorAll(".btn-m3-lab-tab").forEach(t => {
        t.style.background = "#ffffff";
        t.style.borderColor = "#CBD5E1";
        t.style.color = "#475569";
      });
      tab.style.background = "#E6FFFA";
      tab.style.borderColor = "#0F766E";
      tab.style.color = "#0F766E";

      const contentBox = document.getElementById("m3-lab-dynamic-content");
      if (contentBox) {
        contentBox.innerHTML = window.getNEETM3ScenarioContent(scen);
        window.attachNEETM3ScenarioInternalEvents(scen);
      }

      // Sync to server
      const studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 6;
      fetch('/api/neet/modules/3/lab/activity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: parseInt(studentId, 10),
          scenarioId: scen,
          action: 'switch_scenario'
        })
      }).catch(() => {});
    };
  });

  // 3. Complete All button
  const compBtn = document.getElementById("btn-m3-lab-complete-all");
  if (compBtn) {
    compBtn.onclick = function() {
      compBtn.disabled = true;
      compBtn.innerHTML = `<span>Saving Lab Completion...</span>`;
      const studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 6;
      fetch('/api/neet/modules/3/lab/activity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: parseInt(studentId, 10),
          scenarioId: 'all',
          action: 'complete_all',
          stateData: { allVerified: true }
        })
      }).then(r => r.json()).then(() => {
        compBtn.style.background = "#16A34A";
        compBtn.innerHTML = `<span>Integration Lab Completed ✓</span>`;
        if (window.showToast) {
          window.showToast("Human Body Integration Lab verified & completed!", "success");
        }
        setTimeout(() => window.closeNEETM3IntegrationLab(), 1200);
      }).catch(() => {
        compBtn.disabled = false;
        compBtn.innerHTML = `<span>Retry Completion</span>`;
      });
    };
  }

  // Attach internal events for initial scenario
  const initScen = (window.AppState && window.AppState.neetM3ActiveScenario) || 'running';
  window.attachNEETM3ScenarioInternalEvents(initScen);
};

// Scenario Internal Interactivity
window.attachNEETM3ScenarioInternalEvents = function(scenarioId) {
  const modal = document.getElementById("neet-m3-integration-lab-modal");
  if (!modal) return;

  if (scenarioId === 'running') {
    modal.querySelectorAll(".btn-m3-run-intensity").forEach(btn => {
      btn.onclick = function() {
        modal.querySelectorAll(".btn-m3-run-intensity").forEach(b => {
          b.style.background = "transparent";
          b.style.color = "#475569";
        });
        btn.style.background = "#ffffff";
        btn.style.color = "#0F766E";

        const intensity = btn.getAttribute("data-intensity");
        const hrEl = document.getElementById("val-run-hr");
        const respEl = document.getElementById("val-run-resp");
        const o2El = document.getElementById("val-run-o2");
        const musEl = document.getElementById("desc-run-muscle");
        const respDesc = document.getElementById("desc-run-resp");

        if (intensity === 'rest') {
          if (hrEl) hrEl.innerText = "72 bpm";
          if (respEl) respEl.innerText = "14 /min";
          if (o2El) o2El.innerText = "Baseline (1x)";
          if (musEl) musEl.innerHTML = "<strong>What Changed:</strong> Resting tone; baseline ATP synthesis via aerobic beta-oxidation.<br/><strong>Why:</strong> Minimal cross-bridge cycling.<br/><strong>Connected To:</strong> Low baseline cardiac output.";
        } else if (intensity === 'jog') {
          if (hrEl) hrEl.innerText = "135 bpm";
          if (respEl) respEl.innerText = "28 /min";
          if (o2El) o2El.innerText = "Elevated (5x)";
          if (musEl) musEl.innerHTML = "<strong>What Changed:</strong> Rhythmic aerobic contraction in quadriceps and calves; glycogenolysis accelerated.<br/><strong>Why:</strong> Mitochondria require continuous O₂ delivery for oxidative phosphorylation.<br/><strong>Connected To:</strong> Arteriolar vasodilation.";
        } else if (intensity === 'sprint') {
          if (hrEl) hrEl.innerText = "185 bpm";
          if (respEl) respEl.innerText = "46 /min";
          if (o2El) o2El.innerText = "Maximum (15x) + Anaerobic";
          if (musEl) musEl.innerHTML = "<strong>What Changed:</strong> Fast-twitch glycolytic fibers recruitment; lactic acid buffering initiates.<br/><strong>Why:</strong> Energy demand exceeds mitochondrial aerobic ATP capacity.<br/><strong>Connected To:</strong> Massive systemic sympathetic vasoconstriction in viscera.";
        }
      };
    });
  }

  if (scenarioId === 'meal') {
    modal.querySelectorAll(".btn-m3-meal-stage").forEach(btn => {
      btn.onclick = function() {
        modal.querySelectorAll(".btn-m3-meal-stage").forEach(b => {
          b.style.background = "#E2E8F0";
          b.style.color = "#475569";
        });
        btn.style.background = "#0F766E";
        btn.style.color = "#ffffff";

        const stage = btn.getAttribute("data-stage");
        const box = document.getElementById("m3-meal-stage-details");
        if (!box) return;

        if (stage === '1') {
          box.innerHTML = `<div style="font-size:15px; font-weight:850; color:#0F766E; margin-bottom:6px;">Stage 1: Oral Cavity — Chewing & Salivary Amylase</div><strong>Mechanical:</strong> Teeth shred and grind food into a bolus; tongue mixes saliva.<br/><strong>Chemical:</strong> Salivary amylase begins starch hydrolysis into maltose; lysozyme provides antibacterial protection.<br/><strong>System Connection:</strong> Nervous system parasympathetic salivatory nuclei stimulate salivary secretion.`;
        } else if (stage === '2') {
          box.innerHTML = `<div style="font-size:15px; font-weight:850; color:#0F766E; margin-bottom:6px;">Stage 2: Stomach — Acid Chyme & Pepsinogen Activation</div><strong>Mechanical:</strong> Vigorous gastric muscular churning converts bolus into liquefied acidic chyme.<br/><strong>Chemical:</strong> Parietal cell HCl (pH 1.5–2.0) denatures proteins and activates pepsinogen into pepsin.<br/><strong>System Connection:</strong> Endocrine gastrin secretion stimulates acid release; mucosal barrier prevents auto-digestion.`;
        } else if (stage === '3') {
          box.innerHTML = `<div style="font-size:15px; font-weight:850; color:#0F766E; margin-bottom:6px;">Stage 3: Duodenum & Small Intestine — Pancreatic Enzymes & Bile</div><strong>Mechanical:</strong> Bile salts emulsify large lipid droplets into micro-droplets.<br/><strong>Chemical:</strong> Pancreatic amylase, trypsin, chymotrypsin, and lipase complete major polymer hydrolysis.<br/><strong>System Connection:</strong> Liver and gallbladder deliver bile; pancreas neutralizes acid via bicarbonate.`;
        } else if (stage === '4') {
          box.innerHTML = `<div style="font-size:15px; font-weight:850; color:#0F766E; margin-bottom:6px;">Stage 4: Enterocyte Absorption & Hepatic Portal Vein</div><strong>Absorption:</strong> Monosaccharides and amino acids enter mucosal capillaries via secondary active transport. Chylomicrons enter lacteals.<br/><strong>System Connection:</strong> Hepatic portal vein transports absorbed water-soluble nutrients directly to the liver before systemic circulation.`;
        } else if (stage === '5') {
          box.innerHTML = `<div style="font-size:15px; font-weight:850; color:#0F766E; margin-bottom:6px;">Stage 5: Systemic Delivery & Insulin-Driven Cellular Uptake</div><strong>Hormonal Response:</strong> Pancreatic beta cells secrete insulin in response to rising plasma glucose.<br/><strong>Cellular Uptake:</strong> GLUT-4 transporters translocate to cell membranes in skeletal muscle and adipose tissue, driving fuel storage and ATP synthesis.`;
        }
      };
    });
  }

  if (scenarioId === 'water') {
    modal.querySelectorAll(".btn-m3-water-status").forEach(btn => {
      btn.onclick = function() {
        modal.querySelectorAll(".btn-m3-water-status").forEach(b => {
          b.style.background = "transparent";
          b.style.color = "#475569";
        });
        btn.style.background = "#0F766E";
        btn.style.color = "#ffffff";

        const status = btn.getAttribute("data-status");
        const box = document.getElementById("m3-water-feedback-card");
        if (!box) return;

        if (status === 'dehydrated') {
          box.innerHTML = `<strong>Blood Osmolarity:</strong> Elevated (>305 mOsm/L) due to water loss.<br/><strong>Hypothalamus:</strong> Osmoreceptor neurons shrink, triggering thirst and stimulating supraoptic nuclei.<br/><strong>Posterior Pituitary:</strong> Secretes high levels of Antidiuretic Hormone (ADH / Vasopressin) into blood.<br/><strong>Nephron Collecting Ducts:</strong> ADH binds V2 receptors, inserting aquaporin-2 channels. High water reabsorption occurs into hypertonic medullary interstitium.<br/><strong>Result:</strong> Small volume of concentrated, hypertonic urine (up to 1200 mOsm/L); body fluid conserved.`;
        } else if (status === 'normal') {
          box.innerHTML = `<strong>Blood Osmolarity:</strong> Baseline ~290 mOsm/L.<br/><strong>Hypothalamus:</strong> Osmoreceptors maintain steady-state firing.<br/><strong>Posterior Pituitary:</strong> Basal pulsatile ADH secretion.<br/><strong>Nephron Collecting Ducts:</strong> Regulated, moderate water reabsorption balancing insensible losses (skin, lungs, stool).<br/><strong>Result:</strong> Normal urine volume (1.5 L/day) and isotonic-to-slightly hypertonic osmolarity.`;
        } else if (status === 'overhydrated') {
          box.innerHTML = `<strong>Blood Osmolarity:</strong> Depressed (<280 mOsm/L) due to excess free water ingestion.<br/><strong>Hypothalamus:</strong> Osmoreceptors swell; inhibitory signals suppress ADH synthesis.<br/><strong>Posterior Pituitary:</strong> ADH secretion drops to near zero.<br/><strong>Nephron Collecting Ducts:</strong> Aquaporin-2 channels are endocytosed away from apical membrane; collecting duct becomes impermeable to water.<br/><strong>Result:</strong> Large volume of dilute, hypotonic urine (50–100 mOsm/L), restoring extracellular osmolarity to normal.`;
        }
      };
    });
  }
};



// =========================================================================
// NEET FOUNDATION MODULE 3 — CHAPTER 1
// THE HUMAN BODY — FROM CELLS TO SYSTEMS
// =========================================================================

window.renderNEETM3Chapter1 = function(state, ch, isCompleted, isUnlocked) {
  return `
    <div class="neet-chapter-content-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:20px 10px;">
      
      <!-- 1. CHAPTER HERO & TITLE -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 60%, #12355B 100%); border-radius:20px; padding:32px 36px; color:#ffffff; margin-bottom:28px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.2);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
          <span style="background:rgba(255,255,255,0.18); color:#ffffff; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            NEET FOUNDATION • MODULE 03 • CHAPTER 01
          </span>
          <span style="font-size:12.5px; opacity:0.85; font-weight:750;">
            Estimated Time: 45 mins
          </span>
        </div>

        <h1 style="font-size:28px; font-weight:900; margin:0 0 10px; line-height:1.2;">
          The Human Body — From Cells to Systems
        </h1>
        <p style="font-size:15px; line-height:1.7; color:#E8F7F3; margin:0 0 18px; max-width:880px;">
          In Module 2, you discovered how individual cells survive, metabolize, and divide. Now we examine the grand architectural question: How do 37 trillion specialized cells coordinate seamlessly as a unified, living human being?
        </p>

        <!-- CORE QUESTION PILL -->
        <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.25); border-radius:10px; padding:12px 18px; display:inline-flex; align-items:center; gap:10px;">
          ${window.getNEETIcon("help-circle", 18, 2, "#A7F3D0")}
          <span style="font-size:13.5px; font-weight:800; color:#A7F3D0;">
            Core Question: How can trillions of cells work together as one integrated human body?
          </span>
        </div>
      </div>

      <!-- 2. MEDICAL PERSPECTIVE CALLOUT -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-left:6px solid #0F766E; border-radius:14px; padding:22px 24px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
          ${window.getNEETIcon("stethoscope", 20, 2, "#0F766E")}
          <h3 style="font-size:16px; font-weight:850; color:#12355B; margin:0; text-transform:uppercase; letter-spacing:0.5px;">
            Clinical Insight: Diseases Are Failures of Integration
          </h3>
        </div>
        <p style="font-size:14px; color:#334155; line-height:1.65; margin:0;">
          In clinical medicine, physicians rarely treat an organ completely in isolation. If the kidneys fail, toxic urea accumulates in the blood, stressing the heart and acidifying body fluids, which triggers rapid breathing in the lungs. Health is the state of harmonic multi-system integration; pathology is its disruption.
        </p>
      </div>

      <!-- 3. SECTION 1: STRUCTURAL HIERARCHY -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:18px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 01 • BIOLOGICAL ARCHITECTURE
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            From One Cell to a Human — The 5 Tiers of Organization
          </h2>
        </div>

        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:20px;">
          Every human begins life as a single diploid zygote. Through repeated mitotic divisions and progressive genetic specialization (differentiation), cells organize into hierarchical tiers of increasing complexity:
        </p>

        <!-- HIERARCHY CHAIN DIAGRAM -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:12px; margin-bottom:24px;">
          <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:12px; padding:16px; text-align:center;">
            <div style="font-size:11px; font-weight:900; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Tier 1</div>
            <div style="font-size:16px; font-weight:850; color:#12355B; margin-bottom:6px;">Cell</div>
            <div style="font-size:12px; color:#475569; line-height:1.4;">Basic structural & functional living unit.<br/><em>e.g., Cardiac Myocyte</em></div>
          </div>

          <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:12px; padding:16px; text-align:center;">
            <div style="font-size:11px; font-weight:900; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Tier 2</div>
            <div style="font-size:16px; font-weight:850; color:#12355B; margin-bottom:6px;">Tissue</div>
            <div style="font-size:12px; color:#475569; line-height:1.4;">Group of similar cells performing a shared task.<br/><em>e.g., Cardiac Muscle Tissue</em></div>
          </div>

          <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:12px; padding:16px; text-align:center;">
            <div style="font-size:11px; font-weight:900; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Tier 3</div>
            <div style="font-size:16px; font-weight:850; color:#12355B; margin-bottom:6px;">Organ</div>
            <div style="font-size:12px; color:#475569; line-height:1.4;">Multiple tissue types combined for specialized function.<br/><em>e.g., The Heart</em></div>
          </div>

          <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:12px; padding:16px; text-align:center;">
            <div style="font-size:11px; font-weight:900; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Tier 4</div>
            <div style="font-size:16px; font-weight:850; color:#12355B; margin-bottom:6px;">Organ System</div>
            <div style="font-size:12px; color:#475569; line-height:1.4;">Organs cooperating for major physiological objective.<br/><em>e.g., Circulatory System</em></div>
          </div>

          <div style="background:#12355B; border:1.5px solid #1E293B; border-radius:12px; padding:16px; text-align:center; color:#ffffff;">
            <div style="font-size:11px; font-weight:900; color:#38BDF8; text-transform:uppercase; margin-bottom:4px;">Tier 5</div>
            <div style="font-size:16px; font-weight:850; color:#ffffff; margin-bottom:6px;">Organism</div>
            <div style="font-size:12px; color:#CBD5E1; line-height:1.4;">The unified living human being functioning as one.</div>
          </div>
        </div>
      </div>

      <!-- 4. INTERACTIVE ACTIVITY: BUILD A HUMAN -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            INTERACTIVE ACTIVITY
          </span>
          <h2 style="font-size:20px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Activity: Build a Human Hierarchy
          </h2>
          <p style="font-size:13.5px; color:#64748B; margin:4px 0 0;">
            Arrange the biological components from the smallest micro-level to the complete multicellular organism. Click each card to place it in sequence.
          </p>
        </div>

        <div id="m3-ch1-hierarchy-game" style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:14px; padding:20px;">
          <div style="font-size:12.5px; font-weight:800; color:#475569; margin-bottom:12px;">
            Available Components (Click in correct ascending order):
          </div>
          <div id="m3-hierarchy-bank" style="display:flex; flex-wrap:wrap; gap:10px; margin-bottom:18px;">
            <button type="button" class="btn-m3-tier-item" data-tier="Organ" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:8px; padding:8px 16px; font-size:13px; font-weight:800; color:#12355B; cursor:pointer;">Organ (Heart)</button>
            <button type="button" class="btn-m3-tier-item" data-tier="Cell" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:8px; padding:8px 16px; font-size:13px; font-weight:800; color:#12355B; cursor:pointer;">Cell (Myocyte)</button>
            <button type="button" class="btn-m3-tier-item" data-tier="Organism" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:8px; padding:8px 16px; font-size:13px; font-weight:800; color:#12355B; cursor:pointer;">Organism (Human)</button>
            <button type="button" class="btn-m3-tier-item" data-tier="Tissue" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:8px; padding:8px 16px; font-size:13px; font-weight:800; color:#12355B; cursor:pointer;">Tissue (Cardiac Muscle)</button>
            <button type="button" class="btn-m3-tier-item" data-tier="Organ System" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:8px; padding:8px 16px; font-size:13px; font-weight:800; color:#12355B; cursor:pointer;">Organ System (Circulatory)</button>
          </div>

          <div style="font-size:12.5px; font-weight:800; color:#475569; margin-bottom:10px;">
            Your Constructed Chain:
          </div>
          <div id="m3-hierarchy-chain" style="min-height:48px; background:#ffffff; border:1.5px dashed #CBD5E1; border-radius:10px; padding:10px 14px; display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:16px;">
            <span style="font-size:12.5px; color:#94A3B8; font-style:italic;">Click components above to build your sequence...</span>
          </div>

          <div style="display:flex; gap:10px; align-items:center;">
            <button type="button" id="btn-validate-m3-hierarchy" style="background:#0F766E; color:#ffffff; border:none; border-radius:8px; padding:10px 20px; font-size:13px; font-weight:850; cursor:pointer;">
              Check Hierarchy
            </button>
            <button type="button" id="btn-reset-m3-hierarchy" style="background:#ffffff; color:#64748B; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 16px; font-size:13px; font-weight:800; cursor:pointer;">
              Reset
            </button>
            <div id="m3-hierarchy-feedback" style="font-size:13px; font-weight:750; margin-left:8px;"></div>
          </div>
        </div>
      </div>

      <!-- 5. 3D VISUAL: ZOOM THROUGH THE HUMAN BODY -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px; display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
          <div>
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
              3D INTERACTIVE VISUALIZATION
            </span>
            <h2 style="font-size:20px; font-weight:850; color:#12355B; margin:4px 0 0;">
              Zoom Through the Human Body — Micro-to-Macro Scales
            </h2>
          </div>
          <div style="display:flex; gap:8px; align-items:center;">
            <button type="button" class="btn-m3-zoom-level active" data-level="body" style="padding:6px 12px; border-radius:6px; border:1px solid #0F766E; background:#E6FFFA; color:#0F766E; font-size:12px; font-weight:800; cursor:pointer;">Body</button>
            <button type="button" class="btn-m3-zoom-level" data-level="system" style="padding:6px 12px; border-radius:6px; border:1px solid #CBD5E1; background:#ffffff; color:#475569; font-size:12px; font-weight:800; cursor:pointer;">System</button>
            <button type="button" class="btn-m3-zoom-level" data-level="organ" style="padding:6px 12px; border-radius:6px; border:1px solid #CBD5E1; background:#ffffff; color:#475569; font-size:12px; font-weight:800; cursor:pointer;">Heart</button>
            <button type="button" class="btn-m3-zoom-level" data-level="tissue" style="padding:6px 12px; border-radius:6px; border:1px solid #CBD5E1; background:#ffffff; color:#475569; font-size:12px; font-weight:800; cursor:pointer;">Tissue</button>
            <button type="button" class="btn-m3-zoom-level" data-level="cell" style="padding:6px 12px; border-radius:6px; border:1px solid #CBD5E1; background:#ffffff; color:#475569; font-size:12px; font-weight:800; cursor:pointer;">Cell</button>
          </div>
        </div>

        <!-- 3D CANVAS STAGE -->
        <div style="position:relative; width:100%; height:380px; background:#0F172A; border-radius:14px; overflow:hidden; display:flex; align-items:center; justify-content:center;">
          <canvas id="canvas-m3-zoom-viewer" width="800" height="380" style="width:100%; height:100%; display:block;"></canvas>
          
          <!-- OVERLAY LABELS -->
          <div id="m3-zoom-label-box" style="position:absolute; bottom:16px; left:20px; right:20px; background:rgba(15,23,42,0.85); backdrop-filter:blur(6px); border:1px solid rgba(255,255,255,0.2); border-radius:10px; padding:12px 18px; color:#ffffff; font-size:13px; line-height:1.5;">
            <strong id="m3-zoom-title" style="color:#38BDF8; font-size:14px;">Scale: Whole Organism (1.7 meters)</strong><br/>
            <span id="m3-zoom-desc" style="color:#E2E8F0;">The intact human body maintains internal homeostasis through synchronized interaction across 11 major organ systems.</span>
          </div>

          <!-- 3D VIEW CONTROLS -->
          <div style="position:absolute; top:14px; right:14px; display:flex; gap:6px;">
            <button type="button" id="btn-m3-zoom-rotate" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Auto-Rotate ⟳</button>
            <button type="button" id="btn-m3-zoom-reset" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Reset View</button>
          </div>
        </div>

        <!-- DIAGRAM STANDARD ANCHOR -->
        <div style="margin-top:14px; background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; font-size:12.5px; color:#334155; line-height:1.6;">
          <strong>WHAT AM I SEEING?</strong> A scale-continuous zoom bridging the whole human organism to individual eukaryotic cell organelles.<br/>
          <strong>WHAT IS HAPPENING?</strong> Specialized intracellular organelles sustain the cellular metabolism that drives tissue contraction, organ pumping, and whole-body circulation.<br/>
          <strong>WHY DOES IT MATTER?</strong> Connects Module 2 cell biology directly to Module 3 human physiology.
        </div>
      </div>

      <!-- 6. SECTION 2: SPECIALIZATION -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:18px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 02 • FORM FOLLOWS FUNCTION
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Cellular Specialization — Structure Dictates Physiological Role
          </h2>
        </div>

        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:20px;">
          Why can cells not all perform the exact same job? A cell adapted to rapidly propagate electrical action potentials over long distances cannot simultaneously contract forcefully or absorb nutrients efficiently. Specialization allows division of labor:
        </p>

        <!-- SPECIALIZED CELL COMPARISON GRID -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:16px; margin-bottom:20px;">
          
          <div style="background:#FEF2F2; border:1.5px solid #FECACA; border-radius:14px; padding:18px;">
            <div style="font-size:15px; font-weight:850; color:#991B1B; margin-bottom:6px;">Red Blood Cell</div>
            <div style="font-size:12px; color:#7F1D1D; line-height:1.5;">
              <strong>Shape:</strong> Biconcave disc (7–8 µm diameter).<br/>
              <strong>Structure:</strong> Enucleated; filled with 270 million hemoglobin tetramers.<br/>
              <strong>Function:</strong> Maximum surface-area-to-volume ratio for rapid O₂/CO₂ diffusion; squeezes flexibly through 5 µm capillaries.
            </div>
          </div>

          <div style="background:#FAF5FF; border:1.5px solid #E9D5FF; border-radius:14px; padding:18px;">
            <div style="font-size:15px; font-weight:850; color:#6B21A8; margin-bottom:6px;">Neuron (Nerve Cell)</div>
            <div style="font-size:12px; color:#581C87; line-height:1.5;">
              <strong>Shape:</strong> Elongated with branched arborizations.<br/>
              <strong>Structure:</strong> Dendrites receive input; long axon (up to 1 meter) insulated with myelin.<br/>
              <strong>Function:</strong> Rapid saltatory electrical conduction and synaptic neurotransmitter signaling.
            </div>
          </div>

          <div style="background:#F0FDF4; border:1.5px solid #BBF7D0; border-radius:14px; padding:18px;">
            <div style="font-size:15px; font-weight:850; color:#166534; margin-bottom:6px;">Skeletal Muscle Cell</div>
            <div style="font-size:12px; color:#14532D; line-height:1.5;">
              <strong>Shape:</strong> Cylindrical, multinucleated muscle fiber.<br/>
              <strong>Structure:</strong> Packed with parallel actin and myosin myofibrils and sarcoplasmic reticulum.<br/>
              <strong>Function:</strong> Rapid unidirectional shortening under motor nerve control to exert mechanical tension on bones.
            </div>
          </div>

          <div style="background:#FFFBEB; border:1.5px solid #FDE68A; border-radius:14px; padding:18px;">
            <div style="font-size:15px; font-weight:850; color:#92400E; margin-bottom:6px;">Intestinal Enterocyte</div>
            <div style="font-size:12px; color:#78350F; line-height:1.5;">
              <strong>Shape:</strong> Tall columnar epithelial cell.<br/>
              <strong>Structure:</strong> Apical brush border with thousands of microvilli and secondary active symporters.<br/>
              <strong>Function:</strong> Maximizes absorptive surface area to transport glucose, amino acids, and ions into blood.
            </div>
          </div>

        </div>
      </div>

      <!-- 7. SECTION 3: INTERACTIVE ORGAN SYSTEM MAP -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 03 • ORGAN SYSTEM DIRECTORY
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Interactive Human Organ System Map
          </h2>
          <p style="font-size:13.5px; color:#64748B; margin:4px 0 0;">
            Select any organ system to highlight its primary anatomical structures, physiological objective, and essential connection to other systems.
          </p>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:18px;">
          <button type="button" class="btn-m3-system-pill active" data-system="circulatory" style="padding:8px 16px; border-radius:8px; border:1.5px solid #0F766E; background:#E6FFFA; color:#0F766E; font-size:12.5px; font-weight:800; cursor:pointer;">Circulatory</button>
          <button type="button" class="btn-m3-system-pill" data-system="respiratory" style="padding:8px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; color:#475569; font-size:12.5px; font-weight:800; cursor:pointer;">Respiratory</button>
          <button type="button" class="btn-m3-system-pill" data-system="digestive" style="padding:8px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; color:#475569; font-size:12.5px; font-weight:800; cursor:pointer;">Digestive</button>
          <button type="button" class="btn-m3-system-pill" data-system="excretory" style="padding:8px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; color:#475569; font-size:12.5px; font-weight:800; cursor:pointer;">Excretory</button>
          <button type="button" class="btn-m3-system-pill" data-system="musculoskeletal" style="padding:8px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; color:#475569; font-size:12.5px; font-weight:800; cursor:pointer;">Musculoskeletal</button>
          <button type="button" class="btn-m3-system-pill" data-system="nervous" style="padding:8px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; color:#475569; font-size:12.5px; font-weight:800; cursor:pointer;">Nervous</button>
          <button type="button" class="btn-m3-system-pill" data-system="endocrine" style="padding:8px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; color:#475569; font-size:12.5px; font-weight:800; cursor:pointer;">Endocrine</button>
        </div>

        <div id="m3-system-map-display" style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:14px; padding:22px;">
          <div style="font-size:17px; font-weight:900; color:#0F766E; margin-bottom:8px;">
            Circulatory (Cardiovascular) System
          </div>
          <div style="font-size:13.5px; color:#334155; line-height:1.65; margin-bottom:14px;">
            <strong>Main Organs:</strong> Heart (muscular pump), Arteries, Capillaries, Veins, Blood (erythrocytes, leukocytes, platelets, plasma).<br/>
            <strong>Core Purpose:</strong> Convective bulk transport of oxygen, glucose, hormones, and heat to all peripheral tissues; return of carbon dioxide and metabolic waste.<br/>
            <strong>Essential Cross-System Connections:</strong> 
            Receives oxygenated blood from <em>Respiratory System</em>; picks up absorbed nutrients from <em>Digestive System</em>; delivers waste to <em>Excretory System</em> for filtration; transport route for <em>Endocrine</em> hormones.
          </div>
        </div>
      </div>

      <!-- 8. SECTION 4: HOMEOSTASIS -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 04 • THE GOLDEN RULE OF PHYSIOLOGY
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Homeostasis — Dynamic Internal Balance
          </h2>
        </div>

        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:20px;">
          The external environment fluctuates wildly (freezing cold, scorching heat, hours without food or water). Yet the internal environment bathing your cells (the extracellular fluid) must remain remarkably stable. This continuous active regulation is <strong>homeostasis</strong>:
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px; margin-bottom:18px;">
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:14px;">
            <div style="font-size:13px; font-weight:850; color:#0F766E;">Core Body Temp</div>
            <div style="font-size:16px; font-weight:900; color:#12355B; margin:2px 0 4px;">37.0°C ± 0.5°C</div>
            <div style="font-size:12px; color:#64748B;">Regulated by hypothalamus, sweating, shivering, and cutaneous vasodilation.</div>
          </div>

          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:14px;">
            <div style="font-size:13px; font-weight:850; color:#0F766E;">Blood Glucose</div>
            <div style="font-size:16px; font-weight:900; color:#12355B; margin:2px 0 4px;">70–100 mg/dL</div>
            <div style="font-size:12px; color:#64748B;">Regulated antagonistically by pancreatic insulin and glucagon.</div>
          </div>

          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:14px;">
            <div style="font-size:13px; font-weight:850; color:#0F766E;">Arterial Blood pH</div>
            <div style="font-size:16px; font-weight:900; color:#12355B; margin:2px 0 4px;">7.35 – 7.45</div>
            <div style="font-size:12px; color:#64748B;">Maintained by bicarbonate chemical buffers, respiratory ventilation, and renal H⁺ excretion.</div>
          </div>

          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:14px;">
            <div style="font-size:13px; font-weight:850; color:#0F766E;">Plasma Osmolarity</div>
            <div style="font-size:16px; font-weight:900; color:#12355B; margin:2px 0 4px;">285–295 mOsm/L</div>
            <div style="font-size:12px; color:#64748B;">Regulated by hypothalamic osmoreceptors, thirst, and pituitary ADH release.</div>
          </div>
        </div>
      </div>

      <!-- 9. REAL-WORLD EXAMPLE & THINK LIKE A BIOLOGIST -->
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:18px; margin-bottom:28px;">
        
        <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:22px;">
          <div style="font-size:12px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:6px;">
            Real-World Science Case
          </div>
          <h3 style="font-size:16px; font-weight:850; color:#12355B; margin:0 0 10px;">
            Why does your breathing change the instant you run?
          </h3>
          <p style="font-size:13px; color:#334155; line-height:1.6; margin:0;">
            When you run, working muscles consume O₂ and produce CO₂ and H⁺. Central and peripheral chemoreceptors detect the pH shift, and motor signals from the brain directly stimulate the respiratory center in the medulla oblongata to increase tidal volume and breathing frequency. This entire module will explore every link in this chain!
          </p>
        </div>

        <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:22px;">
          <div style="font-size:12px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:6px;">
            Think Like a Biologist
          </div>
          <h3 style="font-size:16px; font-weight:850; color:#12355B; margin:0 0 10px;">
            "The heart is responsible for everything because it pumps blood."
          </h3>
          <p style="font-size:13px; color:#334155; line-height:1.6; margin:0;">
            Why is this common statement scientifically incomplete? Because the heart is only a mechanical pump. Without the lungs to oxygenate blood, the digestive tract to provide fuel, the kidneys to clear nitrogenous waste, and the nervous system to set heart rate, the pumped fluid would be sterile, toxic, and inert. Life requires complete cooperative integration.
          </p>
        </div>

      </div>

      <!-- 10. CHAPTER SUMMARY & IMPORTANT TERMS -->
      <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:16px; padding:24px; margin-bottom:28px;">
        <h3 style="font-size:16px; font-weight:900; color:#115E59; margin:0 0 12px;">
          Chapter 1 Core Takeaways & Terms
        </h3>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; font-size:13px; color:#134E4A; line-height:1.6;">
          <div>• <strong>Structural Hierarchy:</strong> Cell → Tissue → Organ → Organ System → Multicellular Organism.</div>
          <div>• <strong>Differentiation:</strong> The genetic process where unspecialized cells acquire specific structures and specialized functions.</div>
          <div>• <strong>Homeostasis:</strong> Active, energy-consuming physiological mechanisms maintaining stable internal fluid conditions.</div>
          <div>• <strong>Emergent Properties:</strong> Complex functions that arise from the collective cooperation of simpler parts that no individual part possesses alone.</div>
        </div>
      </div>

      <!-- 11. KNOWLEDGE CHECKS (3 MCQs WITH PERSISTENCE) -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:32px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:20px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            KNOWLEDGE CHECK
          </span>
          <h2 style="font-size:20px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Formative Assessment — Check Your Understanding
          </h2>
        </div>

        <!-- Question 1 -->
        <div class="neet-m3-mcq-block" data-qid="m3_ch1_q1" data-correct="C" style="margin-bottom:24px; padding-bottom:20px; border-bottom:1px solid #E2E8F0;">
          <div style="font-size:14.5px; font-weight:800; color:#12355B; margin-bottom:12px;">
            1. Which of the following correctly orders the hierarchical organization of a human being from lowest to highest complexity?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m3-opt-btn" data-opt="A" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">A) Tissue → Cell → Organ System → Organ → Organism</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="B" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">B) Organ → Organ System → Tissue → Cell → Organism</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="C" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">C) Cell → Tissue → Organ → Organ System → Organism</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="D" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">D) Cell → Organ → Tissue → Organ System → Organism</button>
          </div>
          <div class="neet-m3-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px;"></div>
        </div>

        <!-- Question 2 -->
        <div class="neet-m3-mcq-block" data-qid="m3_ch1_q2" data-correct="B" style="margin-bottom:24px; padding-bottom:20px; border-bottom:1px solid #E2E8F0;">
          <div style="font-size:14.5px; font-weight:800; color:#12355B; margin-bottom:12px;">
            2. How does the unique biconcave disc shape of a mature human erythrocyte directly facilitate its physiological function?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m3-opt-btn" data-opt="A" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">A) It allows the cell to divide continuously inside the vascular endothelium.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="B" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">B) It maximizes surface-area-to-volume ratio for rapid gas diffusion and provides flexibility in capillaries.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="C" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">C) It provides rigid structural armor to resist high arterial hydrostatic pressure.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="D" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">D) It synthesizes ATP via oxidative phosphorylation inside large mitochondria.</button>
          </div>
          <div class="neet-m3-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px;"></div>
        </div>

        <!-- Question 3 -->
        <div class="neet-m3-mcq-block" data-qid="m3_ch1_q3" data-correct="C" style="margin-bottom:12px;">
          <div style="font-size:14.5px; font-weight:800; color:#12355B; margin-bottom:12px;">
            3. Homeostasis is best described as which of the following physiological states?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m3-opt-btn" data-opt="A" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">A) A completely static equilibrium where no physiological variables ever fluctuate.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="B" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">B) The total dependence of internal cellular temperature on external ambient weather.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="C" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">C) Active dynamic regulation maintaining internal conditions within narrow physiological limits.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="D" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">D) The passive storage of metabolic wastes inside liver and kidney parenchyma.</button>
          </div>
          <div class="neet-m3-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px;"></div>
        </div>
      </div>

      <!-- 12. SERVER-SIDE COMPLETION BUTTON -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px; text-align:center; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 8px;">
          Ready to Verify Chapter 1 Completion?
        </h3>
        <p style="font-size:13.5px; color:#64748B; margin:0 0 18px;">
          Confirm that you have reviewed the structural hierarchy, interacted with the 3D body viewer, and completed the knowledge checks.
        </p>
        <button type="button" id="btn-complete-neet-m3-ch1" data-chid="130" data-seq="1" style="background:${isCompleted ? '#16A34A' : '#0F766E'}; color:#ffffff; border:none; border-radius:12px; padding:14px 32px; font-size:15px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
          ${isCompleted ? window.getNEETIcon("check-circle", 18, 2.5, "#ffffff") : window.getNEETIcon("check", 18, 2.5, "#ffffff")}
          <span>${isCompleted ? 'Verified & Completed ✓' : 'Complete Chapter 01'}</span>
        </button>
      </div>

    </div>
  `;
};



// =========================================================================
// NEET FOUNDATION MODULE 3 — CHAPTER 2
// DIGESTION & NUTRITION — TURNING FOOD INTO USABLE MATERIALS
// =========================================================================

window.renderNEETM3Chapter2 = function(state, ch, isCompleted, isUnlocked) {
  return `
    <div class="neet-chapter-content-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:20px 10px;">
      
      <!-- 1. CHAPTER HERO & TITLE -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 60%, #12355B 100%); border-radius:20px; padding:32px 36px; color:#ffffff; margin-bottom:28px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.2);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
          <span style="background:rgba(255,255,255,0.18); color:#ffffff; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            NEET FOUNDATION • MODULE 03 • CHAPTER 02
          </span>
          <span style="font-size:12.5px; opacity:0.85; font-weight:750;">
            Estimated Time: 50 mins
          </span>
        </div>

        <h1 style="font-size:28px; font-weight:900; margin:0 0 10px; line-height:1.2;">
          Digestion & Nutrition — Turning Food into Usable Materials
        </h1>
        <p style="font-size:15px; line-height:1.7; color:#E8F7F3; margin:0 0 18px; max-width:880px;">
          Follow the 9-meter journey of food through the gastrointestinal tract. Discover how mechanical fragmentation and specialized enzymatic catalysis systematically dismantle complex macromolecules into microscopic nutrients that cells can absorb and metabolize.
        </p>

        <!-- CORE QUESTION PILL -->
        <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.25); border-radius:10px; padding:12px 18px; display:inline-flex; align-items:center; gap:10px;">
          ${window.getNEETIcon("help-circle", 18, 2, "#A7F3D0")}
          <span style="font-size:13.5px; font-weight:800; color:#A7F3D0;">
            Core Question: How does a meal become materials that individual cells can actually use?
          </span>
        </div>
      </div>

      <!-- 2. SECTION 1: WHY DIGESTION IS NEEDED -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 01 • THE BIOCHEMICAL PROBLEM
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Why Digestion is Needed — The Size Barrier of Cell Membranes
          </h2>
        </div>

        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:18px;">
          In Module 2, you learned that the cell membrane is a semipermeable lipid bilayer equipped with selective transport proteins. Large food polymers like starch (thousands of glucose units), polypeptides, and triglycerides are far too bulky to cross enterocyte membranes. Digestion solves this physical constraint:
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px; margin-bottom:18px;">
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:16px;">
            <div style="font-size:13px; font-weight:850; color:#0F766E;">Ingested Polymers</div>
            <div style="font-size:15px; font-weight:900; color:#12355B; margin:4px 0 6px;">Starch, Protein, Lipids</div>
            <div style="font-size:12px; color:#64748B;">Insoluble, non-absorbable giant polymers with complex 3D folding.</div>
          </div>

          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:16px; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center;">
            <div style="font-size:12px; font-weight:850; color:#0F766E; text-transform:uppercase;">Digestion Process</div>
            <div style="font-size:22px; font-weight:900; color:#0F766E;">➔ ➔ ➔</div>
            <div style="font-size:12px; color:#64748B;">Mechanical milling + Enzymatic bond hydrolysis</div>
          </div>

          <div style="background:#F0FDF4; border:1px solid #86EFAC; border-radius:10px; padding:16px;">
            <div style="font-size:13px; font-weight:850; color:#16A34A;">Absorbable Monomers</div>
            <div style="font-size:15px; font-weight:900; color:#14532D; margin:4px 0 6px;">Glucose, Amino Acids, Fatty Acids</div>
            <div style="font-size:12px; color:#166534;">Soluble, micro-scale molecules recognized by membrane symporters.</div>
          </div>
        </div>
      </div>

      <!-- 3. SECTION 2 & 3D DIGESTIVE LAB: THE DIGESTIVE JOURNEY -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:18px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 02 • THE CONTINUOUS TUBE
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            The Digestive Journey — Organ by Organ Architecture
          </h2>
          <p style="font-size:13.5px; color:#64748B; margin:4px 0 0;">
            Click on any organ along the alimentary tract to inspect its mechanical action, secretions, and next-stage preparation.
          </p>
        </div>

        <!-- 3D DIGESTIVE TRACT EXPLORER -->
        <div style="display:grid; grid-template-columns:300px 1fr; gap:20px; align-items:start; margin-bottom:22px;">
          
          <!-- ORGAN SELECTOR LIST -->
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="btn-m3-organ-select active" data-organ="mouth" style="padding:10px 14px; border-radius:8px; border:1.5px solid #0F766E; background:#E6FFFA; color:#0F766E; font-size:13px; font-weight:800; text-align:left; cursor:pointer;">1. Mouth & Salivary Glands</button>
            <button type="button" class="btn-m3-organ-select" data-organ="oesophagus" style="padding:10px 14px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; color:#475569; font-size:13px; font-weight:800; text-align:left; cursor:pointer;">2. Pharynx & Oesophagus</button>
            <button type="button" class="btn-m3-organ-select" data-organ="stomach" style="padding:10px 14px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; color:#475569; font-size:13px; font-weight:800; text-align:left; cursor:pointer;">3. Stomach (Gastric Churn)</button>
            <button type="button" class="btn-m3-organ-select" data-organ="small_int" style="padding:10px 14px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; color:#475569; font-size:13px; font-weight:800; text-align:left; cursor:pointer;">4. Small Intestine (Duodenum/Ileum)</button>
            <button type="button" class="btn-m3-organ-select" data-organ="liver_panc" style="padding:10px 14px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; color:#475569; font-size:13px; font-weight:800; text-align:left; cursor:pointer;">5. Liver, Gallbladder & Pancreas</button>
            <button type="button" class="btn-m3-organ-select" data-organ="large_int" style="padding:10px 14px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; color:#475569; font-size:13px; font-weight:800; text-align:left; cursor:pointer;">6. Large Intestine, Rectum & Anus</button>
          </div>

          <!-- ORGAN DETAIL PANEL -->
          <div id="m3-organ-detail-box" style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:14px; padding:22px; min-height:220px;">
            <div style="font-size:17px; font-weight:900; color:#0F766E; margin-bottom:10px;">
              Oral Cavity & Salivary Glands
            </div>
            <div style="font-size:13.5px; color:#334155; line-height:1.65;">
              <strong>What Happens Here:</strong> Mastication mechanically shears food; 3 pairs of salivary glands (parotid, submandibular, sublingual) secrete saliva containing salivary amylase (ptyalin, pH ~6.8) and mucin.<br/>
              <strong>Why It Happens:</strong> Lubricates food into a swallowable bolus; initiates starch breakdown into disaccharide maltose.<br/>
              <strong>What Enters:</strong> Solid bulk food.<br/>
              <strong>What Leaves:</strong> Moistened cohesive food bolus.<br/>
              <strong>Next Stage Benefit:</strong> Prevents oesophageal abrasion and provides chemical substrate for gastric churning.
            </div>
          </div>

        </div>

        <!-- 3D DIGESTIVE SYSTEM VISUALIZER CANVAS -->
        <div style="position:relative; width:100%; height:320px; background:#0F172A; border-radius:14px; overflow:hidden; display:flex; align-items:center; justify-content:center;">
          <canvas id="canvas-m3-digestive-viewer" width="800" height="320" style="width:100%; height:100%; display:block;"></canvas>
          <div style="position:absolute; bottom:14px; left:16px; background:rgba(15,23,42,0.85); padding:8px 14px; border-radius:8px; border:1px solid rgba(255,255,255,0.2); color:#E2E8F0; font-size:12px;">
            <strong style="color:#38BDF8;">3D Torso View:</strong> Interactive Digestive Tract Model
          </div>
          <div style="position:absolute; top:14px; right:14px; display:flex; gap:6px;">
            <button type="button" id="btn-m3-digest-rotate" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Rotate ⟳</button>
            <button type="button" id="btn-m3-digest-reset" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Reset</button>
          </div>
        </div>
      </div>

      <!-- 4. SECTION 3 & 4: MECHANICAL VS CHEMICAL & ENZYMES -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:18px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 03 & 04 • ENZYMATIC BIOCHEMISTRY
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Mechanical vs Chemical Digestion & Digestive Enzymes
          </h2>
        </div>

        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:18px;">
          <strong>Mechanical digestion</strong> (mastication by teeth, churning in stomach, bile emulsification in duodenum) cuts macroscopic food into tiny droplets without breaking covalent bonds. <strong>Chemical digestion</strong> utilizes water-assisted enzymatic hydrolysis to cleave specific covalent linkages:
        </p>

        <!-- ENZYME TABLE (FOUNDATION LEVEL) -->
        <div style="overflow-x:auto; margin-bottom:20px;">
          <table style="width:100%; border-collapse:collapse; font-size:13px; text-align:left;">
            <thead>
              <tr style="background:#F1F5F9; border-bottom:2px solid #CBD5E1; color:#12355B;">
                <th style="padding:10px 14px;">Enzyme</th>
                <th style="padding:10px 14px;">Source & Site</th>
                <th style="padding:10px 14px;">Substrate</th>
                <th style="padding:10px 14px;">Optimal pH</th>
                <th style="padding:10px 14px;">Product</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom:1px solid #E2E8F0;">
                <td style="padding:10px 14px; font-weight:800; color:#0F766E;">Salivary Amylase</td>
                <td style="padding:10px 14px;">Salivary Glands → Mouth</td>
                <td style="padding:10px 14px;">Starch (Amylose)</td>
                <td style="padding:10px 14px;">pH 6.8</td>
                <td style="padding:10px 14px;">Maltose (Disaccharide)</td>
              </tr>
              <tr style="border-bottom:1px solid #E2E8F0; background:#F8FAFC;">
                <td style="padding:10px 14px; font-weight:800; color:#0F766E;">Pepsin</td>
                <td style="padding:10px 14px;">Chief Cells → Stomach</td>
                <td style="padding:10px 14px;">Proteins</td>
                <td style="padding:10px 14px; color:#DC2626; font-weight:800;">pH 1.5 – 2.0 (Acidic)</td>
                <td style="padding:10px 14px;">Peptones & Proteoses</td>
              </tr>
              <tr style="border-bottom:1px solid #E2E8F0;">
                <td style="padding:10px 14px; font-weight:800; color:#0F766E;">Trypsin / Chymotrypsin</td>
                <td style="padding:10px 14px;">Pancreas → Duodenum</td>
                <td style="padding:10px 14px;">Proteins & Peptides</td>
                <td style="padding:10px 14px; color:#16A34A; font-weight:800;">pH 7.8 – 8.2 (Alkaline)</td>
                <td style="padding:10px 14px;">Small Peptides & Dipeptides</td>
              </tr>
              <tr style="border-bottom:1px solid #E2E8F0; background:#F8FAFC;">
                <td style="padding:10px 14px; font-weight:800; color:#0F766E;">Pancreatic Lipase</td>
                <td style="padding:10px 14px;">Pancreas → Duodenum</td>
                <td style="padding:10px 14px;">Emulsified Triglycerides</td>
                <td style="padding:10px 14px;">pH 8.0</td>
                <td style="padding:10px 14px;">Monoglycerides + Free Fatty Acids</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 5. SECTION 5: ACCESSORY ORGANS (LIVER & PANCREAS) -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 05 • ACCESSORY METABOLIC POWERHOUSES
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            The Liver and Pancreas — Vital Outside-the-Tube Contributors
          </h2>
        </div>

        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:18px;">
          Food does not physically pass through the liver or pancreas. Yet survival without them is impossible within hours:
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:18px;">
          <div style="background:#FEF3C7; border:1.5px solid #FDE68A; border-radius:14px; padding:20px;">
            <h3 style="font-size:16px; font-weight:850; color:#92400E; margin:0 0 8px;">
              The Liver & Gallbladder
            </h3>
            <div style="font-size:13px; color:#78350F; line-height:1.6;">
              • <strong>Bile Synthesis:</strong> Produces ~800 mL/day of alkaline bile stored in gallbladder.<br/>
              • <strong>Emulsification:</strong> Bile salts (sodium glycocholate/taurocholate) act as biological detergents, converting giant insoluble fat globules into micro-droplets.<br/>
              • <strong>Detoxification & Glycogenesis:</strong> Receives all nutrient-rich blood from the gut via the hepatic portal vein to buffer glucose and detoxify ammonia into urea.
            </div>
          </div>

          <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:14px; padding:20px;">
            <h3 style="font-size:16px; font-weight:850; color:#115E59; margin:0 0 8px;">
              The Pancreas (Dual Gland)
            </h3>
            <div style="font-size:13px; color:#134E4A; line-height:1.6;">
              • <strong>Exocrine Role (Acinar Cells):</strong> Secretes 1.5 L/day of alkaline pancreatic juice containing bicarbonate (neutralizes acidic chyme from stomach) plus powerful digestive enzymes.<br/>
              • <strong>Endocrine Role (Islets of Langerhans):</strong> Beta cells synthesize insulin and alpha cells synthesize glucagon to coordinate systemic glucose uptake across the entire body.
            </div>
          </div>
        </div>
      </div>

      <!-- 6. SECTION 6: 3D VILLUS ABSORPTION ARCHITECTURE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 06 • MICROSCOPIC ABSORPTION
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Intestinal Villi & Microvilli — The 250 m² Surface Area Marvel
          </h2>
        </div>

        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:18px;">
          The small intestine is not a smooth garden hose. Its interior possesses circular folds (plicae circulares), finger-like projections called <strong>villi</strong> (1 mm tall), and microscopic apical hair-like folds called <strong>microvilli</strong>. Together, they amplify absorptive surface area by 600 times—equal to the surface area of a tennis court (~250 m²)!
        </p>

        <!-- 3D VILLUS VISUALIZER CANVAS -->
        <div style="position:relative; width:100%; height:340px; background:#0F172A; border-radius:14px; overflow:hidden; display:flex; align-items:center; justify-content:center; margin-bottom:14px;">
          <canvas id="canvas-m3-villus-viewer" width="800" height="340" style="width:100%; height:100%; display:block;"></canvas>
          <div style="position:absolute; bottom:14px; left:16px; background:rgba(15,23,42,0.85); padding:8px 14px; border-radius:8px; border:1px solid rgba(255,255,255,0.2); color:#E2E8F0; font-size:12px;">
            <strong style="color:#38BDF8;">3D Villus Anatomy:</strong> Epithelial brush border, central lacteal (green), and capillary network (red/blue).
          </div>
          <div style="position:absolute; top:14px; right:14px; display:flex; gap:6px;">
            <button type="button" id="btn-m3-villus-rotate" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Rotate ⟳</button>
            <button type="button" id="btn-m3-villus-reset" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Reset</button>
          </div>
        </div>

        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px 18px; font-size:12.5px; color:#334155; line-height:1.6;">
          <strong>WHAT AM I SEEING?</strong> A longitudinal 3D cross-section through an intestinal villus.<br/>
          <strong>WHAT IS HAPPENING?</strong> Water-soluble monosaccharides and amino acids enter the blood capillaries (red/blue). Lipid chylomicrons enter the blind-ended lymphatic vessel called the central <strong>lacteal</strong> (green).<br/>
          <strong>WHY DOES IT MATTER?</strong> Explains why fat absorption bypasses immediate hepatic portal filtration and travels via thoracic duct lymph directly into the vena cava.
        </div>
      </div>

      <!-- 7. INTERACTIVE: FOLLOW THE MEAL -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            INTERACTIVE SIMULATION
          </span>
          <h2 style="font-size:20px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Follow the Meal — Trace Macromolecule Breakdown
          </h2>
          <p style="font-size:13.5px; color:#64748B; margin:4px 0 0;">
            Select a nutrient category to observe where digestion starts, where major breakdown occurs, and how it is absorbed into circulation.
          </p>
        </div>

        <div style="display:flex; gap:10px; margin-bottom:16px; flex-wrap:wrap;">
          <button type="button" class="btn-m3-follow-nutrient active" data-nutrient="carb" style="padding:8px 18px; border-radius:8px; border:1.5px solid #0F766E; background:#E6FFFA; color:#0F766E; font-size:13px; font-weight:800; cursor:pointer;">Carbohydrates (Starch)</button>
          <button type="button" class="btn-m3-follow-nutrient" data-nutrient="protein" style="padding:8px 18px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; color:#475569; font-size:13px; font-weight:800; cursor:pointer;">Proteins (Dal / Egg)</button>
          <button type="button" class="btn-m3-follow-nutrient" data-nutrient="lipid" style="padding:8px 18px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; color:#475569; font-size:13px; font-weight:800; cursor:pointer;">Fats (Curd / Oil)</button>
        </div>

        <div id="m3-follow-meal-display" style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:14px; padding:20px;">
          <div style="font-size:16px; font-weight:900; color:#0F766E; margin-bottom:8px;">
            Carbohydrate Breakdown Journey (Starch → Glucose)
          </div>
          <div style="font-size:13.5px; color:#334155; line-height:1.65;">
            • <strong>Begins in Mouth:</strong> Salivary amylase begins cleaving alpha-1,4 glycosidic bonds (inactivated in acidic stomach).<br/>
            • <strong>Continues in Duodenum:</strong> Pancreatic amylase cleaves remaining polysaccharides into maltose and isomaltose.<br/>
            • <strong>Final Cleavage at Brush Border:</strong> Microvillar enzymes (maltase, sucrase, lactase) yield free glucose and fructose.<br/>
            • <strong>Absorption:</strong> Secondary active transport with Na⁺ (SGLT-1) into enterocytes → GLUT-2 facilitated diffusion into mucosal capillaries → Hepatic portal vein.
          </div>
        </div>
      </div>

      <!-- 8. LIVE EXAMPLE & THINK LIKE A BIOLOGIST -->
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:18px; margin-bottom:28px;">
        <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:22px;">
          <div style="font-size:12px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:6px;">
            Live Example: The Balanced Indian Thali
          </div>
          <p style="font-size:13px; color:#334155; line-height:1.6; margin:0;">
            A student eats a meal of rice (starch), dal (protein), green vegetables (cellulose fiber), and curd (protein + fat). The rice begins digestion immediately in the mouth; the dal is untouched until it meets gastric pepsin; curd fats are not digested until duodenum bile emulsification; and insoluble vegetable cellulose travels undigested into the large intestine as dietary fiber, stimulating healthy colonic peristalsis.
          </p>
        </div>

        <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:22px;">
          <div style="font-size:12px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:6px;">
            Think Like a Biologist
          </div>
          <p style="font-size:13px; color:#334155; line-height:1.6; margin:0;">
            Why don't powerful protein-digesting enzymes like pepsin and trypsin digest the stomach and pancreas themselves? Because they are synthesized as inactive precursors (zymogens: pepsinogen, trypsinogen) and activated strictly inside the gut lumen where a thick alkaline mucus barrier shields the epithelial wall!
          </p>
        </div>
      </div>

      <!-- 9. KNOWLEDGE CHECKS (3 MCQs WITH PERSISTENCE) -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:32px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:20px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            KNOWLEDGE CHECK
          </span>
          <h2 style="font-size:20px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Formative Assessment — Check Your Understanding
          </h2>
        </div>

        <!-- Question 1 -->
        <div class="neet-m3-mcq-block" data-qid="m3_ch2_q1" data-correct="B" style="margin-bottom:24px; padding-bottom:20px; border-bottom:1px solid #E2E8F0;">
          <div style="font-size:14.5px; font-weight:800; color:#12355B; margin-bottom:12px;">
            1. What is the fundamental biological distinction between mechanical digestion and chemical digestion?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m3-opt-btn" data-opt="A" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">A) Mechanical digestion only occurs in plants; chemical digestion only occurs in animals.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="B" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">B) Mechanical digestion physically breaks food into smaller particles without breaking chemical bonds, enlarging surface area for enzymatic chemical hydrolysis.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="C" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">C) Mechanical digestion breaks peptide bonds; chemical digestion absorbs minerals.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="D" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">D) Mechanical digestion occurs exclusively in the large intestine through microbial action.</button>
          </div>
          <div class="neet-m3-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px;"></div>
        </div>

        <!-- Question 2 -->
        <div class="neet-m3-mcq-block" data-qid="m3_ch2_q2" data-correct="C" style="margin-bottom:24px; padding-bottom:20px; border-bottom:1px solid #E2E8F0;">
          <div style="font-size:14.5px; font-weight:800; color:#12355B; margin-bottom:12px;">
            2. Which two critical functions does hydrochloric acid (HCl) perform inside the human stomach?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m3-opt-btn" data-opt="A" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">A) Neutralizes bile salts and converts glucose into glycogen.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="B" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">B) Emulsifies dietary fats and synthesizes vitamin B12 directly.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="C" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">C) Activates inactive pepsinogen into active proteolytic pepsin and provides an optimal acidic pH (1.5–2.0) while killing ingested microbes.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="D" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">D) Directly hydrolyzes starch molecules into fructose and galactose.</button>
          </div>
          <div class="neet-m3-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px;"></div>
        </div>

        <!-- Question 3 -->
        <div class="neet-m3-mcq-block" data-qid="m3_ch2_q3" data-correct="C" style="margin-bottom:12px;">
          <div style="font-size:14.5px; font-weight:800; color:#12355B; margin-bottom:12px;">
            3. Where do digested dietary lipids primarily enter upon crossing the apical enterocyte membrane of an intestinal villus?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m3-opt-btn" data-opt="A" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">A) Directly into mucosal blood capillaries entering the hepatic portal vein.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="B" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">B) Directly into the lumen of the bile duct flowing backwards into the liver.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="C" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">C) Re-esterified into triglycerides, packaged into chylomicrons, and secreted into the central lacteal (lymphatic vessel).</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="D" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">D) Transported through renal glomeruli directly into urine.</button>
          </div>
          <div class="neet-m3-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px;"></div>
        </div>
      </div>

      <!-- 10. SERVER-SIDE COMPLETION BUTTON -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px; text-align:center; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 8px;">
          Ready to Verify Chapter 2 Completion?
        </h3>
        <p style="font-size:13.5px; color:#64748B; margin:0 0 18px;">
          Confirm that you have reviewed the digestive tract, 3D villus absorption, and completed the knowledge checks.
        </p>
        <button type="button" id="btn-complete-neet-m3-ch2" data-chid="131" data-seq="2" style="background:${isCompleted ? '#16A34A' : '#0F766E'}; color:#ffffff; border:none; border-radius:12px; padding:14px 32px; font-size:15px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
          ${isCompleted ? window.getNEETIcon("check-circle", 18, 2.5, "#ffffff") : window.getNEETIcon("check", 18, 2.5, "#ffffff")}
          <span>${isCompleted ? 'Verified & Completed ✓' : 'Complete Chapter 02'}</span>
        </button>
      </div>

    </div>
  `;
};



// =========================================================================
// NEET FOUNDATION MODULE 3 — CHAPTER 3
// BREATHING & RESPIRATION — HOW THE BODY GETS AND USES OXYGEN
// =========================================================================

window.renderNEETM3Chapter3 = function(state, ch, isCompleted, isUnlocked) {
  return `
    <div class="neet-chapter-content-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:20px 10px;">
      
      <!-- 1. CHAPTER HERO & TITLE -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 60%, #12355B 100%); border-radius:20px; padding:32px 36px; color:#ffffff; margin-bottom:28px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.2);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
          <span style="background:rgba(255,255,255,0.18); color:#ffffff; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            NEET FOUNDATION • MODULE 03 • CHAPTER 03
          </span>
          <span style="font-size:12.5px; opacity:0.85; font-weight:750;">
            Estimated Time: 50 mins
          </span>
        </div>

        <h1 style="font-size:28px; font-weight:900; margin:0 0 10px; line-height:1.2;">
          Breathing & Respiration — How the Body Gets and Uses Oxygen
        </h1>
        <p style="font-size:15px; line-height:1.7; color:#E8F7F3; margin:0 0 18px; max-width:880px;">
          Trace the journey of ambient air into the 300 million microscopic alveoli of the human lungs. Master the biomechanical physics of thoracic pressure gradients, gas diffusion, hemoglobin binding, and cellular respiration in mitochondria.
        </p>

        <!-- CORE QUESTION PILL -->
        <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.25); border-radius:10px; padding:12px 18px; display:inline-flex; align-items:center; gap:10px;">
          ${window.getNEETIcon("help-circle", 18, 2, "#A7F3D0")}
          <span style="font-size:13.5px; font-weight:800; color:#A7F3D0;">
            Core Question: What happens to a breath of air after it enters your body?
          </span>
        </div>
      </div>

      <!-- 2. SECTION 1: BREATHING VS CELLULAR RESPIRATION -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 01 • CRITICAL CONCEPTUAL DISTINCTION
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Breathing vs. Cellular Respiration
          </h2>
        </div>

        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:18px;">
          One of the most frequent misconceptions in school biology is conflating breathing with respiration. They are two connected but completely distinct biological phenomena:
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:16px; margin-bottom:18px;">
          <div style="background:#EFF6FF; border:1.5px solid #BFDBFE; border-radius:14px; padding:20px;">
            <div style="font-size:16px; font-weight:850; color:#1E40AF; margin-bottom:8px;">
              Breathing (Pulmonary Ventilation)
            </div>
            <div style="font-size:13px; color:#1E3A8A; line-height:1.6;">
              • <strong>Nature:</strong> Macroscopic physical/mechanical process.<br/>
              • <strong>Site:</strong> Thoracic cage, diaphragm, intercostal muscles, and airway tract.<br/>
              • <strong>Energy:</strong> <em>Consumes</em> cellular ATP to contract skeletal muscle.<br/>
              • <strong>Purpose:</strong> Convectively moves air bulk mass into and out of the lungs to renew alveolar gas mixtures.
            </div>
          </div>

          <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:14px; padding:20px;">
            <div style="font-size:16px; font-weight:850; color:#115E59; margin-bottom:8px;">
              Cellular Respiration (Biochemical Bioenergetics)
            </div>
            <div style="font-size:13px; color:#134E4A; line-height:1.6;">
              • <strong>Nature:</strong> Microscopic biochemical enzymatic oxidation.<br/>
              • <strong>Site:</strong> Cytoplasm (glycolysis) and Mitochondria (Krebs cycle & oxidative phosphorylation).<br/>
              • <strong>Energy:</strong> <em>Releases</em> usable chemical energy, synthesizing ~30–32 ATP per glucose molecule.<br/>
              • <strong>Purpose:</strong> Uses O₂ as the terminal electron acceptor to generate the universal energy currency of life.
            </div>
          </div>
        </div>
      </div>

      <!-- 3. SECTION 2 & 3D RESPIRATORY SYSTEM MODEL -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 02 • ANATOMICAL CONDUIT
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            The Respiratory Conduit — Atmosphere to Alveoli
          </h2>
          <p style="font-size:13.5px; color:#64748B; margin:4px 0 0;">
            Inspect the complete airway tree: Nasal cavity, Pharynx, Larynx, Trachea, Bronchi, Bronchioles, and Alveolar sacs.
          </p>
        </div>

        <!-- 3D RESPIRATORY VIEWER CANVAS -->
        <div style="position:relative; width:100%; height:340px; background:#0F172A; border-radius:14px; overflow:hidden; display:flex; align-items:center; justify-content:center; margin-bottom:16px;">
          <canvas id="canvas-m3-resp-viewer" width="800" height="340" style="width:100%; height:100%; display:block;"></canvas>
          <div style="position:absolute; bottom:14px; left:16px; background:rgba(15,23,42,0.85); padding:8px 14px; border-radius:8px; border:1px solid rgba(255,255,255,0.2); color:#E2E8F0; font-size:12px;">
            <strong style="color:#38BDF8;">3D Tracheobronchial Tree:</strong> C-shaped cartilage rings, lobar bronchi, and alveoli.
          </div>
          <div style="position:absolute; top:14px; right:14px; display:flex; gap:6px;">
            <button type="button" id="btn-m3-resp-rotate" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Rotate ⟳</button>
            <button type="button" id="btn-m3-resp-reset" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Reset</button>
          </div>
        </div>

        <!-- PATHWAY FLOW PILLS -->
        <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center; justify-content:center; background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:14px;">
          <span style="background:#ffffff; border:1px solid #CBD5E1; padding:6px 10px; border-radius:6px; font-size:12px; font-weight:800; color:#12355B;">1. Nasal Cavity</span>
          <span style="color:#0F766E; font-weight:900;">➔</span>
          <span style="background:#ffffff; border:1px solid #CBD5E1; padding:6px 10px; border-radius:6px; font-size:12px; font-weight:800; color:#12355B;">2. Pharynx</span>
          <span style="color:#0F766E; font-weight:900;">➔</span>
          <span style="background:#ffffff; border:1px solid #CBD5E1; padding:6px 10px; border-radius:6px; font-size:12px; font-weight:800; color:#12355B;">3. Larynx</span>
          <span style="color:#0F766E; font-weight:900;">➔</span>
          <span style="background:#ffffff; border:1px solid #CBD5E1; padding:6px 10px; border-radius:6px; font-size:12px; font-weight:800; color:#12355B;">4. Trachea</span>
          <span style="color:#0F766E; font-weight:900;">➔</span>
          <span style="background:#ffffff; border:1px solid #CBD5E1; padding:6px 10px; border-radius:6px; font-size:12px; font-weight:800; color:#12355B;">5. Primary Bronchi</span>
          <span style="color:#0F766E; font-weight:900;">➔</span>
          <span style="background:#ffffff; border:1px solid #CBD5E1; padding:6px 10px; border-radius:6px; font-size:12px; font-weight:800; color:#12355B;">6. Bronchioles</span>
          <span style="color:#0F766E; font-weight:900;">➔</span>
          <span style="background:#DCFCE7; border:1.5px solid #86EFAC; padding:6px 12px; border-radius:6px; font-size:12.5px; font-weight:900; color:#166534;">7. Alveoli (Gas Exchange)</span>
        </div>
      </div>

      <!-- 4. SECTION 3: 3D ALVEOLUS GAS EXCHANGE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 03 • MICROSCOPIC GAS DIFFUSION
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            The Alveolus — Structural Adaptations for Rapid Diffusion
          </h2>
        </div>

        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:18px;">
          Why are alveoli extraordinarily efficient at gas exchange? According to <strong>Fick's Law of Diffusion</strong>, rate of diffusion is directly proportional to surface area and partial pressure difference, and inversely proportional to membrane thickness:
        </p>

        <!-- 3 ADAPTATION CARDS -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px; margin-bottom:20px;">
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:12px; padding:16px;">
            <div style="font-size:14px; font-weight:850; color:#0F766E; margin-bottom:4px;">1. Colossal Surface Area</div>
            <div style="font-size:12.5px; color:#475569; line-height:1.5;">300 million alveoli provide ~80–100 m² of total surface area—roughly 40x the external skin area of the human body.</div>
          </div>

          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:12px; padding:16px;">
            <div style="font-size:14px; font-weight:850; color:#0F766E; margin-bottom:4px;">2. Ultra-Thin Barrier</div>
            <div style="font-size:12.5px; color:#475569; line-height:1.5;">The respiratory membrane (Type I alveolar cell + basement membrane + capillary endothelial cell) is less than 0.5 µm thick!</div>
          </div>

          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:12px; padding:16px;">
            <div style="font-size:14px; font-weight:850; color:#0F766E; margin-bottom:4px;">3. Dense Capillary Net</div>
            <div style="font-size:12.5px; color:#475569; line-height:1.5;">Pulmonary capillaries wrap each alveolus like a sheet, moving red blood cells in single file for optimal oxygen saturation.</div>
          </div>
        </div>

        <!-- 3D ALVEOLAR SACS VISUALIZER -->
        <div style="position:relative; width:100%; height:320px; background:#0F172A; border-radius:14px; overflow:hidden; display:flex; align-items:center; justify-content:center; margin-bottom:14px;">
          <canvas id="canvas-m3-alveolus-viewer" width="800" height="320" style="width:100%; height:100%; display:block;"></canvas>
          <div style="position:absolute; bottom:14px; left:16px; background:rgba(15,23,42,0.85); padding:8px 14px; border-radius:8px; border:1px solid rgba(255,255,255,0.2); color:#E2E8F0; font-size:12px;">
            <strong style="color:#38BDF8;">3D Alveolus & Capillary Net:</strong> Oxygen diffusion (blue to red) and CO₂ elimination.
          </div>
          <div style="position:absolute; top:14px; right:14px; display:flex; gap:6px;">
            <button type="button" id="btn-m3-alv-rotate" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Rotate ⟳</button>
            <button type="button" id="btn-m3-alv-reset" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Reset</button>
          </div>
        </div>
      </div>

      <!-- 5. SECTION 4: MECHANISM OF BREATHING (BOYLE'S LAW) -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 04 • THORACIC MECHANICS
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            The Mechanism of Breathing — Driven by Boyle's Law
          </h2>
          <p style="font-size:13.5px; color:#64748B; margin:4px 0 0;">
            Do NOT say "the lungs pull air in." Lungs have zero skeletal muscle and cannot contract on their own. Instead, changes in thoracic cavity volume alter intrapulmonary pressure (P ∝ 1/V), causing ambient air to follow pressure gradients!
          </p>
        </div>

        <!-- INTERACTIVE CHEST SIMULATOR -->
        <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:14px; padding:20px; margin-bottom:18px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
            <span style="font-size:13px; font-weight:850; color:#12355B;">Ventilation Phase Controls:</span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="btn-m3-breath-phase active" data-phase="inhale" style="padding:8px 18px; border-radius:8px; border:none; background:#0F766E; color:#ffffff; font-size:13px; font-weight:800; cursor:pointer;">Inhale (Inspiration)</button>
              <button type="button" class="btn-m3-breath-phase" data-phase="exhale" style="padding:8px 18px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; color:#475569; font-size:13px; font-weight:800; cursor:pointer;">Exhale (Expiration)</button>
              <button type="button" class="btn-m3-breath-phase" data-phase="pause" style="padding:8px 18px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; color:#475569; font-size:13px; font-weight:800; cursor:pointer;">Pause / Rest</button>
            </div>
          </div>

          <div id="m3-breath-mechanics-display" style="background:#ffffff; border:1px solid #CBD5E1; border-radius:10px; padding:18px; font-size:13.5px; color:#334155; line-height:1.65;">
            <strong style="color:#0F766E; font-size:15px;">Inspiration Mechanics:</strong><br/>
            • <strong>Diaphragm:</strong> Contracts and moves downward (flattens), increasing vertical thoracic dimension.<br/>
            • <strong>External Intercostal Muscles:</strong> Contract, elevating the rib cage and sternum upwards and outwards (bucket-handle motion).<br/>
            • <strong>Thoracic Volume:</strong> Increases significantly.<br/>
            • <strong>Intrapulmonary Pressure:</strong> Drops below atmospheric pressure (757 mmHg vs 760 mmHg).<br/>
            • <strong>Airflow:</strong> Atmospheric air rushes down the pressure gradient into the expanding lungs.
          </div>
        </div>
      </div>

      <!-- 6. SECTION 5: GAS TRANSPORT (HEMOGLOBIN) -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 05 • MOLECULAR GAS CONVEYANCE
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Transport of Gases — Hemoglobin & Bicarbonate
          </h2>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:16px;">
          <div style="background:#FEF2F2; border:1.5px solid #FECACA; border-radius:14px; padding:18px;">
            <h3 style="font-size:15px; font-weight:850; color:#991B1B; margin:0 0 8px;">Oxygen Transport</h3>
            <div style="font-size:13px; color:#7F1D1D; line-height:1.6;">
              • <strong>97% as Oxyhemoglobin (HbO₈):</strong> Each hemoglobin protein possesses 4 heme subunits containing Fe²⁺ ions, reversibly binding up to 4 O₂ molecules.<br/>
              • <strong>3% Dissolved in Plasma:</strong> Oxygen has low water solubility at 37°C. Without hemoglobin, cardiac output would need to be 70 L/min just to keep you alive!
            </div>
          </div>

          <div style="background:#EFF6FF; border:1.5px solid #BFDBFE; border-radius:14px; padding:18px;">
            <h3 style="font-size:15px; font-weight:850; color:#1E40AF; margin:0 0 8px;">Carbon Dioxide Transport</h3>
            <div style="font-size:13px; color:#1E3A8A; line-height:1.6;">
              • <strong>70% as Bicarbonate Ions (HCO₃⁻):</strong> Carbonic anhydrase inside erythrocytes converts CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻.<br/>
              • <strong>20–23% as Carbaminohemoglobin:</strong> Binds amine groups of hemoglobin globin chains.<br/>
              • <strong>7% Dissolved in Plasma:</strong> CO₂ is 20–25 times more soluble in water than oxygen.
            </div>
          </div>
        </div>
      </div>

      <!-- 7. INTERACTIVE: TRACE ONE OXYGEN MOLECULE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SIGNATURE INTERACTIVE
          </span>
          <h2 style="font-size:20px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Trace One Oxygen Molecule — From Atmosphere to Mitochondria
          </h2>
          <p style="font-size:13.5px; color:#64748B; margin:4px 0 0;">
            Follow a single O₂ diatomic molecule as it navigates the airways, crosses membranes, rides hemoglobin, and drives cellular respiration.
          </p>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:8px;">
          <span style="font-size:12.5px; font-weight:800; color:#12355B;">Journey Waypoint:</span>
          <div style="display:flex; gap:6px;">
            <button type="button" class="btn-m3-trace-o2 active" data-step="1" style="padding:6px 12px; border-radius:6px; border:none; background:#0F766E; color:#ffffff; font-size:12px; font-weight:800; cursor:pointer;">1. Inhaled</button>
            <button type="button" class="btn-m3-trace-o2" data-step="2" style="padding:6px 12px; border-radius:6px; border:none; background:#E2E8F0; color:#475569; font-size:12px; font-weight:800; cursor:pointer;">2. Alveolus</button>
            <button type="button" class="btn-m3-trace-o2" data-step="3" style="padding:6px 12px; border-radius:6px; border:none; background:#E2E8F0; color:#475569; font-size:12px; font-weight:800; cursor:pointer;">3. Hemoglobin</button>
            <button type="button" class="btn-m3-trace-o2" data-step="4" style="padding:6px 12px; border-radius:6px; border:none; background:#E2E8F0; color:#475569; font-size:12px; font-weight:800; cursor:pointer;">4. Heart Pump</button>
            <button type="button" class="btn-m3-trace-o2" data-step="5" style="padding:6px 12px; border-radius:6px; border:none; background:#E2E8F0; color:#475569; font-size:12px; font-weight:800; cursor:pointer;">5. Muscle Cell</button>
          </div>
        </div>

        <div id="m3-trace-o2-card" style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:18px; font-size:13.5px; color:#334155; line-height:1.65;">
          <strong style="color:#0F766E; font-size:15px;">Step 1: Inhalation from Ambient Atmosphere</strong><br/>
          Ambient air enters nasal vestibules at 21% O₂ concentration (partial pressure ~160 mmHg). Nasal conchae warm, humidify, and filter the gas before it enters the trachea and bronchial tree.
        </div>
      </div>

      <!-- 8. LIVE EXAMPLE & THINK LIKE A BIOLOGIST -->
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:18px; margin-bottom:28px;">
        <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:22px;">
          <div style="font-size:12px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:6px;">
            Live Example: Why Do You Breathe Faster During Running?
          </div>
          <p style="font-size:13px; color:#334155; line-height:1.6; margin:0;">
            It is actually <strong>carbon dioxide and hydrogen ions</strong>, not oxygen deprivation, that serves as the primary regulator of human breathing! Carbon dioxide diffuses into the cerebrospinal fluid, creating carbonic acid (H⁺). Central chemoreceptors in the medulla oblongata fire vigorously, ordering the diaphragm to contract faster and deeper to blow off the excess CO₂.
          </p>
        </div>

        <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:22px;">
          <div style="font-size:12px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:6px;">
            Think Like a Biologist
          </div>
          <p style="font-size:13px; color:#334155; line-height:1.6; margin:0;">
            Why does holding your breath become unbearable after 60 seconds even though there is still plenty of oxygen left in your blood? Because arterial pCO₂ surges past 45 mmHg. The respiratory drive is driven by hypercapnia (high CO₂), not hypoxemia (low O₂)!
          </p>
        </div>
      </div>

      <!-- 9. KNOWLEDGE CHECKS (3 MCQs WITH PERSISTENCE) -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:32px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:20px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            KNOWLEDGE CHECK
          </span>
          <h2 style="font-size:20px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Formative Assessment — Check Your Understanding
          </h2>
        </div>

        <!-- Question 1 -->
        <div class="neet-m3-mcq-block" data-qid="m3_ch3_q1" data-correct="B" style="margin-bottom:24px; padding-bottom:20px; border-bottom:1px solid #E2E8F0;">
          <div style="font-size:14.5px; font-weight:800; color:#12355B; margin-bottom:12px;">
            1. Which of the following accurately describes the relationship between breathing and cellular respiration?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m3-opt-btn" data-opt="A" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">A) Breathing occurs inside mitochondria; cellular respiration occurs in the trachea.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="B" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">B) Breathing is physical macroscopic ventilation moving air in and out of lungs; cellular respiration is microscopic enzymatic oxidation in mitochondria yielding ATP.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="C" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">C) Breathing releases 32 ATP per breath; cellular respiration uses ATP to inflate alveoli.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="D" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">D) They are identical terms for the exact same biological process.</button>
          </div>
          <div class="neet-m3-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px;"></div>
        </div>

        <!-- Question 2 -->
        <div class="neet-m3-mcq-block" data-qid="m3_ch3_q2" data-correct="C" style="margin-bottom:24px; padding-bottom:20px; border-bottom:1px solid #E2E8F0;">
          <div style="font-size:14.5px; font-weight:800; color:#12355B; margin-bottom:12px;">
            2. According to the physical principles of Boyle's Law, what directly causes air to flow into the human lungs during inspiration?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m3-opt-btn" data-opt="A" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">A) Smooth muscle in the lung tissue contracts forcefully to pull air inward.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="B" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">B) Atmospheric pressure drops below zero mmHg while alveolar pressure increases.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="C" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">C) Diaphragm contraction increases thoracic volume, which lowers intrapulmonary pressure below atmospheric pressure, causing air to rush in.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="D" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">D) Active transport enzymes pump nitrogen gas into the pleural space.</button>
          </div>
          <div class="neet-m3-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px;"></div>
        </div>

        <!-- Question 3 -->
        <div class="neet-m3-mcq-block" data-qid="m3_ch3_q3" data-correct="B" style="margin-bottom:12px;">
          <div style="font-size:14.5px; font-weight:800; color:#12355B; margin-bottom:12px;">
            3. How does oxygen gas cross the respiratory membrane from the alveolar air space into pulmonary capillary blood?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m3-opt-btn" data-opt="A" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">A) Primary active transport using ATP-dependent oxygen translocases.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="B" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">B) Passive diffusion down its partial pressure gradient across the ultra-thin alveolar epithelium and capillary endothelium.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="C" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">C) Facilitated diffusion through gated sodium channels.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="D" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">D) Bulk fluid endocytosis by alveolar macrophage cells.</button>
          </div>
          <div class="neet-m3-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px;"></div>
        </div>
      </div>

      <!-- 10. SERVER-SIDE COMPLETION BUTTON -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px; text-align:center; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 8px;">
          Ready to Verify Chapter 3 Completion?
        </h3>
        <p style="font-size:13.5px; color:#64748B; margin:0 0 18px;">
          Confirm that you have reviewed the respiratory tract, 3D alveolus diffusion, thoracic mechanics, and completed the knowledge checks.
        </p>
        <button type="button" id="btn-complete-neet-m3-ch3" data-chid="132" data-seq="3" style="background:${isCompleted ? '#16A34A' : '#0F766E'}; color:#ffffff; border:none; border-radius:12px; padding:14px 32px; font-size:15px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
          ${isCompleted ? window.getNEETIcon("check-circle", 18, 2.5, "#ffffff") : window.getNEETIcon("check", 18, 2.5, "#ffffff")}
          <span>${isCompleted ? 'Verified & Completed ✓' : 'Complete Chapter 03'}</span>
        </button>
      </div>

    </div>
  `;
};



// =========================================================================
// NEET FOUNDATION MODULE 3 — CHAPTER 4
// BLOOD & CIRCULATION — THE BODY'S TRANSPORT NETWORK
// =========================================================================

window.renderNEETM3Chapter4 = function(state, ch, isCompleted, isUnlocked) {
  return `
    <div class="neet-chapter-content-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:20px 10px;">
      
      <!-- 1. CHAPTER HERO & TITLE -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 60%, #12355B 100%); border-radius:20px; padding:32px 36px; color:#ffffff; margin-bottom:28px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.2);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
          <span style="background:rgba(255,255,255,0.18); color:#ffffff; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            NEET FOUNDATION • MODULE 03 • CHAPTER 04
          </span>
          <span style="font-size:12.5px; opacity:0.85; font-weight:750;">
            Estimated Time: 55 mins
          </span>
        </div>

        <h1 style="font-size:28px; font-weight:900; margin:0 0 10px; line-height:1.2;">
          Blood & Circulation — The Body's Transport Network
        </h1>
        <p style="font-size:15px; line-height:1.7; color:#E8F7F3; margin:0 0 18px; max-width:880px;">
          Explore the high-pressure hydrodynamic pump that beats 100,000 times every day without stopping. Master the dual closed pulmonary and systemic circuits, heart chamber dynamics, blood components, and the electrical cardiac cycle.
        </p>

        <!-- CORE QUESTION PILL -->
        <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.25); border-radius:10px; padding:12px 18px; display:inline-flex; align-items:center; gap:10px;">
          ${window.getNEETIcon("help-circle", 18, 2, "#A7F3D0")}
          <span style="font-size:13.5px; font-weight:800; color:#A7F3D0;">
            Core Question: How does the body continuously deliver materials to 37 trillion cells?
          </span>
        </div>
      </div>

      <!-- 2. SECTION 1: WHY TRANSPORT IS NEEDED -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 01 • THE MULTICELLULAR CHALLENGE
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Why a Transport System is Essential — The Limits of Diffusion
          </h2>
        </div>

        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:18px;">
          In a unicellular Amoeba or microscopic hydra, simple diffusion across the cell membrane is sufficient because no part of the cell is more than a fraction of a millimeter away from water. In a human, however, a brain neuron or foot muscle cell is separated from the lungs and gut by over a meter of tissue. Diffusion over 1 meter would take <strong>32 years</strong>! Convective bulk transport through 100,000 km of blood vessels delivers that oxygen in under <strong>5 seconds</strong>.
        </p>
      </div>

      <!-- 3. SECTION 2 & 3D HEART LAB -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 02 • THE FOUR-CHAMBERED PUMP
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            3D Heart Anatomy & Complete Blood Flow Circuit
          </h2>
          <p style="font-size:13.5px; color:#64748B; margin:4px 0 0;">
            Inspect the right atrium, right ventricle, left atrium, left ventricle, valves, and great vessels.
          </p>
        </div>

        <!-- 3D HEART VIEWER CANVAS -->
        <div style="position:relative; width:100%; height:340px; background:#0F172A; border-radius:14px; overflow:hidden; display:flex; align-items:center; justify-content:center; margin-bottom:18px;">
          <canvas id="canvas-m3-heart-viewer" width="800" height="340" style="width:100%; height:100%; display:block;"></canvas>
          <div style="position:absolute; bottom:14px; left:16px; background:rgba(15,23,42,0.85); padding:8px 14px; border-radius:8px; border:1px solid rgba(255,255,255,0.2); color:#E2E8F0; font-size:12px;">
            <strong style="color:#38BDF8;">3D Heart Model:</strong> RA, RV (Pulmonary loop) vs LA, LV (Systemic loop with thick myocardium).
          </div>
          <div style="position:absolute; top:14px; right:14px; display:flex; gap:6px;">
            <button type="button" id="btn-m3-heart-rotate" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Rotate ⟳</button>
            <button type="button" id="btn-m3-heart-reset" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Reset</button>
          </div>
        </div>

        <!-- EXPLICIT BLOOD FLOW PATHWAY WITH COLOR CODING & LABELS -->
        <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:14px; padding:18px; margin-bottom:18px;">
          <div style="font-size:13.5px; font-weight:850; color:#12355B; margin-bottom:12px;">
            Complete Anatomical Circuit Pathway:
          </div>

          <div style="display:flex; flex-direction:column; gap:10px;">
            <div style="background:#EFF6FF; border-left:4px solid #2563EB; border-radius:8px; padding:10px 14px; font-size:13px; color:#1E3A8A;">
              <strong>1. Deoxygenated Return (Blue Circuit):</strong> Peripheral Body Tissues ➔ Superior & Inferior Venae Cavae ➔ <strong>Right Atrium</strong> ➔ (Tricuspid Valve) ➔ <strong>Right Ventricle</strong> ➔ (Pulmonary Semilunar Valve) ➔ <strong>Pulmonary Artery</strong> ➔ Lungs (Oxygenation).
            </div>
            <div style="background:#FEF2F2; border-left:4px solid #DC2626; border-radius:8px; padding:10px 14px; font-size:13px; color:#991B1B;">
              <strong>2. Oxygenated Delivery (Red Circuit):</strong> Alveolar Capillaries ➔ <strong>Pulmonary Veins</strong> ➔ <strong>Left Atrium</strong> ➔ (Bicuspid / Mitral Valve) ➔ <strong>Left Ventricle</strong> (thickest wall) ➔ (Aortic Semilunar Valve) ➔ <strong>Aorta</strong> ➔ Systemic Arteries ➔ Peripheral Body Tissues.
            </div>
          </div>
        </div>
      </div>

      <!-- 4. SECTION 3: DOUBLE CIRCULATION -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 03 • HEMODYNAMICS
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Why Humans Have Double Circulation
          </h2>
        </div>

        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:16px;">
          In a single circulation (e.g. fishes), blood flows Heart ➔ Gills ➔ Body ➔ Heart. When blood passes through the fine gill capillaries, pressure plummets, resulting in sluggish flow to the rest of the body. Humans evolved <strong>Double Circulation</strong>:
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:16px;">
          <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:16px;">
            <div style="font-size:15px; font-weight:850; color:#0F766E; margin-bottom:6px;">Pulmonary Circuit (Low Pressure)</div>
            <div style="font-size:13px; color:#475569; line-height:1.6;">
              Right ventricle pumps blood at ~25/10 mmHg through delicate lung alveolar capillaries. Low pressure prevents fluid extravasation (pulmonary edema) into airspaces.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:16px;">
            <div style="font-size:15px; font-weight:850; color:#0F766E; margin-bottom:6px;">Systemic Circuit (High Pressure)</div>
            <div style="font-size:13px; color:#475569; line-height:1.6;">
              Left ventricle receives freshly oxygenated blood and re-pressurizes it to 120/80 mmHg, rapidly driving blood across the entire head, kidneys, and extremities against gravity.
            </div>
          </div>
        </div>
      </div>

      <!-- 5. SECTION 4 & 5: BLOOD COMPONENTS & ABO BLOOD GROUPS -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 04 & 05 • CELLULAR HEMATOLOGY
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Blood Components & ABO Blood Groups
          </h2>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px; margin-bottom:20px;">
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:16px;">
            <div style="font-size:14px; font-weight:850; color:#0F766E;">Plasma (55%)</div>
            <div style="font-size:12.5px; color:#475569; line-height:1.5; margin-top:4px;">90–92% water, 6–8% plasma proteins (albumin, globulins, fibrinogen), glucose, electrolytes, and urea.</div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:16px;">
            <div style="font-size:14px; font-weight:850; color:#0F766E;">Erythrocytes (RBCs)</div>
            <div style="font-size:12.5px; color:#475569; line-height:1.5; margin-top:4px;">5–5.5 million/mm³; filled with hemoglobin; 120-day lifespan; transports O₂ and CO₂.</div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:16px;">
            <div style="font-size:14px; font-weight:850; color:#0F766E;">Leukocytes (WBCs)</div>
            <div style="font-size:12.5px; color:#475569; line-height:1.5; margin-top:4px;">6,000–8,000/mm³; nucleated immune sentinels (Neutrophils, Lymphocytes, Monocytes, Eosinophils, Basophils).</div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:16px;">
            <div style="font-size:14px; font-weight:850; color:#0F766E;">Thrombocytes (Platelets)</div>
            <div style="font-size:12.5px; color:#475569; line-height:1.5; margin-top:4px;">150,000–350,000/mm³; cell fragments derived from megakaryocytes; essential for primary hemostatic plug.</div>
          </div>
        </div>

        <!-- ABO TABLE -->
        <div style="font-size:14px; font-weight:850; color:#12355B; margin-bottom:10px;">ABO Antigens & Plasma Isoagglutinins:</div>
        <div style="overflow-x:auto;">
          <table style="width:100%; border-collapse:collapse; font-size:12.5px; text-align:left;">
            <thead>
              <tr style="background:#F1F5F9; border-bottom:2px solid #CBD5E1; color:#12355B;">
                <th style="padding:8px 12px;">Blood Group</th>
                <th style="padding:8px 12px;">Surface Antigen (RBC)</th>
                <th style="padding:8px 12px;">Antibody (Plasma)</th>
                <th style="padding:8px 12px;">Can Receive From</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom:1px solid #E2E8F0;">
                <td style="padding:8px 12px; font-weight:800; color:#0F766E;">A</td>
                <td style="padding:8px 12px;">A antigen</td>
                <td style="padding:8px 12px;">Anti-B</td>
                <td style="padding:8px 12px;">A, O</td>
              </tr>
              <tr style="border-bottom:1px solid #E2E8F0; background:#F8FAFC;">
                <td style="padding:8px 12px; font-weight:800; color:#0F766E;">B</td>
                <td style="padding:8px 12px;">B antigen</td>
                <td style="padding:8px 12px;">Anti-A</td>
                <td style="padding:8px 12px;">B, O</td>
              </tr>
              <tr style="border-bottom:1px solid #E2E8F0;">
                <td style="padding:8px 12px; font-weight:800; color:#0F766E;">AB</td>
                <td style="padding:8px 12px;">Both A and B antigens</td>
                <td style="padding:8px 12px; color:#16A34A; font-weight:800;">Neither (Universal Recipient)</td>
                <td style="padding:8px 12px;">AB, A, B, O</td>
              </tr>
              <tr style="border-bottom:1px solid #E2E8F0; background:#F8FAFC;">
                <td style="padding:8px 12px; font-weight:800; color:#0F766E;">O</td>
                <td style="padding:8px 12px; color:#16A34A; font-weight:800;">Neither (Universal Donor)</td>
                <td style="padding:8px 12px;">Both Anti-A and Anti-B</td>
                <td style="padding:8px 12px;">O only</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 6. SECTION 6: CARDIAC CYCLE & ANIMATED HEARTBEAT -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 06 • ELECTROPHYSIOLOGY & THE CARDIAC CYCLE
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            The 0.8-Second Cardiac Cycle & Conceptual ECG
          </h2>
          <p style="font-size:13.5px; color:#64748B; margin:4px 0 0;">
            Control the heartbeat simulation: Play, Pause, Slow-Motion, and Step.
          </p>
        </div>

        <!-- CARDIAC CONTROLS -->
        <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:14px; padding:18px 22px; margin-bottom:16px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:14px;">
            <div style="display:flex; gap:8px;">
              <button type="button" id="btn-cardiac-play" style="background:#0F766E; color:#ffffff; border:none; border-radius:8px; padding:8px 16px; font-size:12.5px; font-weight:800; cursor:pointer;">Play / Beat ▶</button>
              <button type="button" id="btn-cardiac-pause" style="background:#ffffff; color:#475569; border:1.5px solid #CBD5E1; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:800; cursor:pointer;">Pause ⏸</button>
              <button type="button" id="btn-cardiac-slow" style="background:#ffffff; color:#475569; border:1.5px solid #CBD5E1; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:800; cursor:pointer;">Slow (0.5x)</button>
            </div>
            <div style="font-size:12.5px; font-weight:800; color:#12355B;">
              Cycle Phase: <span id="lbl-cardiac-phase" style="color:#0F766E;">Ventricular Systole (Pumping)</span>
            </div>
          </div>

          <!-- ECG WAVEFORM CANVAS -->
          <div style="width:100%; height:120px; background:#0F172A; border-radius:10px; overflow:hidden; position:relative;">
            <canvas id="canvas-m3-ecg" width="800" height="120" style="width:100%; height:100%; display:block;"></canvas>
            <div style="position:absolute; top:8px; left:12px; font-size:11px; color:#38BDF8; font-weight:800;">
              ECG Lead II: P wave (atrial depolarize) → QRS (ventricular depolarize) → T wave (ventricular repolarize)
            </div>
          </div>
        </div>
      </div>

      <!-- 7. INTERACTIVE: DESIGN THE DELIVERY ROUTE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            INTERACTIVE CHALLENGE
          </span>
          <h2 style="font-size:20px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Design the Delivery Route — Route Blood Correctly
          </h2>
          <p style="font-size:13.5px; color:#64748B; margin:4px 0 0;">
            Select which chamber routes oxygenated blood to the body and which routes deoxygenated blood to the lungs.
          </p>
        </div>

        <div id="m3-delivery-route-card" style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:14px; padding:20px;">
          <div style="display:flex; flex-direction:column; gap:12px; margin-bottom:14px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
              <span style="font-size:13px; font-weight:800; color:#12355B;">1. Route to Lungs (Low O₂ Blood):</span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="btn-m3-route-choice" data-target="lungs" data-choice="RV" style="padding:6px 14px; border-radius:6px; border:1.5px solid #CBD5E1; background:#ffffff; font-size:12px; font-weight:800; cursor:pointer;">Right Ventricle</button>
                <button type="button" class="btn-m3-route-choice" data-target="lungs" data-choice="LV" style="padding:6px 14px; border-radius:6px; border:1.5px solid #CBD5E1; background:#ffffff; font-size:12px; font-weight:800; cursor:pointer;">Left Ventricle</button>
              </div>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
              <span style="font-size:13px; font-weight:800; color:#12355B;">2. Route to Entire Body (High O₂ Blood):</span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="btn-m3-route-choice" data-target="body" data-choice="RV" style="padding:6px 14px; border-radius:6px; border:1.5px solid #CBD5E1; background:#ffffff; font-size:12px; font-weight:800; cursor:pointer;">Right Ventricle</button>
                <button type="button" class="btn-m3-route-choice" data-target="body" data-choice="LV" style="padding:6px 14px; border-radius:6px; border:1.5px solid #CBD5E1; background:#ffffff; font-size:12px; font-weight:800; cursor:pointer;">Left Ventricle</button>
              </div>
            </div>
          </div>

          <div style="display:flex; gap:10px; align-items:center;">
            <button type="button" id="btn-validate-m3-route" style="background:#0F766E; color:#ffffff; border:none; border-radius:8px; padding:8px 18px; font-size:13px; font-weight:850; cursor:pointer;">
              Verify Routing
            </button>
            <div id="m3-route-feedback" style="font-size:13px; font-weight:800;"></div>
          </div>
        </div>
      </div>

      <!-- 8. LIVE EXAMPLE & THINK LIKE A BIOLOGIST -->
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:18px; margin-bottom:28px;">
        <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:22px;">
          <div style="font-size:12px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:6px;">
            Live Example: Why Does a Cut Finger Stop Bleeding?
          </div>
          <p style="font-size:13px; color:#334155; line-height:1.6; margin:0;">
            When vascular endothelium is damaged, subendothelial collagen is exposed. Platelets immediately adhere, activate, and aggregate to form a mechanical plug. Concurrently, the coagulation cascade converts soluble prothrombin into thrombin, which cleaves soluble fibrinogen into a tight mesh of insoluble <strong>fibrin threads</strong> that entraps red blood cells, sealing the breach.
          </p>
        </div>

        <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:22px;">
          <div style="font-size:12px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:6px;">
            Think Like a Biologist
          </div>
          <p style="font-size:13px; color:#334155; line-height:1.6; margin:0;">
            Why is the left ventricular muscular wall 3 times thicker than the right ventricular wall? Because the right ventricle only has to push blood a few centimeters into the low-resistance lungs (25 mmHg), whereas the left ventricle must pump blood throughout the entire body against systemic peripheral vascular resistance (120 mmHg)!
          </p>
        </div>
      </div>

      <!-- 9. KNOWLEDGE CHECKS (3 MCQs WITH PERSISTENCE) -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:32px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:20px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            KNOWLEDGE CHECK
          </span>
          <h2 style="font-size:20px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Formative Assessment — Check Your Understanding
          </h2>
        </div>

        <!-- Question 1 -->
        <div class="neet-m3-mcq-block" data-qid="m3_ch4_q1" data-correct="C" style="margin-bottom:24px; padding-bottom:20px; border-bottom:1px solid #E2E8F0;">
          <div style="font-size:14.5px; font-weight:800; color:#12355B; margin-bottom:12px;">
            1. What is the key hemodynamic advantage of having a complete double circulation in humans?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m3-opt-btn" data-opt="A" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">A) Blood flows directly from veins into arteries without entering the heart.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="B" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">B) It mixes oxygenated and deoxygenated blood together in one chamber to reduce viscosity.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="C" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">C) It completely separates oxygenated and deoxygenated blood and allows high systemic arterial pressure without rupturing delicate pulmonary capillaries.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="D" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">D) It eliminates the need for red blood cells in systemic organs.</button>
          </div>
          <div class="neet-m3-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px;"></div>
        </div>

        <!-- Question 2 -->
        <div class="neet-m3-mcq-block" data-qid="m3_ch4_q2" data-correct="B" style="margin-bottom:24px; padding-bottom:20px; border-bottom:1px solid #E2E8F0;">
          <div style="font-size:14.5px; font-weight:800; color:#12355B; margin-bottom:12px;">
            2. The first classical heart sound ('lub') heard through a clinical stethoscope is caused by which event?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m3-opt-btn" data-opt="A" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">A) Closure of aortic and pulmonary semilunar valves at the end of ventricular systole.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="B" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">B) Closure of atrioventricular (tricuspid and bicuspid/mitral) valves at the onset of ventricular systole.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="C" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">C) Electrical depolarization of the sinoatrial (SA) node.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="D" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">D) Passive filling of blood into the superior vena cava.</button>
          </div>
          <div class="neet-m3-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px;"></div>
        </div>

        <!-- Question 3 -->
        <div class="neet-m3-mcq-block" data-qid="m3_ch4_q3" data-correct="B" style="margin-bottom:12px;">
          <div style="font-size:14.5px; font-weight:800; color:#12355B; margin-bottom:12px;">
            3. Why is an individual with blood type O considered a universal red blood cell donor in foundation emergency medicine?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m3-opt-btn" data-opt="A" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">A) Their red blood cells express both A and B surface glycoprotein antigens.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="B" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">B) Their erythrocytes lack both A and B surface agglutinogens, so recipient plasma antibodies will not agglutinate the transfused donor cells.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="C" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">C) Their blood contains zero hemoglobin molecules.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="D" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">D) Their plasma carries no antibodies of any kind.</button>
          </div>
          <div class="neet-m3-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px;"></div>
        </div>
      </div>

      <!-- 10. SERVER-SIDE COMPLETION BUTTON -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px; text-align:center; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 8px;">
          Ready to Verify Chapter 4 Completion?
        </h3>
        <p style="font-size:13.5px; color:#64748B; margin:0 0 18px;">
          Confirm that you have reviewed 3D heart anatomy, double circulation, cardiac electrophysiology, and completed the knowledge checks.
        </p>
        <button type="button" id="btn-complete-neet-m3-ch4" data-chid="133" data-seq="4" style="background:${isCompleted ? '#16A34A' : '#0F766E'}; color:#ffffff; border:none; border-radius:12px; padding:14px 32px; font-size:15px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
          ${isCompleted ? window.getNEETIcon("check-circle", 18, 2.5, "#ffffff") : window.getNEETIcon("check", 18, 2.5, "#ffffff")}
          <span>${isCompleted ? 'Verified & Completed ✓' : 'Complete Chapter 04'}</span>
        </button>
      </div>

    </div>
  `;
};



// =========================================================================
// NEET FOUNDATION MODULE 3 — CHAPTER 5
// EXCRETION & HOMEOSTASIS — HOW THE BODY MAINTAINS BALANCE
// =========================================================================

window.renderNEETM3Chapter5 = function(state, ch, isCompleted, isUnlocked) {
  return `
    <div class="neet-chapter-content-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:20px 10px;">
      
      <!-- 1. CHAPTER HERO & TITLE -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 60%, #12355B 100%); border-radius:20px; padding:32px 36px; color:#ffffff; margin-bottom:28px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.2);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
          <span style="background:rgba(255,255,255,0.18); color:#ffffff; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            NEET FOUNDATION • MODULE 03 • CHAPTER 05
          </span>
          <span style="font-size:12.5px; opacity:0.85; font-weight:750;">
            Estimated Time: 50 mins
          </span>
        </div>

        <h1 style="font-size:28px; font-weight:900; margin:0 0 10px; line-height:1.2;">
          Excretion & Homeostasis — How the Body Maintains Balance
        </h1>
        <p style="font-size:15px; line-height:1.7; color:#E8F7F3; margin:0 0 18px; max-width:880px;">
          Explore the magnificent biological micro-filtration plants of the human body. Discover how 2 million nephrons filter 180 liters of fluid every single day, selectively reclaiming water, glucose, and essential electrolytes while expelling toxic nitrogenous wastes.
        </p>

        <!-- CORE QUESTION PILL -->
        <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.25); border-radius:10px; padding:12px 18px; display:inline-flex; align-items:center; gap:10px;">
          ${window.getNEETIcon("help-circle", 18, 2, "#A7F3D0")}
          <span style="font-size:13.5px; font-weight:800; color:#A7F3D0;">
            Core Question: How does the body remove wastes while keeping useful substances?
          </span>
        </div>
      </div>

      <!-- 2. SECTION 1: WHAT IS EXCRETION? (VS EGESTION) -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 01 • ESSENTIAL TERMINOLOGY
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            What is Excretion? — Very Clearly Distinct from Egestion
          </h2>
        </div>

        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:18px;">
          Students frequently confuse excretion with defecation. They are biologically fundamentally distinct:
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:16px; margin-bottom:18px;">
          <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:14px; padding:20px;">
            <div style="font-size:16px; font-weight:850; color:#475569; margin-bottom:8px;">
              Egestion (Defecation)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              • <strong>Source:</strong> Undigested, unabsorbed food residue (cellulose fiber, sloughed enterocytes, gut flora).<br/>
              • <strong>Biological Nature:</strong> Material that passed through the alimentary tube <em>without ever entering</em> the internal fluid environment of the body.<br/>
              • <strong>Organ:</strong> Large intestine, rectum, and anus.
            </div>
          </div>

          <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:14px; padding:20px;">
            <div style="font-size:16px; font-weight:850; color:#0F766E; margin-bottom:8px;">
              Excretion (True Metabolic Clearance)
            </div>
            <div style="font-size:13px; color:#134E4A; line-height:1.6;">
              • <strong>Source:</strong> Chemical metabolic wastes generated <em>inside somatic cells</em> during biochemistry (urea from amino acid deamination, uric acid, creatinine).<br/>
              • <strong>Biological Nature:</strong> Circulates inside blood and interstitial fluid; toxic if allowed to accumulate.<br/>
              • <strong>Primary Organ:</strong> Kidneys (urinary system), assisted by lungs and skin.
            </div>
          </div>
        </div>
      </div>

      <!-- 3. SECTION 2: 3D HUMAN EXCRETORY SYSTEM -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 02 • GROSS ANATOMICAL ARCHITECTURE
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            The Human Urinary System — Macroscopic Anatomy
          </h2>
          <p style="font-size:13.5px; color:#64748B; margin:4px 0 0;">
            Inspect the paired retroperitoneal kidneys, ureters, expandable muscular urinary bladder, and urethra.
          </p>
        </div>

        <!-- 3D EXCRETORY VIEWER CANVAS -->
        <div style="position:relative; width:100%; height:320px; background:#0F172A; border-radius:14px; overflow:hidden; display:flex; align-items:center; justify-content:center; margin-bottom:16px;">
          <canvas id="canvas-m3-excretory-viewer" width="800" height="320" style="width:100%; height:100%; display:block;"></canvas>
          <div style="position:absolute; bottom:14px; left:16px; background:rgba(15,23,42,0.85); padding:8px 14px; border-radius:8px; border:1px solid rgba(255,255,255,0.2); color:#E2E8F0; font-size:12px;">
            <strong style="color:#38BDF8;">3D Urinary Tract:</strong> Renal arteries/veins, cortex, medulla, ureters, and bladder.
          </div>
          <div style="position:absolute; top:14px; right:14px; display:flex; gap:6px;">
            <button type="button" id="btn-m3-exc-rotate" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Rotate ⟳</button>
            <button type="button" id="btn-m3-exc-reset" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Reset</button>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px;">
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:12px;">
            <strong style="color:#0F766E;">Kidneys (Paired):</strong> Bean-shaped; receive 20–25% of total resting cardiac output (~1.2 L blood/min) via renal arteries.
          </div>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:12px;">
            <strong style="color:#0F766E;">Ureters (25–30 cm):</strong> Muscular tubes that convey urine by rhythmic peristaltic waves from renal pelvis to bladder.
          </div>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:12px;">
            <strong style="color:#0F766E;">Urinary Bladder:</strong> Expandable reservoir lined with transitional epithelium; stores up to 500–800 mL of urine.
          </div>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:12px;">
            <strong style="color:#0F766E;">Urethra:</strong> Terminal duct guarded by involuntary internal and voluntary external sphincters.
          </div>
        </div>
      </div>

      <!-- 4. SECTION 3: 3D NEPHRON ARCHITECTURE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 03 • THE FUNCTIONAL UNIT OF THE KIDNEY
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            The Nephron — Filtration, Reabsorption & Secretion
          </h2>
        </div>

        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:18px;">
          Each human kidney houses roughly 1 million microscopic nephrons. Urine formation proceeds through three sequential physiological steps:
        </p>

        <!-- 3 STEPS CARDS -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:16px; margin-bottom:20px;">
          <div style="background:#EFF6FF; border:1.5px solid #BFDBFE; border-radius:12px; padding:18px;">
            <div style="font-size:15px; font-weight:850; color:#1E40AF; margin-bottom:6px;">1. Glomerular Filtration</div>
            <div style="font-size:13px; color:#1E3A8A; line-height:1.6;">
              High hydrostatic blood pressure in the glomerular capillaries (~55 mmHg) forces 125 mL/min (180 L/day) of plasma water, glucose, ions, and urea across the slit membrane into Bowman's capsule. Cells and large proteins (albumin) are retained.
            </div>
          </div>

          <div style="background:#F0FDF4; border:1.5px solid #BBF7D0; border-radius:12px; padding:18px;">
            <div style="font-size:15px; font-weight:850; color:#166534; margin-bottom:6px;">2. Selective Reabsorption</div>
            <div style="font-size:13px; color:#14532D; line-height:1.6;">
              In the Proximal Convoluted Tubule (PCT), 100% of glucose and amino acids, and 70–80% of water and electrolytes, are actively pumped back into the peritubular capillary blood. Over 99% of total filtrate is reclaimed!
            </div>
          </div>

          <div style="background:#FAF5FF; border:1.5px solid #E9D5FF; border-radius:12px; padding:18px;">
            <div style="font-size:15px; font-weight:850; color:#6B21A8; margin-bottom:6px;">3. Tubular Secretion</div>
            <div style="font-size:13px; color:#581C87; line-height:1.6;">
              In the Distal Convoluted Tubule (DCT) and Collecting Duct, surplus H⁺, K⁺, and drug metabolites are actively transported from blood into the tubular fluid, maintaining physiological acid-base (pH ~7.4) and potassium balance.
            </div>
          </div>
        </div>

        <!-- 3D NEPHRON VIEWER CANVAS -->
        <div style="position:relative; width:100%; height:340px; background:#0F172A; border-radius:14px; overflow:hidden; display:flex; align-items:center; justify-content:center; margin-bottom:14px;">
          <canvas id="canvas-m3-nephron-viewer" width="800" height="340" style="width:100%; height:100%; display:block;"></canvas>
          <div style="position:absolute; bottom:14px; left:16px; background:rgba(15,23,42,0.85); padding:8px 14px; border-radius:8px; border:1px solid rgba(255,255,255,0.2); color:#E2E8F0; font-size:12px;">
            <strong style="color:#38BDF8;">3D Nephron Architecture:</strong> Glomerulus (red), PCT, Loop of Henle hairpin, DCT, and Collecting duct (yellow).
          </div>
          <div style="position:absolute; top:14px; right:14px; display:flex; gap:6px;">
            <button type="button" id="btn-m3-neph-rotate" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Rotate ⟳</button>
            <button type="button" id="btn-m3-neph-reset" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Reset</button>
          </div>
        </div>
      </div>

      <!-- 5. INTERACTIVE: WHAT SHOULD STAY? -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            INTERACTIVE MOLECULAR TRIAGE
          </span>
          <h2 style="font-size:20px; font-weight:850; color:#12355B; margin:4px 0 0;">
            What Should Stay? — Nephron Selective Processing
          </h2>
          <p style="font-size:13.5px; color:#64748B; margin:4px 0 0;">
            A nephron must make critical biochemical decisions. Decide whether each substance filtered into Bowman's capsule should remain in tubular fluid for excretion or be reabsorbed back into the blood.
          </p>
        </div>

        <div id="m3-substance-triage-card" style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:14px; padding:20px;">
          <div style="display:flex; flex-direction:column; gap:12px; margin-bottom:16px;">
            
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
              <span style="font-size:13px; font-weight:850; color:#12355B;">1. Glucose (Essential Cellular Fuel):</span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="btn-m3-triage-choice" data-substance="glucose" data-choice="excrete" style="padding:6px 14px; border-radius:6px; border:1.5px solid #CBD5E1; background:#ffffff; font-size:12px; font-weight:800; cursor:pointer;">Excrete in Urine</button>
                <button type="button" class="btn-m3-triage-choice" data-substance="glucose" data-choice="reabsorb" style="padding:6px 14px; border-radius:6px; border:1.5px solid #CBD5E1; background:#ffffff; font-size:12px; font-weight:800; cursor:pointer;">Reabsorb into Blood</button>
              </div>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
              <span style="font-size:13px; font-weight:850; color:#12355B;">2. Urea (Toxic Nitrogenous Metabolic Waste):</span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="btn-m3-triage-choice" data-substance="urea" data-choice="excrete" style="padding:6px 14px; border-radius:6px; border:1.5px solid #CBD5E1; background:#ffffff; font-size:12px; font-weight:800; cursor:pointer;">Excrete in Urine</button>
                <button type="button" class="btn-m3-triage-choice" data-substance="urea" data-choice="reabsorb" style="padding:6px 14px; border-radius:6px; border:1.5px solid #CBD5E1; background:#ffffff; font-size:12px; font-weight:800; cursor:pointer;">Reabsorb into Blood</button>
              </div>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
              <span style="font-size:13px; font-weight:850; color:#12355B;">3. Serum Albumin (Large Plasma Protein):</span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="btn-m3-triage-choice" data-substance="albumin" data-choice="retained" style="padding:6px 14px; border-radius:6px; border:1.5px solid #CBD5E1; background:#ffffff; font-size:12px; font-weight:800; cursor:pointer;">Retained in Blood (Never Filtered)</button>
                <button type="button" class="btn-m3-triage-choice" data-substance="albumin" data-choice="excrete" style="padding:6px 14px; border-radius:6px; border:1.5px solid #CBD5E1; background:#ffffff; font-size:12px; font-weight:800; cursor:pointer;">Filtered into Urine</button>
              </div>
            </div>

          </div>

          <div style="display:flex; gap:10px; align-items:center;">
            <button type="button" id="btn-validate-m3-triage" style="background:#0F766E; color:#ffffff; border:none; border-radius:8px; padding:8px 18px; font-size:13px; font-weight:850; cursor:pointer;">
              Verify Triage Decisions
            </button>
            <div id="m3-triage-feedback" style="font-size:13px; font-weight:800;"></div>
          </div>
        </div>
      </div>

      <!-- 6. SECTION 4 & 5: OSMOREGULATION & ACCESSORY EXCRETORY ORGANS -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 04 & 05 • REGULATION & OTHER EXCRETORY ORGANS
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Osmoregulation & Accessory Excretory Organs
          </h2>
        </div>

        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:18px;">
          <strong>Osmoregulation</strong> is the physiological regulation of water and solute concentrations to prevent cellular lysis or dehydration. In Module 2, you learned that water moves toward higher solute concentrations via osmosis. If extracellular fluid becomes hypertonic, brain neurons shrink; if hypotonic, they swell dangerously. The kidneys maintain osmolarity through <strong>Antidiuretic Hormone (ADH)</strong>:
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:14px; margin-bottom:18px;">
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:14px;">
            <strong style="color:#0F766E;">Lungs as Excretory Organs:</strong> Remove ~200 mL/minute of CO₂ gas (volatile metabolic waste of cellular respiration) and ~400 mL/day of water vapor.
          </div>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:14px;">
            <strong style="color:#0F766E;">Skin (Sweat & Sebaceous Glands):</strong> Excretes water, NaCl, traces of urea, and lactic acid. Primarily thermoregulatory, but assists waste clearance.
          </div>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:14px;">
            <strong style="color:#0F766E;">Liver (Urea & Bile Pigments):</strong> Converts highly toxic ammonia (NH₃) from amino acid breakdown into safer urea via the ornithine cycle; excretes bilirubin from degraded hemoglobin into bile.
          </div>
        </div>
      </div>

      <!-- 7. LIVE EXAMPLE & THINK LIKE A BIOLOGIST -->
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:18px; margin-bottom:28px;">
        <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:22px;">
          <div style="font-size:12px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:6px;">
            Live Example: Why is urine NOT simply filtered blood?
          </div>
          <p style="font-size:13px; color:#334155; line-height:1.6; margin:0;">
            If urine were merely filtered blood, you would excrete 180 liters of water, 160 grams of glucose, and essential electrolytes every single day—causing fatal collapse within 2 hours! In reality, selective reabsorption salvages 99.2% of water and 100% of glucose, yielding just 1.5 liters of concentrated liquid containing concentrated urea and excess salts.
          </p>
        </div>

        <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:22px;">
          <div style="font-size:12px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:6px;">
            Think Like a Biologist
          </div>
          <p style="font-size:13px; color:#334155; line-height:1.6; margin:0;">
            Why does drinking seawater cause severe cellular dehydration rather than quenching thirst? Because seawater (~1000 mOsm/L) is much saltier than human blood (~300 mOsm/L). To excrete the excess salt, your kidneys must pull even more water out of body tissues, accelerating lethal dehydration!
          </p>
        </div>
      </div>

      <!-- 8. KNOWLEDGE CHECKS (3 MCQs WITH PERSISTENCE) -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:32px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:20px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            KNOWLEDGE CHECK
          </span>
          <h2 style="font-size:20px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Formative Assessment — Check Your Understanding
          </h2>
        </div>

        <!-- Question 1 -->
        <div class="neet-m3-mcq-block" data-qid="m3_ch5_q1" data-correct="B" style="margin-bottom:24px; padding-bottom:20px; border-bottom:1px solid #E2E8F0;">
          <div style="font-size:14.5px; font-weight:800; color:#12355B; margin-bottom:12px;">
            1. What is the fundamental biological distinction between excretion and egestion?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m3-opt-btn" data-opt="A" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">A) Excretion removes undigested fiber; egestion removes urea from blood.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="B" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">B) Excretion eliminates cellular metabolic nitrogenous wastes from internal body fluids; egestion expels unabsorbed, undigested fecal residue through the alimentary tract.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="C" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">C) Excretion is carried out exclusively by salivary glands; egestion by kidneys.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="D" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">D) They are synonymous terms with identical physiological mechanisms.</button>
          </div>
          <div class="neet-m3-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px;"></div>
        </div>

        <!-- Question 2 -->
        <div class="neet-m3-mcq-block" data-qid="m3_ch5_q2" data-correct="C" style="margin-bottom:24px; padding-bottom:20px; border-bottom:1px solid #E2E8F0;">
          <div style="font-size:14.5px; font-weight:800; color:#12355B; margin-bottom:12px;">
            2. In a healthy human nephron, why are red blood cells and large plasma proteins (such as albumin) absent from the glomerular filtrate?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m3-opt-btn" data-opt="A" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">A) They are actively digested by proteases in the renal artery lumen.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="B" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">B) They bypass the renal cortex and travel exclusively through the renal pelvis.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="C" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">C) The glomerular filtration barrier acts as a size- and negative-charge-selective molecular sieve that retains cellular elements and large proteins in capillary blood.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="D" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">D) They are converted into glucose in the loop of Henle.</button>
          </div>
          <div class="neet-m3-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px;"></div>
        </div>

        <!-- Question 3 -->
        <div class="neet-m3-mcq-block" data-qid="m3_ch5_q3" data-correct="C" style="margin-bottom:12px;">
          <div style="font-size:14.5px; font-weight:800; color:#12355B; margin-bottom:12px;">
            3. How does Antidiuretic Hormone (ADH / Vasopressin) assist in maintaining body water balance during water deprivation?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m3-opt-btn" data-opt="A" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">A) It halts all glomerular filtration in Bowman's capsule completely.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="B" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">B) It stimulates the bladder to pump urine backwards into the ureters.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="C" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">C) It increases the water permeability of the collecting ducts by triggering insertion of aquaporin water channels, producing concentrated urine and conserving body water.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="D" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">D) It blocks sweat glands from cooling the body.</button>
          </div>
          <div class="neet-m3-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px;"></div>
        </div>
      </div>

      <!-- 9. SERVER-SIDE COMPLETION BUTTON -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px; text-align:center; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 8px;">
          Ready to Verify Chapter 5 Completion?
        </h3>
        <p style="font-size:13.5px; color:#64748B; margin:0 0 18px;">
          Confirm that you have reviewed 3D urinary tract anatomy, nephron filtration/reabsorption, and completed the knowledge checks.
        </p>
        <button type="button" id="btn-complete-neet-m3-ch5" data-chid="134" data-seq="5" style="background:${isCompleted ? '#16A34A' : '#0F766E'}; color:#ffffff; border:none; border-radius:12px; padding:14px 32px; font-size:15px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
          ${isCompleted ? window.getNEETIcon("check-circle", 18, 2.5, "#ffffff") : window.getNEETIcon("check", 18, 2.5, "#ffffff")}
          <span>${isCompleted ? 'Verified & Completed ✓' : 'Complete Chapter 05'}</span>
        </button>
      </div>

    </div>
  `;
};



// =========================================================================
// NEET FOUNDATION MODULE 3 — CHAPTER 6
// MOVEMENT & THE MUSCULOSKELETAL SYSTEM — HOW THE BODY MOVES
// =========================================================================

window.renderNEETM3Chapter6 = function(state, ch, isCompleted, isUnlocked) {
  return `
    <div class="neet-chapter-content-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:20px 10px;">
      
      <!-- 1. CHAPTER HERO & TITLE -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 60%, #12355B 100%); border-radius:20px; padding:32px 36px; color:#ffffff; margin-bottom:28px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.2);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
          <span style="background:rgba(255,255,255,0.18); color:#ffffff; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            NEET FOUNDATION • MODULE 03 • CHAPTER 06
          </span>
          <span style="font-size:12.5px; opacity:0.85; font-weight:750;">
            Estimated Time: 50 mins
          </span>
        </div>

        <h1 style="font-size:28px; font-weight:900; margin:0 0 10px; line-height:1.2;">
          Movement & the Musculoskeletal System — How the Body Moves
        </h1>
        <p style="font-size:15px; line-height:1.7; color:#E8F7F3; margin:0 0 18px; max-width:880px;">
          From the nanoscale sliding of actin and myosin filaments to the structural engineering of 206 articulated bones, discover how the human body converts biochemical ATP energy into high-precision mechanical motion, stability, and protective shielding.
        </p>

        <!-- CORE QUESTION PILL -->
        <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.25); border-radius:10px; padding:12px 18px; display:inline-flex; align-items:center; gap:10px;">
          ${window.getNEETIcon("help-circle", 18, 2, "#A7F3D0")}
          <span style="font-size:13.5px; font-weight:800; color:#A7F3D0;">
            Core Question: How do microscopic protein filaments generate macroscopic movement and maintain posture?
          </span>
        </div>
      </div>

      <!-- 2. SECTION 1: TYPES OF MOVEMENT IN HUMANS -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 01 • CELLULAR TO ORGAN LEVEL MOTION
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Three Fundamental Types of Movement in Humans
          </h2>
        </div>

        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:18px;">
          Movement is not restricted to running and lifting weights. Cells and tissues exhibit three distinct physical modalities:
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:16px;">
          <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:14px; padding:20px;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:10px;">
              <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 8px; border-radius:6px;">TYPE 1</span>
              <strong style="color:#12355B; font-size:16px;">Amoeboid Movement</strong>
            </div>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:0 0 10px;">
              Carried out by specialized cells such as <strong>macrophages and neutrophils</strong> (leukocytes).
            </p>
            <div style="font-size:12.5px; color:#475569; background:#ffffff; border:1px solid #E2E8F0; border-radius:8px; padding:10px;">
              <strong>Mechanism:</strong> Cytoskeletal microfilaments (actin streaming) form temporary cellular extensions called <em>pseudopodia</em>, allowing white blood cells to crawl through capillary endothelia into inflamed tissue (diapedesis).
            </div>
          </div>

          <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:14px; padding:20px;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:10px;">
              <span style="background:#F3E8FF; color:#7E22CE; font-size:11px; font-weight:850; padding:3px 8px; border-radius:6px;">TYPE 2</span>
              <strong style="color:#12355B; font-size:16px;">Ciliary Movement</strong>
            </div>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:0 0 10px;">
              Occurs in internal tubular organs lined with <strong>ciliated columnar epithelium</strong>.
            </p>
            <div style="font-size:12.5px; color:#475569; background:#ffffff; border:1px solid #E2E8F0; border-radius:8px; padding:10px;">
              <strong>Examples:</strong> Synchronized, rhythmic wave-like ciliary beat in the respiratory tract propels inhaled debris trapped in mucus toward the pharynx; in female fallopian tubes, cilia facilitate ovum propulsion toward the uterus.
            </div>
          </div>

          <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:14px; padding:20px;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:10px;">
              <span style="background:#CCFBF1; color:#0F766E; font-size:11px; font-weight:850; padding:3px 8px; border-radius:6px;">TYPE 3</span>
              <strong style="color:#0F766E; font-size:16px;">Muscular Movement</strong>
            </div>
            <p style="font-size:13px; color:#134E4A; line-height:1.6; margin:0 0 10px;">
              The dominant mechanical system requiring specialized contractile muscle tissue attached to bones or organ walls.
            </p>
            <div style="font-size:12.5px; color:#134E4A; background:#ffffff; border:1px solid #99F6E4; border-radius:8px; padding:10px;">
              <strong>Function:</strong> Powers locomotion (walking, running), speech, mastication, breathing, cardiac pumping, and gastrointestinal peristalsis through ATP-dependent sarcomere shortening.
            </div>
          </div>
        </div>
      </div>

      <!-- 3. SECTION 2 & VISUAL 11: 3D SKELETAL SYSTEM -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 02 • STRUCTURAL SCAFFOLDING
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            The Skeletal System — 206 Bones Engineered for Strength and Articulation
          </h2>
          <p style="font-size:13.5px; color:#64748B; margin:4px 0 0;">
            The human skeleton is divided into the central <strong>Axial Skeleton (80 bones)</strong> and the mobile <strong>Appendicular Skeleton (126 bones)</strong>.
          </p>
        </div>

        <!-- 3D SKELETAL CANVAS -->
        <div style="position:relative; width:100%; height:340px; background:#0F172A; border-radius:14px; overflow:hidden; display:flex; align-items:center; justify-content:center; margin-bottom:16px;">
          <canvas id="canvas-m3-skeleton-viewer" width="800" height="340" style="width:100%; height:100%; display:block;"></canvas>
          <div style="position:absolute; bottom:14px; left:16px; background:rgba(15,23,42,0.85); padding:8px 14px; border-radius:8px; border:1px solid rgba(255,255,255,0.2); color:#E2E8F0; font-size:12px;">
            <strong style="color:#38BDF8;">3D Skeletal Framework:</strong> Cranium, vertebral column, ribcage, pectoral girdle, pelvis, and limbs.
          </div>
          <div style="position:absolute; top:14px; right:14px; display:flex; gap:6px;">
            <button type="button" id="btn-m3-skel-axial" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Axial (80)</button>
            <button type="button" id="btn-m3-skel-append" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Appendicular (126)</button>
            <button type="button" id="btn-m3-skel-rotate" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Rotate ⟳</button>
            <button type="button" id="btn-m3-skel-reset" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Reset</button>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:16px;">
          <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:18px;">
            <div style="font-size:15.5px; font-weight:850; color:#0F766E; margin-bottom:8px;">
              Axial Skeleton (80 Bones) — Central Axis
            </div>
            <ul style="font-size:13px; color:#334155; line-height:1.7; margin:0; padding-left:18px;">
              <li><strong>Skull (22 bones):</strong> 8 cranial bones (enclose and shield brain) + 14 facial bones.</li>
              <li><strong>Hyoid Bone (1 bone):</strong> U-shaped bone in anterior neck supporting tongue; doesn't articulate with any other bone!</li>
              <li><strong>Auditory Ossicles (6 bones):</strong> Malleus, incus, and stapes (paired, in middle ear cavity).</li>
              <li><strong>Vertebral Column (26 bones):</strong> 7 Cervical (C1 atlas, C2 axis), 12 Thoracic, 5 Lumbar, 1 Sacrum (5 fused), 1 Coccyx (4 fused).</li>
              <li><strong>Thoracic Cage (25 bones):</strong> Sternum (breastbone, 1) + 12 pairs of ribs (24 total: 7 true pairs 1–7, 3 false pairs 8–10, 2 floating pairs 11–12).</li>
            </ul>
          </div>

          <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:18px;">
            <div style="font-size:15.5px; font-weight:850; color:#12355B; margin-bottom:8px;">
              Appendicular Skeleton (126 Bones) — Limbs & Girdles
            </div>
            <ul style="font-size:13px; color:#334155; line-height:1.7; margin:0; padding-left:18px;">
              <li><strong>Pectoral Girdle (4 bones):</strong> 2 Clavicles (collarbones) + 2 Scapulae (shoulder blades). Connects upper limbs to axial skeleton.</li>
              <li><strong>Upper Limbs (60 bones = 30 x 2):</strong> Humerus (arm), Radius & Ulna (forearm), 8 Carpals (wrist), 5 Metacarpals (palm), 14 Phalanges (digits).</li>
              <li><strong>Pelvic Girdle (2 bones):</strong> 2 Coxal (hip) bones formed by fusion of Ilium, Ischium, and Pubis; articulates at acetabulum with femur.</li>
              <li><strong>Lower Limbs (60 bones = 30 x 2):</strong> Femur (strongest & longest bone), Patella (kneecap), Tibia (shinbone) & Fibula, 7 Tarsals (ankle), 5 Metatarsals (sole), 14 Phalanges (toes).</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- 4. SECTION 3 & VISUAL 12: JOINTS & 3D SYNOVIAL JOINT -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 03 • ARTICULATIONS
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Joints — Where Bones Meet: Fibrous, Cartilaginous & Synovial
          </h2>
        </div>

        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:18px;">
          Joints (articulations) are points of contact between bones or between bone and cartilage. They act as fulcrums for mechanical levers operated by muscles:
        </p>

        <!-- 3D SYNOVIAL JOINT CANVAS -->
        <div style="position:relative; width:100%; height:320px; background:#0F172A; border-radius:14px; overflow:hidden; display:flex; align-items:center; justify-content:center; margin-bottom:18px;">
          <canvas id="canvas-m3-synovial-viewer" width="800" height="320" style="width:100%; height:100%; display:block;"></canvas>
          <div style="position:absolute; bottom:14px; left:16px; background:rgba(15,23,42,0.85); padding:8px 14px; border-radius:8px; border:1px solid rgba(255,255,255,0.2); color:#E2E8F0; font-size:12px;">
            <strong style="color:#38BDF8;">3D Synovial Joint:</strong> Articular cartilage (hyaline), synovial capsule, synovial fluid cavity, and ligaments.
          </div>
          <div style="position:absolute; top:14px; right:14px; display:flex; gap:6px;">
            <button type="button" id="btn-m3-syn-rotate" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Rotate ⟳</button>
            <button type="button" id="btn-m3-syn-reset" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Reset</button>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:14px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:16px;">
            <strong style="color:#0F766E; font-size:14px;">1. Fibrous (Immovable / Synarthroses):</strong>
            <p style="font-size:12.5px; color:#334155; line-height:1.6; margin:6px 0 0;">
              Dense fibrous connective tissue directly binds bone edges. No joint cavity. Sutures of the cranium lock skull plates together to protect brain.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:16px;">
            <strong style="color:#0F766E; font-size:14px;">2. Cartilaginous (Slightly Movable / Amphiarthroses):</strong>
            <p style="font-size:12.5px; color:#334155; line-height:1.6; margin:6px 0 0;">
              Bones joined by resilient fibrocartilage pads without a cavity. Examples: Intervertebral discs (absorb shock) and the pubic symphysis.
            </p>
          </div>

          <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:12px; padding:16px;">
            <strong style="color:#0F766E; font-size:14px;">3. Synovial (Freely Movable / Diarthroses):</strong>
            <p style="font-size:12.5px; color:#134E4A; line-height:1.6; margin:6px 0 0;">
              Features a fluid-filled synovial cavity surrounded by a fibrous capsule. <strong>Synovial fluid</strong> (lubricin + hyaluronic acid) reduces friction to near zero (~0.001) and feeds avascular cartilage.
            </p>
          </div>
        </div>

        <div style="background:#F1F5F9; border-radius:10px; padding:14px; font-size:12.5px; color:#475569; line-height:1.6;">
          <strong>Five Key Synovial Joint Types for NEET:</strong><br/>
          • <em>Ball and Socket:</em> Shoulder (glenohumeral) & Hip (acetabulofemoral) — greatest multi-axial range of motion.<br/>
          • <em>Hinge Joint:</em> Knee and Elbow — uni-axial movement in a single sagittal plane.<br/>
          • <em>Pivot Joint:</em> Between Atlas (C1) and Axis (C2) vertebrae — rotational movement ("no" shaking).<br/>
          • <em>Gliding Joint:</em> Between carpal bones in the wrist — flat bones slide past each other.<br/>
          • <em>Saddle Joint:</em> Between carpal and metacarpal of the human thumb — gives opposable thumb dexterity!
        </div>
      </div>

      <!-- 5. SECTION 4 & 5: SLIDING FILAMENT THEORY & 3D SARCOMERE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 04 & 05 • MOLECULAR BIOPHYSICS
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            The Sliding Filament Model of Muscle Contraction
          </h2>
          <p style="font-size:13.5px; color:#64748B; margin:4px 0 0;">
            A muscle does not contract by its protein filaments shrinking; rather, <strong>thin actin filaments slide past thick myosin filaments</strong> toward the sarcomere center.
          </p>
        </div>

        <!-- 3D SARCOMERE CANVAS -->
        <div style="position:relative; width:100%; height:320px; background:#0F172A; border-radius:14px; overflow:hidden; display:flex; align-items:center; justify-content:center; margin-bottom:16px;">
          <canvas id="canvas-m3-sarcomere-viewer" width="800" height="320" style="width:100%; height:100%; display:block;"></canvas>
          <div style="position:absolute; bottom:14px; left:16px; background:rgba(15,23,42,0.85); padding:8px 14px; border-radius:8px; border:1px solid rgba(255,255,255,0.2); color:#E2E8F0; font-size:12px;">
            <strong style="color:#38BDF8;">3D Sarcomere:</strong> Z-discs, thin actin (red/blue), thick myosin heads (amber). Z-lines pull closer!
          </div>
          <div style="position:absolute; top:14px; right:14px; display:flex; gap:6px;">
            <button type="button" id="btn-m3-sarco-contract" style="background:#16A34A; border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 12px; font-size:11px; font-weight:800; cursor:pointer;">Contract ⚡</button>
            <button type="button" id="btn-m3-sarco-relax" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Relax</button>
            <button type="button" id="btn-m3-sarco-reset" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Reset</button>
          </div>
        </div>

        <!-- STEP BY STEP MOLECULAR CASCADE -->
        <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:14px; padding:20px; margin-bottom:18px;">
          <div style="font-size:14.5px; font-weight:850; color:#12355B; margin-bottom:10px;">
            The 5-Step Cross-Bridge Cycle (Excitation-Contraction Coupling)
          </div>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:10px; font-size:12px; line-height:1.5;">
            <div style="background:#ffffff; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
              <strong style="color:#0F766E;">1. Nerve Impulse:</strong> Action potential arrives at neuromuscular junction; Acetylcholine (ACh) depolarizes sarcolemma.
            </div>
            <div style="background:#ffffff; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
              <strong style="color:#0F766E;">2. Ca2+ Release:</strong> Sarcoplasmic Reticulum releases floods of Ca2+ ions into sarcoplasm; Ca2+ binds Troponin.
            </div>
            <div style="background:#ffffff; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
              <strong style="color:#0F766E;">3. Unmasking:</strong> Tropomyosin changes conformation, uncovering active binding sites on the actin filament.
            </div>
            <div style="background:#ffffff; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
              <strong style="color:#0F766E;">4. Power Stroke:</strong> Myosin head hydrolyzes ATP -> ADP + Pi, binds actin cross-bridge, bends 45°, pulling actin inward.
            </div>
            <div style="background:#ffffff; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
              <strong style="color:#0F766E;">5. ATP Detachment:</strong> A new ATP molecule binds myosin head, breaking the cross-bridge. Cycle repeats as long as Ca2+ remains!
            </div>
          </div>
        </div>

        <div style="background:#EFF6FF; border:1.5px solid #BFDBFE; border-radius:12px; padding:16px; font-size:13px; color:#1E3A8A; line-height:1.6;">
          <strong>NEET High-Yield Observation:</strong> During sarcomere contraction, the <strong>A-band length remains completely unchanged</strong> (equal to myosin filament length). The <strong>I-band shortens</strong>, the central <strong>H-zone diminishes or disappears</strong>, and the two <strong>Z-discs pull closer together</strong>.
        </div>
      </div>

      <!-- 6. INTERACTIVE ACTIVITY: "MOVE THE ARM" ANTAGONISTIC SIMULATOR -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="background:#E6FFFA; color:#0F766E; font-size:11px; font-weight:850; padding:4px 10px; border-radius:6px; text-transform:uppercase;">
            PHYSIOLOGY SIMULATOR
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:8px 0 0;">
            Interactive Lab: "Move the Arm" — Antagonistic Muscle Pairing
          </h2>
          <p style="font-size:13.5px; color:#64748B; margin:4px 0 0;">
            Muscles can only <em>pull (contract)</em>; they cannot push! Therefore, skeletal joints are operated by antagonistic pairs where one contracts while the opposing muscle relaxes.
          </p>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px; align-items:center; background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:14px; padding:24px; margin-bottom:16px;" class="neet-m3-arm-sim-grid">
          <div>
            <div style="display:flex; gap:10px; margin-bottom:16px;">
              <button type="button" id="btn-m3-arm-flex" style="flex:1; background:#0F766E; color:#ffffff; border:none; border-radius:10px; padding:12px; font-size:13.5px; font-weight:800; cursor:pointer; box-shadow:0 4px 12px rgba(15,118,110,0.2);">
                Flex Arm (Bend 90°)
              </button>
              <button type="button" id="btn-m3-arm-extend" style="flex:1; background:#ffffff; color:#334155; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px; font-size:13.5px; font-weight:800; cursor:pointer;">
                Extend Arm (Straight 180°)
              </button>
            </div>

            <div style="display:flex; flex-direction:column; gap:10px;">
              <div style="background:#ffffff; border:1px solid #CBD5E1; border-radius:10px; padding:12px;">
                <div style="display:flex; justify-content:space-between; font-size:12.5px; font-weight:800;">
                  <span style="color:#0F766E;">Biceps Brachii (Flexor):</span>
                  <span id="label-m3-biceps-state" style="color:#16A34A;">Contracted (Agonist)</span>
                </div>
                <div style="font-size:11.5px; color:#64748B; margin-top:2px;">Pulls on radial tuberosity to elevate forearm.</div>
              </div>

              <div style="background:#ffffff; border:1px solid #CBD5E1; border-radius:10px; padding:12px;">
                <div style="display:flex; justify-content:space-between; font-size:12.5px; font-weight:800;">
                  <span style="color:#12355B;">Triceps Brachii (Extensor):</span>
                  <span id="label-m3-triceps-state" style="color:#64748B;">Relaxed (Antagonist)</span>
                </div>
                <div style="font-size:11.5px; color:#64748B; margin-top:2px;">Elongated passively; allows elbow hinge to close.</div>
              </div>
            </div>
          </div>

          <!-- SCHEMATIC CANVAS FOR ARM MOVEMENT -->
          <div style="position:relative; width:100%; height:200px; background:#0F172A; border-radius:12px; overflow:hidden; display:flex; align-items:center; justify-content:center;">
            <canvas id="canvas-m3-arm-simulator" width="360" height="200" style="width:100%; height:100%; display:block;"></canvas>
            <div id="badge-m3-arm-angle" style="position:absolute; bottom:10px; right:12px; background:rgba(15,23,42,0.85); border:1px solid rgba(255,255,255,0.2); color:#38BDF8; font-size:11.5px; font-weight:800; padding:4px 8px; border-radius:6px;">
              Elbow Angle: 90° (Flexion)
            </div>
          </div>
        </div>
      </div>

      <!-- 7. SECTION 6 & MEDICAL CASE: FATIGUE, RIGOR MORTIS & OSTEOPOROSIS -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 06 • CLINICAL PHYSIOLOGY
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Muscle Fatigue, Rigor Mortis & Skeletal Pathology
          </h2>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:16px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:18px;">
            <strong style="color:#0F766E; font-size:15px;">Why Rigor Mortis Occurs After Death:</strong>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:8px 0 0;">
              After somatic death, respiratory and circulatory arrest stops mitochondrial cellular respiration, extinguishing ATP production. In the absence of ATP:
              <br/><br/>
              1. Sarcoplasmic reticulum membranes become leaky, allowing Ca2+ to flood sarcoplasm.<br/>
              2. Myosin heads bind to actin sites and execute a power stroke.<br/>
              3. <strong>Crucial NEET Mechanism:</strong> Because no fresh ATP is available to detach the myosin heads, actin-myosin cross-bridges remain permanently locked. The cadaver enters rigid muscular stiffness (rigor mortis) until lysosomal enzymes autolyse the myofilaments 24–48 hours later.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:18px;">
            <strong style="color:#12355B; font-size:15px;">Osteoporosis vs Osteoarthritis:</strong>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:8px 0 0;">
              <strong>Osteoporosis:</strong> Age-related systemic skeletal disease characterized by decreased bone mineral density and microarchitectural deterioration. Bone resorption by <em>osteoclasts</em> exceeds bone deposition by <em>osteoblasts</em>, frequently accelerated post-menopause by estrogen deficiency.<br/><br/>
              <strong>Osteoarthritis:</strong> Degenerative non-inflammatory joint disorder characterized by progressive degradation and erosion of <em>articular hyaline cartilage</em>, causing painful bone-on-bone friction and formation of marginal bone spurs (osteophytes).
            </p>
          </div>
        </div>
      </div>

      <!-- 8. KNOWLEDGE CHECKS (3 MCQs WITH PERSISTENCE) -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:32px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:20px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            KNOWLEDGE CHECK
          </span>
          <h2 style="font-size:20px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Formative Assessment — Check Your Understanding
          </h2>
        </div>

        <!-- Question 1 -->
        <div class="neet-m3-mcq-block" data-qid="m3_ch6_q1" data-correct="B" style="margin-bottom:24px; padding-bottom:20px; border-bottom:1px solid #E2E8F0;">
          <div style="font-size:14.5px; font-weight:800; color:#12355B; margin-bottom:12px;">
            1. Which of the following skeletal elements belongs strictly to the human axial skeleton rather than the appendicular skeleton?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m3-opt-btn" data-opt="A" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">A) Scapula (shoulder blade)</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="B" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">B) Sternum (breastbone)</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="C" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">C) Femur (thigh bone)</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="D" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">D) Clavicle (collarbone)</button>
          </div>
          <div class="neet-m3-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px;"></div>
        </div>

        <!-- Question 2 -->
        <div class="neet-m3-mcq-block" data-qid="m3_ch6_q2" data-correct="C" style="margin-bottom:24px; padding-bottom:20px; border-bottom:1px solid #E2E8F0;">
          <div style="font-size:14.5px; font-weight:800; color:#12355B; margin-bottom:12px;">
            2. In the sliding filament theory of muscle contraction, what direct mechanical event is triggered when a new molecule of ATP binds to the myosin cross-bridge head?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m3-opt-btn" data-opt="A" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">A) Immediate contraction of the Z-line toward the sarcolemma.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="B" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">B) The power stroke that pulls thin actin filaments toward the M-line.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="C" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">C) Detachment of the myosin head from the actin binding site.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="D" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">D) Transport of calcium ions out of the sarcoplasmic reticulum into the bloodstream.</button>
          </div>
          <div class="neet-m3-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px;"></div>
        </div>

        <!-- Question 3 -->
        <div class="neet-m3-mcq-block" data-qid="m3_ch6_q3" data-correct="C" style="margin-bottom:12px;">
          <div style="font-size:14.5px; font-weight:800; color:#12355B; margin-bottom:12px;">
            3. What is the primary physiological function of synovial fluid within a diarthrodial (freely movable) joint cavity?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m3-opt-btn" data-opt="A" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">A) Calcifying bone ends into an immovable fused suture.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="B" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">B) Generating electrical action potentials that stimulate tendon stretch reflexes.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="C" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">C) Lubricating the articular cartilage surfaces to minimize friction and nourishing the avascular chondrocytes.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="D" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">D) Storing triglycerides to generate metabolic heat during shivering.</button>
          </div>
          <div class="neet-m3-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px;"></div>
        </div>
      </div>

      <!-- 9. SERVER-SIDE COMPLETION BUTTON -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px; text-align:center; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 8px;">
          Ready to Verify Chapter 6 Completion?
        </h3>
        <p style="font-size:13.5px; color:#64748B; margin:0 0 18px;">
          Confirm that you have reviewed the 3D skeleton, synovial joints, sarcomere sliding filament model, and tested the antagonistic arm simulator.
        </p>
        <button type="button" id="btn-complete-neet-m3-ch6" data-chid="135" data-seq="6" style="background:${isCompleted ? '#16A34A' : '#0F766E'}; color:#ffffff; border:none; border-radius:12px; padding:14px 32px; font-size:15px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
          ${isCompleted ? window.getNEETIcon("check-circle", 18, 2.5, "#ffffff") : window.getNEETIcon("check", 18, 2.5, "#ffffff")}
          <span>${isCompleted ? 'Verified & Completed ✓' : 'Complete Chapter 06'}</span>
        </button>
      </div>

    </div>
  `;
};



// =========================================================================
// NEET FOUNDATION MODULE 3 — CHAPTER 7
// THE NERVOUS SYSTEM — SENSING, THINKING & RESPONDING
// =========================================================================

window.renderNEETM3Chapter7 = function(state, ch, isCompleted, isUnlocked) {
  return `
    <div class="neet-chapter-content-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:20px 10px;">
      
      <!-- 1. CHAPTER HERO & TITLE -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 60%, #12355B 100%); border-radius:20px; padding:32px 36px; color:#ffffff; margin-bottom:28px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.2);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
          <span style="background:rgba(255,255,255,0.18); color:#ffffff; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            NEET FOUNDATION • MODULE 03 • CHAPTER 07
          </span>
          <span style="font-size:12.5px; opacity:0.85; font-weight:750;">
            Estimated Time: 55 mins
          </span>
        </div>

        <h1 style="font-size:28px; font-weight:900; margin:0 0 10px; line-height:1.2;">
          The Nervous System — Sensing, Thinking & Responding
        </h1>
        <p style="font-size:15px; line-height:1.7; color:#E8F7F3; margin:0 0 18px; max-width:880px;">
          Explore the electro-chemical master computer of the human body. Understand how 86 billion interconnected neurons transmit electrical impulses at up to 120 meters per second, coordinate conscious decisions and instantaneous life-saving spinal reflexes.
        </p>

        <!-- CORE QUESTION PILL -->
        <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.25); border-radius:10px; padding:12px 18px; display:inline-flex; align-items:center; gap:10px;">
          ${window.getNEETIcon("help-circle", 18, 2, "#A7F3D0")}
          <span style="font-size:13.5px; font-weight:800; color:#A7F3D0;">
            Core Question: How does the nervous system transmit signals at lightning speed to integrate senses, thoughts, and reflexes?
          </span>
        </div>
      </div>

      <!-- 2. SECTION 1: RAPID COMMUNICATION & THE NEURON -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 01 • CELLULAR ARCHITECTURE
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            The Neuron — Structural & Functional Unit of Neural Signaling
          </h2>
        </div>

        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:18px;">
          Chemical diffusion over distances greater than a millimeter is far too slow for animal survival. The nervous system overcomes this physical barrier through elongated excitable cells called <strong>neurons</strong> that propagate electrical action potentials over meters in milliseconds:
        </p>

        <!-- 3D NEURON VIEWER CANVAS -->
        <div style="position:relative; width:100%; height:320px; background:#0F172A; border-radius:14px; overflow:hidden; display:flex; align-items:center; justify-content:center; margin-bottom:18px;">
          <canvas id="canvas-m3-neuron-viewer" width="800" height="320" style="width:100%; height:100%; display:block;"></canvas>
          <div style="position:absolute; bottom:14px; left:16px; background:rgba(15,23,42,0.85); padding:8px 14px; border-radius:8px; border:1px solid rgba(255,255,255,0.2); color:#E2E8F0; font-size:12px;">
            <strong style="color:#38BDF8;">3D Multipolar Neuron:</strong> Dendrites, Soma, Axon Hillock, Myelin Sheath (Nodes of Ranvier), and Synaptic Terminals.
          </div>
          <div style="position:absolute; top:14px; right:14px; display:flex; gap:6px;">
            <button type="button" id="btn-m3-nrn-fire" style="background:#16A34A; border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 12px; font-size:11px; font-weight:800; cursor:pointer;">Fire Impulse ⚡</button>
            <button type="button" id="btn-m3-nrn-rotate" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Rotate ⟳</button>
            <button type="button" id="btn-m3-nrn-reset" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Reset</button>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px; margin-bottom:18px;">
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:12px;">
            <strong style="color:#0F766E;">Dendrites:</strong> Highly branched receptive processes; receive neurotransmitter signals from upstream neurons via ligand-gated ion channels.
          </div>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:12px;">
            <strong style="color:#0F766E;">Cell Body (Soma):</strong> Contains nucleus, Nissl granules (rough ER for protein synthesis), and integrates incoming postsynaptic potentials.
          </div>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:12px;">
            <strong style="color:#0F766E;">Axon & Myelin Sheath:</strong> Long cylindrical fiber. Myelinated by Schwann cells (PNS) or oligodendrocytes (CNS). Gaps called <em>Nodes of Ranvier</em> permit saltatory jumping at 100+ m/s!
          </div>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:12px;">
            <strong style="color:#0F766E;">Synaptic Knob:</strong> Contains synaptic vesicles filled with neurotransmitters (e.g., Acetylcholine, Dopamine, GABA) and voltage-gated Ca2+ channels.
          </div>
        </div>

        <!-- ACTION POTENTIAL MECHANICS -->
        <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:14px; padding:20px;">
          <div style="font-size:15px; font-weight:850; color:#0F766E; margin-bottom:8px;">
            The Action Potential — 4 Milliseconds of Pure Biophysics
          </div>
          <p style="font-size:13px; color:#134E4A; line-height:1.6; margin:0 0 10px;">
            • <strong>Resting State (-70 mV):</strong> Inside is negative relative to outside. Maintained by Na+/K+ ATPase pump (3 Na+ pumped OUT, 2 K+ pumped IN) and K+ leakage channels.<br/>
            • <strong>Depolarization (-70 mV to +30 mV):</strong> Threshold stimulus (-55 mV) opens voltage-gated Na+ channels. Massive inward rush of Na+ rapidly turns interior positive.<br/>
            • <strong>Repolarization (+30 mV back to -70 mV):</strong> Voltage-gated Na+ channels inactivate; voltage-gated K+ channels open, allowing rapid outward K+ efflux.<br/>
            • <strong>Synaptic Transmission:</strong> Action potential reaches axon terminal -> triggers Ca2+ influx -> vesicles fuse with presynaptic membrane -> neurotransmitter diffuses across 20 nm synaptic cleft.
          </p>
        </div>
      </div>

      <!-- 3. SECTION 2: DIVISIONS OF THE NERVOUS SYSTEM -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 02 • SYSTEMIC TAXONOMY
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Central vs Peripheral Nervous System
          </h2>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:16px;">
          <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:14px; padding:20px;">
            <div style="font-size:16px; font-weight:850; color:#0F766E; margin-bottom:8px;">
              Central Nervous System (CNS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              • <strong>Components:</strong> Brain (cranial cavity) and Spinal Cord (vertebral canal).<br/>
              • <strong>Function:</strong> Master integration, information processing, cognitive thought, memory, emotion, and initiation of conscious action.<br/>
              • Protected by 3 meninges (Dura mater, Arachnoid mater, Pia mater) and bathed in Cerebrospinal Fluid (CSF).
            </div>
          </div>

          <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:14px; padding:20px;">
            <div style="font-size:16px; font-weight:850; color:#12355B; margin-bottom:8px;">
              Peripheral Nervous System (PNS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              • <strong>Components:</strong> 12 pairs of Cranial Nerves + 31 pairs of Spinal Nerves.<br/>
              • <strong>Somatic Division:</strong> Voluntary control over skeletal muscles.<br/>
              • <strong>Autonomic Division (ANS):</strong> Involuntary control of visceral organs, smooth muscle, and endocrine glands.
            </div>
          </div>
        </div>

        <!-- SYMPATHETIC VS PARASYMPATHETIC -->
        <div style="margin-top:16px; background:#F1F5F9; border-radius:12px; padding:18px;">
          <div style="font-size:14.5px; font-weight:850; color:#12355B; margin-bottom:10px;">
            Autonomic Antagonism: Sympathetic vs Parasympathetic
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px; font-size:12.5px; line-height:1.6;">
            <div style="background:#ffffff; border:1px solid #CBD5E1; border-radius:10px; padding:14px;">
              <strong style="color:#DC2626;">Sympathetic ("Fight or Flight"):</strong><br/>
              Thoracolumbar outflow. Dilates pupils (mydriasis), accelerates heart rate, dilates bronchioles, inhibits GI peristalsis, and stimulates adrenal medulla to release adrenaline.
            </div>
            <div style="background:#ffffff; border:1px solid #CBD5E1; border-radius:10px; padding:14px;">
              <strong style="color:#16A34A;">Parasympathetic ("Rest and Digest"):</strong><br/>
              Craniosacral outflow (Vagus nerve CN X). Constricts pupils, decelerates heart rate, constricts bronchioles, stimulates stomach acid & peristalsis, promotes glycogen synthesis.
            </div>
          </div>
        </div>
      </div>

      <!-- 4. SECTION 3 & VISUAL 15: 3D BRAIN ARCHITECTURE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 03 • FUNCTIONAL NEUROANATOMY
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            The Human Brain — Forebrain, Midbrain & Hindbrain
          </h2>
          <p style="font-size:13.5px; color:#64748B; margin:4px 0 0;">
            Examine the anatomical lobes and life-support centers of the 1.4 kg human brain.
          </p>
        </div>

        <!-- 3D BRAIN VIEWER CANVAS -->
        <div style="position:relative; width:100%; height:340px; background:#0F172A; border-radius:14px; overflow:hidden; display:flex; align-items:center; justify-content:center; margin-bottom:16px;">
          <canvas id="canvas-m3-brain-viewer" width="800" height="340" style="width:100%; height:100%; display:block;"></canvas>
          <div style="position:absolute; bottom:14px; left:16px; background:rgba(15,23,42,0.85); padding:8px 14px; border-radius:8px; border:1px solid rgba(255,255,255,0.2); color:#E2E8F0; font-size:12px;">
            <strong style="color:#38BDF8;">3D Brain Anatomy:</strong> Cerebrum (Cortex), Cerebellum, Brainstem (Pons & Medulla), and Hypothalamus.
          </div>
          <div style="position:absolute; top:14px; right:14px; display:flex; gap:6px;">
            <button type="button" id="btn-m3-brn-cerebrum" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Cerebrum</button>
            <button type="button" id="btn-m3-brn-cerebellum" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Cerebellum</button>
            <button type="button" id="btn-m3-brn-stem" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Brainstem</button>
            <button type="button" id="btn-m3-brn-rotate" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Rotate ⟳</button>
            <button type="button" id="btn-m3-brn-reset" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Reset</button>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px;">
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:14px;">
            <strong style="color:#0F766E;">Cerebrum:</strong> 80% of brain mass. Cerebral cortex (gray matter) contains Frontal (motor/reasoning), Parietal (somatosensory), Occipital (vision), and Temporal (auditory/memory) lobes. Connected by <em>Corpus Callosum</em>.
          </div>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:14px;">
            <strong style="color:#0F766E;">Hypothalamus:</strong> Master neuroendocrine regulator. Controls body temperature, osmoregulation (thirst), hunger satiety centers, circadian rhythms, and pituitary gland hormone release.
          </div>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:14px;">
            <strong style="color:#0F766E;">Cerebellum:</strong> Highly convoluted "little brain" in posterior cranial fossa. Coordinates voluntary motor movements, precision timing, posture, and equilibrium.
          </div>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:14px;">
            <strong style="color:#0F766E;">Medulla Oblongata:</strong> In lower brainstem; continuous with spinal cord. Contains vital centers: cardiac center, vasomotor center, and respiratory rhythmicity center. Damage is fatal!
          </div>
        </div>
      </div>

      <!-- 5. SECTION 4 & VISUAL 16: SENSORY TRANSDUCTION & 3D EYE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 04 • SENSORY TRANSDUCTION
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Sensory Organs — Transducing the Physical World
          </h2>
          <p style="font-size:13.5px; color:#64748B; margin:4px 0 0;">
            Sense organs are biological transducers converting physical energy (light photons, acoustic pressure waves) into neural action potentials.
          </p>
        </div>

        <!-- 3D EYE VIEWER CANVAS -->
        <div style="position:relative; width:100%; height:300px; background:#0F172A; border-radius:14px; overflow:hidden; display:flex; align-items:center; justify-content:center; margin-bottom:16px;">
          <canvas id="canvas-m3-eye-viewer" width="800" height="300" style="width:100%; height:100%; display:block;"></canvas>
          <div style="position:absolute; bottom:14px; left:16px; background:rgba(15,23,42,0.85); padding:8px 14px; border-radius:8px; border:1px solid rgba(255,255,255,0.2); color:#E2E8F0; font-size:12px;">
            <strong style="color:#38BDF8;">3D Eye Optical Axis:</strong> Cornea, Pupil, Crystalline Lens, Vitreous Chamber, Retina, and Optic Nerve.
          </div>
          <div style="position:absolute; top:14px; right:14px; display:flex; gap:6px;">
            <button type="button" id="btn-m3-eye-rotate" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Rotate ⟳</button>
            <button type="button" id="btn-m3-eye-reset" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Reset</button>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:14px;">
          <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:16px;">
            <strong style="color:#0F766E;">Retinal Photoreceptors (Rods vs Cones):</strong>
            <p style="font-size:12.5px; color:#334155; line-height:1.6; margin:6px 0 0;">
              • <strong>Rods (~120 million):</strong> Contain <em>rhodopsin</em> (visual purple, derived from vitamin A). Responsible for scotopic (twilight/dim light) vision and motion detection; no color discrimination.<br/>
              • <strong>Cones (~6 million):</strong> Contain <em>iodopsin</em> pigments sensitive to Red, Green, and Blue wavelengths. Concentrated densely in the <em>fovea centralis</em> (macula lutea) for maximum visual acuity.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:16px;">
            <strong style="color:#12355B;">Auditory Mechanics & Equilibrium:</strong>
            <p style="font-size:12.5px; color:#334155; line-height:1.6; margin:6px 0 0;">
              • <strong>Cochlea:</strong> Fluid-filled spiral organ of hearing. Sound waves vibrate tympanic membrane -> amplified by ossicles (malleus, incus, stapes) -> displace perilymph -> bends hair cell stereocilia in <em>Organ of Corti</em>.<br/>
              • <strong>Vestibular Apparatus:</strong> 3 Semicircular canals (dynamic balance/rotation) and otolith organs (saccule & utricle for linear acceleration).
            </p>
          </div>
        </div>
      </div>

      <!-- 6. SECTION 5 & INTERACTIVE ACTIVITY: THE REFLEX ARC -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="background:#E6FFFA; color:#0F766E; font-size:11px; font-weight:850; padding:4px 10px; border-radius:6px; text-transform:uppercase;">
            NEUROLOGICAL SIMULATOR
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:8px 0 0;">
            Interactive Lab: "Trace the Signal" — Spinal Reflex vs Conscious Decision
          </h2>
          <p style="font-size:13.5px; color:#64748B; margin:4px 0 0;">
            Compare the circuit path and transmission latency of an involuntary spinal withdrawal reflex (30 ms) versus a conscious voluntary decision (250 ms).
          </p>
        </div>

        <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:14px; padding:24px; margin-bottom:16px;">
          <div style="display:flex; gap:10px; margin-bottom:18px;">
            <button type="button" id="btn-m3-sig-reflex" style="flex:1; background:#0F766E; color:#ffffff; border:none; border-radius:10px; padding:12px; font-size:13.5px; font-weight:800; cursor:pointer; box-shadow:0 4px 12px rgba(15,118,110,0.2);">
              Test 1: Spinal Withdrawal Reflex (Hot Stove)
            </button>
            <button type="button" id="btn-m3-sig-conscious" style="flex:1; background:#ffffff; color:#334155; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px; font-size:13.5px; font-weight:800; cursor:pointer;">
              Test 2: Conscious Reaction (Catch Falling Ball)
            </button>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px; align-items:center;" class="neet-m3-signal-sim-grid">
            <div>
              <div style="background:#ffffff; border:1px solid #CBD5E1; border-radius:10px; padding:14px; margin-bottom:10px;">
                <div style="font-size:12px; font-weight:800; color:#64748B; text-transform:uppercase;">Circuit Trajectory:</div>
                <div id="trace-path-desc" style="font-size:13.5px; font-weight:850; color:#12355B; margin-top:4px;">
                  Thermal Receptor → Sensory Afferent → Spinal Interneuron (L2-L4) → Motor Efferent → Biceps Withdrawal
                </div>
              </div>

              <div style="display:flex; gap:12px;">
                <div style="flex:1; background:#ffffff; border:1px solid #CBD5E1; border-radius:10px; padding:12px;">
                  <div style="font-size:11px; color:#64748B; font-weight:800;">TOTAL LATENCY:</div>
                  <div id="trace-latency" style="font-size:20px; font-weight:900; color:#16A34A; margin-top:2px;">~30 ms</div>
                </div>
                <div style="flex:1; background:#ffffff; border:1px solid #CBD5E1; border-radius:10px; padding:12px;">
                  <div style="font-size:11px; color:#64748B; font-weight:800;">BRAIN INVOLVEMENT:</div>
                  <div id="trace-brain" style="font-size:14px; font-weight:850; color:#0F766E; margin-top:4px;">Bypassed for Speed!</div>
                </div>
              </div>
            </div>

            <!-- SCHEMATIC CANVAS FOR SIGNAL TRACE -->
            <div style="position:relative; width:100%; height:200px; background:#0F172A; border-radius:12px; overflow:hidden; display:flex; align-items:center; justify-content:center;">
              <canvas id="canvas-m3-signal-tracer" width="360" height="200" style="width:100%; height:100%; display:block;"></canvas>
            </div>
          </div>
        </div>

        <div style="background:#F0FDFA; border-radius:10px; padding:14px; font-size:13px; color:#134E4A; line-height:1.6;">
          <strong>Why Bypassing the Brain Saves Lives:</strong> Synaptic processing across cerebral cortical layers requires 200–500 ms. A spinal reflex takes under 30 ms because the sensory neuron synapses directly with an interneuron in the dorsal horn of the spinal cord gray matter, triggering immediate motor retraction before pain perception even reaches awareness!
        </div>
      </div>

      <!-- 7. SECTION 6 & MEDICAL CASE: CONCUSSION & MULTIPLE SCLEROSIS -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 06 • CLINICAL NEUROLOGY
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Clinical Insights: Concussion & Multiple Sclerosis (Demyelination)
          </h2>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:16px;">
          <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:18px;">
            <strong style="color:#0F766E; font-size:15px;">Concussion & Diffuse Axonal Injury:</strong>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:8px 0 0;">
              Traumatic rotational acceleration forces of the cranium cause brain tissue to deform. Axonal membranes are physically stretched, triggering an uncontrolled efflux of K+ and influx of Ca2+. Mitochondria overload trying to pump ions back, creating an energy crisis and temporary neurotransmitter imbalance.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:18px;">
            <strong style="color:#12355B; font-size:15px;">Multiple Sclerosis (MS):</strong>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:8px 0 0;">
              An autoimmune neurological condition where the body's immune T-cells mistakenly attack and strip the <strong>myelin sheath</strong> synthesized by oligodendrocytes in the CNS. Without myelin insulation, saltatory conduction collapses; electrical action potentials slow down or fail completely, causing muscular weakness, visual disturbances, and loss of coordination.
            </p>
          </div>
        </div>
      </div>

      <!-- 8. KNOWLEDGE CHECKS (3 MCQs WITH PERSISTENCE) -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:32px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:20px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            KNOWLEDGE CHECK
          </span>
          <h2 style="font-size:20px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Formative Assessment — Check Your Understanding
          </h2>
        </div>

        <!-- Question 1 -->
        <div class="neet-m3-mcq-block" data-qid="m3_ch7_q1" data-correct="B" style="margin-bottom:24px; padding-bottom:20px; border-bottom:1px solid #E2E8F0;">
          <div style="font-size:14.5px; font-weight:800; color:#12355B; margin-bottom:12px;">
            1. During the rapid depolarization phase of a neuronal action potential, which ionic flux is directly responsible for reversing membrane potential from -70 mV to +30 mV?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m3-opt-btn" data-opt="A" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">A) Rapid active pumping of potassium ions (K+) out of the axon.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="B" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">B) Rapid inward influx of sodium ions (Na+) through opened voltage-gated sodium channels.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="C" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">C) Inward leakage of chloride ions (Cl-) into the dendrites.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="D" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">D) Complete closure of all ion channels across the cell body.</button>
          </div>
          <div class="neet-m3-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px;"></div>
        </div>

        <!-- Question 2 -->
        <div class="neet-m3-mcq-block" data-qid="m3_ch7_q2" data-correct="D" style="margin-bottom:24px; padding-bottom:20px; border-bottom:1px solid #E2E8F0;">
          <div style="font-size:14.5px; font-weight:800; color:#12355B; margin-bottom:12px;">
            2. Which anatomical region of the human brainstem contains the vital regulatory centers for cardiac rate, vasomotor tone, and basal respiratory rhythm?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m3-opt-btn" data-opt="A" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">A) Cerebellar hemispheres</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="B" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">B) Corpus callosum</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="C" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">C) Occipital visual cortex</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="D" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">D) Medulla oblongata</button>
          </div>
          <div class="neet-m3-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px;"></div>
        </div>

        <!-- Question 3 -->
        <div class="neet-m3-mcq-block" data-qid="m3_ch7_q3" data-correct="C" style="margin-bottom:12px;">
          <div style="font-size:14.5px; font-weight:800; color:#12355B; margin-bottom:12px;">
            3. Why does a withdrawal reflex occur before a person consciously experiences pain when touching a painfully hot surface?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m3-opt-btn" data-opt="A" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">A) Pain receptors in the skin take 5 seconds to generate an action potential.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="B" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">B) Skeletal muscles generate their own impulses without nerve input.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="C" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">C) The reflex circuit is routed directly through spinal cord interneurons to motor effectors, bypassing the cerebral cortex for immediate physical protection.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="D" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">D) The autonomic nervous system freezes cerebral circulation during injury.</button>
          </div>
          <div class="neet-m3-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px;"></div>
        </div>
      </div>

      <!-- 9. SERVER-SIDE COMPLETION BUTTON -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px; text-align:center; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 8px;">
          Ready to Verify Chapter 7 Completion?
        </h3>
        <p style="font-size:13.5px; color:#64748B; margin:0 0 18px;">
          Confirm that you have reviewed 3D neuronal firing, brain neuroanatomy, optical sensory transduction, and tested the reflex arc simulator.
        </p>
        <button type="button" id="btn-complete-neet-m3-ch7" data-chid="170" data-seq="7" style="background:${isCompleted ? '#16A34A' : '#0F766E'}; color:#ffffff; border:none; border-radius:12px; padding:14px 32px; font-size:15px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
          ${isCompleted ? window.getNEETIcon("check-circle", 18, 2.5, "#ffffff") : window.getNEETIcon("check", 18, 2.5, "#ffffff")}
          <span>${isCompleted ? 'Verified & Completed ✓' : 'Complete Chapter 07'}</span>
        </button>
      </div>

    </div>
  `;
};



// =========================================================================
// NEET FOUNDATION MODULE 3 — CHAPTER 8
// HORMONES & INTEGRATED BODY CONTROL — THE BODY'S CHEMICAL MESSENGERS
// =========================================================================

window.renderNEETM3Chapter8 = function(state, ch, isCompleted, isUnlocked) {
  return `
    <div class="neet-chapter-content-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:20px 10px;">
      
      <!-- 1. CHAPTER HERO & TITLE -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 60%, #12355B 100%); border-radius:20px; padding:32px 36px; color:#ffffff; margin-bottom:28px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.2);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
          <span style="background:rgba(255,255,255,0.18); color:#ffffff; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            NEET FOUNDATION • MODULE 03 • CHAPTER 08
          </span>
          <span style="font-size:12.5px; opacity:0.85; font-weight:750;">
            Estimated Time: 55 mins
          </span>
        </div>

        <h1 style="font-size:28px; font-weight:900; margin:0 0 10px; line-height:1.2;">
          Hormones & Integrated Body Control — The Body's Chemical Messengers
        </h1>
        <p style="font-size:15px; line-height:1.7; color:#E8F7F3; margin:0 0 18px; max-width:880px;">
          Discover the exquisite chemical wireless network that governs human life. Learn how ductless glands release nanomolar hormone concentrations that circulate throughout 5 liters of blood to regulate metabolic rate, blood sugar, stress defense, growth, and dynamic equilibrium.
        </p>

        <!-- CORE QUESTION PILL -->
        <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.25); border-radius:10px; padding:12px 18px; display:inline-flex; align-items:center; gap:10px;">
          ${window.getNEETIcon("help-circle", 18, 2, "#A7F3D0")}
          <span style="font-size:13.5px; font-weight:800; color:#A7F3D0;">
            Core Question: How do minute concentrations of chemical messengers coordinate systemic growth, metabolism, and life-saving homeostasis?
          </span>
        </div>
      </div>

      <!-- 2. SECTION 1: ENDOCRINE VS EXOCRINE & NERVOUS VS CHEMICAL -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 01 • PRINCIPLES OF CHEMICAL COORDINATION
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Endocrine Principles — Ductless Secretion & Systemic Targeting
          </h2>
        </div>

        <p style="font-size:14.5px; color:#334155; line-height:1.7; margin-bottom:18px;">
          While exocrine glands (salivary, sweat, gastric glands) deliver secretions through specific ducts to epithelial surfaces, <strong>endocrine glands are completely ductless</strong>. They release hormones into extracellular interstitial fluid, which enter capillaries to be carried everywhere by the bloodstream:
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:16px; margin-bottom:18px;">
          <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:14px; padding:20px;">
            <div style="font-size:16px; font-weight:850; color:#12355B; margin-bottom:10px;">
              Nervous Coordination
            </div>
            <ul style="font-size:13px; color:#334155; line-height:1.6; margin:0; padding-left:18px;">
              <li><strong>Signal:</strong> Electrical action potentials + localized neurotransmitter release.</li>
              <li><strong>Speed:</strong> Ultra-fast (milliseconds; up to 120 m/s).</li>
              <li><strong>Duration:</strong> Very brief, transient effect (stops immediately when stimulation ends).</li>
              <li><strong>Targeting:</strong> Point-to-point wiring (single muscle fiber or neuron).</li>
            </ul>
          </div>

          <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:14px; padding:20px;">
            <div style="font-size:16px; font-weight:850; color:#0F766E; margin-bottom:10px;">
              Endocrine Coordination
            </div>
            <ul style="font-size:13px; color:#134E4A; line-height:1.6; margin:0; padding-left:18px;">
              <li><strong>Signal:</strong> Chemical molecules (peptides, steroids, biogenic amines).</li>
              <li><strong>Speed:</strong> Slower onset (seconds to minutes, hours, or days).</li>
              <li><strong>Duration:</strong> Prolonged, sustained response (minutes to weeks).</li>
              <li><strong>Targeting:</strong> Broad systemic distribution; acts exclusively on cells expressing specific receptor proteins.</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- 3. SECTION 2 & VISUAL 17: 3D ENDOCRINE GLANDS MAP -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 02 • ANATOMICAL TAXONOMY
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Major Human Endocrine Glands & Their Hormones
          </h2>
          <p style="font-size:13.5px; color:#64748B; margin:4px 0 0;">
            Explore the spatial anatomy and biochemical contributions of the human endocrine organs.
          </p>
        </div>

        <!-- 3D ENDOCRINE MAP CANVAS -->
        <div style="position:relative; width:100%; height:340px; background:#0F172A; border-radius:14px; overflow:hidden; display:flex; align-items:center; justify-content:center; margin-bottom:16px;">
          <canvas id="canvas-m3-endocrine-viewer" width="800" height="340" style="width:100%; height:100%; display:block;"></canvas>
          <div style="position:absolute; bottom:14px; left:16px; background:rgba(15,23,42,0.85); padding:8px 14px; border-radius:8px; border:1px solid rgba(255,255,255,0.2); color:#E2E8F0; font-size:12px;">
            <strong style="color:#38BDF8;">3D Endocrine Organs:</strong> Hypothalamus, Pituitary, Thyroid, Pancreas, and Adrenals.
          </div>
          <div style="position:absolute; top:14px; right:14px; display:flex; gap:6px;">
            <button type="button" id="btn-m3-endo-rotate" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Rotate ⟳</button>
            <button type="button" id="btn-m3-endo-reset" style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.3); color:#ffffff; border-radius:6px; padding:6px 10px; font-size:11px; font-weight:800; cursor:pointer;">Reset</button>
          </div>
        </div>

        <!-- HIGH YIELD ENDOCRINE CATALOG -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:14px;">
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:14px;">
            <strong style="color:#0F766E;">1. Pituitary Gland (Hypophysis):</strong>
            <p style="font-size:12.5px; color:#334155; line-height:1.6; margin:4px 0 0;">
              • <em>Anterior:</em> Growth Hormone (GH), Thyroid-Stimulating Hormone (TSH), Adrenocorticotropic Hormone (ACTH), FSH & LH (gonadotropins), Prolactin.<br/>
              • <em>Posterior:</em> Releases ADH (conserves water) & Oxytocin (parturition & milk ejection).
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:14px;">
            <strong style="color:#0F766E;">2. Thyroid & Parathyroid Glands:</strong>
            <p style="font-size:12.5px; color:#334155; line-height:1.6; margin:4px 0 0;">
              • <em>Thyroid:</em> T3 & T4 (iodine-rich; set Basal Metabolic Rate BMR); Calcitonin (lowers blood calcium).<br/>
              • <em>Parathyroid:</em> PTH (antagonistic to calcitonin; raises blood calcium via bone resorption and kidney reabsorption).
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:14px;">
            <strong style="color:#0F766E;">3. Pancreas (Islets of Langerhans):</strong>
            <p style="font-size:12.5px; color:#334155; line-height:1.6; margin:4px 0 0;">
              • <em>Beta Cells:</em> <strong>Insulin</strong> — facilitates glucose uptake into somatic cells; stimulates glycogenesis in liver; lowers blood sugar.<br/>
              • <em>Alpha Cells:</em> <strong>Glucagon</strong> — stimulates glycogenolysis & gluconeogenesis; elevates blood sugar.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:14px;">
            <strong style="color:#0F766E;">4. Adrenal Glands (Suprarenal):</strong>
            <p style="font-size:12.5px; color:#334155; line-height:1.6; margin:4px 0 0;">
              • <em>Cortex:</em> Aldosterone (Na+/K+ balance) and Cortisol (anti-inflammatory, gluconeogenesis).<br/>
              • <em>Medulla:</em> Adrenaline & Noradrenaline (emergency fight-or-flight catecholamines).
            </p>
          </div>
        </div>
      </div>

      <!-- 4. SECTION 3 & VISUAL 18: GLUCOSE HOMEOSTASIS SIMULATOR -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="background:#E6FFFA; color:#0F766E; font-size:11px; font-weight:850; padding:4px 10px; border-radius:6px; text-transform:uppercase;">
            FEEDBACK SIMULATOR
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:8px 0 0;">
            Interactive Lab: Pancreatic Blood Glucose Homeostasis
          </h2>
          <p style="font-size:13.5px; color:#64748B; margin:4px 0 0;">
            Test the precise negative feedback loop that maintains blood glucose tightly around the physiological setpoint of 90 mg/dL.
          </p>
        </div>

        <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:14px; padding:24px; margin-bottom:16px;">
          <div style="display:flex; gap:10px; margin-bottom:18px;">
            <button type="button" id="btn-m3-glu-meal" style="flex:1; background:#0F766E; color:#ffffff; border:none; border-radius:10px; padding:12px; font-size:13.5px; font-weight:800; cursor:pointer; box-shadow:0 4px 12px rgba(15,118,110,0.2);">
              Event 1: Eat Carbohydrate Meal (Glucose Spikes to 160 mg/dL)
            </button>
            <button type="button" id="btn-m3-glu-fast" style="flex:1; background:#ffffff; color:#334155; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px; font-size:13.5px; font-weight:800; cursor:pointer;">
              Event 2: Overnight Fast / Exercise (Glucose Dips to 65 mg/dL)
            </button>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px; align-items:center;" class="neet-m3-glucose-sim-grid">
            <div>
              <div style="background:#ffffff; border:1px solid #CBD5E1; border-radius:10px; padding:14px; margin-bottom:10px;">
                <div style="font-size:11px; font-weight:800; color:#64748B; text-transform:uppercase;">HORMONAL RESPONSE:</div>
                <div id="glu-hormone-title" style="font-size:16px; font-weight:850; color:#16A34A; margin-top:2px;">
                  Beta Cells Secrete Insulin
                </div>
                <p id="glu-mechanism-desc" style="font-size:12.5px; color:#334155; line-height:1.5; margin:6px 0 0;">
                  Insulin stimulates GLUT4 glucose transporter insertion into muscle and adipose cells; activates glycogen synthase in liver to store glycogen.
                </p>
              </div>

              <div style="display:flex; gap:12px;">
                <div style="flex:1; background:#ffffff; border:1px solid #CBD5E1; border-radius:10px; padding:12px;">
                  <div style="font-size:11px; color:#64748B; font-weight:800;">STARTING GLUCOSE:</div>
                  <div id="glu-starting-val" style="font-size:20px; font-weight:900; color:#DC2626; margin-top:2px;">160 mg/dL</div>
                </div>
                <div style="flex:1; background:#ffffff; border:1px solid #CBD5E1; border-radius:10px; padding:12px;">
                  <div style="font-size:11px; color:#64748B; font-weight:800;">RESTORED SETPOINT:</div>
                  <div style="font-size:20px; font-weight:900; color:#16A34A; margin-top:2px;">~90 mg/dL</div>
                </div>
              </div>
            </div>

            <!-- SCHEMATIC CANVAS FOR GLUCOSE GRAPH -->
            <div style="position:relative; width:100%; height:200px; background:#0F172A; border-radius:12px; overflow:hidden; display:flex; align-items:center; justify-content:center;">
              <canvas id="canvas-m3-glucose-simulator" width="360" height="200" style="width:100%; height:100%; display:block;"></canvas>
            </div>
          </div>
        </div>
      </div>

      <!-- 5. SECTION 4 & 5: STRESS AXIS & CLINICAL DISORDERS -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            SECTION 04 & 05 • CLINICAL PATHOPHYSIOLOGY
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:4px 0 0;">
            The Stress Response & Endocrine Pathology
          </h2>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:16px;">
          <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:18px;">
            <strong style="color:#0F766E; font-size:15px;">Diabetes Mellitus (Type 1 vs Type 2):</strong>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:8px 0 0;">
              • <strong>Type 1 Diabetes:</strong> Autoimmune destruction of pancreatic beta cells leads to complete lack of insulin. Requires lifelong exogenous insulin injections.<br/>
              • <strong>Type 2 Diabetes:</strong> Target tissues develop <em>insulin receptor resistance</em>; associated with sedentary lifestyle and obesity.<br/>
              • <strong>Hallmark Clinical Triad:</strong> <em>Polyuria</em> (excess urine due to osmotic diuresis), <em>Polydipsia</em> (excessive thirst), and <em>Polyphagia</em> (excessive hunger).
            </p>
          </div>

          <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:18px;">
            <strong style="color:#12355B; font-size:15px;">Thyroid Pathology (Hyper vs Hypo):</strong>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:8px 0 0;">
              • <strong>Hyperthyroidism (Graves' Disease):</strong> Autoimmune antibodies mimic TSH, driving relentless thyroxine synthesis. Symptoms: Tremors, elevated BMR, heat intolerance, weight loss, and exophthalmos (protruding eyes).<br/>
              • <strong>Hypothyroidism (Goiter / Myxedema):</strong> Dietary iodine deficiency prevents T3/T4 synthesis. Pituitary overproduces TSH, stimulating thyroid hyperplasia (enlarged neck goiter). Symptoms: Low BMR, lethargy, cold intolerance, and weight gain.
            </p>
          </div>
        </div>
      </div>

      <!-- 6. SECTION 6 & INTERACTIVE ACTIVITY: "KEEP THE BODY IN BALANCE" MULTI-VARIABLE SIMULATOR -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:16px;">
          <span style="background:#E6FFFA; color:#0F766E; font-size:11px; font-weight:850; padding:4px 10px; border-radius:6px; text-transform:uppercase;">
            CAPSTONE SIMULATOR
          </span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:8px 0 0;">
            Interactive Lab: "Keep the Body in Balance" — Multi-System Homeostasis
          </h2>
          <p style="font-size:13.5px; color:#64748B; margin:4px 0 0;">
            Select an external stress challenge to witness the simultaneous hormonal, cardiovascular, and metabolic compensations that safeguard life.
          </p>
        </div>

        <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:14px; padding:24px; margin-bottom:16px;">
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:8px; margin-bottom:16px;">
            <button type="button" class="btn-m3-stressor" data-stress="cold" style="background:#0F766E; color:#ffffff; border:none; border-radius:8px; padding:10px; font-size:12.5px; font-weight:800; cursor:pointer;">
              Extreme Cold (0°C)
            </button>
            <button type="button" class="btn-m3-stressor" data-stress="run" style="background:#ffffff; color:#334155; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px; font-size:12.5px; font-weight:800; cursor:pointer;">
              Intense 5 km Run
            </button>
            <button type="button" class="btn-m3-stressor" data-stress="sugar" style="background:#ffffff; color:#334155; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px; font-size:12.5px; font-weight:800; cursor:pointer;">
              Large Sugar Dessert
            </button>
            <button type="button" class="btn-m3-stressor" data-stress="dehydration" style="background:#ffffff; color:#334155; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px; font-size:12.5px; font-weight:800; cursor:pointer;">
              Severe Water Deficit
            </button>
          </div>

          <div id="m3-stressor-display" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:12px; padding:20px;">
            <div style="font-size:15px; font-weight:850; color:#0F766E; margin-bottom:6px;">
              Active Challenge: Extreme Cold Exposure (0°C)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              • <strong>Hypothalamic Thermoregulation:</strong> Cutaneous peripheral vasoconstriction conserves core heat; involuntary somatic motor firing induces muscle shivering.<br/>
              • <strong>Endocrine Boost:</strong> TRH stimulates TSH -> elevates T3/T4 thyroid hormone release to ramp up baseline cellular metabolic heat output (thermogenesis).
            </div>
          </div>
        </div>
      </div>

      <!-- 7. KNOWLEDGE CHECKS (3 MCQs WITH PERSISTENCE) -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px 30px; margin-bottom:32px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="margin-bottom:20px;">
          <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.8px;">
            KNOWLEDGE CHECK
          </span>
          <h2 style="font-size:20px; font-weight:850; color:#12355B; margin:4px 0 0;">
            Formative Assessment — Check Your Understanding
          </h2>
        </div>

        <!-- Question 1 -->
        <div class="neet-m3-mcq-block" data-qid="m3_ch8_q1" data-correct="B" style="margin-bottom:24px; padding-bottom:20px; border-bottom:1px solid #E2E8F0;">
          <div style="font-size:14.5px; font-weight:800; color:#12355B; margin-bottom:12px;">
            1. Which physiological characteristic fundamentally differentiates endocrine glands from exocrine glands?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m3-opt-btn" data-opt="A" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">A) Endocrine glands deliver secretions through specialized epithelial ducts.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="B" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">B) Endocrine glands are ductless, releasing hormones directly into interstitial fluid and blood to travel systemically to target tissues.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="C" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">C) Endocrine hormones only function at distances under 5 micrometers.</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="D" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">D) Exocrine glands produce pure steroid hormones exclusively.</button>
          </div>
          <div class="neet-m3-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px;"></div>
        </div>

        <!-- Question 2 -->
        <div class="neet-m3-mcq-block" data-qid="m3_ch8_q2" data-correct="B" style="margin-bottom:24px; padding-bottom:20px; border-bottom:1px solid #E2E8F0;">
          <div style="font-size:14.5px; font-weight:800; color:#12355B; margin-bottom:12px;">
            2. Which pair of hormones acts antagonistically to regulate calcium ion concentration in human blood?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m3-opt-btn" data-opt="A" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">A) Insulin and Glucagon</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="B" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">B) Calcitonin (thyroid) and Parathyroid Hormone (PTH)</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="C" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">C) Adrenaline and Noradrenaline</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="D" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">D) Aldosterone and Cortisol</button>
          </div>
          <div class="neet-m3-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px;"></div>
        </div>

        <!-- Question 3 -->
        <div class="neet-m3-mcq-block" data-qid="m3_ch8_q3" data-correct="B" style="margin-bottom:12px;">
          <div style="font-size:14.5px; font-weight:800; color:#12355B; margin-bottom:12px;">
            3. Which endocrine cells in the pancreatic Islets of Langerhans synthesize and secrete insulin in response to elevated blood glucose?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m3-opt-btn" data-opt="A" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">A) Alpha cells</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="B" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">B) Beta cells</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="C" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">C) Acinar cells</button>
            <button type="button" class="neet-m3-opt-btn" data-opt="D" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; text-align:left; font-size:13px; font-weight:750; color:#334155; cursor:pointer;">D) Hepatocytes</button>
          </div>
          <div class="neet-m3-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px;"></div>
        </div>
      </div>

      <!-- 8. SERVER-SIDE COMPLETION BUTTON -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:28px; text-align:center; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 8px;">
          Ready to Verify Chapter 8 Completion?
        </h3>
        <p style="font-size:13.5px; color:#64748B; margin:0 0 18px;">
          Confirm that you have reviewed 3D endocrine organ mapping, glucose homeostasis simulations, and clinical endocrinology.
        </p>
        <button type="button" id="btn-complete-neet-m3-ch8" data-chid="171" data-seq="8" style="background:${isCompleted ? '#16A34A' : '#0F766E'}; color:#ffffff; border:none; border-radius:12px; padding:14px 32px; font-size:15px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
          ${isCompleted ? window.getNEETIcon("check-circle", 18, 2.5, "#ffffff") : window.getNEETIcon("check", 18, 2.5, "#ffffff")}
          <span>${isCompleted ? 'Verified & Completed ✓' : 'Complete Chapter 08'}</span>
        </button>
      </div>

    </div>
  `;
};



// =========================================================================
// NEET MODULE 3 - UNIFIED CHAPTER INTERACTIONS & 3D CANVAS ENGINES
// =========================================================================

(function() {
  var activeAnimFrames = {};

  function cancelChapterAnims() {
    Object.keys(activeAnimFrames).forEach(function(key) {
      if (activeAnimFrames[key]) {
        cancelAnimationFrame(activeAnimFrames[key]);
        delete activeAnimFrames[key];
      }
    });
  }

  // Universal M3 State Store
  window.M3State = window.M3State || {
    // Ch 1
    zoomLevel: "body", // body, system, organ, tissue, cell
    zoomAngle: 0,
    zoomRotating: false,
    hierarchyChain: [],
    // Ch 2
    digestiveActiveOrgan: "mouth",
    digestiveAngle: 0,
    digestiveRotating: false,
    villusAngle: 0,
    villusRotating: false,
    activeNutrient: "carb",
    // Ch 3
    respAngle: 0,
    respRotating: false,
    alvAngle: 0,
    alvRotating: false,
    breathPhase: "inhale",
    traceO2Step: 1,
    // Ch 4
    heartAngle: 0,
    heartRotating: false,
    cardiacState: "playing", // playing, paused, slow
    routeChoices: { lungs: null, body: null },
    // Ch 5
    excAngle: 0,
    excRotating: false,
    nephAngle: 0,
    nephRotating: false,
    triageChoices: { glucose: null, urea: null, albumin: null },
    // Ch 6
    skelMode: "all", // all, axial, append
    skelAngle: 0,
    skelRotating: false,
    synAngle: 0,
    synRotating: false,
    sarcoState: "rest", // contract, relax, rest
    armAngle: 45, // 0 = extended, 90 = flexed
    // Ch 7
    nrnFired: false,
    nrnPulseProgress: 0,
    nrnAngle: 0,
    nrnRotating: false,
    brnPart: "cerebrum",
    brnAngle: 0,
    brnRotating: false,
    eyeAngle: 0,
    eyeRotating: false,
    signalMode: "reflex", // reflex, conscious
    signalProgress: 0,
    // Ch 8
    endoAngle: 0,
    endoRotating: false,
    glucoseVal: 90,
    glucoseTarget: 90,
    glucoseHistory: [90, 90, 90, 90, 90, 90, 90, 90, 90, 90],
    activeStressor: "cold"
  };

  // -----------------------------------------------------------------------
  // CHAPTER 1: BUILD A HUMAN HIERARCHY UI UPDATER
  // -----------------------------------------------------------------------
  function updateHierarchyUI() {
    var chainBox = document.getElementById("m3-hierarchy-chain");
    var bankBox = document.getElementById("m3-hierarchy-bank");
    if (!chainBox || !bankBox) return;

    var chain = window.M3State.hierarchyChain;

    if (chain.length === 0) {
      chainBox.innerHTML = '<span style="font-size:12.5px; color:#94A3B8; font-style:italic;">Click components above to build your sequence...</span>';
    } else {
      var html = "";
      chain.forEach(function(tier, idx) {
        var num = idx + 1;
        html += '<div class="m3-chain-item" data-tier="' + tier + '" style="display:inline-flex; align-items:center; gap:6px; background:#0F766E; color:#ffffff; padding:6px 12px; border-radius:8px; font-size:12px; font-weight:800; cursor:pointer; box-shadow:0 2px 6px rgba(15,118,110,0.25);" title="Click to remove">' +
                  '<span>' + num + '. ' + tier + '</span>' +
                  '<span style="font-size:10px; background:rgba(255,255,255,0.2); border-radius:50%; width:16px; height:16px; display:inline-flex; align-items:center; justify-content:center;">&times;</span>' +
                '</div>';
        if (idx < chain.length - 1) {
          html += '<span style="color:#0F766E; font-weight:800; font-size:14px;">&rarr;</span>';
        }
      });
      chainBox.innerHTML = html;
    }

    var bankBtns = bankBox.querySelectorAll(".btn-m3-tier-item");
    bankBtns.forEach(function(btn) {
      var tier = btn.getAttribute("data-tier");
      if (chain.indexOf(tier) !== -1) {
        btn.style.opacity = "0.4";
        btn.style.background = "#E2E8F0";
        btn.style.borderColor = "#CBD5E1";
        btn.style.color = "#94A3B8";
        btn.style.pointerEvents = "none";
      } else {
        btn.style.opacity = "1";
        btn.style.background = "#ffffff";
        btn.style.borderColor = "#CBD5E1";
        btn.style.color = "#12355B";
        btn.style.pointerEvents = "auto";
      }
    });
  }

  // -----------------------------------------------------------------------
  // CHAPTER 1 VISUAL ENGINE: ANATOMICAL BODY, SYSTEMS & MICRO-SCALES
  // -----------------------------------------------------------------------
  function initChapter1Visuals() {
    var canvas = document.getElementById("canvas-m3-zoom-viewer");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      var w = canvas.width;
      var h = canvas.height;
      var cx = w / 2;
      var cy = h / 2;

      // Premium clinical dark background
      var bgGrad = ctx.createRadialGradient(cx, cy, 20, cx, cy, Math.max(w, h));
      bgGrad.addColorStop(0, "#0E1A2E");
      bgGrad.addColorStop(1, "#040812");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Fine clinical grid
      ctx.strokeStyle = "rgba(15, 118, 110, 0.08)";
      ctx.lineWidth = 1;
      for (var x = 0; x < w; x += 30) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (var y = 0; y < h; y += 30) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      ctx.save();
      ctx.translate(cx, cy);
      if (window.M3State.zoomRotating) {
        window.M3State.zoomAngle += 0.008;
      }
      ctx.rotate(window.M3State.zoomAngle);

      var lvl = window.M3State.zoomLevel;

      if (lvl === "body") {
        // ==========================================
        // 1. FULL HUMAN BODY ANATOMICAL SILHOUETTE
        // ==========================================
        ctx.fillStyle = "rgba(15, 118, 110, 0.16)";
        ctx.strokeStyle = "#14B8A6";
        ctx.lineWidth = 2.2;
        ctx.shadowColor = "#14B8A6";
        ctx.shadowBlur = 12;

        ctx.beginPath();
        // Head
        ctx.arc(0, -118, 22, -Math.PI / 2, Math.PI * 1.5);
        // Neck & Left Shoulder
        ctx.moveTo(0, -96);
        ctx.lineTo(-8, -88);
        ctx.lineTo(-32, -80);
        // Left Arm & Forearm
        ctx.lineTo(-44, -30);
        ctx.lineTo(-50, 15);
        ctx.lineTo(-44, 20);
        ctx.lineTo(-38, -25);
        // Left Torso & Waist
        ctx.lineTo(-24, -50);
        ctx.lineTo(-26, -10);
        ctx.lineTo(-20, 25);
        // Left Leg
        ctx.lineTo(-22, 90);
        ctx.lineTo(-14, 138);
        ctx.lineTo(-8, 140);
        ctx.lineTo(-6, 90);
        // Inguinal fold to Right Leg
        ctx.lineTo(0, 38);
        ctx.lineTo(6, 90);
        ctx.lineTo(8, 140);
        ctx.lineTo(14, 138);
        ctx.lineTo(22, 90);
        // Right Waist & Torso
        ctx.lineTo(20, 25);
        ctx.lineTo(26, -10);
        ctx.lineTo(24, -50);
        // Right Arm & Forearm
        ctx.lineTo(38, -25);
        ctx.lineTo(44, 20);
        ctx.lineTo(50, 15);
        ctx.lineTo(44, -30);
        ctx.lineTo(32, -80);
        ctx.lineTo(8, -88);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Viscera Illumination
        // Brain
        ctx.fillStyle = "rgba(244, 114, 182, 0.6)";
        ctx.beginPath();
        ctx.ellipse(0, -120, 14, 12, 0, 0, Math.PI * 2);
        ctx.fill();

        // Lungs
        ctx.fillStyle = "rgba(56, 189, 248, 0.4)";
        ctx.beginPath();
        ctx.ellipse(-12, -45, 9, 18, -0.15, 0, Math.PI * 2);
        ctx.ellipse(12, -45, 9, 18, 0.15, 0, Math.PI * 2);
        ctx.fill();

        // Beating Heart in Torso
        var hBeat = Math.sin(Date.now() / 160) * 2.5;
        ctx.fillStyle = "rgba(239, 68, 68, 0.85)";
        ctx.beginPath();
        ctx.arc(-3, -42, 8 + hBeat, 0, Math.PI * 2);
        ctx.fill();

        // Stomach & Liver
        ctx.fillStyle = "rgba(245, 158, 11, 0.65)";
        ctx.beginPath();
        ctx.ellipse(7, -18, 11, 8, 0.2, 0, Math.PI * 2);
        ctx.fill();

        // Intestinal Loops
        ctx.strokeStyle = "rgba(234, 179, 8, 0.6)";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-10, 5); ctx.bezierCurveTo(-5, 15, 5, 0, 10, 10);
        ctx.bezierCurveTo(5, 20, -5, 20, 0, 28);
        ctx.stroke();

        // Central Vascular Tree
        ctx.strokeStyle = "rgba(239, 68, 68, 0.8)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-3, -38); ctx.lineTo(-3, 30);
        ctx.lineTo(-12, 80);
        ctx.moveTo(-3, 30); ctx.lineTo(8, 80);
        ctx.stroke();

        ctx.strokeStyle = "rgba(59, 130, 246, 0.8)";
        ctx.beginPath();
        ctx.moveTo(3, -38); ctx.lineTo(3, 30);
        ctx.lineTo(14, 80);
        ctx.moveTo(3, 30); ctx.lineTo(-6, 80);
        ctx.stroke();

        ctx.restore();
        ctx.font = "800 13px Inter, sans-serif";
        ctx.fillStyle = "#14B8A6";
        ctx.fillText("SCALE: Multicellular Organism (~1.7 m)", 16, 26);
        ctx.font = "500 11.5px Inter, sans-serif";
        ctx.fillStyle = "#94A3B8";
        ctx.fillText("Integrated 11 organ systems maintaining systemic homeostasis", 16, 44);
        return;
      }

      if (lvl === "system") {
        // ==========================================
        // 2. DOUBLE CIRCULATION & PULMONARY SYSTEM
        // ==========================================
        var time = Date.now() / 600;

        // Pulmonary capillary bed
        ctx.fillStyle = "rgba(56, 189, 248, 0.25)";
        ctx.strokeStyle = "#38BDF8";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-80, -115, 160, 48, 12);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#38BDF8";
        ctx.font = "800 11px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("PULMONARY CAPILLARY BED (LUNGS)", 0, -88);

        // Systemic capillary bed
        ctx.fillStyle = "rgba(239, 68, 68, 0.2)";
        ctx.strokeStyle = "#F87171";
        ctx.beginPath();
        ctx.roundRect(-85, 75, 170, 48, 12);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#F87171";
        ctx.fillText("SYSTEMIC CAPILLARY BEDS (TISSUES)", 0, 102);

        // Central Heart Block
        var hPulse = Math.sin(Date.now() / 150) * 3;
        ctx.fillStyle = "#881337";
        ctx.strokeStyle = "#F43F5E";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(-42, -32 + hPulse / 2, 84, 64, 14);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "850 12px Inter, sans-serif";
        ctx.fillText("CARDIAC PUMP", 0, -6);
        ctx.font = "600 9.5px Inter, sans-serif";
        ctx.fillStyle = "#FDA4AF";
        ctx.fillText("4 Chambers", 0, 12);

        // Vascular Circuits
        // Pulmonary Artery (Deox to lungs)
        ctx.strokeStyle = "#3B82F6";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-20, -32); ctx.lineTo(-20, -67); ctx.stroke();

        // Pulmonary Vein (Ox to heart)
        ctx.strokeStyle = "#EF4444";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(20, -67); ctx.lineTo(20, -32); ctx.stroke();

        // Systemic Aorta (Ox to body)
        ctx.beginPath();
        ctx.moveTo(20, 32); ctx.lineTo(20, 75); ctx.stroke();

        // Vena Cava (Deox to heart)
        ctx.strokeStyle = "#3B82F6";
        ctx.beginPath();
        ctx.moveTo(-20, 75); ctx.lineTo(-20, 32); ctx.stroke();

        // Animated blood particles
        for (var p = 0; p < 8; p++) {
          var prog = (time + p / 8) % 1;
          // Deoxygenated blue flow
          var yBlue = -32 - prog * 35;
          ctx.fillStyle = "#60A5FA";
          ctx.beginPath(); ctx.arc(-20, yBlue, 3.5, 0, Math.PI * 2); ctx.fill();

          // Oxygenated red flow
          var yRed = 32 + prog * 43;
          ctx.fillStyle = "#F87171";
          ctx.beginPath(); ctx.arc(20, yRed, 3.5, 0, Math.PI * 2); ctx.fill();
        }

        ctx.restore();
        ctx.textAlign = "left";
        ctx.font = "800 13px Inter, sans-serif";
        ctx.fillStyle = "#38BDF8";
        ctx.fillText("SCALE: Organ System (~0.5 m)", 16, 26);
        ctx.font = "500 11.5px Inter, sans-serif";
        ctx.fillStyle = "#94A3B8";
        ctx.fillText("High-pressure Systemic & Low-pressure Pulmonary circuits", 16, 44);
        return;
      }

      if (lvl === "organ") {
        // ==========================================
        // 3. 4-CHAMBERED CARDIAC ANATOMY
        // ==========================================
        var hBeat3 = Math.sin(Date.now() / 140) * 3.5;
        ctx.scale(1 + hBeat3 * 0.015, 1 + hBeat3 * 0.015);

        // Myocardial outer wall
        ctx.fillStyle = "#991B1B";
        ctx.strokeStyle = "#EF4444";
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(0, 85);
        ctx.bezierCurveTo(-90, 40, -110, -50, -40, -60);
        ctx.bezierCurveTo(-20, -60, -5, -45, 0, -35);
        ctx.bezierCurveTo(5, -45, 20, -60, 40, -60);
        ctx.bezierCurveTo(110, -50, 90, 40, 0, 85);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Aorta Arch (Red)
        ctx.fillStyle = "#DC2626";
        ctx.fillRect(-12, -108, 24, 52);
        ctx.fillRect(-22, -114, 8, 14);
        ctx.fillRect(-6, -118, 8, 18);
        ctx.fillRect(10, -114, 8, 14);

        // Superior Vena Cava (Blue)
        ctx.fillStyle = "#2563EB";
        ctx.fillRect(-52, -100, 20, 48);

        // Pulmonary Artery
        ctx.fillStyle = "#1D4ED8";
        ctx.fillRect(32, -96, 18, 44);

        // Interventricular Septum
        ctx.fillStyle = "#7F1D1D";
        ctx.fillRect(-6, -20, 12, 95);

        // Atrioventricular Valves
        var valveOpen = Math.sin(Date.now() / 140) > 0;
        ctx.strokeStyle = "#FEF08A";
        ctx.lineWidth = 3;
        // Tricuspid
        ctx.beginPath();
        if (valveOpen) {
          ctx.moveTo(-45, -5); ctx.lineTo(-35, 10);
        } else {
          ctx.moveTo(-50, 0); ctx.lineTo(-25, 0);
        }
        ctx.stroke();
        // Bicuspid (Mitral)
        ctx.beginPath();
        if (valveOpen) {
          ctx.moveTo(45, -5); ctx.lineTo(35, 10);
        } else {
          ctx.moveTo(50, 0); ctx.lineTo(25, 0);
        }
        ctx.stroke();

        // Chamber labels
        ctx.font = "800 11px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = "#93C5FD"; ctx.fillText("RA", -45, -24);
        ctx.fillStyle = "#BFDBFE"; ctx.fillText("RV", -45, 45);
        ctx.fillStyle = "#FCA5A5"; ctx.fillText("LA", 45, -24);
        ctx.fillStyle = "#FECACA"; ctx.fillText("LV", 45, 45);

        ctx.restore();
        ctx.textAlign = "left";
        ctx.font = "800 13px Inter, sans-serif";
        ctx.fillStyle = "#EF4444";
        ctx.fillText("SCALE: Organ - Human Heart (~12 cm)", 16, 26);
        ctx.font = "500 11.5px Inter, sans-serif";
        ctx.fillStyle = "#94A3B8";
        ctx.fillText("Synchronous AV valves, thick muscular LV wall (~15 mm)", 16, 44);
        return;
      }

      if (lvl === "tissue") {
        // ==========================================
        // 4. CARDIAC MUSCLE TISSUE (STRIATED)
        // ==========================================
        // 4 Branching muscle fibers
        for (var row = -2; row <= 2; row++) {
          var yPos = row * 38;
          var fibGrad = ctx.createLinearGradient(-130, yPos, 130, yPos);
          fibGrad.addColorStop(0, "#991B1B");
          fibGrad.addColorStop(0.5, "#DC2626");
          fibGrad.addColorStop(1, "#991B1B");

          ctx.fillStyle = fibGrad;
          ctx.beginPath();
          ctx.roundRect(-135, yPos - 14, 270, 28, 6);
          ctx.fill();

          // Cross-striations (A-bands & I-bands)
          ctx.strokeStyle = "rgba(254, 202, 202, 0.4)";
          ctx.lineWidth = 2;
          for (var s = -125; s <= 125; s += 8) {
            ctx.beginPath();
            ctx.moveTo(s, yPos - 14);
            ctx.lineTo(s, yPos + 14);
            ctx.stroke();
          }

          // Oval Centered Nucleus
          ctx.fillStyle = "#1E1B4B";
          ctx.strokeStyle = "#818CF8";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.ellipse(-20 + (row % 2) * 50, yPos, 14, 7, 0, 0, Math.PI * 2);
          ctx.fill(); ctx.stroke();

          // Intercalated Discs (Dark vertical zig-zags)
          ctx.strokeStyle = "#450A0A";
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          var discX = 40 - (row % 2) * 80;
          ctx.moveTo(discX, yPos - 14);
          ctx.lineTo(discX + 4, yPos - 5);
          ctx.lineTo(discX - 3, yPos + 5);
          ctx.lineTo(discX + 2, yPos + 14);
          ctx.stroke();

          // Gap junctions glow
          ctx.fillStyle = "#FDE047";
          ctx.beginPath(); ctx.arc(discX + 1, yPos, 2.5, 0, Math.PI * 2); ctx.fill();
        }

        // Branching connection
        ctx.fillStyle = "#DC2626";
        ctx.beginPath();
        ctx.moveTo(-40, -24); ctx.lineTo(-10, 14); ctx.lineTo(10, 14); ctx.lineTo(-20, -24);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
        ctx.textAlign = "left";
        ctx.font = "800 13px Inter, sans-serif";
        ctx.fillStyle = "#F43F5E";
        ctx.fillText("SCALE: Tissue - Cardiac Myocardium (~200 \u00b5m)", 16, 26);
        ctx.font = "500 11.5px Inter, sans-serif";
        ctx.fillStyle = "#94A3B8";
        ctx.fillText("Branching fibers, intercalated discs with electrical gap junctions", 16, 44);
        return;
      }

      if (lvl === "cell") {
        // ==========================================
        // 5. CARDIOMYOCYTE (SINGLE CELLULAR SCALE)
        // ==========================================
        var cellW = 240;
        var cellH = 100;

        // Plasma membrane (Sarcolemma)
        ctx.fillStyle = "rgba(185, 28, 28, 0.4)";
        ctx.strokeStyle = "#F87171";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(-cellW / 2, -cellH / 2, cellW, cellH, 18);
        ctx.fill(); ctx.stroke();

        // T-Tubule invaginations
        ctx.strokeStyle = "#38BDF8";
        ctx.lineWidth = 2.5;
        for (var tx = -90; tx <= 90; tx += 45) {
          ctx.beginPath();
          ctx.moveTo(tx, -cellH / 2); ctx.lineTo(tx, -cellH / 2 + 20);
          ctx.moveTo(tx, cellH / 2); ctx.lineTo(tx, cellH / 2 - 20);
          ctx.stroke();
        }

        // Sarcomere bundles (Myofibrils)
        ctx.fillStyle = "rgba(220, 38, 38, 0.7)";
        ctx.fillRect(-105, -16, 210, 32);

        // Z-Discs
        ctx.strokeStyle = "#FEF08A";
        ctx.lineWidth = 2.5;
        for (var zx = -95; zx <= 95; zx += 38) {
          ctx.beginPath();
          ctx.moveTo(zx, -16); ctx.lineTo(zx, 16);
          ctx.stroke();
        }

        // Large Nucleus
        ctx.fillStyle = "#312E81";
        ctx.strokeStyle = "#A5B4FC";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, -28, 26, 12, 0, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "700 9px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("NUCLEUS", 0, -25);

        // Abundant Mitochondria (Dense ATP synthesis)
        for (var m = 0; m < 5; m++) {
          var mx = -75 + m * 38;
          ctx.fillStyle = "#D97706";
          ctx.beginPath();
          ctx.ellipse(mx, 32, 10, 6, 0.2, 0, Math.PI * 2);
          ctx.fill();
        }

        // Calcium release sparks (Sarcoplasmic Reticulum)
        var spark = (Date.now() / 200) % 5;
        ctx.fillStyle = "#38BDF8";
        for (var s = 0; s < 4; s++) {
          ctx.beginPath();
          ctx.arc(-60 + s * 40, (s % 2 === 0 ? -12 : 12), 2 + (spark % 2), 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
        ctx.textAlign = "left";
        ctx.font = "800 13px Inter, sans-serif";
        ctx.fillStyle = "#F59E0B";
        ctx.fillText("SCALE: Cellular - Cardiomyocyte (~20 \u00b5m)", 16, 26);
        ctx.font = "500 11.5px Inter, sans-serif";
        ctx.fillStyle = "#94A3B8";
        ctx.fillText("40% cellular volume mitochondria, T-tubules, sarcoplasmic reticulum", 16, 44);
        return;
      }

      ctx.restore();
    }

    function loop() {
      draw();
      activeAnimFrames["ch1"] = requestAnimationFrame(loop);
    }
    loop();
  }

  // -----------------------------------------------------------------------
  // CHAPTER 2 VISUAL ENGINE: ANATOMICAL GI TRACT & TRUE PERISTALTIC PATH
  // -----------------------------------------------------------------------
  function initChapter2Visuals() {
    var canvasDigest = document.getElementById("canvas-m3-digestive-viewer");
    var canvasVillus = document.getElementById("canvas-m3-villus-viewer");

    // 28-Point Anatomical GI Tract Coordinates (Waypoints)
    var giPath = [
      [0, -118],   // 0: Oral Cavity (Mouth)
      [0, -102],   // 1: Pharynx
      [0, -80],    // 2: Upper Esophagus
      [-1, -55],   // 3: Mid Esophagus
      [-2, -38],   // 4: Lower Esophageal Sphincter (Cardia)
      [-18, -44],  // 5: Gastric Fundus (arches up & left)
      [-38, -32],  // 6: Greater Curvature Upper
      [-46, -10],  // 7: Greater Curvature Mid
      [-42, 14],   // 8: Greater Curvature Lower
      [-24, 26],   // 9: Gastric Antrum
      [-4, 22],    // 10: Pyloric Canal
      [14, 16],    // 11: Pyloric Sphincter
      [28, 16],    // 12: Duodenal Bulb
      [42, 28],    // 13: Descending Duodenum (C-loop wraps pancreas)
      [36, 46],    // 14: Horizontal Duodenum
      [18, 48],    // 15: Ascending Duodenum
      [2, 44],     // 16: Duodenojejunal Flexure
      [-18, 54],   // 17: Jejunum Loop 1
      [16, 62],    // 18: Jejunum Loop 2
      [-16, 72],   // 19: Ileum Loop 1
      [14, 78],    // 20: Ileum Loop 2
      [32, 86],    // 21: Terminal Ileum
      [44, 84],    // 22: Ileocaecal Valve & Caecum
      [44, 38],    // 23: Ascending Colon
      [38, 14],    // 24: Hepatic Flexure (right colic)
      [10, 8],     // 25: Transverse Colon (mid)
      [-22, 10],   // 26: Transverse Colon (left)
      [-42, 16],   // 27: Splenic Flexure (left colic)
      [-44, 58],   // 28: Descending Colon
      [-38, 92],   // 29: Sigmoid Colon
      [-16, 108],  // 30: Rectum
      [0, 122]     // 31: Anal Canal
    ];

    function getGIPoint(progress) {
      var total = giPath.length - 1;
      var p = Math.max(0, Math.min(0.999, progress)) * total;
      var idx = Math.floor(p);
      var frac = p - idx;
      var p0 = giPath[idx];
      var p1 = giPath[idx + 1] || p0;
      return [
        p0[0] + (p1[0] - p0[0]) * frac,
        p0[1] + (p1[1] - p0[1]) * frac
      ];
    }

    if (canvasDigest) {
      var ctxD = canvasDigest.getContext("2d");
      function drawDigest() {
        ctxD.clearRect(0, 0, canvasDigest.width, canvasDigest.height);
        var w = canvasDigest.width, h = canvasDigest.height;
        var cx = w / 2, cy = h / 2;

        var bg = ctxD.createRadialGradient(cx, cy, 15, cx, cy, w);
        bg.addColorStop(0, "#0F172A"); bg.addColorStop(1, "#020617");
        ctxD.fillStyle = bg; ctxD.fillRect(0, 0, w, h);

        ctxD.save();
        ctxD.translate(cx, cy);
        if (window.M3State.digestiveRotating) window.M3State.digestiveAngle += 0.008;
        ctxD.rotate(window.M3State.digestiveAngle);

        var activeOrg = window.M3State.digestiveActiveOrgan;

        // -------------------------------------------------------------
        // 1. ANATOMICAL ACCESSORY ORGANS: LIVER, GALLBLADDER, PANCREAS
        // -------------------------------------------------------------
        // Liver (Large reddish-brown wedge on right)
        var isLiverActive = (activeOrg === "liver_panc");
        ctxD.fillStyle = isLiverActive ? "rgba(220, 38, 38, 0.9)" : "rgba(185, 28, 28, 0.55)";
        ctxD.strokeStyle = isLiverActive ? "#F87171" : "#991B1B";
        ctxD.lineWidth = isLiverActive ? 3 : 1.5;
        ctxD.beginPath();
        ctxD.moveTo(12, -48);
        ctxD.bezierCurveTo(35, -55, 68, -40, 68, -15);
        ctxD.bezierCurveTo(68, 5, 45, 10, 18, 5);
        ctxD.bezierCurveTo(8, -10, 8, -35, 12, -48);
        ctxD.closePath();
        ctxD.fill(); ctxD.stroke();

        // Gallbladder (Green pear tucked under liver)
        ctxD.fillStyle = "#15803D";
        ctxD.beginPath();
        ctxD.ellipse(38, -2, 7, 12, 0.4, 0, Math.PI * 2);
        ctxD.fill();

        // Pancreas (Yellow lobulated gland nestled in duodenal C-loop)
        ctxD.fillStyle = isLiverActive ? "#FDE047" : "rgba(250, 204, 21, 0.65)";
        ctxD.strokeStyle = "#EAB308";
        ctxD.lineWidth = 1.5;
        ctxD.beginPath();
        ctxD.ellipse(18, 32, 20, 8, -0.15, 0, Math.PI * 2);
        ctxD.fill(); ctxD.stroke();

        // -------------------------------------------------------------
        // 2. ESOPHAGUS (CONDUIT TUBE)
        // -------------------------------------------------------------
        var isEsophActive = (activeOrg === "oesophagus");
        ctxD.strokeStyle = isEsophActive ? "#38BDF8" : "rgba(148, 163, 184, 0.5)";
        ctxD.lineWidth = isEsophActive ? 12 : 8;
        ctxD.lineCap = "round";
        ctxD.beginPath();
        ctxD.moveTo(0, -118);
        ctxD.lineTo(0, -38);
        ctxD.stroke();
        // Inner lumen
        ctxD.strokeStyle = isEsophActive ? "#0284C7" : "rgba(71, 85, 105, 0.6)";
        ctxD.lineWidth = 3;
        ctxD.beginPath(); ctxD.moveTo(0, -118); ctxD.lineTo(0, -38); ctxD.stroke();

        // -------------------------------------------------------------
        // 3. J-SHAPED STOMACH (FUNDUS, BODY, GREATER/LESSER CURVES, PYLORUS)
        // -------------------------------------------------------------
        var isStomActive = (activeOrg === "stomach");
        ctxD.fillStyle = isStomActive ? "rgba(234, 88, 12, 0.85)" : "rgba(194, 65, 12, 0.5)";
        ctxD.strokeStyle = isStomActive ? "#FB923C" : "#EA580C";
        ctxD.lineWidth = isStomActive ? 3.5 : 2;
        ctxD.beginPath();
        // Enter at Cardia
        ctxD.moveTo(-2, -38);
        // Fundus arching up left
        ctxD.bezierCurveTo(-15, -50, -32, -48, -40, -34);
        // Greater curvature sweeping down & around
        ctxD.bezierCurveTo(-52, -15, -50, 16, -34, 28);
        // Antrum & lower curvature
        ctxD.bezierCurveTo(-20, 36, 0, 30, 14, 18);
        // Pylorus
        ctxD.lineTo(16, 12);
        // Lesser curvature returning up to Cardia
        ctxD.bezierCurveTo(4, 8, -6, -8, -2, -38);
        ctxD.closePath();
        ctxD.fill(); ctxD.stroke();

        // Gastric Rugae Folds inside stomach
        ctxD.strokeStyle = isStomActive ? "rgba(254, 215, 170, 0.7)" : "rgba(254, 215, 170, 0.3)";
        ctxD.lineWidth = 1.5;
        ctxD.beginPath();
        ctxD.moveTo(-32, -22); ctxD.quadraticCurveTo(-38, 2, -26, 18);
        ctxD.moveTo(-22, -28); ctxD.quadraticCurveTo(-24, 0, -14, 16);
        ctxD.moveTo(-10, -22); ctxD.quadraticCurveTo(-12, -4, -4, 10);
        ctxD.stroke();

        // -------------------------------------------------------------
        // 4. DUODENUM (C-SHAPED LOOP) & SMALL INTESTINE COILS
        // -------------------------------------------------------------
        var isSmallActive = (activeOrg === "small_int");
        ctxD.strokeStyle = isSmallActive ? "#10B981" : "rgba(16, 185, 129, 0.55)";
        ctxD.lineWidth = isSmallActive ? 9 : 6;
        ctxD.lineCap = "round";
        ctxD.lineJoin = "round";

        // Duodenum C-loop
        ctxD.beginPath();
        ctxD.moveTo(14, 14);
        ctxD.bezierCurveTo(34, 14, 48, 26, 44, 42);
        ctxD.bezierCurveTo(40, 52, 22, 54, 4, 46);
        ctxD.stroke();

        // Jejunum & Ileum undulating coils
        ctxD.strokeStyle = isSmallActive ? "#34D399" : "rgba(52, 211, 153, 0.45)";
        ctxD.lineWidth = isSmallActive ? 7 : 5;
        ctxD.beginPath();
        ctxD.moveTo(4, 46);
        ctxD.bezierCurveTo(-18, 52, -20, 62, 0, 62);
        ctxD.bezierCurveTo(24, 62, 24, 72, 4, 72);
        ctxD.bezierCurveTo(-18, 72, -18, 82, 4, 82);
        ctxD.bezierCurveTo(24, 82, 34, 86, 42, 85);
        ctxD.stroke();

        // -------------------------------------------------------------
        // 5. LARGE INTESTINE (COLON FRAME WITH HAUSTRATIONS)
        // -------------------------------------------------------------
        var isLargeActive = (activeOrg === "large_int");
        ctxD.strokeStyle = isLargeActive ? "#A855F7" : "rgba(168, 85, 247, 0.5)";
        ctxD.lineWidth = isLargeActive ? 12 : 8;
        ctxD.beginPath();
        // Appendix & Caecum
        ctxD.moveTo(44, 98); ctxD.lineTo(44, 85);
        // Ascending Colon
        ctxD.lineTo(44, 20);
        // Hepatic Flexure & Transverse Colon
        ctxD.bezierCurveTo(40, 10, 20, 8, 0, 8);
        ctxD.bezierCurveTo(-20, 8, -40, 10, -44, 20);
        // Splenic Flexure & Descending Colon
        ctxD.lineTo(-44, 85);
        // Sigmoid Colon
        ctxD.bezierCurveTo(-44, 100, -32, 105, -16, 108);
        // Rectum & Anus
        ctxD.lineTo(0, 122);
        ctxD.stroke();

        // -------------------------------------------------------------
        // 6. TRUE ANATOMICAL FOOD BOLUS & CHYME PERISTALSIS TRAJECTORY
        // -------------------------------------------------------------
        // Multiple peristaltic boluses spaced along the tract
        var tNow = Date.now() / 3800;
        for (var b = 0; b < 3; b++) {
          var prog = (tNow + b * 0.33) % 1;
          var pt = getGIPoint(prog);

          // Color & size changes as food transforms
          var bCol = "#FACC15"; // Solid golden bolus in mouth/esophagus
          var bSize = 5.5;
          if (prog > 0.16 && prog <= 0.42) {
            // In Stomach: Chyme with acidic digestion glow
            bCol = "#FB923C";
            bSize = 7.5 + Math.sin(Date.now() / 120) * 1.5;
          } else if (prog > 0.42 && prog <= 0.74) {
            // In Small Intestine: Nutrient absorption droplets
            bCol = "#4ADE80";
            bSize = 5;
          } else if (prog > 0.74) {
            // In Colon: Solidifying waste
            bCol = "#C084FC";
            bSize = 6;
          }

          ctxD.fillStyle = bCol;
          ctxD.shadowColor = bCol;
          ctxD.shadowBlur = 10;
          ctxD.beginPath();
          ctxD.arc(pt[0], pt[1], bSize, 0, Math.PI * 2);
          ctxD.fill();
          ctxD.shadowBlur = 0;
        }

        ctxD.restore();

        // Overlay status
        ctxD.font = "800 12.5px Inter, sans-serif";
        ctxD.fillStyle = "#38BDF8";
        ctxD.fillText("ANATOMICAL DIGESTIVE TRACT", 14, 24);
        ctxD.font = "500 11px Inter, sans-serif";
        ctxD.fillStyle = "#94A3B8";
        ctxD.fillText("True J-stomach curvature, C-duodenum, coiled ileum & haustrated colon", 14, 40);
      }
      function loopD() {
        drawDigest();
        activeAnimFrames["ch2_d"] = requestAnimationFrame(loopD);
      }
      loopD();
    }

    if (canvasVillus) {
      var ctxV = canvasVillus.getContext("2d");
      function drawVillus() {
        ctxV.clearRect(0, 0, canvasVillus.width, canvasVillus.height);
        var w = canvasVillus.width, h = canvasVillus.height;
        var cx = w / 2, cy = h / 2;

        var bg = ctxV.createRadialGradient(cx, cy, 10, cx, cy, w);
        bg.addColorStop(0, "#1E1B4B"); bg.addColorStop(1, "#09090B");
        ctxV.fillStyle = bg; ctxV.fillRect(0, 0, w, h);

        ctxV.save();
        ctxV.translate(cx, cy);
        if (window.M3State.villusRotating) window.M3State.villusAngle += 0.008;
        ctxV.rotate(window.M3State.villusAngle);

        // Villus Finger Shape
        ctxV.fillStyle = "rgba(244, 114, 182, 0.25)";
        ctxV.strokeStyle = "#F472B6";
        ctxV.lineWidth = 3;
        ctxV.beginPath();
        ctxV.moveTo(-50, 100);
        ctxV.lineTo(-45, -50);
        ctxV.arc(0, -50, 45, Math.PI, 0);
        ctxV.lineTo(50, 100);
        ctxV.fill(); ctxV.stroke();

        // Central Lacteal (Lymphatic - Absorbs Fatty Acids / Chylomicrons)
        ctxV.fillStyle = "rgba(254, 240, 138, 0.7)";
        ctxV.strokeStyle = "#FACC15";
        ctxV.lineWidth = 2;
        ctxV.beginPath();
        ctxV.roundRect(-10, -50, 20, 150, 8);
        ctxV.fill(); ctxV.stroke();

        // Blood Capillary Loop (Absorbs Glucose & Amino Acids)
        ctxV.strokeStyle = "#EF4444";
        ctxV.lineWidth = 3;
        ctxV.beginPath();
        ctxV.moveTo(-25, 100); ctxV.lineTo(-25, -40);
        ctxV.bezierCurveTo(-25, -60, 25, -60, 25, -40);
        ctxV.lineTo(25, 100);
        ctxV.stroke();

        ctxV.restore();
      }
      function loopV() {
        drawVillus();
        activeAnimFrames["ch2_v"] = requestAnimationFrame(loopV);
      }
      loopV();
    }
  }

  // -----------------------------------------------------------------------
  // CHAPTER 3 VISUAL ENGINE: RESPIRATORY MECHANICS & ALVEOLAR DIFFUSION
  // -----------------------------------------------------------------------
  function initChapter3Visuals() {
    var canvasResp = document.getElementById("canvas-m3-resp-viewer") || document.getElementById("canvas-m3-respiratory-viewer");
    var canvasAlv = document.getElementById("canvas-m3-alveolus-viewer");

    if (canvasResp) {
      var ctxR = canvasResp.getContext("2d");
      function drawResp() {
        ctxR.clearRect(0, 0, canvasResp.width, canvasResp.height);
        var w = canvasResp.width, h = canvasResp.height;
        var cx = w / 2, cy = h / 2;

        var bg = ctxR.createRadialGradient(cx, cy, 10, cx, cy, w);
        bg.addColorStop(0, "#082F49"); bg.addColorStop(1, "#020617");
        ctxR.fillStyle = bg; ctxR.fillRect(0, 0, w, h);

        ctxR.save();
        ctxR.translate(cx, cy);
        if (window.M3State.respRotating) window.M3State.respAngle += 0.008;
        ctxR.rotate(window.M3State.respAngle);

        var phase = window.M3State.breathPhase;
        var lungExpansion = (phase === "inhale") ? 14 : ((phase === "exhale") ? -10 : 0);

        // Trachea with Cartilaginous Rings
        ctxR.fillStyle = "rgba(14, 165, 233, 0.4)";
        ctxR.fillRect(-12, -115, 24, 55);
        ctxR.strokeStyle = "#38BDF8";
        ctxR.lineWidth = 2;
        for (var ty = -110; ty <= -65; ty += 10) {
          ctxR.beginPath(); ctxR.moveTo(-12, ty); ctxR.lineTo(12, ty); ctxR.stroke();
        }

        // Left and Right Bronchi
        ctxR.beginPath();
        ctxR.moveTo(-10, -60); ctxR.lineTo(-35, -35);
        ctxR.moveTo(10, -60); ctxR.lineTo(35, -35);
        ctxR.stroke();

        // Lungs
        ctxR.fillStyle = (phase === "inhale") ? "rgba(56, 189, 248, 0.65)" : "rgba(14, 116, 144, 0.5)";
        ctxR.strokeStyle = "#38BDF8";
        ctxR.lineWidth = 3;
        // Left lung
        ctxR.beginPath();
        ctxR.ellipse(-48, 10, 32 + lungExpansion, 52 + lungExpansion / 2, 0.1, 0, Math.PI * 2);
        ctxR.fill(); ctxR.stroke();
        // Right lung
        ctxR.beginPath();
        ctxR.ellipse(48, 10, 32 + lungExpansion, 52 + lungExpansion / 2, -0.1, 0, Math.PI * 2);
        ctxR.fill(); ctxR.stroke();

        // Diaphragm (Flattens on inhale, domes on exhale)
        ctxR.strokeStyle = "#F59E0B";
        ctxR.lineWidth = 5;
        ctxR.beginPath();
        if (phase === "inhale") {
          ctxR.moveTo(-75, 82); ctxR.quadraticCurveTo(0, 85, 75, 82); // Flattened
        } else {
          ctxR.moveTo(-75, 90); ctxR.quadraticCurveTo(0, 52, 75, 90); // Domed upwards
        }
        ctxR.stroke();

        ctxR.restore();
      }
      function loopR() {
        drawResp();
        activeAnimFrames["ch3_r"] = requestAnimationFrame(loopR);
      }
      loopR();
    }

    if (canvasAlv) {
      var ctxA = canvasAlv.getContext("2d");
      function drawAlv() {
        ctxA.clearRect(0, 0, canvasAlv.width, canvasAlv.height);
        var w = canvasAlv.width, h = canvasAlv.height;
        var cx = w / 2, cy = h / 2;

        var bg = ctxA.createRadialGradient(cx, cy, 10, cx, cy, w);
        bg.addColorStop(0, "#082F49"); bg.addColorStop(1, "#020617");
        ctxA.fillStyle = bg; ctxA.fillRect(0, 0, w, h);

        ctxA.save();
        ctxA.translate(cx, cy);
        if (window.M3State.alvRotating) window.M3State.alvAngle += 0.008;
        ctxA.rotate(window.M3State.alvAngle);

        // Alveolar Sac
        ctxA.fillStyle = "rgba(56, 189, 248, 0.25)";
        ctxA.strokeStyle = "#38BDF8";
        ctxA.lineWidth = 3;
        ctxA.beginPath(); ctxA.arc(0, -35, 60, 0, Math.PI * 2); ctxA.fill(); ctxA.stroke();

        // Capillary Wall
        ctxA.strokeStyle = "#EF4444";
        ctxA.lineWidth = 4;
        ctxA.beginPath();
        ctxA.arc(0, -35, 75, 0.3, Math.PI - 0.3);
        ctxA.stroke();

        // Diffusion Particles (O2 into blood, CO2 into alveolus)
        var t = (Date.now() / 300) % 5;
        // O2 (Blue -> Red into capillary)
        ctxA.fillStyle = "#38BDF8";
        ctxA.beginPath(); ctxA.arc(-15 + t * 4, 15 + t * 4, 4, 0, Math.PI * 2); ctxA.fill();
        // CO2 (Green into alveolus)
        ctxA.fillStyle = "#4ADE80";
        ctxA.beginPath(); ctxA.arc(25 - t * 4, 30 - t * 6, 4, 0, Math.PI * 2); ctxA.fill();

        ctxA.restore();
      }
      function loopA() {
        drawAlv();
        activeAnimFrames["ch3_a"] = requestAnimationFrame(loopA);
      }
      loopA();
    }
  }

  // -----------------------------------------------------------------------
  // CHAPTER 4 VISUAL ENGINE: AUTHENTIC ANATOMICAL HUMAN HEART & LIVE ECG
  // -----------------------------------------------------------------------
  function initChapter4Visuals() {
    var canvasHeart = document.getElementById("canvas-m3-heart-viewer");
    var canvasEcg = document.getElementById("canvas-m3-ecg");

    if (canvasHeart) {
      var ctxH = canvasHeart.getContext("2d");
      function drawH() {
        ctxH.clearRect(0, 0, canvasHeart.width, canvasHeart.height);
        var w = canvasHeart.width, h = canvasHeart.height;
        var cx = w / 2, cy = h / 2;

        var bg = ctxH.createRadialGradient(cx, cy, 20, cx, cy, Math.max(w, h));
        bg.addColorStop(0, "#1F0808"); bg.addColorStop(1, "#050202");
        ctxH.fillStyle = bg; ctxH.fillRect(0, 0, w, h);

        ctxH.save();
        ctxH.translate(cx, cy - 8);
        if (window.M3State.heartRotating) window.M3State.heartAngle += 0.008;
        ctxH.rotate(window.M3State.heartAngle);

        var speedMult = (window.M3State.cardiacState === "slow") ? 0.5 : ((window.M3State.cardiacState === "paused") ? 0 : 1);
        var timeVal = Date.now() * speedMult / 140;

        // Two-phase cardiac cycle: Atrial systole then Ventricular systole
        var ventSystole = Math.sin(timeVal) > 0.2;
        var beatScale = Math.sin(timeVal) * 3;
        var apexTilt = ventSystole ? -2 : 0; // Physiological ventricular wringing motion

        // =============================================================
        // 1. THE GREAT ARTERIAL & VENOUS TRUNKS
        // =============================================================
        // Superior Vena Cava (SVC) - Royal Blue on Upper Right
        ctxH.fillStyle = "#1E40AF";
        ctxH.strokeStyle = "#3B82F6";
        ctxH.lineWidth = 2;
        ctxH.beginPath();
        ctxH.roundRect(28, -112, 22, 62, [6, 6, 0, 0]);
        ctxH.fill(); ctxH.stroke();

        // Inferior Vena Cava (IVC) peeking below RA
        ctxH.fillStyle = "#1E3A8A";
        ctxH.fillRect(36, 42, 18, 30);

        // Pulmonary Artery Branches (Left & Right)
        ctxH.fillStyle = "#1D4ED8";
        ctxH.beginPath();
        ctxH.ellipse(-42, -62, 14, 9, -0.3, 0, Math.PI * 2);
        ctxH.fill();

        // AORTIC ARCH (Ascending Aorta arching up and over)
        var aoGrad = ctxH.createLinearGradient(-15, -120, 15, -40);
        aoGrad.addColorStop(0, "#B91C1C");
        aoGrad.addColorStop(0.5, "#EF4444");
        aoGrad.addColorStop(1, "#991B1B");
        ctxH.fillStyle = aoGrad;
        ctxH.strokeStyle = "#FCA5A5";
        ctxH.lineWidth = 2.5;

        // Arch curve
        ctxH.beginPath();
        ctxH.moveTo(10, -50);
        ctxH.bezierCurveTo(15, -92, -5, -118, -32, -108);
        ctxH.bezierCurveTo(-52, -100, -48, -65, -34, -50);
        ctxH.bezierCurveTo(-26, -58, -5, -78, 10, -50);
        ctxH.closePath();
        ctxH.fill(); ctxH.stroke();

        // THREE AORTIC ARCH BRANCHES (Brachiocephalic, L. Carotid, L. Subclavian)
        ctxH.fillStyle = "#DC2626";
        ctxH.strokeStyle = "#FECACA";
        ctxH.lineWidth = 1.5;
        // 1. Brachiocephalic trunk (Right)
        ctxH.beginPath(); ctxH.roundRect(-2, -128, 10, 22, 3); ctxH.fill(); ctxH.stroke();
        // 2. Left common carotid artery (Middle)
        ctxH.beginPath(); ctxH.roundRect(-16, -132, 9, 24, 3); ctxH.fill(); ctxH.stroke();
        // 3. Left subclavian artery (Left)
        ctxH.beginPath(); ctxH.roundRect(-30, -128, 9, 20, 3); ctxH.fill(); ctxH.stroke();

        // PULMONARY TRUNK (Arising from RV, crossing anterior to aorta)
        var ptGrad = ctxH.createLinearGradient(-25, -80, 5, -35);
        ptGrad.addColorStop(0, "#1D4ED8"); ptGrad.addColorStop(1, "#2563EB");
        ctxH.fillStyle = ptGrad;
        ctxH.strokeStyle = "#60A5FA";
        ctxH.lineWidth = 2;
        ctxH.beginPath();
        ctxH.moveTo(-28, -50);
        ctxH.lineTo(-12, -88);
        ctxH.lineTo(8, -80);
        ctxH.lineTo(-4, -44);
        ctxH.closePath();
        ctxH.fill(); ctxH.stroke();

        // =============================================================
        // 2. REAL ANATOMICAL VENTRICLES & ATRIA (STERNOCOSTAL ASPECT)
        // =============================================================
        // Right Atrium & Auricle (Curved lateral border on anatomical right)
        ctxH.fillStyle = "#991B1B";
        ctxH.strokeStyle = "#EF4444";
        ctxH.lineWidth = 2.5;
        ctxH.beginPath();
        ctxH.moveTo(12, -45);
        ctxH.bezierCurveTo(45, -45, 62, -20, 58, 15);
        ctxH.bezierCurveTo(55, 38, 38, 48, 20, 44);
        ctxH.bezierCurveTo(24, 15, 20, -10, 12, -45);
        ctxH.closePath();
        ctxH.fill(); ctxH.stroke();

        // Left Auricle peeking on left
        ctxH.fillStyle = "#7F1D1D";
        ctxH.beginPath();
        ctxH.ellipse(-40, -32, 14, 10, -0.4, 0, Math.PI * 2);
        ctxH.fill(); ctxH.stroke();

        // VENTRICULAR MASS (Asymmetric, apex pointing inferiorly to the left)
        var myoGrad = ctxH.createRadialGradient(-10, 20, 10, -10, 20, 85);
        myoGrad.addColorStop(0, "#DC2626");
        myoGrad.addColorStop(0.7, "#991B1B");
        myoGrad.addColorStop(1, "#450A0A");
        ctxH.fillStyle = myoGrad;
        ctxH.strokeStyle = "#F87171";
        ctxH.lineWidth = 3;

        ctxH.beginPath();
        // Upper base line below atria
        ctxH.moveTo(-35, -28);
        ctxH.lineTo(16, -20);
        // Right ventricular border sweeping down
        ctxH.bezierCurveTo(28, 5, 26, 40, 10, 60);
        // Inferior border curving to Left Ventricle APEX
        ctxH.bezierCurveTo(-5, 75, -20, 85 + beatScale, -34 + apexTilt, 82 + beatScale);
        // Left Ventricular lateral contour arching back up
        ctxH.bezierCurveTo(-65, 55, -68, 10, -48, -18);
        ctxH.closePath();
        ctxH.fill(); ctxH.stroke();

        // =============================================================
        // 3. ANTERIOR INTERVENTRICULAR SULCUS & CORONARY VESSELS
        // =============================================================
        // Subepicardial Adipose Pad (Yellowish fat in the sulcus)
        ctxH.strokeStyle = "rgba(253, 230, 138, 0.4)";
        ctxH.lineWidth = 7;
        ctxH.beginPath();
        ctxH.moveTo(-8, -20);
        ctxH.bezierCurveTo(-6, 15, -18, 50, -30, 78);
        ctxH.stroke();

        // Left Anterior Descending (LAD) Coronary Artery (Vibrant Crimson)
        ctxH.strokeStyle = "#FCA5A5";
        ctxH.lineWidth = 2.8;
        ctxH.beginPath();
        ctxH.moveTo(-8, -20);
        ctxH.bezierCurveTo(-6, 15, -18, 50, -30, 78);
        ctxH.stroke();

        // Diagonal branches of LAD supplying left ventricle
        ctxH.strokeStyle = "#F87171";
        ctxH.lineWidth = 1.6;
        ctxH.beginPath();
        ctxH.moveTo(-10, 5); ctxH.lineTo(-30, 20);
        ctxH.moveTo(-14, 28); ctxH.lineTo(-36, 42);
        ctxH.moveTo(-19, 48); ctxH.lineTo(-32, 60);
        ctxH.stroke();

        // Great Cardiac Vein (Sapphire Blue alongside LAD)
        ctxH.strokeStyle = "#60A5FA";
        ctxH.lineWidth = 2;
        ctxH.beginPath();
        ctxH.moveTo(-5, -18);
        ctxH.bezierCurveTo(-3, 16, -14, 48, -26, 75);
        ctxH.stroke();

        // Right Coronary Artery in AV groove
        ctxH.strokeStyle = "#F87171";
        ctxH.lineWidth = 2.2;
        ctxH.beginPath();
        ctxH.moveTo(16, -18); ctxH.quadraticCurveTo(34, -8, 22, 28);
        ctxH.stroke();

        // Cardiac Apex Indicator
        ctxH.fillStyle = "#FEF08A";
        ctxH.font = "800 10px Inter, sans-serif";
        ctxH.textAlign = "center";
        ctxH.fillText("Apex (LV)", -34 + apexTilt, 98 + beatScale);

        ctxH.restore();

        // Overlay status & Anatomical orientation
        ctxH.textAlign = "left";
        ctxH.font = "800 13px Inter, sans-serif";
        ctxH.fillStyle = "#EF4444";
        ctxH.fillText("ANATOMICAL HUMAN HEART (Sternocostal Aspect)", 14, 24);
        ctxH.font = "500 11px Inter, sans-serif";
        ctxH.fillStyle = "#94A3B8";
        ctxH.fillText("Aortic Arch with 3 branches, Pulmonary Trunk, LAD sulcus, LV Apex", 14, 40);
      }
      function loopH() {
        drawH();
        activeAnimFrames["ch4_h"] = requestAnimationFrame(loopH);
      }
      loopH();
    }

    if (canvasEcg) {
      var ctxE = canvasEcg.getContext("2d");
      var ecgData = [];
      for (var i = 0; i < canvasEcg.width; i++) ecgData.push(canvasEcg.height / 2);

      function drawEcg() {
        ctxE.fillStyle = "#020617";
        ctxE.fillRect(0, 0, canvasEcg.width, canvasEcg.height);

        // Medical ECG Grid
        ctxE.strokeStyle = "rgba(16, 185, 129, 0.15)";
        ctxE.lineWidth = 1;
        for (var gx = 0; gx < canvasEcg.width; gx += 20) {
          ctxE.beginPath(); ctxE.moveTo(gx, 0); ctxE.lineTo(gx, canvasEcg.height); ctxE.stroke();
        }
        for (var gy = 0; gy < canvasEcg.height; gy += 20) {
          ctxE.beginPath(); ctxE.moveTo(0, gy); ctxE.lineTo(canvasEcg.width, gy); ctxE.stroke();
        }

        var midY = canvasEcg.height / 2;
        var t = (Date.now() / 15) % 100;
        var sample = midY;
        if (t > 15 && t < 25) sample = midY - 12; // P wave
        else if (t > 38 && t < 41) sample = midY + 8; // Q wave
        else if (t >= 41 && t < 46) sample = midY - 45; // R peak
        else if (t >= 46 && t < 50) sample = midY + 18; // S wave
        else if (t > 65 && t < 80) sample = midY - 16; // T wave

        ecgData.shift();
        ecgData.push(sample);

        ctxE.strokeStyle = "#10B981";
        ctxE.lineWidth = 2.5;
        ctxE.beginPath();
        for (var x = 0; x < ecgData.length; x++) {
          if (x === 0) ctxE.moveTo(x, ecgData[x]);
          else ctxE.lineTo(x, ecgData[x]);
        }
        ctxE.stroke();
      }
      function loopE() {
        drawEcg();
        activeAnimFrames["ch4_e"] = requestAnimationFrame(loopE);
      }
      loopE();
    }
  }

  // -----------------------------------------------------------------------
  // CHAPTER 5 VISUAL ENGINE: EXCRETORY SYSTEM & NEPHRON COUNTERCURRENT
  // -----------------------------------------------------------------------
  function initChapter5Visuals() {
    var canvasExc = document.getElementById("canvas-m3-excretory-viewer");
    var canvasNeph = document.getElementById("canvas-m3-nephron-viewer");

    if (canvasExc) {
      var ctxEx = canvasExc.getContext("2d");
      function drawExc() {
        ctxEx.clearRect(0, 0, canvasExc.width, canvasExc.height);
        var w = canvasExc.width, h = canvasExc.height;
        var cx = w / 2, cy = h / 2;

        var bg = ctxEx.createRadialGradient(cx, cy, 10, cx, cy, w);
        bg.addColorStop(0, "#14251E"); bg.addColorStop(1, "#020805");
        ctxEx.fillStyle = bg; ctxEx.fillRect(0, 0, w, h);

        ctxEx.save();
        ctxEx.translate(cx, cy);
        if (window.M3State.excRotating) window.M3State.excAngle += 0.008;
        ctxEx.rotate(window.M3State.excAngle);

        // Renal Artery & Vein
        ctxEx.fillStyle = "#EF4444"; ctxEx.fillRect(-6, -80, 12, 100);
        ctxEx.fillStyle = "#3B82F6"; ctxEx.fillRect(8, -80, 12, 100);

        // Kidneys (Bean shaped)
        ctxEx.fillStyle = "#881337";
        ctxEx.strokeStyle = "#E11D48";
        ctxEx.lineWidth = 3;
        // Left
        ctxEx.beginPath(); ctxEx.ellipse(-52, -25, 18, 30, 0.2, 0, Math.PI * 2); ctxEx.fill(); ctxEx.stroke();
        // Right
        ctxEx.beginPath(); ctxEx.ellipse(52, -18, 18, 30, -0.2, 0, Math.PI * 2); ctxEx.fill(); ctxEx.stroke();

        // Ureters
        ctxEx.strokeStyle = "#FACC15";
        ctxEx.lineWidth = 3;
        ctxEx.beginPath();
        ctxEx.moveTo(-45, -10); ctxEx.quadraticCurveTo(-20, 40, -10, 75);
        ctxEx.moveTo(45, -5); ctxEx.quadraticCurveTo(20, 40, 10, 75);
        ctxEx.stroke();

        // Bladder
        ctxEx.fillStyle = "rgba(250, 204, 21, 0.35)";
        ctxEx.strokeStyle = "#FACC15";
        ctxEx.beginPath();
        ctxEx.ellipse(0, 85, 24, 18, 0, 0, Math.PI * 2);
        ctxEx.fill(); ctxEx.stroke();

        ctxEx.restore();
      }
      function loopExc() {
        drawExc();
        activeAnimFrames["ch5_ex"] = requestAnimationFrame(loopExc);
      }
      loopExc();
    }

    if (canvasNeph) {
      var ctxN = canvasNeph.getContext("2d");
      function drawNeph() {
        ctxN.clearRect(0, 0, canvasNeph.width, canvasNeph.height);
        var w = canvasNeph.width, h = canvasNeph.height;
        var cx = w / 2, cy = h / 2;

        var bg = ctxN.createRadialGradient(cx, cy, 10, cx, cy, w);
        bg.addColorStop(0, "#14251E"); bg.addColorStop(1, "#020805");
        ctxN.fillStyle = bg; ctxN.fillRect(0, 0, w, h);

        ctxN.save();
        ctxN.translate(cx, cy);
        if (window.M3State.nephRotating) window.M3State.nephAngle += 0.008;
        ctxN.rotate(window.M3State.nephAngle);

        // Bowman's Capsule & Glomerulus
        ctxN.strokeStyle = "#F59E0B"; ctxN.lineWidth = 4;
        ctxN.beginPath(); ctxN.arc(-65, -50, 24, 0.4 * Math.PI, 1.6 * Math.PI); ctxN.stroke();
        ctxN.fillStyle = "#EF4444";
        ctxN.beginPath(); ctxN.arc(-65, -50, 14, 0, Math.PI * 2); ctxN.fill();

        // PCT
        ctxN.strokeStyle = "#10B981"; ctxN.lineWidth = 5;
        ctxN.beginPath();
        ctxN.moveTo(-45, -50); ctxN.bezierCurveTo(-20, -75, -20, -20, 0, -35);
        ctxN.stroke();

        // Loop of Henle (Hairpin turn descending and ascending)
        ctxN.strokeStyle = "#38BDF8"; ctxN.lineWidth = 4;
        ctxN.beginPath();
        ctxN.moveTo(0, -35); ctxN.lineTo(0, 70);
        ctxN.arc(12, 70, 12, Math.PI, 0, true);
        ctxN.lineTo(24, -35);
        ctxN.stroke();

        // Collecting Duct
        ctxN.strokeStyle = "#FACC15"; ctxN.lineWidth = 7;
        ctxN.beginPath();
        ctxN.moveTo(65, -80); ctxN.lineTo(65, 95);
        ctxN.stroke();

        ctxN.restore();
      }
      function loopN() {
        drawNeph();
        activeAnimFrames["ch5_n"] = requestAnimationFrame(loopN);
      }
      loopN();
    }
  }

  // -----------------------------------------------------------------------
  // CHAPTER 6 VISUAL ENGINE: SKELETON, SYNOVIAL, SARCOMERE & ARM SIMULATOR
  // -----------------------------------------------------------------------
  function initChapter6Visuals() {
    var canvasSkel = document.getElementById("canvas-m3-skeleton-viewer");
    var canvasSyn = document.getElementById("canvas-m3-synovial-viewer");
    var canvasSarco = document.getElementById("canvas-m3-sarcomere-viewer");
    var canvasArm = document.getElementById("canvas-m3-arm-simulator");

    if (canvasSkel) {
      var ctxSk = canvasSkel.getContext("2d");
      function drawSk() {
        ctxSk.clearRect(0, 0, canvasSkel.width, canvasSkel.height);
        var w = canvasSkel.width, h = canvasSkel.height;
        var cx = w / 2, cy = h / 2;

        var bg = ctxSk.createRadialGradient(cx, cy, 10, cx, cy, w);
        bg.addColorStop(0, "#1E1B4B"); bg.addColorStop(1, "#020617");
        ctxSk.fillStyle = bg; ctxSk.fillRect(0, 0, w, h);

        ctxSk.save();
        ctxSk.translate(cx, cy);
        if (window.M3State.skelRotating) window.M3State.skelAngle += 0.008;
        ctxSk.rotate(window.M3State.skelAngle);

        var mode = window.M3State.skelMode;
        var axialCol = (mode === "append") ? "#475569" : "#FACC15";
        var appendCol = (mode === "axial") ? "#475569" : "#10B981";

        // Axial: Skull, Vertebral Column, Ribs
        ctxSk.fillStyle = axialCol; ctxSk.strokeStyle = axialCol; ctxSk.lineWidth = 2.5;
        // Cranium
        ctxSk.beginPath(); ctxSk.arc(0, -105, 18, 0, Math.PI * 2); ctxSk.fill();
        // Vertebral column
        ctxSk.beginPath(); ctxSk.moveTo(0, -85); ctxSk.lineTo(0, 30); ctxSk.stroke();
        // Ribcage
        for (var ry = -70; ry <= -25; ry += 11) {
          ctxSk.beginPath(); ctxSk.ellipse(0, ry, 22, 7, 0, 0, Math.PI); ctxSk.stroke();
        }

        // Appendicular: Girdles & Limbs
        ctxSk.strokeStyle = appendCol; ctxSk.lineWidth = 3.5;
        // Pectoral girdle & Arms
        ctxSk.beginPath();
        ctxSk.moveTo(-45, 10); ctxSk.lineTo(-32, -60); ctxSk.lineTo(32, -60); ctxSk.lineTo(45, 10);
        ctxSk.stroke();
        // Pelvic girdle & Legs
        ctxSk.beginPath();
        ctxSk.moveTo(-24, 30); ctxSk.lineTo(-24, 80); ctxSk.lineTo(-28, 130);
        ctxSk.moveTo(24, 30); ctxSk.lineTo(24, 80); ctxSk.lineTo(28, 130);
        ctxSk.stroke();

        ctxSk.restore();
      }
      function loopSk() {
        drawSk();
        activeAnimFrames["ch6_sk"] = requestAnimationFrame(loopSk);
      }
      loopSk();
    }

    if (canvasSyn) {
      var ctxSy = canvasSyn.getContext("2d");
      function drawSy() {
        ctxSy.clearRect(0, 0, canvasSyn.width, canvasSyn.height);
        var w = canvasSyn.width, h = canvasSyn.height;
        var cx = w / 2, cy = h / 2;

        var bg = ctxSy.createRadialGradient(cx, cy, 10, cx, cy, w);
        bg.addColorStop(0, "#1E1B4B"); bg.addColorStop(1, "#020617");
        ctxSy.fillStyle = bg; ctxSy.fillRect(0, 0, w, h);

        ctxSy.save();
        ctxSy.translate(cx, cy);
        if (window.M3State.synRotating) window.M3State.synAngle += 0.008;
        ctxSy.rotate(window.M3State.synAngle);

        // Femur & Tibia ends with Articular Cartilage
        ctxSy.fillStyle = "#E2E8F0"; ctxSy.strokeStyle = "#38BDF8"; ctxSy.lineWidth = 3;
        // Upper bone
        ctxSy.beginPath(); ctxSy.roundRect(-30, -95, 60, 75, [14, 14, 22, 22]); ctxSy.fill(); ctxSy.stroke();
        // Lower bone
        ctxSy.beginPath(); ctxSy.roundRect(-30, 20, 60, 75, [22, 22, 14, 14]); ctxSy.fill(); ctxSy.stroke();

        // Synovial Cavity & Fluid
        ctxSy.fillStyle = "rgba(56, 189, 248, 0.4)";
        ctxSy.fillRect(-26, -18, 52, 36);

        ctxSy.restore();
      }
      function loopSy() {
        drawSy();
        activeAnimFrames["ch6_sy"] = requestAnimationFrame(loopSy);
      }
      loopSy();
    }

    if (canvasSarco) {
      var ctxSc = canvasSarco.getContext("2d");
      function drawSc() {
        ctxSc.clearRect(0, 0, canvasSarco.width, canvasSarco.height);
        var w = canvasSarco.width, h = canvasSarco.height;
        var cx = w / 2, cy = h / 2;

        var bg = ctxSc.createRadialGradient(cx, cy, 10, cx, cy, w);
        bg.addColorStop(0, "#2A0808"); bg.addColorStop(1, "#050505");
        ctxSc.fillStyle = bg; ctxSc.fillRect(0, 0, w, h);

        ctxSc.save();
        ctxSc.translate(cx, cy);

        var st = window.M3State.sarcoState;
        var zOffset = (st === "contract") ? 38 : ((st === "relax") ? 75 : 55);

        // Z-Discs (Yellow vertical boundaries)
        ctxSc.strokeStyle = "#FACC15"; ctxSc.lineWidth = 5;
        ctxSc.beginPath();
        ctxSc.moveTo(-zOffset, -60); ctxSc.lineTo(-zOffset, 60);
        ctxSc.moveTo(zOffset, -60); ctxSc.lineTo(zOffset, 60);
        ctxSc.stroke();

        // Actin (Thin filaments attached to Z-discs)
        ctxSc.strokeStyle = "#F87171"; ctxSc.lineWidth = 3;
        for (var ay = -35; ay <= 35; ay += 35) {
          ctxSc.beginPath();
          ctxSc.moveTo(-zOffset, ay); ctxSc.lineTo(-zOffset + 45, ay);
          ctxSc.moveTo(zOffset, ay); ctxSc.lineTo(zOffset - 45, ay);
          ctxSc.stroke();
        }

        // Myosin (Thick filaments in center with cross-bridges)
        ctxSc.strokeStyle = "#38BDF8"; ctxSc.lineWidth = 6;
        for (var my = -18; my <= 18; my += 36) {
          ctxSc.beginPath();
          ctxSc.moveTo(-35, my); ctxSc.lineTo(35, my);
          ctxSc.stroke();
        }

        ctxSc.restore();
      }
      function loopSc() {
        drawSc();
        activeAnimFrames["ch6_sc"] = requestAnimationFrame(loopSc);
      }
      loopSc();
    }

    if (canvasArm) {
      var ctxArm = canvasArm.getContext("2d");
      function drawArm() {
        ctxArm.clearRect(0, 0, canvasArm.width, canvasArm.height);
        var w = canvasArm.width, h = canvasArm.height;
        var cx = w / 2, cy = h / 2;

        var bg = ctxArm.createRadialGradient(cx, cy, 10, cx, cy, w);
        bg.addColorStop(0, "#0F172A"); bg.addColorStop(1, "#020617");
        ctxArm.fillStyle = bg; ctxArm.fillRect(0, 0, w, h);

        ctxArm.save();
        ctxArm.translate(cx - 30, cy + 20);

        var deg = window.M3State.armAngle;
        var rad = -deg * Math.PI / 180;

        // Upper Arm (Humerus)
        ctxArm.strokeStyle = "#94A3B8"; ctxArm.lineWidth = 14; ctxArm.lineCap = "round";
        ctxArm.beginPath(); ctxArm.moveTo(0, 0); ctxArm.lineTo(0, -85); ctxArm.stroke();

        // Forearm (Radius/Ulna) hinged at elbow (0, 0)
        ctxArm.strokeStyle = "#CBD5E1"; ctxArm.lineWidth = 10;
        ctxArm.beginPath();
        ctxArm.moveTo(0, 0);
        var fx = Math.cos(rad) * 90;
        var fy = Math.sin(rad) * 90;
        ctxArm.lineTo(fx, fy);
        ctxArm.stroke();

        // Biceps (Contracts when flexed)
        var isFlex = (deg > 45);
        ctxArm.strokeStyle = isFlex ? "#EF4444" : "#64748B";
        ctxArm.lineWidth = isFlex ? 16 : 8;
        ctxArm.beginPath(); ctxArm.moveTo(6, -70); ctxArm.lineTo(fx * 0.4, fy * 0.4); ctxArm.stroke();

        ctxArm.restore();
      }
      function loopArm() {
        drawArm();
        activeAnimFrames["ch6_arm"] = requestAnimationFrame(loopArm);
      }
      loopArm();
    }
  }

  // -----------------------------------------------------------------------
  // CHAPTER 7 VISUAL ENGINE: NEURON, BRAIN, EYE & REFLEX ARC TRACER
  // -----------------------------------------------------------------------
  function initChapter7Visuals() {
    var canvasNrn = document.getElementById("canvas-m3-neuron-viewer");
    var canvasBrn = document.getElementById("canvas-m3-brain-viewer");
    var canvasEye = document.getElementById("canvas-m3-eye-viewer");
    var canvasSig = document.getElementById("canvas-m3-signal-tracer");

    if (canvasNrn) {
      var ctxN = canvasNrn.getContext("2d");
      function drawNrn() {
        ctxN.clearRect(0, 0, canvasNrn.width, canvasNrn.height);
        var w = canvasNrn.width, h = canvasNrn.height;
        var cx = w / 2, cy = h / 2;

        var bg = ctxN.createRadialGradient(cx, cy, 10, cx, cy, w);
        bg.addColorStop(0, "#1E1B4B"); bg.addColorStop(1, "#030712");
        ctxN.fillStyle = bg; ctxN.fillRect(0, 0, w, h);

        ctxN.save();
        ctxN.translate(cx, cy);
        if (window.M3State.nrnRotating) window.M3State.nrnAngle += 0.008;
        ctxN.rotate(window.M3State.nrnAngle);

        // Soma & Dendrites
        ctxN.fillStyle = "#4F46E5"; ctxN.strokeStyle = "#818CF8"; ctxN.lineWidth = 3;
        ctxN.beginPath(); ctxN.arc(-75, 0, 26, 0, Math.PI * 2); ctxN.fill(); ctxN.stroke();

        // Axon Cable
        ctxN.strokeStyle = "#A5B4FC"; ctxN.lineWidth = 4;
        ctxN.beginPath(); ctxN.moveTo(-49, 0); ctxN.lineTo(85, 0); ctxN.stroke();

        // Myelin Sheaths with Nodes of Ranvier
        ctxN.fillStyle = "#FACC15";
        for (var mx = -38; mx <= 65; mx += 26) {
          ctxN.fillRect(mx, -8, 18, 16);
        }

        // Action Potential Impulse Pulse
        if (window.M3State.nrnFired) {
          window.M3State.nrnPulseProgress += 0.03;
          if (window.M3State.nrnPulseProgress > 1) {
            window.M3State.nrnPulseProgress = 0;
            window.M3State.nrnFired = false;
          }
          var pulseX = -50 + window.M3State.nrnPulseProgress * 140;
          ctxN.fillStyle = "#38BDF8";
          ctxN.shadowColor = "#38BDF8"; ctxN.shadowBlur = 15;
          ctxN.beginPath(); ctxN.arc(pulseX, 0, 8, 0, Math.PI * 2); ctxN.fill();
          ctxN.shadowBlur = 0;
        }

        ctxN.restore();
      }
      function loopNrn() {
        drawNrn();
        activeAnimFrames["ch7_nrn"] = requestAnimationFrame(loopNrn);
      }
      loopNrn();
    }

    if (canvasBrn) {
      var ctxB = canvasBrn.getContext("2d");
      function drawBrn() {
        ctxB.clearRect(0, 0, canvasBrn.width, canvasBrn.height);
        var w = canvasBrn.width, h = canvasBrn.height;
        var cx = w / 2, cy = h / 2;

        var bg = ctxB.createRadialGradient(cx, cy, 10, cx, cy, w);
        bg.addColorStop(0, "#1E1B4B"); bg.addColorStop(1, "#030712");
        ctxB.fillStyle = bg; ctxB.fillRect(0, 0, w, h);

        ctxB.save();
        ctxB.translate(cx, cy);
        if (window.M3State.brnRotating) window.M3State.brnAngle += 0.008;
        ctxB.rotate(window.M3State.brnAngle);

        var p = window.M3State.brnPart;

        // Cerebrum (Cortex folds)
        ctxB.fillStyle = (p === "cerebrum") ? "#EC4899" : "#64748B";
        ctxB.beginPath();
        ctxB.ellipse(0, -30, 65, 45, 0, 0, Math.PI * 2);
        ctxB.fill();

        // Cerebellum
        ctxB.fillStyle = (p === "cerebellum") ? "#F59E0B" : "#475569";
        ctxB.beginPath();
        ctxB.ellipse(40, 25, 26, 18, 0.3, 0, Math.PI * 2);
        ctxB.fill();

        // Brainstem (Pons / Medulla)
        ctxB.fillStyle = (p === "stem") ? "#10B981" : "#334155";
        ctxB.fillRect(-10, 10, 22, 50);

        ctxB.restore();
      }
      function loopBrn() {
        drawBrn();
        activeAnimFrames["ch7_brn"] = requestAnimationFrame(loopBrn);
      }
      loopBrn();
    }

    if (canvasEye) {
      var ctxEy = canvasEye.getContext("2d");
      function drawEye() {
        ctxEy.clearRect(0, 0, canvasEye.width, canvasEye.height);
        var w = canvasEye.width, h = canvasEye.height;
        var cx = w / 2, cy = h / 2;

        var bg = ctxEy.createRadialGradient(cx, cy, 10, cx, cy, w);
        bg.addColorStop(0, "#1E1B4B"); bg.addColorStop(1, "#030712");
        ctxEy.fillStyle = bg; ctxEy.fillRect(0, 0, w, h);

        ctxEy.save();
        ctxEy.translate(cx, cy);
        if (window.M3State.eyeRotating) window.M3State.eyeAngle += 0.008;
        ctxEy.rotate(window.M3State.eyeAngle);

        // Sclera Eyeball
        ctxEy.fillStyle = "#F8FAFC"; ctxEy.strokeStyle = "#38BDF8"; ctxEy.lineWidth = 3;
        ctxEy.beginPath(); ctxEy.arc(0, 0, 65, 0, Math.PI * 2); ctxEy.fill(); ctxEy.stroke();

        // Retina (Yellow back wall)
        ctxEy.strokeStyle = "#FACC15"; ctxEy.lineWidth = 5;
        ctxEy.beginPath(); ctxEy.arc(0, 0, 62, -0.6 * Math.PI, 0.6 * Math.PI); ctxEy.stroke();

        // Cornea & Iris (Front left)
        ctxEy.fillStyle = "#0F766E";
        ctxEy.beginPath(); ctxEy.arc(-55, 0, 18, -Math.PI / 2, Math.PI / 2); ctxEy.fill();
        // Pupil
        ctxEy.fillStyle = "#020617";
        ctxEy.beginPath(); ctxEy.arc(-62, 0, 8, -Math.PI / 2, Math.PI / 2); ctxEy.fill();

        // Crystalline Biconvex Lens
        ctxEy.fillStyle = "rgba(56, 189, 248, 0.7)";
        ctxEy.beginPath();
        ctxEy.ellipse(-38, 0, 10, 22, 0, 0, Math.PI * 2);
        ctxEy.fill();

        ctxEy.restore();
      }
      function loopEye() {
        drawEye();
        activeAnimFrames["ch7_eye"] = requestAnimationFrame(loopEye);
      }
      loopEye();
    }

    if (canvasSig) {
      var ctxS = canvasSig.getContext("2d");
      function drawSig() {
        ctxS.clearRect(0, 0, canvasSig.width, canvasSig.height);
        var w = canvasSig.width, h = canvasSig.height;
        ctxS.fillStyle = "#020617"; ctxS.fillRect(0, 0, w, h);

        var mode = window.M3State.signalMode;

        // Path Nodes: Receptor -> Spinal Cord -> (Brain if conscious) -> Muscle Effector
        ctxS.fillStyle = "#FACC15"; ctxS.beginPath(); ctxS.arc(40, 60, 12, 0, Math.PI * 2); ctxS.fill();
        ctxS.fillStyle = "#38BDF8"; ctxS.beginPath(); ctxS.arc(150, 60, 14, 0, Math.PI * 2); ctxS.fill();
        ctxS.fillStyle = "#EF4444"; ctxS.beginPath(); ctxS.arc(260, 60, 12, 0, Math.PI * 2); ctxS.fill();

        ctxS.fillStyle = "#FFFFFF"; ctxS.font = "800 10px Inter, sans-serif";
        ctxS.fillText("Receptor", 20, 90);
        ctxS.fillText(mode === "reflex" ? "Spinal Interneuron" : "Brain Cortex", 115, 90);
        ctxS.fillText("Effector", 245, 90);

        // Animated signal photon
        var t = (Date.now() / 800) % 1;
        var px = 40 + t * 220;
        ctxS.fillStyle = "#4ADE80";
        ctxS.shadowColor = "#4ADE80"; ctxS.shadowBlur = 10;
        ctxS.beginPath(); ctxS.arc(px, 60, 6, 0, Math.PI * 2); ctxS.fill();
        ctxS.shadowBlur = 0;
      }
      function loopSig() {
        drawSig();
        activeAnimFrames["ch7_sig"] = requestAnimationFrame(loopSig);
      }
      loopSig();
    }
  }

  // -----------------------------------------------------------------------
  // CHAPTER 8 VISUAL ENGINE: ENDOCRINE MAP & LIVE GLUCOSE CURVE
  // -----------------------------------------------------------------------
  function initChapter8Visuals() {
    var canvasEndo = document.getElementById("canvas-m3-endocrine-viewer");
    var canvasGlu = document.getElementById("canvas-m3-glucose-simulator");

    if (canvasEndo) {
      var ctxEn = canvasEndo.getContext("2d");
      function drawEndo() {
        ctxEn.clearRect(0, 0, canvasEndo.width, canvasEndo.height);
        var w = canvasEndo.width, h = canvasEndo.height;
        var cx = w / 2, cy = h / 2;

        var bg = ctxEn.createRadialGradient(cx, cy, 10, cx, cy, w);
        bg.addColorStop(0, "#1E1B4B"); bg.addColorStop(1, "#030712");
        ctxEn.fillStyle = bg; ctxEn.fillRect(0, 0, w, h);

        ctxEn.save();
        ctxEn.translate(cx, cy);
        if (window.M3State.endoRotating) window.M3State.endoAngle += 0.008;
        ctxEn.rotate(window.M3State.endoAngle);

        // Body Silhouette Outline
        ctxEn.strokeStyle = "rgba(15, 118, 110, 0.4)";
        ctxEn.lineWidth = 2;
        ctxEn.beginPath(); ctxEn.arc(0, -95, 18, 0, Math.PI * 2); ctxEn.stroke();
        ctxEn.beginPath(); ctxEn.moveTo(-25, -70); ctxEn.lineTo(25, -70); ctxEn.lineTo(20, 80); ctxEn.lineTo(-20, 80); ctxEn.closePath(); ctxEn.stroke();

        // Endocrine Glands Glow
        // Pituitary
        ctxEn.fillStyle = "#F43F5E"; ctxEn.beginPath(); ctxEn.arc(0, -95, 4.5, 0, Math.PI * 2); ctxEn.fill();
        // Thyroid
        ctxEn.fillStyle = "#F59E0B"; ctxEn.beginPath(); ctxEn.arc(0, -68, 6, 0, Math.PI * 2); ctxEn.fill();
        // Adrenals
        ctxEn.fillStyle = "#EAB308";
        ctxEn.beginPath(); ctxEn.arc(-14, -10, 5, 0, Math.PI * 2); ctxEn.fill();
        ctxEn.beginPath(); ctxEn.arc(14, -10, 5, 0, Math.PI * 2); ctxEn.fill();
        // Pancreas (Islets of Langerhans)
        ctxEn.fillStyle = "#10B981"; ctxEn.beginPath(); ctxEn.arc(2, 8, 7, 0, Math.PI * 2); ctxEn.fill();

        ctxEn.restore();
      }
      function loopEndo() {
        drawEndo();
        activeAnimFrames["ch8_endo"] = requestAnimationFrame(loopEndo);
      }
      loopEndo();
    }

    if (canvasGlu) {
      var ctxG = canvasGlu.getContext("2d");
      function drawGlu() {
        ctxG.clearRect(0, 0, canvasGlu.width, canvasGlu.height);
        var w = canvasGlu.width, h = canvasGlu.height;

        ctxG.fillStyle = "#020617"; ctxG.fillRect(0, 0, w, h);

        // Homeostatic normal range band (70-110 mg/dL)
        ctxG.fillStyle = "rgba(16, 185, 129, 0.15)";
        ctxG.fillRect(0, h * 0.4, w, h * 0.25);

        // Target convergence towards 90 mg/dL normal
        var curr = window.M3State.glucoseVal;
        var tgt = window.M3State.glucoseTarget;
        window.M3State.glucoseVal += (tgt - curr) * 0.03;

        // Push into history every ~30 frames
        if (Math.random() < 0.08) {
          window.M3State.glucoseHistory.shift();
          window.M3State.glucoseHistory.push(window.M3State.glucoseVal);
        }

        // Draw Line Curve
        ctxG.strokeStyle = "#38BDF8"; ctxG.lineWidth = 3;
        ctxG.beginPath();
        var hist = window.M3State.glucoseHistory;
        var stepX = w / (hist.length - 1);
        for (var i = 0; i < hist.length; i++) {
          var py = h - ((hist[i] - 50) / 110) * h;
          if (i === 0) ctxG.moveTo(0, py);
          else ctxG.lineTo(i * stepX, py);
        }
        ctxG.stroke();

        // Current Value label
        ctxG.fillStyle = "#FFFFFF"; ctxG.font = "800 12px Inter, sans-serif";
        ctxG.fillText("Blood Glucose: " + Math.round(window.M3State.glucoseVal) + " mg/dL", 14, 24);
      }
      function loopGlu() {
        drawGlu();
        activeAnimFrames["ch8_glu"] = requestAnimationFrame(loopGlu);
      }
      loopGlu();
    }
  }

  // -----------------------------------------------------------------------
  // UNIVERSAL DELEGATED CLICK LISTENER ON `document` (ATTACHED ONCE)
  // -----------------------------------------------------------------------
  if (!window._neetM3UniversalClickAttached) {
    window._neetM3UniversalClickAttached = true;

    document.addEventListener("click", function(e) {
      // -------------------------------------------------------------------
      // 1. CHAPTER 1: HIERARCHY CONCEPT BUILDER
      // -------------------------------------------------------------------
      var hierBankBtn = e.target.closest(".btn-m3-tier-item");
      if (hierBankBtn) {
        var tier = hierBankBtn.getAttribute("data-tier");
        if (tier && window.M3State.hierarchyChain.indexOf(tier) === -1) {
          window.M3State.hierarchyChain.push(tier);
          updateHierarchyUI();
          var fb = document.getElementById("m3-hierarchy-feedback");
          if (fb) fb.innerHTML = "";
        }
        return;
      }

      var chainItem = e.target.closest(".m3-chain-item");
      if (chainItem) {
        var rTier = chainItem.getAttribute("data-tier");
        window.M3State.hierarchyChain = window.M3State.hierarchyChain.filter(function(x) { return x !== rTier; });
        updateHierarchyUI();
        var fb2 = document.getElementById("m3-hierarchy-feedback");
        if (fb2) fb2.innerHTML = "";
        return;
      }

      var valHierBtn = e.target.closest("#btn-validate-m3-hierarchy");
      if (valHierBtn) {
        var fbBox = document.getElementById("m3-hierarchy-feedback");
        if (!fbBox) return;

        var expected = ["Cell", "Tissue", "Organ", "Organ System", "Organism"];
        var userSeq = window.M3State.hierarchyChain;

        if (userSeq.length < expected.length) {
          fbBox.innerHTML = '<div style="background:#FFFBEB; border:1px solid #FCD34D; color:#92400E; padding:12px; border-radius:8px; font-size:13px; font-weight:700;">Please place all 5 biological components in sequence first!</div>';
          return;
        }

        var isCorrect = expected.every(function(val, idx) { return userSeq[idx] === val; });

        if (isCorrect) {
          fbBox.innerHTML = '<div style="background:#ECFDF5; border:1.5px solid #10B981; color:#065F46; padding:14px; border-radius:10px; font-size:13.5px; font-weight:800; line-height:1.5;">' +
            '&#10004; Correct Biological Progression!<br>' +
            '<span style="font-size:12px; font-weight:600; color:#047857;">Cell (Cardiomyocyte) &rarr; Tissue (Cardiac Muscle) &rarr; Organ (Heart) &rarr; Organ System (Circulatory) &rarr; Multicellular Organism (Human).</span>' +
            '</div>';
        } else {
          fbBox.innerHTML = '<div style="background:#FEF2F2; border:1.5px solid #EF4444; color:#991B1B; padding:14px; border-radius:10px; font-size:13.5px; font-weight:800; line-height:1.5;">' +
            'Incorrect Hierarchy Order.<br>' +
            '<span style="font-size:12px; font-weight:600; color:#B91C1C;">Remember: Ascend from microscopic cellular units up to macroscopic multicellular organism. Click components in your chain to remove and reorder.</span>' +
            '</div>';
        }
        return;
      }

      var resetHierBtn = e.target.closest("#btn-reset-m3-hierarchy");
      if (resetHierBtn) {
        window.M3State.hierarchyChain = [];
        updateHierarchyUI();
        var fb3 = document.getElementById("m3-hierarchy-feedback");
        if (fb3) fb3.innerHTML = "";
        return;
      }

      // -------------------------------------------------------------------
      // 2. CHAPTER 1: ZOOM LEVEL CONTROLS
      // -------------------------------------------------------------------
      var zoomBtn = e.target.closest(".btn-m3-zoom-level");
      if (zoomBtn) {
        var lvl = zoomBtn.getAttribute("data-level");
        if (lvl) {
          window.M3State.zoomLevel = lvl;
          document.querySelectorAll(".btn-m3-zoom-level").forEach(function(b) {
            b.classList.remove("active");
            b.style.background = "#ffffff";
            b.style.color = "#475569";
            b.style.borderColor = "#CBD5E1";
          });
          zoomBtn.classList.add("active");
          zoomBtn.style.background = "#E6FFFA";
          zoomBtn.style.color = "#0F766E";
          zoomBtn.style.borderColor = "#0F766E";
        }
        return;
      }

      var rotZoomBtn = e.target.closest("#btn-m3-zoom-rotate");
      if (rotZoomBtn) {
        window.M3State.zoomRotating = !window.M3State.zoomRotating;
        rotZoomBtn.style.background = window.M3State.zoomRotating ? "#0F766E" : "rgba(255,255,255,0.15)";
        return;
      }

      var resZoomBtn = e.target.closest("#btn-m3-zoom-reset");
      if (resZoomBtn) {
        window.M3State.zoomAngle = 0;
        window.M3State.zoomRotating = false;
        var rBtn = document.getElementById("btn-m3-zoom-rotate");
        if (rBtn) rBtn.style.background = "rgba(255,255,255,0.15)";
        return;
      }

      // -------------------------------------------------------------------
      // 3. CHAPTER 1: SYSTEM PILLS
      // -------------------------------------------------------------------
      var sysPill = e.target.closest(".btn-m3-system-pill");
      if (sysPill) {
        document.querySelectorAll(".btn-m3-system-pill").forEach(function(p) {
          p.classList.remove("active");
          p.style.background = "#ffffff";
          p.style.color = "#475569";
          p.style.borderColor = "#CBD5E1";
        });
        sysPill.classList.add("active");
        sysPill.style.background = "#E6FFFA";
        sysPill.style.color = "#0F766E";
        sysPill.style.borderColor = "#0F766E";
        return;
      }

      // -------------------------------------------------------------------
      // 4. CHAPTER 2: DIGESTIVE CONTROLS & NUTRIENT FOLLOWING
      // -------------------------------------------------------------------
      var orgSelect = e.target.closest(".btn-m3-organ-select");
      if (orgSelect) {
        var organ = orgSelect.getAttribute("data-organ");
        window.M3State.digestiveActiveOrgan = organ;
        document.querySelectorAll(".btn-m3-organ-select").forEach(function(b) {
          b.classList.remove("active");
          b.style.background = "#ffffff";
          b.style.borderColor = "#CBD5E1";
          b.style.color = "#475569";
        });
        orgSelect.classList.add("active");
        orgSelect.style.background = "#E6FFFA";
        orgSelect.style.borderColor = "#0F766E";
        orgSelect.style.color = "#0F766E";

        var detailBox = document.getElementById("m3-organ-detail-box");
        if (detailBox) {
          var organInfo = {
            mouth: { title: "Oral Cavity", enzymes: "Salivary Amylase (Ptyalin), Lingual Lipase", ph: "6.8", note: "Starch hydrolysis into maltose (30%). Mastication produces bolus." },
            oesophagus: { title: "Oesophagus", enzymes: "None (Mucus lubrication only)", ph: "Neutral", note: "Coordinated peristalsis transports bolus through gastro-oesophageal sphincter." },
            stomach: { title: "Stomach (Fundus, Body, Pylorus)", enzymes: "Pepsinogen (activated by HCl to Pepsin), Gastric Lipase", ph: "1.8 - 2.0 (Bactericidal & protein denaturation)", note: "Parietal/Oxyntic cells secrete HCl & Castle's Intrinsic Factor (vital for Vit B12 absorption)." },
            small_int: { title: "Small Intestine (Duodenum, Jejunum, Ileum)", enzymes: "Trypsin, Chymotrypsin, Carboxypeptidase, Lipase, Maltase, Lactase", ph: "7.8 - 8.2", note: "Complete hydrolysis and terminal absorption via 300 m\u00b2 microvilli surface." },
            liver_panc: { title: "Liver & Pancreas (Hepatopancreatic Ampulla)", enzymes: "Bile salts (emulsification, no enzymes) + Pancreatic Juice", ph: "8.0", note: "Bile salts activate pancreatic lipases. Sphincter of Oddi guards entry." },
            large_int: { title: "Large Intestine (Caecum, Colon, Rectum)", enzymes: "Bacterial fermentation only", ph: "Neutral", note: "Active absorption of water, mineral electrolytes, and microbial vitamins (Vit K)." }
          };
          var inf = organInfo[organ] || organInfo.mouth;
          detailBox.innerHTML = '<div style="background:#F0FDFA; border:1.5px solid #0F766E; border-radius:12px; padding:16px;">' +
            '<div style="font-size:15px; font-weight:850; color:#0F766E; margin-bottom:6px;">' + inf.title + '</div>' +
            '<div style="font-size:13px; color:#334155; margin-bottom:4px;"><strong>Enzymatic Secretions:</strong> ' + inf.enzymes + '</div>' +
            '<div style="font-size:13px; color:#334155; margin-bottom:4px;"><strong>Optimal Physiological pH:</strong> ' + inf.ph + '</div>' +
            '<div style="font-size:12.5px; color:#64748B; line-height:1.4;">' + inf.note + '</div>' +
            '</div>';
        }
        return;
      }

      var rotDig = e.target.closest("#btn-m3-digest-rotate") || e.target.closest("#btn-m3-dig-rotate");
      if (rotDig) {
        window.M3State.digestiveRotating = !window.M3State.digestiveRotating;
        rotDig.style.background = window.M3State.digestiveRotating ? "#0F766E" : "rgba(255,255,255,0.15)";
        return;
      }

      var resDig = e.target.closest("#btn-m3-digest-reset") || e.target.closest("#btn-m3-dig-reset");
      if (resDig) {
        window.M3State.digestiveAngle = 0;
        window.M3State.digestiveRotating = false;
        return;
      }

      var rotVil = e.target.closest("#btn-m3-villus-rotate");
      if (rotVil) {
        window.M3State.villusRotating = !window.M3State.villusRotating;
        rotVil.style.background = window.M3State.villusRotating ? "#0F766E" : "rgba(255,255,255,0.15)";
        return;
      }

      var resVil = e.target.closest("#btn-m3-villus-reset");
      if (resVil) {
        window.M3State.villusAngle = 0;
        window.M3State.villusRotating = false;
        return;
      }

      var followNutr = e.target.closest(".btn-m3-follow-nutrient");
      if (followNutr) {
        var nutr = followNutr.getAttribute("data-nutrient");
        document.querySelectorAll(".btn-m3-follow-nutrient").forEach(function(b) {
          b.classList.remove("active");
          b.style.background = "#ffffff";
          b.style.color = "#475569";
          b.style.borderColor = "#CBD5E1";
        });
        followNutr.classList.add("active");
        followNutr.style.background = "#E6FFFA";
        followNutr.style.color = "#0F766E";
        followNutr.style.borderColor = "#0F766E";

        var nutrDisplay = document.getElementById("m3-follow-meal-display");
        if (nutrDisplay) {
          var paths = {
            carb: "<strong>Carbohydrate Fate:</strong> Oral salivary amylase (30% starch &rarr; maltose) &rarr; Stomach (inactive due to low pH) &rarr; Duodenum (Pancreatic amylase) &rarr; Brush-border maltase/sucrase/lactase &rarr; Monosaccharide absorption into blood capillaries &rarr; Hepatic Portal Vein.",
            protein: "<strong>Protein Fate:</strong> Stomach (Pepsin denatures & hydrolyses into proteoses & peptones) &rarr; Duodenum (Trypsin, Chymotrypsin, Carboxypeptidase) &rarr; Oligopeptidases & aminopeptidases &rarr; Free amino acids absorbed via Na\u207a co-transport into villus capillaries.",
            lipid: "<strong>Lipid Fate:</strong> Stomach (minimal lingual/gastric lipase) &rarr; Duodenum (Bile salts emulsify into micelles) &rarr; Pancreatic Lipase hydrolyses into fatty acids + 2-monoglycerides &rarr; Re-esterified in enterocyte SER &rarr; Chylomicrons extruded into Central Lacteals &rarr; Thoracic Lymph Duct."
          };
          nutrDisplay.innerHTML = '<div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:14px; font-size:13px; color:#1E293B; line-height:1.5;">' + (paths[nutr] || paths.carb) + '</div>';
        }
        return;
      }

      // -------------------------------------------------------------------
      // 5. CHAPTER 3: RESPIRATORY CONTROLS & O2 TRACER
      // -------------------------------------------------------------------
      var breathBtn = e.target.closest(".btn-m3-breath-phase");
      if (breathBtn) {
        var phase = breathBtn.getAttribute("data-phase");
        window.M3State.breathPhase = phase;
        document.querySelectorAll(".btn-m3-breath-phase").forEach(function(b) {
          b.classList.remove("active");
          b.style.background = "#ffffff";
          b.style.color = "#475569";
        });
        breathBtn.classList.add("active");
        breathBtn.style.background = "#0F766E";
        breathBtn.style.color = "#ffffff";

        var mechDisplay = document.getElementById("m3-breath-mechanics-display");
        if (mechDisplay) {
          if (phase === "inhale") {
            mechDisplay.innerHTML = '<div style="background:#ECFDF5; border:1.5px solid #10B981; border-radius:10px; padding:14px; font-size:13px; color:#065F46;">' +
              '<strong>Inspiration Dynamics (Active Process):</strong><br>' +
              '&bull; Diaphragm contracts downwards (flattens) &rarr; Increases antero-posterior thoracic volume.<br>' +
              '&bull; External intercostal muscles pull ribs/sternum upward and outward &rarr; Increases dorso-ventral volume.<br>' +
              '&bull; Intra-pulmonary pressure drops to <strong>-1 mmHg</strong> relative to atmosphere &rarr; Air rushes in.' +
              '</div>';
          } else {
            mechDisplay.innerHTML = '<div style="background:#FFFBEB; border:1.5px solid #F59E0B; border-radius:10px; padding:14px; font-size:13px; color:#92400E;">' +
              '<strong>Expiration Dynamics (Passive Process at rest):</strong><br>' +
              '&bull; Diaphragm and external intercostals relax &rarr; Diaphragm arches upward into dome shape.<br>' +
              '&bull; Thoracic cavity volume decreases &rarr; Intra-pulmonary pressure increases to <strong>+1 mmHg</strong>.<br>' +
              '&bull; Elastic recoil of pulmonary parenchyma forces air out of respiratory tract.' +
              '</div>';
          }
        }
        return;
      }

      var traceO2 = e.target.closest(".btn-m3-trace-o2");
      if (traceO2) {
        var step = parseInt(traceO2.getAttribute("data-step"), 10);
        document.querySelectorAll(".btn-m3-trace-o2").forEach(function(b) {
          b.classList.remove("active");
          b.style.background = "#E2E8F0";
          b.style.color = "#475569";
        });
        traceO2.classList.add("active");
        traceO2.style.background = "#0F766E";
        traceO2.style.color = "#ffffff";

        var card = document.getElementById("m3-trace-o2-card");
        if (card) {
          var stepDetails = [
            "",
            "<strong>Step 1: Atmospheric Inhalation</strong> &bull; pO\u2082: 159 mmHg, pCO\u2082: 0.3 mmHg. Cleaned and humidified across nasal turbinates.",
            "<strong>Step 2: Alveolar Equilibrium</strong> &bull; pO\u2082: 104 mmHg, pCO\u2082: 40 mmHg. Diffuses across 0.2 \u00b5m three-layered respiratory membrane.",
            "<strong>Step 3: Arterial Transport</strong> &bull; 97% bound to Hemoglobin (Oxyhemoglobin Hb\u2084(O\u2082)\u2084), 3% dissolved in plasma. Cardiac output: 5 L/min.",
            "<strong>Step 4: Systemic Capillary Delivery</strong> &bull; Bohr effect: elevated pCO\u2082 and H\u207a facilitate O\u2082 unloading into respiring peripheral cells.",
            "<strong>Step 5: Mitochondrial Electron Transport</strong> &bull; Terminal electron acceptor in Complex IV (Cytochrome c oxidase) forming metabolic H\u2082O + ATP."
          ];
          card.innerHTML = '<div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:14px; font-size:13px; color:#1E293B;">' + stepDetails[step] + '</div>';
        }
        return;
      }

      // -------------------------------------------------------------------
      // 6. CHAPTER 4: CARDIAC SPEED & ROUTE VALIDATION
      // -------------------------------------------------------------------
      var playBtn = e.target.closest("#btn-cardiac-play");
      if (playBtn) { window.M3State.cardiacState = "playing"; return; }
      var pauseBtn = e.target.closest("#btn-cardiac-pause");
      if (pauseBtn) { window.M3State.cardiacState = "paused"; return; }
      var slowBtn = e.target.closest("#btn-cardiac-slow");
      if (slowBtn) { window.M3State.cardiacState = "slow"; return; }

      var routeChoice = e.target.closest(".btn-m3-route-choice");
      if (routeChoice) {
        var tgt = routeChoice.getAttribute("data-target"); // lungs or body
        var ch = routeChoice.getAttribute("data-choice"); // RV or LV
        window.M3State.routeChoices[tgt] = ch;
        document.querySelectorAll('.btn-m3-route-choice[data-target="' + tgt + '"]').forEach(function(b) {
          b.style.background = "#ffffff";
          b.style.color = "#475569";
          b.style.borderColor = "#CBD5E1";
        });
        routeChoice.style.background = "#0F766E";
        routeChoice.style.color = "#ffffff";
        routeChoice.style.borderColor = "#0F766E";
        return;
      }

      var valRouteBtn = e.target.closest("#btn-validate-m3-route");
      if (valRouteBtn) {
        var fbR = document.getElementById("m3-route-feedback");
        if (!fbR) return;
        var r = window.M3State.routeChoices;
        if (r.lungs === "RV" && r.body === "LV") {
          fbR.innerHTML = '<div style="background:#ECFDF5; border:1.5px solid #10B981; color:#065F46; padding:14px; border-radius:10px; font-size:13.5px; font-weight:800;">' +
            '&#10004; Correct Circulatory Routing!<br>' +
            '<span style="font-size:12px; font-weight:600; color:#047857;">Right Ventricle pumps deoxygenated blood to Pulmonary Artery (Lungs), while Left Ventricle pumps high-pressure oxygenated blood into Systemic Aorta (Body).</span>' +
            '</div>';
        } else {
          fbR.innerHTML = '<div style="background:#FEF2F2; border:1.5px solid #EF4444; color:#991B1B; padding:14px; border-radius:10px; font-size:13.5px; font-weight:800;">' +
            'Routing Error.<br>' +
            '<span style="font-size:12px; font-weight:600; color:#B91C1C;">Check chamber assignments: RV feeds the low-resistance pulmonary circuit, LV feeds the high-resistance systemic circuit.</span>' +
            '</div>';
        }
        return;
      }

      // -------------------------------------------------------------------
      // 7. CHAPTER 5: TRIAGE ACTIVITY
      // -------------------------------------------------------------------
      var triageChoice = e.target.closest(".btn-m3-triage-choice");
      if (triageChoice) {
        var sub = triageChoice.getAttribute("data-substance");
        var val = triageChoice.getAttribute("data-choice");
        window.M3State.triageChoices[sub] = val;
        document.querySelectorAll('.btn-m3-triage-choice[data-substance="' + sub + '"]').forEach(function(b) {
          b.style.background = "#ffffff";
          b.style.color = "#475569";
          b.style.borderColor = "#CBD5E1";
        });
        triageChoice.style.background = "#0F766E";
        triageChoice.style.color = "#ffffff";
        triageChoice.style.borderColor = "#0F766E";
        return;
      }

      var valTriageBtn = e.target.closest("#btn-validate-m3-triage");
      if (valTriageBtn) {
        var fbT = document.getElementById("m3-triage-feedback");
        if (!fbT) return;
        var tc = window.M3State.triageChoices;
        if (tc.glucose === "reabsorb" && tc.urea === "excrete" && tc.albumin === "retained") {
          fbT.innerHTML = '<div style="background:#ECFDF5; border:1.5px solid #10B981; color:#065F46; padding:14px; border-radius:10px; font-size:13.5px; font-weight:800;">' +
            '&#10004; Clinical Triage Mastered!<br>' +
            '<span style="font-size:12px; font-weight:600; color:#047857;">Glucose: 100% reabsorbed in PCT via SGLT-2 cotransporters. Urea: filtered and concentrated for excretion. Albumin: impermeable through podocyte slit diaphragm (proteinuria indicates glomerular damage).</span>' +
            '</div>';
        } else {
          fbT.innerHTML = '<div style="background:#FEF2F2; border:1.5px solid #EF4444; color:#991B1B; padding:14px; border-radius:10px; font-size:13.5px; font-weight:800;">' +
            'Incorrect Triage Determination.<br>' +
            '<span style="font-size:12px; font-weight:600; color:#B91C1C;">Under healthy physiological conditions, glucose should be completely reabsorbed, urea excreted, and large proteins like albumin retained in plasma.</span>' +
            '</div>';
        }
        return;
      }

      // -------------------------------------------------------------------
      // 8. CHAPTER 6: SKELETON, SARCOMERE & ARM FLEXION
      // -------------------------------------------------------------------
      var skelAxial = e.target.closest("#btn-m3-skel-axial");
      if (skelAxial) { window.M3State.skelMode = "axial"; return; }
      var skelAppend = e.target.closest("#btn-m3-skel-append");
      if (skelAppend) { window.M3State.skelMode = "append"; return; }
      var rotSkel = e.target.closest("#btn-m3-skel-rotate");
      if (rotSkel) { window.M3State.skelRotating = !window.M3State.skelRotating; return; }
      var resSkel = e.target.closest("#btn-m3-skel-reset");
      if (resSkel) { window.M3State.skelAngle = 0; window.M3State.skelRotating = false; return; }

      var rotSyn = e.target.closest("#btn-m3-syn-rotate");
      if (rotSyn) { window.M3State.synRotating = !window.M3State.synRotating; return; }
      var resSyn = e.target.closest("#btn-m3-syn-reset");
      if (resSyn) { window.M3State.synAngle = 0; window.M3State.synRotating = false; return; }

      var sarcoContract = e.target.closest("#btn-m3-sarco-contract");
      if (sarcoContract) { window.M3State.sarcoState = "contract"; return; }
      var sarcoRelax = e.target.closest("#btn-m3-sarco-relax");
      if (sarcoRelax) { window.M3State.sarcoState = "relax"; return; }
      var sarcoReset = e.target.closest("#btn-m3-sarco-reset");
      if (sarcoReset) { window.M3State.sarcoState = "rest"; return; }

      var armFlex = e.target.closest("#btn-m3-arm-flex");
      if (armFlex) {
        window.M3State.armAngle = 80;
        armFlex.style.background = "#0F766E"; armFlex.style.color = "#ffffff";
        var armExtBtn = document.getElementById("btn-m3-arm-extend");
        if (armExtBtn) { armExtBtn.style.background = "#ffffff"; armExtBtn.style.color = "#334155"; }
        return;
      }
      var armExtend = e.target.closest("#btn-m3-arm-extend");
      if (armExtend) {
        window.M3State.armAngle = 10;
        armExtend.style.background = "#0F766E"; armExtend.style.color = "#ffffff";
        var armFlxBtn = document.getElementById("btn-m3-arm-flex");
        if (armFlxBtn) { armFlxBtn.style.background = "#ffffff"; armFlxBtn.style.color = "#334155"; }
        return;
      }

      // -------------------------------------------------------------------
      // 9. CHAPTER 7: NEURAL STIMULATION & SIGNALS
      // -------------------------------------------------------------------
      var nrnFire = e.target.closest("#btn-m3-nrn-fire");
      if (nrnFire) {
        window.M3State.nrnFired = true;
        window.M3State.nrnPulseProgress = 0;
        return;
      }
      var rotNrn = e.target.closest("#btn-m3-nrn-rotate");
      if (rotNrn) { window.M3State.nrnRotating = !window.M3State.nrnRotating; return; }
      var resNrn = e.target.closest("#btn-m3-nrn-reset");
      if (resNrn) { window.M3State.nrnAngle = 0; window.M3State.nrnRotating = false; return; }

      var brnCereb = e.target.closest("#btn-m3-brn-cerebrum");
      if (brnCereb) { window.M3State.brnPart = "cerebrum"; return; }
      var brnCerebell = e.target.closest("#btn-m3-brn-cerebellum");
      if (brnCerebell) { window.M3State.brnPart = "cerebellum"; return; }
      var brnStem = e.target.closest("#btn-m3-brn-stem");
      if (brnStem) { window.M3State.brnPart = "stem"; return; }

      var rotBrn = e.target.closest("#btn-m3-brn-rotate");
      if (rotBrn) { window.M3State.brnRotating = !window.M3State.brnRotating; return; }
      var resBrn = e.target.closest("#btn-m3-brn-reset");
      if (resBrn) { window.M3State.brnAngle = 0; window.M3State.brnRotating = false; return; }

      var rotEye = e.target.closest("#btn-m3-eye-rotate");
      if (rotEye) { window.M3State.eyeRotating = !window.M3State.eyeRotating; return; }
      var resEye = e.target.closest("#btn-m3-eye-reset");
      if (resEye) { window.M3State.eyeAngle = 0; window.M3State.eyeRotating = false; return; }

      var sigReflex = e.target.closest("#btn-m3-sig-reflex");
      if (sigReflex) {
        window.M3State.signalMode = "reflex";
        sigReflex.style.background = "#0F766E"; sigReflex.style.color = "#ffffff";
        var sigC = document.getElementById("btn-m3-sig-conscious");
        if (sigC) { sigC.style.background = "#ffffff"; sigC.style.color = "#334155"; }
        var tDesc = document.getElementById("trace-path-desc");
        if (tDesc) tDesc.innerHTML = "<strong>Spinal Reflex Arc:</strong> Rapid monosynaptic/polysynaptic circuit through spinal cord gray matter. Bypasses brain consciousness for rapid protective latency (~30 ms).";
        return;
      }
      var sigConscious = e.target.closest("#btn-m3-sig-conscious");
      if (sigConscious) {
        window.M3State.signalMode = "conscious";
        sigConscious.style.background = "#0F766E"; sigConscious.style.color = "#ffffff";
        var sigR = document.getElementById("btn-m3-sig-reflex");
        if (sigR) { sigR.style.background = "#ffffff"; sigR.style.color = "#334155"; }
        var tDesc2 = document.getElementById("trace-path-desc");
        if (tDesc2) tDesc2.innerHTML = "<strong>Conscious Sensory Route:</strong> Ascending spinothalamic/dorsal column tract &rarr; Thalamus relay &rarr; Primary Somatosensory Cortex &rarr; Motor Cortex planning &rarr; Pyramidal tract descent (~250 ms).";
        return;
      }

      // -------------------------------------------------------------------
      // 10. CHAPTER 8: GLUCOSE SIMULATOR & STRESSORS
      // -------------------------------------------------------------------
      var rotEndo = e.target.closest("#btn-m3-endo-rotate");
      if (rotEndo) { window.M3State.endoRotating = !window.M3State.endoRotating; return; }
      var resEndo = e.target.closest("#btn-m3-endo-reset");
      if (resEndo) { window.M3State.endoAngle = 0; window.M3State.endoRotating = false; return; }

      var gluMeal = e.target.closest("#btn-m3-glu-meal");
      if (gluMeal) {
        window.M3State.glucoseTarget = 150;
        setTimeout(function() { window.M3State.glucoseTarget = 90; }, 2500);
        return;
      }
      var gluFast = e.target.closest("#btn-m3-glu-fast");
      if (gluFast) {
        window.M3State.glucoseTarget = 60;
        setTimeout(function() { window.M3State.glucoseTarget = 90; }, 2500);
        return;
      }

      var stressorBtn = e.target.closest(".btn-m3-stressor");
      if (stressorBtn) {
        var st = stressorBtn.getAttribute("data-stress");
        document.querySelectorAll(".btn-m3-stressor").forEach(function(b) {
          b.style.background = "#ffffff";
          b.style.color = "#334155";
        });
        stressorBtn.style.background = "#0F766E";
        stressorBtn.style.color = "#ffffff";

        var sDisp = document.getElementById("m3-stressor-display");
        if (sDisp) {
          var sNotes = {
            cold: "<strong>Cold Stress Response:</strong> Hypothalamus secretes TRH &rarr; Anterior Pituitary releases TSH &rarr; Thyroid gland secretes Thyroxine (T\u2084/T\u2083) &rarr; Basal Metabolic Rate (BMR) elevates to generate non-shivering thermogenesis.",
            run: "<strong>Acute Physical Exertion:</strong> Sympathetic nervous system stimulates Adrenal Medulla &rarr; Surge of Adrenaline (Epinephrine) &rarr; Glycogenolysis in liver, elevated heart rate, bronchoconstriction dilation, systemic vasoconstriction to gut.",
            sugar: "<strong>High Glycemic Load:</strong> High blood glucose detected by Pancreatic \u03b2-cells (Islets of Langerhans) &rarr; Insulin secreted &rarr; GLUT-4 translocation in skeletal muscle & glycogenesis in hepatocytes &rarr; Glycemia stabilized.",
            dehydration: "<strong>Osmotic Dehydration:</strong> Hypothalamic osmoreceptors detect elevated plasma osmolarity &rarr; Posterior Pituitary releases ADH (Vasopressin) &rarr; Aquaporin-2 insertion in renal Collecting Ducts &rarr; Water conserved."
          };
          sDisp.innerHTML = '<div style="background:#F0FDFA; border:1px solid #0F766E; border-radius:10px; padding:14px; font-size:13px; color:#0F766E; line-height:1.4;">' + (sNotes[st] || sNotes.cold) + '</div>';
        }
        return;
      }

      // -------------------------------------------------------------------
      // 11. FORMATIVE MCQs (ALL 8 CHAPTERS)
      // -------------------------------------------------------------------
      var mcqOptBtn = e.target.closest(".neet-m3-opt-btn");
      if (mcqOptBtn) {
        var mcqBlock = mcqOptBtn.closest(".neet-m3-mcq-block");
        if (!mcqBlock) return;

        var qid = mcqBlock.getAttribute("data-qid");
        var correct = mcqBlock.getAttribute("data-correct");
        var chosen = mcqOptBtn.getAttribute("data-opt");
        var fbBlock = mcqBlock.querySelector(".neet-m3-mcq-feedback");

        // Reset sibling options
        mcqBlock.querySelectorAll(".neet-m3-opt-btn").forEach(function(b) {
          b.style.background = "#ffffff";
          b.style.borderColor = "#E2E8F0";
          b.style.color = "#334155";
        });

        if (chosen === correct) {
          mcqOptBtn.style.background = "#F0FDF4";
          mcqOptBtn.style.borderColor = "#16A34A";
          mcqOptBtn.style.color = "#166534";
          if (fbBlock) {
            fbBlock.style.display = "block";
            fbBlock.style.background = "#DCFCE7";
            fbBlock.style.color = "#166534";
            fbBlock.innerHTML = "<strong>Correct!</strong> Well done on this NEET Medical Foundation concept.";
          }
        } else {
          mcqOptBtn.style.background = "#FEF2F2";
          mcqOptBtn.style.borderColor = "#EF4444";
          mcqOptBtn.style.color = "#991B1B";
          if (fbBlock) {
            fbBlock.style.display = "block";
            fbBlock.style.background = "#FEE2E2";
            fbBlock.style.color = "#991B1B";
            fbBlock.innerHTML = "<strong>Incorrect.</strong> Option " + correct + " is the correct answer. Review the anatomical notes above.";
          }
        }

        // Persist answer to backend
        var activeSeq = (window.AppState && window.AppState.neetActiveChapterSeq) || 1;
        var studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 6;
        fetch("/api/neet/modules/3/chapters/" + activeSeq + "/quiz", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            studentId: studentId,
            questionId: qid,
            selectedOption: chosen,
            isCorrect: (chosen === correct)
          })
        }).catch(function(err) { console.warn("[NEET M3] Quiz persist warning:", err); });
        return;
      }

      // -------------------------------------------------------------------
      // 12. CHAPTER COMPLETION BUTTONS (ALL 8 CHAPTERS)
      // -------------------------------------------------------------------
      var compBtn = e.target.closest('[id^="btn-complete-neet-m3-ch"]') || e.target.closest("#btn-complete-m3-ch");
      if (compBtn) {
        var chId = compBtn.getAttribute("data-chid") || compBtn.getAttribute("data-chapter-id");
        var chSeq = compBtn.getAttribute("data-seq");
        var studentId2 = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 6;

        compBtn.style.background = "#16A34A";
        compBtn.innerHTML = '&#10004; Chapter ' + (chSeq || '') + ' Completed & Verified! Moving to next...';

        var curSeq = parseInt(chSeq, 10) || 1;
        if (window.AppState && window.AppState.neetCompletedChapters) {
          if (window.AppState.neetCompletedChapters.indexOf(parseInt(chId, 10)) === -1) {
            window.AppState.neetCompletedChapters.push(parseInt(chId, 10));
          }
        }
        if (window.AppState && window.AppState.neetCompletedChapterNums) {
          if (window.AppState.neetCompletedChapterNums.indexOf(curSeq) === -1) {
            window.AppState.neetCompletedChapterNums.push(curSeq);
          }
        }

        setTimeout(function() {
          if (curSeq < 8) {
            if (window.AppState) {
              window.AppState.neetActiveModuleSeq = 3;
              window.AppState.neetActiveChapterSeq = curSeq + 1;
              window.AppState.neetActiveChapterNum = curSeq + 1;
            }
            if (typeof window.refreshNEETView === "function") window.refreshNEETView();
            var p = document.getElementById("main-content-panel");
            if (p) p.scrollTop = 0;
            window.scrollTo(0, 0);
          } else {
            if (window.AppState) {
              window.AppState.neetViewMode = "module_detail";
              window.AppState.neetActiveModuleSeq = 3;
            }
            if (typeof window.refreshNEETView === "function") window.refreshNEETView();
            var p = document.getElementById("main-content-panel");
            if (p) p.scrollTop = 0;
            window.scrollTo(0, 0);
          }
        }, 450);

        fetch("/api/neet/modules/3/complete-chapter", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            studentId: studentId2,
            chapterId: chId,
            chapterSeq: chSeq
          })
        }).catch(function(err) { console.warn("[NEET M3] Completion post warning:", err); });
        return;
      }
    });
  }

  // -----------------------------------------------------------------------
  // LIFECYCLE INITIALIZER: TRIGGERED ON CHAPTER VIEW RENDER
  // -----------------------------------------------------------------------
  window.initM3ChapterInteractions = function(chSeq) {
    cancelChapterAnims();
    var seq = parseInt(chSeq, 10);

    function startChapterVisuals() {
      if (seq === 1) {
        initChapter1Visuals();
        updateHierarchyUI();
      } else if (seq === 2) {
        initChapter2Visuals();
      } else if (seq === 3) {
        initChapter3Visuals();
      } else if (seq === 4) {
        initChapter4Visuals();
      } else if (seq === 5) {
        initChapter5Visuals();
      } else if (seq === 6) {
        initChapter6Visuals();
      } else if (seq === 7) {
        initChapter7Visuals();
      } else if (seq === 8) {
        initChapter8Visuals();
      }
    }

    // Try immediately, and retry slightly later if DOM injection is pending
    startChapterVisuals();
    setTimeout(startChapterVisuals, 60);
    setTimeout(startChapterVisuals, 200);

    // Load quiz state for chapter
    restoreChapterQuizState(seq);
  };

  function restoreChapterQuizState(chSeq) {
    var studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 6;
    fetch("/api/neet/modules/3/chapters/" + chSeq + "/quiz-state?studentId=" + studentId)
      .then(function(r) { return r.json(); })
      .then(function(data) {
        var savedAnswers = (data && data.metadata && data.metadata.answers) ? data.metadata.answers : (data && data.answers ? data.answers : null);
        if (savedAnswers) {
          var mcqBlocks = document.querySelectorAll(".neet-m3-mcq-block");
          mcqBlocks.forEach(function(block) {
            var qid = block.getAttribute("data-qid");
            var savedOpt = savedAnswers[qid];
            if (savedOpt) {
              var btn = block.querySelector('.neet-m3-opt-btn[data-opt="' + savedOpt + '"]');
              if (btn) {
                var correctOpt = block.getAttribute("data-correct");
                var feedbackBox = block.querySelector(".neet-m3-mcq-feedback");
                if (savedOpt === correctOpt) {
                  btn.style.background = "#F0FDF4";
                  btn.style.borderColor = "#16A34A";
                  btn.style.color = "#166534";
                  if (feedbackBox) {
                    feedbackBox.style.display = "block";
                    feedbackBox.style.background = "#DCFCE7";
                    feedbackBox.style.color = "#166534";
                    feedbackBox.innerHTML = "<strong>Previously Saved: Correct!</strong>";
                  }
                } else {
                  btn.style.background = "#FEF2F2";
                  btn.style.borderColor = "#EF4444";
                  btn.style.color = "#991B1B";
                }
              }
            }
          });
        }
      })
      .catch(function(err) { console.warn("[NEET M3] Quiz state fetch error:", err); });
  }

})();



// =========================================================================
// NEET FOUNDATION MODULE 3 — CORE ORCHESTRATOR & BIG MOCK ENGINE
// HUMAN BODY & LIFE PROCESSES
// =========================================================================

(function() {
  // -----------------------------------------------------------------------
  // CHAPTER CATALOG DEFINITION (8 FOUNDATIONAL CHAPTERS)
  // -----------------------------------------------------------------------
  window.NEET_M3_CHAPTERS = [
    {
      id: 130,
      num: 1,
      tag: "Hierarchy & Systems",
      time: "45 mins",
      title: "The Human Body — From Cells to Systems",
      desc: "Levels of structural organization, specialized cell & tissue classes, organ system taxonomy, and dynamic homeostatic regulation."
    },
    {
      id: 131,
      num: 2,
      tag: "Digestive Physiology",
      time: "50 mins",
      title: "Digestion & Nutrition — Turning Food into Usable Materials",
      desc: "Polymer size barriers, the gastrointestinal journey, digestive enzymes catalog, accessory organs, and intestinal microvilli absorption."
    },
    {
      id: 132,
      num: 3,
      tag: "Respiratory Dynamics",
      time: "45 mins",
      title: "Breathing & Respiration — How the Body Gets and Uses Oxygen",
      desc: "Cellular respiration vs pulmonary ventilation, alveolar diffusion biophysics, Boyle's law mechanics, and hemoglobin-O2 transport."
    },
    {
      id: 133,
      num: 4,
      tag: "Cardiovascular System",
      time: "55 mins",
      title: "Blood & Circulation — The Body's Transport Network",
      desc: "4-chambered heart anatomy, double circulation loops, cellular blood fractions, ABO blood groups, and the cardiac cycle with ECG."
    },
    {
      id: 134,
      num: 5,
      tag: "Renal Physiology",
      time: "50 mins",
      title: "Excretion & Homeostasis — How the Body Maintains Balance",
      desc: "Excretion vs egestion, gross urinary tract anatomy, 2 million nephrons microfiltration, selective reabsorption, and ADH osmoregulation."
    },
    {
      id: 135,
      num: 6,
      tag: "Musculoskeletal System",
      time: "50 mins",
      title: "Movement & The Musculoskeletal System — How the Body Moves",
      desc: "206 bones of the human skeleton, diarthrodial synovial joints, sliding filament sarcomere model, and antagonistic arm levers."
    },
    {
      id: 170,
      num: 7,
      tag: "Neural Integration",
      time: "55 mins",
      title: "The Nervous System — Sensing, Thinking & Responding",
      desc: "Neuron biophysics, action potential propagation, chemical synapses, CNS/PNS divisions, functional brain lobes, and rapid reflex arcs."
    },
    {
      id: 171,
      num: 8,
      tag: "Endocrine Coordination",
      time: "55 mins",
      title: "Hormones & Integrated Body Control — The Body's Chemical Messengers",
      desc: "Ductless endocrine glands, negative feedback loops, pancreatic blood glucose control, stress axis, and multi-system homeostasis."
    }
  ];

  // -----------------------------------------------------------------------
  // 1. RENDER MODULE 3 DETAIL VIEW (Roadmap, Integration Lab & Big Mock)
  // -----------------------------------------------------------------------
  window.renderNEETM3ModuleDetail = function(state) {
    if (!state) state = window.AppState || {};
    const chapters = window.NEET_M3_CHAPTERS;
    const completedSet = new Set((state.neetCompletedChapters || []).map(id => Number(id)));

    let completedCount = 0;
    chapters.forEach(ch => {
      if (completedSet.has(ch.id) || (state.neetCompletedChapterNums && state.neetCompletedChapterNums.includes(ch.num))) {
        completedCount++;
      }
    });
    const percent = Math.round((completedCount / chapters.length) * 100);

    return `
      <div class="neet-m3-container animate-fade-in" style="max-width:1100px; margin:0 auto; padding:24px 20px 60px;">
        
        <!-- BREADCRUMBS -->
        <div style="display:flex; align-items:center; gap:8px; font-size:13px; font-weight:750; color:#64748B; margin-bottom:20px;">
          <a href="#" class="neet-btn-back-to-modules neet-btn-back-modules" data-view="modules" style="color:#0F766E; text-decoration:none; display:inline-flex; align-items:center; gap:4px;">
            ${window.getNEETIcon("arrow-left", 14, 2, "#0F766E")}
            <span>All NEET Modules</span>
          </a>
          <span>/</span>
          <span style="color:#12355B;">Module 03: Human Body & Life Processes</span>
        </div>

        <!-- HERO BANNER -->
        <div style="background:linear-gradient(135deg, #064E3B 0%, #0F766E 50%, #12355B 100%); border-radius:24px; padding:36px 40px; color:#ffffff; margin-bottom:32px; box-shadow:0 12px 36px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
          <div style="position:relative; z-index:2; max-width:850px;">
            <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.16); padding:4px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.6px; margin-bottom:14px; text-transform:uppercase;">
              ${window.getNEETIcon("heart-pulse", 14, 2, "#A7F3D0")}
              <span>NEET Medical Foundation • Grade 9–10 Pre-Med • Module 03</span>
            </div>

            <h1 style="font-size:32px; font-weight:900; margin:0 0 12px; line-height:1.2; letter-spacing:-0.5px;">
              Module 03: Human Body & Life Processes
            </h1>
            <p style="font-size:15.5px; line-height:1.7; color:#E6F4F1; margin:0 0 24px; max-width:780px;">
              Investigate the master engineering of the human organism. Explore how digestion, respiration, double circulation, renal filtration, musculoskeletal levers, neural reflexes, and endocrine feedback loops cooperate to sustain life.
            </p>

            <!-- STATS PILLS -->
            <div style="display:flex; flex-wrap:wrap; gap:12px;">
              <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.2); border-radius:10px; padding:8px 16px; display:flex; align-items:center; gap:8px;">
                ${window.getNEETIcon("book-open", 16, 2, "#A7F3D0")}
                <span style="font-size:13px; font-weight:800;">8 Complete Chapters</span>
              </div>
              <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.2); border-radius:10px; padding:8px 16px; display:flex; align-items:center; gap:8px;">
                ${window.getNEETIcon("activity", 16, 2, "#A7F3D0")}
                <span style="font-size:13px; font-weight:800;">4 Integration Lab Scenarios</span>
              </div>
              <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.2); border-radius:10px; padding:8px 16px; display:flex; align-items:center; gap:8px;">
                ${window.getNEETIcon("check-circle", 16, 2, "#A7F3D0")}
                <span style="font-size:13px; font-weight:800;">Progress: ${completedCount}/8 Chapters (${percent}%)</span>
              </div>
            </div>
          </div>
        </div>

        <!-- SIGNATURE FEATURE: HUMAN BODY INTEGRATION LAB BANNER -->
        <div style="background:linear-gradient(135deg, #F0FDFA 0%, #E6FFFA 100%); border:2px solid #0F766E; border-radius:20px; padding:28px 32px; margin-bottom:36px; box-shadow:0 6px 20px rgba(15, 118, 110, 0.08); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:20px;">
          <div style="max-width:680px;">
            <div style="display:inline-flex; align-items:center; gap:6px; background:#0F766E; color:#ffffff; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase; margin-bottom:8px;">
              ${window.getNEETIcon("cpu", 13, 2, "#ffffff")}
              <span>SIGNATURE PHYSIOLOGY WORKBENCH</span>
            </div>
            <h2 style="font-size:22px; font-weight:900; color:#12355B; margin:0 0 8px;">
              Human Body Integration Lab (4 Physiological Scenarios)
            </h2>
            <p style="font-size:13.5px; color:#334155; line-height:1.6; margin:0;">
              Experience the interconnectedness of human life processes. Witness how organ systems interact during: <strong>1. You Go for a Run</strong> (respiration, cardiac output, muscle burn), <strong>2. You Eat a Meal</strong> (digestion, insulin, glycogen storage), <strong>3. You Touch Something Hot</strong> (reflex arc, adrenaline), and <strong>4. Body Water Balance</strong> (dehydration, ADH, nephron reabsorption).
            </p>
          </div>
          <div>
            <button type="button" id="btn-open-m3-integration-lab" class="btn-open-m3-lab-scenario" data-scenario="run" style="background:#0F766E; color:#ffffff; border:none; border-radius:12px; padding:14px 26px; font-size:14.5px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:10px; box-shadow:0 6px 18px rgba(15, 118, 110, 0.3); transition:all 0.15s ease;">
              ${window.getNEETIcon("activity", 18, 2, "#ffffff")}
              <span>Launch Integration Lab</span>
              ${window.getNEETIcon("arrow-right", 16, 2, "#ffffff")}
            </button>
          </div>
        </div>

        <!-- SECTION HEADING: CHAPTER CURRICULUM ROADMAP -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:18px;">
          <div>
            <h3 style="font-size:20px; font-weight:900; color:#12355B; margin:0 0 4px;">
              Chapter Curriculum Roadmap
            </h3>
            <p style="font-size:13.5px; color:#64748B; margin:0;">
              All 8 foundational chapters are unlocked for in-depth exploration, 3D interactive visualizations, and server-side verification.
            </p>
          </div>
          <span style="font-size:12.5px; font-weight:850; color:#0F766E; background:#CCFBF1; padding:4px 12px; border-radius:999px;">
            All 8 Chapters Unlocked
          </span>
        </div>

        <!-- CHAPTER CARDS LIST -->
        <div style="display:flex; flex-direction:column; gap:16px; margin-bottom:36px;">
          ${chapters.map(ch => {
            const isDone = completedSet.has(ch.id) || (state.neetCompletedChapterNums && state.neetCompletedChapterNums.includes(ch.num));
            return `
              <div class="neet-chapter-card" style="background:#ffffff; border:1.5px solid ${isDone ? '#86EFAC' : '#CBD5E1'}; border-radius:16px; padding:22px 24px; box-shadow:0 4px 12px rgba(18,53,91,0.04); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px; transition:border-color 0.2s ease;">
                <div style="display:flex; gap:18px; align-items:center; max-width:760px;">
                  <!-- CHAPTER NUMBER BADGE -->
                  <div style="width:48px; height:48px; border-radius:12px; background:${isDone ? '#DCFCE7' : '#F0FDFA'}; color:${isDone ? '#16A34A' : '#0F766E'}; display:flex; align-items:center; justify-content:center; font-size:18px; font-weight:900; flex-shrink:0;">
                    ${isDone ? window.getNEETIcon("check", 22, 2.5, "#16A34A") : ch.num}
                  </div>

                  <div>
                    <div style="display:flex; align-items:center; gap:10px; margin-bottom:4px; flex-wrap:wrap;">
                      <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
                        CHAPTER 0${ch.num} • ${ch.tag}
                      </span>
                      <span style="font-size:11.5px; color:#94A3B8; font-weight:750;">
                        • ${ch.time}
                      </span>
                      ${isDone ? `
                        <span style="background:#DCFCE7; color:#15803D; font-size:10.5px; font-weight:850; padding:2px 8px; border-radius:4px; display:inline-flex; align-items:center; gap:4px;">
                          ${window.getNEETIcon("check-circle", 12, 2, "#15803D")}
                          <span>Verified Complete</span>
                        </span>
                      ` : ''}
                    </div>

                    <h4 style="font-size:16.5px; font-weight:850; color:#12355B; margin:0 0 6px;">
                      ${ch.title}
                    </h4>
                    <p style="font-size:13px; color:#475569; margin:0; line-height:1.5;">
                      ${ch.desc}
                    </p>
                  </div>
                </div>

                <div>
                  <button type="button" class="neet-btn-open-chapter" data-mod="3" data-seq="${ch.num}" data-ch="${ch.num}" style="background:#0F766E; color:#ffffff; border:none; border-radius:10px; padding:10px 20px; font-size:13.5px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 12px rgba(15, 118, 110, 0.2); transition:all 0.15s ease;">
                    <span>${isDone ? 'Review Chapter' : 'Start Chapter'}</span>
                    ${window.getNEETIcon("arrow-right", 14, 2, "#ffffff")}
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- MODULE 3 BIG MOCK MILESTONE ASSESSMENT CARD -->
        ${(() => {
          const studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 6;
          const mockStatus = (state && state.neetM3MockStatus) || (window.AppState && window.AppState.neetM3MockStatus);

          if (!mockStatus && !window._loadingNEETM3MockStatus) {
            window._loadingNEETM3MockStatus = true;
            fetch(`/api/neet/modules/3/mock/status?studentId=${studentId}`)
              .then(r => r.json())
              .then(d => {
                window._loadingNEETM3MockStatus = false;
                if (d && d.success) {
                  if (state) state.neetM3MockStatus = d;
                  if (window.AppState) window.AppState.neetM3MockStatus = d;
                  if (typeof window.refreshNEETView === "function") window.refreshNEETView();
                }
              })
              .catch(() => { window._loadingNEETM3MockStatus = false; });
          }

          const hasPassed = mockStatus && mockStatus.hasPassed;
          const bestScore = mockStatus ? (mockStatus.bestScore || 0) : 0;
          const attemptsCount = mockStatus ? (mockStatus.attemptsCount || 0) : 0;
          const hasActive = mockStatus && mockStatus.hasActiveAttempt;

          let statusBadgeHtml = "";
          let btnText = "START BIG MOCK ➔";
          if (hasActive) {
            statusBadgeHtml = `<span style="background:#FEF3C7; color:#B45309; border:1px solid #FDE68A; padding:4px 12px; border-radius:999px; font-size:11.5px; font-weight:850;">ACTIVE ATTEMPT IN PROGRESS • RESUME</span>`;
            btnText = "Resume Big Mock ➔";
          } else if (hasPassed) {
            statusBadgeHtml = `<span style="background:#DCFCE7; color:#166534; border:1px solid #BBF7D0; padding:4px 12px; border-radius:999px; font-size:11.5px; font-weight:850;">MODULE 3 MOCK PASSED ✓ (${bestScore}/30)</span>`;
            btnText = "Retake Grand Mock 🔄";
          } else if (attemptsCount > 0) {
            const latestScore = mockStatus.latestAttempt ? mockStatus.latestAttempt.score : 0;
            statusBadgeHtml = `<span style="background:#FEE2E2; color:#B91C1C; border:1px solid #FECACA; padding:4px 12px; border-radius:999px; font-size:11.5px; font-weight:850;">NOT PASSED (${latestScore}/30) • RETRY</span>`;
            btnText = "Retry Big Mock 🔄";
          } else {
            statusBadgeHtml = `<span style="background:#E0F2FE; color:#0369A1; border:1px solid #BAE6FD; padding:4px 12px; border-radius:999px; font-size:11.5px; font-weight:850;">MILESTONE ASSESSMENT • READY</span>`;
            btnText = "START BIG MOCK ➔";
          }

          return `
            <div class="neet-m3-mock-banner-card" style="background: linear-gradient(135deg, #F0FDFA 0%, #E8F7F3 50%, #E0F2FE 100%); border: 2px solid #0F766E; border-radius: 20px; padding: 28px 32px; box-shadow: 0 10px 25px -5px rgba(15, 118, 110, 0.12); margin-top:20px;">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:20px;">
                <div style="max-width:720px;">
                  <div style="display:inline-flex; align-items:center; gap:8px; background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:12px;">
                    ${window.getNEETIcon("award", 13, 2, "#ffffff")}
                    <span>NEET Foundation • Module 3 Milestone Assessment</span>
                  </div>
                  <h2 style="font-size:24px; font-weight:900; color:#12355B; margin:0 0 8px; line-height:1.3;">
                    MODULE 3 BIG MOCK
                  </h2>
                  <div style="font-size:16px; font-weight:800; color:#0F766E; margin-bottom:10px;">
                    Human Body & Life Processes
                  </div>
                  <p style="font-size:14px; line-height:1.6; color:#334155; margin:0 0 16px;">
                    Comprehensive milestone evaluation spanning cell specialization, digestive absorption, alveolar gas exchange, cardiac double circulation, nephron homeostasis, musculoskeletal levers, neural reflexes, and endocrine coordination across all 8 foundational chapters.
                  </p>

                  <!-- Rules Pills -->
                  <div style="display:flex; flex-wrap:wrap; gap:10px; font-size:12.5px; font-weight:750;">
                    <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; padding:5px 12px; border-radius:8px; display:inline-flex; align-items:center; gap:6px;">
                      ${window.getNEETIcon("clipboard", 13, 2, "#0F766E")}
                      30 Questions
                    </span>
                    <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; padding:5px 12px; border-radius:8px; display:inline-flex; align-items:center; gap:6px;">
                      ${window.getNEETIcon("clock", 13, 2, "#0F766E")}
                      40 Minutes
                    </span>
                    <span style="background:#ffffff; border:1px solid #CBD5E1; color:#16A34A; padding:5px 12px; border-radius:8px; display:inline-flex; align-items:center; gap:6px;">
                      ${window.getNEETIcon("check-circle", 13, 2, "#16A34A")}
                      70% to Pass (21/30)
                    </span>
                    <span style="background:#ffffff; border:1px solid #CBD5E1; color:#64748B; padding:5px 12px; border-radius:8px; display:inline-flex; align-items:center; gap:6px;">
                      No Negative Marking
                    </span>
                  </div>
                </div>

                <div style="text-align:center; min-width:220px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px; padding-top:8px;">
                  ${statusBadgeHtml}
                  <button id="btn-start-neet-m3-mock" class="neet-btn-start-mock" data-mod="3" style="background:#0F766E; color:#ffffff; border:none; border-radius:12px; padding:14px 28px; font-size:15px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 6px 18px rgba(15, 118, 110, 0.3); transition:all 0.2s ease;">
                    <span>${btnText}</span>
                    ${window.getNEETIcon("arrow-right", 16, 2.5, "#ffffff")}
                  </button>
                  ${attemptsCount > 0 && mockStatus && mockStatus.latestAttempt ? `
                    <button id="btn-view-neet-m3-latest-result" class="neet-btn-view-result" data-att-id="${mockStatus.latestAttempt.id}" data-mod="3" style="background:transparent; color:#0F766E; border:1.5px solid #0F766E; border-radius:8px; padding:6px 14px; font-size:12px; font-weight:800; cursor:pointer;">
                      View Latest Attempt (${mockStatus.latestAttempt.score}/30) 📊
                    </button>
                  ` : ''}
                </div>
              </div>
            </div>
          `;
        })()}

      </div>
    `;
  };

  // -----------------------------------------------------------------------
  // 2. RENDER MODULE 3 CHAPTER VIEW (Router & Stepper)
  // -----------------------------------------------------------------------
  window.renderNEETM3ChapterView = function(state, chSeq) {
    if (!state) state = window.AppState || {};
    const chNum = Number(chSeq || state.neetActiveChapterNum || state.neetActiveChapterSeq || (window.AppState && window.AppState.neetActiveChapterSeq) || 1);
    const chapterMeta = (window.NEET_M3_CHAPTERS || []).find(c => c.num === chNum) || window.NEET_M3_CHAPTERS[0];
    const completedSet = new Set((state.neetCompletedChapters || (window.AppState && window.AppState.neetCompletedChapters) || []).map(id => Number(id)));
    const isCompleted = completedSet.has(chapterMeta.id) || (state.neetCompletedChapterNums && state.neetCompletedChapterNums.includes(chNum));

    // Schedule chapter visualizers and quiz state loading
    setTimeout(() => {
      if (typeof window.initM3ChapterInteractions === "function") {
        window.initM3ChapterInteractions(chNum);
      }
    }, 60);

    // Render inner content from chapter specific renderer
    let innerContent = "";
    if (chNum === 1 && window.renderNEETM3Chapter1) {
      innerContent = window.renderNEETM3Chapter1(state, chapterMeta, isCompleted, true);
    } else if (chNum === 2 && window.renderNEETM3Chapter2) {
      innerContent = window.renderNEETM3Chapter2(state, chapterMeta, isCompleted, true);
    } else if (chNum === 3 && window.renderNEETM3Chapter3) {
      innerContent = window.renderNEETM3Chapter3(state, chapterMeta, isCompleted, true);
    } else if (chNum === 4 && window.renderNEETM3Chapter4) {
      innerContent = window.renderNEETM3Chapter4(state, chapterMeta, isCompleted, true);
    } else if (chNum === 5 && window.renderNEETM3Chapter5) {
      innerContent = window.renderNEETM3Chapter5(state, chapterMeta, isCompleted, true);
    } else if (chNum === 6 && window.renderNEETM3Chapter6) {
      innerContent = window.renderNEETM3Chapter6(state, chapterMeta, isCompleted, true);
    } else if (chNum === 7 && window.renderNEETM3Chapter7) {
      innerContent = window.renderNEETM3Chapter7(state, chapterMeta, isCompleted, true);
    } else if (chNum === 8 && window.renderNEETM3Chapter8) {
      innerContent = window.renderNEETM3Chapter8(state, chapterMeta, isCompleted, true);
    } else {
      innerContent = `<div style="padding:40px; text-align:center;">Chapter ${chNum} content loading...</div>`;
    }

    const prevCh = chNum > 1 ? chNum - 1 : null;
    const nextCh = chNum < 8 ? chNum + 1 : null;

    return `
      <div class="neet-m3-chapter-view-wrapper animate-fade-in" style="max-width:1100px; margin:0 auto; padding:20px 20px 80px;">
        
        <!-- BREADCRUMB & NAVIGATION BAR -->
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:24px; padding-bottom:16px; border-bottom:1px solid #E2E8F0;">
          <div style="display:flex; align-items:center; gap:8px; font-size:13.5px; font-weight:750; color:#64748B;">
            <a href="#" class="neet-btn-back-to-module" data-mod="3" style="color:#0F766E; text-decoration:none; display:inline-flex; align-items:center; gap:4px;">
              ${window.getNEETIcon("arrow-left", 14, 2, "#0F766E")}
              <span>Module 03 Overview</span>
            </a>
            <span>/</span>
            <span style="color:#12355B;">Chapter 0${chapterMeta.num}: ${chapterMeta.title}</span>
          </div>

          <div style="display:flex; align-items:center; gap:10px;">
            <button type="button" class="btn-open-m3-lab-scenario" data-scenario="run" style="background:#F0FDFA; color:#0F766E; border:1px solid #99F6E4; border-radius:8px; padding:6px 14px; font-size:12.5px; font-weight:800; cursor:pointer; display:inline-flex; align-items:center; gap:6px;">
              ${window.getNEETIcon("activity", 14, 2, "#0F766E")}
              <span>Integration Lab</span>
            </button>
            <a href="#" class="neet-btn-back-to-module" data-mod="3" style="background:#E2E8F0; color:#334155; border:none; border-radius:8px; padding:6px 14px; font-size:12.5px; font-weight:800; text-decoration:none; display:inline-flex; align-items:center; gap:6px;">
              <span>Close Chapter</span>
            </a>
          </div>
        </div>

        <!-- MAIN CHAPTER CONTENT INJECTION -->
        ${innerContent}

        <!-- BOTTOM STEPPER NAVIGATION -->
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px; margin-top:40px; padding-top:24px; border-top:1.5px solid #CBD5E1;">
          <div>
            ${prevCh ? `
              <button type="button" class="neet-btn-open-chapter" data-mod="3" data-seq="${prevCh}" data-ch="${prevCh}" style="background:#ffffff; color:#0F766E; border:1.5px solid #0F766E; border-radius:10px; padding:10px 18px; font-size:13px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px;">
                ${window.getNEETIcon("arrow-left", 14, 2, "#0F766E")}
                <span>Previous: Ch 0${prevCh}</span>
              </button>
            ` : '<div></div>'}
          </div>

          <div>
            <a href="#" class="neet-btn-back-to-module" data-mod="3" style="background:#F1F5F9; color:#475569; text-decoration:none; border-radius:10px; padding:10px 20px; font-size:13px; font-weight:800; display:inline-flex; align-items:center; gap:6px;">
              ${window.getNEETIcon("grid", 14, 2, "#475569")}
              <span>Module 03 Roadmap</span>
            </a>
          </div>

          <div>
            ${nextCh ? `
              <button type="button" class="neet-btn-open-chapter" data-mod="3" data-seq="${nextCh}" data-ch="${nextCh}" style="background:#0F766E; color:#ffffff; border:none; border-radius:10px; padding:10px 20px; font-size:13px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 12px rgba(15,118,110,0.2);">
                <span>Next: Ch 0${nextCh}</span>
                ${window.getNEETIcon("arrow-right", 14, 2, "#ffffff")}
              </button>
            ` : `
              <button type="button" id="btn-start-neet-m3-mock" class="neet-btn-start-mock" data-mod="3" style="background:#0F766E; color:#ffffff; border:none; border-radius:10px; padding:11px 22px; font-size:14px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 12px rgba(15,118,110,0.25);">
                <span>Take Module 03 Big Mock</span>
                ${window.getNEETIcon("award", 15, 2, "#ffffff")}
              </button>
            `}
          </div>
        </div>

      </div>
    `;
  };

  // -----------------------------------------------------------------------
  // 3. RENDER ACTIVE MODULE 3 BIG MOCK EXAM INTERFACE
  // -----------------------------------------------------------------------
  window.renderNEETM3MockExamHTML = function(state, modSeq = 3) {
    if (!state) state = window.AppState || {};
    const mock = state.activeNEETMock || (window.AppState && window.AppState.activeNEETMock);
    if (!mock || !mock.questions || mock.questions.length === 0) {
      return `
        <div style="padding:60px 20px; text-align:center; max-width:600px; margin:0 auto;">
          <div class="spinner color-primary" style="margin:0 auto 16px;"></div>
          <h3 style="font-size:18px; font-weight:800; color:#12355B;">Loading Module 3 Big Mock...</h3>
          <p style="color:#64748B; font-size:14px;">Preparing 30 foundational questions on Human Body & Life Processes and server timer.</p>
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

    // Module 3 Exact 8 Chapter Names
    const chNames = [
      "The Human Body — From Cells to Systems",
      "Digestion & Nutrition — Turning Food into Usable Materials",
      "Breathing & Respiration — How the Body Gets and Uses Oxygen",
      "Blood & Circulation — The Body's Transport Network",
      "Excretion & Homeostasis — How the Body Maintains Balance",
      "Movement & The Musculoskeletal System — How the Body Moves",
      "The Nervous System — Sensing, Thinking & Responding",
      "Hormones & Integrated Body Control — The Body's Chemical Messengers"
    ];
    const chName = chNames[q.chapter_order - 1] || `Chapter ${q.chapter_order}`;
    const diff = (q.difficulty || "medium").toUpperCase();

    // Navigator Palette (1 to 30)
    const paletteBtnsHTML = mock.questions.map((item, idx) => {
      const num = item.question_order;
      const isCurrent = idx === qIndex;
      const isAns = Boolean(answers[num]);
      let cls = "neet-mock-pal-btn";
      if (isCurrent) cls += " current";
      else if (isAns) cls += " answered";
      else cls += " unanswered";

      return `
        <button type="button" class="${cls}" data-goto-q="${idx}" title="Jump to Question ${num}">
          ${num}
        </button>
      `;
    }).join("");

    // Options A, B, C, D (Completely clickable anywhere on card)
    const options = [
      { key: "A", text: q.option_a },
      { key: "B", text: q.option_b },
      { key: "C", text: q.option_c },
      { key: "D", text: q.option_d }
    ];

    const optionsHTML = options.map(opt => {
      const isSel = selectedOpt === opt.key;
      return `
        <div class="neet-mock-opt-card ${isSel ? 'selected' : ''}" data-opt-key="${opt.key}" tabindex="0" role="radio" aria-checked="${isSel}" style="outline:none;">
          <div class="neet-mock-opt-badge" style="pointer-events:none;">${opt.key}</div>
          <div class="neet-mock-opt-text" style="pointer-events:none;">${opt.text}</div>
        </div>
      `;
    }).join("");

    // Confirmation Modal Overlay
    let confirmModalHTML = "";
    if (state.showNEETMockSubmitModal || (window.AppState && window.AppState.showNEETMockSubmitModal)) {
      confirmModalHTML = `
        <div class="neet-modal-overlay" style="position:fixed; top:0; left:0; right:0; bottom:0; width:100vw; height:100vh; background:rgba(18, 53, 91, 0.75); backdrop-filter:blur(6px); display:flex; align-items:center; justify-content:center; z-index:999999; padding:20px;">
          <div class="neet-modal-card" style="background:#ffffff; border-radius:20px; max-width:480px; width:100%; padding:32px 28px; text-align:center; box-shadow:0 25px 60px -15px rgba(0,0,0,0.4); border:1px solid #E2E8F0;">
            <div style="width:58px; height:58px; border-radius:50%; background:#E8F7F3; color:#0F766E; display:flex; align-items:center; justify-content:center; margin:0 auto 16px;">
              ${window.getNEETIcon("award", 28, 2, "#0F766E")}
            </div>
            <h3 style="font-size:21px; font-weight:850; color:#12355B; margin:0 0 8px;">Submit Module 3 Big Mock?</h3>
            <p style="font-size:14px; color:#475569; margin:0 0 20px; line-height:1.6;">
              You have answered <strong style="color:#12355B;">${answeredCount} out of ${totalQ}</strong> questions.<br/>
              ${unansweredCount > 0 
                ? `<span style="display:inline-block; margin-top:10px; color:#B45309; font-weight:750; background:#FEF3C7; border:1px solid #FDE68A; padding:6px 14px; border-radius:8px; font-size:13px;">You have ${unansweredCount} unanswered question${unansweredCount > 1 ? 's' : ''}.</span>` 
                : '<span style="display:inline-block; margin-top:10px; color:#166534; font-weight:750; background:#DCFCE7; border:1px solid #BBF7D0; padding:6px 14px; border-radius:8px; font-size:13px;">All 30 questions answered!</span>'}
            </p>

            <div style="display:flex; gap:12px; justify-content:center; align-items:center;">
              <button id="btn-cancel-neet-mock-submit" class="neet-btn-cancel-submit" style="padding:10px 18px; font-weight:750; font-size:13.5px; border-radius:10px; cursor:pointer; border:1.5px solid #CBD5E1; background:#ffffff; color:#475569;">
                Cancel & Continue Test
              </button>
              <button id="btn-confirm-neet-mock-submit" class="neet-btn-confirm-submit" style="padding:10px 22px; background:#0F766E; border:1.5px solid #0F766E; color:#ffffff; font-weight:850; font-size:13.5px; border-radius:10px; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.35);">
                Submit Final Mock ➔
              </button>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="neet-mock-workspace animate-fade-in" style="max-width:1160px; margin:0 auto; padding:20px;">
        <!-- TOP EXAM BAR -->
        <div class="neet-mock-header-bar" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:16px 24px; margin-bottom:20px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px; box-shadow:0 4px 12px rgba(18,53,91,0.04);">
          <div style="display:flex; align-items:center; gap:12px;">
            <span style="background:#E8F7F3; color:#0F766E; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
              HUMAN BODY & LIFE PROCESSES • MODULE 3 BIG MOCK
            </span>
            <span style="font-size:14px; font-weight:800; color:#12355B;">
              Question ${qNum} of ${totalQ}
            </span>
          </div>

          <div style="display:flex; align-items:center; gap:16px;">
            <div class="neet-mock-timer-box" style="display:inline-flex; align-items:center; gap:8px; background:#F8FAFC; border:1.5px solid #CBD5E1; padding:6px 14px; border-radius:10px; font-size:13px; font-weight:700; color:#334155;">
              ${window.getNEETIcon("clock", 15, 2, "#0F766E")}
              <span>Time Remaining:</span>
              <strong id="neet-mock-timer-display" class="${mock.remainingSeconds <= 300 ? 'warning-pulse-neet' : ''}" style="font-size:15px; font-weight:900; color:#0F766E; font-variant-numeric:tabular-nums;">
                ${window.formatNEETMockTimer ? window.formatNEETMockTimer(mock.remainingSeconds) : Math.floor(mock.remainingSeconds/60) + ':' + (mock.remainingSeconds%60 < 10 ? '0' : '') + (mock.remainingSeconds%60)}
              </strong>
            </div>

            <button id="btn-trigger-neet-mock-submit" style="background:#0F766E; color:#ffffff; border:none; border-radius:10px; padding:8px 18px; font-size:13px; font-weight:800; cursor:pointer; display:inline-flex; align-items:center; gap:6px; box-shadow:0 4px 12px rgba(15,118,110,0.25);">
              <span>Submit Mock</span>
              ${window.getNEETIcon("arrow-right", 14, 2, "#ffffff")}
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

              <div class="neet-mock-options-list" style="display:flex; flex-direction:column; gap:12px; margin-bottom:28px;">
                ${optionsHTML}
              </div>

              <div class="neet-mock-q-actions" style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #F1F5F9; padding-top:18px;">
                <button id="btn-neet-mock-prev" style="padding:10px 20px; font-size:13.5px; font-weight:750; border-radius:8px; border:1.5px solid #CBD5E1; background:#ffffff; color:#475569; cursor:${qIndex === 0 ? 'not-allowed' : 'pointer'}; opacity:${qIndex === 0 ? '0.45' : '1'};" ${qIndex === 0 ? 'disabled' : ''}>
                  ← Previous
                </button>

                ${selectedOpt ? `<button id="btn-neet-mock-clear" style="padding:8px 14px; font-size:12.5px; font-weight:750; border-radius:8px; border:1px solid #FECACA; background:#FEF2F2; color:#DC2626; cursor:pointer;">Clear Selection</button>` : '<div></div>'}

                <button id="btn-neet-mock-next" style="padding:10px 22px; font-size:13.5px; font-weight:850; border-radius:8px; border:none; background:#0F766E; color:#ffffff; cursor:pointer; box-shadow:0 4px 12px rgba(15,118,110,0.25);">
                  ${qIndex === totalQ - 1 ? 'Review & Submit ➔' : 'Next Question →'}
                </button>
              </div>
            </div>
          </div>

          <!-- PALETTE SIDEBAR -->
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
                  <span>Finish & Submit Test</span>
                  ${window.getNEETIcon("check-circle", 15, 2, "#ffffff")}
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
  // 4. RENDER COMPREHENSIVE MODULE 3 BIG MOCK RESULT DASHBOARD
  // -----------------------------------------------------------------------
  window.renderNEETM3MockResultHTML = function(state, modSeq = 3) {
    if (!state) state = window.AppState || {};
    const res = state.neetMockResult || (window.AppState && window.AppState.neetMockResult);
    if (!res) {
      return `
        <div style="padding:60px 20px; text-align:center; max-width:600px; margin:0 auto;">
          <p style="color:#64748B;">No mock test result found for Module 3.</p>
          <button id="btn-back-to-module3-from-result" class="neet-btn-back-module" data-mod="3" style="background:#0F766E; color:#ffffff; border:none; padding:10px 20px; border-radius:8px; font-weight:800; cursor:pointer;">
            ← Return to Module 3
          </button>
        </div>
      `;
    }

    const isPass = Boolean(res.passStatus || res.pass_status);
    const score = res.score !== undefined ? res.score : 0;
    const total = res.totalQuestions || 30;
    const pct = res.percentage !== undefined ? res.percentage : ((score / total) * 100).toFixed(1);
    const correctCount = res.correctCount || res.correct_count || 0;
    const incorrectCount = res.incorrectCount || res.incorrect_count || 0;
    const unansweredCount = res.unansweredCount || res.unanswered_count || 0;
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

    // Chapter Breakdown rows (Chapters 1 to 8)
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

    // Difficulty Breakdown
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

    // Question Reviews cards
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

      const optsHTML = opts.map(opt => {
        const isUserPick = r.selected_option === opt.key;
        const isOfficialCorrect = r.correct_option === opt.key;

        let cardStyle = "border:1.5px solid #E2E8F0; background:#F8FAFC;";
        let badgeStyle = "background:#E2E8F0; color:#475569;";
        let tagText = "";

        if (isOfficialCorrect) {
          cardStyle = "border:1.5px solid #16A34A; background:#F0FDF4;";
          badgeStyle = "background:#16A34A; color:#ffffff;";
          tagText = '<span style="color:#15803D; font-weight:800; font-size:11.5px; margin-left:auto;">✓ Correct Option</span>';
        } else if (isUserPick && !isCorrect) {
          cardStyle = "border:1.5px solid #EF4444; background:#FEF2F2;";
          badgeStyle = "background:#EF4444; color:#ffffff;";
          tagText = '<span style="color:#DC2626; font-weight:800; font-size:11.5px; margin-left:auto;">✗ Your Selection</span>';
        }

        return `
          <div style="display:flex; align-items:center; gap:10px; padding:10px 14px; border-radius:10px; ${cardStyle} margin-bottom:8px;">
            <div style="width:26px; height:26px; border-radius:6px; display:flex; align-items:center; justify-content:center; font-weight:850; font-size:12px; ${badgeStyle}">
              ${opt.key}
            </div>
            <div style="font-size:13.5px; color:#1E293B;">${opt.text}</div>
            ${tagText}
          </div>
        `;
      }).join("");

      return `
        <div class="neet-review-card" style="background:#ffffff; border:1.5px solid ${isCorrect ? '#86EFAC' : (isUnanswered ? '#CBD5E1' : '#FECACA')}; border-radius:14px; padding:20px 24px; margin-bottom:16px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <div style="display:flex; align-items:center; gap:8px;">
              <span style="font-weight:900; color:${isCorrect ? '#16A34A' : (isUnanswered ? '#64748B' : '#EF4444')}; font-size:15px;">
                ${isCorrect ? '✓' : (isUnanswered ? '⚪' : '✗')} Question ${qNum}
              </span>
              <span style="background:#F1F5F9; color:#475569; font-size:11px; font-weight:700; padding:2px 8px; border-radius:6px;">Ch 0${r.chapter_order} • ${r.chapter_name}</span>
              <span style="background:#F1F5F9; color:#475569; font-size:11px; font-weight:700; padding:2px 8px; border-radius:6px;">${diff}</span>
            </div>

            <div style="font-size:12px; font-weight:800; color:${isCorrect ? '#16A34A' : (isUnanswered ? '#64748B' : '#EF4444')};">
              ${isCorrect ? '+1 Mark (Correct)' : (isUnanswered ? '0 Marks (Unanswered)' : '0 Marks (Incorrect)')}
            </div>
          </div>

          <div style="font-size:14.5px; font-weight:750; color:#0F172A; margin-bottom:14px; line-height:1.5;">
            ${r.question_text.replace(/\n/g, "<br/>")}
          </div>

          <div style="margin-bottom:14px;">
            ${optsHTML}
          </div>

          <!-- Educational Explanation Box -->
          <div style="background:#F0FDFA; border:1px solid #CCFBF1; border-left:4px solid #0F766E; border-radius:8px; padding:12px 16px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              Step-by-Step Educational Explanation:
            </div>
            <div style="font-size:13.5px; color:#134E4A; line-height:1.55; white-space:pre-line;">
              ${r.explanation}
            </div>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="neet-mock-result-container animate-fade-in" style="max-width:1080px; margin:0 auto; padding:24px 20px;">
        <!-- TOP ACTION BAR -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
          <button id="btn-back-to-module3-from-result" class="neet-btn-back-module" data-mod="3" style="background:#ffffff; border:1.5px solid #CBD5E1; color:#334155; padding:8px 16px; border-radius:8px; font-size:13px; font-weight:750; cursor:pointer; display:inline-flex; align-items:center; gap:6px;">
            ${window.getNEETIcon("arrow-left", 14, 2, "#334155")}
            <span>Back to Module 3</span>
          </button>

          <button id="btn-back-to-dash-from-result" class="neet-btn-back-modules" style="background:#ffffff; border:1.5px solid #0F766E; color:#0F766E; padding:8px 16px; border-radius:8px; font-size:13px; font-weight:800; cursor:pointer; display:inline-flex; align-items:center; gap:6px;">
            <span>All Modules Dashboard</span>
            ${window.getNEETIcon("arrow-right", 14, 2, "#0F766E")}
          </button>
        </div>

        <!-- HERO RESULT BANNER -->
        <div style="background:${isPass ? 'linear-gradient(135deg, #0F766E 0%, #115E59 50%, #16A34A 100%)' : 'linear-gradient(135deg, #1E293B 0%, #334155 100%)'}; border-radius:20px; padding:32px 36px; color:#ffffff; box-shadow:0 10px 30px rgba(18,53,91,0.15); margin-bottom:24px;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:20px;">
            <div>
              <div style="display:inline-flex; align-items:center; gap:8px; padding:4px 14px; background:rgba(255,255,255,0.2); border-radius:999px; font-size:12px; font-weight:850; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:10px;">
                ${isPass ? 'Assessment Passed • Module 3 Complete' : 'Assessment Result • Retry Available'}
              </div>
              <h1 style="font-size:30px; font-weight:900; margin:0 0 6px; letter-spacing:-0.5px; line-height:1.2;">
                ${isPass ? 'Module 3 Big Mock Passed' : 'Module 3 Big Mock Not Passed'}
              </h1>
              <div style="font-size:15px; font-weight:700; opacity:0.95; margin-bottom:8px;">
                Human Body & Life Processes
              </div>
              <p style="font-size:14px; opacity:0.9; margin:0; max-width:620px; line-height:1.6;">
                ${isPass 
                  ? 'Congratulations! You demonstrated a comprehensive understanding of human organization, digestive enzymes, alveolar gas exchange, double circulation, renal homeostasis, musculoskeletal mechanics, neural reflexes, and hormonal regulation across all 8 chapters.' 
                  : 'A score of 70% (21/30 correct answers) is required to pass the Module 3 Big Mock. Review your chapter analysis below, strengthen your understanding, and retry the assessment.'}
              </p>
            </div>

            <div style="background:rgba(255,255,255,0.15); border:1.5px solid rgba(255,255,255,0.25); border-radius:16px; padding:18px 24px; text-align:center; min-width:180px;">
              <div style="font-size:12px; font-weight:850; text-transform:uppercase; letter-spacing:0.5px; opacity:0.9;">Your Score</div>
              <div style="font-size:36px; font-weight:900; margin:4px 0 2px;">${score} / ${total}</div>
              <div style="font-size:15px; font-weight:850; color:${isPass ? '#86EFAC' : '#FDE047'};">${pct}% — ${isPass ? 'PASS' : 'FAIL'}</div>
            </div>
          </div>

          <div style="display:flex; gap:12px; margin-top:24px; flex-wrap:wrap;">
            ${isPass ? `
              <button id="btn-result-continue-next-module" style="background:#ffffff; color:#0F766E; border:none; padding:12px 24px; border-radius:10px; font-weight:850; font-size:14px; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 12px rgba(0,0,0,0.15);">
                <span>Continue to Module 4</span>
                ${window.getNEETIcon("arrow-right", 15, 2, "#0F766E")}
              </button>
            ` : `
              <button id="btn-result-retry-neet-mock" style="background:#0F766E; color:#ffffff; border:1.5px solid #ffffff; padding:12px 24px; border-radius:10px; font-weight:850; font-size:14px; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 12px rgba(0,0,0,0.2);">
                <span>Retry Big Mock 🔄</span>
              </button>
            `}
            <button id="btn-scroll-to-reviews" style="background:rgba(255,255,255,0.2); color:#ffffff; border:1px solid rgba(255,255,255,0.4); padding:12px 20px; border-radius:10px; font-weight:750; font-size:14px; cursor:pointer;">
              Review Answers 📖
            </button>
          </div>
        </div>

        <!-- 4 METRIC CARDS -->
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap:14px; margin-bottom:28px;">
          <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:14px; padding:16px; text-align:center;">
            <div style="font-size:26px; font-weight:900; color:#16A34A;">${correctCount}</div>
            <div style="font-size:12px; font-weight:800; color:#64748B; text-transform:uppercase;">Correct Answers</div>
          </div>

          <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:14px; padding:16px; text-align:center;">
            <div style="font-size:26px; font-weight:900; color:#EF4444;">${incorrectCount}</div>
            <div style="font-size:12px; font-weight:800; color:#64748B; text-transform:uppercase;">Incorrect Answers</div>
          </div>

          <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:14px; padding:16px; text-align:center;">
            <div style="font-size:26px; font-weight:900; color:#64748B;">${unansweredCount}</div>
            <div style="font-size:12px; font-weight:800; color:#64748B; text-transform:uppercase;">Unanswered</div>
          </div>

          <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:14px; padding:16px; text-align:center;">
            <div style="font-size:26px; font-weight:900; color:#0F766E;">${window.formatNEETMockTimer ? window.formatNEETMockTimer(timeUsedSec) : timeUsedSec + 's'}</div>
            <div style="font-size:12px; font-weight:800; color:#64748B; text-transform:uppercase;">Time Used</div>
          </div>
        </div>

        <!-- ANALYTICS GRID: CHAPTER-WISE BREAKDOWN + DIFFICULTY & RECOMMENDATIONS -->
        <div style="display:grid; grid-template-columns: 1.2fr 0.8fr; gap:20px; margin-bottom:32px;">
          <!-- Left: Chapter Breakdown -->
          <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:22px 26px;">
            <div style="font-size:15px; font-weight:850; color:#12355B; margin-bottom:14px;">
              Chapter Performance
            </div>
            <div>
              ${chRowsHTML}
            </div>
          </div>

          <!-- Right: Difficulty & Recommendations -->
          <div style="display:flex; flex-direction:column; gap:20px;">
            <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:20px 22px;">
              <div style="font-size:14px; font-weight:850; color:#12355B; margin-bottom:12px;">
                Difficulty Performance
              </div>
              <div style="display:flex; gap:10px; flex-wrap:wrap;">
                ${diffPillsHTML}
              </div>
            </div>

            <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:20px 22px; flex:1;">
              <div style="font-size:14px; font-weight:850; color:#12355B; margin-bottom:12px; display:flex; align-items:center; gap:6px;">
                ${window.getNEETIcon("compass", 16, 2, "#0F766E")}
                <span>Targeted Recommendations</span>
              </div>
              <div>
                ${recsHTML}
              </div>
            </div>
          </div>
        </div>

        <!-- QUESTION-BY-QUESTION REVIEW SECTION -->
        <div id="neet-mock-reviews-anchor" style="margin-top:36px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px; margin-bottom:20px;">
            <div>
              <h3 style="font-size:21px; font-weight:850; color:#12355B; margin:0 0 4px;">
                Review Answers
              </h3>
              <p style="font-size:13.5px; color:#64748B; margin:0;">
                Examine detailed scientific explanations for all 30 questions.
              </p>
            </div>

            <div style="display:flex; gap:6px; background:#F1F5F9; border:1px solid #E2E8F0; border-radius:8px; padding:3px;">
              <button class="neet-review-filter-btn ${currentFilter === 'all' ? 'active' : ''}" data-review-filter="all" style="border:none; background:${currentFilter === 'all' ? '#0F766E' : 'transparent'}; color:${currentFilter === 'all' ? '#ffffff' : '#475569'}; padding:6px 12px; border-radius:6px; font-size:12px; font-weight:750; cursor:pointer;">
                All (30)
              </button>
              <button class="neet-review-filter-btn ${currentFilter === 'correct' ? 'active' : ''}" data-review-filter="correct" style="border:none; background:${currentFilter === 'correct' ? '#16A34A' : 'transparent'}; color:${currentFilter === 'correct' ? '#ffffff' : '#16A34A'}; padding:6px 12px; border-radius:6px; font-size:12px; font-weight:750; cursor:pointer;">
                Correct (${correctCount})
              </button>
              <button class="neet-review-filter-btn ${currentFilter === 'incorrect' ? 'active' : ''}" data-review-filter="incorrect" style="border:none; background:${currentFilter === 'incorrect' ? '#EF4444' : 'transparent'}; color:${currentFilter === 'incorrect' ? '#ffffff' : '#EF4444'}; padding:6px 12px; border-radius:6px; font-size:12px; font-weight:750; cursor:pointer;">
                Incorrect (${incorrectCount})
              </button>
              <button class="neet-review-filter-btn ${currentFilter === 'unanswered' ? 'active' : ''}" data-review-filter="unanswered" style="border:none; background:${currentFilter === 'unanswered' ? '#64748B' : 'transparent'}; color:${currentFilter === 'unanswered' ? '#ffffff' : '#64748B'}; padding:6px 12px; border-radius:6px; font-size:12px; font-weight:750; cursor:pointer;">
                Unanswered (${unansweredCount})
              </button>
            </div>
          </div>

          <div>
            ${reviewCardsHTML}
          </div>
        </div>
      </div>
    `;
  };

  // -------------------------------------------------------------------------
  // 5. GLOBAL MOCK DELEGATION WRAPPERS (DISPATCHES M3 vs M2 vs M1)
  // -------------------------------------------------------------------------
  const origRenderExam = window.renderNEETMockExamHTML;
  window.renderNEETMockExamHTML = function(state, modSeq = 1) {
    const curMod = (state && state.neetActiveModuleSeq) || (window.AppState && window.AppState.neetActiveModuleSeq) || (state && state.activeNEETMock && state.activeNEETMock.moduleId) || modSeq;
    if (curMod === 3) {
      return window.renderNEETM3MockExamHTML(state, 3);
    }
    return origRenderExam ? origRenderExam(state, modSeq) : "";
  };

  const origRenderResult = window.renderNEETMockResultHTML;
  window.renderNEETMockResultHTML = function(state, modSeq = 1) {
    const curMod = (state && state.neetActiveModuleSeq) || (window.AppState && window.AppState.neetActiveModuleSeq) || (state && state.neetMockResult && state.neetMockResult.moduleId) || modSeq;
    if (curMod === 3) {
      return window.renderNEETM3MockResultHTML(state, 3);
    }
    return origRenderResult ? origRenderResult(state, modSeq) : "";
  };

  const origSubmitNEETModuleMock = window.submitNEETModuleMock;
  window.submitNEETModuleMock = async function(moduleId = 1, isAutoSubmit = false) {
    if (window.AppState) {
      window.AppState.neetActiveModuleSeq = moduleId;
    }
    if (origSubmitNEETModuleMock) {
      await origSubmitNEETModuleMock(moduleId, isAutoSubmit);
      if (moduleId === 3 && window.AppState && window.AppState.neetMockResult) {
        const data = window.AppState.neetMockResult;
        if (!window.AppState.neetM3MockStatus) {
          window.AppState.neetM3MockStatus = {
            success: true,
            moduleId: 3,
            totalQuestions: 30,
            isUnlocked: true,
            attemptsCount: 0,
            hasActiveAttempt: false,
            hasPassed: false,
            bestScore: 0,
            latestAttempt: null
          };
        }
        window.AppState.neetM3MockStatus.attemptsCount = (window.AppState.neetM3MockStatus.attemptsCount || 0) + 1;
        window.AppState.neetM3MockStatus.hasActiveAttempt = false;
        if (data.passStatus) {
          window.AppState.neetM3MockStatus.hasPassed = true;
          window.AppState.neetM3MockStatus.bestScore = Math.max(window.AppState.neetM3MockStatus.bestScore || 0, data.score);
        }
        window.AppState.neetM3MockStatus.latestAttempt = data;
        if (typeof window.refreshNEETView === "function") window.refreshNEETView();
      }
    }
  };

  const origStartNEETModuleMock = window.startNEETModuleMock;
  window.startNEETModuleMock = async function(moduleId = 1, forceNew = false) {
    if (window.AppState) {
      window.AppState.neetActiveModuleSeq = moduleId;
    }
    if (origStartNEETModuleMock) {
      return origStartNEETModuleMock(moduleId, forceNew);
    }
  };

  const origLoadNEETMockAttemptReview = window.loadNEETMockAttemptReview;
  window.loadNEETMockAttemptReview = async function(attemptId, moduleId = 1) {
    if (window.AppState) {
      window.AppState.neetActiveModuleSeq = moduleId;
    }
    if (origLoadNEETMockAttemptReview) {
      return origLoadNEETMockAttemptReview(attemptId, moduleId);
    }
  };

  // -----------------------------------------------------------------------
  // 6. GLOBAL CLICK & KEYBOARD EVENT ROUTER FOR MODULE 3
  // -----------------------------------------------------------------------
  function safeRefreshM3() {
    if (typeof window.refreshNEETView === "function") {
      window.refreshNEETView();
    } else if (typeof window.switchView === "function") {
      window.switchView("neet");
    } else if (typeof window.renderApp === "function") {
      window.renderApp();
    }
  }

  document.addEventListener("click", function(e) {
    // 1. Open Chapter Button Clicked
    var openBtn = e.target.closest(".neet-btn-open-chapter");
    if (openBtn) {
      var mod = openBtn.getAttribute("data-mod");
      if (mod === "3") {
        e.preventDefault();
        e.stopPropagation();
        var seq = parseInt(openBtn.getAttribute("data-seq") || openBtn.getAttribute("data-ch"), 10);
        if (window.AppState) {
          window.AppState.activeView = "neet";
          window.AppState.neetView = "chapter";
          window.AppState.neetViewMode = "chapter";
          window.AppState.neetActiveModuleSeq = 3;
          window.AppState.neetActiveChapterSeq = seq;
          window.AppState.neetActiveChapterNum = seq;
        }
        safeRefreshM3();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }

    // 2. Open Integration Lab Clicked
    var labBtn = e.target.closest("#btn-open-m3-integration-lab, .btn-open-m3-lab-scenario");
    if (labBtn) {
      e.preventDefault();
      e.stopPropagation();
      var sc = labBtn.getAttribute("data-scenario") || "run";
      if (typeof window.openNEETM3IntegrationLab === "function") {
        window.openNEETM3IntegrationLab(sc);
      }
      return;
    }

    // 3. Back to Module 3 Overview
    var backModBtn = e.target.closest('.neet-btn-back-to-module[data-mod="3"]');
    if (backModBtn) {
      e.preventDefault();
      e.stopPropagation();
      if (typeof window.cancelNEETM3Anims === "function") {
        window.cancelNEETM3Anims();
      }
      if (window.AppState) {
        window.AppState.activeView = "neet";
        window.AppState.neetView = "module_detail";
        window.AppState.neetViewMode = "module_detail";
        window.AppState.neetActiveModuleSeq = 3;
      }
      safeRefreshM3();
      return;
    }

    // 4. Start or Resume Module 3 Big Mock
    var startM3MockBtn = e.target.closest("#btn-start-neet-m3-mock, .neet-btn-start-mock[data-mod='3']");
    if (startM3MockBtn) {
      e.preventDefault();
      e.stopPropagation();
      if (window.AppState) {
        window.AppState.neetActiveModuleSeq = 3;
      }
      if (typeof window.startNEETModuleMock === "function") {
        window.startNEETModuleMock(3);
      }
      return;
    }

    // 5. View Module 3 Past Attempt Result
    var viewM3ResultBtn = e.target.closest("#btn-view-neet-m3-latest-result, .neet-btn-view-result[data-mod='3']");
    if (viewM3ResultBtn) {
      e.preventDefault();
      e.stopPropagation();
      var attId = parseInt(viewM3ResultBtn.getAttribute("data-att-id"), 10);
      if (attId && typeof window.loadNEETMockAttemptReview === "function") {
        if (window.AppState) window.AppState.neetActiveModuleSeq = 3;
        window.loadNEETMockAttemptReview(attId, 3);
      }
      return;
    }

    // 6. Back to Module 3 from Result Screen
    var backToM3ResultBtn = e.target.closest("#btn-back-to-module3-from-result");
    if (backToM3ResultBtn) {
      e.preventDefault();
      e.stopPropagation();
      if (window.AppState) {
        window.AppState.neetViewMode = "module_detail";
        window.AppState.neetActiveModuleSeq = 3;
      }
      safeRefreshM3();
      return;
    }

    // 7. Retry Big Mock Button (from Result Screen)
    var retryMockBtn = e.target.closest("#btn-result-retry-neet-mock");
    if (retryMockBtn) {
      var curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || 3;
      if (curMod === 3) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (typeof window.startNEETModuleMock === "function") {
          window.startNEETModuleMock(3, true);
        }
        return;
      }
    }

    // 8. Continue to Next Module Button (from Result Screen)
    var contNextBtn = e.target.closest("#btn-result-continue-next-module");
    if (contNextBtn) {
      var curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || 3;
      if (curMod === 3) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (window.AppState) window.AppState.neetViewMode = "modules";
        safeRefreshM3();
        return;
      }
    }

    // 9. Scroll to Reviews Button (from Result Screen)
    var scrollReviewsBtn = e.target.closest("#btn-scroll-to-reviews");
    if (scrollReviewsBtn) {
      e.preventDefault();
      e.stopImmediatePropagation();
      var el = document.getElementById("neet-mock-reviews-anchor");
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    // 10. Review Filter Buttons (from Result Screen)
    var filterBtn = e.target.closest(".neet-review-filter-btn");
    if (filterBtn) {
      var curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || 3;
      if (curMod === 3) {
        e.preventDefault();
        e.stopImmediatePropagation();
        var filterVal = filterBtn.getAttribute("data-review-filter") || "all";
        if (window.AppState) window.AppState.neetMockReviewFilter = filterVal;
        safeRefreshM3();
        return;
      }
    }
  });

  // Keyboard accessibility: Enter or Space on .neet-mock-opt-card selects it
  document.addEventListener("keydown", function(e) {
    if (e.key === "Enter" || e.key === " ") {
      var optCard = document.activeElement && document.activeElement.closest(".neet-mock-opt-card");
      if (optCard) {
        e.preventDefault();
        optCard.click();
      }
    }
  });

})();
