/**
 * =======================================================================
 * NEET FOUNDATION MODULE 8: NEET CHALLENGE ZONE
 * "Integrate Knowledge. Analyze Evidence. Solve Scientific Problems."
 * 
 * Production educational capstone for Student Learning Platform.
 * 6 In-depth digital textbook chapters, 30 structured clinical worked examples
 * (strictly following the 9-part standard), 14 interactive SVG/Canvas simulation
 * engines, 4-question server-validated knowledge checks, the Final NEET
 * Foundation Capstone Lab ("The Medical Science Challenge Lab"), and the
 * complete Module 8 Big Module Mock (30-question assessment).
 * 
 * Strict constraints: Zero emojis, Zero point inflation, Medical Green theme (#0F766E).
 * Version: 20260917_neet_m8_v2_mock
 * =======================================================================
 */


// ================= SECTION 1: SIMULATION & VISUALIZATION ENGINES ================


// =========================================================================
// NEET MODULE 8: INTERACTIVE SIMULATION & VISUALIZATION ENGINES
// =========================================================================

// --- 1. THE LIVING BODY NETWORK & RUNNING MODE SIMULATOR (CHAPTER 1) ---
window.renderNEETM8LivingBodyNetwork = function() {
  return `
    <div class="neet-vis-box" style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:14px; padding:20px; margin:20px 0; box-shadow:0 4px 16px rgba(15,118,110,0.06);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
        <span style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; background:#E8F7F3; padding:4px 12px; border-radius:999px;">
          INTERACTIVE PHYSIOLOGY NETWORK
        </span>
        <span style="font-size:12px; color:#64748B;">Click any organ node to inspect inputs, outputs, and couplings</span>
      </div>

      <!-- Living Network SVG -->
      <div style="position:relative; width:100%; max-width:760px; margin:0 auto; background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:16px; overflow:hidden;">
        <svg viewBox="0 0 700 380" style="width:100%; height:auto; display:block;" id="m8-body-network-svg">
          <!-- Background Grid / Energy Pathways -->
          <defs>
            <linearGradient id="m8-vessel-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#EF4444" stop-opacity="0.7"/>
              <stop offset="50%" stop-color="#8B5CF6" stop-opacity="0.7"/>
              <stop offset="100%" stop-color="#3B82F6" stop-opacity="0.7"/>
            </linearGradient>
            <filter id="m8-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="glow"/>
              <feComposite in="SourceGraphic" in2="glow" operator="over"/>
            </filter>
          </defs>

          <!-- Interconnecting Circulation & Nervous Pathways -->
          <!-- Brain to Heart/Circulation -->
          <line x1="350" y1="50" x2="350" y2="180" stroke="#0F766E" stroke-width="2.5" stroke-dasharray="4 3" opacity="0.6"/>
          <!-- Lungs to Blood -->
          <line x1="200" y1="130" x2="350" y2="180" stroke="#EF4444" stroke-width="3" opacity="0.8"/>
          <!-- Blood to Brain -->
          <line x1="350" y1="180" x2="350" y2="50" stroke="#3B82F6" stroke-width="2.5" opacity="0.7"/>
          <!-- Digestive to Blood -->
          <line x1="180" y1="280" x2="350" y2="180" stroke="#10B981" stroke-width="3" opacity="0.7"/>
          <!-- Blood to Muscles -->
          <line x1="350" y1="180" x2="520" y2="130" stroke="#EF4444" stroke-width="3.5" opacity="0.85"/>
          <!-- Muscles to Blood -->
          <line x1="520" y1="130" x2="350" y2="180" stroke="#3B82F6" stroke-width="3" stroke-dasharray="4 2" opacity="0.85"/>
          <!-- Blood to Kidneys -->
          <line x1="350" y1="180" x2="520" y2="280" stroke="#6366F1" stroke-width="3" opacity="0.7"/>

          <!-- CENTRAL NODE: Cardiovascular & Blood Pool -->
          <g class="m8-organ-node" data-organ="blood" style="cursor:pointer;">
            <circle cx="350" cy="180" r="48" fill="#FFFFFF" stroke="#0F766E" stroke-width="3.5" filter="url(#m8-glow)"/>
            <circle cx="350" cy="180" r="42" fill="#F0FDFA"/>
            <text x="350" y="174" text-anchor="middle" font-size="12" font-weight="900" fill="#0F766E">CIRCULATION</text>
            <text x="350" y="190" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">Heart & Blood</text>
            <text x="350" y="202" text-anchor="middle" font-size="8.5" fill="#64748B">Central Transport</text>
          </g>

          <!-- NODE 1: Brain & Neuroendocrine -->
          <g class="m8-organ-node" data-organ="brain" style="cursor:pointer;">
            <circle cx="350" cy="50" r="36" fill="#FFFFFF" stroke="#6366F1" stroke-width="2.5"/>
            <circle cx="350" cy="50" r="31" fill="#EEF2FF"/>
            <text x="350" y="46" text-anchor="middle" font-size="11" font-weight="850" fill="#4338CA">BRAIN</text>
            <text x="350" y="60" text-anchor="middle" font-size="8.5" fill="#6366F1">Neural Control</text>
          </g>

          <!-- NODE 2: Respiratory / Lungs -->
          <g class="m8-organ-node" data-organ="lungs" style="cursor:pointer;">
            <circle cx="200" cy="130" r="38" fill="#FFFFFF" stroke="#0284C7" stroke-width="2.5"/>
            <circle cx="200" cy="130" r="33" fill="#F0F9FF"/>
            <text x="200" y="125" text-anchor="middle" font-size="11" font-weight="850" fill="#0369A1">LUNGS</text>
            <text x="200" y="139" text-anchor="middle" font-size="8.5" fill="#0284C7">O2 / CO2 Flux</text>
          </g>

          <!-- NODE 3: Digestive System -->
          <g class="m8-organ-node" data-organ="digestive" style="cursor:pointer;">
            <circle cx="180" cy="280" r="38" fill="#FFFFFF" stroke="#10B981" stroke-width="2.5"/>
            <circle cx="180" cy="280" r="33" fill="#ECFDF5"/>
            <text x="180" y="275" text-anchor="middle" font-size="11" font-weight="850" fill="#047857">DIGESTIVE</text>
            <text x="180" y="289" text-anchor="middle" font-size="8.5" fill="#10B981">Nutrient Uptake</text>
          </g>

          <!-- NODE 4: Musculoskeletal / Working Muscle -->
          <g class="m8-organ-node" data-organ="muscle" style="cursor:pointer;">
            <circle cx="520" cy="130" r="40" fill="#FFFFFF" stroke="#EF4444" stroke-width="2.5"/>
            <circle cx="520" cy="130" r="35" fill="#FEF2F2"/>
            <text x="520" y="125" text-anchor="middle" font-size="11" font-weight="850" fill="#B91C1C">MUSCLES</text>
            <text x="520" y="139" text-anchor="middle" font-size="8.5" fill="#DC2626">ATP Expenditure</text>
          </g>

          <!-- NODE 5: Renal / Kidneys -->
          <g class="m8-organ-node" data-organ="kidneys" style="cursor:pointer;">
            <circle cx="520" cy="280" r="38" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2.5"/>
            <circle cx="520" cy="280" r="33" fill="#F5F3FF"/>
            <text x="520" y="275" text-anchor="middle" font-size="11" font-weight="850" fill="#6D28D9">KIDNEYS</text>
            <text x="520" y="289" text-anchor="middle" font-size="8.5" fill="#8B5CF6">Osmoregulation</text>
          </g>

          <!-- Flow Labels with Protected Pill Badges -->
          <g>
            <rect x="235" y="138" width="84" height="18" rx="4" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="1.2"/>
            <text x="277" y="151" text-anchor="middle" font-size="8.5" fill="#0284C7" font-weight="750">O2 Enrichment</text>
          </g>
          <g>
            <rect x="365" y="138" width="138" height="18" rx="4" fill="#FFFFFF" stroke="#FECACA" stroke-width="1.2"/>
            <text x="434" y="151" text-anchor="middle" font-size="8.5" fill="#B91C1C" font-weight="750">O2 Delivery / CO2 Removal</text>
          </g>
          <g>
            <rect x="205" y="228" width="122" height="18" rx="4" fill="#FFFFFF" stroke="#A7F3D0" stroke-width="1.2"/>
            <text x="266" y="241" text-anchor="middle" font-size="8.5" fill="#047857" font-weight="750">Glucose & Amino Acids</text>
          </g>
          <g>
            <rect x="390" y="228" width="124" height="18" rx="4" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="1.2"/>
            <text x="452" y="241" text-anchor="middle" font-size="8.5" fill="#6D28D9" font-weight="750">Filtration & Waste Clear</text>
          </g>
        </svg>

        <!-- Organ Detail Card (Dynamically Updated) -->
        <div id="m8-organ-detail" style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:10px; padding:14px 16px; margin-top:14px; display:flex; flex-direction:column; gap:6px;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong id="m8-detail-title" style="color:#0F766E; font-size:14px;">Central Circulation & Blood Pool (Selected)</strong>
            <span id="m8-detail-badge" style="background:#E8F7F3; color:#0F766E; font-size:10.5px; font-weight:800; padding:2px 8px; border-radius:4px;">Master Integrator</span>
          </div>
          <p id="m8-detail-text" style="font-size:13px; line-height:1.6; color:#334155; margin:0;">
            The cardiovascular circuit couples every physiological compartment. Deoxygenated blood is pumped to alveoli for gas diffusion, re-oxygenated blood transports glucose and nutrients from intestinal villi to working myocytes, and metabolic urea/creatinine are delivered to renal nephrons for excretion.
          </p>
          <div id="m8-detail-metrics" style="display:flex; gap:12px; font-size:11.5px; color:#64748B; margin-top:4px;">
            <span><strong>Inputs:</strong> Oxygen from lungs, Nutrients from intestines, CO2 from tissues</span>
            <span>•</span>
            <span><strong>Outputs:</strong> Oxygenated perfusion to brain & muscles, waste to kidneys</span>
          </div>
        </div>
      </div>
    </div>
  `;
};

window.renderNEETM8RunningModeSim = function() {
  return `
    <div class="neet-vis-box" style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:14px; padding:22px; margin:22px 0; box-shadow:0 4px 16px rgba(15,118,110,0.06);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
        <span style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; background:#E8F7F3; padding:4px 12px; border-radius:999px;">
          PHYSIOLOGICAL CASCADE SIMULATION
        </span>
        <span style="font-size:12px; color:#64748B;">Observe whole-body systemic adaptation during physical exertion</span>
      </div>

      <!-- Mode Selector Buttons -->
      <div style="display:flex; gap:10px; margin-bottom:18px;">
        <button type="button" class="m8-sim-mode-btn" data-mode="rest" style="flex:1; padding:10px 14px; border:1.5px solid #0F766E; background:#0F766E; color:#FFFFFF; border-radius:8px; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s;">
          Resting Baseline
        </button>
        <button type="button" class="m8-sim-mode-btn" data-mode="jog" style="flex:1; padding:10px 14px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:13px; font-weight:700; cursor:pointer; transition:all 0.2s;">
          Moderate Jog (Aerobic)
        </button>
        <button type="button" class="m8-sim-mode-btn" data-mode="sprint" style="flex:1; padding:10px 14px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:13px; font-weight:700; cursor:pointer; transition:all 0.2s;">
          Maximal Sprint (Anaerobic)
        </button>
      </div>

      <!-- Live Dashboard Telemetry Grid -->
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px; margin-bottom:18px;">
        <!-- Heart Rate & Cardiac Output -->
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
          <div style="font-size:11px; font-weight:800; color:#64748B; text-transform:uppercase;">Cardiovascular Hemodynamics</div>
          <div id="m8-telemetry-hr" style="font-size:22px; font-weight:900; color:#EF4444; margin:4px 0 2px;">72 bpm</div>
          <div id="m8-telemetry-co" style="font-size:12.5px; color:#334155; font-weight:600;">Cardiac Output: 5.0 L/min</div>
          <div style="width:100%; height:6px; background:#E2E8F0; border-radius:3px; margin-top:8px; overflow:hidden;">
            <div id="m8-bar-hr" style="width:25%; height:100%; background:#EF4444; transition:width 0.4s ease;"></div>
          </div>
        </div>

        <!-- Respiration & Gas Exchange -->
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
          <div style="font-size:11px; font-weight:800; color:#64748B; text-transform:uppercase;">Pulmonary Ventilation</div>
          <div id="m8-telemetry-rr" style="font-size:22px; font-weight:900; color:#0284C7; margin:4px 0 2px;">14 breaths/min</div>
          <div id="m8-telemetry-ve" style="font-size:12.5px; color:#334155; font-weight:600;">Minute Vent: 7.0 L/min</div>
          <div style="width:100%; height:6px; background:#E2E8F0; border-radius:3px; margin-top:8px; overflow:hidden;">
            <div id="m8-bar-rr" style="width:20%; height:100%; background:#0284C7; transition:width 0.4s ease;"></div>
          </div>
        </div>

        <!-- Muscle Metabolism & Lactate -->
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
          <div style="font-size:11px; font-weight:800; color:#64748B; text-transform:uppercase;">Metabolic Flux & Lactate</div>
          <div id="m8-telemetry-lactate" style="font-size:22px; font-weight:900; color:#D97706; margin:4px 0 2px;">1.1 mmol/L</div>
          <div id="m8-telemetry-atp" style="font-size:12.5px; color:#334155; font-weight:600;">Primary: Aerobic Beta-Oxidation</div>
          <div style="width:100%; height:6px; background:#E2E8F0; border-radius:3px; margin-top:8px; overflow:hidden;">
            <div id="m8-bar-lactate" style="width:15%; height:100%; background:#D97706; transition:width 0.4s ease;"></div>
          </div>
        </div>
      </div>

      <!-- Cascade Step Explainer -->
      <div id="m8-sim-narrative" style="background:#F0FDFA; border-left:4px solid #0F766E; border-radius:0 8px 8px 0; padding:14px 18px; font-size:13.5px; color:#134E4A; line-height:1.65;">
        <strong>Baseline Homeostasis:</strong> Basal metabolic rate dominates. Parasympathetic vagal tone maintains resting heart rate at ~72 bpm. Pulmonary tidal volume is ~500 mL, easily satisfying baseline cellular oxidative phosphorylation. Kidneys receive ~20% of cardiac output for continuous glomerular filtration.
      </div>
    </div>
  `;
};

// --- 2. BUILD-AN-EXPERIMENT LAB & LIVE RATE PLOTTER (CHAPTER 2) ---
window.renderNEETM8ExperimentLab = function() {
  return `
    <div class="neet-vis-box" style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:14px; padding:22px; margin:22px 0; box-shadow:0 4px 16px rgba(15,118,110,0.06);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
        <span style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; background:#E8F7F3; padding:4px 12px; border-radius:999px;">
          LABORATORY INVESTIGATION DESIGNER
        </span>
        <span style="font-size:12px; color:#64748B;">Manipulate independent variables to investigate photosynthetic rate kinetics</span>
      </div>

      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:20px; align-items:start;">
        <!-- Left: Interactive Apparatus Control Panel -->
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px;">
          <h4 style="font-size:14px; font-weight:850; color:#0F766E; margin:0 0 14px; text-transform:uppercase; letter-spacing:0.5px;">
            Experimental Parameters
          </h4>

          <!-- Slider 1: Light Intensity -->
          <div style="margin-bottom:16px;">
            <div style="display:flex; justify-content:space-between; font-size:13px; font-weight:700; color:#1E293B; margin-bottom:4px;">
              <span>Light Intensity (Photon Flux Density):</span>
              <span id="m8-val-light" style="color:#0F766E;">40%</span>
            </div>
            <input type="range" id="m8-slider-light" min="0" max="100" value="40" style="width:100%; accent-color:#0F766E; cursor:pointer;">
            <span style="font-size:11px; color:#64748B;">Independent Variable (manipulated parameter)</span>
          </div>

          <!-- Slider 2: CO2 Concentration -->
          <div style="margin-bottom:16px;">
            <div style="display:flex; justify-content:space-between; font-size:13px; font-weight:700; color:#1E293B; margin-bottom:4px;">
              <span>CO2 Concentration:</span>
              <span id="m8-val-co2" style="color:#0284C7;">0.04% (Atmospheric)</span>
            </div>
            <input type="range" id="m8-slider-co2" min="1" max="3" value="1" step="1" style="width:100%; accent-color:#0284C7; cursor:pointer;">
            <span style="font-size:11px; color:#64748B;">1 = 0.04%, 2 = 0.10% (Elevated), 3 = 0.20% (Saturated)</span>
          </div>

          <!-- Slider 3: Temperature -->
          <div style="margin-bottom:16px;">
            <div style="display:flex; justify-content:space-between; font-size:13px; font-weight:700; color:#1E293B; margin-bottom:4px;">
              <span>Water Bath Temperature:</span>
              <span id="m8-val-temp" style="color:#D97706;">25°C</span>
            </div>
            <input type="range" id="m8-slider-temp" min="10" max="50" value="25" step="5" style="width:100%; accent-color:#D97706; cursor:pointer;">
            <span style="font-size:11px; color:#64748B;">Optimum ~25-30°C. Denaturation occurs >40°C</span>
          </div>

          <!-- Toggle: Control vs Test Tube -->
          <div style="display:flex; align-items:center; justify-content:space-between; padding:10px 12px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px;">
            <span style="font-size:12.5px; font-weight:700; color:#334155;">Negative Control (Zero Plant):</span>
            <input type="checkbox" id="m8-toggle-control" style="accent-color:#0F766E; cursor:pointer; width:18px; height:18px;">
          </div>
        </div>

        <!-- Right: Apparatus Visual & Rate Display -->
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; text-align:center;">
          <h4 style="font-size:14px; font-weight:850; color:#0F766E; margin:0 0 10px; text-transform:uppercase; letter-spacing:0.5px;">
            Apparatus Observation & Measurement
          </h4>

          <!-- Apparatus SVG (Beaker, Inverted Funnel, Test Tube, Lamp) -->
          <div style="position:relative; width:220px; height:220px; margin:0 auto; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; overflow:hidden;">
            <svg viewBox="0 0 200 200" style="width:100%; height:100%;">
              <!-- Beaker -->
              <rect x="40" y="40" width="120" height="140" rx="4" fill="#F0F9FF" stroke="#0284C7" stroke-width="2"/>
              <!-- Water Level -->
              <rect x="42" y="60" width="116" height="118" fill="#E0F2FE" opacity="0.6"/>
              <!-- Inverted Funnel -->
              <path d="M 60 170 L 100 110 L 100 70 L 100 110 L 140 170 Z" fill="#99F6E4" stroke="#0F766E" stroke-width="1.5" opacity="0.7"/>
              <!-- Hydrilla Twig Inside Funnel -->
              <path d="M 85 160 Q 100 130 105 115" stroke="#16A34A" stroke-width="3.5" stroke-linecap="round" fill="none"/>
              <circle cx="95" cy="140" r="4" fill="#22C55E"/>
              <circle cx="108" cy="125" r="4" fill="#22C55E"/>
              <circle cx="88" cy="150" r="4" fill="#22C55E"/>

              <!-- Oxygen Bubbles Rising (Dynamic) -->
              <g id="m8-bubbles-group">
                <circle cx="100" cy="100" r="2.5" fill="#38BDF8" opacity="0.8"/>
                <circle cx="100" cy="85" r="3" fill="#38BDF8" opacity="0.8"/>
                <circle cx="100" cy="70" r="2.5" fill="#38BDF8" opacity="0.8"/>
              </g>

              <!-- Lamp Source Light Rays -->
              <g id="m8-lamp-rays" opacity="0.5">
                <line x1="10" y1="40" x2="40" y2="80" stroke="#F59E0B" stroke-width="2" stroke-dasharray="3 3"/>
                <line x1="10" y1="70" x2="40" y2="100" stroke="#F59E0B" stroke-width="2" stroke-dasharray="3 3"/>
                <line x1="10" y1="100" x2="40" y2="120" stroke="#F59E0B" stroke-width="2" stroke-dasharray="3 3"/>
              </g>
            </svg>
          </div>

          <!-- Measured Rate Badge -->
          <div style="margin-top:14px;">
            <div style="font-size:11px; font-weight:800; color:#64748B; text-transform:uppercase;">Measured Dependent Variable</div>
            <div id="m8-display-rate" style="font-size:24px; font-weight:900; color:#0F766E; margin:4px 0;">32 bubbles / min</div>
            <div id="m8-limiting-factor" style="font-size:12px; color:#D97706; font-weight:700;">Rate-Limiting Factor: Light Intensity</div>
          </div>
        </div>
      </div>
    </div>
  `;
};

window.renderNEETM8LiveRatePlotter = function() {
  return `
    <div class="neet-vis-box" style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:14px; padding:22px; margin:22px 0; box-shadow:0 4px 16px rgba(15,118,110,0.06);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
        <span style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; background:#E8F7F3; padding:4px 12px; border-radius:999px;">
          COORDINATE RATE GRAPH & SATURATION ASYMPTOTE
        </span>
        <span style="font-size:12px; color:#64748B;">Empirical curve plots Photosynthetic Rate (y) vs Light Intensity (x)</span>
      </div>

      <!-- SVG Coordinate Graph -->
      <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:16px;">
        <svg viewBox="0 0 600 280" style="width:100%; height:auto; display:block;" id="m8-rate-graph-svg">
          <!-- Grid Lines -->
          <line x1="60" y1="20" x2="560" y2="20" stroke="#E2E8F0" stroke-width="1"/>
          <line x1="60" y1="75" x2="560" y2="75" stroke="#E2E8F0" stroke-width="1"/>
          <line x1="60" y1="130" x2="560" y2="130" stroke="#E2E8F0" stroke-width="1"/>
          <line x1="60" y1="185" x2="560" y2="185" stroke="#E2E8F0" stroke-width="1"/>

          <!-- Axes -->
          <line x1="60" y1="240" x2="560" y2="240" stroke="#334155" stroke-width="2"/>
          <line x1="60" y1="240" x2="60" y2="20" stroke="#334155" stroke-width="2"/>

          <!-- Axis Labels -->
          <text x="310" y="270" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155">Light Intensity (Arbitrary Units • 0 to 100)</text>
          <text x="20" y="130" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155" transform="rotate(-90 20 130)">Photosynthetic Rate (O2 / min)</text>

          <!-- Asymptote Dotted Line -->
          <line x1="60" y1="50" x2="560" y2="50" stroke="#D97706" stroke-width="1.5" stroke-dasharray="4 4"/>
          <text x="460" y="44" font-size="10" font-weight="700" fill="#D97706">Light Saturation Limit (Vmax)</text>

          <!-- Blackman's Law Kinetic Curve -->
          <path id="m8-graph-curve" d="M 60 240 Q 200 70 380 50 L 560 50" fill="none" stroke="#0F766E" stroke-width="3.5" stroke-linecap="round"/>

          <!-- Point Marker on Curve (Dynamic Position) -->
          <circle id="m8-graph-pt" cx="220" cy="98" r="6" fill="#EF4444" stroke="#FFFFFF" stroke-width="2"/>

          <!-- Region Annotation -->
          <rect x="70" y="190" width="120" height="36" rx="4" fill="#FFFFFF" stroke="#CBD5E1" opacity="0.9"/>
          <text x="130" y="206" text-anchor="middle" font-size="9" font-weight="800" fill="#0F766E">Zone 1: Linear Phase</text>
          <text x="130" y="218" text-anchor="middle" font-size="8" fill="#64748B">Light is rate-limiting</text>

          <rect x="420" y="100" width="130" height="36" rx="4" fill="#FFFFFF" stroke="#CBD5E1" opacity="0.9"/>
          <text x="485" y="116" text-anchor="middle" font-size="9" font-weight="800" fill="#D97706">Zone 2: Saturation Plateau</text>
          <text x="485" y="128" text-anchor="middle" font-size="8" fill="#64748B">CO2 or Rubisco enzyme limiting</text>
        </svg>

        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:12px; font-size:12.5px; color:#475569;">
          <div><strong>Current Coordinate:</strong> <span id="m8-coord-display">x = 40, y = 32 O2/min</span></div>
          <div style="color:#0F766E; font-weight:700;">According to Blackman's Law of Limiting Factors (1905)</div>
        </div>
      </div>
    </div>
  `;
};

// --- 3. THE CHEMISTRY OF LIFE LABS (CHAPTER 3) ---
window.renderNEETM8MoleculeJourney = function() {
  return `
    <div class="neet-vis-box" style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:14px; padding:22px; margin:22px 0; box-shadow:0 4px 16px rgba(15,118,110,0.06);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
        <span style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; background:#E8F7F3; padding:4px 12px; border-radius:999px;">
          MOLECULE-TO-LIFE HIERARCHICAL ZOOM
        </span>
        <span style="font-size:12px; color:#64748B;">7-Tier structural continuum from subatomic particles to human organs</span>
      </div>

      <!-- 7 Tier Clickable Ribbon -->
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(95px, 1fr)); gap:6px; margin-bottom:18px;" id="m8-journey-ribbon">
        <button type="button" class="m8-tier-btn" data-tier="1" style="padding:10px 4px; border:1.5px solid #0F766E; background:#0F766E; color:#FFFFFF; border-radius:8px; font-size:11px; font-weight:800; cursor:pointer; text-align:center;">
          1. Atom
        </button>
        <button type="button" class="m8-tier-btn" data-tier="2" style="padding:10px 4px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:11px; font-weight:700; cursor:pointer; text-align:center;">
          2. Molecule
        </button>
        <button type="button" class="m8-tier-btn" data-tier="3" style="padding:10px 4px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:11px; font-weight:700; cursor:pointer; text-align:center;">
          3. Biomolecule
        </button>
        <button type="button" class="m8-tier-btn" data-tier="4" style="padding:10px 4px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:11px; font-weight:700; cursor:pointer; text-align:center;">
          4. Organelle
        </button>
        <button type="button" class="m8-tier-btn" data-tier="5" style="padding:10px 4px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:11px; font-weight:700; cursor:pointer; text-align:center;">
          5. Cell
        </button>
        <button type="button" class="m8-tier-btn" data-tier="6" style="padding:10px 4px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:11px; font-weight:700; cursor:pointer; text-align:center;">
          6. Tissue
        </button>
        <button type="button" class="m8-tier-btn" data-tier="7" style="padding:10px 4px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:11px; font-weight:700; cursor:pointer; text-align:center;">
          7. Organ
        </button>
      </div>

      <!-- Active Tier Display Card -->
      <div id="m8-tier-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:20px; display:flex; gap:20px; align-items:center;">
        <div id="m8-tier-visual" style="width:120px; height:120px; flex-shrink:0; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:10px; display:flex; align-items:center; justify-content:center;">
          <!-- SVG icon dynamically injected -->
          <svg viewBox="0 0 100 100" style="width:90px; height:90px;">
            <circle cx="50" cy="50" r="14" fill="#0F766E"/>
            <ellipse cx="50" cy="50" rx="36" ry="12" fill="none" stroke="#0F766E" stroke-width="1.5" transform="rotate(30 50 50)"/>
            <ellipse cx="50" cy="50" rx="36" ry="12" fill="none" stroke="#0F766E" stroke-width="1.5" transform="rotate(-30 50 50)"/>
            <circle cx="75" cy="36" r="4" fill="#EF4444"/>
            <circle cx="25" cy="64" r="4" fill="#EF4444"/>
          </svg>
        </div>
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
            <h4 id="m8-tier-title" style="font-size:17px; font-weight:850; color:#0F766E; margin:0;">Tier 1: Atomic Building Blocks (Carbon, Hydrogen, Oxygen, Nitrogen)</h4>
            <span id="m8-tier-scale" style="background:#E2E8F0; font-size:11px; font-weight:700; color:#475569; padding:2px 8px; border-radius:4px;">Scale: ~0.1 nm (1 Å)</span>
          </div>
          <p id="m8-tier-desc" style="font-size:13.5px; line-height:1.65; color:#334155; margin:0 0 8px;">
            At the atomic baseline, subatomic protons and electrons establish valence electron configurations. Carbon's tetravalency (4 outer electrons) enables stable, diverse covalent backbone chains that form the universal skeleton of all biological macromolecules.
          </p>
          <div id="m8-tier-chemical-rule" style="font-size:12px; color:#0369A1; font-weight:700; background:#F0F9FF; padding:6px 12px; border-radius:6px;">
            Key Principle: Covalent bonding satisfies the octet rule; electronegativity differences create polar dipoles.
          </div>
        </div>
      </div>
    </div>
  `;
};

window.renderNEETM8pHBufferMap = function() {
  return `
    <div class="neet-vis-box" style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:14px; padding:22px; margin:22px 0; box-shadow:0 4px 16px rgba(15,118,110,0.06);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
        <span style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; background:#E8F7F3; padding:4px 12px; border-radius:999px;">
          PHYSIOLOGICAL pH SPECTRUM & BICARBONATE BUFFER
        </span>
        <span style="font-size:12px; color:#64748B;">Compare buffered vs unbuffered responses to acid-base stress</span>
      </div>

      <!-- Continuous pH Scale (0 to 14) -->
      <div style="position:relative; width:100%; margin:24px 0 36px;">
        <div style="height:24px; border-radius:12px; background:linear-gradient(to right, #EF4444 0%, #F97316 25%, #EAB308 45%, #22C55E 50%, #06B6D4 70%, #3B82F6 85%, #6366F1 100%); position:relative;">
          <!-- Markers for specific anatomical sites -->
          <!-- Gastric Acid (pH ~1.5) -->
          <div style="position:absolute; left:11%; top:28px; transform:translateX(-50%); text-align:center;">
            <div style="width:2px; height:8px; background:#DC2626; margin:0 auto;"></div>
            <span style="font-size:10px; font-weight:800; color:#DC2626; display:block;">Gastric (1.5)</span>
          </div>

          <!-- Lysosome (pH ~5.0) -->
          <div style="position:absolute; left:36%; top:28px; transform:translateX(-50%); text-align:center;">
            <div style="width:2px; height:8px; background:#D97706; margin:0 auto;"></div>
            <span style="font-size:10px; font-weight:800; color:#D97706; display:block;">Lysosome (5.0)</span>
          </div>

          <!-- Human Blood (pH 7.35 - 7.45) STRICT HOMEODOMAIN -->
          <div style="position:absolute; left:52.5%; top:28px; transform:translateX(-50%); text-align:center;">
            <div style="width:3px; height:12px; background:#0F766E; margin:0 auto;"></div>
            <span style="font-size:10.5px; font-weight:900; color:#0F766E; display:block; background:#E8F7F3; padding:1px 4px; border-radius:3px;">Blood (7.40)</span>
          </div>

          <!-- Pancreatic Juice (pH ~8.0) -->
          <div style="position:absolute; left:58%; top:28px; transform:translateX(-50%); text-align:center;">
            <div style="width:2px; height:8px; background:#0284C7; margin:0 auto;"></div>
            <span style="font-size:10px; font-weight:800; color:#0284C7; display:block;">Pancreas (8.0)</span>
          </div>
        </div>

        <!-- Slider Marker -->
        <input type="range" id="m8-ph-slider" min="0" max="14" value="7.4" step="0.1" style="width:100%; margin-top:-20px; opacity:0; position:relative; z-index:10; cursor:pointer;">
      </div>

      <!-- Buffer Experiment: Add Acid to Water vs Blood Plasma -->
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:16px; margin-top:20px;">
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
          <strong style="color:#DC2626; font-size:13px; display:block; margin-bottom:6px;">Unbuffered Aqueous Solution (Pure Water):</strong>
          <p style="font-size:12.5px; color:#475569; line-height:1.55; margin:0 0 8px;">
            Adding 1.0 mL of 0.1 M HCl to pure water causes an abrupt catastrophic pH plummet from 7.0 down to ~3.0 (a 10,000-fold increase in free [H+] concentration).
          </p>
          <div style="font-size:12px; font-weight:700; color:#991B1B;">Result: Severe cellular protein denaturation.</div>
        </div>

        <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:10px; padding:14px;">
          <strong style="color:#0F766E; font-size:13px; display:block; margin-bottom:6px;">Buffered Blood Plasma (H2CO3 / HCO3- System):</strong>
          <p style="font-size:12.5px; color:#134E4A; line-height:1.55; margin:0 0 8px;">
            Adding identical acid to plasma causes bicarbonate (HCO3-) to instantly bind free H+ to form carbonic acid (H2CO3). The respiratory system promptly vents CO2.
          </p>
          <div style="font-size:12px; font-weight:700; color:#0F766E;">Result: Blood pH shifts by less than 0.05 units!</div>
        </div>
      </div>
    </div>
  `;
};

// --- 4. THE MEDICAL EVIDENCE LABORATORY (CHAPTER 4) ---
window.renderNEETM8TestResultInterpreter = function() {
  return `
    <div class="neet-vis-box" style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:14px; padding:22px; margin:22px 0; box-shadow:0 4px 16px rgba(15,118,110,0.06);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
        <span style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; background:#E8F7F3; padding:4px 12px; border-radius:999px;">
          100-PERSON POPULATION SCREENING COHORT
        </span>
        <span style="font-size:12px; color:#64748B;">Discover why screening rare conditions generates high False Positive ratios</span>
      </div>

      <!-- Controls: Prevalence, Sensitivity, Specificity -->
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px; margin-bottom:18px; background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
        <div>
          <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:700; color:#1E293B;">
            <span>Disease Prevalence:</span>
            <span id="m8-val-prev" style="color:#0F766E;">5%</span>
          </div>
          <input type="range" id="m8-slider-prev" min="1" max="20" value="5" style="width:100%; accent-color:#0F766E; cursor:pointer;">
          <span style="font-size:10.5px; color:#64748B;">5 of 100 individuals truly have condition</span>
        </div>

        <div>
          <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:700; color:#1E293B;">
            <span>Test Sensitivity:</span>
            <span id="m8-val-sens" style="color:#0284C7;">95%</span>
          </div>
          <input type="range" id="m8-slider-sens" min="80" max="100" value="95" style="width:100%; accent-color:#0284C7; cursor:pointer;">
          <span style="font-size:10.5px; color:#64748B;">True positive detection rate</span>
        </div>

        <div>
          <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:700; color:#1E293B;">
            <span>Test Specificity:</span>
            <span id="m8-val-spec" style="color:#10B981;">90%</span>
          </div>
          <input type="range" id="m8-slider-spec" min="70" max="100" value="90" style="width:100%; accent-color:#10B981; cursor:pointer;">
          <span style="font-size:10.5px; color:#64748B;">True negative identification rate</span>
        </div>
      </div>

      <!-- 100 Dots Population Matrix -->
      <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:10px; padding:16px; margin-bottom:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; font-size:12px; font-weight:700;">
          <span style="color:#334155;">100 Screened Asymptomatic Individuals:</span>
          <div style="display:flex; gap:12px; font-size:11px;">
            <span style="display:inline-flex; align-items:center; gap:4px;"><span style="width:10px; height:10px; border-radius:50%; background:#16A34A; display:inline-block;"></span> True Positive (TP)</span>
            <span style="display:inline-flex; align-items:center; gap:4px;"><span style="width:10px; height:10px; border-radius:50%; background:#EF4444; display:inline-block;"></span> False Positive (FP)</span>
            <span style="display:inline-flex; align-items:center; gap:4px;"><span style="width:10px; height:10px; border-radius:50%; background:#94A3B8; display:inline-block;"></span> True Negative (TN)</span>
            <span style="display:inline-flex; align-items:center; gap:4px;"><span style="width:10px; height:10px; border-radius:50%; background:#F59E0B; display:inline-block;"></span> False Negative (FN)</span>
          </div>
        </div>

        <div id="m8-dots-grid" style="display:grid; grid-template-columns:repeat(20, 1fr); gap:6px; justify-items:center; padding:10px 0;">
          <!-- 100 dots injected via JS -->
        </div>
      </div>

      <!-- Statistical Outcomes Breakdown -->
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(160px, 1fr)); gap:10px; text-align:center;">
        <div style="background:#F0FDF4; border:1px solid #86EFAC; border-radius:8px; padding:10px;">
          <div style="font-size:11px; font-weight:800; color:#166534;">True Positives (TP)</div>
          <div id="m8-count-tp" style="font-size:20px; font-weight:900; color:#15803D; margin:2px 0;">5</div>
          <div style="font-size:10px; color:#475569;">Truly diseased & tested +</div>
        </div>
        <div style="background:#FEF2F2; border:1px solid #FECACA; border-radius:8px; padding:10px;">
          <div style="font-size:11px; font-weight:800; color:#991B1B;">False Positives (FP)</div>
          <div id="m8-count-fp" style="font-size:20px; font-weight:900; color:#DC2626; margin:2px 0;">10</div>
          <div style="font-size:10px; color:#475569;">Healthy but tested +</div>
        </div>
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px;">
          <div style="font-size:11px; font-weight:800; color:#475569;">True Negatives (TN)</div>
          <div id="m8-count-tn" style="font-size:20px; font-weight:900; color:#334155; margin:2px 0;">85</div>
          <div style="font-size:10px; color:#475569;">Healthy & tested -</div>
        </div>
        <div style="background:#FFFBEB; border:1px solid #FDE68A; border-radius:8px; padding:10px;">
          <div style="font-size:11px; font-weight:800; color:#92400E;">Positive Predictive Value</div>
          <div id="m8-val-ppv" style="font-size:20px; font-weight:900; color:#D97706; margin:2px 0;">33.3%</div>
          <div style="font-size:10px; color:#475569;">P(Disease | Tested Positive)</div>
        </div>
      </div>
    </div>
  `;
};

// --- 5. THE INTEGRATED NEET PROBLEM-SOLVING ARENA (CHAPTER 5) ---
window.renderNEETM8KnowledgeStarMap = function() {
  return `
    <div class="neet-vis-box" style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:14px; padding:22px; margin:22px 0; box-shadow:0 4px 16px rgba(15,118,110,0.06);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
        <span style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; background:#E8F7F3; padding:4px 12px; border-radius:999px;">
          CROSS-DISCIPLINARY NEET KNOWLEDGE MAP
        </span>
        <span style="font-size:12px; color:#64748B;">Click science intersections to reveal compound NEET examination problems</span>
      </div>

      <div style="position:relative; width:100%; max-width:680px; margin:0 auto; background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:16px;">
        <svg viewBox="0 0 600 320" style="width:100%; height:auto; display:block;">
          <!-- Pentagon Connections -->
          <polygon points="300,40 500,120 420,280 180,280 100,120" fill="#F0FDFA" stroke="#0F766E" stroke-width="2" stroke-dasharray="4 2"/>
          <line x1="300" y1="40" x2="420" y2="280" stroke="#CCFBF1" stroke-width="1.5"/>
          <line x1="300" y1="40" x2="180" y2="280" stroke="#CCFBF1" stroke-width="1.5"/>
          <line x1="500" y1="120" x2="180" y2="280" stroke="#CCFBF1" stroke-width="1.5"/>
          <line x1="100" y1="120" x2="420" y2="280" stroke="#CCFBF1" stroke-width="1.5"/>

          <!-- NODE 1: BIOLOGY -->
          <g class="m8-star-node" data-field="bio" style="cursor:pointer;">
            <circle cx="300" cy="40" r="32" fill="#FFFFFF" stroke="#0F766E" stroke-width="3"/>
            <text x="300" y="36" text-anchor="middle" font-size="11" font-weight="900" fill="#0F766E">BIOLOGY</text>
            <text x="300" y="48" text-anchor="middle" font-size="8.5" fill="#475569">Physiology & Cells</text>
          </g>

          <!-- NODE 2: CHEMISTRY -->
          <g class="m8-star-node" data-field="chem" style="cursor:pointer;">
            <circle cx="500" cy="120" r="32" fill="#FFFFFF" stroke="#0284C7" stroke-width="3"/>
            <text x="500" y="116" text-anchor="middle" font-size="11" font-weight="900" fill="#0284C7">CHEMISTRY</text>
            <text x="500" y="128" text-anchor="middle" font-size="8.5" fill="#475569">Reactions & Buffer</text>
          </g>

          <!-- NODE 3: PHYSICS -->
          <g class="m8-star-node" data-field="phys" style="cursor:pointer;">
            <circle cx="420" cy="280" r="32" fill="#FFFFFF" stroke="#D97706" stroke-width="3"/>
            <text x="420" y="276" text-anchor="middle" font-size="11" font-weight="900" fill="#D97706">PHYSICS</text>
            <text x="420" y="288" text-anchor="middle" font-size="8.5" fill="#475569">Pressure & Fluids</text>
          </g>

          <!-- NODE 4: SCIENTIFIC EVIDENCE -->
          <g class="m8-star-node" data-field="evidence" style="cursor:pointer;">
            <circle cx="180" cy="280" r="32" fill="#FFFFFF" stroke="#6366F1" stroke-width="3"/>
            <text x="180" y="276" text-anchor="middle" font-size="11" font-weight="900" fill="#6366F1">EVIDENCE</text>
            <text x="180" y="288" text-anchor="middle" font-size="8.5" fill="#475569">Data & Validity</text>
          </g>

          <!-- NODE 5: DEDUCTIVE LOGIC -->
          <g class="m8-star-node" data-field="logic" style="cursor:pointer;">
            <circle cx="100" cy="120" r="32" fill="#FFFFFF" stroke="#EF4444" stroke-width="3"/>
            <text x="100" y="116" text-anchor="middle" font-size="11" font-weight="900" fill="#EF4444">LOGIC</text>
            <text x="100" y="128" text-anchor="middle" font-size="8.5" fill="#475569">Step Reasoning</text>
          </g>

          <!-- CENTER SYNTHESIS HUB -->
          <circle cx="300" cy="170" r="28" fill="#0F766E"/>
          <text x="300" y="166" text-anchor="middle" font-size="10" font-weight="900" fill="#FFFFFF">NEET</text>
          <text x="300" y="178" text-anchor="middle" font-size="8.5" font-weight="700" fill="#CCFBF1">SYNTHESIS</text>
        </svg>

        <div id="m8-starmap-detail" style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px; margin-top:10px; font-size:13px; color:#334155; line-height:1.6;">
          <strong>Bio-Physical-Chemical Convergence:</strong> In high-scoring NEET questions, problems are rarely single-discipline. For example, pulmonary ventilation requires pressure differentials (Physics: Boyle's Law), gas transport across alveoli (Physics & Bio: Fick's Law), and carbonic acid equilibrium (Chemistry: Le Chatelier & Buffers).
        </div>
      </div>
    </div>
  `;
};

// --- 6. FUTURE MEDICAL THINKER LABS (CHAPTER 6) ---
window.renderNEETM8FutureTimeline = function() {
  return `
    <div class="neet-vis-box" style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:14px; padding:22px; margin:22px 0; box-shadow:0 4px 16px rgba(15,118,110,0.06);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
        <span style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; background:#E8F7F3; padding:4px 12px; border-radius:999px;">
          FUTURE MEDICINE TIMELINE & BIOMEDICAL EVOLUTION
        </span>
        <span style="font-size:12px; color:#64748B;">From microscopic observation to molecular omics and artificial intelligence</span>
      </div>

      <!-- Horizontal Scrollable Timeline -->
      <div style="display:flex; gap:14px; overflow-x:auto; padding:10px 4px 16px;">
        <!-- Epoch 1 -->
        <div style="min-width:200px; background:#F8FAFC; border-top:4px solid #64748B; border-radius:8px; padding:14px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <span style="font-size:11px; font-weight:800; color:#64748B; text-transform:uppercase;">1674 • Leeuwenhoek</span>
          <h5 style="font-size:14px; font-weight:800; color:#0F172A; margin:6px 0;">Light Microscopy</h5>
          <p style="font-size:12px; color:#475569; line-height:1.55; margin:0;">Discovery of living cells, spermatozoa, and bacteria. Foundation of empirical observation.</p>
        </div>

        <!-- Epoch 2 -->
        <div style="min-width:200px; background:#F8FAFC; border-top:4px solid #0284C7; border-radius:8px; padding:14px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <span style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase;">1895 • Röntgen</span>
          <h5 style="font-size:14px; font-weight:800; color:#0F172A; margin:6px 0;">Diagnostic X-Ray</h5>
          <p style="font-size:12px; color:#475569; line-height:1.55; margin:0;">Electromagnetic radiation differential attenuation through bone vs soft tissue.</p>
        </div>

        <!-- Epoch 3 -->
        <div style="min-width:200px; background:#F8FAFC; border-top:4px solid #0F766E; border-radius:8px; padding:14px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <span style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase;">1953 • Watson & Crick</span>
          <h5 style="font-size:14px; font-weight:800; color:#0F172A; margin:6px 0;">DNA Double Helix</h5>
          <p style="font-size:12px; color:#475569; line-height:1.55; margin:0;">Elucidation of nucleotide base pairing, semi-conservative replication, and genetic code.</p>
        </div>

        <!-- Epoch 4 -->
        <div style="min-width:200px; background:#F8FAFC; border-top:4px solid #8B5CF6; border-radius:8px; padding:14px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <span style="font-size:11px; font-weight:800; color:#8B5CF6; text-transform:uppercase;">2003 • Genomics</span>
          <h5 style="font-size:14px; font-weight:800; color:#0F172A; margin:6px 0;">Human Genome Project</h5>
          <p style="font-size:12px; color:#475569; line-height:1.55; margin:0;">Complete sequencing of 3.2 billion base pairs; cataloging single nucleotide polymorphisms (SNPs).</p>
        </div>

        <!-- Epoch 5 -->
        <div style="min-width:200px; background:#F0FDFA; border-top:4px solid #14B8A6; border-radius:8px; padding:14px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <span style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase;">Current & Future • AI</span>
          <h5 style="font-size:14px; font-weight:800; color:#0F766E; margin:6px 0;">AI & Protein Folding</h5>
          <p style="font-size:12px; color:#334155; line-height:1.55; margin:0;">Deep learning structures 200M+ proteins (AlphaFold); machine learning assists diagnostic radiomics.</p>
        </div>
      </div>
    </div>
  `;
};

window.renderNEETM8AIDataLab = function() {
  return `
    <div class="neet-vis-box" style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:14px; padding:22px; margin:22px 0; box-shadow:0 4px 16px rgba(15,118,110,0.06);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
        <span style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; background:#E8F7F3; padding:4px 12px; border-radius:999px;">
          AI CLASSIFICATION & ALGORITHMIC BIAS AUDITOR
        </span>
        <span style="font-size:12px; color:#64748B;">Audit how skewed training distributions create disparities in false negative errors</span>
      </div>

      <!-- Bias Control Slider -->
      <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px; margin-bottom:16px;">
        <div style="display:flex; justify-content:space-between; font-size:13px; font-weight:700; color:#1E293B; margin-bottom:6px;">
          <span>Training Cohort Demographic Composition:</span>
          <span id="m8-bias-val" style="color:#0F766E;">85% Majority / 15% Underrepresented</span>
        </div>
        <input type="range" id="m8-bias-slider" min="50" max="95" value="85" style="width:100%; accent-color:#0F766E; cursor:pointer;">
        <div style="display:flex; justify-content:space-between; font-size:11px; color:#64748B; margin-top:4px;">
          <span>50/50 Balanced Representation</span>
          <span>95/5 Extreme Demographic Skew</span>
        </div>
      </div>

      <!-- Comparative Performance Metrics -->
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:14px;">
        <!-- Majority Population -->
        <div style="background:#F0FDF4; border:1px solid #86EFAC; border-radius:10px; padding:14px;">
          <div style="font-size:11.5px; font-weight:800; color:#166534; text-transform:uppercase;">Majority Training Group</div>
          <div id="m8-acc-majority" style="font-size:24px; font-weight:900; color:#15803D; margin:4px 0 2px;">96.8% Accuracy</div>
          <div id="m8-fn-majority" style="font-size:12px; color:#334155;">False Negative Rate: 2.1% (Low Risk)</div>
          <div style="font-size:11px; color:#64748B; margin-top:6px;">High sample volume enables deep feature optimization and stable decision boundaries.</div>
        </div>

        <!-- Underrepresented Population -->
        <div style="background:#FEF2F2; border:1.5px solid #FECACA; border-radius:10px; padding:14px;">
          <div style="font-size:11.5px; font-weight:800; color:#991B1B; text-transform:uppercase;">Underrepresented Demographic</div>
          <div id="m8-acc-minority" style="font-size:24px; font-weight:900; color:#DC2626; margin:4px 0 2px;">81.2% Accuracy</div>
          <div id="m8-fn-minority" style="font-size:12px; color:#991B1B; font-weight:700;">False Negative Rate: 16.5% (ELEVATED RISK)</div>
          <div style="font-size:11px; color:#64748B; margin-top:6px;">Sparse training instances cause algorithm to generalize poorly on distinct physiologic markers.</div>
        </div>
      </div>

      <div style="background:#FFFBEB; border-left:4px solid #F59E0B; border-radius:0 8px 8px 0; padding:12px 16px; margin-top:14px; font-size:12.5px; color:#92400E; line-height:1.6;">
        <strong>Scientific Safeguard:</strong> Artificial intelligence models optimize purely statistical associations within supplied data. They cannot compensate for unmeasured variables or biased sampling. Human medical scientists must audit datasets for demographic equity before deploying diagnostic software.
      </div>
    </div>
  `;
};


// ================= SECTION 2: CHAPTER 1 TEXTBOOK & EXAMPLES ================


window.renderNEETM8Chapter1 = function() {
  return `
    <div class="neet-chapter-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 20px;">
      
      <!-- HERO HEADER -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #0D9488 50%, #1E40AF 100%); border-radius:20px; padding:36px 32px; color:#ffffff; margin-bottom:30px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:5px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.5px; margin-bottom:12px;">
          <span>MODULE 8 • CHAPTER 1</span>
        </div>
        <h1 style="font-size:30px; font-weight:900; margin:0 0 10px; line-height:1.25; color:#FFFFFF !important;">
          THE HUMAN BODY CHALLENGE
        </h1>
        <p style="font-size:16px; font-weight:700; color:#CCFBF1; margin:0 0 8px;">Integrating Cells, Organs & Body Systems</p>
        <p style="font-size:15px; line-height:1.7; max-width:840px; margin:0; opacity:0.95; color:#E8F7F3;">
          Deconstruct the human body as an integrated continuum from specialized cells to whole-organism physiology. Analyze cardiopulmonary coupling, digestive nutrient assimilation, and neuroendocrine negative feedback homeostatic loops.
        </p>
      </div>
    

        <!-- SECTION 1: THE LIVING CONTINUUM -->
        <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
          <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
            1. The Biological Continuum: From Specialized Cells to Organ Systems
          </h3>
          <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
            In clinical medicine and advanced biological problem-solving, human physiology cannot be understood as isolated textbook chapters. An erythrocyte is not merely a disk with hemoglobin; it is a mechanical biophysical vehicle whose surface-area-to-volume ratio optimizes Fickian diffusion rates as it traverses 7-micrometer pulmonary and systemic capillaries.
          </p>
          <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
            Every physiological process operates through four nested tiers of biological organization:
          </p>

          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:12px; margin-bottom:16px;">
            <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:12px;">
              <div style="font-size:11px; font-weight:800; color:#64748B; text-transform:uppercase;">Level 1: Cells</div>
              <div style="font-size:13.5px; font-weight:800; color:#0F172A; margin:4px 0;">Specialized Myocytes</div>
              <div style="font-size:12px; color:#475569;">Sarcomeric actin-myosin units hydrolyze ATP to produce mechanical tension.</div>
            </div>
            <div style="background:#F0F9FF; border:1px solid #BAE6FD; border-radius:10px; padding:12px;">
              <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase;">Level 2: Tissues</div>
              <div style="font-size:13.5px; font-weight:800; color:#0369A1; margin:4px 0;">Myocardial Syncytium</div>
              <div style="font-size:12px; color:#334155;">Intercalated discs with gap junctions allow instant electrical depolarization waves.</div>
            </div>
            <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px;">
              <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase;">Level 3: Organs</div>
              <div style="font-size:13.5px; font-weight:800; color:#115E59; margin:4px 0;">Four-Chambered Heart</div>
              <div style="font-size:12px; color:#334155;">Coordinated atrial-ventricular pressure cycles pump 5–20 L of blood per minute.</div>
            </div>
            <div style="background:#FEF3C7; border:1px solid #FDE68A; border-radius:10px; padding:12px;">
              <div style="font-size:11px; font-weight:800; color:#D97706; text-transform:uppercase;">Level 4: System</div>
              <div style="font-size:13.5px; font-weight:800; color:#92400E; margin:4px 0;">Cardiopulmonary Loop</div>
              <div style="font-size:12px; color:#334155;">Closed vascular network linking pulmonary gas uptake to systemic mitochondrial delivery.</div>
            </div>
          </div>
        </div>

        <!-- SECTION 2: INTERACTIVE LIVING BODY NETWORK -->
        ${window.renderNEETM8LivingBodyNetwork ? window.renderNEETM8LivingBodyNetwork() : ""}

        <!-- SECTION 3: CARDIOPULMONARY & METABOLIC COUPLING -->
        <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
          <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
            2. Cardiopulmonary Coupling & Dynamic Exertion Cascade
          </h3>
          <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
            Consider what occurs during sudden sprinting: working skeletal muscle accelerates ATP hydrolysis up to 100-fold. This intracellular metabolic demand immediately forces systemic compensation across three organ systems simultaneously:
          </p>
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:16px;">
            <div style="background:#F8FAFC; border-left:4px solid #EF4444; border-radius:0 8px 8px 0; padding:12px 16px;">
              <strong style="color:#B91C1C; font-size:13px;">1. Muscular Influx (Local Autoregulation):</strong>
              <div style="font-size:13px; color:#334155; margin-top:2px;">Accumulating adenosine, CO2, and H+ induce direct relaxation of precapillary sphincters, dropping local vascular resistance and increasing perfusion.</div>
            </div>
            <div style="background:#F8FAFC; border-left:4px solid #0284C7; border-radius:0 8px 8px 0; padding:12px 16px;">
              <strong style="color:#0369A1; font-size:13px;">2. Pulmonary Hypernea (Chemoreceptor Feedback):</strong>
              <div style="font-size:13px; color:#334155; margin-top:2px;">Arterial and venous CO2 flux stimulates central and peripheral chemoreceptors, surging minute ventilation from 6 L/min to over 60 L/min.</div>
            </div>
            <div style="background:#F8FAFC; border-left:4px solid #0F766E; border-radius:0 8px 8px 0; padding:12px 16px;">
              <strong style="color:#0F766E; font-size:13px;">3. Cardiovascular Redistribution (Sympathetic Tone):</strong>
              <div style="font-size:13px; color:#334155; margin-top:2px;">Sympathetic vasoconstriction restricts blood flow to the digestive tract and kidneys from ~25% down to <5%, redirecting >80% of total output to active myocytes.</div>
            </div>
          </div>
        </div>

        <!-- SECTION 4: INTERACTIVE RUNNING MODE SIMULATOR -->
        ${window.renderNEETM8RunningModeSim ? window.renderNEETM8RunningModeSim() : ""}
        

      <!-- SECTION: 5 WORKED CLINICAL EXAMPLES -->
      <div class="neet-card-standard" style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <h3 style="color:#0F766E; font-size:20px; margin:0;">
            Structured Clinical Worked Examples (9-Part Standard)
          </h3>
          <span style="font-size:12px; color:#64748B; font-weight:700;">5 Multi-Step Problems with High-Yield Blueprints</span>
        </div>
        <p style="font-size:14px; color:#475569; line-height:1.6; margin:0 0 16px;">
          Examine each case through the complete 9-part rigorous scientific progression: Question, Givens, Target, Governing Concept, Biophysical Schematic, Step-by-Step Reasoning, Authoritative Answer, Why, Common Trap, and Domain Transfer.
        </p>

        <!-- 5 Tabs -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:20px;" id="m8-ch1-ex-tabs">
          
          <button type="button" class="m8-ex-tab-btn" data-ch="1" data-ex="1" style="padding:9px 15px; border:1.5px solid #0F766E; background:#0F766E; color:#FFFFFF; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 1: Athletic Exertion
          </button>
        
          <button type="button" class="m8-ex-tab-btn" data-ch="1" data-ex="2" style="padding:9px 15px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 2: Glucose Homeostasis
          </button>
        
          <button type="button" class="m8-ex-tab-btn" data-ch="1" data-ex="3" style="padding:9px 15px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 3: High-Altitude Diffusion
          </button>
        
          <button type="button" class="m8-ex-tab-btn" data-ch="1" data-ex="4" style="padding:9px 15px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 4: Renal Osmoregulation
          </button>
        
          <button type="button" class="m8-ex-tab-btn" data-ch="1" data-ex="5" style="padding:9px 15px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 5: Thermoregulation
          </button>
        
        </div>

        <!-- 5 Panels -->
        <div>
          
          <div id="m8-ch1-ex1-panel" class="m8-ex-panel" style="display:block;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 1: PHYSIOLOGICAL INTEGRATION
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Cardiopulmonary Coupling during Exercise
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            A 16-year-old student runs a 400-meter sprint. Within 30 seconds, their heart rate surges from 72 to 168 bpm, respiratory rate triples from 14 to 42 breaths/min, and blood flow to quadriceps muscle increases 15-fold while renal blood flow drops by 60%. Explain how skeletal muscle cellular ATP demand coordinates this multi-organ systemic response.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Muscle contraction consumes ATP rapidly via myosin ATPase and SERCA pumps. Quadriceps require 15-fold more oxygen and glucose; metabolic CO2 and lactic acid accumulate in working myocytes. Sympathetic nervous activation triggers systemic vasoconstriction/vasodilation redistribution.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              The mechanistic coupling sequence connecting local intracellular ATP depletion to cardiovascular, pulmonary, and renal systemic redistribution.
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Metabolic Coupling & Sympathetic Autonomic Feedback: Local myocyte metabolites (adenosine, K+, H+, CO2) override central sympathetic tone causing local arteriolar dilation (functional hyperemia), while systemic sympathetic outflow increases cardiac output and constricts splanchnic/renal vascular beds.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Pulmonary Circuit Node -->
          <circle cx="105" cy="80" r="42" fill="#F0F9FF" stroke="#0284C7" stroke-width="2"/>
          <text x="105" y="70" text-anchor="middle" font-size="10.5" font-weight="900" fill="#0369A1">PULMONARY</text>
          <text x="105" y="84" text-anchor="middle" font-size="9" font-weight="700" fill="#0284C7">Alveolar O2/CO2</text>
          <text x="105" y="97" text-anchor="middle" font-size="8" fill="#64748B">PAO2 104 mmHg</text>
          
          <!-- Central Heart Node -->
          <circle cx="310" cy="80" r="46" fill="#FEF2F2" stroke="#EF4444" stroke-width="2.5"/>
          <text x="310" y="68" text-anchor="middle" font-size="11.5" font-weight="900" fill="#DC2626">HEART (LV/RV)</text>
          <text x="310" y="82" text-anchor="middle" font-size="9.5" font-weight="750" fill="#991B1B">Cardiac Output Q</text>
          <text x="310" y="96" text-anchor="middle" font-size="8.5" fill="#475569">HR x SV = 5-22 L/min</text>
          
          <!-- Systemic Muscle Node -->
          <circle cx="515" cy="80" r="42" fill="#F0FDF4" stroke="#16A34A" stroke-width="2"/>
          <text x="515" y="70" text-anchor="middle" font-size="10.5" font-weight="900" fill="#15803D">WORKING MUSCLE</text>
          <text x="515" y="84" text-anchor="middle" font-size="9" font-weight="700" fill="#16A34A">Oxidative ATP</text>
          <text x="515" y="97" text-anchor="middle" font-size="8" fill="#64748B">O2 Uptake &amp; Efflux</text>

          <!-- Top Arterial Paths (Red: Oxygenated) -->
          <path d="M 148 64 C 185 45, 230 45, 263 64" fill="none" stroke="#EF4444" stroke-width="2" marker-end="url(#m8-arr-red)"/>
          <g>
            <rect x="135" y="32" width="140" height="18" rx="4" fill="#FFFFFF" stroke="#FECACA" stroke-width="1"/>
            <text x="205" y="44" text-anchor="middle" font-size="8.5" font-weight="800" fill="#DC2626">Pulmonary Veins (O2-Rich)</text>
          </g>
          
          <path d="M 357 64 C 395 45, 435 45, 471 64" fill="none" stroke="#EF4444" stroke-width="2" marker-end="url(#m8-arr-red)"/>
          <g>
            <rect x="360" y="32" width="110" height="18" rx="4" fill="#FFFFFF" stroke="#FECACA" stroke-width="1"/>
            <text x="415" y="44" text-anchor="middle" font-size="8.5" font-weight="800" fill="#DC2626">Systemic Arteries</text>
          </g>

          <!-- Bottom Venous Paths (Blue: Deoxygenated) -->
          <path d="M 472 96 C 435 116, 395 116, 358 96" fill="none" stroke="#2563EB" stroke-width="2" marker-end="url(#m8-arr-blue)"/>
          <g>
            <rect x="340" y="118" width="150" height="18" rx="4" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="1"/>
            <text x="415" y="130" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1D4ED8">Vena Cava (Venous Return)</text>
          </g>

          <path d="M 263 96 C 230 116, 185 116, 149 96" fill="none" stroke="#2563EB" stroke-width="2" marker-end="url(#m8-arr-blue)"/>
          <g>
            <rect x="130" y="118" width="150" height="18" rx="4" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="1"/>
            <text x="205" y="130" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1D4ED8">Pulmonary Artery (CO2-Rich)</text>
          </g>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Local Metabolic Triggering</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Intense cross-bridge cycling depletes high-energy phosphocreatine and ATP, producing ADP, AMP, Pi, and H+. These metabolites diffuse into the vascular interstitial space, binding to vascular smooth muscle receptors to induce profound local precapillary sphincter relaxation and vasodilation.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Cardiopulmonary Reflex Upregulation</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Muscle mechanoreceptors (Type III) and metaboreceptors (Type IV) fire afferent impulses to the medulla oblongata's cardiovascular and respiratory rhythmicity centers. Sympathetic cardiac nerves release norepinephrine, increasing sinus node firing rate and myocardial contractility (cardiac output surges from 5 L/min to >18 L/min).</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Systemic Vascular Redistribution</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Generalized sympathetic adrenergic stimulation constricts non-essential vascular beds (renal and mesenteric arterioles) via alpha-1 adrenergic receptors. This preserves systemic perfusion pressure and redirects up to 85% of total cardiac output directly into working skeletal muscle capillaries.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            Muscular ATP consumption generates metabolic vasodilators that cause local functional hyperemia, while muscle afferents trigger central medullary sympathetic output to surge cardiac output and constrict renal/splanchnic vessels, selectively shunting oxygenated blood to active muscle tissue.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Without simultaneous cardiac output augmentation and visceral vasoconstriction, widespread muscular vasodilation would cause profound arterial hypotension (vascular collapse) and cerebral hypoperfusion.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Believing that the brain simply 'decides' to pump blood faster before muscles work, or confusing local biochemical vasodilation with systemic sympathetic vasoconstriction.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            In septic shock, widespread bacterial endotoxins cause unregulated systemic vasodilation across all capillary beds, eliminating the body's ability to selectively shunt blood and causing dangerous circulatory collapse.
          </div>
        </div>

      </div>
    
          </div>
        
          <div id="m8-ch1-ex2-panel" class="m8-ex-panel" style="display:none;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 2: ENDOCRINE REGULATION
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Postprandial Insulin-Glucagon Endocrine Dynamics
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            Two hours after a carbohydrate-rich meal, a student's blood glucose concentration reaches 145 mg/dL. Trace the biochemical and cellular cascade that restores plasma glucose to the basal setpoint of 90 mg/dL, detailing pancreatic beta-cell sensing and hepatic glycogen synthesis.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Postprandial glucose absorption across intestinal enterocytes via SGLT1 and GLUT2 elevates systemic blood glucose above the 70-100 mg/dL homeostatic window. Pancreatic islets of Langerhans contain glucose-sensitive beta cells and glucagon-secreting alpha cells.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              The complete feedback mechanism: from pancreatic cellular sensing and insulin secretion to hepatic/myocyte glucose uptake and restoration of basal glycemia.
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Negative Feedback Loop via Receptor-Mediated Translocation: Elevated glucose enters beta cells via GLUT2, increasing ATP/ADP ratio, closing ATP-sensitive K+ channels, depolarizing the membrane, triggering Ca2+ influx and insulin exocytosis. Insulin binds tyrosine kinase receptors, promoting GLUT4 translocation.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 640 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="640" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Stage 1: Influx -->
          <rect x="14" y="28" width="104" height="104" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
          <text x="66" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#1D4ED8">1. INFLUX</text>
          <text x="66" y="68" text-anchor="middle" font-size="9" font-weight="750" fill="#0F172A">Glucose</text>
          <text x="66" y="84" text-anchor="middle" font-size="8.5" fill="#475569">via GLUT2</text>
          <text x="66" y="100" text-anchor="middle" font-size="8" fill="#64748B">Glucokinase</text>
          <text x="66" y="116" text-anchor="middle" font-size="8" fill="#64748B">Km = 10 mM</text>

          <!-- Arrow 1-2 -->
          <path d="M 120 80 L 136 80" stroke="#0F766E" stroke-width="2" marker-end="url(#m8-arr)"/>

          <!-- Stage 2: ATP Yield -->
          <rect x="138" y="28" width="104" height="104" rx="8" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.5"/>
          <text x="190" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#B45309">2. ATP SURGE</text>
          <text x="190" y="68" text-anchor="middle" font-size="9" font-weight="750" fill="#0F172A">Mitochondria</text>
          <text x="190" y="84" text-anchor="middle" font-size="8.5" fill="#475569">Ox-Phos</text>
          <text x="190" y="100" text-anchor="middle" font-size="8.5" font-weight="850" fill="#D97706">[ATP]/[ADP] ↑</text>
          <text x="190" y="116" text-anchor="middle" font-size="8" fill="#64748B">Metabolic Signal</text>

          <!-- Arrow 2-3 -->
          <path d="M 244 80 L 260 80" stroke="#0F766E" stroke-width="2" marker-end="url(#m8-arr)"/>

          <!-- Stage 3: Channel Closure -->
          <rect x="262" y="28" width="104" height="104" rx="8" fill="#FEE2E2" stroke="#EF4444" stroke-width="1.5"/>
          <text x="314" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#B91C1C">3. K_ATP SHUT</text>
          <text x="314" y="68" text-anchor="middle" font-size="9" font-weight="750" fill="#0F172A">K+ Efflux Stops</text>
          <text x="314" y="84" text-anchor="middle" font-size="8.5" fill="#475569">Depolarization</text>
          <text x="314" y="100" text-anchor="middle" font-size="8.5" font-weight="850" fill="#DC2626">-70 to -30 mV</text>
          <text x="314" y="116" text-anchor="middle" font-size="8" fill="#64748B">Membrane Shifts</text>

          <!-- Arrow 3-4 -->
          <path d="M 368 80 L 384 80" stroke="#0F766E" stroke-width="2" marker-end="url(#m8-arr)"/>

          <!-- Stage 4: Ca2+ Influx -->
          <rect x="386" y="28" width="104" height="104" rx="8" fill="#F3E8FF" stroke="#A855F7" stroke-width="1.5"/>
          <text x="438" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#7E22CE">4. Ca2+ FLUX</text>
          <text x="438" y="68" text-anchor="middle" font-size="9" font-weight="750" fill="#0F172A">VDCC Opens</text>
          <text x="438" y="84" text-anchor="middle" font-size="8.5" fill="#475569">Intracellular</text>
          <text x="438" y="100" text-anchor="middle" font-size="8.5" font-weight="850" fill="#9333EA">[Ca2+] Spikes</text>
          <text x="438" y="116" text-anchor="middle" font-size="8" fill="#64748B">SNARE Trigger</text>

          <!-- Arrow 4-5 -->
          <path d="M 492 80 L 508 80" stroke="#0F766E" stroke-width="2" marker-end="url(#m8-arr)"/>

          <!-- Stage 5: Insulin Release -->
          <rect x="510" y="28" width="116" height="104" rx="8" fill="#ECFDF5" stroke="#10B981" stroke-width="2"/>
          <text x="568" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#047857">5. EXOCYTOSIS</text>
          <text x="568" y="68" text-anchor="middle" font-size="10" font-weight="900" fill="#0F766E">INSULIN</text>
          <text x="568" y="84" text-anchor="middle" font-size="8.5" fill="#15803D">Vesicle Fusion</text>
          <text x="568" y="100" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0F766E">Portal Vein</text>
          <text x="568" y="116" text-anchor="middle" font-size="8" fill="#64748B">Target Tissues</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Pancreatic Beta-Cell Glucose Sensing</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Glucose enters beta cells down its concentration gradient via GLUT2 transporters. Glucokinase phosphorylates glucose to glucose-6-phosphate, driving glycolysis and Krebs cycle ATP generation. The rising ATP/ADP ratio closes Katp channels.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Depolarization and Exocytosis</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Closure of Katp channels prevents potassium efflux, depolarizing the beta-cell plasma membrane. Voltage-gated Ca2+ channels open, and the influx of extracellular Ca2+ triggers SNARE-mediated exocytosis of insulin-containing granules into the portal circulation.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Target Tissue Activation & Glycogen Storage</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Insulin binds to extracellular alpha-subunits of insulin receptors on hepatocytes and skeletal myocytes. Intracellular beta-subunit tyrosine kinase autophosphorylation recruits IRS-1, activating the PI3K-Akt pathway. In myocytes, this drives vesicle fusion translocating GLUT4 transporters to the membrane. In hepatocytes, it activates glucokinase and glycogen synthase, converting glucose to glycogen.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            Beta cells sense elevated glucose via Katp channel closure and calcium-mediated insulin exocytosis; circulating insulin activates target tyrosine kinase receptors, causing GLUT4 translocation in muscle and activating hepatic glycogen synthase, returning blood glucose to 90 mg/dL.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Insulin is the sole anabolic hormone capable of clearing glucose into intracellular storage polymers. As plasma glucose drops, beta-cell Katp channels reopen, terminating insulin secretion and preventing hypoglycemia.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Asserting that insulin directly 'destroys' or 'consumes' glucose in the blood, rather than facilitating its receptor-mediated uptake into hepatocytes and myocytes.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            In Type 1 Diabetes Mellitus, autoimmune destruction of pancreatic beta cells eliminates insulin secretion, resulting in persistent hyperglycemia despite high extracellular nutrient abundance.
          </div>
        </div>

      </div>
    
          </div>
        
          <div id="m8-ch1-ex3-panel" class="m8-ex-panel" style="display:none;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 3: RESPIRATORY BIOPHYSICS
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Alveolar Gas Exchange & Fick's Law of Diffusion
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            A mountaineer ascends rapidly from sea level (atmospheric pressure 760 mmHg, alveolar PO2 ~104 mmHg) to 4,000 meters (atmospheric pressure 462 mmHg, alveolar PO2 ~53 mmHg). Calculate the change in alveolar-capillary oxygen diffusion gradient and explain the physiological mechanisms the body employs to maintain tissue oxygen delivery.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Fick's Law of Diffusion states: Flux (J) = -D × A × (ΔP / Δx). Venous blood entering pulmonary capillaries has a mixed venous PO2 of ~40 mmHg. Sea-level diffusion gradient ΔP = 104 - 40 = 64 mmHg. At 4,000 m, initial alveolar PO2 drops to ~53 mmHg, leaving ΔP = 53 - 40 = 13 mmHg.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              The percentage drop in initial oxygen driving pressure and the compensatory respiratory and circulatory adaptations triggered.
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Fick's Law of Diffusion & Hypoxic Ventilatory Response: Reduced driving pressure (ΔP) diminishes the rate of net passive diffusion across the 0.5-micrometer respiratory membrane, triggering peripheral chemoreceptors to drive compensatory hyperventilation.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Alveolus Compartment -->
          <rect x="25" y="25" width="220" height="110" rx="10" fill="#F0F9FF" stroke="#0284C7" stroke-width="2"/>
          <text x="135" y="48" text-anchor="middle" font-size="11" font-weight="900" fill="#0369A1">ALVEOLAR AIR (PA)</text>
          <text x="135" y="72" text-anchor="middle" font-size="13" font-weight="900" fill="#0284C7">PAO2 = 104 mmHg</text>
          <text x="135" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">PACO2 = 40 mmHg</text>
          <text x="135" y="114" text-anchor="middle" font-size="8.5" fill="#0369A1">High Altitude: PAO2 drops to ~53 mmHg</text>

          <!-- Diffusion Barrier (Fick Membrane) -->
          <rect x="255" y="20" width="110" height="120" rx="6" fill="#F1F5F9" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4 3"/>
          <text x="310" y="36" text-anchor="middle" font-size="9" font-weight="900" fill="#334155">FICK MEMBRANE</text>
          <text x="310" y="50" text-anchor="middle" font-size="8" fill="#64748B">Thickness (dx)</text>
          <text x="310" y="64" text-anchor="middle" font-size="10" font-weight="900" fill="#0F766E">0.5 μm</text>
          
          <!-- O2 Diffusion Arrow with Protected Badge -->
          <path d="M 265 82 L 355 82" stroke="#16A34A" stroke-width="2.5" marker-end="url(#m8-arr)"/>
          <rect x="272" y="74" width="76" height="16" rx="3" fill="#FFFFFF" stroke="#86EFAC" stroke-width="1"/>
          <text x="310" y="86" text-anchor="middle" font-size="7.5" font-weight="850" fill="#15803D">O2 Flux (J_O2)</text>

          <!-- CO2 Diffusion Arrow with Protected Badge -->
          <path d="M 355 110 L 265 110" stroke="#2563EB" stroke-width="2" marker-end="url(#m8-arr-blue)"/>
          <rect x="278" y="102" width="64" height="16" rx="3" fill="#FFFFFF" stroke="#93C5FD" stroke-width="1"/>
          <text x="310" y="114" text-anchor="middle" font-size="7.5" font-weight="850" fill="#1D4ED8">CO2 Efflux</text>

          <!-- Capillary Compartment -->
          <rect x="375" y="25" width="220" height="110" rx="10" fill="#FEF2F2" stroke="#EF4444" stroke-width="2"/>
          <text x="485" y="48" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">PULMONARY CAPILLARY</text>
          <text x="485" y="72" text-anchor="middle" font-size="13" font-weight="900" fill="#EF4444">PvO2 = 40 mmHg</text>
          <text x="485" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">PvCO2 = 46 mmHg</text>
          <text x="485" y="114" text-anchor="middle" font-size="8.5" font-weight="800" fill="#16A34A">Driving Gradient ΔP = 64 mmHg</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Driving Pressure Gradient Calculation</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Initial sea level gradient: ΔP_sea = 104 - 40 = 64 mmHg. High altitude gradient: ΔP_alt = 53 - 40 = 13 mmHg. Driving force is reduced by (64 - 13) / 64 = 79.7%.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Peripheral Chemoreceptor Activation</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Arterial PO2 falling below 60 mmHg stimulates glomus cells in the carotid bodies. Potassium channels close, depolarizing glomus cells and releasing dopamine onto sinus nerve afferents, stimulating medullary dorsal respiratory groups.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Compensatory Ventilatory & Hemodynamic Response</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Ventilation frequency and depth surge (tachypnea and hyperpnea), lowering alveolar PCO2 from 40 to ~25 mmHg. By the Alveolar Gas Equation (PAO2 = PiO2 - PaCO2/R), venting CO2 raises alveolar PO2 back to ~65 mmHg, partially restoring the diffusion gradient.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            The initial diffusion driving gradient plummets by ~80% (from 64 mmHg to 13 mmHg). Carotid body chemoreceptors trigger immediate hyperventilation to vent CO2 and raise alveolar PO2, while cardiac output increases and renal erythropoietin secretion initiates polycythemia.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Oxygen cannot be actively pumped across alveolar walls; its movement relies entirely on passive physical diffusion down partial pressure gradients governed by Fick's Law.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Assuming the percentage of oxygen in atmospheric air decreases at altitude. The fraction of oxygen remains constant at 20.9%; it is barometric pressure that plummets.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            In pulmonary fibrosis, the membrane diffusion thickness (Δx) increases due to collagen deposition, producing hypoxia even at normal sea-level barometric pressure.
          </div>
        </div>

      </div>
    
          </div>
        
          <div id="m8-ch1-ex4-panel" class="m8-ex-panel" style="display:none;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 4: RENAL PHYSIOLOGY
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Hypothalamic-Neurohypophyseal ADH Axis
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            A marathon runner loses 2.5 liters of hypotonic sweat during a competition without drinking fluids. Plasma osmolarity increases from 285 mOsm/kg to 305 mOsm/kg. Trace the neuroendocrine pathway that stimulates antidiuretic hormone (ADH/vasopressin) secretion and renal water reabsorption.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Sweat is hypotonic compared to plasma (~100-150 mOsm/L), so sweating causes disproportionate loss of water over electrolytes, raising plasma osmolarity. Normal plasma osmolarity setpoint is ~285-295 mOsm/kg.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              The sensory detection, hormone release, renal tubular intracellular signaling, and urinary concentration mechanism.
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Osmoreceptive Negative Feedback & Aquaporin-2 Translocation: Hypothalamic osmoreceptors detect plasma hypertonicity, stimulating posterior pituitary ADH release. ADH binds basolateral V2 receptors in medullary collecting ducts, activating cAMP-PKA to translocate AQP2 channels to the apical membrane.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Step 1: Stimulus -->
          <rect x="20" y="28" width="124" height="104" rx="8" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.5"/>
          <text x="82" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#DC2626">1. HYPERTONIC</text>
          <text x="82" y="66" text-anchor="middle" font-size="9" font-weight="800" fill="#991B1B">&gt;295 mOsm/kg</text>
          <text x="82" y="84" text-anchor="middle" font-size="8.5" fill="#475569">Osmoreceptors</text>
          <text x="82" y="100" text-anchor="middle" font-size="8" fill="#64748B">Cellular Shrinkage</text>
          <text x="82" y="116" text-anchor="middle" font-size="8" fill="#B91C1C">Thirst Triggered</text>

          <!-- Arrow 1-2 -->
          <path d="M 148 80 L 168 80" stroke="#0F766E" stroke-width="2" marker-end="url(#m8-arr)"/>

          <!-- Step 2: Pituitary ADH Release -->
          <rect x="172" y="28" width="124" height="104" rx="8" fill="#EEF2FF" stroke="#6366F1" stroke-width="1.5"/>
          <text x="234" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#4338CA">2. ADH SECRETION</text>
          <text x="234" y="66" text-anchor="middle" font-size="9" font-weight="750" fill="#0F172A">Posterior Pituitary</text>
          <text x="234" y="84" text-anchor="middle" font-size="8.5" font-weight="850" fill="#6366F1">Vasopressin</text>
          <text x="234" y="100" text-anchor="middle" font-size="8" fill="#475569">Blood Transport</text>
          <text x="234" y="116" text-anchor="middle" font-size="8" fill="#64748B">Binds Basolateral V2</text>

          <!-- Arrow 2-3 -->
          <path d="M 300 80 L 320 80" stroke="#0F766E" stroke-width="2" marker-end="url(#m8-arr)"/>

          <!-- Step 3: Renal Translocation -->
          <rect x="324" y="28" width="124" height="104" rx="8" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.5"/>
          <text x="386" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#0F766E">3. AQP-2 INSERTION</text>
          <text x="386" y="66" text-anchor="middle" font-size="9" font-weight="750" fill="#0F172A">cAMP / PKA Axis</text>
          <text x="386" y="84" text-anchor="middle" font-size="8.5" fill="#475569">Vesicle Exocytosis</text>
          <text x="386" y="100" text-anchor="middle" font-size="8.5" font-weight="850" fill="#0D9488">Apical Membrane</text>
          <text x="386" y="116" text-anchor="middle" font-size="8" fill="#64748B">Aquaporin Channels</text>

          <!-- Arrow 3-4 -->
          <path d="M 452 80 L 472 80" stroke="#0F766E" stroke-width="2" marker-end="url(#m8-arr)"/>

          <!-- Step 4: Restored Homeostasis -->
          <rect x="476" y="28" width="124" height="104" rx="8" fill="#ECFDF5" stroke="#10B981" stroke-width="2"/>
          <text x="538" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#047857">4. HOMEOSTASIS</text>
          <text x="538" y="66" text-anchor="middle" font-size="9" font-weight="850" fill="#15803D">Water Reabsorbed</text>
          <text x="538" y="84" text-anchor="middle" font-size="8.5" fill="#475569">Oliguria</text>
          <text x="538" y="100" text-anchor="middle" font-size="8.5" font-weight="800" fill="#065F46">1200 mOsm Urine</text>
          <text x="538" y="116" text-anchor="middle" font-size="8" fill="#64748B">Osmolality Defended</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Osmoreceptor Cell Shrinkage</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Specialized osmoreceptors in the anterior hypothalamus (OVLT and subfornical organ) lack a blood-brain barrier. Hyperosmolar plasma draws water out of these neurons by osmosis, causing cell shrinkage and opening stretch-inactivated cation channels.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: ADH Synthesis and Axonal Release</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Action potentials propagate down the hypothalamo-hypophyseal tract to the posterior pituitary (neurohypophysis). Depolarization opens voltage-gated Ca2+ channels, causing exocytosis of ADH into capillary blood.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Renal Collecting Duct Water Conservation</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">ADH binds V2 G-protein coupled receptors on principal cells in renal collecting ducts. Adenylyl cyclase synthesizes cAMP, activating Protein Kinase A (PKA). PKA phosphorylates intracellular vesicles containing Aquaporin-2 (AQP2), fusing them with the apical membrane. Water flows passively down the hypertonic medullary osmotic gradient into capillaries, producing concentrated urine (~1,200 mOsm/kg).</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            Hyperosmolar plasma shrinks hypothalamic osmoreceptors, triggering posterior pituitary ADH release; ADH binds renal V2 receptors, driving cAMP-dependent insertion of Aquaporin-2 channels into collecting duct apical membranes to maximize water reabsorption.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Water cannot move against an osmotic gradient without channels; translocating aquaporin channels enables principal cells to harness the hyperosmolar renal medullary gradient generated by the Loop of Henle.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Thinking ADH acts on the proximal convoluted tubule, whereas proximal water reabsorption is obligatory and constitutive; ADH exclusively regulates facultative water uptake in collecting ducts.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            In Central Diabetes Insipidus, lack of ADH synthesis prevents aquaporin translocation, resulting in excretion of 10-15 liters of dilute urine daily despite severe dehydration.
          </div>
        </div>

      </div>
    
          </div>
        
          <div id="m8-ch1-ex5-panel" class="m8-ex-panel" style="display:none;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 5: HOMEOSTATIC PHYSIOLOGY
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Autonomic Cutaneous Vasodilation and Evaporative Cooling
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            A student enters a hot environmental chamber at 42°C. Core body temperature begins to rise above 37.0°C. Detail the neural control center, autonomic effectors, and biophysical heat transfer mechanisms deployed to defend core normothermia.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Environmental temperature (42°C) exceeds skin temperature (~33-35°C). Therefore, heat transfer via radiation, conduction, and convection cannot cool the body; in fact, heat flows from the environment INTO the body. Core setpoint is 37.0°C ± 0.5°C.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              The thermoregulatory integration center and the only viable physical mechanism for heat dissipation when ambient temperature exceeds body temperature.
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Hypothalamic Thermoregulation & Latent Heat of Vaporization: When ambient temperature > body temperature, evaporative cooling via eccrine sweat secretion is the sole biophysical mechanism to dissipate heat. Water requires 2.43 kJ (580 calories) per gram to vaporize.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Card 1: Heat Challenge -->
          <rect x="25" y="28" width="166" height="104" rx="8" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.5"/>
          <text x="108" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#DC2626">1. HEAT CHALLENGE</text>
          <text x="108" y="66" text-anchor="middle" font-size="9" fill="#0F172A">Ambient T: 38°C</text>
          <text x="108" y="82" text-anchor="middle" font-size="9" fill="#0F172A">Skin T: 35°C</text>
          <text x="108" y="98" text-anchor="middle" font-size="8.5" font-weight="800" fill="#B91C1C">Radiation Gradient Inverted</text>
          <text x="108" y="114" text-anchor="middle" font-size="8" fill="#64748B">Dry heat enters body</text>

          <!-- Arrow 1-2 -->
          <path d="M 195 80 L 223 80" stroke="#0F766E" stroke-width="2.5" marker-end="url(#m8-arr)"/>

          <!-- Card 2: Hypothalamic POAH Effector Outflow -->
          <rect x="227" y="28" width="166" height="104" rx="8" fill="#EEF2FF" stroke="#6366F1" stroke-width="1.5"/>
          <text x="310" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#4338CA">2. HYPOTHALAMIC POAH</text>
          <text x="310" y="66" text-anchor="middle" font-size="9" font-weight="750" fill="#0F172A">Preoptic Anterior Area</text>
          <text x="310" y="82" text-anchor="middle" font-size="8.5" fill="#475569">Sympathetic Cholinergic</text>
          <text x="310" y="98" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0F766E">Active Vasodilation</text>
          <text x="310" y="114" text-anchor="middle" font-size="8" fill="#64748B">Eccrine Sweat Secretion</text>

          <!-- Arrow 2-3 -->
          <path d="M 397 80 L 425 80" stroke="#0F766E" stroke-width="2.5" marker-end="url(#m8-arr)"/>

          <!-- Card 3: Evaporative Physics -->
          <rect x="429" y="28" width="166" height="104" rx="8" fill="#ECFDF5" stroke="#10B981" stroke-width="2"/>
          <text x="512" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#047857">3. EVAPORATIVE PHYSICS</text>
          <text x="512" y="68" text-anchor="middle" font-size="12" font-weight="900" fill="#0F766E">2.4 kJ / g H2O</text>
          <text x="512" y="84" text-anchor="middle" font-size="8.5" font-weight="750" fill="#15803D">Latent Heat of Vaporization</text>
          <text x="512" y="100" text-anchor="middle" font-size="8" fill="#475569">Liquid-to-Gas Phase Shift</text>
          <text x="512" y="116" text-anchor="middle" font-size="8" font-weight="800" fill="#065F46">Core Body Defended at 37°C</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Thermal Sensing and Hypothalamic Integration</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Central thermoreceptors in the preoptic area of the anterior hypothalamus (POAH) detect minute 0.1°C elevations in arterial blood temperature. Peripheral cutaneous warm thermoreceptors provide early warning feed-forward signals.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Sympathetic Cholinergic Activation</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">The POAH inhibits sympathetic adrenergic vasoconstrictor tone to cutaneous vessels, causing profound dermal vasodilation (flushing) to maximize blood flow to the body surface. Simultaneously, sympathetic cholinergic fibers release acetylcholine onto muscarinic M3 receptors on eccrine sweat glands.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Evaporative Phase Change Cooling</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Eccrine glands secrete dilute aqueous sweat. As liquid water evaporates into water vapor, it absorbs the latent heat of vaporization (580 cal/g) directly from the dermal capillary bed, cooling the blood before it recirculates to the core organs.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            The anterior hypothalamus activates sympathetic cholinergic fibers to stimulate eccrine sweating; evaporation of sweat provides the latent heat of vaporization necessary to remove heat from cutaneous blood, which is the only mechanism that functions when ambient temperature exceeds body temperature.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            When ambient temperature exceeds body surface temperature, radiation and convection conduct heat inward. Evaporative phase transition is the solitary physical thermodynamic pathway capable of cooling the body.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Believing that vasodilation alone can cool the body when room temperature is 42°C; without evaporation, vasodilation would simply accelerate heat absorption from the hot air into the blood.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            In environments with 100% relative humidity, sweat cannot evaporate. The latent heat cannot be transferred, causing dangerous rapid core hyperthermia (heatstroke).
          </div>
        </div>

      </div>
    
          </div>
        
        </div>
      </div>
    

      <!-- CHAPTER KNOWLEDGE CHECK -->
      <div class="neet-card-standard" style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <h3 style="color:#0F766E; font-size:20px; margin:0;">
            Chapter 1 Knowledge Check & Concept Verification
          </h3>
          <span style="font-size:12px; font-weight:800; color:#0F766E; background:#E8F7F3; padding:4px 12px; border-radius:999px;">
            Passing Standard: 3/4 (75%)
          </span>
        </div>
        <p style="font-size:14px; color:#475569; line-height:1.6; margin:0 0 20px;">
          Select your scientific response for each problem. Each card is interactive. Submitting evaluates your answers against authoritative physiological criteria and records your progress.
        </p>

        <form id="form-m8-ch1-quiz">
          
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:750; font-size:14.5px; color:#0F172A; margin-bottom:12px; line-height:1.5;">
              1. During strenuous physical exertion, which physiological sequence correctly describes the coordination between skeletal muscle and other organ systems?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              
              <label class="m8-opt-card" data-opt-key="A" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch1_q1" value="A" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>A.</strong> Muscles generate excess glycogen, triggering immediate insulin secretion and renal glucose retention.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="B" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch1_q1" value="B" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>B.</strong> The kidneys increase urine output to eliminate water, while pulmonary ventilation rate decreases to conserve oxygen.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="C" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch1_q1" value="C" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>C.</strong> Muscular ATP consumption rises, triggering local metabolic vasodilation alongside central sympathetic upregulation of cardiac output and ventilation.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="D" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch1_q1" value="D" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>D.</strong> The digestive system increases blood flow to absorb more nutrients while the brain shuts down sensory processing.</span>
              </label>
            
            </div>
            <div id="m8-ch1-q1-fb" class="m8-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>
        
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:750; font-size:14.5px; color:#0F172A; margin-bottom:12px; line-height:1.5;">
              2. Which statement accurately distinguishes pulmonary ventilation, alveolar gas exchange, and cellular respiration?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              
              <label class="m8-opt-card" data-opt-key="A" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch1_q2" value="A" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>A.</strong> Pulmonary ventilation produces ATP in mitochondria, gas exchange moves air into the bronchi, and cellular respiration pumps blood.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="B" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch1_q2" value="B" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>B.</strong> Ventilation is the mechanical bulk movement of air, gas exchange is passive diffusion across the alveolar-capillary membrane, and cellular respiration is biochemical mitochondrial ATP synthesis.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="C" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch1_q2" value="C" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>C.</strong> All three terms represent identical physiological processes occurring exclusively within pulmonary alveoli.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="D" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch1_q2" value="D" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>D.</strong> Gas exchange occurs only in plants, while cellular respiration occurs only in animal red blood cells.</span>
              </label>
            
            </div>
            <div id="m8-ch1-q2-fb" class="m8-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>
        
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:750; font-size:14.5px; color:#0F172A; margin-bottom:12px; line-height:1.5;">
              3. According to Fick's Law of diffusion, what geometric modifications maximize the rate of oxygen flux across a biological membrane?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              
              <label class="m8-opt-card" data-opt-key="A" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch1_q3" value="A" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>A.</strong> Increasing membrane diffusion distance while decreasing capillary surface area.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="B" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch1_q3" value="B" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>B.</strong> Lowering concentration gradients and decreasing temperature to absolute zero.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="C" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch1_q3" value="C" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>C.</strong> Eliminating all protein channels while increasing fluid viscosity tenfold.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="D" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch1_q3" value="D" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>D.</strong> Maximizing surface area and partial pressure gradient while minimizing membrane diffusion thickness.</span>
              </label>
            
            </div>
            <div id="m8-ch1-q3-fb" class="m8-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>
        
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:750; font-size:14.5px; color:#0F172A; margin-bottom:12px; line-height:1.5;">
              4. How does the human body respond homeostatically to elevated plasma osmolarity caused by severe dehydration?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              
              <label class="m8-opt-card" data-opt-key="A" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch1_q4" value="A" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>A.</strong> Hypothalamic osmoreceptors trigger posterior pituitary ADH secretion, inserting aquaporin-2 channels into renal collecting ducts to conserve water.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="B" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch1_q4" value="B" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>B.</strong> Pancreatic beta cells secrete glucagon, which converts plasma sodium ions into water molecules.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="C" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch1_q4" value="C" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>C.</strong> The kidneys immediately excrete large volumes of dilute urine to purge excess electrolytes from the bloodstream.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="D" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch1_q4" value="D" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>D.</strong> Pulmonary ventilation ceases entirely to prevent respiratory water vapor loss.</span>
              </label>
            
            </div>
            <div id="m8-ch1-q4-fb" class="m8-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>
        

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-top:12px;">
            <button type="button" id="btn-submit-m8-ch1-quiz" class="btn-submit-m8-quiz" data-ch="1" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 28px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
              Submit Chapter 1 Assessment
            </button>
            <div id="m8-ch1-quiz-score-badge" style="display:none; font-size:14px; font-weight:800; padding:6px 16px; border-radius:999px;"></div>
          </div>
        </form>
      </div>
    

      <!-- SUMMARY & COMPLETION -->
      <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:16px; padding:26px; margin-bottom:30px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
          <h4 style="font-size:18px; color:#0F766E; margin:0;">Chapter 1 Mastery: What You Have Achieved</h4>
          <span style="font-size:12px; font-weight:800; color:#0F766E; background:#E8F7F3; padding:4px 12px; border-radius:999px;">
            NEET Medical Epistemology Standard
          </span>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:24px;">
          
          <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px 16px; font-size:13px; color:#334155; line-height:1.55;">
            • No human organ system operates in isolation; metabolic energy demands require immediate cardiopulmonary and endocrine coupling.
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px 16px; font-size:13px; color:#334155; line-height:1.55;">
            • Diffusion gradients governed by Fick's Law dictate alveolar and capillary nutrient-gas flux across 0.5-micrometer membranes.
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px 16px; font-size:13px; color:#334155; line-height:1.55;">
            • Homeostasis is an active, dynamic regulatory equilibrium maintained by sensor-integrator-effector negative feedback loops.
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px 16px; font-size:13px; color:#334155; line-height:1.55;">
            • When ambient temperature exceeds body temperature, evaporative latent heat transfer is the sole physical mechanism for cooling.
          </div>
        
        </div>

        <!-- BOTTOM CHAPTER NAVIGATION & COMPLETION TOOLBAR -->
        <div style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:14px; padding:18px 22px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px; box-shadow:0 2px 10px rgba(15,118,110,0.06);">
          <div>
            <button type="button" class="btn-m8-nav-prev" data-cur="1" disabled style='opacity:0.4; cursor:not-allowed; background:#E2E8F0; color:#64748B; border:1px solid #CBD5E1; border-radius:10px; padding:12px 20px; font-size:13.5px; font-weight:750;'>
              ← Previous Chapter
            </button>
          </div>

          <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
            <button type="button" id="btn-complete-neet-m8-ch1" class="btn-complete-neet-m8-ch" data-ch="1" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:13px 26px; font-size:14px; font-weight:850; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25); display:inline-flex; align-items:center; gap:8px; transition:all 0.2s ease;">
              ✓ Complete Chapter 1 & Move to Chapter 2 →
            </button>

            <button type="button" class="btn-m8-nav-next" data-cur="1" style="background:#F0FDFA; color:#0F766E; border:1.5px solid #0F766E; border-radius:10px; padding:12px 20px; font-size:13.5px; font-weight:750; cursor:pointer; transition:all 0.15s ease;">
              Next Chapter →
            </button>
          </div>
        </div>
      </div>
    
    </div>
  `;
};


// ================= SECTION 3: CHAPTER 2 TEXTBOOK & EXAMPLES ================


window.renderNEETM8Chapter2 = function() {
  return `
    <div class="neet-chapter-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 20px;">
      
      <!-- HERO HEADER -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #0D9488 50%, #1E40AF 100%); border-radius:20px; padding:36px 32px; color:#ffffff; margin-bottom:30px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:5px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.5px; margin-bottom:12px;">
          <span>MODULE 8 • CHAPTER 2</span>
        </div>
        <h1 style="font-size:30px; font-weight:900; margin:0 0 10px; line-height:1.25; color:#FFFFFF !important;">
          THE LIFE SCIENCE INVESTIGATION LAB
        </h1>
        <p style="font-size:16px; font-weight:700; color:#CCFBF1; margin:0 0 8px;">From Observation to Biological Explanation</p>
        <p style="font-size:15px; line-height:1.7; max-width:840px; margin:0; opacity:0.95; color:#E8F7F3;">
          Master the empirical investigation lifecycle. Formulate falsifiable hypotheses, isolate independent and dependent variables, eliminate confounding factors, and parse coordinate rate plots.
        </p>
      </div>
    

        <!-- SECTION 1: THE EMPIRICAL INVESTIGATION LIFECYCLE -->
        <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
          <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
            1. The Empirical Investigation Lifecycle
          </h3>
          <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
            Scientific progress in medicine and biology relies on a disciplined methodology that converts subjective natural observations into reproducible empirical laws. Every authoritative investigation follows an 8-stage lifecycle:
          </p>

          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:10px; margin-bottom:18px;">
            <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:8px; padding:10px;">
              <span style="font-size:10.5px; font-weight:850; color:#64748B;">STAGE 1</span>
              <strong style="display:block; font-size:13px; color:#0F172A; margin:2px 0;">Observation</strong>
              <span style="font-size:11.5px; color:#475569;">Documenting an objective empirical phenomenon.</span>
            </div>
            <div style="background:#F0F9FF; border:1px solid #BAE6FD; border-radius:8px; padding:10px;">
              <span style="font-size:10.5px; font-weight:850; color:#0284C7;">STAGE 2</span>
              <strong style="display:block; font-size:13px; color:#0369A1; margin:2px 0;">Question</strong>
              <span style="font-size:11.5px; color:#475569;">Formulating an inquiry into underlying causality.</span>
            </div>
            <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:8px; padding:10px;">
              <span style="font-size:10.5px; font-weight:850; color:#0F766E;">STAGE 3</span>
              <strong style="display:block; font-size:13px; color:#115E59; margin:2px 0;">Hypothesis</strong>
              <span style="font-size:11.5px; color:#475569;">Proposing a testable, falsifiable mechanism.</span>
            </div>
            <div style="background:#FEF3C7; border:1px solid #FDE68A; border-radius:8px; padding:10px;">
              <span style="font-size:10.5px; font-weight:850; color:#D97706;">STAGE 4</span>
              <strong style="display:block; font-size:13px; color:#92400E; margin:2px 0;">Variable Isolation</strong>
              <span style="font-size:11.5px; color:#475569;">Defining independent, dependent, and controlled factors.</span>
            </div>
          </div>

          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:10px;">
            <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:8px; padding:10px;">
              <span style="font-size:10.5px; font-weight:850; color:#64748B;">STAGE 5</span>
              <strong style="display:block; font-size:13px; color:#0F172A; margin:2px 0;">Controlled Assay</strong>
              <span style="font-size:11.5px; color:#475569;">Executing test vs negative/positive control setups.</span>
            </div>
            <div style="background:#F0F9FF; border:1px solid #BAE6FD; border-radius:8px; padding:10px;">
              <span style="font-size:10.5px; font-weight:850; color:#0284C7;">STAGE 6</span>
              <strong style="display:block; font-size:13px; color:#0369A1; margin:2px 0;">Data Logging</strong>
              <span style="font-size:11.5px; color:#475569;">Capturing multi-trial quantitative coordinates.</span>
            </div>
            <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:8px; padding:10px;">
              <span style="font-size:10.5px; font-weight:850; color:#0F766E;">STAGE 7</span>
              <strong style="display:block; font-size:13px; color:#115E59; margin:2px 0;">Statistical Fit</strong>
              <span style="font-size:11.5px; color:#475569;">Plotting rate curves and verifying significance.</span>
            </div>
            <div style="background:#F5F3FF; border:1px solid #DDD6FE; border-radius:8px; padding:10px;">
              <span style="font-size:10.5px; font-weight:850; color:#7C3AED;">STAGE 8</span>
              <strong style="display:block; font-size:13px; color:#5B21B6; margin:2px 0;">Claim vs Proof</strong>
              <span style="font-size:11.5px; color:#475569;">Drawing conclusions bounded by empirical evidence.</span>
            </div>
          </div>
        </div>

        <!-- SECTION 2: INTERACTIVE APPARATUS DESIGNER -->
        ${window.renderNEETM8ExperimentLab ? window.renderNEETM8ExperimentLab() : ""}

        <!-- SECTION 3: LIVE RATE PLOTTER & ASYMPTOTE -->
        ${window.renderNEETM8LiveRatePlotter ? window.renderNEETM8LiveRatePlotter() : ""}
        

      <!-- SECTION: 5 WORKED CLINICAL EXAMPLES -->
      <div class="neet-card-standard" style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <h3 style="color:#0F766E; font-size:20px; margin:0;">
            Structured Clinical Worked Examples (9-Part Standard)
          </h3>
          <span style="font-size:12px; color:#64748B; font-weight:700;">5 Multi-Step Problems with High-Yield Blueprints</span>
        </div>
        <p style="font-size:14px; color:#475569; line-height:1.6; margin:0 0 16px;">
          Examine each case through the complete 9-part rigorous scientific progression: Question, Givens, Target, Governing Concept, Biophysical Schematic, Step-by-Step Reasoning, Authoritative Answer, Why, Common Trap, and Domain Transfer.
        </p>

        <!-- 5 Tabs -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:20px;" id="m8-ch2-ex-tabs">
          
          <button type="button" class="m8-ex-tab-btn" data-ch="2" data-ex="1" style="padding:9px 15px; border:1.5px solid #0F766E; background:#0F766E; color:#FFFFFF; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 1: Photosynthetic Saturation
          </button>
        
          <button type="button" class="m8-ex-tab-btn" data-ch="2" data-ex="2" style="padding:9px 15px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 2: Enzyme Saturation
          </button>
        
          <button type="button" class="m8-ex-tab-btn" data-ch="2" data-ex="3" style="padding:9px 15px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 3: Heart Rate Recovery
          </button>
        
          <button type="button" class="m8-ex-tab-btn" data-ch="2" data-ex="4" style="padding:9px 15px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 4: Antibiotic Inhibition
          </button>
        
          <button type="button" class="m8-ex-tab-btn" data-ch="2" data-ex="5" style="padding:9px 15px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 5: Potometer Controls
          </button>
        
        </div>

        <!-- 5 Panels -->
        <div>
          
          <div id="m8-ch2-ex1-panel" class="m8-ex-panel" style="display:block;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 1: EXPERIMENTAL KINETICS
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Blackman's Law of Limiting Factors
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            A botany researcher illuminates submerged Hydrilla plants with a 100W lamp placed at distances of 50 cm, 30 cm, 20 cm, 10 cm, and 5 cm in a 0.04% CO2 water bath at 25°C. Oxygen bubble emission rises from 12 to 45 bubbles/min between 50 cm and 20 cm, but remains constant at 46 bubbles/min at 10 cm and 5 cm. Formulate the scientific explanation for this plateau.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Light intensity is inversely proportional to the square of distance (I ∝ 1/d²). Decreasing distance from 50 cm to 20 cm increases photon flux density dramatically. Beyond 20 cm, bubble rate stops increasing despite doubling light intensity.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Identify the limiting factor during the initial rising phase vs the plateau phase, citing Blackman's Law of Limiting Factors.
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Blackman's Law of Limiting Factors (1905): When a physiological process is conditioned as to its rapidity by a number of separate factors, the rate of the process is limited by the pace of the slowest factor.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Coordinate Axes -->
          <line x1="70" y1="130" x2="550" y2="130" stroke="#475569" stroke-width="1.5"/>
          <line x1="70" y1="130" x2="70" y2="25" stroke="#475569" stroke-width="1.5"/>
          <text x="310" y="148" text-anchor="middle" font-size="10" font-weight="750" fill="#334155">Light Intensity (Photon Flux Density, μmol photons/m²/s)</text>
          <text x="25" y="78" text-anchor="middle" font-size="9" font-weight="750" fill="#334155" transform="rotate(-90 25 78)">Rate (O2 / min)</text>

          <!-- Curve: Linear rising then horizontal plateau -->
          <path d="M 70 130 L 260 52 L 540 52" fill="none" stroke="#0F766E" stroke-width="3"/>
          <circle cx="260" cy="52" r="5" fill="#EF4444"/>
          
          <!-- Annotations (Pills) -->
          <rect x="110" y="70" width="130" height="32" rx="6" fill="#FFFFFF" stroke="#0F766E" stroke-width="1"/>
          <text x="175" y="83" text-anchor="middle" font-size="8.5" font-weight="850" fill="#0F766E">Phase 1: Light-Limited</text>
          <text x="175" y="95" text-anchor="middle" font-size="7.5" fill="#475569">Linear PSII Photon Capture</text>

          <rect x="340" y="32" width="170" height="32" rx="6" fill="#FFFFFF" stroke="#EF4444" stroke-width="1"/>
          <text x="425" y="45" text-anchor="middle" font-size="8.5" font-weight="850" fill="#DC2626">Phase 2: Saturation Plateau</text>
          <text x="425" y="57" text-anchor="middle" font-size="7.5" fill="#475569">Rubisco &amp; CO2 Fixation Limiting</text>

          <text x="260" y="38" text-anchor="middle" font-size="8" font-weight="900" fill="#B91C1C">Saturation Knee Point</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Phase 1: Light-Limited Linear Slope</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">From 50 cm to 20 cm, light intensity is insufficient to saturate Photosystem II reaction centers (P680). Increasing photon flux accelerates photolysis of water proportionally, generating more O2 bubbles per unit time. Here, light is the rate-limiting variable.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Phase 2: Saturation Plateau Transition</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">At 20 cm and closer, P680 reaction centers and the electron transport chain operate at maximal turnover capacity. Further photon bombardment cannot accelerate the light-dependent reactions.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Identification of New Limiting Factor</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">The dark reactions (Calvin cycle) become bottlenecked by the low ambient dissolved CO2 concentration (0.04%) and the maximum catalytic rate of Rubisco (Ribulose-1,5-bisphosphate carboxylase-oxygenase). Without elevating CO2 or temperature, light intensity no longer influences the rate.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            Light intensity limits the rate between 50 cm and 20 cm; at distances <20 cm, the rate plateaus because CO2 concentration or Rubisco catalytic turnover becomes the new rate-limiting factor according to Blackman's Law.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            A multi-step biochemical pathway proceeds only as fast as its slowest enzymatic or substrate component. Saturating one upstream variable transfers rate-limitation downstream.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Claiming that the plant 'got tired' or that 'oxygen ran out', rather than recognizing the kinetic transition to an alternate limiting factor.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            In human pulmonary respiration at rest, cardiac output and alveolar ventilation are not limited by oxygen diffusion, but by neural ventilatory drive determined by arterial PCO2.
          </div>
        </div>

      </div>
    
          </div>
        
          <div id="m8-ch2-ex2-panel" class="m8-ex-panel" style="display:none;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 2: BIOCHEMICAL INVESTIGATION
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Michaelis-Menten Substrate Kinetics
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            A student measures the velocity of starch digestion by salivary amylase across increasing starch concentrations (0.1% to 5.0%) at constant enzyme concentration and 37°C. The reaction rate increases steeply between 0.1% and 1.0%, but asymptotes toward a maximum velocity (Vmax) above 2.0%. Deconstruct the molecular interactions at the enzyme active sites.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Enzyme concentration [E] is held constant. Substrate concentration [S] is increased from 0.1% to 5.0%. Temperature is constant at physiological 37°C and pH is buffered at 6.8.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Explain why reaction velocity transitions from first-order kinetics at low [S] to zero-order kinetics at high [S].
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Michaelis-Menten Enzyme Kinetics: E + S ⇌ ES → E + P. At low [S], most active sites are vacant, so rate depends directly on substrate collision frequency (first-order). At high [S], all active sites are continuously occupied (enzyme saturation, zero-order).
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Axes -->
          <line x1="70" y1="130" x2="550" y2="130" stroke="#475569" stroke-width="1.5"/>
          <line x1="70" y1="130" x2="70" y2="25" stroke="#475569" stroke-width="1.5"/>
          <text x="310" y="148" text-anchor="middle" font-size="10" font-weight="750" fill="#334155">Substrate Concentration [S]</text>
          <text x="25" y="78" text-anchor="middle" font-size="9" font-weight="750" fill="#334155" transform="rotate(-90 25 78)">Velocity V (μmol/min)</text>

          <!-- Asymptote Vmax -->
          <line x1="70" y1="42" x2="550" y2="42" stroke="#EF4444" stroke-width="1.5" stroke-dasharray="4 3"/>
          <text x="555" y="45" font-size="9.5" font-weight="850" fill="#DC2626">Vmax</text>

          <!-- 1/2 Vmax line -->
          <line x1="70" y1="86" x2="190" y2="86" stroke="#94A3B8" stroke-width="1" stroke-dasharray="2 2"/>
          <line x1="190" y1="86" x2="190" y2="130" stroke="#94A3B8" stroke-width="1" stroke-dasharray="2 2"/>
          <text x="62" y="89" text-anchor="end" font-size="8.5" font-weight="700" fill="#475569">1/2 Vmax</text>
          <text x="190" y="142" text-anchor="middle" font-size="9.5" font-weight="850" fill="#0F766E">Km</text>

          <!-- Michaelis-Menten Hyperbolic Curve -->
          <path d="M 70 130 Q 150 65, 270 48 T 540 43" fill="none" stroke="#0F766E" stroke-width="3"/>
          <circle cx="190" cy="86" r="4" fill="#0F766E"/>
          
          <rect x="70" y="100" width="112" height="24" rx="4" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="126" y="115" text-anchor="middle" font-size="8" font-weight="750" fill="#0369A1">First-Order (Free [E])</text>
          
          <rect x="360" y="55" width="160" height="24" rx="4" fill="#FFFFFF" stroke="#CBD5E1" opacity="0.9"/>
          <text x="440" y="70" text-anchor="middle" font-size="8" font-weight="750" fill="#047857">Zero-Order (100% [ES] Saturated)</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Low Substrate Regime (First-Order)</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">At [S] < 1.0%, the concentration of free enzyme active sites [E_free] vastly exceeds substrate molecules. The rate-limiting step is the physical collision between amylase and starch, so rate increases linearly with [S].</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: High Substrate Regime (Zero-Order Saturation)</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Above 2.0% [S], every amylase active site is immediately occupied by a substrate molecule upon product release. Total enzyme exists entirely as the enzyme-substrate complex [ES].</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Maximum Velocity Determinant</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">The reaction rate is now strictly limited by the catalytic turnover number (kcat) of amylase. Adding further starch cannot increase velocity unless more enzyme is introduced.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            At low substrate concentration, velocity is limited by substrate-enzyme collisions (first-order); at high concentration, all enzyme active sites are saturated, and velocity becomes independent of substrate concentration, reaching Vmax (zero-order).
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Enzymes are finite catalysts; each active site requires a fixed catalytic dwell time (1/kcat) to hydrolyze the glycosidic bond and release maltose before accepting the next substrate.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Believing that higher substrate concentrations denature or damage the enzyme, rather than simply occupying 100% of available active sites.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            In renal physiology, glucose reabsorption in the proximal tubule exhibits transport maximum (Tm) kinetics; when filtered glucose exceeds GLUT transporter capacity (~375 mg/min), glycosuria occurs.
          </div>
        </div>

      </div>
    
          </div>
        
          <div id="m8-ch2-ex3-panel" class="m8-ex-panel" style="display:none;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 3: PHYSIOLOGICAL TELEMETRY
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Post-Exercise Parasympathetic Reactivation Curves
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            Two athletes complete an identical maximal cycle ergometer test reaching 185 bpm. At 1 minute post-exercise, Athlete A's heart rate drops to 142 bpm (Δ43 bpm), while Athlete B's heart rate drops to 171 bpm (Δ14 bpm). Analyze the autonomic recovery mechanisms and explain what this data indicates regarding cardiovascular fitness.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Maximal heart rate achieved is identical (185 bpm). Heart rate recovery at 1 minute (HRR1) measures the drop in heart rate immediately upon exercise cessation without cool-down.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              The neurocardiac mechanism governing the initial 60-second recovery curve and its physiological significance.
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Autonomic Biphasic Recovery: The initial rapid drop in heart rate during the first 60 seconds post-exercise is primarily mediated by vagal (parasympathetic) reactivation; subsequent slower decline reflects gradual sympathetic withdrawal and catecholamine clearance.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Axes -->
          <line x1="70" y1="130" x2="550" y2="130" stroke="#475569" stroke-width="1.5"/>
          <line x1="70" y1="130" x2="70" y2="25" stroke="#475569" stroke-width="1.5"/>
          <text x="310" y="148" text-anchor="middle" font-size="10" font-weight="750" fill="#334155">Time Post-Exercise (Seconds)</text>
          <text x="25" y="78" text-anchor="middle" font-size="9" font-weight="750" fill="#334155" transform="rotate(-90 25 78)">Heart Rate (bpm)</text>

          <!-- Peak Exercise Marker -->
          <text x="75" y="35" font-size="8.5" font-weight="800" fill="#B91C1C">Peak: 185 bpm</text>

          <!-- Athlete A Curve (High vagal reactivation) -->
          <path d="M 70 38 Q 140 80, 230 92 T 540 118" fill="none" stroke="#16A34A" stroke-width="2.5"/>
          <!-- Athlete B Curve (Blunted vagal tone) -->
          <path d="M 70 38 Q 170 52, 230 62 T 540 92" fill="none" stroke="#DC2626" stroke-width="2.5"/>

          <!-- 1-Minute Vertical Line (at x=230) -->
          <line x1="230" y1="26" x2="230" y2="130" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 3"/>
          <text x="230" y="20" text-anchor="middle" font-size="8.5" font-weight="850" fill="#475569">60s Recovery Mark</text>

          <!-- Athlete A Label Pill -->
          <circle cx="230" cy="92" r="4" fill="#16A34A"/>
          <rect x="245" y="80" width="180" height="22" rx="4" fill="#FFFFFF" stroke="#16A34A" stroke-width="1"/>
          <text x="335" y="95" text-anchor="middle" font-size="8" font-weight="800" fill="#16A34A">Athlete A: 142 bpm (Δ43 vagal tone)</text>

          <!-- Athlete B Label Pill -->
          <circle cx="230" cy="62" r="4" fill="#DC2626"/>
          <rect x="245" y="52" width="180" height="22" rx="4" fill="#FFFFFF" stroke="#DC2626" stroke-width="1"/>
          <text x="335" y="67" text-anchor="middle" font-size="8" font-weight="800" fill="#DC2626">Athlete B: 171 bpm (Δ14 blunted)</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Immediate Vagal Reactivation</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Cessation of exercise terminates central command and skeletal muscle mechanoreceptor input. Arterial baroreceptors, sensing elevated pulse pressure, fire to the nucleus tractus solitarii, triggering instant acetylcholine release from vagal cardiac efferents onto SA node M2 muscarinic receptors.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Muscarinic SA Node Hyperpolarization</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Acetylcholine opens inwardly rectifying K+ channels (GIRK/IK_ACh) and inhibits adenylyl cyclase, hyperpolarizing pacemaker cells and reducing the slope of Phase 4 diastolic depolarization.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Interpretation of Athlete Disparity</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Athlete A demonstrates strong autonomic flexibility and high vagal tone (HRR1 = 43 bpm), typical of high aerobic conditioning. Athlete B exhibits delayed vagal reactivation (HRR1 = 14 bpm), which is an independent marker of autonomic imbalance or cardiovascular fatigue.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            The first-minute drop in heart rate is driven by rapid parasympathetic vagal reactivation releasing acetylcholine to slow the SA node; Athlete A exhibits superior aerobic autonomic conditioning, whereas Athlete B shows blunted vagal reactivation.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Circulating epinephrine cleared by the liver has a half-life of 2–3 minutes; therefore, the rapid 60-second deceleration cannot be explained by hormonal clearance—it must be fast neural vagal inhibition.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Assuming that heart rate recovers solely because 'muscles stop requesting blood', neglecting the active neuroautonomic reflex pathway.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            A 1-minute post-exercise heart rate recovery of less than 12 bpm is clinically validated as an independent prognostic indicator of increased all-cause cardiovascular mortality.
          </div>
        </div>

      </div>
    
          </div>
        
          <div id="m8-ch2-ex4-panel" class="m8-ex-panel" style="display:none;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 4: MICROBIOLOGICAL ASSAY
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Kirby-Bauer Disc Diffusion Zone Measurement
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            In a disc diffusion assay testing Escherichia coli, Antibiotic X (molecular weight 350 g/mol) produces a 22 mm clear zone, while Antibiotic Y (molecular weight 1,450 g/mol) produces a 14 mm clear zone. Can you scientifically conclude that Antibiotic X is more biologically potent than Antibiotic Y? Justify using diffusion physics.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Zone of inhibition diameter is measured in millimeters on an agar plate. Antibiotic X has a molecular weight of 350 g/mol; Antibiotic Y is more than 4 times larger at 1,450 g/mol. Agar is a porous semi-solid gel matrix.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Whether raw zone diameter directly equates to microbiological potency without standardizing for molecular diffusion rates through agar.
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Graham's & Stokes-Einstein Laws of Diffusion: The diffusion coefficient of a molecule through a medium is inversely proportional to its hydrodynamic radius (D ∝ 1 / r). Smaller molecules diffuse much farther through agar than large molecules at equal concentrations.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Disc X (Low MW = Rapid Diffusion = Large Zone) -->
          <circle cx="170" cy="80" r="50" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="3 2"/>
          <circle cx="170" cy="80" r="14" fill="#FFFFFF" stroke="#0F766E" stroke-width="2"/>
          <text x="170" y="84" text-anchor="middle" font-size="10" font-weight="900" fill="#0F766E">X</text>
          <text x="170" y="24" text-anchor="middle" font-size="9" font-weight="800" fill="#B45309">Low Molecular Weight (MW 350)</text>
          <text x="170" y="144" text-anchor="middle" font-size="9" font-weight="850" fill="#0F766E">Inhibition Zone 22 mm (High D)</text>

          <!-- Divider -->
          <line x1="310" y1="20" x2="310" y2="140" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4 4"/>

          <!-- Disc Y (High MW = Slow Diffusion = Small Zone) -->
          <circle cx="450" cy="80" r="32" fill="#FEE2E2" stroke="#EF4444" stroke-width="1.5" stroke-dasharray="3 2"/>
          <circle cx="450" cy="80" r="14" fill="#FFFFFF" stroke="#0F766E" stroke-width="2"/>
          <text x="450" y="84" text-anchor="middle" font-size="10" font-weight="900" fill="#0F766E">Y</text>
          <text x="450" y="24" text-anchor="middle" font-size="9" font-weight="800" fill="#B91C1C">High Molecular Weight (MW 1450)</text>
          <text x="450" y="144" text-anchor="middle" font-size="9" font-weight="850" fill="#B91C1C">Inhibition Zone 14 mm (Stokes D ∝ 1/r)</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Diffusion Rate Disparity</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Antibiotic X (MW 350) has a much smaller hydrodynamic radius than Antibiotic Y (MW 1,450). According to the Stokes-Einstein equation, Antibiotic X diffuses outward through the agar matrix at a substantially higher velocity.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Concentration Gradient Formation</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">The concentration gradient of Antibiotic X extends significantly farther from the disc than that of Antibiotic Y before the critical minimum inhibitory concentration (MIC) threshold is reached.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Validity of Comparative Claim</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">The larger zone of Antibiotic X may reflect higher physical diffusion through agar rather than superior intrinsic antimicrobial potency. Direct comparisons require standard reference breakpoint tables (e.g., CLSI standards) that calibrate zone diameter to actual minimum inhibitory concentration (MIC) in broth dilution.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            No. You cannot conclude Antibiotic X is intrinsically more potent. Zone size depends heavily on molecular size and agar diffusion rate; smaller molecules diffuse farther, producing artificially larger clear zones regardless of clinical potency.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Empirical measurement of zone diameter is a conflation of two distinct variables: physical diffusion coefficient (transport physics) and intrinsic minimum inhibitory concentration (microbiology).
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Assuming the antibiotic with the largest clear zone is always the most effective drug in a patient's bloodstream.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            Vancomycin (MW ~1,449) naturally produces smaller disc zones than Ampicillin (MW ~349) even when fully sensitive, requiring calibrated interpretive cutoff tables.
          </div>
        </div>

      </div>
    
          </div>
        
          <div id="m8-ch2-ex5-panel" class="m8-ex-panel" style="display:none;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 5: BOTANICAL APPARATUS
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Ganong's Potometer & Transpirational Physics
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            A student sets up a Ganong's potometer to measure the transpiration rate of a leafy shoot under four conditions: Still Air, Fan (Air Current), Humid Chamber, and Dark. In the Humid Chamber, air bubble movement drops to near zero. Explain the physical mechanism driving this reduction and state the essential control required to prove water loss occurs through stomata.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              A potometer measures water uptake by a cut shoot. Movement of an air bubble in a calibrated capillary tube reflects volume of water transpired. In the humid chamber, relative humidity approaches 100%.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              The physical water vapor concentration gradient shift causing cessation of transpiration, and the negative control experiment needed to validate the apparatus.
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Water Potential & Fick's Law of Vapor Diffusion: Transpiration rate is driven by the water vapor pressure difference (Δe) between the saturated substomatal air space (100% RH) and the ambient atmosphere. When ambient RH = 100%, Δe approaches zero.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Leafy Shoot Chamber -->
          <rect x="30" y="28" width="150" height="104" rx="8" fill="#F0FDF4" stroke="#16A34A" stroke-width="1.5"/>
          <text x="105" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#15803D">CUT LEAFY SHOOT</text>
          <text x="105" y="68" text-anchor="middle" font-size="8.5" fill="#0F172A">Substomatal Cavity</text>
          <text x="105" y="86" text-anchor="middle" font-size="9" font-weight="850" fill="#047857">RH = 100% (Saturated)</text>
          <text x="105" y="104" text-anchor="middle" font-size="8" fill="#475569">Transpirational Pull</text>
          <text x="105" y="120" text-anchor="middle" font-size="7.5" fill="#64748B">Xylem Water Tension</text>

          <!-- Capillary Tube with Bubble -->
          <rect x="205" y="70" width="200" height="20" rx="4" fill="#FFFFFF" stroke="#0284C7" stroke-width="2"/>
          <rect x="274" y="73" width="40" height="14" rx="3" fill="#EF4444"/>
          <text x="294" y="84" text-anchor="middle" font-size="7.5" font-weight="850" fill="#FFFFFF">BUBBLE</text>
          <text x="305" y="106" text-anchor="middle" font-size="8.5" font-weight="750" fill="#0369A1">Calibrated Capillary Tube</text>

          <!-- Humid Chamber Condition -->
          <rect x="430" y="28" width="160" height="104" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
          <text x="510" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#1D4ED8">HUMID BELL JAR</text>
          <text x="510" y="68" text-anchor="middle" font-size="8.5" fill="#0F172A">External Air: 100% RH</text>
          <text x="510" y="88" text-anchor="middle" font-size="10.5" font-weight="900" fill="#DC2626">ΔP_vapor = 0</text>
          <text x="510" y="106" text-anchor="middle" font-size="8.5" font-weight="800" fill="#B91C1C">Bubble Stops Moving</text>
          <text x="510" y="122" text-anchor="middle" font-size="7.5" fill="#64748B">Evaporation Ceases</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Elimination of Vapor Pressure Gradient</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Inside leaf mesophyll substomatal cavities, relative humidity is ~100% (saturated water vapor). When the external chamber reaches 100% RH, the water vapor concentration gradient between the interior of the leaf and the outside air drops to zero. Net diffusion of water vapor ceases.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Potometer Bubble Immobility</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Because water is no longer evaporating through stomata, transpirational pull in the xylem stops. No negative hydrostatic pressure develops to draw water from the capillary, halting bubble movement.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Essential Negative Control Setup</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">To verify that water uptake was driven specifically by stomatal evaporation rather than apparatus leakage, a leafy shoot with both leaf surfaces coated in petroleum jelly (or a defoliated shoot stem) must be run under identical conditions. Bubble movement should remain zero.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            Transpiration ceases in 100% humidity because the water vapor concentration gradient across stomata plummets to zero; the essential negative control is a shoot coated in petroleum jelly (sealing stomata) to prove water uptake requires open stomata.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Without a negative control, a leaky rubber stopper could cause capillary bubble movement, which would be erroneously interpreted as biological transpiration.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Believing that stomata actively 'close' in 100% humidity; in reality, even if stomata remain wide open, water cannot diffuse without a physical vapor concentration gradient.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            In humid tropical operating rooms, human surgical patients lose less insensible water vapor from exposed visceral organs because the vapor pressure gradient is reduced.
          </div>
        </div>

      </div>
    
          </div>
        
        </div>
      </div>
    

      <!-- CHAPTER KNOWLEDGE CHECK -->
      <div class="neet-card-standard" style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <h3 style="color:#0F766E; font-size:20px; margin:0;">
            Chapter 2 Knowledge Check & Concept Verification
          </h3>
          <span style="font-size:12px; font-weight:800; color:#0F766E; background:#E8F7F3; padding:4px 12px; border-radius:999px;">
            Passing Standard: 3/4 (75%)
          </span>
        </div>
        <p style="font-size:14px; color:#475569; line-height:1.6; margin:0 0 20px;">
          Select your scientific response for each problem. Each card is interactive. Submitting evaluates your answers against authoritative physiological criteria and records your progress.
        </p>

        <form id="form-m8-ch2-quiz">
          
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:750; font-size:14.5px; color:#0F172A; margin-bottom:12px; line-height:1.5;">
              1. In a biological experiment investigating the effect of light intensity on photosynthesis, what represents the independent variable?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              
              <label class="m8-opt-card" data-opt-key="A" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch2_q1" value="A" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>A.</strong> The number of oxygen bubbles produced per minute.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="B" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch2_q1" value="B" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>B.</strong> The distance between the light source and the photosynthetic plant apparatus.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="C" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch2_q1" value="C" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>C.</strong> The concentration of chlorophyll molecules inside the chloroplasts.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="D" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch2_q1" value="D" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>D.</strong> The room temperature measured by an ambient thermometer.</span>
              </label>
            
            </div>
            <div id="m8-ch2-q1-fb" class="m8-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>
        
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:750; font-size:14.5px; color:#0F172A; margin-bottom:12px; line-height:1.5;">
              2. What is the primary scientific purpose of including a negative control group in an empirical investigation?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              
              <label class="m8-opt-card" data-opt-key="A" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch2_q2" value="A" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>A.</strong> To establish a baseline measurement demonstrating what occurs in the complete absence of the experimental treatment.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="B" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch2_q2" value="B" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>B.</strong> To guarantee that the scientist's personal hypothesis is proven completely correct.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="C" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch2_q2" value="C" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>C.</strong> To double the speed at which laboratory data can be collected.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="D" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch2_q2" value="D" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>D.</strong> To eliminate the need for repeating experimental trials.</span>
              </label>
            
            </div>
            <div id="m8-ch2-q2-fb" class="m8-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>
        
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:750; font-size:14.5px; color:#0F172A; margin-bottom:12px; line-height:1.5;">
              3. If an investigator simultaneously increases ambient temperature from 20°C to 35°C AND increases light intensity by 50%, why is the resulting rate change uninterpretable?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              
              <label class="m8-opt-card" data-opt-key="A" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch2_q3" value="A" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>A.</strong> Photosynthesis cannot function at temperatures above 20°C.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="B" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch2_q3" value="B" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>B.</strong> Light and temperature are identical physical variables that cannot be measured together.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="C" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch2_q3" value="C" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>C.</strong> Temperature and light intensity are confounding variables, making it impossible to attribute the effect to either factor alone.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="D" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch2_q3" value="D" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>D.</strong> The law of conservation of mass is violated whenever two parameters change.</span>
              </label>
            
            </div>
            <div id="m8-ch2-q3-fb" class="m8-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>
        
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:750; font-size:14.5px; color:#0F172A; margin-bottom:12px; line-height:1.5;">
              4. When interpreting an empirical scatter plot displaying a strong positive correlation between two biological variables, what scientific conclusion is valid?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              
              <label class="m8-opt-card" data-opt-key="A" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch2_q4" value="A" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>A.</strong> The variable on the x-axis definitively causes the biological changes observed in the variable on the y-axis.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="B" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch2_q4" value="B" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>B.</strong> Both variables are controlled by a single genetic allele in the cell nucleus.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="C" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch2_q4" value="C" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>C.</strong> Experimental measurement error was equal to zero across all collected data points.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="D" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch2_q4" value="D" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>D.</strong> A mathematical association exists within the tested domain, but causation cannot be claimed without controlled intervention.</span>
              </label>
            
            </div>
            <div id="m8-ch2-q4-fb" class="m8-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>
        

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-top:12px;">
            <button type="button" id="btn-submit-m8-ch2-quiz" class="btn-submit-m8-quiz" data-ch="2" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 28px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
              Submit Chapter 2 Assessment
            </button>
            <div id="m8-ch2-quiz-score-badge" style="display:none; font-size:14px; font-weight:800; padding:6px 16px; border-radius:999px;"></div>
          </div>
        </form>
      </div>
    

      <!-- SUMMARY & COMPLETION -->
      <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:16px; padding:26px; margin-bottom:30px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
          <h4 style="font-size:18px; color:#0F766E; margin:0;">Chapter 2 Mastery: What You Have Achieved</h4>
          <span style="font-size:12px; font-weight:800; color:#0F766E; background:#E8F7F3; padding:4px 12px; border-radius:999px;">
            NEET Medical Epistemology Standard
          </span>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:24px;">
          
          <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px 16px; font-size:13px; color:#334155; line-height:1.55;">
            • An experiment lacking a negative or vehicle control cannot prove causal efficacy.
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px 16px; font-size:13px; color:#334155; line-height:1.55;">
            • Correlation on an empirical coordinate scatter plot does not establish biological causation.
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px 16px; font-size:13px; color:#334155; line-height:1.55;">
            • When multiple experimental parameters shift simultaneously, they act as confounding variables that invalidate causal attribution.
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px 16px; font-size:13px; color:#334155; line-height:1.55;">
            • Biological rates obey Blackman's Law of Limiting Factors, plateauing when downstream catalytic or substrate limits are reached.
          </div>
        
        </div>

        <!-- BOTTOM CHAPTER NAVIGATION & COMPLETION TOOLBAR -->
        <div style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:14px; padding:18px 22px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px; box-shadow:0 2px 10px rgba(15,118,110,0.06);">
          <div>
            <button type="button" class="btn-m8-nav-prev" data-cur="2" style='background:#FFFFFF; color:#334155; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 20px; font-size:13.5px; font-weight:750; cursor:pointer; transition:all 0.15s ease; box-shadow:0 1px 4px rgba(0,0,0,0.05);'>
              ← Previous Chapter
            </button>
          </div>

          <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
            <button type="button" id="btn-complete-neet-m8-ch2" class="btn-complete-neet-m8-ch" data-ch="2" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:13px 26px; font-size:14px; font-weight:850; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25); display:inline-flex; align-items:center; gap:8px; transition:all 0.2s ease;">
              ✓ Complete Chapter 2 & Move to Chapter 3 →
            </button>

            <button type="button" class="btn-m8-nav-next" data-cur="2" style="background:#F0FDFA; color:#0F766E; border:1.5px solid #0F766E; border-radius:10px; padding:12px 20px; font-size:13.5px; font-weight:750; cursor:pointer; transition:all 0.15s ease;">
              Next Chapter →
            </button>
          </div>
        </div>
      </div>
    
    </div>
  `;
};


// ================= SECTION 4: CHAPTER 3 TEXTBOOK & EXAMPLES ================


window.renderNEETM8Chapter3 = function() {
  return `
    <div class="neet-chapter-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 20px;">
      
      <!-- HERO HEADER -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #0D9488 50%, #1E40AF 100%); border-radius:20px; padding:36px 32px; color:#ffffff; margin-bottom:30px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:5px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.5px; margin-bottom:12px;">
          <span>MODULE 8 • CHAPTER 3</span>
        </div>
        <h1 style="font-size:30px; font-weight:900; margin:0 0 10px; line-height:1.25; color:#FFFFFF !important;">
          THE CHEMISTRY OF LIFE CHALLENGE
        </h1>
        <p style="font-size:16px; font-weight:700; color:#CCFBF1; margin:0 0 8px;">Matter, Reactions, Solutions & Biomolecules</p>
        <p style="font-size:15px; line-height:1.7; max-width:840px; margin:0; opacity:0.95; color:#E8F7F3;">
          Connect fundamental chemical physics to living cells. Analyze covalent polarity, aqueous solvent dynamics, osmotic tonicity, bicarbonate pH buffering, and enzyme stereochemistry.
        </p>
      </div>
    

        <!-- SECTION 1: CHEMICAL FOUNDATIONS OF LIFE -->
        <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
          <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
            1. The Chemical Foundations of Living Systems
          </h3>
          <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
            All biological structures—from the lipid bilayer of an axon to the active site pocket of carbonic anhydrase—are governed by universal chemical laws. Life is not an exception to physics and chemistry; it is an extraordinary manifestation of organic reaction kinetics operating in aqueous solutions.
          </p>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px; margin-bottom:16px;">
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
              <strong style="color:#0F766E; font-size:13px; display:block; margin-bottom:4px;">Aqueous Dipole Solvent:</strong>
              <span style="font-size:12.5px; color:#475569; line-height:1.55;">Water's bent geometry (104.5°) and electronegativity differential create a dipole that hydrates ions and builds hydrophobic boundaries.</span>
            </div>
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
              <strong style="color:#0284C7; font-size:13px; display:block; margin-bottom:4px;">Enzymatic Activation Energy:</strong>
              <span style="font-size:12.5px; color:#475569; line-height:1.55;">Catalytic active sites stabilize transition states via stereospecific non-covalent contacts, accelerating rates by factors of 10⁶ to 10¹².</span>
            </div>
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
              <strong style="color:#D97706; font-size:13px; display:block; margin-bottom:4px;">Homeostatic pH Defense:</strong>
              <span style="font-size:12.5px; color:#475569; line-height:1.55;">The carbonic acid-bicarbonate buffer (H2CO3 / HCO3-) strictly defends arterial blood pH between 7.35 and 7.45.</span>
            </div>
          </div>
        </div>

        <!-- SECTION 2: MOLECULE-TO-LIFE JOURNEY -->
        ${window.renderNEETM8MoleculeJourney ? window.renderNEETM8MoleculeJourney() : ""}

        <!-- SECTION 3: pH SPECTRUM & BUFFER MAP -->
        ${window.renderNEETM8pHBufferMap ? window.renderNEETM8pHBufferMap() : ""}
        

      <!-- SECTION: 5 WORKED CLINICAL EXAMPLES -->
      <div class="neet-card-standard" style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <h3 style="color:#0F766E; font-size:20px; margin:0;">
            Structured Clinical Worked Examples (9-Part Standard)
          </h3>
          <span style="font-size:12px; color:#64748B; font-weight:700;">5 Multi-Step Problems with High-Yield Blueprints</span>
        </div>
        <p style="font-size:14px; color:#475569; line-height:1.6; margin:0 0 16px;">
          Examine each case through the complete 9-part rigorous scientific progression: Question, Givens, Target, Governing Concept, Biophysical Schematic, Step-by-Step Reasoning, Authoritative Answer, Why, Common Trap, and Domain Transfer.
        </p>

        <!-- 5 Tabs -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:20px;" id="m8-ch3-ex-tabs">
          
          <button type="button" class="m8-ex-tab-btn" data-ch="3" data-ex="1" style="padding:9px 15px; border:1.5px solid #0F766E; background:#0F766E; color:#FFFFFF; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 1: Osmotic Hemolysis
          </button>
        
          <button type="button" class="m8-ex-tab-btn" data-ch="3" data-ex="2" style="padding:9px 15px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 2: Solution Dilution
          </button>
        
          <button type="button" class="m8-ex-tab-btn" data-ch="3" data-ex="3" style="padding:9px 15px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 3: Cellular Respiration Stoichiometry
          </button>
        
          <button type="button" class="m8-ex-tab-btn" data-ch="3" data-ex="4" style="padding:9px 15px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 4: Denaturation vs Hydrolysis
          </button>
        
          <button type="button" class="m8-ex-tab-btn" data-ch="3" data-ex="5" style="padding:9px 15px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 5: Competitive Inhibition
          </button>
        
        </div>

        <!-- 5 Panels -->
        <div>
          
          <div id="m8-ch3-ex1-panel" class="m8-ex-panel" style="display:block;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 1: SOLUTION CHEMISTRY
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Erythrocyte Tonicity & Chemical Potential Gradient
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            A medical laboratory technologist suspends human red blood cells (intracellular osmolarity ~300 mOsm/L) in a 0.05 M sodium chloride (NaCl) solution at 37°C. Predict the net direction of water flux, calculate the effective tonicity of the solution, and explain the biophysical fate of the cells.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Intracellular fluid of human erythrocytes is isotonic to 0.9% (w/v) NaCl, which corresponds to ~154 mM NaCl (~308 mOsm/L). Sodium chloride dissociates completely into Na+ and Cl- ions (van 't Hoff factor i = 2). The bath solution is 0.05 M (50 mM) NaCl.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Calculate the bath solution osmolarity, determine whether it is hypotonic or hypertonic, and deduce whether cells shrink (crenate) or lyse (hemolyze).
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Osmotic Pressure & van 't Hoff Equation (Π = iMRT): Water diffuses across selectively permeable plasma membranes from regions of lower solute concentration (higher water potential) to regions of higher solute concentration (lower water potential).
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Isotonic Baseline -->
          <rect x="25" y="25" width="170" height="110" rx="8" fill="#F0FDF4" stroke="#16A34A" stroke-width="1.5"/>
          <text x="110" y="45" text-anchor="middle" font-size="10" font-weight="900" fill="#15803D">ISOTONIC (0.9% NaCl)</text>
          <ellipse cx="110" cy="78" rx="26" ry="15" fill="#EF4444" stroke="#B91C1C" stroke-width="1.5"/>
          <text x="110" y="108" text-anchor="middle" font-size="8.5" font-weight="750" fill="#166534">300 mOsm/L</text>
          <text x="110" y="122" text-anchor="middle" font-size="8" fill="#64748B">Biconcave Disc Intact</text>

          <!-- Hypotonic Swelling -->
          <rect x="225" y="25" width="170" height="110" rx="8" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.5"/>
          <text x="310" y="45" text-anchor="middle" font-size="10" font-weight="900" fill="#B45309">HYPOTONIC (100 mOsm)</text>
          <circle cx="310" cy="78" r="22" fill="#EF4444" stroke="#B91C1C" stroke-width="1.5"/>
          <text x="310" y="108" text-anchor="middle" font-size="8.5" font-weight="750" fill="#B45309">Water Influx via AQP1</text>
          <text x="310" y="122" text-anchor="middle" font-size="8" fill="#64748B">Spherical Turgor Swelling</text>

          <!-- Complete Hemolysis -->
          <rect x="425" y="25" width="170" height="110" rx="8" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.5"/>
          <text x="510" y="45" text-anchor="middle" font-size="10" font-weight="900" fill="#DC2626">OSMOTIC LYSIS</text>
          <path d="M 495 70 Q 510 60, 523 73 Q 528 88, 510 90 Q 495 86, 495 70" fill="#FCA5A5" stroke="#EF4444" stroke-width="1.5" stroke-dasharray="3 2"/>
          <text x="510" y="108" text-anchor="middle" font-size="8.5" font-weight="900" fill="#B91C1C">Membrane Rupture</text>
          <text x="510" y="122" text-anchor="middle" font-size="8" fill="#7F1D1D">Hemoglobin Spilled</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Bath Osmolarity Calculation</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Osmolarity = Molarity × i = 0.05 M × 2 (Na+ and Cl-) = 0.100 Osm/L = 100 mOsm/L. This is dramatically lower than the intracellular osmolarity of 300 mOsm/L, making the bath strongly hypotonic.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Water Chemical Potential Gradient</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Intracellular water concentration is lower than extracellular water concentration. Water flows down its chemical potential gradient via membrane aquaporin-1 (AQP1) channels into the erythrocytes.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Hydrostatic Tension and Hemolysis</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">As water influx swells the biconcave erythrocyte, it adopts a spherical morphology. Because the red blood cell plasma membrane has high hydraulic permeability but negligible elastic expansion tolerance beyond ~150% volume, intracellular hydrostatic pressure exceeds membrane tensile strength, causing rupture (osmotic hemolysis) and hemoglobin release.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            The 0.05 M NaCl solution has an osmolarity of 100 mOsm/L (strongly hypotonic compared to 300 mOsm/L intracellular fluid). Water rapidly enters the erythrocytes by osmosis, causing swelling, membrane rupture, and complete hemolysis.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Animal cells lack rigid peptidoglycan or cellulose cell walls; they cannot develop high turgor pressure to counteract inward osmotic water flow.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Forgetting that NaCl dissociates into two ions (i = 2) and calculating bath osmolarity as 50 mOsm/L instead of 100 mOsm/L.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            Intravenous saline drips must always be isotonic (0.9% normal saline, ~308 mOsm/L). Infusing pure sterile water into a patient's vein causes lethal intravascular hemolysis and acute renal failure.
          </div>
        </div>

      </div>
    
          </div>
        
          <div id="m8-ch3-ex2-panel" class="m8-ex-panel" style="display:none;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 2: QUANTITATIVE BIOCHEMISTRY
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Molar Concentration & Clinical Dilution Kinetics
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            A pharmacological researcher needs to prepare 500 mL of a 0.02 M glucose working solution for cell culture from a 1.0 M concentrated stock solution. Calculate the volume of stock solution required and detail the precision dilution protocol.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Concentrated stock molarity (C1) = 1.0 M. Desired working molarity (C2) = 0.02 M. Final desired working volume (V2) = 500 mL (0.500 L).
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              The exact volume of concentrated stock (V1) in milliliters to pipette, and the volume of solvent (distilled water) to add.
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Conservation of Solute Mass during Dilution (C1 × V1 = C2 × V2): Diluting a solution adds solvent without altering the total moles of solute present in the system.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Concentrated Stock Flask -->
          <rect x="25" y="28" width="150" height="104" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
          <text x="100" y="50" text-anchor="middle" font-size="10" font-weight="900" fill="#1D4ED8">STOCK CONCENTRATE</text>
          <text x="100" y="72" text-anchor="middle" font-size="12" font-weight="900" fill="#0F172A">C1 = 1.0 M</text>
          <text x="100" y="92" text-anchor="middle" font-size="9.5" font-weight="750" fill="#2563EB">V1 = 10.0 mL</text>
          <text x="100" y="112" text-anchor="middle" font-size="8.5" fill="#64748B">Moles = 0.010 mol</text>

          <!-- Transfer Arrow -->
          <path d="M 190 80 L 245 80" stroke="#0F766E" stroke-width="2.5" marker-end="url(#m8-arr)"/>
          <text x="218" y="72" text-anchor="middle" font-size="8.5" font-weight="850" fill="#0F766E">+ 490 mL H2O</text>

          <!-- Working Flask -->
          <rect x="260" y="28" width="170" height="104" rx="8" fill="#F0FDFA" stroke="#0F766E" stroke-width="2"/>
          <text x="345" y="50" text-anchor="middle" font-size="10" font-weight="900" fill="#0F766E">WORKING SOLUTION</text>
          <text x="345" y="72" text-anchor="middle" font-size="12" font-weight="900" fill="#115E59">C2 = 0.02 M</text>
          <text x="345" y="92" text-anchor="middle" font-size="9.5" font-weight="750" fill="#0D9488">V2 = 500.0 mL</text>
          <text x="345" y="112" text-anchor="middle" font-size="8.5" fill="#475569">Moles = 0.010 mol (Conserved!)</text>

          <!-- Formula Box -->
          <rect x="455" y="28" width="140" height="104" rx="8" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.2"/>
          <text x="525" y="52" text-anchor="middle" font-size="9.5" font-weight="900" fill="#334155">INVARIANCE RULE</text>
          <text x="525" y="74" text-anchor="middle" font-size="12" font-weight="900" fill="#0F766E">C1 · V1 = C2 · V2</text>
          <text x="525" y="94" text-anchor="middle" font-size="8.5" fill="#64748B">Total solute quantity</text>
          <text x="525" y="110" text-anchor="middle" font-size="8.5" font-weight="750" fill="#0F172A">remains unchanged</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Solute Equivalence Equation</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Total moles required = C2 × V2 = 0.02 mol/L × 0.500 L = 0.010 moles of glucose.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Stock Volume Computation</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">C1 × V1 = C2 × V2 → V1 = (C2 × V2) / C1 = (0.02 M × 500 mL) / 1.0 M = 10.0 mL.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Volumetric Lab Protocol</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Measure exactly 10.0 mL of the 1.0 M glucose stock solution using a calibrated volumetric pipette. Transfer into a 500 mL volumetric flask containing ~300 mL of deionized water. Swirl to mix, then add deionized water until the bottom of the meniscus touches the 500 mL calibration mark.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            10.0 mL of the 1.0 M stock solution is required. Add it to a volumetric flask and dilute with sterile deionized water to reach a final total volume of 500.0 mL.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Volumes are not strictly additive due to intermolecular solvent-solute packaging; therefore, standard protocol requires bringing the final mixed solution up to the mark rather than simply measuring 490 mL of water.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Measuring 490 mL of water and adding 10 mL of solute, which ignores non-ideal volumetric contraction.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            In clinical pharmacology, drug dosages (e.g., intravenous heparin or dopamine infusions) depend strictly on accurate C1V1 = C2V2 calculations; an arithmetic decimal shift can result in toxic overdose.
          </div>
        </div>

      </div>
    
          </div>
        
          <div id="m8-ch3-ex3-panel" class="m8-ex-panel" style="display:none;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 3: METABOLIC CHEMISTRY
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Conservation of Mass & Chemical Stoichiometry
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            Write the balanced chemical equation for the complete aerobic oxidation of one mole of alpha-D-glucose (C6H12O6). Verify the conservation of mass for Carbon, Hydrogen, and Oxygen atoms, and calculate the volume of CO2 gas released at standard temperature and pressure (STP) per 180 grams of glucose oxidized.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Glucose molecular formula: C6H12O6 (molar mass = (6×12) + (12×1) + (6×16) = 180.16 g/mol). Aerobic oxidation combines glucose with molecular oxygen (O2) to produce carbon dioxide (CO2) and water (H2O). At STP (0°C, 1 atm), one mole of an ideal gas occupies 22.4 liters.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              The balanced chemical stoichiometry, atomic audit, and volume of CO2 generated at STP.
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Law of Conservation of Mass & Avogadro's Molar Volume: Atoms cannot be created or destroyed in chemical reactions. One mole of any gas at STP occupies 22.4 L.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Reactants -->
          <rect x="25" y="28" width="190" height="104" rx="8" fill="#EEF2FF" stroke="#6366F1" stroke-width="1.5"/>
          <text x="120" y="50" text-anchor="middle" font-size="10" font-weight="900" fill="#4338CA">INPUTS (REACTANTS)</text>
          <text x="120" y="72" text-anchor="middle" font-size="12" font-weight="900" fill="#0F172A">C6H12O6 + 6 O2</text>
          <text x="120" y="92" text-anchor="middle" font-size="8.5" font-weight="700" fill="#475569">180g Glucose + 192g O2</text>
          <text x="120" y="110" text-anchor="middle" font-size="8" fill="#6366F1">Total Atoms: 6 C, 12 H, 18 O</text>

          <!-- Reaction Arrow -->
          <path d="M 230 80 L 270 80" stroke="#0F766E" stroke-width="2.5" marker-end="url(#m8-arr)"/>
          <text x="250" y="72" text-anchor="middle" font-size="8" font-weight="850" fill="#0F766E">ΔG°' = -2870 kJ</text>

          <!-- Products -->
          <rect x="285" y="28" width="190" height="104" rx="8" fill="#ECFDF5" stroke="#10B981" stroke-width="1.5"/>
          <text x="380" y="50" text-anchor="middle" font-size="10" font-weight="900" fill="#047857">OUTPUTS (PRODUCTS)</text>
          <text x="380" y="72" text-anchor="middle" font-size="12" font-weight="900" fill="#0F172A">6 CO2 + 6 H2O</text>
          <text x="380" y="92" text-anchor="middle" font-size="8.5" font-weight="700" fill="#15803D">134.4 L CO2 at STP</text>
          <text x="380" y="110" text-anchor="middle" font-size="8" fill="#047857">Conserved: 6 C, 12 H, 18 O</text>

          <!-- RQ Box -->
          <rect x="495" y="28" width="100" height="104" rx="8" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.5"/>
          <text x="545" y="52" text-anchor="middle" font-size="9" font-weight="900" fill="#0F766E">RQ RATIO</text>
          <text x="545" y="76" text-anchor="middle" font-size="14" font-weight="900" fill="#115E59">1.00</text>
          <text x="545" y="96" text-anchor="middle" font-size="8" fill="#64748B">6 VCO2 / 6 VO2</text>
          <text x="545" y="112" text-anchor="middle" font-size="7.5" fill="#475569">Pure Carbohydrate</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Equation Balancing</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">C6H12O6 + 6 O2 → 6 CO2 + 6 H2O + Gibbs Free Energy (ΔG°' = -2870 kJ/mol).</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Atomic Inventory Verification</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Reactants: Carbon = 6 (from C6H12O6), Hydrogen = 12 (from C6H12O6), Oxygen = 6 (from glucose) + 12 (from 6 O2) = 18 O atoms. Products: Carbon = 6 (from 6 CO2), Hydrogen = 12 (from 6 H2O), Oxygen = 12 (from 6 CO2) + 6 (from 6 H2O) = 18 O atoms. Balanced on both sides.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Molar Gas Volume Calculation</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">180 grams of glucose corresponds to exactly 1.0 mole. According to the stoichiometric mole ratio, 1 mole of glucose yields 6 moles of CO2. Volume of CO2 at STP = 6 moles × 22.4 L/mole = 134.4 Liters.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            Balanced equation: C6H12O6 + 6 O2 → 6 CO2 + 6 H2O. Every atom is strictly conserved (6 C, 12 H, 18 O). Oxidizing 180 g (1 mole) of glucose yields 134.4 L of CO2 gas at STP.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Every carbon atom released as respiratory CO2 originates directly from the hexose carbon skeleton of dietary carbohydrates processed through glycolysis and the citric acid cycle.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Believing that the oxygen atoms in exhaled CO2 come from inhaled O2 gas; isotopic tracer experiments prove that inhaled O2 is reduced exclusively to H2O by cytochrome c oxidase, while CO2 oxygen originates from glucose and water.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            Respiratory Quotient (RQ = VCO2 / VO2) for pure carbohydrate metabolism is exactly 6 / 6 = 1.00; measuring a patient's RQ via indirect calorimetry reveals whether they are oxidizing carbohydrates (1.0), proteins (~0.8), or fats (~0.7).
          </div>
        </div>

      </div>
    
          </div>
        
          <div id="m8-ch3-ex4-panel" class="m8-ex-panel" style="display:none;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 4: MACROMOLECULAR CHEMISTRY
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Protein Structural Hierarchy & Thermodynamic Stability
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            Compare what occurs at the molecular bonding level when egg albumin protein is heated to 85°C (thermal denaturation) versus when it is incubated with pepsin and hydrochloric acid at 37°C (enzymatic hydrolysis). Specify which bonds are broken in each process and whether each is reversible.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Albumin is a globular protein with primary (peptide bonds), secondary (alpha-helices and beta-sheets), tertiary (hydrophobic interactions, disulfide bridges, salt bridges, H-bonds), and quaternary structural levels. High heat adds kinetic energy; pepsin is an endopeptidase.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Differentiate thermal denaturation from enzymatic hydrolysis in terms of targeted chemical bonds, structural alterations, and reversibility.
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Thermodynamics of Non-Covalent vs Covalent Protein Cleavage: Thermal denaturation disrupts weak secondary, tertiary, and quaternary non-covalent interactions (hydrogen bonds, ionic bonds, hydrophobic packing) while leaving primary covalent peptide bonds intact. Hydrolysis breaks covalent peptide backbones.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Native Protein Root -->
          <rect x="20" y="28" width="130" height="104" rx="8" fill="#F0FDF4" stroke="#16A34A" stroke-width="1.5"/>
          <text x="85" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#15803D">NATIVE PROTEIN</text>
          <circle cx="85" cy="74" r="16" fill="#BBF7D0" stroke="#16A34A" stroke-width="1.5"/>
          <text x="85" y="104" text-anchor="middle" font-size="8" fill="#14532D">1°, 2°, 3° Conformation</text>
          <text x="85" y="118" text-anchor="middle" font-size="7.5" fill="#64748B">Active Folded State</text>

          <!-- Branch 1 Arrow (Top) -->
          <path d="M 155 60 C 175 48, 185 45, 200 45" fill="none" stroke="#D97706" stroke-width="2" marker-end="url(#m8-arr-amber)"/>

          <!-- Branch 1: Heat Denaturation -->
          <rect x="205" y="18" width="200" height="56" rx="6" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.5"/>
          <text x="305" y="34" text-anchor="middle" font-size="9" font-weight="900" fill="#B45309">HEAT (85°C DENATURATION)</text>
          <text x="305" y="48" text-anchor="middle" font-size="8" fill="#475569">Breaks H-Bonds &amp; Salt Bridges</text>
          <text x="305" y="62" text-anchor="middle" font-size="8" font-weight="800" fill="#0F766E">Peptide Backbone Stays INTACT</text>

          <!-- Branch 2 Arrow (Bottom) -->
          <path d="M 155 100 C 175 112, 185 115, 200 115" fill="none" stroke="#EF4444" stroke-width="2" marker-end="url(#m8-arr-red)"/>

          <!-- Branch 2: Enzymatic Hydrolysis -->
          <rect x="205" y="86" width="200" height="56" rx="6" fill="#FEE2E2" stroke="#EF4444" stroke-width="1.5"/>
          <text x="305" y="102" text-anchor="middle" font-size="9" font-weight="900" fill="#B91C1C">PEPSIN + HCl (HYDROLYSIS)</text>
          <text x="305" y="116" text-anchor="middle" font-size="8" fill="#475569">Cleaves Covalent Amide Bonds</text>
          <text x="305" y="130" text-anchor="middle" font-size="8" font-weight="800" fill="#DC2626">Primary Backbone DESTROYED</text>

          <!-- Converging Arrow to Summary -->
          <path d="M 410 46 L 435 70" stroke="#0F766E" stroke-width="1.5"/>
          <path d="M 410 114 L 435 90" stroke="#0F766E" stroke-width="1.5"/>

          <!-- Audit Takeaway Box -->
          <rect x="435" y="28" width="165" height="104" rx="8" fill="#FFFFFF" stroke="#0F766E" stroke-width="2"/>
          <text x="517" y="48" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0F766E">BOND AUDIT RULE</text>
          <text x="517" y="68" text-anchor="middle" font-size="8.5" font-weight="750" fill="#B45309">Denature: 1° Unchanged</text>
          <text x="517" y="86" text-anchor="middle" font-size="8.5" font-weight="850" fill="#DC2626">Hydrolysis: 1° Broken</text>
          <text x="517" y="106" text-anchor="middle" font-size="8" fill="#64748B">Biochemical Distinction</text>
          <text x="517" y="120" text-anchor="middle" font-size="7.5" fill="#475569">Vital for NEET Pathology</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Thermal Denaturation Mechanism (85°C)</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Thermal kinetic energy exceeds the weak bond energies of hydrogen bonds (~4-20 kJ/mol) and hydrophobic interactions. The compact globular tertiary fold unwinds, exposing hydrophobic amino acid side chains (leucine, isoleucine, phenylalanine) to the aqueous solvent. These hydrophobic patches aggregate into an insoluble, disordered cross-linked mesh. Primary covalent peptide bonds remain completely intact.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Enzymatic Hydrolysis Mechanism (Pepsin + HCl)</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Pepsin catalyzes the nucleophilic attack of water on primary covalent amide (peptide) bonds (-CO-NH-) between aromatic amino acids. The covalent backbone is cleaved into shorter peptide oligomers and free amino acids. The primary sequence itself is fragmented.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Reversibility Comparison</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Mild denaturation can sometimes refold (Anfinsen's experiment), but severe heat aggregation of albumin is irreversible. Enzymatic hydrolysis is completely irreversible under physiological conditions because peptide bond formation requires ATP/GTP energy and tRNA machinery.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            Thermal denaturation disrupts secondary and tertiary non-covalent interactions (H-bonds, hydrophobic packing) without breaking primary covalent peptide bonds; enzymatic hydrolysis chemically breaks primary covalent peptide bonds into short fragments.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Covalent peptide bonds possess high bond energy (~330 kJ/mol) and partial double-bond character; thermal vibration at 85°C lacks the activation energy needed to hydrolyze amides in the absence of a chemical catalyst.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Asserting that boiling an egg 'destroys amino acids'; in reality, every amino acid and peptide bond remains intact—only spatial tertiary folding and solubility are lost.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            Prion diseases (e.g., Creutzfeldt-Jakob) involve pathological misfolding of the normal alpha-helical PrPC protein into beta-sheet-rich PrPSC aggregates that resist thermal denaturation and protease hydrolysis.
          </div>
        </div>

      </div>
    
          </div>
        
          <div id="m8-ch3-ex5-panel" class="m8-ex-panel" style="display:none;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 5: PHARMACOLOGICAL KINETICS
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Lineweaver-Burk & Reversible Enzyme Kinetics
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            A clinical toxicologist analyzes the inhibition of succinate dehydrogenase by malonate. Malonate closely resembles the natural substrate succinate in stereochemical structure. Explain how increasing succinate concentration affects reaction velocity in the presence of malonate, and state the effects of competitive inhibition on Vmax and Km.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Succinate dehydrogenase converts succinate to fumarate in the citric acid cycle. Malonate (dicarboxylic acid with 3 carbons) competes with succinate (dicarboxylic acid with 4 carbons) for binding to the same active site.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Describe the kinetics of competitive inhibition: explain why Vmax remains unchanged while the apparent Michaelis constant (Km) increases.
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Reversible Competitive Inhibition: Inhibitor (I) and substrate (S) compete mutually exclusively for the catalytic active site. The inhibitor-enzyme complex (EI) is catalytically inactive. High concentrations of substrate outcompete the inhibitor.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Substrate vs Inhibitor Pocket Card -->
          <rect x="25" y="28" width="180" height="104" rx="8" fill="#EEF2FF" stroke="#6366F1" stroke-width="1.5"/>
          <text x="115" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#4338CA">ACTIVE SITE COMPETITION</text>
          <text x="115" y="68" text-anchor="middle" font-size="9" font-weight="750" fill="#0F172A">Succinate (Substrate)</text>
          <text x="115" y="84" text-anchor="middle" font-size="8" fill="#64748B">vs</text>
          <text x="115" y="100" text-anchor="middle" font-size="9" font-weight="850" fill="#EF4444">Malonate (Inhibitor)</text>
          <text x="115" y="118" text-anchor="middle" font-size="8" fill="#475569">Identical Catalytic Pocket</text>

          <!-- Graph Coordinates -->
          <line x1="250" y1="125" x2="480" y2="125" stroke="#475569" stroke-width="1.5"/>
          <line x1="250" y1="125" x2="250" y2="30" stroke="#475569" stroke-width="1.5"/>
          <text x="365" y="144" text-anchor="middle" font-size="9" font-weight="750" fill="#334155">[Substrate S]</text>
          <text x="240" y="75" text-anchor="end" font-size="8.5" fill="#475569">V</text>
          
          <!-- Normal Curve (Green) -->
          <path d="M 250 125 Q 300 55, 380 45 T 480 42" fill="none" stroke="#16A34A" stroke-width="2.5"/>
          <!-- Inhibited Curve (Red Dashed: Km shifted right, Vmax same) -->
          <path d="M 250 125 Q 350 95, 420 55 T 480 43" fill="none" stroke="#EF4444" stroke-width="2.5" stroke-dasharray="3 2"/>

          <!-- Legend Annotations -->
          <rect x="495" y="32" width="110" height="24" rx="4" fill="#FFFFFF" stroke="#0F766E" stroke-width="1"/>
          <text x="550" y="47" text-anchor="middle" font-size="8" font-weight="900" fill="#0F766E">Vmax Unchanged</text>

          <rect x="495" y="64" width="110" height="24" rx="4" fill="#FFFFFF" stroke="#16A34A" stroke-width="1"/>
          <text x="550" y="79" text-anchor="middle" font-size="8" font-weight="750" fill="#15803D">Normal Km</text>

          <rect x="495" y="96" width="110" height="24" rx="4" fill="#FFFFFF" stroke="#DC2626" stroke-width="1"/>
          <text x="550" y="111" text-anchor="middle" font-size="8" font-weight="850" fill="#DC2626">Apparent Km ↑</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Active Site Competition</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Because malonate stereochemically fits into the dicarboxylate binding pocket of succinate dehydrogenase, it forms non-covalent ionic bonds with catalytic arginine and histidine residues, preventing succinate from entering.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Substrate Overcoming Mechanism</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Unlike irreversible poisons, malonate binding is in dynamic equilibrium: E + I ⇌ EI. When succinate concentration [S] is elevated to very high levels, the probability that an active site collides with succinate rather than malonate approaches 100%.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Kinetic Parameters (Km and Vmax)</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Because high substrate can fully overcome inhibition, maximal reaction velocity (Vmax) is unchanged. However, achieving half-maximal velocity (1/2 Vmax) requires a much higher substrate concentration, meaning the apparent Michaelis constant (Km) increases: Km_app = Km × (1 + [I]/Ki).</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            In competitive inhibition, increasing substrate concentration displaces the inhibitor from active sites. Consequently, maximal velocity (Vmax) remains unchanged, but the apparent Km increases because higher substrate concentration is required to achieve half-saturation.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Competitive inhibitors do not destroy or structurally alter the catalytic machinery; they merely occupy active sites probabilistically.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Claiming that competitive inhibitors lower Vmax, which is the defining characteristic of non-competitive (allosteric) inhibitors.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            Methanol poisoning is treated clinically by infusing ethanol; ethanol competitively inhibits alcohol dehydrogenase, preventing the conversion of methanol into toxic formaldehyde and formic acid until methanol can be safely excreted.
          </div>
        </div>

      </div>
    
          </div>
        
        </div>
      </div>
    

      <!-- CHAPTER KNOWLEDGE CHECK -->
      <div class="neet-card-standard" style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <h3 style="color:#0F766E; font-size:20px; margin:0;">
            Chapter 3 Knowledge Check & Concept Verification
          </h3>
          <span style="font-size:12px; font-weight:800; color:#0F766E; background:#E8F7F3; padding:4px 12px; border-radius:999px;">
            Passing Standard: 3/4 (75%)
          </span>
        </div>
        <p style="font-size:14px; color:#475569; line-height:1.6; margin:0 0 20px;">
          Select your scientific response for each problem. Each card is interactive. Submitting evaluates your answers against authoritative physiological criteria and records your progress.
        </p>

        <form id="form-m8-ch3-quiz">
          
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:750; font-size:14.5px; color:#0F172A; margin-bottom:12px; line-height:1.5;">
              1. What unique chemical properties of water molecules are primarily responsible for stabilizing intracellular temperature and acting as the universal physiological solvent?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              
              <label class="m8-opt-card" data-opt-key="A" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch3_q1" value="A" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>A.</strong> Permanent electrical dipole moment and extensive intermolecular hydrogen bonding conferring high specific heat capacity and dielectric constant.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="B" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch3_q1" value="B" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>B.</strong> Nonpolar covalent bonds that prevent any interaction with surrounding electrolytes or ions.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="C" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch3_q1" value="C" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>C.</strong> Rapid spontaneous radioactive decay into alpha particles and ozone gas.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="D" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch3_q1" value="D" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>D.</strong> Extremely low boiling point that ensures water remains in a gaseous state inside living cells.</span>
              </label>
            
            </div>
            <div id="m8-ch3-q1-fb" class="m8-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>
        
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:750; font-size:14.5px; color:#0F172A; margin-bottom:12px; line-height:1.5;">
              2. If human red blood cells are suspended in a hypotonic saline solution (100 mOsm/L), what is the primary biophysical consequence?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              
              <label class="m8-opt-card" data-opt-key="A" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch3_q2" value="A" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>A.</strong> Intracellular water rapidly exits the cell, causing severe dehydration and cellular crenation.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="B" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch3_q2" value="B" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>B.</strong> Sodium ions spontaneously convert into potassium ions via beta decay.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="C" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch3_q2" value="C" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>C.</strong> Water flows down its chemical potential gradient into the cell, generating excessive hydrostatic pressure that causes osmotic hemolysis.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="D" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch3_q2" value="D" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>D.</strong> The plasma membrane thickens tenfold to prevent any movement of water molecules.</span>
              </label>
            
            </div>
            <div id="m8-ch3-q2-fb" class="m8-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>
        
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:750; font-size:14.5px; color:#0F172A; margin-bottom:12px; line-height:1.5;">
              3. According to the law of conservation of mass, which statement correctly describes the products of aerobic glucose oxidation (C6H12O6 + 6 O2)?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              
              <label class="m8-opt-card" data-opt-key="A" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch3_q3" value="A" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>A.</strong> Two carbon atoms are converted entirely into pure electrical energy, leaving 4 CO2 molecules.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="B" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch3_q3" value="B" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>B.</strong> All 6 carbon atoms and 12 hydrogen atoms from glucose are completely accounted for in 6 CO2 and 6 H2O molecules.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="C" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch3_q3" value="C" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>C.</strong> The reactant oxygen molecules are transformed into nitrogen gas and urea.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="D" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch3_q3" value="D" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>D.</strong> Glucose molecules are destroyed without creating any molecular products.</span>
              </label>
            
            </div>
            <div id="m8-ch3-q3-fb" class="m8-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>
        
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:750; font-size:14.5px; color:#0F172A; margin-bottom:12px; line-height:1.5;">
              4. How does thermal denaturation at 85°C differ from enzymatic hydrolysis of a protein?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              
              <label class="m8-opt-card" data-opt-key="A" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch3_q4" value="A" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>A.</strong> Thermal denaturation breaks covalent peptide bonds, whereas hydrolysis only alters secondary folding.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="B" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch3_q4" value="B" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>B.</strong> Both processes produce identical free individual amino acids in equal concentrations.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="C" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch3_q4" value="C" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>C.</strong> Denaturation is catalyzed exclusively by ribosomes, while hydrolysis occurs only in bone marrow.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="D" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch3_q4" value="D" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>D.</strong> Thermal denaturation disrupts secondary and tertiary non-covalent folding bonds, whereas hydrolysis breaks primary covalent peptide bonds.</span>
              </label>
            
            </div>
            <div id="m8-ch3-q4-fb" class="m8-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>
        

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-top:12px;">
            <button type="button" id="btn-submit-m8-ch3-quiz" class="btn-submit-m8-quiz" data-ch="3" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 28px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
              Submit Chapter 3 Assessment
            </button>
            <div id="m8-ch3-quiz-score-badge" style="display:none; font-size:14px; font-weight:800; padding:6px 16px; border-radius:999px;"></div>
          </div>
        </form>
      </div>
    

      <!-- SUMMARY & COMPLETION -->
      <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:16px; padding:26px; margin-bottom:30px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
          <h4 style="font-size:18px; color:#0F766E; margin:0;">Chapter 3 Mastery: What You Have Achieved</h4>
          <span style="font-size:12px; font-weight:800; color:#0F766E; background:#E8F7F3; padding:4px 12px; border-radius:999px;">
            NEET Medical Epistemology Standard
          </span>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:24px;">
          
          <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px 16px; font-size:13px; color:#334155; line-height:1.55;">
            • Water's dipole structure and hydrogen bonding network defend homeostatic core body temperature and solvate physiological solutes.
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px 16px; font-size:13px; color:#334155; line-height:1.55;">
            • Cellular tonicity governs water flux; hypotonic environments drive osmotic swelling toward potential membrane lysis.
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px 16px; font-size:13px; color:#334155; line-height:1.55;">
            • The Law of Conservation of Mass mandates that all atoms in metabolic substrates are accounted for in metabolic products.
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px 16px; font-size:13px; color:#334155; line-height:1.55;">
            • Protein denaturation dismantles tertiary folding architecture without cleaving the covalent peptide backbone.
          </div>
        
        </div>

        <!-- BOTTOM CHAPTER NAVIGATION & COMPLETION TOOLBAR -->
        <div style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:14px; padding:18px 22px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px; box-shadow:0 2px 10px rgba(15,118,110,0.06);">
          <div>
            <button type="button" class="btn-m8-nav-prev" data-cur="3" style='background:#FFFFFF; color:#334155; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 20px; font-size:13.5px; font-weight:750; cursor:pointer; transition:all 0.15s ease; box-shadow:0 1px 4px rgba(0,0,0,0.05);'>
              ← Previous Chapter
            </button>
          </div>

          <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
            <button type="button" id="btn-complete-neet-m8-ch3" class="btn-complete-neet-m8-ch" data-ch="3" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:13px 26px; font-size:14px; font-weight:850; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25); display:inline-flex; align-items:center; gap:8px; transition:all 0.2s ease;">
              ✓ Complete Chapter 3 & Move to Chapter 4 →
            </button>

            <button type="button" class="btn-m8-nav-next" data-cur="3" style="background:#F0FDFA; color:#0F766E; border:1.5px solid #0F766E; border-radius:10px; padding:12px 20px; font-size:13.5px; font-weight:750; cursor:pointer; transition:all 0.15s ease;">
              Next Chapter →
            </button>
          </div>
        </div>
      </div>
    
    </div>
  `;
};


// ================= SECTION 5: CHAPTER 4 TEXTBOOK & EXAMPLES ================


window.renderNEETM8Chapter4 = function() {
  return `
    <div class="neet-chapter-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 20px;">
      
      <!-- HERO HEADER -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #0D9488 50%, #1E40AF 100%); border-radius:20px; padding:36px 32px; color:#ffffff; margin-bottom:30px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:5px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.5px; margin-bottom:12px;">
          <span>MODULE 8 • CHAPTER 4</span>
        </div>
        <h1 style="font-size:30px; font-weight:900; margin:0 0 10px; line-height:1.25; color:#FFFFFF !important;">
          THE MEDICAL EVIDENCE LABORATORY
        </h1>
        <p style="font-size:16px; font-weight:700; color:#CCFBF1; margin:0 0 8px;">Data, Diagnosis Concepts & Scientific Reasoning</p>
        <p style="font-size:15px; line-height:1.7; max-width:840px; margin:0; opacity:0.95; color:#E8F7F3;">
          Cultivate scientific epistemology in medicine. Differentiate observations, measurements, and claims; interpret sensitivity, specificity, false positive frequencies, and cohort statistics without pseudo-diagnosis.
        </p>
      </div>
    

        <!-- SECTION 1: EPISTEMOLOGY IN MEDICINE -->
        <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
          <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
            1. Scientific Epistemology: From Data to Clinical Claims
          </h3>
          <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
            In medicine and medical research, confusing an empirical observation with a diagnostic assertion is a frequent source of clinical miscalculation. A scientific thinker separates every case into four distinct categories:
          </p>

          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:12px; margin-bottom:16px;">
            <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:12px;">
              <div style="font-size:10.5px; font-weight:850; color:#64748B; text-transform:uppercase;">1. Observation</div>
              <strong style="font-size:13px; color:#0F172A; display:block; margin:2px 0;">Symptom Reporting</strong>
              <div style="font-size:12px; color:#475569;">"Patient reports shortness of breath when climbing stairs."</div>
            </div>
            <div style="background:#F0F9FF; border:1px solid #BAE6FD; border-radius:10px; padding:12px;">
              <div style="font-size:10.5px; font-weight:850; color:#0284C7; text-transform:uppercase;">2. Measurement</div>
              <strong style="font-size:13px; color:#0369A1; display:block; margin:2px 0;">Biomarker Quantification</strong>
              <div style="font-size:12px; color:#334155;">"Pulse oximetry SpO2 = 91% on room air; PaO2 = 62 mmHg."</div>
            </div>
            <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px;">
              <div style="font-size:10.5px; font-weight:850; color:#0F766E; text-transform:uppercase;">3. Interpretation</div>
              <strong style="font-size:13px; color:#115E59; display:block; margin:2px 0;">Physiological Mechanism</strong>
              <div style="font-size:12px; color:#334155;">"Impaired alveolar-capillary diffusion and ventilation-perfusion mismatch."</div>
            </div>
            <div style="background:#FEF3C7; border:1px solid #FDE68A; border-radius:10px; padding:12px;">
              <div style="font-size:10.5px; font-weight:850; color:#D97706; text-transform:uppercase;">4. Claim / Diagnosis</div>
              <strong style="font-size:13px; color:#92400E; display:block; margin:2px 0;">Clinical Classification</strong>
              <div style="font-size:12px; color:#334155;">"Acute exacerbation of interstitial pulmonary fibrosis."</div>
            </div>
          </div>
        </div>

        <!-- SECTION 2: 100-PERSON POPULATION SCREENING COHORT -->
        ${window.renderNEETM8TestResultInterpreter ? window.renderNEETM8TestResultInterpreter() : ""}
        

      <!-- SECTION: 5 WORKED CLINICAL EXAMPLES -->
      <div class="neet-card-standard" style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <h3 style="color:#0F766E; font-size:20px; margin:0;">
            Structured Clinical Worked Examples (9-Part Standard)
          </h3>
          <span style="font-size:12px; color:#64748B; font-weight:700;">5 Multi-Step Problems with High-Yield Blueprints</span>
        </div>
        <p style="font-size:14px; color:#475569; line-height:1.6; margin:0 0 16px;">
          Examine each case through the complete 9-part rigorous scientific progression: Question, Givens, Target, Governing Concept, Biophysical Schematic, Step-by-Step Reasoning, Authoritative Answer, Why, Common Trap, and Domain Transfer.
        </p>

        <!-- 5 Tabs -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:20px;" id="m8-ch4-ex-tabs">
          
          <button type="button" class="m8-ex-tab-btn" data-ch="4" data-ex="1" style="padding:9px 15px; border:1.5px solid #0F766E; background:#0F766E; color:#FFFFFF; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 1: Objective Biomarkers
          </button>
        
          <button type="button" class="m8-ex-tab-btn" data-ch="4" data-ex="2" style="padding:9px 15px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 2: Sensitivity vs Specificity
          </button>
        
          <button type="button" class="m8-ex-tab-btn" data-ch="4" data-ex="3" style="padding:9px 15px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 3: Base Rate Fallacy
          </button>
        
          <button type="button" class="m8-ex-tab-btn" data-ch="4" data-ex="4" style="padding:9px 15px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 4: Correlation vs Causation
          </button>
        
          <button type="button" class="m8-ex-tab-btn" data-ch="4" data-ex="5" style="padding:9px 15px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 5: Auditing Clinical Controls
          </button>
        
        </div>

        <!-- 5 Panels -->
        <div>
          
          <div id="m8-ch4-ex1-panel" class="m8-ex-panel" style="display:block;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 1: MEDICAL EPISTEMOLOGY
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Empirical Measurements vs Diagnostic Inferences
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            A patient presents to an emergency ward reporting retrosternal pressure. An automated high-sensitivity cardiac troponin I assay reports 3.2 ng/mL (reference normal <0.04 ng/mL). Differentiate the raw empirical measurement from the diagnostic interpretation, and explain why declaring 'definitive acute myocardial infarction' from this single data point is scientifically premature.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Patient reports subjective symptom: retrosternal pressure. Objective laboratory biomarker: plasma cardiac troponin I = 3.2 ng/mL. Normal physiological reference cutoff: <0.04 ng/mL.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Distinguish between the empirical measurement, the pathophysiological interpretation, and the clinical diagnostic hypothesis, identifying alternative biological causes of troponin elevation.
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Epistemological Hierarchy in Medicine: Observation (symptom) → Measurement (biomarker concentration) → Interpretation (myocyte necrosis) → Diagnostic Classification (acute coronary syndrome vs myocarditis vs renal failure).
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Stage 1: Symptom -->
          <rect x="18" y="28" width="126" height="104" rx="8" fill="#F1F5F9" stroke="#94A3B8" stroke-width="1.5"/>
          <text x="81" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#475569">1. SYMPTOM</text>
          <text x="81" y="66" text-anchor="middle" font-size="9.5" font-weight="750" fill="#0F172A">Chest Pain</text>
          <text x="81" y="84" text-anchor="middle" font-size="8" fill="#64748B">Subjective Report</text>
          <text x="81" y="100" text-anchor="middle" font-size="8" fill="#475569">Low Specificity</text>
          <text x="81" y="116" text-anchor="middle" font-size="7.5" fill="#64748B">Multiple Causes</text>

          <!-- Arrow 1-2 -->
          <path d="M 148 80 L 168 80" stroke="#0F766E" stroke-width="2" marker-end="url(#m8-arr)"/>

          <!-- Stage 2: Measurement -->
          <rect x="172" y="28" width="126" height="104" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
          <text x="235" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#1D4ED8">2. MEASUREMENT</text>
          <text x="235" y="66" text-anchor="middle" font-size="9.5" font-weight="850" fill="#0F172A">Troponin 3.2 ng/mL</text>
          <text x="235" y="84" text-anchor="middle" font-size="8" fill="#64748B">Objective Lab Value</text>
          <text x="235" y="100" text-anchor="middle" font-size="8" font-weight="700" fill="#1E40AF">Empirical Datum</text>
          <text x="235" y="116" text-anchor="middle" font-size="7.5" fill="#64748B">Assay Verified</text>

          <!-- Arrow 2-3 -->
          <path d="M 302 80 L 322 80" stroke="#0F766E" stroke-width="2" marker-end="url(#m8-arr)"/>

          <!-- Stage 3: Pathology -->
          <rect x="326" y="28" width="126" height="104" rx="8" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.5"/>
          <text x="389" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#B45309">3. PATHOLOGY</text>
          <text x="389" y="66" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0F172A">Myocyte Necrosis</text>
          <text x="389" y="84" text-anchor="middle" font-size="8" fill="#64748B">Membrane Broken</text>
          <text x="389" y="100" text-anchor="middle" font-size="8" font-weight="700" fill="#B45309">Cellular Truth</text>
          <text x="389" y="116" text-anchor="middle" font-size="7.5" fill="#64748B">Tissue Ischemia</text>

          <!-- Arrow 3-4 -->
          <path d="M 456 80 L 476 80" stroke="#0F766E" stroke-width="2" marker-end="url(#m8-arr)"/>

          <!-- Stage 4: Etiology -->
          <rect x="480" y="28" width="124" height="104" rx="8" fill="#F0FDFA" stroke="#0F766E" stroke-width="2"/>
          <text x="542" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#0F766E">4. ETIOLOGY</text>
          <text x="542" y="66" text-anchor="middle" font-size="9.5" font-weight="800" fill="#115E59">Acute Coronary</text>
          <text x="542" y="82" text-anchor="middle" font-size="8" fill="#475569">Syndrome vs</text>
          <text x="542" y="98" text-anchor="middle" font-size="8" fill="#475569">Myocarditis vs</text>
          <text x="542" y="114" text-anchor="middle" font-size="8" font-weight="750" fill="#0F766E">Renal Failure</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Separation of Measurement from Claim</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">The empirical measurement is the objective physical presence of 3.2 ng of cardiac troponin I per milliliter of plasma, detected via chemiluminescent immunoassay. This is a verified biochemical fact.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Pathophysiological Interpretation</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Troponin I is an intracellular structural protein of the sarcomere. Its presence in circulation demonstrates that cardiac myocytes have undergone plasma membrane disruption and necrosis. It proves myocardial cell injury, but does not prove the specific etiology.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Differential Etiologies (Alternative Hypotheses)</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">While acute atherosclerotic coronary thrombosis (myocardial infarction) is a major cause, myocyte injury also occurs in acute viral myocarditis, severe sepsis, pulmonary embolism, Takotsubo cardiomyopathy, and acute renal failure (delayed troponin clearance). Declaring myocardial infarction without serial ECG and clinical context is an unverified deductive leap.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            The concentration 3.2 ng/mL is an objective empirical measurement of myocyte damage; asserting definitive myocardial infarction is an interpretive hypothesis that requires corroborating serial dynamic biomarker shifts, ECG telemetry, and clinical validation.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Biomarkers reflect cellular pathology, not clinical etiology; failing to distinguish measurement from diagnosis risks misdiagnosis and inappropriate treatment.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Treating any elevated lab number as an automatic final disease diagnosis rather than an empirical clue within a differential diagnostic framework.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            An elevated D-dimer test confirms presence of fibrin degradation products (clot breakdown), but does not localize a clot or prove deep vein thrombosis versus recent trauma or postoperative healing.
          </div>
        </div>

      </div>
    
          </div>
        
          <div id="m8-ch4-ex2-panel" class="m8-ex-panel" style="display:none;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 2: DIAGNOSTIC BIOPHYSICS
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Screening Assays vs Confirmatory Diagnostic Testing
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            A national public health agency designs a two-tier screening program for an infectious pathogen. Test 1 has 99.0% Sensitivity and 82.0% Specificity. Test 2 has 88.0% Sensitivity and 99.5% Specificity. Explain why Test 1 is optimal for initial population screening while Test 2 is required for confirmation.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Test 1: Sensitivity = 99.0%, Specificity = 82.0%. Test 2: Sensitivity = 88.0%, Specificity = 99.5%. Sensitivity = TP / (TP + FN). Specificity = TN / (TN + FP).
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Analyze the mathematical and epidemiological trade-offs that dictate the sequential deployment of sensitive screening tests followed by specific confirmatory assays.
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            SNOUT and SPIN Principles: A highly Sensitive test when Negative rules OUT disease (SnNOut) because false negatives are rare. A highly Specific test when Positive rules IN disease (SpPIn) because false positives are rare.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Cohort Inflow -->
          <rect x="20" y="28" width="130" height="104" rx="8" fill="#F1F5F9" stroke="#64748B" stroke-width="1.5"/>
          <text x="85" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#334155">POPULATION</text>
          <text x="85" y="68" text-anchor="middle" font-size="9" fill="#64748B">Asymptomatic</text>
          <text x="85" y="86" text-anchor="middle" font-size="10" font-weight="850" fill="#0F172A">100,000 Cohort</text>
          <text x="85" y="104" text-anchor="middle" font-size="8" fill="#475569">Screening Intake</text>
          <text x="85" y="118" text-anchor="middle" font-size="7.5" fill="#64748B">Unknown Status</text>

          <!-- Arrow 1-2 -->
          <path d="M 155 80 L 185 80" stroke="#0F766E" stroke-width="2" marker-end="url(#m8-arr)"/>

          <!-- Tier 1: High Sensitivity -->
          <rect x="190" y="28" width="185" height="104" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
          <text x="282" y="48" text-anchor="middle" font-size="10.5" font-weight="900" fill="#1D4ED8">TIER 1: SCREENING</text>
          <text x="282" y="66" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0F172A">Sensitivity: 99.0% (SnNOut)</text>
          <text x="282" y="84" text-anchor="middle" font-size="8.5" fill="#1E40AF">Specificity: 82.0%</text>
          <text x="282" y="102" text-anchor="middle" font-size="8" font-weight="700" fill="#15803D">Catches 99% of True Cases</text>
          <text x="282" y="118" text-anchor="middle" font-size="7.5" fill="#64748B">Zero False Negatives Tolerated</text>

          <!-- Arrow 2-3 -->
          <path d="M 380 80 L 410 80" stroke="#0F766E" stroke-width="2" marker-end="url(#m8-arr)"/>

          <!-- Tier 2: High Specificity -->
          <rect x="415" y="28" width="185" height="104" rx="8" fill="#ECFDF5" stroke="#10B981" stroke-width="2"/>
          <text x="507" y="48" text-anchor="middle" font-size="10.5" font-weight="900" fill="#047857">TIER 2: CONFIRMATION</text>
          <text x="507" y="66" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0F172A">Specificity: 99.5% (SpPIn)</text>
          <text x="507" y="84" text-anchor="middle" font-size="8.5" fill="#065F46">Sensitivity: 88.0%</text>
          <text x="507" y="102" text-anchor="middle" font-size="8" font-weight="700" fill="#15803D">Eliminates 99.5% False Positives</text>
          <text x="507" y="118" text-anchor="middle" font-size="7.5" fill="#065F46">Definitive Clinical Rule-In</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Screening Objective: Minimize False Negatives</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">In mass population screening, the primary goal is not missing infected individuals who could transmit disease or suffer delayed treatment. Test 1's 99.0% sensitivity means only 1% of diseased individuals receive a false negative result. Almost all true cases are caught.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Screening Trade-off: High False Positive Burden</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">With 82.0% specificity, Test 1 will incorrectly flag 18% of healthy individuals as positive. Subjecting this entire group to invasive treatment based solely on Test 1 would cause immense physical, psychological, and financial harm.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Confirmatory Role of High Specificity</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Individuals testing positive on Test 1 are retested with Test 2. Test 2's 99.5% specificity ensures that healthy individuals almost never test positive (only 0.5% false positive rate), confirming true clinical disease before irreversible intervention.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            Test 1 is ideal for screening because its 99% sensitivity virtually eliminates dangerous false negatives; Test 2 is essential for confirmation because its 99.5% specificity eliminates false positives, ensuring healthy people are not misdiagnosed.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            No single diagnostic test simultaneously maximizes sensitivity and specificity at minimal cost; multi-tiered testing combines the strengths of both parameters.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Assuming that a 'positive' result on an initial high-sensitivity screening test is sufficient proof to immediately initiate aggressive medical therapy.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            HIV testing follows this exact two-step architecture: a highly sensitive ELISA screening test followed by a highly specific Western Blot or viral load PCR confirmatory assay.
          </div>
        </div>

      </div>
    
          </div>
        
          <div id="m8-ch4-ex3-panel" class="m8-ex-panel" style="display:none;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 3: EPIDEMIOLOGICAL MATHEMATICS
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Prevalence and Positive Predictive Value in Rare Conditions
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            A diagnostic test for a rare endocrine tumor has 95% Sensitivity and 95% Specificity. The prevalence of this tumor in the general asymptomatic population is 1 in 1,000 (0.1%). If an asymptomatic individual tests positive during a routine check-up, calculate the actual mathematical probability that they truly have the tumor.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Total population cohort = 100,000 individuals. Prevalence = 0.1% (100 diseased, 99,900 healthy). Test Sensitivity = 95% (0.95). Test Specificity = 95% (0.95).
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Calculate the Positive Predictive Value (PPV): PPV = True Positives / (True Positives + False Positives).
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Bayes' Theorem & The Base Rate Fallacy: In low-prevalence conditions, the overwhelming numerical size of the healthy population generates a massive absolute number of false positives that dwarf true positives, even with high test specificity.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Title Banner -->
          <text x="310" y="22" text-anchor="middle" font-size="10" font-weight="900" fill="#0F766E">100,000 PEOPLE SCREENED (Prevalence = 0.1%, Sens = 95%, Spec = 95%)</text>

          <!-- Diseased Branch (Left) -->
          <rect x="25" y="32" width="265" height="88" rx="8" fill="#FEE2E2" stroke="#EF4444" stroke-width="1.5"/>
          <text x="157" y="50" text-anchor="middle" font-size="10" font-weight="900" fill="#B91C1C">DISEASED COHORT (100 Patients)</text>
          <text x="157" y="70" text-anchor="middle" font-size="11" font-weight="900" fill="#16A34A">True Positives (95%): 95</text>
          <text x="157" y="88" text-anchor="middle" font-size="9" font-weight="700" fill="#DC2626">False Negatives (5%): 5</text>
          <text x="157" y="106" text-anchor="middle" font-size="8" fill="#64748B">Actual infections detected</text>

          <!-- Healthy Branch (Right) -->
          <rect x="330" y="32" width="265" height="88" rx="8" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.5"/>
          <text x="462" y="50" text-anchor="middle" font-size="10" font-weight="900" fill="#0F766E">HEALTHY COHORT (99,900 Patients)</text>
          <text x="462" y="70" text-anchor="middle" font-size="11" font-weight="900" fill="#EF4444">False Positives (5%): 4,995!</text>
          <text x="462" y="88" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">True Negatives: 94,905</text>
          <text x="462" y="106" text-anchor="middle" font-size="8" fill="#64748B">Healthy people falsely alarmed</text>

          <!-- Summary Bar at Bottom -->
          <rect x="160" y="126" width="300" height="26" rx="6" fill="#FFFFFF" stroke="#B91C1C" stroke-width="1.5"/>
          <text x="310" y="143" text-anchor="middle" font-size="9.5" font-weight="900" fill="#B91C1C">PPV = 95 / (95 + 4,995) = ONLY 1.87%!</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Calculate True Positives (Diseased Cohort)</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">In 100,000 people, exactly 100 have the tumor. With 95% sensitivity, True Positives = 100 × 0.95 = 95 individuals. False Negatives = 5 individuals.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Calculate False Positives (Healthy Cohort)</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">In 100,000 people, exactly 99,900 are healthy. With 95% specificity, True Negatives = 99,900 × 0.95 = 94,905 individuals. False Positives = 99,900 × (1 - 0.95) = 4,995 individuals!</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Compute Positive Predictive Value (PPV)</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Total positive test results = 95 (TP) + 4,995 (FP) = 5,090 positive tests. PPV = TP / (TP + FP) = 95 / 5,090 = 0.01866 = ~1.87%.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            The probability that the individual truly has the tumor is only ~1.9%. Over 98% of all positive test results in this screening population are false positives.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Because healthy individuals outnumber diseased individuals by 999 to 1, even a small 5% false positive rate acts on a massive pool of 99,900 people, producing 4,995 false alarms.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Intuitively assuming that a '95% accurate test' means a positive result has a 95% chance of being true (the classic Base Rate Fallacy).
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            This mathematical principle explains why medical organizations strongly advise AGAINST routine full-body CT scans or unselected cancer blood tests in young, healthy, asymptomatic populations.
          </div>
        </div>

      </div>
    
          </div>
        
          <div id="m8-ch4-ex4-panel" class="m8-ex-panel" style="display:none;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 4: EPIDEMIOLOGICAL REASONING
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Observational Confounding vs Randomized Controlled Trials
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            A massive observational study of 50,000 adults discovers that individuals who consume at least 3 cups of green tea daily have a 35% lower incidence of coronary artery disease (p < 0.001). A health blog claims: 'Green tea catechins directly dissolve arterial plaque.' Deconstruct why this causal claim is unwarranted based solely on observational data.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Observational cohort study of 50,000 adults. Statistically significant inverse correlation: green tea consumption correlates with lower coronary artery disease (HR = 0.65). No controlled experimental intervention was performed.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Identify potential confounding variables (healthy user bias) and explain why observational epidemiological data cannot establish biochemical causality.
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Correlation Does Not Imply Causation & The Healthy User Effect: People who voluntarily adopt healthy dietary habits systematically differ from non-adopters in numerous unmeasured lifestyle, socioeconomic, and biological variables.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Observed Behavior (Left) -->
          <rect x="30" y="80" width="160" height="60" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
          <text x="110" y="104" text-anchor="middle" font-size="10" font-weight="900" fill="#1D4ED8">Green Tea Intake</text>
          <text x="110" y="122" text-anchor="middle" font-size="8.5" fill="#64748B">Self-Reported Lifestyle</text>

          <!-- Clinical Outcome (Right) -->
          <rect x="430" y="80" width="160" height="60" rx="8" fill="#F0FDF4" stroke="#16A34A" stroke-width="1.5"/>
          <text x="510" y="104" text-anchor="middle" font-size="10" font-weight="900" fill="#15803D">Lower CAD Events</text>
          <text x="510" y="122" text-anchor="middle" font-size="8.5" fill="#64748B">35% Relative Risk Drop</text>

          <!-- Top Confounder Box -->
          <rect x="195" y="18" width="230" height="48" rx="8" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
          <text x="310" y="36" text-anchor="middle" font-size="10" font-weight="900" fill="#B45309">CONFOUNDERS (HEALTHY USER EFFECT)</text>
          <text x="310" y="52" text-anchor="middle" font-size="8" fill="#0F172A">Exercise, Non-smoking, Diet, Access to Care</text>

          <!-- Diagonal Confounding Arrows -->
          <path d="M 260 68 L 160 80" stroke="#F59E0B" stroke-width="2" stroke-dasharray="3 2" marker-end="url(#m8-arr-amber)"/>
          <path d="M 360 68 L 460 80" stroke="#F59E0B" stroke-width="2" stroke-dasharray="3 2" marker-end="url(#m8-arr-amber)"/>

          <!-- Horizontal Spurious Correlation Line with Protective Badge -->
          <path d="M 195 110 L 425 110" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4 3"/>
          <rect x="205" y="98" width="210" height="24" rx="4" fill="#FFFFFF" stroke="#FECACA" stroke-width="1.2"/>
          <text x="310" y="114" text-anchor="middle" font-size="8.5" font-weight="900" fill="#EF4444">Spurious Association (Not Causal!)</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Identification of Confounding Variables</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Individuals who drink multiple cups of green tea daily are statistically more likely to exercise regularly, smoke less, consume more dietary fiber, have lower body mass index (BMI), and possess higher socioeconomic status and access to healthcare. These lifestyle factors are powerful independent protectors against coronary heart disease.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Reverse Causality and Selection Bias</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Observational studies observe self-selected behaviors. It is possible that individuals with early undiagnosed vascular disease avoid caffeine or hot beverages, creating an artificial survival or selection skew.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Requirement for Causal Proof</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">To establish causality, an intervention must be isolated via a double-blind, randomized controlled trial (RCT) where participants are randomly assigned to green tea extract vs matched placebo while keeping all other lifestyle parameters controlled.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            The claim is unwarranted because observational correlations cannot eliminate confounding variables such as exercise, lower smoking rates, and healthier diets among green tea drinkers (healthy user effect); proving causation requires randomized controlled intervention.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Observation merely logs concurrent occurrences; without randomization, there is no proof that green tea itself—rather than the overall lifestyle of green tea drinkers—is the active protective factor.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Equating a highly statistically significant p-value (p < 0.001) with proof of biological causation; p-values reflect sample consistency, not absence of confounding.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            Hormone replacement therapy (HRT) was strongly correlated with lower heart disease in observational studies (Nurses' Health Study), but randomized trials (WHI) revealed it actually slightly increased cardiovascular events because observational users were simply younger and healthier.
          </div>
        </div>

      </div>
    
          </div>
        
          <div id="m8-ch4-ex5-panel" class="m8-ex-panel" style="display:none;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 5: CLINICAL TRIAL RIGOR
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Placebo Effect & Double-Blind Experimental Standards
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            A pharmaceutical company tests a novel analgesic peptide (Drug Z) for chronic knee pain. Group 1 receives Drug Z and 68% report pain reduction. Group 2 receives no pill and only 22% report pain reduction. The company claims Drug Z has a 68% therapeutic cure rate. Explain why this trial design is critically flawed and specify the mandatory control group required.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Group 1 received the active drug pill. Group 2 was an unblinded, untreated control (received nothing). Reported outcome is subjective pain reduction on a visual analog scale.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Identify the psychological and physiological confounding factor in the trial design, and formulate the proper double-blind sham/placebo control required.
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            The Placebo Effect & Hawthorne Effect: The mere psychological expectation of receiving a medical treatment triggers endogenous opioid and dopamine release in the central nervous system, producing genuine subjective symptom relief independent of pharmacological activity.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Cohort -->
          <rect x="20" y="38" width="105" height="84" rx="8" fill="#F1F5F9" stroke="#64748B" stroke-width="1.5"/>
          <text x="72" y="65" text-anchor="middle" font-size="10" font-weight="900" fill="#334155">STUDY COHORT</text>
          <text x="72" y="82" text-anchor="middle" font-size="8.5" fill="#64748B">Eligible Patients</text>
          <text x="72" y="98" text-anchor="middle" font-size="8" fill="#475569">Strict Inclusion</text>

          <!-- Randomization Gate -->
          <path d="M 130 80 L 155 80" stroke="#0F766E" stroke-width="2" marker-end="url(#m8-arr)"/>
          <circle cx="180" cy="80" r="22" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
          <text x="180" y="84" text-anchor="middle" font-size="8.5" font-weight="900" fill="#B45309">RCT</text>

          <!-- Branch to Arms -->
          <path d="M 205 70 L 235 48" stroke="#3B82F6" stroke-width="2" marker-end="url(#m8-arr-blue)"/>
          <path d="M 205 90 L 235 112" stroke="#64748B" stroke-width="2"/>

          <!-- Arm A: Drug Z -->
          <rect x="240" y="22" width="170" height="52" rx="6" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
          <text x="325" y="38" text-anchor="middle" font-size="9.5" font-weight="900" fill="#1D4ED8">ARM A: ACTIVE DRUG Z</text>
          <text x="325" y="52" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1E40AF">68% Total Response</text>
          <text x="325" y="64" text-anchor="middle" font-size="7.5" fill="#64748B">Pharmacology + Ritual</text>

          <!-- Arm B: Inert Placebo -->
          <rect x="240" y="86" width="170" height="52" rx="6" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5"/>
          <text x="325" y="102" text-anchor="middle" font-size="9.5" font-weight="900" fill="#475569">ARM B: INERT PLACEBO</text>
          <text x="325" y="116" text-anchor="middle" font-size="8.5" font-weight="800" fill="#334155">22% Placebo Response</text>
          <text x="325" y="128" text-anchor="middle" font-size="7.5" fill="#64748B">Psychological Ritual Only</text>

          <!-- Subtraction Connector -->
          <path d="M 415 48 L 440 68" stroke="#0F766E" stroke-width="1.5"/>
          <path d="M 415 112 L 440 92" stroke="#0F766E" stroke-width="1.5"/>

          <!-- True Efficacy Outcome -->
          <rect x="440" y="32" width="160" height="96" rx="8" fill="#ECFDF5" stroke="#10B981" stroke-width="2"/>
          <text x="520" y="54" text-anchor="middle" font-size="10" font-weight="900" fill="#047857">TRUE PHARMA EFFECT</text>
          <text x="520" y="78" text-anchor="middle" font-size="15" font-weight="900" fill="#0F766E">Δ = 46%</text>
          <text x="520" y="98" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803D">68% minus 22% Placebo</text>
          <text x="520" y="114" text-anchor="middle" font-size="8" fill="#64748B">Isolated Drug Potency</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Flaw in Untreated Comparison</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Group 1 experienced the psychological ritual of taking a therapeutic medication, interacting with clinicians who offered hope of relief. Group 2 knew they were receiving nothing, inducing negative expectations (nocebo effect). The 68% vs 22% difference reflects a mixture of pharmacological effect, placebo response, regression to the mean, and observer bias.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Design of Valid Placebo Control</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">The mandatory control group must receive an identical-looking, identical-tasting, inert placebo tablet (e.g., microcrystalline cellulose) administered under identical clinical protocols.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Double-Blinding Requirement</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Neither the patients nor the evaluating clinicians must know who receives Drug Z and who receives the placebo. True pharmacological efficacy is defined strictly as the incremental benefit of Drug Z OVER the placebo response (Efficacy = Drug Response - Placebo Response).</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            The trial is invalid because it failed to control for the placebo effect and clinician bias; an identical inert placebo group in a double-blind design is mandatory, and true efficacy is only demonstrated if Drug Z significantly outperforms the placebo.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Expectation of healing induces measurable endorphin release in the human brain; without a blinded placebo, psychological expectation cannot be separated from molecular pharmacology.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Assuming that a placebo control is 'doing nothing'; an identical placebo is the only scientific way to isolate pharmacological active ingredients from the context of receiving care.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            Sham surgical trials (where skin incisions are made without performing the internal procedure) showed that several orthopedic arthroscopic knee surgeries performed for decades produced no more pain relief than the sham placebo incision.
          </div>
        </div>

      </div>
    
          </div>
        
        </div>
      </div>
    

      <!-- CHAPTER KNOWLEDGE CHECK -->
      <div class="neet-card-standard" style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <h3 style="color:#0F766E; font-size:20px; margin:0;">
            Chapter 4 Knowledge Check & Concept Verification
          </h3>
          <span style="font-size:12px; font-weight:800; color:#0F766E; background:#E8F7F3; padding:4px 12px; border-radius:999px;">
            Passing Standard: 3/4 (75%)
          </span>
        </div>
        <p style="font-size:14px; color:#475569; line-height:1.6; margin:0 0 20px;">
          Select your scientific response for each problem. Each card is interactive. Submitting evaluates your answers against authoritative physiological criteria and records your progress.
        </p>

        <form id="form-m8-ch4-quiz">
          
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:750; font-size:14.5px; color:#0F172A; margin-bottom:12px; line-height:1.5;">
              1. Which statement correctly distinguishes an objective empirical measurement from a derived diagnostic interpretation?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              
              <label class="m8-opt-card" data-opt-key="A" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch4_q1" value="A" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>A.</strong> A patient reporting fatigue is an objective measurement, whereas a blood sodium of 140 mEq/L is a subjective interpretation.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="B" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch4_q1" value="B" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>B.</strong> A serum troponin of 2.8 ng/mL is an objective physical measurement, whereas declaring it definitively proves coronary thrombosis is an interpretive diagnostic inference.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="C" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch4_q1" value="C" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>C.</strong> Interpretations are always recorded by machines, while measurements are purely human opinions.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="D" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch4_q1" value="D" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>D.</strong> In clinical medicine, measurements and diagnostic interpretations are identical concepts with zero distinction.</span>
              </label>
            
            </div>
            <div id="m8-ch4-q1-fb" class="m8-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>
        
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:750; font-size:14.5px; color:#0F172A; margin-bottom:12px; line-height:1.5;">
              2. What is the core epidemiological distinction between diagnostic Sensitivity and Specificity?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              
              <label class="m8-opt-card" data-opt-key="A" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch4_q2" value="A" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>A.</strong> Sensitivity is the proportion of truly diseased individuals who test positive; Specificity is the proportion of truly healthy individuals who test negative.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="B" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch4_q2" value="B" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>B.</strong> Sensitivity measures the physical weight of the sample; Specificity measures the volume of reagent.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="C" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch4_q2" value="C" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>C.</strong> Sensitivity applies only to bacterial infections, while Specificity applies only to genetic disorders.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="D" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch4_q2" value="D" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>D.</strong> A test with high Sensitivity always produces a large number of false negative outcomes.</span>
              </label>
            
            </div>
            <div id="m8-ch4-q2-fb" class="m8-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>
        
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:750; font-size:14.5px; color:#0F172A; margin-bottom:12px; line-height:1.5;">
              3. Why does mass screening for an extremely rare disease (prevalence 0.1%) typically yield a low Positive Predictive Value (PPV), even when test specificity is 95%?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              
              <label class="m8-opt-card" data-opt-key="A" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch4_q3" value="A" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>A.</strong> Rare diseases cause automated laboratory machines to malfunction mechanically.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="B" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch4_q3" value="B" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>B.</strong> Tests for rare diseases are legally prohibited from measuring true positive patients.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="C" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch4_q3" value="C" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>C.</strong> The vast numerical majority of healthy individuals generates an absolute number of false positives that substantially outnumbers the small pool of true positives.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="D" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch4_q3" value="D" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>D.</strong> Specificities above 90% automatically convert all negative results into positive results.</span>
              </label>
            
            </div>
            <div id="m8-ch4-q3-fb" class="m8-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>
        
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:750; font-size:14.5px; color:#0F172A; margin-bottom:12px; line-height:1.5;">
              4. What is the critical clinical risk associated with a False Negative result in an initial disease screening protocol?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              
              <label class="m8-opt-card" data-opt-key="A" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch4_q4" value="A" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>A.</strong> A healthy patient is unnecessarily prescribed high-dose chemotherapy.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="B" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch4_q4" value="B" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>B.</strong> Laboratory technicians are forced to discard the entire testing apparatus.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="C" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch4_q4" value="C" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>C.</strong> The test result becomes impossible to record in electronic medical records.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="D" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch4_q4" value="D" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>D.</strong> An individual who actually has the condition is falsely reassured as healthy, leading to delayed medical intervention and potential disease progression.</span>
              </label>
            
            </div>
            <div id="m8-ch4-q4-fb" class="m8-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>
        

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-top:12px;">
            <button type="button" id="btn-submit-m8-ch4-quiz" class="btn-submit-m8-quiz" data-ch="4" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 28px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
              Submit Chapter 4 Assessment
            </button>
            <div id="m8-ch4-quiz-score-badge" style="display:none; font-size:14px; font-weight:800; padding:6px 16px; border-radius:999px;"></div>
          </div>
        </form>
      </div>
    

      <!-- SUMMARY & COMPLETION -->
      <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:16px; padding:26px; margin-bottom:30px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
          <h4 style="font-size:18px; color:#0F766E; margin:0;">Chapter 4 Mastery: What You Have Achieved</h4>
          <span style="font-size:12px; font-weight:800; color:#0F766E; background:#E8F7F3; padding:4px 12px; border-radius:999px;">
            NEET Medical Epistemology Standard
          </span>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:24px;">
          
          <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px 16px; font-size:13px; color:#334155; line-height:1.55;">
            • A positive screening test result is not a diagnostic certainty; predictive value depends directly on population disease prevalence.
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px 16px; font-size:13px; color:#334155; line-height:1.55;">
            • Medical evidence requires distinguishing objective empirical data from clinical diagnostic inferences.
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px 16px; font-size:13px; color:#334155; line-height:1.55;">
            • Observational epidemiological associations cannot establish biological causation due to unmeasured confounding variables.
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px 16px; font-size:13px; color:#334155; line-height:1.55;">
            • Double-blind placebo controls are mandatory to isolate pharmacological efficacy from the psychological placebo effect.
          </div>
        
        </div>

        <!-- BOTTOM CHAPTER NAVIGATION & COMPLETION TOOLBAR -->
        <div style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:14px; padding:18px 22px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px; box-shadow:0 2px 10px rgba(15,118,110,0.06);">
          <div>
            <button type="button" class="btn-m8-nav-prev" data-cur="4" style='background:#FFFFFF; color:#334155; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 20px; font-size:13.5px; font-weight:750; cursor:pointer; transition:all 0.15s ease; box-shadow:0 1px 4px rgba(0,0,0,0.05);'>
              ← Previous Chapter
            </button>
          </div>

          <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
            <button type="button" id="btn-complete-neet-m8-ch4" class="btn-complete-neet-m8-ch" data-ch="4" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:13px 26px; font-size:14px; font-weight:850; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25); display:inline-flex; align-items:center; gap:8px; transition:all 0.2s ease;">
              ✓ Complete Chapter 4 & Move to Chapter 5 →
            </button>

            <button type="button" class="btn-m8-nav-next" data-cur="4" style="background:#F0FDFA; color:#0F766E; border:1.5px solid #0F766E; border-radius:10px; padding:12px 20px; font-size:13.5px; font-weight:750; cursor:pointer; transition:all 0.15s ease;">
              Next Chapter →
            </button>
          </div>
        </div>
      </div>
    
    </div>
  `;
};


// ================= SECTION 6: CHAPTER 5 TEXTBOOK & EXAMPLES ================


window.renderNEETM8Chapter5 = function() {
  return `
    <div class="neet-chapter-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 20px;">
      
      <!-- HERO HEADER -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #0D9488 50%, #1E40AF 100%); border-radius:20px; padding:36px 32px; color:#ffffff; margin-bottom:30px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:5px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.5px; margin-bottom:12px;">
          <span>MODULE 8 • CHAPTER 5</span>
        </div>
        <h1 style="font-size:30px; font-weight:900; margin:0 0 10px; line-height:1.25; color:#FFFFFF !important;">
          THE INTEGRATED NEET PROBLEM-SOLVING ARENA
        </h1>
        <p style="font-size:16px; font-weight:700; color:#CCFBF1; margin:0 0 8px;">Biology + Chemistry + Physics + Logic</p>
        <p style="font-size:15px; line-height:1.7; max-width:840px; margin:0; opacity:0.95; color:#E8F7F3;">
          Tackle composite multi-disciplinary examination scenarios. Deconstruct complex problems into primitive sub-components, map cross-science mechanisms, and debug flawed student reasoning chains.
        </p>
      </div>
    

        <!-- SECTION 1: THE SYNTHESIS FRAMEWORK -->
        <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
          <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
            1. The 6-Step Multi-Disciplinary Problem-Solving Protocol
          </h3>
          <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
            The highest-scoring NEET candidates do not view exam questions as tests of isolated memory. They deploy a structured algorithmic protocol that breaks composite clinical scenarios into transparent, solvable components:
          </p>

          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:10px; margin-bottom:16px;">
            <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:8px; padding:10px; text-align:center;">
              <span style="font-size:10px; font-weight:850; color:#64748B;">STEP 1</span>
              <strong style="display:block; font-size:12.5px; color:#0F172A; margin:2px 0;">READ</strong>
              <span style="font-size:11px; color:#475569;">Extract empirical givens & constraints.</span>
            </div>
            <div style="background:#F0F9FF; border:1px solid #BAE6FD; border-radius:8px; padding:10px; text-align:center;">
              <span style="font-size:10px; font-weight:850; color:#0284C7;">STEP 2</span>
              <strong style="display:block; font-size:12.5px; color:#0369A1; margin:2px 0;">IDENTIFY</strong>
              <span style="font-size:11px; color:#475569;">Pinpoint specific target variable.</span>
            </div>
            <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:8px; padding:10px; text-align:center;">
              <span style="font-size:10px; font-weight:850; color:#0F766E;">STEP 3</span>
              <strong style="display:block; font-size:12.5px; color:#115E59; margin:2px 0;">REPRESENT</strong>
              <span style="font-size:11px; color:#475569;">Sketch diagram or equilibrium equation.</span>
            </div>
            <div style="background:#FEF3C7; border:1px solid #FDE68A; border-radius:8px; padding:10px; text-align:center;">
              <span style="font-size:10px; font-weight:850; color:#D97706;">STEP 4</span>
              <strong style="display:block; font-size:12.5px; color:#92400E; margin:2px 0;">CONNECT</strong>
              <span style="font-size:11px; color:#475569;">Select physical or chemical law.</span>
            </div>
            <div style="background:#F5F3FF; border:1px solid #DDD6FE; border-radius:8px; padding:10px; text-align:center;">
              <span style="font-size:10px; font-weight:850; color:#7C3AED;">STEP 5</span>
              <strong style="display:block; font-size:12.5px; color:#5B21B6; margin:2px 0;">SOLVE</strong>
              <span style="font-size:11px; color:#475569;">Execute units-checked deduction.</span>
            </div>
            <div style="background:#ECFDF5; border:1px solid #A7F3D0; border-radius:8px; padding:10px; text-align:center;">
              <span style="font-size:10px; font-weight:850; color:#059669;">STEP 6</span>
              <strong style="display:block; font-size:12.5px; color:#047857; margin:2px 0;">CHECK</strong>
              <span style="font-size:11px; color:#475569;">Verify physiological realism.</span>
            </div>
          </div>
        </div>

        <!-- SECTION 2: KNOWLEDGE CONNECTION STAR MAP -->
        ${window.renderNEETM8KnowledgeStarMap ? window.renderNEETM8KnowledgeStarMap() : ""}
        

      <!-- SECTION: 5 WORKED CLINICAL EXAMPLES -->
      <div class="neet-card-standard" style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <h3 style="color:#0F766E; font-size:20px; margin:0;">
            Structured Clinical Worked Examples (9-Part Standard)
          </h3>
          <span style="font-size:12px; color:#64748B; font-weight:700;">5 Multi-Step Problems with High-Yield Blueprints</span>
        </div>
        <p style="font-size:14px; color:#475569; line-height:1.6; margin:0 0 16px;">
          Examine each case through the complete 9-part rigorous scientific progression: Question, Givens, Target, Governing Concept, Biophysical Schematic, Step-by-Step Reasoning, Authoritative Answer, Why, Common Trap, and Domain Transfer.
        </p>

        <!-- 5 Tabs -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:20px;" id="m8-ch5-ex-tabs">
          
          <button type="button" class="m8-ex-tab-btn" data-ch="5" data-ex="1" style="padding:9px 15px; border:1.5px solid #0F766E; background:#0F766E; color:#FFFFFF; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 1: Vascular Hemodynamics
          </button>
        
          <button type="button" class="m8-ex-tab-btn" data-ch="5" data-ex="2" style="padding:9px 15px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 2: ATP Thermodynamics
          </button>
        
          <button type="button" class="m8-ex-tab-btn" data-ch="5" data-ex="3" style="padding:9px 15px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 3: Countercurrent Gradient
          </button>
        
          <button type="button" class="m8-ex-tab-btn" data-ch="5" data-ex="4" style="padding:9px 15px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 4: Acid-Base Chemistry
          </button>
        
          <button type="button" class="m8-ex-tab-btn" data-ch="5" data-ex="5" style="padding:9px 15px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 5: Dehydration Integration
          </button>
        
        </div>

        <!-- 5 Panels -->
        <div>
          
          <div id="m8-ch5-ex1-panel" class="m8-ex-panel" style="display:block;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 1: PHYSICS + PHYSIOLOGY
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Poiseuille's Fourth-Power Resistance Law
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            A systemic arteriole undergoes vasoconstriction, reducing its internal lumen radius by 20% (r_new = 0.80 r_initial). Assuming vessel length, blood viscosity, and upstream perfusion pressure remain constant, calculate the fold-increase in vascular resistance and the percentage reduction in blood flow through the arteriole.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Poiseuille's law of laminar fluid flow: Flow Q = (ΔP × π × r⁴) / (8 × η × L). Resistance R = (8 × η × L) / (π × r⁴), meaning Resistance is inversely proportional to radius to the fourth power: R ∝ 1 / r⁴. Initial radius = r. New radius = 0.80 r.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Calculate the factor by which resistance increases (R_new / R_initial) and the resulting percentage drop in volumetric flow rate (Q).
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Poiseuille's Equation & Hagen-Poiseuille Resistance: Because resistance varies inversely with the fourth power of the radius (r⁴), even modest alterations in arteriolar caliber produce dramatic shifts in vascular resistance and tissue perfusion.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Baseline Arteriole Node -->
          <circle cx="120" cy="80" r="44" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2.5"/>
          <text x="120" y="72" text-anchor="middle" font-size="11" font-weight="900" fill="#1D4ED8">BASELINE</text>
          <text x="120" y="86" text-anchor="middle" font-size="9.5" font-weight="750" fill="#0F172A">Radius = r</text>
          <text x="120" y="100" text-anchor="middle" font-size="8.5" fill="#475569">Resistance R = 1.0</text>
          <text x="120" y="142" text-anchor="middle" font-size="9" font-weight="850" fill="#2563EB">Flow Q = 100%</text>

          <!-- Constriction Arrow -->
          <path d="M 180 80 L 260 80" stroke="#EF4444" stroke-width="2.5" marker-end="url(#m8-arr-red)"/>
          <text x="220" y="72" text-anchor="middle" font-size="8.5" font-weight="850" fill="#DC2626">-20% Radius</text>

          <!-- Constricted Arteriole Node -->
          <circle cx="320" cy="80" r="35" fill="#FEE2E2" stroke="#EF4444" stroke-width="2.5"/>
          <text x="320" y="72" text-anchor="middle" font-size="10.5" font-weight="900" fill="#B91C1C">CONSTRICTED</text>
          <text x="320" y="86" text-anchor="middle" font-size="9" font-weight="750" fill="#0F172A">Radius = 0.80 r</text>
          <text x="320" y="100" text-anchor="middle" font-size="8.5" font-weight="800" fill="#DC2626">R = 2.44x (+144%)</text>
          <text x="320" y="142" text-anchor="middle" font-size="9" font-weight="850" fill="#DC2626">Flow Q = 41% (-59% drop!)</text>

          <!-- Poiseuille Law Formula Box -->
          <rect x="420" y="28" width="175" height="104" rx="8" fill="#FFFFFF" stroke="#0F766E" stroke-width="2"/>
          <text x="507" y="50" text-anchor="middle" font-size="10" font-weight="900" fill="#0F766E">POISEUILLE LAW</text>
          <text x="507" y="72" text-anchor="middle" font-size="13" font-weight="900" fill="#0F172A">R ∝ 1 / r⁴</text>
          <text x="507" y="92" text-anchor="middle" font-size="9" fill="#475569">0.8⁴ = 0.4096 Flow</text>
          <text x="507" y="110" text-anchor="middle" font-size="8.5" font-weight="800" fill="#B91C1C">4th Power Sensitivity</text>
          <text x="507" y="124" text-anchor="middle" font-size="7.5" fill="#64748B">Explains Hypertension Crisis</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Compute Fourth-Power Radius Ratio</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">(r_new / r_initial)⁴ = (0.80)⁴ = 0.80 × 0.80 × 0.80 × 0.80 = 0.4096.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Calculate Resistance Increase</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">R_new / R_initial = 1 / (0.80)⁴ = 1 / 0.4096 ≈ 2.441. Arteriolar resistance increases by a factor of ~2.44 (a 144% surge in resistance).</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Determine Flow Rate Reduction</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Since Q = ΔP / R and ΔP is constant, Q_new / Q_initial = 1 / 2.441 = 0.4096. Blood flow is reduced to 40.96% of its baseline value, representing a 59.04% reduction in volumetric perfusion.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            Vascular resistance increases by ~2.44-fold (+144%), and blood flow drops by ~59%. A mere 20% reduction in lumen radius eliminates more than half of all tissue blood flow.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Fluid flowing through a tube experiences viscous shear stress against the vessel walls; narrowing the lumen forces a much greater fraction of fluid layers into high-shear frictional contact.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Applying a linear or squared relationship (thinking resistance increases by 20% or 44%), forgetting the critical fourth-power exponent.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            Arterioles are the primary resistance vessels of the human cardiovascular system; by modulating arteriolar smooth muscle tone through sympathetic alpha-1 receptors, the body fine-tunes total peripheral resistance (TPR) and systemic arterial blood pressure.
          </div>
        </div>

      </div>
    
          </div>
        
          <div id="m8-ch5-ex2-panel" class="m8-ex-panel" style="display:none;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 2: CHEMISTRY + BIOCHEMISTRY
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Bioenergetics & Free Energy Efficiency of Aerobic Glycolysis
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            The standard Gibbs free energy change for the complete combustion of one mole of glucose is ΔG°' = -2,870 kJ/mol. In human cells, complete aerobic respiration yields approximately 30 to 32 moles of ATP per mole of glucose. Under physiological intracellular conditions, ATP synthesis requires approximately +50 kJ/mol. Calculate the thermodynamic efficiency of mitochondrial cellular respiration and deduce the fate of the remaining energy.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Total input chemical potential energy (combustion of 1 mole glucose) = 2,870 kJ. Total moles of ATP synthesized = 30 to 32 moles. Physiological energy stored per mole of ATP = +50 kJ/mol.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Calculate the percentage of glucose free energy captured in the high-energy phosphoanhydride bonds of ATP, and account for the remaining uncaptured energy.
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Second Law of Thermodynamics & Biological Efficiency: In any spontaneous biological energy conversion, entropy increases; no heat engine or metabolic pathway is 100% efficient, and non-conserved Gibbs free energy is dissipated as thermal energy (heat).
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- 100% Free Energy Input -->
          <rect x="25" y="28" width="150" height="104" rx="8" fill="#EEF2FF" stroke="#6366F1" stroke-width="2"/>
          <text x="100" y="50" text-anchor="middle" font-size="10" font-weight="900" fill="#4338CA">GLUCOSE ΔG</text>
          <text x="100" y="72" text-anchor="middle" font-size="13" font-weight="900" fill="#0F172A">2,870 kJ / mol</text>
          <text x="100" y="92" text-anchor="middle" font-size="8.5" fill="#475569">1 Mole Hexose</text>
          <text x="100" y="112" text-anchor="middle" font-size="8" fill="#6366F1">Total Thermodynamic Yield</text>

          <!-- Diverging Arrows -->
          <path d="M 185 62 L 225 48" stroke="#16A34A" stroke-width="2" marker-end="url(#m8-arr)"/>
          <path d="M 185 98 L 225 112" stroke="#EF4444" stroke-width="2" marker-end="url(#m8-arr-red)"/>

          <!-- Useful ATP Energy -->
          <rect x="230" y="22" width="180" height="52" rx="6" fill="#ECFDF5" stroke="#10B981" stroke-width="1.5"/>
          <text x="320" y="40" text-anchor="middle" font-size="9.5" font-weight="900" fill="#047857">STORED IN ATP (34% - 52%)</text>
          <text x="320" y="56" text-anchor="middle" font-size="9" font-weight="850" fill="#0F766E">30-32 Moles ATP = 1,500-1,600 kJ</text>
          <text x="320" y="68" text-anchor="middle" font-size="7.5" fill="#475569">Mechanical &amp; Biosynthetic Work</text>

          <!-- Heat Dissipation -->
          <rect x="230" y="86" width="180" height="52" rx="6" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.5"/>
          <text x="320" y="104" text-anchor="middle" font-size="9.5" font-weight="900" fill="#B91C1C">DISSIPATED HEAT (48% - 66%)</text>
          <text x="320" y="120" text-anchor="middle" font-size="9" font-weight="850" fill="#DC2626">1,270 - 1,370 kJ Released</text>
          <text x="320" y="132" text-anchor="middle" font-size="7.5" fill="#475569">Second Law of Thermodynamics</text>

          <!-- Mammalian Homeothermy Role -->
          <rect x="430" y="28" width="165" height="104" rx="8" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.5"/>
          <text x="512" y="50" text-anchor="middle" font-size="9.5" font-weight="900" fill="#B45309">BIOLOGICAL BENEFIT</text>
          <text x="512" y="74" text-anchor="middle" font-size="14" font-weight="900" fill="#0F172A">37.0°C</text>
          <text x="512" y="94" text-anchor="middle" font-size="8.5" font-weight="800" fill="#B45309">Endothermic Homeothermy</text>
          <text x="512" y="112" text-anchor="middle" font-size="8" fill="#475569">Maintains Optimal Enzymatic</text>
          <text x="512" y="124" text-anchor="middle" font-size="7.5" fill="#64748B">Catalysis Independently</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Compute Useful Energy Captured in ATP</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">For 30 ATP: Useful energy = 30 mol × 50 kJ/mol = 1,500 kJ. For 32 ATP: Useful energy = 32 mol × 50 kJ/mol = 1,600 kJ.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Calculate Thermodynamic Efficiency Percentage</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Efficiency (30 ATP) = (1,500 kJ / 2,870 kJ) × 100% ≈ 52.3% (under physiological conditions). Under standard thermodynamic conditions (ΔG° = 30.5 kJ/mol), efficiency = (32 × 30.5 / 2870) × 100% ≈ 34.0%.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Thermodynamic Fate of Unconserved Energy</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">The remaining ~48% to 66% of Gibbs free energy (~1,270 to 1,370 kJ/mol) cannot be captured as chemical work. It is dissipated into cellular water as heat, which serves the vital physiological role of maintaining endothermic core body temperature at 37°C.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            Cellular respiration achieves ~34% to 52% thermodynamic efficiency; the remaining ~48% to 66% of free energy is dissipated as heat, which endothermic mammals harness to maintain 37.0°C homeothermy.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            According to the Second Law of Thermodynamics, all real irreversible processes generate entropy; energy conversions must dissipate heat to maintain net positive cosmic entropy.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Viewing uncaptured energy as 'wasteful biological error' rather than an essential evolutionary adaptation that provides homeothermic heat.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            In brown adipose tissue, uncoupling protein-1 (UCP1 / thermogenin) dissipates the mitochondrial proton gradient without synthesizing ATP, converting 100% of fuel energy directly into non-shivering thermogenesis in neonates.
          </div>
        </div>

      </div>
    
          </div>
        
          <div id="m8-ch5-ex3-panel" class="m8-ex-panel" style="display:none;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 3: PHYSICS + RENAL PHYSIOLOGY
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Renal Medullary Osmotic Multiplier & Loop of Henle
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            Explain how the anatomical hairpin geometry of the juxtamedullary nephron Loop of Henle, combined with differential permeability to water and NaCl, generates a 1,200 mOsm/kg hypertonic medullary gradient from a 300 mOsm/kg isotonic cortical baseline. Detail the active vs passive transport steps.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Renal cortex is isotonic to plasma at ~300 mOsm/kg. Deep inner renal medulla reaches a hypertonic maximum of ~1,200 mOsm/kg. The Loop of Henle consists of a descending thin limb and an ascending limb (thick ascending limb, TAL). Fluid moves in countercurrent directions.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              The biophysical mechanism of countercurrent multiplication that magnifies a small single horizontal gradient (~200 mOsm/kg) into a large longitudinal vertical gradient (900 mOsm/kg).
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Countercurrent Multiplication & Differential Membrane Permeability: The descending limb is highly permeable to water via AQP1 but impermeable to NaCl; the thick ascending limb actively pumps NaCl out via NKCC2 co-transporters but is completely impermeable to water.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Cortex / Medulla Boundary Labels -->
          <rect x="12" y="28" width="105" height="32" rx="4" fill="#F0F9FF" stroke="#0284C7" stroke-width="1"/>
          <text x="64" y="48" text-anchor="middle" font-size="8.5" font-weight="900" fill="#0284C7">CORTEX: 300 mOsm</text>

          <rect x="12" y="100" width="105" height="32" rx="4" fill="#FEF2F2" stroke="#EF4444" stroke-width="1"/>
          <text x="64" y="120" text-anchor="middle" font-size="8.5" font-weight="900" fill="#B91C1C">MEDULLA: 1200 mOsm</text>

          <!-- Hairpin Nephron Loop -->
          <!-- Descending limb (Blue: Permeable to H2O) -->
          <line x1="220" y1="30" x2="220" y2="120" stroke="#0284C7" stroke-width="5"/>
          <!-- Bend -->
          <path d="M 220 120 Q 255 145, 290 120" fill="none" stroke="#64748B" stroke-width="5"/>
          <!-- Ascending limb (Red: Active NaCl pump, water impermeable) -->
          <line x1="290" y1="120" x2="290" y2="30" stroke="#EF4444" stroke-width="5"/>

          <!-- Water Outflow Arrows with Protective Badges -->
          <path d="M 210 60 L 135 60" stroke="#0284C7" stroke-width="2" marker-end="url(#m8-arr-blue)"/>
          <rect x="135" y="42" width="70" height="15" rx="3" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="1"/>
          <text x="170" y="53" text-anchor="middle" font-size="7.5" font-weight="850" fill="#0284C7">H2O (AQP1)</text>

          <path d="M 210 95 L 135 95" stroke="#0284C7" stroke-width="2" marker-end="url(#m8-arr-blue)"/>
          <rect x="135" y="78" width="70" height="15" rx="3" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="1"/>
          <text x="170" y="89" text-anchor="middle" font-size="7.5" font-weight="850" fill="#0284C7">Osmosis</text>

          <!-- Salt Pumping Arrows -->
          <path d="M 300 60 L 340 60" stroke="#EF4444" stroke-width="2" marker-end="url(#m8-arr-red)"/>
          <text x="345" y="56" text-anchor="start" font-size="8" font-weight="900" fill="#DC2626">NaCl (NKCC2)</text>

          <path d="M 300 95 L 340 95" stroke="#EF4444" stroke-width="2" marker-end="url(#m8-arr-red)"/>
          <text x="345" y="91" text-anchor="start" font-size="8" font-weight="900" fill="#DC2626">Active Salt Pump</text>

          <!-- Multiplier Takeaway Box -->
          <rect x="445" y="28" width="155" height="104" rx="8" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.5"/>
          <text x="522" y="48" text-anchor="middle" font-size="9" font-weight="900" fill="#0F766E">SINGLE EFFECT</text>
          <text x="522" y="66" text-anchor="middle" font-size="8.5" fill="#475569">Horizontal: 200 mOsm</text>
          <text x="522" y="86" text-anchor="middle" font-size="9" font-weight="900" fill="#047857">MULTIPLIED TO</text>
          <text x="522" y="106" text-anchor="middle" font-size="13" font-weight="900" fill="#0F766E">1200 mOsm</text>
          <text x="522" y="122" text-anchor="middle" font-size="7.5" fill="#64748B">Vertical Gradient Formed</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Step 1: Active Transport in Ascending Limb (Single Effect)</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">The thick ascending limb uses basolateral Na+/K+ ATPase to power apical Na+-K+-2Cl- (NKCC2) co-transporters, pumping NaCl out of the tubular lumen into the medullary interstitium. Because the TAL is strictly impermeable to water, this creates a maximum horizontal gradient of ~200 mOsm/kg between the lumen and interstitium.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Step 2: Passive Osmotic Equilibration in Descending Limb</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">As isotonic tubular fluid (300 mOsm/kg) flows down the descending limb, it encounters the hypertonic medullary interstitium. Because the descending limb is water-permeable (abundant AQP1) but solute-impermeable, water diffuses out by osmosis, concentrating the luminal tubular fluid.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Step 3: Countercurrent Flow and Multiplication</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">New isotonic fluid enters from the glomerulus, pushing the newly concentrated fluid down into the hairpin bend and up into the ascending limb. The TAL now pumps NaCl from a much more concentrated starting fluid (e.g. 400, then 600, then 800 mOsm/kg), progressively building the deep medullary interstitium up to 1,200 mOsm/kg.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            Active NKCC2 transport of NaCl out of the water-impermeable ascending limb creates a 200 mOsm/kg single gradient; countercurrent fluid flow continuously presents concentrated fluid to the pump, multiplying this into a massive 1,200 mOsm/kg vertical medullary gradient.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Without countercurrent flow in opposite directions, active transport could only establish a 200 mOsm/kg gradient; hairpin geometry multiplies the horizontal effect longitudinally.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Thinking the Loop of Henle is surrounded by active water pumps; biological membranes have no molecular water pumps—water flux is strictly passive down osmotic gradients created by active salt transport.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            Loop diuretics (e.g., Furosemide) inhibit the NKCC2 co-transporter in the thick ascending limb, abolishing the medullary hypertonic gradient and preventing the kidney from concentrating urine, resulting in profound diuresis.
          </div>
        </div>

      </div>
    
          </div>
        
          <div id="m8-ch5-ex4-panel" class="m8-ex-panel" style="display:none;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 4: CHEMISTRY + PULMONARY PHYSIOLOGY
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Henderson-Hasselbalch Equation & Respiratory Compensation
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            A patient experiences an acute panic attack, hyperventilating continuously for 15 minutes. Arterial blood gas shows PaCO2 has dropped from 40 mmHg to 20 mmHg, while plasma bicarbonate ([HCO3-]) remains at 24 mEq/L. Given the Henderson-Hasselbalch equation (pH = 6.1 + log([HCO3-] / (0.03 × PaCO2))), calculate the patient's arterial pH and classify the acid-base disorder.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Henderson-Hasselbalch equation: pH = 6.1 + log([HCO3-] / (0.03 × PaCO2)). Carbonic acid solubility factor for PaCO2 = 0.03 mEq/L per mmHg. Baseline values: PaCO2 = 40 mmHg, [HCO3-] = 24 mEq/L, baseline pH = 6.1 + log(24 / 1.2) = 6.1 + log(20) = 6.1 + 1.30 = 7.40. Patient values: PaCO2 = 20 mmHg, [HCO3-] = 24 mEq/L.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Calculate the new arterial pH, classify the clinical acid-base disorder, and describe Le Chatelier's equilibrium shift.
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Henderson-Hasselbalch Equilibrium & Respiratory Alkalosis: CO2 + H2O ⇌ H2CO3 ⇌ H+ + HCO3-. Venting CO2 shifts equilibrium left by Le Chatelier's principle, consuming free H+ ions and elevating arterial pH.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Equilibrium Header Equation -->
          <text x="310" y="26" text-anchor="middle" font-size="12" font-weight="900" fill="#0F766E">CO2 + H2O ⇌ H2CO3 ⇌ H+ + HCO3-</text>

          <!-- Baseline State Card -->
          <rect x="25" y="38" width="265" height="96" rx="8" fill="#F0FDF4" stroke="#16A34A" stroke-width="1.5"/>
          <text x="157" y="58" text-anchor="middle" font-size="10" font-weight="900" fill="#15803D">BASELINE (NORMAL EUMIC STATE)</text>
          <text x="157" y="76" text-anchor="middle" font-size="9" fill="#0F172A">PaCO2 = 40 mmHg • [HCO3-] = 24 mEq/L</text>
          <text x="157" y="94" text-anchor="middle" font-size="9" font-weight="750" fill="#15803D">Buffer Ratio = 20 : 1</text>
          <text x="157" y="116" text-anchor="middle" font-size="13" font-weight="900" fill="#166534">pH = 7.40</text>

          <!-- Hyperventilation Card -->
          <rect x="330" y="38" width="265" height="96" rx="8" fill="#FEF2F2" stroke="#EF4444" stroke-width="2"/>
          <text x="462" y="58" text-anchor="middle" font-size="10" font-weight="900" fill="#DC2626">ACUTE HYPERVENTILATION</text>
          <text x="462" y="76" text-anchor="middle" font-size="9" fill="#0F172A">PaCO2 drops to 20 mmHg (Blows off CO2)</text>
          <text x="462" y="94" text-anchor="middle" font-size="9" font-weight="800" fill="#B91C1C">Buffer Ratio = 24 / 0.6 = 40 : 1 (Doubled!)</text>
          <text x="462" y="116" text-anchor="middle" font-size="13" font-weight="900" fill="#DC2626">pH = 7.70 (Respiratory Alkalosis)</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Compute Dissolved CO2 Concentration</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Dissolved CO2 (acidic component) = 0.03 × PaCO2 = 0.03 × 20 mmHg = 0.60 mEq/L.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Evaluate Base-to-Acid Ratio</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Ratio = [HCO3-] / (0.03 × PaCO2) = 24 / 0.60 = 40. Normal ratio is 20 (yielding log(20) = 1.301). Here, the ratio has doubled to 40.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Calculate Arterial pH</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">pH = 6.1 + log(40) = 6.1 + (log(4) + log(10)) = 6.1 + (0.602 + 1.0) = 6.1 + 1.602 = 7.70.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            Arterial pH rises to 7.70; the condition is acute respiratory alkalosis with an uncompensated base-to-acid ratio of 40:1.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Hyperventilation rapidly blows off carbon dioxide via the lungs; by Le Chatelier's principle, carbonic acid dissociates into CO2 and H2O, drawing H+ ions out of solution and elevating the pH.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Expecting the kidneys to instantly compensate by excreting bicarbonate; renal tubular compensation takes 24–48 hours to manifest, leaving acute hyperventilation uncompensated in the first minutes.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            Severe alkalosis (pH 7.70) increases the negative charge on plasma albumin, causing albumin to bind free ionized calcium (Ca2+); this causes acute hypocalcemic tetany (carpopedal spasms and paresthesias).
          </div>
        </div>

      </div>
    
          </div>
        
          <div id="m8-ch5-ex5-panel" class="m8-ex-panel" style="display:none;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 5: CROSS-DISCIPLINARY SYNTHESIS
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Multi-System Synthesis: Neural, Endocrine, Renal & Hemodynamics
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            A desert explorer is lost without water for 24 hours under a 38°C sun. Blood volume has decreased by 12%, and plasma osmolarity is 312 mOsm/kg. Synthesize the integrated physiological and biochemical response across: (1) Cardiopulmonary Hemodynamics, (2) Hypothalamic Neuroendocrine signaling, (3) Renal Tubular reabsorption, and (4) Cellular Fluid Shifts.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Dehydration produces dual physiological insults: Hypovolemia (12% loss of intravascular blood volume) and Hypertonicity (plasma osmolarity elevated to 312 mOsm/kg, above normal 290 mOsm/kg).
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Trace the coordinated cross-disciplinary feedback mechanisms linking physics (hydrostatic pressure), chemistry (osmotic equilibrium), and biology (endocrine signaling).
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Integrated Homeostatic Stress Response: Low volume triggers arterial baroreceptors and the Renin-Angiotensin-Aldosterone System (RAAS); high osmolarity triggers hypothalamic osmoreceptors and ADH; osmotic pressure shifts water from the intracellular to extracellular compartment.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Central Stimulus: Dehydration -->
          <circle cx="85" cy="80" r="42" fill="#FEF2F2" stroke="#EF4444" stroke-width="2"/>
          <text x="85" y="68" text-anchor="middle" font-size="10" font-weight="900" fill="#DC2626">DEHYDRATION</text>
          <text x="85" y="82" text-anchor="middle" font-size="8.5" font-weight="800" fill="#991B1B">Vol -12% Deficit</text>
          <text x="85" y="96" text-anchor="middle" font-size="8" fill="#475569">Osm 312 mOsm</text>

          <!-- Branch 1 Arrow (Top) -->
          <path d="M 130 65 L 180 48" stroke="#3B82F6" stroke-width="2" marker-end="url(#m8-arr-blue)"/>

          <!-- Loop 1: Cardiovascular Baroreceptor -->
          <rect x="185" y="20" width="210" height="52" rx="6" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
          <text x="290" y="38" text-anchor="middle" font-size="9" font-weight="900" fill="#1D4ED8">1. BARORECEPTOR REFLEX</text>
          <text x="290" y="52" text-anchor="middle" font-size="8" font-weight="750" fill="#1E40AF">Sympathetic Tone ↑</text>
          <text x="290" y="64" text-anchor="middle" font-size="7.5" fill="#475569">Tachycardia + Peripheral Vasoconstriction</text>

          <!-- Branch 2 Arrow (Bottom) -->
          <path d="M 130 95 L 180 112" stroke="#10B981" stroke-width="2" marker-end="url(#m8-arr)"/>

          <!-- Loop 2: Endocrine RAAS & ADH -->
          <rect x="185" y="88" width="210" height="52" rx="6" fill="#ECFDF5" stroke="#10B981" stroke-width="1.5"/>
          <text x="290" y="106" text-anchor="middle" font-size="9" font-weight="900" fill="#047857">2. RAAS &amp; ADH AXIS</text>
          <text x="290" y="120" text-anchor="middle" font-size="8" font-weight="750" fill="#065F46">Aldosterone (Na+) + AQP2 (H2O)</text>
          <text x="290" y="132" text-anchor="middle" font-size="7.5" fill="#475569">Max Oliguria (1200 mOsm/kg)</text>

          <!-- Converging Arrows to Fluid Shift -->
          <path d="M 400 46 L 425 68" stroke="#F59E0B" stroke-width="1.5"/>
          <path d="M 400 114 L 425 92" stroke="#F59E0B" stroke-width="1.5"/>

          <!-- Cellular Fluid Shift Outcome -->
          <rect x="425" y="28" width="175" height="104" rx="8" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2"/>
          <text x="512" y="48" text-anchor="middle" font-size="9.5" font-weight="900" fill="#B45309">3. CELLULAR WATER SHIFT</text>
          <text x="512" y="68" text-anchor="middle" font-size="8.5" font-weight="750" fill="#0F172A">Osmotic draw from ICF to ECF</text>
          <text x="512" y="86" text-anchor="middle" font-size="8" fill="#475569">Cells shrink to preserve</text>
          <text x="512" y="102" text-anchor="middle" font-size="10" font-weight="900" fill="#0F766E">Circulatory Perfusion</text>
          <text x="512" y="118" text-anchor="middle" font-size="7.5" fill="#64748B">Brain &amp; Coronary Priority</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: 1. Hemodynamic Response (Baroreceptor Reflex)</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Decreased blood volume reduces venous return and cardiac stroke volume. Carotid and aortic baroreceptors decrease firing rates, disinhibiting the medullary vasomotor center. Sympathetic tone surges: heart rate increases to maintain cardiac output, and peripheral arterioles constrict to defend mean arterial pressure.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: 2. Endocrine Activation (RAAS & ADH)</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Renal hypoperfusion and sympathetic stimulation trigger juxtaglomerular cells to secrete Renin. Renin cleaves hepatic angiotensinogen into Angiotensin I, converted to Angiotensin II by pulmonary ACE. Angiotensin II triggers adrenal aldosterone secretion and direct vasoconstriction. Simultaneously, hypothalamic osmoreceptors stimulate posterior pituitary ADH secretion.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: 3. Renal Tubular Conservation</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Aldosterone upregulates epithelial sodium channels (ENaC) and Na+/K+ pumps in the distal nephron to reabsorb Na+. ADH inserts AQP2 channels into collecting ducts to maximize water reabsorption. Glomerular filtration rate (GFR) drops to minimize fluid loss; urine volume drops below 30 mL/hr at maximum concentration (1,200 mOsm/kg).</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 4: 4. Cellular Fluid Shift (Osmotic Physics)</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Hyperosmolar extracellular fluid draws water out of intracellular fluid compartments by osmosis. Cells throughout the body shrink slightly, sacrificing intracellular volume to preserve intravascular blood volume and prevent circulatory collapse.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            Baroreceptors surge sympathetic tone to support blood pressure; RAAS and ADH maximize renal Na+ and water conservation, producing concentrated oliguria; osmotic gradients draw water from intracellular spaces into the vascular tree to prevent circulatory collapse.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            The cardiovascular system requires a minimum intravascular volume to generate perfusion pressure; preserving blood flow to the brain and heart takes priority over intracellular hydration.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Analyzing dehydration solely as 'feeling thirsty', ignoring the complex hemodynamic baroreceptor reflexes and intracellular-to-extracellular osmotic fluid shifts.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            In severe diabetic ketoacidosis, osmotic diuresis from massive glycosuria causes profound hypovolemic dehydration, triggering this exact multi-system compensatory cascade.
          </div>
        </div>

      </div>
    
          </div>
        
        </div>
      </div>
    

      <!-- CHAPTER KNOWLEDGE CHECK -->
      <div class="neet-card-standard" style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <h3 style="color:#0F766E; font-size:20px; margin:0;">
            Chapter 5 Knowledge Check & Concept Verification
          </h3>
          <span style="font-size:12px; font-weight:800; color:#0F766E; background:#E8F7F3; padding:4px 12px; border-radius:999px;">
            Passing Standard: 3/4 (75%)
          </span>
        </div>
        <p style="font-size:14px; color:#475569; line-height:1.6; margin:0 0 20px;">
          Select your scientific response for each problem. Each card is interactive. Submitting evaluates your answers against authoritative physiological criteria and records your progress.
        </p>

        <form id="form-m8-ch5-quiz">
          
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:750; font-size:14.5px; color:#0F172A; margin-bottom:12px; line-height:1.5;">
              1. According to Poiseuille's law of fluid dynamics, how is vascular resistance (R) related to vessel lumen radius (r)?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              
              <label class="m8-opt-card" data-opt-key="A" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch5_q1" value="A" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>A.</strong> Resistance is directly proportional to vessel radius (R ∝ r).</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="B" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch5_q1" value="B" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>B.</strong> Resistance is inversely proportional to the square of radius (R ∝ 1/r²).</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="C" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch5_q1" value="C" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>C.</strong> Resistance is inversely proportional to the fourth power of radius (R ∝ 1/r⁴); reducing radius by half increases resistance 16-fold.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="D" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch5_q1" value="D" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>D.</strong> Resistance is completely independent of vessel radius.</span>
              </label>
            
            </div>
            <div id="m8-ch5-q1-fb" class="m8-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>
        
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:750; font-size:14.5px; color:#0F172A; margin-bottom:12px; line-height:1.5;">
              2. Under physiological intracellular conditions, complete aerobic oxidation of one mole of glucose yielding ~30–32 ATP achieves what approximate thermodynamic efficiency?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              
              <label class="m8-opt-card" data-opt-key="A" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch5_q2" value="A" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>A.</strong> Approximately 34% to 52%, with the remaining free energy dissipated as heat to maintain 37°C homeothermy.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="B" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch5_q2" value="B" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>B.</strong> Exactly 100%, with zero energy dissipated as heat.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="C" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch5_q2" value="C" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>C.</strong> Less than 1%, because biological cells violate the first law of thermodynamics.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="D" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch5_q2" value="D" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>D.</strong> Exactly 99.9%, with all energy stored in mitochondrial proteins.</span>
              </label>
            
            </div>
            <div id="m8-ch5-q2-fb" class="m8-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>
        
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:750; font-size:14.5px; color:#0F172A; margin-bottom:12px; line-height:1.5;">
              3. When solving composite multi-disciplinary NEET questions combining physics, chemistry, and biology, what is the most scientifically sound initial step?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              
              <label class="m8-opt-card" data-opt-key="A" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch5_q3" value="A" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>A.</strong> Guess the most complex-sounding scientific terminology from the four options.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="B" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch5_q3" value="B" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>B.</strong> Isolate the givens, identify the target variable, and map the underlying governing physical or chemical laws before calculating.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="C" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch5_q3" value="C" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>C.</strong> Assume that physics formulas cannot apply to living human tissues.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="D" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch5_q3" value="D" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>D.</strong> Pick the shortest option because medical questions favor concise statements.</span>
              </label>
            
            </div>
            <div id="m8-ch5-q3-fb" class="m8-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>
        
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:750; font-size:14.5px; color:#0F172A; margin-bottom:12px; line-height:1.5;">
              4. What is the primary cognitive purpose of debugging a flawed student reasoning chain in complex problem-solving?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              
              <label class="m8-opt-card" data-opt-key="A" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch5_q4" value="A" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>A.</strong> To prove that students should never attempt multi-step calculations.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="B" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch5_q4" value="B" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>B.</strong> To memorize specific wrong answers so they can be repeated in future exams.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="C" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch5_q4" value="C" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>C.</strong> To eliminate the need for understanding underlying chemical equilibrium.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="D" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch5_q4" value="D" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>D.</strong> To isolate the exact deductive step where a misconception occurred (e.g., confusing correlation with causation or misapplying exponents), preventing recurring exam pitfalls.</span>
              </label>
            
            </div>
            <div id="m8-ch5-q4-fb" class="m8-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>
        

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-top:12px;">
            <button type="button" id="btn-submit-m8-ch5-quiz" class="btn-submit-m8-quiz" data-ch="5" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 28px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
              Submit Chapter 5 Assessment
            </button>
            <div id="m8-ch5-quiz-score-badge" style="display:none; font-size:14px; font-weight:800; padding:6px 16px; border-radius:999px;"></div>
          </div>
        </form>
      </div>
    

      <!-- SUMMARY & COMPLETION -->
      <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:16px; padding:26px; margin-bottom:30px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
          <h4 style="font-size:18px; color:#0F766E; margin:0;">Chapter 5 Mastery: What You Have Achieved</h4>
          <span style="font-size:12px; font-weight:800; color:#0F766E; background:#E8F7F3; padding:4px 12px; border-radius:999px;">
            NEET Medical Epistemology Standard
          </span>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:24px;">
          
          <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px 16px; font-size:13px; color:#334155; line-height:1.55;">
            • Poiseuille's fourth-power relationship (R ∝ 1/r⁴) makes arterioles the master controllers of systemic vascular resistance.
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px 16px; font-size:13px; color:#334155; line-height:1.55;">
            • Mitochondrial aerobic respiration captures ~34–52% of glucose free energy into ATP; the remainder provides homeothermic body heat.
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px 16px; font-size:13px; color:#334155; line-height:1.55;">
            • Countercurrent multiplication in the Loop of Henle uses active NaCl pumping and hairpin geometry to generate a 1,200 mOsm/kg gradient.
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px 16px; font-size:13px; color:#334155; line-height:1.55;">
            • Rigorous multi-science problem solving requires systematically isolating givens, targets, and governing physical laws before computing.
          </div>
        
        </div>

        <!-- BOTTOM CHAPTER NAVIGATION & COMPLETION TOOLBAR -->
        <div style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:14px; padding:18px 22px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px; box-shadow:0 2px 10px rgba(15,118,110,0.06);">
          <div>
            <button type="button" class="btn-m8-nav-prev" data-cur="5" style='background:#FFFFFF; color:#334155; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 20px; font-size:13.5px; font-weight:750; cursor:pointer; transition:all 0.15s ease; box-shadow:0 1px 4px rgba(0,0,0,0.05);'>
              ← Previous Chapter
            </button>
          </div>

          <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
            <button type="button" id="btn-complete-neet-m8-ch5" class="btn-complete-neet-m8-ch" data-ch="5" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:13px 26px; font-size:14px; font-weight:850; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25); display:inline-flex; align-items:center; gap:8px; transition:all 0.2s ease;">
              ✓ Complete Chapter 5 & Move to Chapter 6 →
            </button>

            <button type="button" class="btn-m8-nav-next" data-cur="5" style="background:#F0FDFA; color:#0F766E; border:1.5px solid #0F766E; border-radius:10px; padding:12px 20px; font-size:13.5px; font-weight:750; cursor:pointer; transition:all 0.15s ease;">
              Next Chapter →
            </button>
          </div>
        </div>
      </div>
    
    </div>
  `;
};


// ================= SECTION 7: CHAPTER 6 TEXTBOOK & EXAMPLES ================


window.renderNEETM8Chapter6 = function() {
  return `
    <div class="neet-chapter-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 20px;">
      
      <!-- HERO HEADER -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #0D9488 50%, #1E40AF 100%); border-radius:20px; padding:36px 32px; color:#ffffff; margin-bottom:30px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:5px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.5px; margin-bottom:12px;">
          <span>MODULE 8 • CHAPTER 6</span>
        </div>
        <h1 style="font-size:30px; font-weight:900; margin:0 0 10px; line-height:1.25; color:#FFFFFF !important;">
          THE FUTURE MEDICAL THINKER CHALLENGE
        </h1>
        <p style="font-size:16px; font-weight:700; color:#CCFBF1; margin:0 0 8px;">Evidence, Technology, AI & Scientific Decision-Making</p>
        <p style="font-size:15px; line-height:1.7; max-width:840px; margin:0; opacity:0.95; color:#E8F7F3;">
          Explore the modern biomedical frontier. Examine diagnostic imaging modalities, high-throughput genomic variant classification, machine learning architectures, algorithmic bias, and human oversight.
        </p>
      </div>
    

        <!-- SECTION 1: THE MODERN BIOMEDICAL REVOLUTION -->
        <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
          <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
            1. The Technological Frontier of Medical Science
          </h3>
          <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
            The 21st-century physician-scientist practices at the intersection of biophysics, molecular genomics, and computational data science. However, advanced technology does not replace foundational scientific reasoning—it magnifies the necessity for rigorous critical thinking.
          </p>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px; margin-bottom:16px;">
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
              <strong style="color:#0F766E; font-size:13px; display:block; margin-bottom:4px;">Diagnostic Biophysics:</strong>
              <span style="font-size:12.5px; color:#475569; line-height:1.55;">CT, MRI, and PET scanners translate quantum spin relaxation, positron annihilation, and photon attenuation into anatomical voxel matrices.</span>
            </div>
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
              <strong style="color:#0284C7; font-size:13px; display:block; margin-bottom:4px;">High-Throughput Omics:</strong>
              <span style="font-size:12.5px; color:#475569; line-height:1.55;">Next-generation sequencing detects 3.2 billion base pairs, identifying single nucleotide variants (SNPs) and structural rearrangements.</span>
            </div>
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
              <strong style="color:#D97706; font-size:13px; display:block; margin-bottom:4px;">Augmented Machine Learning:</strong>
              <span style="font-size:12.5px; color:#475569; line-height:1.55;">Deep neural networks detect subtle imaging patterns and predict macromolecular folding (AlphaFold), requiring human clinical oversight.</span>
            </div>
          </div>
        </div>

        <!-- SECTION 2: FUTURE MEDICINE TIMELINE -->
        ${window.renderNEETM8FutureTimeline ? window.renderNEETM8FutureTimeline() : ""}

        <!-- SECTION 3: AI DATA LAB & BIAS AUDITOR -->
        ${window.renderNEETM8AIDataLab ? window.renderNEETM8AIDataLab() : ""}
        

      <!-- SECTION: 5 WORKED CLINICAL EXAMPLES -->
      <div class="neet-card-standard" style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <h3 style="color:#0F766E; font-size:20px; margin:0;">
            Structured Clinical Worked Examples (9-Part Standard)
          </h3>
          <span style="font-size:12px; color:#64748B; font-weight:700;">5 Multi-Step Problems with High-Yield Blueprints</span>
        </div>
        <p style="font-size:14px; color:#475569; line-height:1.6; margin:0 0 16px;">
          Examine each case through the complete 9-part rigorous scientific progression: Question, Givens, Target, Governing Concept, Biophysical Schematic, Step-by-Step Reasoning, Authoritative Answer, Why, Common Trap, and Domain Transfer.
        </p>

        <!-- 5 Tabs -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:20px;" id="m8-ch6-ex-tabs">
          
          <button type="button" class="m8-ex-tab-btn" data-ch="6" data-ex="1" style="padding:9px 15px; border:1.5px solid #0F766E; background:#0F766E; color:#FFFFFF; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 1: AI Image Classification
          </button>
        
          <button type="button" class="m8-ex-tab-btn" data-ch="6" data-ex="2" style="padding:9px 15px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 2: Dataset Demographic Bias
          </button>
        
          <button type="button" class="m8-ex-tab-btn" data-ch="6" data-ex="3" style="padding:9px 15px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 3: Genomic Variant Interpretation
          </button>
        
          <button type="button" class="m8-ex-tab-btn" data-ch="6" data-ex="4" style="padding:9px 15px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 4: Automated Lab Alerts
          </button>
        
          <button type="button" class="m8-ex-tab-btn" data-ch="6" data-ex="5" style="padding:9px 15px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#334155; border-radius:8px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
            Example 5: Epistemic Humility
          </button>
        
        </div>

        <!-- 5 Panels -->
        <div>
          
          <div id="m8-ch6-ex1-panel" class="m8-ex-panel" style="display:block;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 1: MEDICAL DATA SCIENCE
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Deep Learning Convolutional Neural Networks in Radiography
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            A hospital tests a deep learning algorithm trained to detect pulmonary consolidations (pneumonia) on chest radiographs. The model achieves a 94% area under the receiver operating characteristic curve (AUC-ROC). However, during external clinical testing at a community clinic, performance drops to 71% AUC-ROC. Investigation reveals the algorithm had learned to recognize radiographic metal markers placed by technicians at the academic training hospital. Explain this phenomenon in machine learning.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Convolutional Neural Networks (CNNs) process pixel matrices to extract hierarchical visual features. Training hospital used specific metal 'L' and 'R' technician markers on ICU patients. Model achieved high internal training accuracy (94%) but failed on external validation (71%).
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Identify the machine learning failure mode (shortcut learning / confounder overfitting) and explain why clinical verification requires explainable AI and external validation cohorts.
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Shortcut Learning & Feature Confounding: Deep neural networks optimize statistical loss functions by latching onto the simplest correlating visual feature in the training distribution, even if that feature is biologically irrelevant.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Radiograph Matrix -->
          <rect x="25" y="25" width="135" height="110" rx="6" fill="#0F172A" stroke="#475569" stroke-width="1.5"/>
          <text x="92" y="44" text-anchor="middle" font-size="9" font-weight="850" fill="#94A3B8">CHEST RADIOGRAPH</text>
          <!-- Metal Marker Artifact -->
          <rect x="132" y="60" width="20" height="20" rx="3" fill="#FFFFFF" stroke="#EF4444" stroke-width="1.5"/>
          <text x="142" y="74" text-anchor="middle" font-size="10" font-weight="900" fill="#EF4444">L</text>
          <text x="82" y="76" text-anchor="middle" font-size="8" fill="#64748B">Lung Fields</text>
          <text x="92" y="118" text-anchor="middle" font-size="7.5" font-weight="800" fill="#F87171">Metal Token (Confounder)</text>

          <!-- CNN Pipeline Arrow -->
          <path d="M 165 80 L 215 80" stroke="#0F766E" stroke-width="2.5" marker-end="url(#m8-arr)"/>
          <text x="190" y="72" text-anchor="middle" font-size="8" font-weight="800" fill="#0F766E">CNN Layers</text>

          <!-- Training Hospital Result -->
          <rect x="220" y="25" width="165" height="110" rx="8" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.5"/>
          <text x="302" y="46" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0F766E">TRAINING HOSPITAL</text>
          <text x="302" y="72" text-anchor="middle" font-size="15" font-weight="900" fill="#047857">AUC 94%</text>
          <text x="302" y="92" text-anchor="middle" font-size="8" fill="#475569">Learned token shortcut</text>
          <text x="302" y="110" text-anchor="middle" font-size="7.5" font-weight="750" fill="#0F766E">Spurious Correlation</text>
          <text x="302" y="124" text-anchor="middle" font-size="7" fill="#64748B">Not biological knowledge</text>

          <!-- External Clinic Collapse Arrow -->
          <path d="M 390 80 L 420 80" stroke="#EF4444" stroke-width="2" stroke-dasharray="3 2" marker-end="url(#m8-arr-red)"/>
          <text x="405" y="72" text-anchor="middle" font-size="7.5" font-weight="800" fill="#DC2626">Shift</text>

          <!-- External Clinic Failure -->
          <rect x="425" y="25" width="170" height="110" rx="8" fill="#FEF2F2" stroke="#EF4444" stroke-width="2"/>
          <text x="510" y="46" text-anchor="middle" font-size="9.5" font-weight="900" fill="#DC2626">EXTERNAL CLINIC</text>
          <text x="510" y="72" text-anchor="middle" font-size="15" font-weight="900" fill="#DC2626">AUC 71%</text>
          <text x="510" y="92" text-anchor="middle" font-size="8" font-weight="750" fill="#B91C1C">Different Marker Used</text>
          <text x="510" y="110" text-anchor="middle" font-size="8" font-weight="900" fill="#991B1B">Generalization Failure!</text>
          <text x="510" y="124" text-anchor="middle" font-size="7" fill="#7F1D1D">Proof of Epistemic Fragility</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Pixel-Level Confounder Identification</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">At the training academic center, severely ill bedridden ICU patients with pneumonia always received portable bedside X-rays using a distinctive metal orientation marker. The deep neural network learned that the presence of high-density metal pixels in the upper right corner predicted pneumonia with 95% statistical correlation.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Generalization Failure (Out-of-Distribution Shift)</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">When deployed at the community clinic where different markers or digital tags were used, the predictive shortcut vanished, causing accuracy to collapse to 71%.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Methodological Safeguard Requirement</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Clinical AI requires feature attribution heatmaps (e.g., Grad-CAM / Integrated Gradients) to visually verify that the model is attending to biological alveolar opacification rather than hospital-specific peripheral artifacts.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            The algorithm exhibited shortcut learning: it learned to identify technician metal markers strongly correlated with severe illness rather than true biological pulmonary consolidations, causing generalization failure on external clinic datasets.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Machine learning algorithms have zero intrinsic understanding of human anatomy or pathology; they minimize mathematical loss over supplied pixel arrays without regard for medical truth.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Believing that high internal training accuracy (94%) guarantees that an AI model has learned genuine biological features of disease.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            In dermatology AI, an algorithm trained on melanoma biopsies was discovered to classify skin lesions as malignant purely because surgical skin-marking rulers appeared in photos of biopsied tumors.
          </div>
        </div>

      </div>
    
          </div>
        
          <div id="m8-ch6-ex2-panel" class="m8-ex-panel" style="display:none;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 2: BIOETHICS & EPIDEMIOLOGY
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Algorithmic Underrepresentation & Clinical Disparity
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            An automated pulse oximeter algorithm was calibrated and validated using healthy Caucasian volunteers with light skin pigmentation. During clinical deployment in an intensive care unit, the device exhibits occult hypoxemia (arterial blood gas SaO2 < 88% while device reports SpO2 ≥ 92%) three times more frequently in Black and dark-skinned patients. Explain the optical physics and algorithmic calibration flaws responsible.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Pulse oximetry measures differential light absorption of oxygenated hemoglobin (HbO2 at 940 nm infrared) vs deoxygenated hemoglobin (Hb at 660 nm red). Melanin is an optical absorber with broad absorption across red and near-infrared wavelengths.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Analyze how melanin optical absorption interacts with pulse oximeter photodetector algorithms and explain why lack of demographic diversity in training cohorts causes disparate false negative rates.
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Lambert-Beer Law & Training Distribution Representation: High epidermal melanin increases baseline optical attenuation, reducing the pulsatile-to-nonpulsatile signal-to-noise ratio; empirical calibration curves derived exclusively from light skin overestimate arterial saturation in dark skin.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Optical Physics Card -->
          <rect x="20" y="28" width="150" height="104" rx="8" fill="#F8FAFC" stroke="#475569" stroke-width="1.5"/>
          <text x="95" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#334155">DUAL OPTICS</text>
          <text x="95" y="68" text-anchor="middle" font-size="9" font-weight="800" fill="#DC2626">660 nm (Red Light)</text>
          <text x="95" y="86" text-anchor="middle" font-size="9" font-weight="800" fill="#1D4ED8">940 nm (Infrared Light)</text>
          <text x="95" y="104" text-anchor="middle" font-size="8" fill="#64748B">Modulation Ratio R</text>
          <text x="95" y="118" text-anchor="middle" font-size="7.5" fill="#475569">Beer-Lambert Absorption</text>

          <!-- Arrow 1-2 -->
          <path d="M 175 80 L 205 80" stroke="#0F766E" stroke-width="2" marker-end="url(#m8-arr)"/>

          <!-- Melanin Confounder Card -->
          <rect x="210" y="28" width="175" height="104" rx="8" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>
          <text x="297" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#B45309">MELANIN SCATTER</text>
          <text x="297" y="66" text-anchor="middle" font-size="8.5" fill="#0F172A">Melanin absorbs at 660 nm</text>
          <text x="297" y="82" text-anchor="middle" font-size="8" fill="#475569">Historical calibration curves</text>
          <text x="297" y="98" text-anchor="middle" font-size="8.5" font-weight="800" fill="#DC2626">trained on light skin</text>
          <text x="297" y="116" text-anchor="middle" font-size="7.5" fill="#64748B">Underrepresented Cohort</text>

          <!-- Arrow 2-3 -->
          <path d="M 390 80 L 420 80" stroke="#0F766E" stroke-width="2" marker-end="url(#m8-arr)"/>

          <!-- Clinical Consequence Card -->
          <rect x="425" y="28" width="175" height="104" rx="8" fill="#FEF2F2" stroke="#EF4444" stroke-width="2"/>
          <text x="512" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#DC2626">OCCULT HYPOXEMIA</text>
          <text x="512" y="68" text-anchor="middle" font-size="10" font-weight="800" fill="#166534">Screen SpO2: 93% (Normal)</text>
          <text x="512" y="88" text-anchor="middle" font-size="10.5" font-weight="900" fill="#B91C1C">Blood SaO2: 85% (Hypoxic!)</text>
          <text x="512" y="106" text-anchor="middle" font-size="8" font-weight="750" fill="#991B1B">3x Higher False Reassurance</text>
          <text x="512" y="120" text-anchor="middle" font-size="7.5" fill="#7F1D1D">Requires ABG Confirmation</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Biophysical Light Attenuation</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Eumelanin in the epidermis has substantial optical absorbance at 660 nm. In dark skin, the red-to-infrared light ratio transmitted through the finger is altered by epidermal pigmentation independent of hemoglobin saturation.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Empirical Calibration Curve Flaw</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Pulse oximeters do not measure oxygen directly; they measure an optical modulation ratio (R) and map it to an empirical calibration curve derived from human test subjects. Because calibration cohorts underrepresented deeply pigmented skin, the calibration curve is mathematically skewed.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Clinical Disparity Outcome</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">In dark-skinned patients, the device overestimates actual arterial blood oxygen saturation, reporting a reassuring 93% SpO2 when true arterial SaO2 is dangerously hypoxic at 85% (occult hypoxemia), leading to delayed supplemental oxygen administration.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            Epidermal melanin absorbs red light, altering the optical ratio; because the device calibration algorithm was trained on light skin distributions, it systematically overestimates saturation in dark skin, producing an elevated false negative rate.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Algorithmic formulas are only as valid as the demographic and biological diversity of the cohorts upon which they are calibrated.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Assuming that medical devices measuring physical signals are immune to human or algorithmic bias.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            Facial recognition and automated dermatology AI algorithms exhibit similar diagnostic error disparities when trained on non-representative, racially homogeneous image databases.
          </div>
        </div>

      </div>
    
          </div>
        
          <div id="m8-ch6-ex3-panel" class="m8-ex-panel" style="display:none;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 3: MEDICAL GENOMICS
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Variants of Uncertain Significance (VUS) vs Pathogenic Mutations
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            A whole-exome sequencing report in an asymptomatic 18-year-old identifies a novel missense variant in the BRCA1 gene (c.5095C>T, p.Arg1699Trp). An in silico deep learning algorithm predicts the variant is 'Pathogenic' with a 92% confidence score. However, international clinical genetics databases classify it as a 'Variant of Uncertain Significance' (VUS). Formulate the scientific justification for withholding prophylactic surgical intervention based solely on in silico prediction.
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Novel missense variant in BRCA1 causing an amino acid substitution (Arginine to Tryptophan at residue 1699). In silico computational software predicts pathogenicity based on evolutionary amino acid conservation. Clinical classification remains VUS under ACMG/AMP standards.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Differentiate computational algorithmic predictions from empirical evidence standards required for definitive clinical classification of human genomic variants.
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            ACMG/AMP Standards for Genomic Variant Classification: In silico computational tools provide only supporting (low-tier) evidence. Definite pathogenic classification requires functional in vitro cellular assays, pedigree co-segregation with disease across multiple families, and population frequency databases.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- In Silico Tier -->
          <rect x="20" y="28" width="150" height="104" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
          <text x="95" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#1D4ED8">IN SILICO PREDICTION</text>
          <text x="95" y="68" text-anchor="middle" font-size="12" font-weight="900" fill="#0F172A">92% AI Score</text>
          <text x="95" y="86" text-anchor="middle" font-size="8" font-weight="800" fill="#F59E0B">ACMG: SUPPORTING ONLY</text>
          <text x="95" y="104" text-anchor="middle" font-size="8" fill="#64748B">Never diagnostic alone!</text>
          <text x="95" y="118" text-anchor="middle" font-size="7.5" fill="#B45309">Insufficient for Surgery</text>

          <!-- Gate Arrow -->
          <path d="M 175 80 L 205 80" stroke="#0F766E" stroke-width="2.5" marker-end="url(#m8-arr)"/>
          <text x="190" y="72" text-anchor="middle" font-size="7.5" font-weight="850" fill="#0F766E">Gate</text>

          <!-- Empirical Gold Standard -->
          <rect x="210" y="28" width="200" height="104" rx="8" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.5"/>
          <text x="310" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#B45309">MANDATORY EMPIRICAL EVIDENCE</text>
          <text x="310" y="68" text-anchor="middle" font-size="8" fill="#0F172A">1. In Vitro Patch-Clamp Assay</text>
          <text x="310" y="84" text-anchor="middle" font-size="8" fill="#0F172A">2. Multi-generation Family Segregation</text>
          <text x="310" y="100" text-anchor="middle" font-size="8" fill="#0F172A">3. Population Allele Frequency (gnomAD)</text>
          <text x="310" y="118" text-anchor="middle" font-size="8" font-weight="800" fill="#B45309">Classified: VUS (Uncertain Significance)</text>

          <!-- Arrow to Ethical Shield -->
          <path d="M 415 80 L 445 80" stroke="#0F766E" stroke-width="2" marker-end="url(#m8-arr)"/>

          <!-- Medical Ethics Shield -->
          <rect x="450" y="28" width="150" height="104" rx="8" fill="#ECFDF5" stroke="#10B981" stroke-width="2"/>
          <text x="525" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#047857">ETHICAL DIRECTIVE</text>
          <text x="525" y="68" text-anchor="middle" font-size="10" font-weight="900" fill="#0F766E">Primum Non</text>
          <text x="525" y="84" text-anchor="middle" font-size="10" font-weight="900" fill="#0F766E">Nocere</text>
          <text x="525" y="102" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803D">Withhold Surgery</text>
          <text x="525" y="118" text-anchor="middle" font-size="7.5" fill="#64748B">Awaiting Lab Validation</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Limitations of In Silico Computational Models</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Bioinformatic algorithms (e.g., PolyPhen-2, SIFT, AlphaMissense) evaluate evolutionary sequence conservation across species and biochemical changes in amino acid properties (basic charged Arg to bulky aromatic Trp). While informative, they frequently produce false positive predictions for non-pathogenic polymorphisms.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Empirical Evidence Thresholds</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">According to the American College of Medical Genetics (ACMG), declaring a variant Pathogenic requires strong empirical criteria: (1) well-established functional assays showing loss of DNA double-strand break repair, (2) multi-generational family segregation with hereditary breast/ovarian cancer, and (3) absence from large healthy population control cohorts (gnomAD).</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Clinical Ethics and Non-Maleficence</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Prophylactic surgical interventions (mastectomy or oophorectomy) are irreversible. Acting on an algorithmic prediction without empirical functional confirmation violates the fundamental medical principle of Primum Non Nocere (First, Do No Harm).</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            In silico computational predictions constitute only weak supporting evidence; definitive clinical classification requires functional in vitro laboratory assays, familial co-segregation, and population prevalence data to prevent inappropriate irreversible medical interventions.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Evolutionary conservation algorithms predict protein destabilization, but biochemical destabilization does not always translate into physiological cellular oncogenesis.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Equating a high computational probability score (e.g., 92%) with definitive biological proof of clinical pathogenicity.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            In pharmacogenomics, CYP450 enzyme variants must undergo in vitro enzymatic clearance testing before altering patient dosages of warfarin or clopidogrel.
          </div>
        </div>

      </div>
    
          </div>
        
          <div id="m8-ch6-ex4-panel" class="m8-ex-panel" style="display:none;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 4: LABORATORY MEDICINE
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Pre-Analytical Laboratory Interference & In Vitro Hemolysis
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            An automated laboratory reporting system transmits an urgent critical alert to an on-call physician: 'Serum Potassium = 6.8 mEq/L (Normal 3.5–5.0 mEq/L) — Severe Hyperkalemia Risk of Lethal Cardiac Arrhythmia'. An immediate bedside ECG shows a completely normal sinus rhythm with no peaked T-waves, PR prolongation, or QRS widening. What pre-analytical laboratory artifact must be audited before administering intravenous calcium or insulin?
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Laboratory reported serum potassium = 6.8 mEq/L (severe hyperkalemia). Electrocardiogram shows zero electrophysiological signs of hyperkalemia (no peaked T-waves). Blood was drawn via difficult peripheral venipuncture using a narrow 25-gauge needle with high syringe suction.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Identify the common pre-analytical biochemical artifact (pseudohyperkalemia from in vitro hemolysis) and explain why empirical ground truth must be verified before clinical intervention.
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Pseudohyperkalemia via In Vitro Mechanical Hemolysis: Intracellular potassium concentration in erythrocytes is ~140 mEq/L, compared to ~4 mEq/L in plasma. Mechanical rupture of even 0.5% of erythrocytes in the collection tube spills massive potassium into the serum sample without in vivo hyperkalemia.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- Pre-Analytical Error Card -->
          <rect x="20" y="28" width="160" height="104" rx="8" fill="#FEE2E2" stroke="#EF4444" stroke-width="1.5"/>
          <text x="100" y="48" text-anchor="middle" font-size="9.5" font-weight="900" fill="#DC2626">PRE-ANALYTICAL ERROR</text>
          <text x="100" y="68" text-anchor="middle" font-size="7.5" fill="#0F172A">Narrow needle / High vacuum</text>
          <text x="100" y="84" text-anchor="middle" font-size="8.5" font-weight="850" fill="#991B1B">In Vitro RBC Lysis</text>
          <text x="100" y="102" text-anchor="middle" font-size="8" fill="#64748B">Intracellular K+ (140 mEq) leaks</text>
          <text x="100" y="118" text-anchor="middle" font-size="7.5" fill="#7F1D1D">Gross Hemolysis in Tube</text>

          <!-- Arrow 1-2 -->
          <path d="M 185 80 L 215 80" stroke="#EF4444" stroke-width="2" marker-end="url(#m8-arr-red)"/>

          <!-- Automated Lab Alert -->
          <rect x="220" y="28" width="170" height="104" rx="8" fill="#FEF2F2" stroke="#B91C1C" stroke-width="2"/>
          <text x="305" y="48" text-anchor="middle" font-size="9.5" font-weight="900" fill="#B91C1C">AUTOMATED LAB ALARM</text>
          <text x="305" y="70" text-anchor="middle" font-size="13" font-weight="900" fill="#DC2626">Serum K+ = 6.8 mEq/L</text>
          <text x="305" y="88" text-anchor="middle" font-size="8" font-weight="750" fill="#7F1D1D">Critical Alert: Lethal Arrhythmia?</text>
          <text x="305" y="104" text-anchor="middle" font-size="8" fill="#991B1B">Automated Prompt: Inject Ca+!</text>
          <text x="305" y="120" text-anchor="middle" font-size="7.5" fill="#64748B">Potential Iatrogenic Disaster</text>

          <!-- Arrow 2-3 -->
          <path d="M 395 80 L 425 80" stroke="#0F766E" stroke-width="2.5" marker-end="url(#m8-arr)"/>

          <!-- Bedside Physiological Audit -->
          <rect x="430" y="28" width="170" height="104" rx="8" fill="#F0FDFA" stroke="#0F766E" stroke-width="2"/>
          <text x="515" y="46" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0F766E">PHYSIOLOGICAL AUDIT</text>
          <!-- Normal ECG Line -->
          <path d="M 445 68 L 465 68 L 470 62 L 475 78 L 480 56 L 485 68 L 500 68 Q 510 60, 520 68 L 560 68" fill="none" stroke="#16A34A" stroke-width="2"/>
          <text x="515" y="94" text-anchor="middle" font-size="8.5" font-weight="900" fill="#15803D">ECG Normal Sinus Rhythm</text>
          <text x="515" y="108" text-anchor="middle" font-size="7.5" fill="#0F766E">No Peaked T-Waves!</text>
          <text x="515" y="122" text-anchor="middle" font-size="7" fill="#64748B">Pseudohyperkalemia Confirmed</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Cellular Potassium Partitioning</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Over 98% of total body potassium is sequestered intracellularly via Na+/K+ ATPase pumps. Red blood cells contain intracellular [K+] of 140–150 mEq/L. Serum plasma contains only 3.5–5.0 mEq/L.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Mechanism of Pre-Analytical Error</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">High vacuum suction through a narrow needle or prolonged tourniquet application causes mechanical shear stress that lyses red blood cells inside the test tube (in vitro hemolysis). Intracellular potassium floods the serum supernatant.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: Concordance with Ground Truth (ECG)</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">True systemic hyperkalemia of 6.8 mEq/L drastically reduces the resting membrane potential of cardiac myocytes, almost universally producing tall, peaked, narrow T-waves and PR prolongation on an ECG. The completely normal ECG indicates the hyperkalemia is pseudohyperkalemia. Administering potassium-lowering drugs could induce lethal true hypokalemia.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            The physician must audit the laboratory sample for in vitro hemolysis (pseudohyperkalemia) caused by red blood cell rupture in the collection tube; administering potassium-lowering therapy based on a pre-analytical artifact could cause lethal true hypokalemia.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Diagnostic telemetry is only as reliable as pre-analytical sample integrity; clinical context and physiological electrophysiology (ECG) serve as essential safety audits.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Blindly treating abnormal laboratory numbers on a computer screen without verifying sample validity or examining the actual patient.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            Automated platelet analyzers often report severe thrombocytopenia (pseudothrombocytopenia) because EDTA anticoagulant causes platelets to clump in the tube; inspecting a manual peripheral blood smear reveals normal platelet counts.
          </div>
        </div>

      </div>
    
          </div>
        
          <div id="m8-ch6-ex5-panel" class="m8-ex-panel" style="display:none;">
            
      <div class="neet-worked-example-card" style="background:#FFFFFF; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:16px; padding:24px 26px; margin-bottom:20px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
        
        <!-- Header Badge -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            WORKED CLINICAL EXAMPLE 5: SCIENTIFIC PHILOSOPHY
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750; background:#F1F5F9; padding:4px 10px; border-radius:6px;">
            Scientific Reasoning & Diagnostic Uncertainty in AI Medicine
          </span>
        </div>

        <!-- 1. QUESTION -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:4px;">
            1. QUESTION / CLINICAL SCENARIO
          </div>
          <h4 style="font-size:16.5px; font-weight:850; color:#0F172A; margin:0; line-height:1.5;">
            A clinical decision support AI trained on 1,000,000 electronic health records recommends prescribing Drug Alpha for a patient with complex multi-organ failure. The algorithm's internal confidence is 98.4%. However, the attending physician notes that Drug Alpha is cleared exclusively by the kidneys, and the patient has an acute creatinine clearance of 12 mL/min (severe oliguric renal failure), which will cause drug accumulation and fatal toxicity. How should a future medical thinker synthesize algorithmic recommendations with biological ground truth?
          </h4>
        </div>

        <!-- 2. WHAT DO WE KNOW? & 3. WHAT IS BEING ASKED? (Fluid responsive grid) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              2. WHAT DO WE KNOW? (GIVENS)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              AI recommendation: Prescribe Drug Alpha (98.4% model confidence). Patient physiological status: Acute renal failure with creatinine clearance = 12 mL/min. Pharmacokinetic property: Drug Alpha undergoes 95% renal tubular elimination.
            </div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              3. WHAT IS BEING ASKED? (TARGET)
            </div>
            <div style="font-size:13px; color:#334155; line-height:1.6;">
              Analyze why statistical machine learning recommendations must always be subordinate to fundamental physiological and pharmacokinetic laws, defining the concept of epistemic humility.
            </div>
          </div>
        </div>

        <!-- 4. CONCEPT -->
        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            4. GOVERNING PRINCIPLE / SCIENTIFIC CONCEPT
          </div>
          <div style="font-size:13.5px; color:#115E59; line-height:1.6; font-weight:600;">
            Biological Ground Truth vs Statistical Association: AI models predict patterns based on historical retrospective records, but cannot reason mechanistically about real-time multi-organ pharmacokinetics or individual contraindications.
          </div>
        </div>

        <!-- HIGH-YIELD PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC -->
        <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:12px; padding:16px 18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px;">
              PHYSIOLOGICAL & BIOPHYSICAL SCHEMATIC
            </span>
            <span style="font-size:11.5px; color:#64748B; font-weight:700;">
              High-Yield NEET Concept Diagram
            </span>
          </div>
          
        <svg viewBox="0 0 620 160" width="100%" height="auto" style="display:block; max-height:200px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
          <defs>
      <marker id="m8-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F766E"/>
      </marker>
      <marker id="m8-arr-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EF4444"/>
      </marker>
      <marker id="m8-arr-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
      </marker>
      <marker id="m8-arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"/>
      </marker>
    </defs>
          <rect width="620" height="160" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
          
          <!-- AI Suggestion Card -->
          <rect x="20" y="28" width="150" height="104" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
          <text x="95" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#1D4ED8">AI MODEL (98.4%)</text>
          <text x="95" y="68" text-anchor="middle" font-size="10.5" font-weight="900" fill="#0F172A">Prescribe Drug Alpha</text>
          <text x="95" y="86" text-anchor="middle" font-size="8" fill="#475569">Statistical Pattern Match</text>
          <text x="95" y="102" text-anchor="middle" font-size="7.5" fill="#64748B">Trained on 1M Records</text>
          <text x="95" y="118" text-anchor="middle" font-size="7.5" fill="#1D4ED8">Correlation Prediction</text>

          <!-- Audit Gate Arrow -->
          <path d="M 175 80 L 205 80" stroke="#0F766E" stroke-width="2.5" marker-end="url(#m8-arr)"/>
          <text x="190" y="72" text-anchor="middle" font-size="7.5" font-weight="850" fill="#B45309">Audit</text>

          <!-- Ground Truth Pharmacokinetics Card -->
          <rect x="210" y="28" width="195" height="104" rx="8" fill="#FEF2F2" stroke="#EF4444" stroke-width="2"/>
          <text x="307" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#DC2626">BIOLOGICAL GROUND TRUTH</text>
          <text x="307" y="68" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0F172A">CrCl = 12 mL/min (Renal Failure)</text>
          <text x="307" y="86" text-anchor="middle" font-size="8" font-weight="800" fill="#991B1B">Drug Alpha Cleared 90% by Kidney</text>
          <text x="307" y="102" text-anchor="middle" font-size="8" fill="#7F1D1D">Standard dose causes lethal toxicity!</text>
          <text x="307" y="118" text-anchor="middle" font-size="7.5" fill="#DC2626">AI Missed Severe Impairment</text>

          <!-- Arrow to Override -->
          <path d="M 410 80 L 440 80" stroke="#0F766E" stroke-width="2.5" marker-end="url(#m8-arr)"/>

          <!-- Human Physician Override Card -->
          <rect x="445" y="28" width="155" height="104" rx="8" fill="#F0FDFA" stroke="#0F766E" stroke-width="2"/>
          <text x="522" y="48" text-anchor="middle" font-size="10" font-weight="900" fill="#0F766E">PHYSICIAN OVERRIDE</text>
          <text x="522" y="70" text-anchor="middle" font-size="12" font-weight="900" fill="#15803D">DOSE HALVED</text>
          <text x="522" y="88" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0F766E">Epistemic Humility</text>
          <text x="522" y="104" text-anchor="middle" font-size="8" fill="#115E59">Physiological Vigilance</text>
          <text x="522" y="118" text-anchor="middle" font-size="7.5" fill="#64748B">Patient Life Saved</text>
        </svg>
        
        </div>

        <!-- 5. REASONING -->
        <div style="margin-bottom:16px;">
          <div style="font-size:11px; font-weight:850; text-transform:uppercase; color:#0F766E; letter-spacing:0.5px; margin-bottom:8px;">
            5. STEP-BY-STEP SCIENTIFIC REASONING
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 1: Failure of Historical Association</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">The AI's 98.4% confidence score indicates that in historical training records, patients with similar primary diagnoses received Drug Alpha and had positive outcomes. However, the model may not have adequately weighted rare interactive conditions like concurrent acute renal failure.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 2: Inviolability of Pharmacokinetic Laws</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Biophysical and biochemical laws are deterministic: if a toxic drug is eliminated solely through glomerular filtration and tubular secretion, and GFR is reduced by 85%, the drug's biological half-life will lengthen dramatically, causing plasma concentrations to reach lethal toxic thresholds regardless of statistical predictions.</div>
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:8px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Step 3: The Role of the Human Medical Scientist</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">Artificial intelligence functions as an augmented analytical tool that proposes hypotheses, but human medical thinkers must serve as the epistemological audit layer, evaluating biological plausibility, drug-drug interactions, individual organ reserve, and ethical safety.</div>
          </div>
        
          </div>
        </div>

        <!-- 6. ANSWER & 7. WHY? -->
        <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:14px;">
          <div style="font-size:11px; font-weight:850; color:#166534; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            6. AUTHORITATIVE ANSWER
          </div>
          <div style="font-size:14.5px; font-weight:900; color:#14532D; margin-bottom:8px;">
            The physician must reject the AI recommendation based on deterministic pharmacokinetic laws; human medical scientists must maintain epistemic humility, treating automated algorithms as probabilistic suggestions while auditing every decision against biological mechanisms and patient safety.
          </div>
          <div style="font-size:11px; font-weight:850; color:#15803D; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            7. WHY? (SCIENTIFIC EXPLANATION)
          </div>
          <div style="font-size:13px; color:#14532D; line-height:1.6;">
            Statistical correlation in large datasets cannot override physiological and pharmacokinetic reality in an individual patient.
          </div>
        </div>

        <!-- 8. COMMON MISTAKE -->
        <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 10px 10px 0; padding:12px 16px; margin-bottom:12px;">
          <div style="font-size:11px; font-weight:850; color:#B91C1C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            8. NEET EXAM PITFALL / COMMON MISTAKE
          </div>
          <div style="font-size:13px; color:#991B1B; line-height:1.6;">
            Succumbing to 'automation bias'—the psychological tendency to trust automated algorithmic outputs over direct clinical and biological reasoning.
          </div>
        </div>

        <!-- 9. TRANSFER -->
        <div style="background:#EFF6FF; border-left:4px solid #3B82F6; border-radius:0 10px 10px 0; padding:12px 16px;">
          <div style="font-size:11px; font-weight:850; color:#1D4ED8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:3px;">
            9. CLINICAL TRANSFER & KNOWLEDGE APPLICATION
          </div>
          <div style="font-size:13px; color:#1E40AF; line-height:1.6;">
            Autonomous aviation systems utilize fly-by-wire computers to assist pilots, but human captains retain mandatory manual override authority because computer algorithms cannot anticipate unprecedented aerodynamic emergencies.
          </div>
        </div>

      </div>
    
          </div>
        
        </div>
      </div>
    

      <!-- CHAPTER KNOWLEDGE CHECK -->
      <div class="neet-card-standard" style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <h3 style="color:#0F766E; font-size:20px; margin:0;">
            Chapter 6 Knowledge Check & Concept Verification
          </h3>
          <span style="font-size:12px; font-weight:800; color:#0F766E; background:#E8F7F3; padding:4px 12px; border-radius:999px;">
            Passing Standard: 3/4 (75%)
          </span>
        </div>
        <p style="font-size:14px; color:#475569; line-height:1.6; margin:0 0 20px;">
          Select your scientific response for each problem. Each card is interactive. Submitting evaluates your answers against authoritative physiological criteria and records your progress.
        </p>

        <form id="form-m8-ch6-quiz">
          
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:750; font-size:14.5px; color:#0F172A; margin-bottom:12px; line-height:1.5;">
              1. Which statement accurately describes the underlying physics of Computed Tomography (CT) versus Magnetic Resonance Imaging (MRI)?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              
              <label class="m8-opt-card" data-opt-key="A" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch6_q1" value="A" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>A.</strong> CT utilizes radioactive sound waves, whereas MRI uses optical laser beams.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="B" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch6_q1" value="B" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>B.</strong> Computed tomography maps tissue electron density via X-ray photon attenuation, whereas MRI maps mobile proton nuclear magnetic resonance and relaxation times in strong magnetic fields.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="C" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch6_q1" value="C" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>C.</strong> Both CT and MRI rely exclusively on intravenous radioactive dye injection with zero physics principles.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="D" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch6_q1" value="D" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>D.</strong> MRI generates ionizing radiation that damages DNA, while CT is completely free of radiation.</span>
              </label>
            
            </div>
            <div id="m8-ch6-q1-fb" class="m8-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>
        
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:750; font-size:14.5px; color:#0F172A; margin-bottom:12px; line-height:1.5;">
              2. Why do supervised machine learning diagnostic algorithms frequently exhibit elevated error rates when applied to underrepresented demographic populations?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              
              <label class="m8-opt-card" data-opt-key="A" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch6_q2" value="A" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>A.</strong> Algorithms optimize statistical loss functions over training distributions; sparse representation of specific demographic features leads to poorly calibrated decision boundaries.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="B" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch6_q2" value="B" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>B.</strong> Underrepresented demographic populations lack biological organ systems.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="C" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch6_q2" value="C" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>C.</strong> Computer hardware cannot process data from individuals living outside major metropolitan cities.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="D" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch6_q2" value="D" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>D.</strong> Artificial intelligence algorithms are legally programmed to ignore minority cohorts.</span>
              </label>
            
            </div>
            <div id="m8-ch6-q2-fb" class="m8-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>
        
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:750; font-size:14.5px; color:#0F172A; margin-bottom:12px; line-height:1.5;">
              3. When a whole-genome sequencing assay discovers a novel Variant of Uncertain Significance (VUS) in an asymptomatic person, what is the scientifically rigorous next step?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              
              <label class="m8-opt-card" data-opt-key="A" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch6_q3" value="A" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>A.</strong> Immediately schedule major irreversible prophylactic organ surgery based on the algorithm's recommendation.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="B" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch6_q3" value="B" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>B.</strong> Assume that the sequencing machine was contaminated and delete the entire medical record.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="C" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch6_q3" value="C" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>C.</strong> Prescribe high-dose chemotherapy to prevent potential future mutations.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="D" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch6_q3" value="D" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>D.</strong> Avoid premature irreversible clinical intervention; consult curated genomic databases, functional assays, and pedigree analysis to evaluate genuine pathogenicity.</span>
              </label>
            
            </div>
            <div id="m8-ch6-q3-fb" class="m8-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>
        
          <div style="border-bottom:1px solid #E2E8F0; padding-bottom:18px; margin-bottom:18px;">
            <div style="font-weight:750; font-size:14.5px; color:#0F172A; margin-bottom:12px; line-height:1.5;">
              4. What is the primary role of human clinical expertise and scientific skepticism in an era of advanced medical artificial intelligence?
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
              
              <label class="m8-opt-card" data-opt-key="A" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch6_q4" value="A" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>A.</strong> To blindly accept all computer recommendations without question to avoid legal liability.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="B" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch6_q4" value="B" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>B.</strong> To eliminate the use of computers entirely and return to 19th-century medical practice.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="C" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch6_q4" value="C" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>C.</strong> To serve as an indispensable epistemological audit layer, validating automated outputs against biological plausibility, physiological mechanisms, and patient safety.</span>
              </label>
            
              <label class="m8-opt-card" data-opt-key="D" style="display:flex; align-items:flex-start; gap:12px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 16px; cursor:pointer; transition:all 0.15s ease; width:100%; box-sizing:border-box;">
                <input type="radio" name="m8_ch6_q4" value="D" style="margin-top:3px; accent-color:#0F766E; pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; line-height:1.5; pointer-events:none;"><strong>D.</strong> To manually re-type every computer calculation onto paper charts.</span>
              </label>
            
            </div>
            <div id="m8-ch6-q4-fb" class="m8-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>
        

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-top:12px;">
            <button type="button" id="btn-submit-m8-ch6-quiz" class="btn-submit-m8-quiz" data-ch="6" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 28px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
              Submit Chapter 6 Assessment
            </button>
            <div id="m8-ch6-quiz-score-badge" style="display:none; font-size:14px; font-weight:800; padding:6px 16px; border-radius:999px;"></div>
          </div>
        </form>
      </div>
    

      <!-- SUMMARY & COMPLETION -->
      <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:16px; padding:26px; margin-bottom:30px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
          <h4 style="font-size:18px; color:#0F766E; margin:0;">Chapter 6 Mastery: What You Have Achieved</h4>
          <span style="font-size:12px; font-weight:800; color:#0F766E; background:#E8F7F3; padding:4px 12px; border-radius:999px;">
            NEET Medical Epistemology Standard
          </span>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:24px;">
          
          <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px 16px; font-size:13px; color:#334155; line-height:1.55;">
            • Artificial intelligence models optimize statistical associations within supplied data but lack biological understanding.
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px 16px; font-size:13px; color:#334155; line-height:1.55;">
            • Algorithmic demographic disparity is a biophysical and mathematical reality requiring proactive dataset auditing.
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px 16px; font-size:13px; color:#334155; line-height:1.55;">
            • Genomic variant interpretation requires empirical functional validation before establishing clinical pathogenicity.
          </div>
        
          <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:12px 16px; font-size:13px; color:#334155; line-height:1.55;">
            • The future medical scientist uses technological tools as powerful analytical aids guided by scientific rigor and epistemic humility.
          </div>
        
        </div>

        <!-- BOTTOM CHAPTER NAVIGATION & COMPLETION TOOLBAR -->
        <div style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:14px; padding:18px 22px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px; box-shadow:0 2px 10px rgba(15,118,110,0.06);">
          <div>
            <button type="button" class="btn-m8-nav-prev" data-cur="6" style='background:#FFFFFF; color:#334155; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 20px; font-size:13.5px; font-weight:750; cursor:pointer; transition:all 0.15s ease; box-shadow:0 1px 4px rgba(0,0,0,0.05);'>
              ← Previous Chapter
            </button>
          </div>

          <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
            <button type="button" id="btn-complete-neet-m8-ch6" class="btn-complete-neet-m8-ch" data-ch="6" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:13px 26px; font-size:14px; font-weight:850; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25); display:inline-flex; align-items:center; gap:8px; transition:all 0.2s ease;">
              ✓ Complete Chapter 6 & Move to Capstone Lab →
            </button>

            <button type="button" class="btn-m8-nav-next" data-cur="6" style="background:#F0FDFA; color:#0F766E; border:1.5px solid #0F766E; border-radius:10px; padding:12px 20px; font-size:13.5px; font-weight:750; cursor:pointer; transition:all 0.15s ease;">
              Capstone Lab →
            </button>
          </div>
        </div>
      </div>
    
    </div>
  `;
};


// ================= SECTION 8: FINAL CAPSTONE LAB (8-STAGE INVESTIGATION) ================


// =========================================================================
// FINAL NEET FOUNDATION CAPSTONE LAB: THE MEDICAL SCIENCE CHALLENGE LAB
// =========================================================================

window.renderNEETM8CapstoneLab = function(state) {
  return `
    <div class="neet-chapter-container animate-fade-in" style="max-width:1080px; margin:0 auto; padding:24px 20px;">
      
      <!-- CAPSTONE HERO BANNER -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 40%, #1E3A8A 100%); border-radius:22px; padding:36px 32px; color:#FFFFFF; margin-bottom:28px; box-shadow:0 12px 36px rgba(15, 118, 110, 0.28); position:relative; overflow:hidden;">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.2); padding:5px 16px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.5px; margin-bottom:14px;">
          <span>NEET FOUNDATION • FINAL CAPSTONE LAB</span>
        </div>
        <h1 style="font-size:32px; font-weight:900; margin:0 0 10px; line-height:1.2; color:#FFFFFF !important;">
          THE MEDICAL SCIENCE CHALLENGE LAB
        </h1>
        <p style="font-size:17px; font-weight:700; color:#99F6E4; margin:0 0 10px;">
          Integrate Knowledge • Analyze Evidence • Solve Scientific Problems
        </p>
        <p style="font-size:14.5px; line-height:1.7; max-width:880px; margin:0 0 20px; color:#E0F2FE; opacity:0.95;">
          Welcome to the final capstone investigation of your entire NEET Foundation journey. You will step into the role of a Clinical Physiology Scientist investigating an athlete undergoing maximal graded cardiopulmonary exercise testing. Progress through 8 rigorous stages—from empirical telemetry observation to AI audit and multi-science synthesis.
        </p>

        <!-- Capstone Status Ribbon -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          <span style="font-size:12px; font-weight:800; color:#CCFBF1; text-transform:uppercase; letter-spacing:0.5px; margin-right:8px;">
            Stage Progress:
          </span>
          <div id="m8-stage-indicator-1" class="m8-stage-pip m8-stage-pip-active" style="width:24px; height:24px; border-radius:50%; background:#22C55E; color:#FFFFFF; font-size:11px; font-weight:850; display:inline-flex; align-items:center; justify-content:center;">1</div>
          <div id="m8-stage-indicator-2" class="m8-stage-pip" style="width:24px; height:24px; border-radius:50%; background:rgba(255,255,255,0.25); color:#FFFFFF; font-size:11px; font-weight:850; display:inline-flex; align-items:center; justify-content:center;">2</div>
          <div id="m8-stage-indicator-3" class="m8-stage-pip" style="width:24px; height:24px; border-radius:50%; background:rgba(255,255,255,0.25); color:#FFFFFF; font-size:11px; font-weight:850; display:inline-flex; align-items:center; justify-content:center;">3</div>
          <div id="m8-stage-indicator-4" class="m8-stage-pip" style="width:24px; height:24px; border-radius:50%; background:rgba(255,255,255,0.25); color:#FFFFFF; font-size:11px; font-weight:850; display:inline-flex; align-items:center; justify-content:center;">4</div>
          <div id="m8-stage-indicator-5" class="m8-stage-pip" style="width:24px; height:24px; border-radius:50%; background:rgba(255,255,255,0.25); color:#FFFFFF; font-size:11px; font-weight:850; display:inline-flex; align-items:center; justify-content:center;">5</div>
          <div id="m8-stage-indicator-6" class="m8-stage-pip" style="width:24px; height:24px; border-radius:50%; background:rgba(255,255,255,0.25); color:#FFFFFF; font-size:11px; font-weight:850; display:inline-flex; align-items:center; justify-content:center;">6</div>
          <div id="m8-stage-indicator-7" class="m8-stage-pip" style="width:24px; height:24px; border-radius:50%; background:rgba(255,255,255,0.25); color:#FFFFFF; font-size:11px; font-weight:850; display:inline-flex; align-items:center; justify-content:center;">7</div>
          <div id="m8-stage-indicator-8" class="m8-stage-pip" style="width:24px; height:24px; border-radius:50%; background:rgba(255,255,255,0.25); color:#FFFFFF; font-size:11px; font-weight:850; display:inline-flex; align-items:center; justify-content:center;">8</div>
        </div>
      </div>

      <!-- RETURN LINK -->
      <div style="margin-bottom:20px;">
        <button type="button" id="btn-m8-capstone-back" style="background:transparent; border:none; color:#0F766E; font-weight:800; font-size:13.5px; cursor:pointer; display:inline-flex; align-items:center; gap:6px; padding:0;">
          ← Return to Module 8 Challenge Zone Overview
        </button>
      </div>

      <!-- MAIN LAB CONTAINER -->
      <div id="m8-capstone-active-stage-container">
        <!-- Default: Stage 1 Content -->
        ${window.renderNEETM8CapstoneStage1()}
      </div>

    </div>
  `;
};

// --- STAGE 1: OBSERVE ---
window.renderNEETM8CapstoneStage1 = function() {
  return `
    <div class="neet-card-standard animate-fade-in" style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:16px; padding:28px; box-shadow:0 6px 22px rgba(15,118,110,0.08);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:8px;">
        <span style="background:#0F766E; color:#FFFFFF; font-size:12px; font-weight:850; padding:4px 14px; border-radius:999px; letter-spacing:0.5px;">
          STAGE 1 OF 8: OBSERVE
        </span>
        <span style="font-size:12.5px; color:#64748B; font-weight:700;">Empirical Telemetry vs Unwarranted Inferences</span>
      </div>

      <h3 style="font-size:20px; font-weight:850; color:#0F172A; margin:0 0 12px;">
        Case Presentation & Telemetry Observation
      </h3>
      <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 16px;">
        An 18-year-old endurance runner is undergoing a graded treadmill cardiopulmonary exercise test (CPET). At the 12-minute mark (Stage 4, 16 km/h, 4% incline), telemetry monitors record the following values:
      </p>

      <!-- Telemetry Dashboard -->
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:12px; margin-bottom:20px;">
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px; text-align:center;">
          <div style="font-size:11px; font-weight:800; color:#64748B;">HEART RATE</div>
          <div style="font-size:22px; font-weight:900; color:#EF4444; margin:4px 0;">182 bpm</div>
          <div style="font-size:11px; color:#475569;">Sinus Tachycardia</div>
        </div>
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px; text-align:center;">
          <div style="font-size:11px; font-weight:800; color:#64748B;">VENTILATION (VE)</div>
          <div style="font-size:22px; font-weight:900; color:#0284C7; margin:4px 0;">118 L/min</div>
          <div style="font-size:11px; color:#475569;">Tachypnea & Hyperpnea</div>
        </div>
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px; text-align:center;">
          <div style="font-size:11px; font-weight:800; color:#64748B;">BLOOD LACTATE</div>
          <div style="font-size:22px; font-weight:900; color:#D97706; margin:4px 0;">7.8 mmol/L</div>
          <div style="font-size:11px; color:#475569;">Post-Anaerobic Threshold</div>
        </div>
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px; text-align:center;">
          <div style="font-size:11px; font-weight:800; color:#64748B;">PULSE OX (SpO2)</div>
          <div style="font-size:22px; font-weight:900; color:#10B981; margin:4px 0;">97%</div>
          <div style="font-size:11px; color:#475569;">Preserved Alveolar Flux</div>
        </div>
      </div>

      <!-- Challenge Task -->
      <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:12px; padding:18px; margin-bottom:20px;">
        <strong style="color:#0F766E; font-size:14px; display:block; margin-bottom:8px;">
          Scientific Task: Distinguish Empirical Observation from Inappropriate Inference
        </strong>
        <p style="font-size:13.5px; color:#134E4A; line-height:1.6; margin:0 0 12px;">
          Which of the following statements represents an <strong>objective empirical observation</strong>, rather than an unverified diagnostic or speculative claim?
        </p>

        <div style="display:flex; flex-direction:column; gap:8px;" id="m8-cap-s1-opts">
          <label class="m8-cap-opt-card" data-stage="1" data-ans="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
            <input type="radio" name="m8_cap_s1" value="A" style="pointer-events:none;">
            <span style="font-size:13px; color:#334155; pointer-events:none;">A. The athlete is in irreversible acute heart failure because heart rate is 182 bpm.</span>
          </label>
          <label class="m8-cap-opt-card" data-stage="1" data-ans="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
            <input type="radio" name="m8_cap_s1" value="B" style="pointer-events:none;">
            <span style="font-size:13px; color:#334155; pointer-events:none;">B. Capillary blood lactate concentration is measured at 7.8 mmol/L under 16 km/h treadmill workload.</span>
          </label>
          <label class="m8-cap-opt-card" data-stage="1" data-ans="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
            <input type="radio" name="m8_cap_s1" value="C" style="pointer-events:none;">
            <span style="font-size:13px; color:#334155; pointer-events:none;">C. The athlete has completely run out of intracellular glycogen stores across all muscles.</span>
          </label>
          <label class="m8-cap-opt-card" data-stage="1" data-ans="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
            <input type="radio" name="m8_cap_s1" value="D" style="pointer-events:none;">
            <span style="font-size:13px; color:#334155; pointer-events:none;">D. The pulmonary system has completely failed to oxygenate erythrocytes.</span>
          </label>
        </div>
        <div id="m8-cap-s1-fb" style="display:none; margin-top:12px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
      </div>

      <div style="display:flex; justify-content:flex-end;">
        <button type="button" id="btn-m8-cap-s1-next" disabled style="background:#CBD5E1; color:#FFFFFF; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:800; cursor:not-allowed; transition:all 0.2s;">
          Proceed to Stage 2: Identify →
        </button>
      </div>
    </div>
  `;
};

// --- STAGE 2: IDENTIFY ---
window.renderNEETM8CapstoneStage2 = function() {
  return `
    <div class="neet-card-standard animate-fade-in" style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:16px; padding:28px; box-shadow:0 6px 22px rgba(15,118,110,0.08);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:8px;">
        <span style="background:#0F766E; color:#FFFFFF; font-size:12px; font-weight:850; padding:4px 14px; border-radius:999px; letter-spacing:0.5px;">
          STAGE 2 OF 8: IDENTIFY
        </span>
        <span style="font-size:12.5px; color:#64748B; font-weight:700;">Active Body Systems & Metabolic Variables</span>
      </div>

      <h3 style="font-size:20px; font-weight:850; color:#0F172A; margin:0 0 12px;">
        Variable & Organ System Identification
      </h3>
      <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 16px;">
        During maximal treadmill exertion, physiological parameters cross non-linear thresholds. Identify which underlying biochemical fuel substrate transition is occurring when blood lactate surges past 4.0 mmol/L (the Onset of Blood Lactate Accumulation, OBLA):
      </p>

      <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:20px;" id="m8-cap-s2-opts">
        <label class="m8-cap-opt-card" data-stage="2" data-ans="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
          <input type="radio" name="m8_cap_s2" value="A" style="pointer-events:none;">
          <span style="font-size:13px; color:#334155; pointer-events:none;">A. The body transitions from anaerobic glycolysis to 100% resting beta-oxidation of fatty acids.</span>
        </label>
        <label class="m8-cap-opt-card" data-stage="2" data-ans="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
          <input type="radio" name="m8_cap_s2" value="B" style="pointer-events:none;">
          <span style="font-size:13px; color:#334155; pointer-events:none;">B. The rate of glycolytic pyruvate generation exceeds mitochondrial oxidation capacity, causing LDH to reduce pyruvate to lactate and regenerate cytosolic NAD+.</span>
        </label>
        <label class="m8-cap-opt-card" data-stage="2" data-ans="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
          <input type="radio" name="m8_cap_s2" value="C" style="pointer-events:none;">
          <span style="font-size:13px; color:#334155; pointer-events:none;">C. Cellular respiration ceases completely, and red blood cells begin producing carbon monoxide.</span>
        </label>
        <label class="m8-cap-opt-card" data-stage="2" data-ans="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
          <input type="radio" name="m8_cap_s2" value="D" style="pointer-events:none;">
          <span style="font-size:13px; color:#334155; pointer-events:none;">D. The kidneys begin filtering whole proteins into urine to generate energy.</span>
        </label>
      </div>
      <div id="m8-cap-s2-fb" style="display:none; margin-bottom:18px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>

      <div style="display:flex; justify-content:space-between;">
        <button type="button" class="btn-m8-cap-prev" data-target="1" style="background:#F1F5F9; color:#475569; border:none; border-radius:10px; padding:12px 20px; font-size:13.5px; font-weight:750; cursor:pointer;">
          ← Previous Stage
        </button>
        <button type="button" id="btn-m8-cap-s2-next" disabled style="background:#CBD5E1; color:#FFFFFF; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:800; cursor:not-allowed;">
          Proceed to Stage 3: Connect →
        </button>
      </div>
    </div>
  `;
};

// --- STAGE 3: CONNECT ---
window.renderNEETM8CapstoneStage3 = function() {
  return `
    <div class="neet-card-standard animate-fade-in" style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:16px; padding:28px; box-shadow:0 6px 22px rgba(15,118,110,0.08);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:8px;">
        <span style="background:#0F766E; color:#FFFFFF; font-size:12px; font-weight:850; padding:4px 14px; border-radius:999px; letter-spacing:0.5px;">
          STAGE 3 OF 8: CONNECT
        </span>
        <span style="font-size:12.5px; color:#64748B; font-weight:700;">Organ-System Communication Cascade</span>
      </div>

      <h3 style="font-size:20px; font-weight:850; color:#0F172A; margin:0 0 12px;">
        Construct the Physiological Coupling Cascade
      </h3>
      <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 16px;">
        Connect the events into their true cause-and-effect physiological sequence during high-intensity exercise:
      </p>

      <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:16px; margin-bottom:20px;">
        <div style="font-size:13px; font-weight:800; color:#0F766E; margin-bottom:10px;">Select the Correct Causal Chain:</div>
        <div style="display:flex; flex-direction:column; gap:8px;" id="m8-cap-s3-opts">
          <label class="m8-cap-opt-card" data-stage="3" data-ans="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
            <input type="radio" name="m8_cap_s3" value="A" style="pointer-events:none;">
            <span style="font-size:13px; color:#334155; pointer-events:none;">A. Bradycardia → Vasoconstriction of working muscle → Decreased respiratory rate → Lactate clearance.</span>
          </label>
          <label class="m8-cap-opt-card" data-stage="3" data-ans="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
            <input type="radio" name="m8_cap_s3" value="B" style="pointer-events:none;">
            <span style="font-size:13px; color:#334155; pointer-events:none;">B. Increased muscle cross-bridge ATP hydrolysis → Accumulation of local metabolic vasodilators (H+, CO2, adenosine) → Local precapillary sphincter dilation → Concurrently, central sympathetic tone increases cardiac output and constricts renal/splanchnic beds.</span>
          </label>
          <label class="m8-cap-opt-card" data-stage="3" data-ans="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
            <input type="radio" name="m8_cap_s3" value="C" style="pointer-events:none;">
            <span style="font-size:13px; color:#334155; pointer-events:none;">C. Pancreatic insulin secretion increases → Muscles shut off glucose uptake → Kidneys excrete 10 liters of urine.</span>
          </label>
        </div>
        <div id="m8-cap-s3-fb" style="display:none; margin-top:12px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
      </div>

      <div style="display:flex; justify-content:space-between;">
        <button type="button" class="btn-m8-cap-prev" data-target="2" style="background:#F1F5F9; color:#475569; border:none; border-radius:10px; padding:12px 20px; font-size:13.5px; font-weight:750; cursor:pointer;">
          ← Previous Stage
        </button>
        <button type="button" id="btn-m8-cap-s3-next" disabled style="background:#CBD5E1; color:#FFFFFF; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:800; cursor:not-allowed;">
          Proceed to Stage 4: Analyze Data →
        </button>
      </div>
    </div>
  `;
};

// --- STAGE 4: ANALYZE DATA ---
window.renderNEETM8CapstoneStage4 = function() {
  return `
    <div class="neet-card-standard animate-fade-in" style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:16px; padding:28px; box-shadow:0 6px 22px rgba(15,118,110,0.08);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:8px;">
        <span style="background:#0F766E; color:#FFFFFF; font-size:12px; font-weight:850; padding:4px 14px; border-radius:999px; letter-spacing:0.5px;">
          STAGE 4 OF 8: ANALYZE DATA
        </span>
        <span style="font-size:12.5px; color:#64748B; font-weight:700;">Multi-Parameter Hemodynamic & Lactate Curves</span>
      </div>

      <h3 style="font-size:20px; font-weight:850; color:#0F172A; margin:0 0 12px;">
        Coordinate Rate Graph & Inflection Analysis
      </h3>
      <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 16px;">
        Examine the multi-parameter physiological curve below displaying Ventilation (VE), Blood Lactate, and Heart Rate across 15 minutes of incremental treadmill exertion:
      </p>

      <!-- Multi-Parameter SVG Chart -->
      <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:16px; margin-bottom:20px;">
        <svg viewBox="0 0 600 220" style="width:100%; height:auto; display:block;">
          <!-- Axes -->
          <line x1="50" y1="180" x2="550" y2="180" stroke="#475569" stroke-width="2"/>
          <line x1="50" y1="180" x2="50" y2="20" stroke="#475569" stroke-width="2"/>
          <text x="300" y="205" text-anchor="middle" font-size="11" fill="#475569" font-weight="700">Exercise Duration (Minutes: 0 to 15)</text>

          <!-- Heart Rate Curve (Linear Rise) -->
          <path d="M 50 150 L 200 110 L 350 70 L 500 40" fill="none" stroke="#EF4444" stroke-width="2.5"/>
          <text x="510" y="52" font-size="9.5" font-weight="800" fill="#EF4444">Heart Rate (HR)</text>

          <!-- Lactate Curve (Curvilinear with sharp inflection at min 10) -->
          <path d="M 50 175 L 200 172 L 350 165 Q 420 155 500 65" fill="none" stroke="#D97706" stroke-width="3"/>
          <text x="510" y="74" font-size="9.5" font-weight="800" fill="#D97706">Blood Lactate</text>

          <!-- Ventilation Curve (Respiratory Compensation inflection) -->
          <path d="M 50 170 L 200 150 L 350 130 Q 420 100 500 30" fill="none" stroke="#0284C7" stroke-width="2.5" stroke-dasharray="4 2"/>
          <text x="510" y="30" font-size="9.5" font-weight="800" fill="#0284C7">Ventilation (VE)</text>

          <!-- Inflection Point Marker at Minute 10 -->
          <line x1="380" y1="180" x2="380" y2="30" stroke="#64748B" stroke-dasharray="3 3" stroke-width="1.5"/>
          <text x="380" y="24" text-anchor="middle" font-size="10" font-weight="850" fill="#0F766E">Ventilatory Threshold 2 (RCP)</text>
        </svg>
      </div>

      <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:14px; margin-bottom:20px;">
        <div style="font-size:13.5px; font-weight:800; color:#0F766E; margin-bottom:8px;">Analytical Question:</div>
        <p style="font-size:13.5px; color:#334155; line-height:1.6; margin:0 0 10px;">
          Notice that at minute 10, Ventilation (blue dashed line) curves upward even more steeply than Heart Rate. What biochemical trigger stimulates this exaggerated hyperventilatory spike?
        </p>
        <div style="display:flex; flex-direction:column; gap:8px;" id="m8-cap-s4-opts">
          <label class="m8-cap-opt-card" data-stage="4" data-ans="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
            <input type="radio" name="m8_cap_s4" value="A" style="pointer-events:none;">
            <span style="font-size:13px; color:#334155; pointer-events:none;">A. Accumulating metabolic lactic acid generates free H+ ions, which are buffered by plasma HCO3-, generating excess non-metabolic CO2 that strongly stimulates carotid body and medullary chemoreceptors.</span>
          </label>
          <label class="m8-cap-opt-card" data-stage="4" data-ans="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
            <input type="radio" name="m8_cap_s4" value="B" style="pointer-events:none;">
            <span style="font-size:13px; color:#334155; pointer-events:none;">B. The athlete's lungs have physically expanded to touch the ribcage, triggering elastic recoil.</span>
          </label>
        </div>
        <div id="m8-cap-s4-fb" style="display:none; margin-top:12px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
      </div>

      <div style="display:flex; justify-content:space-between;">
        <button type="button" class="btn-m8-cap-prev" data-target="3" style="background:#F1F5F9; color:#475569; border:none; border-radius:10px; padding:12px 20px; font-size:13.5px; font-weight:750; cursor:pointer;">
          ← Previous Stage
        </button>
        <button type="button" id="btn-m8-cap-s4-next" disabled style="background:#CBD5E1; color:#FFFFFF; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:800; cursor:not-allowed;">
          Proceed to Stage 5: Chemistry →
        </button>
      </div>
    </div>
  `;
};

// --- STAGE 5: CHEMISTRY CONNECTION ---
window.renderNEETM8CapstoneStage5 = function() {
  return `
    <div class="neet-card-standard animate-fade-in" style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:16px; padding:28px; box-shadow:0 6px 22px rgba(15,118,110,0.08);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:8px;">
        <span style="background:#0F766E; color:#FFFFFF; font-size:12px; font-weight:850; padding:4px 14px; border-radius:999px; letter-spacing:0.5px;">
          STAGE 5 OF 8: CHEMISTRY CONNECTION
        </span>
        <span style="font-size:12.5px; color:#64748B; font-weight:700;">Respiration Stoichiometry & Bicarbonate Buffering</span>
      </div>

      <h3 style="font-size:20px; font-weight:850; color:#0F172A; margin:0 0 12px;">
        The Carbonic Acid-Bicarbonate Buffer Equilibrium
      </h3>
      <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 16px;">
        When lactic acid (CH3CHOHCOOH, pKa ~3.86) enters the neutral pH 7.40 bloodstream, it immediately dissociates into lactate and free H+ protons. How does plasma chemistry neutralize this acid load?
      </p>

      <div style="background:#F0FDF4; border:1.5px solid #86EFAC; border-radius:10px; padding:16px; margin-bottom:20px; text-align:center;">
        <div style="font-size:16px; font-weight:900; color:#14532D; font-family:'Courier New', monospace;">
          H+ + HCO3- ⇌ H2CO3 ⇌ H2O + CO2 (exhaled by lungs)
        </div>
      </div>

      <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:20px;" id="m8-cap-s5-opts">
        <label class="m8-cap-opt-card" data-stage="5" data-ans="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
          <input type="radio" name="m8_cap_s5" value="A" style="pointer-events:none;">
          <span style="font-size:13px; color:#334155; pointer-events:none;">A. Le Chatelier's principle drives the reaction to the right, converting dangerous H+ ions into volatile CO2 gas, which pulmonary ventilation vents from the body, defending arterial pH.</span>
        </label>
        <label class="m8-cap-opt-card" data-stage="5" data-ans="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
          <input type="radio" name="m8_cap_s5" value="B" style="pointer-events:none;">
          <span style="font-size:13px; color:#334155; pointer-events:none;">B. Bicarbonate converts H+ ions directly into liquid mercury in the liver.</span>
        </label>
      </div>
      <div id="m8-cap-s5-fb" style="display:none; margin-bottom:18px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>

      <div style="display:flex; justify-content:space-between;">
        <button type="button" class="btn-m8-cap-prev" data-target="4" style="background:#F1F5F9; color:#475569; border:none; border-radius:10px; padding:12px 20px; font-size:13.5px; font-weight:750; cursor:pointer;">
          ← Previous Stage
        </button>
        <button type="button" id="btn-m8-cap-s5-next" disabled style="background:#CBD5E1; color:#FFFFFF; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:800; cursor:not-allowed;">
          Proceed to Stage 6: Evidence Check →
        </button>
      </div>
    </div>
  `;
};

// --- STAGE 6: EVIDENCE CHECK ---
window.renderNEETM8CapstoneStage6 = function() {
  return `
    <div class="neet-card-standard animate-fade-in" style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:16px; padding:28px; box-shadow:0 6px 22px rgba(15,118,110,0.08);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:8px;">
        <span style="background:#0F766E; color:#FFFFFF; font-size:12px; font-weight:850; padding:4px 14px; border-radius:999px; letter-spacing:0.5px;">
          STAGE 6 OF 8: EVIDENCE CHECK
        </span>
        <span style="font-size:12.5px; color:#64748B; font-weight:700;">Causal Claims vs Observational Correlation</span>
      </div>

      <h3 style="font-size:20px; font-weight:850; color:#0F172A; margin:0 0 12px;">
        Auditing a Commercial Athletic Performance Claim
      </h3>
      <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 16px;">
        A fitness supplement company markets an 'Electrolyte Oxygen Pill' with the following advertisement:
      </p>

      <div style="background:#FEF2F2; border-left:4px solid #EF4444; border-radius:0 8px 8px 0; padding:14px 18px; margin-bottom:18px; font-size:13.5px; color:#991B1B;">
        <em>"In our study of 40 marathon runners, runners who took our pill had higher average VO2 max than sedentary adults who did not take our pill (p < 0.01). Our pill scientifically enhances your lung diffusion capacity!"</em>
      </div>

      <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:20px;" id="m8-cap-s6-opts">
        <label class="m8-cap-opt-card" data-stage="6" data-ans="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
          <input type="radio" name="m8_cap_s6" value="A" style="pointer-events:none;">
          <span style="font-size:13px; color:#334155; pointer-events:none;">A. The claim is fully validated because the p-value is less than 0.01.</span>
        </label>
        <label class="m8-cap-opt-card" data-stage="6" data-ans="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
          <input type="radio" name="m8_cap_s6" value="B" style="pointer-events:none;">
          <span style="font-size:13px; color:#334155; pointer-events:none;">B. The claim is invalid because comparing trained marathon runners to sedentary non-runners introduces massive confounding training variables; the trial lacked random assignment and an identical blinded placebo control.</span>
        </label>
      </div>
      <div id="m8-cap-s6-fb" style="display:none; margin-bottom:18px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>

      <div style="display:flex; justify-content:space-between;">
        <button type="button" class="btn-m8-cap-prev" data-target="5" style="background:#F1F5F9; color:#475569; border:none; border-radius:10px; padding:12px 20px; font-size:13.5px; font-weight:750; cursor:pointer;">
          ← Previous Stage
        </button>
        <button type="button" id="btn-m8-cap-s6-next" disabled style="background:#CBD5E1; color:#FFFFFF; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:800; cursor:not-allowed;">
          Proceed to Stage 7: AI Check →
        </button>
      </div>
    </div>
  `;
};

// --- STAGE 7: AI CHECK ---
window.renderNEETM8CapstoneStage7 = function() {
  return `
    <div class="neet-card-standard animate-fade-in" style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:16px; padding:28px; box-shadow:0 6px 22px rgba(15,118,110,0.08);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:8px;">
        <span style="background:#0F766E; color:#FFFFFF; font-size:12px; font-weight:850; padding:4px 14px; border-radius:999px; letter-spacing:0.5px;">
          STAGE 7 OF 8: AI CHECK
        </span>
        <span style="font-size:12.5px; color:#64748B; font-weight:700;">Auditing Automated Scientific Abstracts</span>
      </div>

      <h3 style="font-size:20px; font-weight:850; color:#0F172A; margin:0 0 12px;">
        Auditing an AI-Generated Research Summary
      </h3>
      <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 16px;">
        You run the athlete's CPET telemetry through a generative AI medical tool. It produces the following draft summary:
      </p>

      <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:10px; padding:16px; margin-bottom:18px; font-size:13px; color:#334155; line-height:1.65;">
        <em>"The subject's blood lactate of 7.8 mmol/L proves that cellular oxygen delivery has stopped completely, forcing 100% of muscle fibers into anaerobic death. To treat this, the subject should immediately ingest pure sodium bicarbonate tablets to convert blood into an alkaline solution."</em>
      </div>

      <div style="background:#FFFBEB; border-left:4px solid #F59E0B; border-radius:0 8px 8px 0; padding:12px 16px; margin-bottom:16px; font-size:13px; color:#92400E;">
        <strong>Audit Challenge:</strong> What major scientific error (hallucination / physiological falsehood) is present in the AI's statement?
      </div>

      <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:20px;" id="m8-cap-s7-opts">
        <label class="m8-cap-opt-card" data-stage="7" data-ans="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
          <input type="radio" name="m8_cap_s7" value="A" style="pointer-events:none;">
          <span style="font-size:13px; color:#334155; pointer-events:none;">A. Lactic acid accumulation does NOT mean oxygen delivery has stopped or that muscle cells are dying; aerobic mitochondrial respiration continues at maximal velocity while anaerobic glycolysis supplements high-rate ATP demands.</span>
        </label>
        <label class="m8-cap-opt-card" data-stage="7" data-ans="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
          <input type="radio" name="m8_cap_s7" value="B" style="pointer-events:none;">
          <span style="font-size:13px; color:#334155; pointer-events:none;">B. The AI summary is 100% scientifically accurate with zero errors.</span>
        </label>
      </div>
      <div id="m8-cap-s7-fb" style="display:none; margin-bottom:18px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>

      <div style="display:flex; justify-content:space-between;">
        <button type="button" class="btn-m8-cap-prev" data-target="6" style="background:#F1F5F9; color:#475569; border:none; border-radius:10px; padding:12px 20px; font-size:13.5px; font-weight:750; cursor:pointer;">
          ← Previous Stage
        </button>
        <button type="button" id="btn-m8-cap-s7-next" disabled style="background:#CBD5E1; color:#FFFFFF; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:800; cursor:not-allowed;">
          Proceed to Stage 8: Final Conclusion →
        </button>
      </div>
    </div>
  `;
};

// --- STAGE 8: FINAL SCIENTIFIC CONCLUSION & CEREMONY ---
window.renderNEETM8CapstoneStage8 = function() {
  return `
    <div class="neet-card-standard animate-fade-in" style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:16px; padding:28px; box-shadow:0 6px 22px rgba(15,118,110,0.08);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:8px;">
        <span style="background:#0F766E; color:#FFFFFF; font-size:12px; font-weight:850; padding:4px 14px; border-radius:999px; letter-spacing:0.5px;">
          STAGE 8 OF 8: FINAL SCIENTIFIC CONCLUSION
        </span>
        <span style="font-size:12.5px; color:#64748B; font-weight:700;">Synthesis & NEET Foundation Completion</span>
      </div>

      <h3 style="font-size:22px; font-weight:850; color:#0F172A; margin:0 0 12px;">
        Formulate Your Grounded Scientific Conclusion
      </h3>
      <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 16px;">
        Synthesize your complete cross-disciplinary investigation into a definitive scientific abstract:
      </p>

      <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:20px;">
        <strong style="color:#0F766E; font-size:13.5px; display:block; margin-bottom:8px;">Select the Rigorous Evidence-Based Conclusion:</strong>
        <div style="display:flex; flex-direction:column; gap:8px;" id="m8-cap-s8-opts">
          <label class="m8-cap-opt-card" data-stage="8" data-ans="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 14px; cursor:pointer;">
            <input type="radio" name="m8_cap_s8" value="A" style="pointer-events:none;">
            <span style="font-size:13px; color:#334155; pointer-events:none;">
              <strong>Authoritative Synthesis:</strong> The subject demonstrates robust physiological adaptation to maximal graded exercise. Muscular ATP hydrolysis is sustained by concurrent oxidative phosphorylation and glycolytic flux, elevating lactate to 7.8 mmol/L. The respiratory system mounts compensatory hyperpnea (VE = 118 L/min) driven by chemoreceptor feedback from H+ and excess CO2 generated via bicarbonate buffering. Cardiovascular sympathetic upregulation coordinates blood redistribution, maintaining SpO2 at 97% without arterial desaturation.
            </span>
          </label>
        </div>
        <div id="m8-cap-s8-fb" style="display:none; margin-top:12px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
      </div>

      <!-- Completion Button -->
      <div style="text-align:center; margin-top:24px;">
        <button type="button" id="btn-m8-capstone-complete" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:12px; padding:16px 36px; font-size:16px; font-weight:900; cursor:pointer; box-shadow:0 8px 24px rgba(15,118,110,0.3); transition:all 0.2s;">
          COMPLETE CAPSTONE INVESTIGATION & FINALIZE NEET FOUNDATION JOURNEY
        </button>
      </div>
    </div>
  `;
};

// --- COMPLETION CEREMONY SCREEN ---
window.renderNEETM8CompletionCeremony = function() {
  return `
    <div class="neet-card-standard animate-fade-in" style="background:linear-gradient(135deg, #FFFFFF 0%, #F0FDFA 100%); border:2px solid #0F766E; border-radius:24px; padding:40px 32px; box-shadow:0 14px 40px rgba(15,118,110,0.22); text-align:center;">
      
      <div style="display:inline-flex; align-items:center; gap:8px; background:#DCFCE7; color:#166534; font-size:13px; font-weight:850; padding:6px 18px; border-radius:999px; letter-spacing:0.5px; margin-bottom:18px;">
        <span>NEET FOUNDATION JOURNEY COMPLETE</span>
      </div>

      <h1 style="font-size:32px; font-weight:900; color:#0F766E; margin:0 0 12px; line-height:1.2;">
        CONGRATULATIONS, FUTURE MEDICAL SCIENTIST!
      </h1>
      <p style="font-size:16px; font-weight:700; color:#134E4A; margin:0 0 18px;">
        All 8 Modules & The Medical Science Challenge Lab Successfully Mastered
      </p>
      <p style="font-size:14.5px; color:#334155; line-height:1.7; max-width:820px; margin:0 auto 28px;">
        You have completed the entire continuum of the ${window.AppBranding ? window.AppBranding.get().shortName : 'Crestview'} NEET Foundation Learning System—from cell biology and atomic structure to organ systems, physics of fluids, biochemical equilibrium, clinical evidence epistemics, and modern AI healthcare frontiers.
      </p>

      <!-- 8-Module Mastery Summary Grid -->
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:12px; max-width:880px; margin:0 auto 30px; text-align:left;">
        <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:10px 12px; font-size:12px;">
          <strong style="color:#0F766E; display:block;">Module 1</strong> Fundamentals of Life
        </div>
        <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:10px 12px; font-size:12px;">
          <strong style="color:#0F766E; display:block;">Module 2</strong> Cellular Machinery
        </div>
        <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:10px 12px; font-size:12px;">
          <strong style="color:#0F766E; display:block;">Module 3</strong> Genetic Code
        </div>
        <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:10px 12px; font-size:12px;">
          <strong style="color:#0F766E; display:block;">Module 4</strong> Human Anatomy
        </div>
        <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:10px 12px; font-size:12px;">
          <strong style="color:#0F766E; display:block;">Module 5</strong> Bio-Chemistry
        </div>
        <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:10px 12px; font-size:12px;">
          <strong style="color:#0F766E; display:block;">Module 6</strong> Medical Applications
        </div>
        <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:8px; padding:10px 12px; font-size:12px;">
          <strong style="color:#0F766E; display:block;">Module 7</strong> Preparation Skills
        </div>
        <div style="background:#ECFDF5; border:1.5px solid #10B981; border-radius:8px; padding:10px 12px; font-size:12px;">
          <strong style="color:#047857; display:block;">Module 8</strong> Challenge Zone (DONE)
        </div>
      </div>

      <button type="button" id="btn-m8-ceremony-finish" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:14px 32px; font-size:15px; font-weight:850; cursor:pointer; box-shadow:0 4px 16px rgba(15,118,110,0.25);">
        Return to NEET Foundation Dashboard
      </button>
    </div>
  `;
};


// ================= SECTION 9: MODULE 8 FINAL BIG MODULE MOCK ENGINE ================


// =========================================================================
// NEET FOUNDATION MODULE 8: FINAL BIG MOCK ENGINE (EXAM & RESULT VIEWS)
// =========================================================================

(function() {

  // -----------------------------------------------------------------------
  // 1. RENDER MODULE 8 BIG MOCK BANNER CARD (OVERVIEW DASHBOARD)
  // -----------------------------------------------------------------------
  window.renderNEETM8MockBannerCard = function(state) {
    if (!state) state = window.AppState || {};
    const mockStatus = (state && state.neetM8MockStatus) || (window.AppState && window.AppState.neetM8MockStatus);

    const hasPassed = mockStatus && mockStatus.hasPassed;
    const bestScore = mockStatus ? (mockStatus.bestScore || 0) : 0;
    const attemptsCount = mockStatus ? (mockStatus.attemptsCount || 0) : 0;
    const hasActive = mockStatus && mockStatus.hasActiveAttempt;

    let statusBadgeHtml = "";
    let btnText = "Start Big Mock &rarr;";
    if (hasActive) {
      statusBadgeHtml = `<span style="background:#FEF3C7; color:#B45309; border:1px solid #FDE68A; padding:4px 12px; border-radius:999px; font-size:11.5px; font-weight:850; letter-spacing:0.3px;">ACTIVE ATTEMPT IN PROGRESS • RESUME</span>`;
      btnText = "Resume Big Mock &rarr;";
    } else if (hasPassed) {
      statusBadgeHtml = `<span style="background:#DCFCE7; color:#166534; border:1px solid #BBF7D0; padding:4px 12px; border-radius:999px; font-size:11.5px; font-weight:850; letter-spacing:0.3px;">FINAL MOCK PASSED ✓ (${bestScore}/30)</span>`;
      btnText = "Retake Big Mock &rarr;";
    } else if (attemptsCount > 0) {
      const latestScore = mockStatus.latestAttempt ? mockStatus.latestAttempt.score : 0;
      statusBadgeHtml = `<span style="background:#FEE2E2; color:#B91C1C; border:1px solid #FECACA; padding:4px 12px; border-radius:999px; font-size:11.5px; font-weight:850; letter-spacing:0.3px;">NOT PASSED (${latestScore}/30) • RETRY</span>`;
      btnText = "Retry Big Mock &rarr;";
    } else {
      statusBadgeHtml = `<span style="background:#E8F7F3; color:#0F766E; border:1px solid #99F6E4; padding:4px 12px; border-radius:999px; font-size:11.5px; font-weight:850; letter-spacing:0.3px;">FINAL ASSESSMENT • READY</span>`;
      btnText = "Start Big Mock &rarr;";
    }

    return `
      <div id="neet-m8-mock-banner-card" style="background: linear-gradient(135deg, #F0FDFA 0%, #E8F7F3 50%, #EFF6FF 100%); border: 2px solid #0F766E; border-radius: 20px; padding: 28px 32px; box-shadow: 0 10px 25px -5px rgba(15, 118, 110, 0.12); margin-top: 32px; margin-bottom: 32px;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:20px;">
          <div style="max-width:740px;">
            <div style="display:inline-flex; align-items:center; gap:8px; background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:12px;">
              ${window.getNEETIcon ? window.getNEETIcon("award", 13, 2, "#ffffff") : ""}
              <span>FINAL FOUNDATION ASSESSMENT • MODULE 8</span>
            </div>
            <h2 style="font-size:24px; font-weight:900; color:#12355B; margin:0 0 6px; line-height:1.3;">
              MODULE 8 BIG MOCK
            </h2>
            <div style="font-size:16px; font-weight:800; color:#0F766E; margin-bottom:10px;">
              NEET Challenge Zone — Final Foundation Assessment
            </div>
            <p style="font-size:14px; line-height:1.65; color:#334155; margin:0 0 16px;">
              A comprehensive assessment that challenges you to connect biology, human physiology, chemistry, genetics, scientific reasoning, medical evidence, data interpretation, problem solving, and future medical science across all 6 Module 8 chapters.
            </p>

            <!-- Chapters Covered -->
            <div style="margin-bottom:16px;">
              <strong style="font-size:12px; color:#12355B; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:8px;">Chapters Covered:</strong>
              <div style="display:flex; flex-wrap:wrap; gap:6px;">
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">1. The Human Body Challenge</span>
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">2. Life Science Investigation Lab</span>
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">3. Chemistry of Life Challenge</span>
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">4. Medical Evidence Laboratory</span>
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">5. Integrated Problem-Solving</span>
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">6. Future Medical Thinker</span>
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
                21/30 Required to Pass (70%)
              </span>
              <span style="background:#ffffff; border:1px solid #CBD5E1; color:#64748B; padding:5px 12px; border-radius:8px; display:inline-flex; align-items:center; gap:6px;">
                No Negative Marking
              </span>
              <span style="background:#ffffff; border:1px solid #CBD5E1; color:#64748B; padding:5px 12px; border-radius:8px; display:inline-flex; align-items:center; gap:6px;">
                Unlimited Attempts
              </span>
            </div>
          </div>

          <div style="text-align:center; min-width:220px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px; padding-top:8px;">
            ${statusBadgeHtml}
            <button id="btn-start-neet-m8-mock" class="neet-btn-start-mock" data-mod="8" style="background:#0F766E; color:#ffffff; border:none; border-radius:12px; padding:14px 28px; font-size:15px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 6px 18px rgba(15, 118, 110, 0.25); transition:all 0.2s ease;">
              <span>${btnText}</span>
              ${window.getNEETIcon ? window.getNEETIcon("arrow-right", 16, 2.5, "#ffffff") : ""}
            </button>
            ${attemptsCount > 0 && mockStatus && mockStatus.latestAttempt ? `
              <button id="btn-view-neet-m8-latest-result" class="neet-btn-view-result" data-att-id="${mockStatus.latestAttempt.id}" data-mod="8" style="background:transparent; color:#0F766E; border:1.5px solid #0F766E; border-radius:8px; padding:6px 14px; font-size:12px; font-weight:800; cursor:pointer;">
                View Latest Attempt (${mockStatus.latestAttempt.score}/30)
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  };

  // -----------------------------------------------------------------------
  // 2. RENDER MODULE 8 BIG MOCK EXAM VIEW (30 Questions, 40:00 Timer)
  // -----------------------------------------------------------------------
  window.renderNEETM8MockExamHTML = function(state, modSeq = 8) {
    if (!state) state = window.AppState || {};
    const mock = state.activeNEETMock || (window.AppState && window.AppState.activeNEETMock);
    if (!mock || !mock.questions || mock.questions.length === 0) {
      return `
        <div style="padding:60px 20px; text-align:center; max-width:600px; margin:0 auto;">
          <div class="spinner color-primary" style="margin:0 auto 16px;"></div>
          <h3 style="font-size:18px; font-weight:800; color:#12355B;">Loading Module 8 Big Mock...</h3>
          <p style="color:#64748B; font-size:14px;">Preparing 30 authoritative questions on NEET Challenge Zone and server-authoritative timer.</p>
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

    // Module 8 Authoritative 6 Chapter Names
    const chNames = [
      "The Human Body Challenge — Integrating Cells, Organs & Body Systems",
      "The Life Science Investigation Lab — From Observation to Biological Explanation",
      "The Chemistry of Life Challenge — Matter, Reactions, Solutions & Biomolecules",
      "The Medical Evidence Laboratory — Data, Diagnosis Concepts & Scientific Reasoning",
      "The Integrated NEET Problem-Solving Arena — Biology + Chemistry + Physics + Logic",
      "The Future Medical Thinker Challenge — Evidence, Technology, AI & Scientific Decision-Making"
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

    // Options A, B, C, D (100% Clickable Container)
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
             style="border:${cardBorder}; background:${cardBg}; border-radius:12px; padding:14px 18px; margin-bottom:10px; cursor:pointer; display:flex; align-items:flex-start; gap:14px; transition:all 0.15s ease; outline:none; width:100%; box-sizing:border-box;">
          <div class="neet-mock-opt-badge" style="width:28px; height:28px; border-radius:50%; background:${badgeBg}; color:${badgeColor}; display:flex; align-items:center; justify-content:center; font-weight:850; font-size:13px; flex-shrink:0; pointer-events:none; margin-top:2px;">
            ${opt.key}
          </div>
          <div class="neet-mock-opt-text" style="font-size:14.5px; color:#1E293B; line-height:1.6; flex:1; pointer-events:none; word-break:break-word; overflow-wrap:break-word;">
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
                Submit Mock &rarr;
              </button>
            </div>
          </div>
        </div>
      `;
    }

    const timerFormatted = window.formatNEETMockTimer ? window.formatNEETMockTimer(mock.remainingSeconds) : Math.floor(mock.remainingSeconds/60) + ':' + (mock.remainingSeconds%60 < 10 ? '0' : '') + (mock.remainingSeconds%60);

    return `
      <div class="neet-mock-workspace animate-fade-in" style="max-width:1160px; margin:0 auto; padding:20px;">
        <!-- TOP EXAM BAR -->
        <div class="neet-mock-header-bar" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:16px 24px; margin-bottom:20px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px; box-shadow:0 4px 12px rgba(15,118,110,0.04);">
          <div style="display:flex; align-items:center; gap:12px;">
            <span style="background:#E8F7F3; color:#0F766E; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
              NEET CHALLENGE ZONE • MODULE 8 BIG MOCK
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
                ${timerFormatted}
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
                  &larr; Previous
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
  // 3. RENDER MODULE 8 BIG MOCK RESULT DASHBOARD
  // -----------------------------------------------------------------------
  window.renderNEETM8MockResultHTML = function(state, modSeq = 8) {
    if (!state) state = window.AppState || {};
    const res = state.neetMockResult || (window.AppState && window.AppState.neetMockResult);
    if (!res) {
      return `
        <div style="padding:60px 20px; text-align:center; max-width:600px; margin:0 auto;">
          <p style="color:#64748B;">No mock test result found for Module 8.</p>
          <button id="btn-back-to-module8-from-result" class="neet-btn-back-module" data-mod="8" style="background:#0F766E; color:#ffffff; border:none; padding:10px 20px; border-radius:8px; font-weight:800; cursor:pointer;">
            &larr; Return to Module 8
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

    // Chapter Breakdown rows (Chapters 1 to 6)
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
          <button id="btn-back-to-module8-from-result" style="background:none; border:none; padding:0; color:#0F766E; cursor:pointer; font-weight:800; display:inline-flex; align-items:center; gap:4px;">
            ${window.getNEETIcon ? window.getNEETIcon("arrow-left", 14, 2, "#0F766E") : ""}
            <span>Back to Module 8 Overview</span>
          </button>
        </div>

        <!-- HERO SCORE CARD -->
        <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 50%, #12355B 100%); border-radius:24px; padding:36px 40px; color:#ffffff; box-shadow:0 12px 36px rgba(15,118,110,0.22); margin-bottom:32px;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:24px;">
            <div>
              <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.16); padding:4px 12px; border-radius:999px; font-size:11.5px; font-weight:850; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:12px;">
                ${window.getNEETIcon ? window.getNEETIcon("award", 13, 2, "#ffffff") : ""}
                <span>MODULE 8 BIG MOCK</span>
              </div>
              <h1 style="font-size:32px; font-weight:900; margin:0 0 6px; line-height:1.2; color:#FFFFFF !important;">
                NEET Challenge Zone — Final Foundation Assessment
              </h1>
              <div style="font-size:15px; color:#E6F4F1; max-width:650px; line-height:1.6; margin-top:8px;">
                ${isPass 
                  ? "Module 8 Big Mock Passed! You demonstrated exceptional mastery across biological integration, chemical principles, empirical investigation design, diagnostic reasoning, and future medical science."
                  : "You did not reach the passing score. Score: " + score + "/30. Required: 21/30 (70%). Review the detailed rationales below and retry."}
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
            <button id="btn-result-retry-neet-mock" data-mod="8" style="background:#ffffff; color:#0F766E; border:1.5px solid #0F766E; border-radius:10px; padding:12px 22px; font-size:14px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px;">
              <span>Retry Mock</span>
              ${window.getNEETIcon ? window.getNEETIcon("activity", 14, 2, "#0F766E") : ""}
            </button>
          </div>

          <button id="btn-back-to-module8-from-result-bottom" style="background:transparent; color:#64748B; border:1px solid #CBD5E1; border-radius:10px; padding:12px 18px; font-size:13px; font-weight:750; cursor:pointer;">
            Back to Module 8
          </button>
        </div>

        <!-- TWO COLUMN ANALYTICS: CHAPTER BREAKDOWN + RECOMMENDATIONS -->
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap:24px; margin-bottom:36px;">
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

  console.log("NEET Module 8: Big Mock engine loaded successfully.");
})();


// ================= SECTION 10: CORE RUNTIME, ROUTING & DISPATCHER ================


// =========================================================================
// NEET MODULE 8: CATALOG DATA, DASHBOARD, ROUTER & EVENT DELEGATION
// =========================================================================

(function() {
  // 1. Module 8 Authoritative Chapter Catalog
  window.NEET_M8_CHAPTERS = [
    {
      seq: 1,
      title: "The Human Body Challenge — Integrating Cells, Organs & Body Systems",
      time: "60 mins",
      icon: "activity",
      desc: "Deconstruct the human body as an integrated continuum from cells to organ systems. Explore digestive transport, pulmonary gas diffusion, circulatory hemodynamics, and endocrine coordination."
    },
    {
      seq: 2,
      title: "The Life Science Investigation Lab — From Observation to Biological Explanation",
      time: "65 mins",
      icon: "compass",
      desc: "Master the empirical investigation lifecycle. Formulate testable hypotheses, isolate independent and dependent variables, eliminate confounding factors, and parse coordinate rate plots."
    },
    {
      seq: 3,
      title: "The Chemistry of Life Challenge — Matter, Reactions, Solutions & Biomolecules",
      time: "65 mins",
      icon: "layers",
      desc: "Connect chemical principles to physiological function. Analyze covalent polarity, aqueous solvent dynamics, osmotic tonicity, bicarbonate pH buffering, and enzyme stereochemistry."
    },
    {
      seq: 4,
      title: "The Medical Evidence Laboratory — Data, Diagnosis Concepts & Scientific Reasoning",
      time: "60 mins",
      icon: "clipboard",
      desc: "Cultivate scientific epistemology in medicine. Differentiate observations, measurements, and claims; interpret sensitivity, specificity, false positive frequencies, and cohort statistics."
    },
    {
      seq: 5,
      title: "The Integrated NEET Problem-Solving Arena — Biology + Chemistry + Physics + Logic",
      time: "70 mins",
      icon: "target",
      desc: "Tackle composite multi-disciplinary scenarios. Deconstruct complex problems into sub-components, map cross-science mechanisms, and debug flawed student reasoning chains."
    },
    {
      seq: 6,
      title: "The Future Medical Thinker Challenge — Evidence, Technology, AI & Scientific Decision-Making",
      time: "65 mins",
      icon: "award",
      desc: "Explore the modern biomedical frontier. Examine diagnostic imaging modalities, high-throughput genomic variant classification, machine learning training architectures, algorithmic bias, and human oversight."
    }
  ];

  // 2. Quiz Answer Keys and Rationales for Module 8 (matching server.js)
  window.NEET_M8_QUIZ_DATA = {
    1: {
      q1: { correct: "C", exp: "During physical exertion, muscle ATP consumption rises immediately, requiring coupled cardiopulmonary upregulation to deliver oxygen and clear metabolic carbon dioxide." },
      q2: { correct: "B", exp: "Pulmonary ventilation is bulk airflow, alveolar gas exchange is passive diffusion across the respiratory membrane, and cellular respiration is biochemical mitochondrial ATP generation." },
      q3: { correct: "D", exp: "According to Fick's Law of diffusion, flux is directly proportional to surface area and concentration gradient, and inversely proportional to membrane diffusion distance." },
      q4: { correct: "A", exp: "Elevated plasma osmolarity triggers hypothalamic osmoreceptors to release ADH, inserting aquaporin channels into renal collecting ducts to conserve water." }
    },
    2: {
      q1: { correct: "B", exp: "The independent variable is the factor deliberately manipulated by the investigator (light intensity), while the dependent variable is the measured biological response." },
      q2: { correct: "A", exp: "A control group isolates the experimental variable from baseline confounding factors, proving that the observed response is attributable solely to the treatment." },
      q3: { correct: "C", exp: "When temperature and light intensity are altered simultaneously, they become confounding variables, making it scientifically impossible to attribute rate changes to either factor alone." },
      q4: { correct: "D", exp: "Empirical coordinate data show mathematical association within tested boundaries; extrapolation beyond measured data and asserting unverified causality are invalid." }
    },
    3: {
      q1: { correct: "A", exp: "Water's permanent electrical dipole and extensive intermolecular hydrogen bonding confer a high specific heat capacity and enable hydration of biological ions and polar solutes." },
      q2: { correct: "C", exp: "In a hypotonic environment, osmotic water flux proceeds down its chemical potential gradient into the erythrocyte, increasing intracellular hydrostatic pressure toward lysis." },
      q3: { correct: "B", exp: "The law of conservation of mass mandates that every atom in metabolic reactants (C6H12O6 + 6 O2) must be accounted for in the metabolic products (6 CO2 + 6 H2O)." },
      q4: { correct: "D", exp: "Thermal denaturation disrupts secondary and tertiary non-covalent bonds (folding), whereas enzymatic hydrolysis is required to break primary covalent peptide bonds." }
    },
    4: {
      q1: { correct: "B", exp: "A serum troponin concentration of 2.8 ng/mL is an objective empirical measurement; claiming it proves acute infarction without clinical context is a diagnostic inference." },
      q2: { correct: "A", exp: "Sensitivity reflects the probability that a diseased individual tests positive, whereas specificity reflects the probability that a healthy individual tests negative." },
      q3: { correct: "C", exp: "In low-prevalence conditions, even a highly specific test encounters so many true negatives that the absolute number of false positives can outnumber true positives." },
      q4: { correct: "D", exp: "A false negative represents an individual with the condition whose test result was erroneously negative, risking delayed intervention in screening protocols." }
    },
    5: {
      q1: { correct: "C", exp: "Poiseuille's law demonstrates that fluid resistance is inversely proportional to the fourth power of vessel radius (R ∝ 1/r⁴); halving the radius increases resistance 16-fold." },
      q2: { correct: "A", exp: "Under standard physiological conditions, complete oxidation of glucose yielding ~30-32 ATP captures approximately 34-40% of Gibbs free energy, dissipating remainder as heat." },
      q3: { correct: "B", exp: "Hierarchical problem decomposition requires isolating givens, defining required target variables, and mapping underlying chemical/physical mechanisms before computing." },
      q4: { correct: "D", exp: "Cognitive error debugging isolates the exact deductive step where a student conflated correlation with mechanistic causation or failed to balance atomic units." }
    },
    6: {
      q1: { correct: "B", exp: "Computed tomography reconstructs tissue electron density via X-ray photon attenuation, whereas MRI maps mobile proton relaxation times within strong magnetic gradients." },
      q2: { correct: "A", exp: "Supervised machine learning algorithms optimize statistical objective functions over training distributions; underrepresented demographic features produce elevated classification error." },
      q3: { correct: "D", exp: "Computational algorithmic variant predictions are probabilistic hypotheses; confirming clinical pathogenicity mandates functional in vitro assays and pedigree segregation." },
      q4: { correct: "C", exp: "Automated artificial intelligence models lack biological understanding and clinical context; human scientific oversight and epistemic caution are mandatory safeguards." }
    }
  };

  // Helper safe refresh for Module 8 views
  function safeRefreshM8(preserveScroll) {
    const panel = document.getElementById("main-content-panel");
    const panelScroll = panel ? panel.scrollTop : 0;
    const winScroll = window.scrollY || window.pageYOffset || 0;

    if (typeof window.refreshNEETView === "function") {
      window.refreshNEETView();
    } else if (typeof window.switchView === "function") {
      window.switchView("neet");
    } else if (typeof window.renderNEETMain === "function") {
      window.renderNEETMain(window.AppState);
    }

    if (preserveScroll) {
      const p = document.getElementById("main-content-panel");
      if (p) p.scrollTop = panelScroll;
      window.scrollTo(0, winScroll);
      requestAnimationFrame(function() {
        const p2 = document.getElementById("main-content-panel");
        if (p2) p2.scrollTop = panelScroll;
        window.scrollTo(0, winScroll);
      });
    }
  }

  // 3. Render Module 8 Overview Dashboard (6 Cards + Bottom Capstone Card + Final Big Mock Card)
  window.renderNEETM8ModuleDetail = function(state) {
    const completedChapters = (state && state.neetCompletedChapters) || (window.AppState && window.AppState.neetCompletedChapters) || [];

    // Fetch Module 8 Big Mock status if not cached
    const studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 1;
    const mockStatus = (state && state.neetM8MockStatus) || (window.AppState && window.AppState.neetM8MockStatus);

    if (!mockStatus && !window._loadingNEETM8MockStatus) {
      window._loadingNEETM8MockStatus = true;
      fetch(`/api/neet/modules/8/mock/status?studentId=${studentId}`)
        .then(r => r.json())
        .then(d => {
          window._loadingNEETM8MockStatus = false;
          if (d && d.success) {
            if (state) state.neetM8MockStatus = d;
            if (window.AppState) window.AppState.neetM8MockStatus = d;
            safeRefreshM8();
          }
        })
        .catch(() => { window._loadingNEETM8MockStatus = false; });
    }

    // Generate 6 Chapter Cards
    let cardsHTML = "";
    for (const ch of window.NEET_M8_CHAPTERS) {
      // Check if completed in DB or state
      const isCompleted = completedChapters.includes(154 + ch.seq) || completedChapters.includes(ch.seq);

      cardsHTML += `
        <div class="m8-chapter-card" data-ch="${ch.seq}" style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:16px; padding:24px; box-shadow:0 4px 14px rgba(15,118,110,0.06); display:flex; flex-direction:column; justify-content:space-between; transition:all 0.2s ease; cursor:pointer;">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
              <span style="font-size:11.5px; font-weight:850; color:#0F766E; background:#E8F7F3; padding:4px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">
                CHAPTER ${ch.seq}
              </span>
              <span style="font-size:12px; color:#64748B; font-weight:700; display:inline-flex; align-items:center; gap:4px;">
                ${ch.time}
              </span>
            </div>

            <h3 style="font-size:17.5px; font-weight:850; color:#0F172A; margin:0 0 10px; line-height:1.4;">
              ${ch.title}
            </h3>

            <p style="font-size:13.5px; color:#475569; line-height:1.6; margin:0 0 18px;">
              ${ch.desc}
            </p>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #F1F5F9; padding-top:14px; margin-top:8px;">
            <span style="font-size:12.5px; font-weight:800; color:${isCompleted ? '#166534' : '#0F766E'};">
              ${isCompleted ? '✓ Completed' : '5 Worked Examples • Quiz'}
            </span>
            <button type="button" class="btn-open-m8-ch" data-ch="${ch.seq}" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 16px; font-size:13px; font-weight:800; cursor:pointer; box-shadow:0 2px 8px rgba(15,118,110,0.2);">
              Open Chapter
            </button>
          </div>
        </div>
      `;
    }

    return `
      <div class="neet-module-detail-container animate-fade-in" style="max-width:1120px; margin:0 auto; padding:24px 20px;">
        
        <!-- MODULE 8 HERO BANNER -->
        <div style="background:linear-gradient(135deg, #0F766E 0%, #0D9488 50%, #1E40AF 100%); border-radius:20px; padding:36px 32px; color:#FFFFFF; margin-bottom:30px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
          <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:5px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.5px; margin-bottom:12px;">
            <span>FINAL CAPSTONE MODULE • MODULE 8</span>
          </div>
          <h1 style="font-size:32px; font-weight:900; margin:0 0 10px; line-height:1.2; color:#FFFFFF !important;">
            NEET CHALLENGE ZONE
          </h1>
          <p style="font-size:16px; font-weight:700; color:#CCFBF1; margin:0 0 10px;">
            Integrate Knowledge • Analyze Evidence • Solve Scientific Problems
          </p>
          <p style="font-size:15px; line-height:1.7; max-width:860px; margin:0; opacity:0.95; color:#E8F7F3;">
            The culminating capstone of the NEET Foundation curriculum. Synthesize cross-disciplinary physiology, empirical laboratory design, bio-chemical kinetics, and scientific epistemology to solve composite multi-science medical entrance problems.
          </p>
        </div>

        <!-- 6 CHAPTER CARDS GRID (APPEARS FIRST BEFORE MOCK) -->
        <div style="margin-bottom:36px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:18px;">
            <h2 style="font-size:22px; font-weight:850; color:#0F766E; margin:0;">
              Module Curriculum Chapters
            </h2>
            <span style="font-size:13px; font-weight:700; color:#64748B;">
              6 Chapters • 30 Worked Examples
            </span>
          </div>

          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:20px;">
            ${cardsHTML}
          </div>
        </div>

        <!-- DEDICATED CARD: FINAL NEET FOUNDATION CAPSTONE LAB -->
        <div style="background:linear-gradient(135deg, #F0FDFA 0%, #FFFFFF 50%, #EFF6FF 100%); border:2px solid #0F766E; border-radius:20px; padding:32px; box-shadow:0 8px 28px rgba(15, 118, 110, 0.12); display:flex; flex-direction:column; gap:16px; margin-bottom:36px;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
            <div>
              <div style="display:inline-flex; align-items:center; gap:6px; background:#0F766E; color:#FFFFFF; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:8px;">
                CROWNING CAPSTONE EXPERIENCE
              </div>
              <h3 style="font-size:24px; font-weight:900; color:#0F172A; margin:0 0 6px;">
                The Medical Science Challenge Lab
              </h3>
              <p style="font-size:14.5px; color:#475569; line-height:1.65; max-width:760px; margin:0;">
                Synthesize all 8 modules into an 8-stage interactive investigation of an athlete undergoing maximal graded exercise testing. Observe empirical telemetry, trace organ communication cascades, plot lactate curves, connect respiration chemistry, audit commercial claims, evaluate medical AI summaries, and formulate your final scientific conclusion.
              </p>
            </div>
            <button type="button" id="btn-m8-launch-capstone" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:12px; padding:14px 28px; font-size:15px; font-weight:900; cursor:pointer; box-shadow:0 4px 16px rgba(15,118,110,0.3); transition:all 0.2s;">
              Launch Capstone Lab →
            </button>
          </div>

          <div style="display:flex; gap:16px; flex-wrap:wrap; font-size:12.5px; color:#115E59; font-weight:700; border-top:1px solid #CCFBF1; padding-top:12px; margin-top:4px;">
            <span>• 8 Interactive Investigation Stages</span>
            <span>• Multidisciplinary Physiological Living Network</span>
            <span>• Official NEET Foundation Completion Ceremony</span>
          </div>
        </div>

        <!-- MODULE 8 BIG MOCK MILESTONE ASSESSMENT CARD (PLACED AT VERY BOTTOM) -->
        <div style="margin-bottom:30px;">
          ${window.renderNEETM8MockBannerCard ? window.renderNEETM8MockBannerCard(state) : ""}
        </div>

      </div>
    `;
  };

  // 4. Render Module 8 Chapter View (with Breadcrumb Nav & Prev/Next)
  window.renderNEETM8ChapterView = function(state, chSeq) {
    const seq = parseInt(chSeq, 10) || 1;
    let chapterBody = "";

    switch (seq) {
      case 1: chapterBody = window.renderNEETM8Chapter1 ? window.renderNEETM8Chapter1() : "<p>Loading Chapter 1...</p>"; break;
      case 2: chapterBody = window.renderNEETM8Chapter2 ? window.renderNEETM8Chapter2() : "<p>Loading Chapter 2...</p>"; break;
      case 3: chapterBody = window.renderNEETM8Chapter3 ? window.renderNEETM8Chapter3() : "<p>Loading Chapter 3...</p>"; break;
      case 4: chapterBody = window.renderNEETM8Chapter4 ? window.renderNEETM8Chapter4() : "<p>Loading Chapter 4...</p>"; break;
      case 5: chapterBody = window.renderNEETM8Chapter5 ? window.renderNEETM8Chapter5() : "<p>Loading Chapter 5...</p>"; break;
      case 6: chapterBody = window.renderNEETM8Chapter6 ? window.renderNEETM8Chapter6() : "<p>Loading Chapter 6...</p>"; break;
      default: chapterBody = window.renderNEETM8Chapter1 ? window.renderNEETM8Chapter1() : "<p>Invalid Chapter</p>";
    }

    const prevDisabled = seq <= 1 ? "disabled style='opacity:0.4; cursor:not-allowed;'" : "";
    const nextDisabled = seq >= 6 ? "disabled style='opacity:0.4; cursor:not-allowed;'" : "";

    return `
      <div class="neet-chapter-view-wrapper animate-fade-in" style="max-width:1080px; margin:0 auto; padding:16px 20px 40px;">
        
        <!-- BREADCRUMB NAVIGATION BAR -->
        <div style="display:flex; justify-content:space-between; align-items:center; background:#FFFFFF; border:1px solid #CCFBF1; border-radius:12px; padding:12px 20px; margin-bottom:20px; box-shadow:0 2px 8px rgba(15,118,110,0.04); flex-wrap:wrap; gap:10px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <button type="button" id="btn-m8-back-overview" style="background:transparent; border:none; color:#0F766E; font-weight:800; font-size:13px; cursor:pointer; display:inline-flex; align-items:center; gap:4px; padding:0;">
              ← Module 8 Overview
            </button>
            <span style="color:#CBD5E1;">/</span>
            <span style="font-size:13px; font-weight:750; color:#334155;">Chapter ${seq} of 6</span>
          </div>

          <div style="display:flex; gap:8px;">
            <button type="button" class="btn-m8-nav-prev" data-cur="${seq}" ${prevDisabled} style="background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; border-radius:6px; padding:6px 14px; font-size:12.5px; font-weight:750; cursor:pointer;">
              ← Previous
            </button>
            <button type="button" class="btn-m8-nav-next" data-cur="${seq}" ${nextDisabled} style="background:#0F766E; color:#FFFFFF; border:none; border-radius:6px; padding:6px 14px; font-size:12.5px; font-weight:750; cursor:pointer;">
              Next Chapter →
            </button>
          </div>
        </div>

        <!-- CHAPTER CONTENT -->
        ${chapterBody}

      </div>
    `;
  };

  // 5. GLOBAL EVENT DELEGATION FOR MODULE 8
  document.addEventListener("keydown", function(e) {
    if (e.key === "Enter" || e.key === " ") {
      const optCard = document.activeElement && document.activeElement.closest(".neet-mock-opt-card");
      if (optCard) {
        e.preventDefault();
        optCard.click();
      }
    }
  });

  document.addEventListener("click", function(e) {
    const t = e.target;
    if (!t) return;

    // A. Start / Resume / Retry Module 8 Mock Test
    const startM8MockBtn = t.closest("#btn-start-neet-m8-mock, .neet-btn-start-mock[data-mod='8']");
    if (startM8MockBtn) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const mockStatus = (window.AppState && window.AppState.neetM8MockStatus);
      const isRetry = mockStatus && (mockStatus.hasPassed || (mockStatus.attemptsCount > 0 && !mockStatus.hasActiveAttempt));
      if (typeof window.startNEETModuleMock === "function") {
        window.startNEETModuleMock(8, Boolean(isRetry));
      }
      return;
    }

    // B. View Latest / Past Attempt Result
    const viewPastBtn = t.closest("#btn-view-neet-m8-latest-result, .neet-btn-view-result[data-mod='8']");
    if (viewPastBtn) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const attId = parseInt(viewPastBtn.getAttribute("data-att-id"), 10);
      if (attId && typeof window.loadNEETMockAttemptReview === "function") {
        window.loadNEETMockAttemptReview(attId, 8);
      }
      return;
    }

    // C. Click Option Card in Active Module 8 Mock
    const mockOptCard = t.closest(".neet-mock-opt-card");
    if (mockOptCard) {
      const activeMock = (window.AppState && window.AppState.activeNEETMock);
      const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || (activeMock && activeMock.moduleId);
      if (curMod === 8 && activeMock) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        const optKey = mockOptCard.getAttribute("data-opt-key") || mockOptCard.getAttribute("data-opt");
        const qIndex = activeMock.currentQIndex || 0;
        const qNum = activeMock.questions[qIndex].question_order;
        if (!activeMock.answers) activeMock.answers = {};
        activeMock.answers[qNum] = optKey;
        if (typeof window.saveNEETMockAnswer === "function") {
          window.saveNEETMockAnswer(qNum, optKey);
        }

        // Visual update
        const parent = mockOptCard.parentElement;
        if (parent) {
          parent.querySelectorAll(".neet-mock-opt-card").forEach(c => {
            c.classList.remove("selected");
            c.style.border = "1.5px solid #CBD5E1";
            c.style.background = "#ffffff";
            const b = c.querySelector(".neet-mock-opt-badge");
            if (b) { b.style.background = "#F1F5F9"; b.style.color = "#1E293B"; }
          });
        }
        mockOptCard.classList.add("selected");
        mockOptCard.style.border = "2px solid #0F766E";
        mockOptCard.style.background = "#F0FDFA";
        const badge = mockOptCard.querySelector(".neet-mock-opt-badge");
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
      if (curMod === 8 && activeMock && activeMock.currentQIndex > 0) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        activeMock.currentQIndex--;
        safeRefreshM8(true);
      }
      return;
    }

    // E. Mock Next Button
    const nextMockBtn = t.closest("#btn-neet-mock-next");
    if (nextMockBtn) {
      const activeMock = (window.AppState && window.AppState.activeNEETMock);
      const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || (activeMock && activeMock.moduleId);
      if (curMod === 8 && activeMock) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        if (activeMock.currentQIndex < activeMock.questions.length - 1) {
          activeMock.currentQIndex++;
          safeRefreshM8(true);
        } else {
          activeMock.showSubmitConfirm = true;
          if (window.AppState) window.AppState.showNEETMockSubmitModal = true;
          safeRefreshM8(true);
        }
      }
      return;
    }

    // F. Clear Selection Button
    const clearMockBtn = t.closest("#btn-neet-mock-clear");
    if (clearMockBtn) {
      const activeMock = (window.AppState && window.AppState.activeNEETMock);
      const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || (activeMock && activeMock.moduleId);
      if (curMod === 8 && activeMock) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        const qIndex = activeMock.currentQIndex || 0;
        const qNum = activeMock.questions[qIndex].question_order;
        if (activeMock.answers) delete activeMock.answers[qNum];
        if (typeof window.saveNEETMockAnswer === "function") {
          window.saveNEETMockAnswer(qNum, "");
        }
        safeRefreshM8(true);
      }
      return;
    }

    // G. Palette Jump Buttons
    const palBtn = t.closest(".neet-mock-pal-btn[data-goto-q]");
    if (palBtn) {
      const activeMock = (window.AppState && window.AppState.activeNEETMock);
      const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || (activeMock && activeMock.moduleId);
      if (curMod === 8 && activeMock) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        const targetIdx = parseInt(palBtn.getAttribute("data-goto-q"), 10);
        if (!isNaN(targetIdx) && targetIdx >= 0 && targetIdx < activeMock.questions.length) {
          activeMock.currentQIndex = targetIdx;
          safeRefreshM8(true);
        }
      }
      return;
    }

    // H. Trigger Submit Modal Buttons
    const triggerSubmitBtn = t.closest("#btn-trigger-neet-mock-submit, #btn-palette-neet-submit");
    if (triggerSubmitBtn) {
      const activeMock = (window.AppState && window.AppState.activeNEETMock);
      const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || (activeMock && activeMock.moduleId);
      if (curMod === 8 && activeMock) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        activeMock.showSubmitConfirm = true;
        if (window.AppState) window.AppState.showNEETMockSubmitModal = true;
        safeRefreshM8(true);
      }
      return;
    }

    // I. Cancel Submit Modal
    const cancelSubmitBtn = t.closest("#btn-cancel-neet-mock-submit, .neet-btn-cancel-submit");
    if (cancelSubmitBtn) {
      const activeMock = (window.AppState && window.AppState.activeNEETMock);
      const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || (activeMock && activeMock.moduleId);
      if (curMod === 8 && activeMock) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        activeMock.showSubmitConfirm = false;
        if (window.AppState) window.AppState.showNEETMockSubmitModal = false;
        safeRefreshM8(true);
      }
      return;
    }

    // J. Confirm Final Submit
    const confirmSubmitBtn = t.closest("#btn-confirm-neet-mock-submit, .neet-btn-confirm-submit");
    if (confirmSubmitBtn) {
      const activeMock = (window.AppState && window.AppState.activeNEETMock);
      const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || (activeMock && activeMock.moduleId);
      if (curMod === 8 && activeMock) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        if (typeof window.submitNEETModuleMock === "function") {
          window.submitNEETModuleMock(8);
        }
      }
      return;
    }

    // K. Retake Mock from Result Screen
    const retryFromResBtn = t.closest("#btn-result-retry-neet-mock");
    if (retryFromResBtn) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      if (typeof window.startNEETModuleMock === "function") {
        window.startNEETModuleMock(8, true);
      }
      return;
    }

    // L. Return to Module 8 from Result Screen
    const backToM8FromRes = t.closest("#btn-back-to-module8-from-result, #btn-back-to-module8-from-result-bottom");
    if (backToM8FromRes) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      if (window.AppState) {
        window.AppState.neetViewMode = "module_detail";
        window.AppState.neetActiveModuleSeq = 8;
        window.AppState.neetM8SubView = null;
      }
      safeRefreshM8();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // M. Filter Buttons in Review Dashboard
    const filterBtn = t.closest(".neet-review-filter-btn");
    if (filterBtn) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const filter = filterBtn.getAttribute("data-review-filter") || "all";
      if (window.AppState) window.AppState.neetMockReviewFilter = filter;
      safeRefreshM8();
      return;
    }

    // N. Scroll to Reviews
    const scrollReviewsBtn = t.closest("#btn-scroll-to-reviews");
    if (scrollReviewsBtn) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const anchor = document.getElementById("neet-mock-reviews-anchor");
      if (anchor) anchor.scrollIntoView({ behavior: "smooth" });
      return;
    }

    // 1. Open Chapter from Card or Button
    const chCard = t.closest(".m8-chapter-card") || t.closest(".btn-open-m8-ch");
    if (chCard) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const chSeq = parseInt(chCard.getAttribute("data-ch"), 10) || 1;
      if (window.AppState) {
        window.AppState.neetActiveModuleSeq = 8;
        window.AppState.neetActiveChapterSeq = chSeq;
        window.AppState.neetActiveChapterNum = chSeq;
        window.AppState.neetViewMode = "chapter";
        window.AppState.neetM8SubView = null;
        if (typeof window.refreshNEETView === "function") {
          window.refreshNEETView();
        } else if (typeof window.renderNEETMain === "function") {
          window.renderNEETMain(window.AppState);
        }
      }
      return;
    }

    // 2. Launch Capstone Lab Button
    const launchCapstone = t.closest("#btn-m8-launch-capstone") || t.closest(".btn-m8-launch-capstone");
    if (launchCapstone) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      if (window.AppState) {
        window.AppState.neetActiveModuleSeq = 8;
        window.AppState.neetViewMode = "module_detail";
        window.AppState.neetM8SubView = "capstone_lab";
        if (typeof window.refreshNEETView === "function") {
          window.refreshNEETView();
        } else if (typeof window.renderNEETMain === "function") {
          window.renderNEETMain(window.AppState);
        }
      }
      return;
    }

    // 3. Back to Module 8 Overview
    const backOverview = t.closest("#btn-m8-back-overview") || t.closest("#btn-m8-capstone-back") || t.closest("#btn-m8-ceremony-finish");
    if (backOverview) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      if (window.AppState) {
        window.AppState.neetActiveModuleSeq = 8;
        window.AppState.neetViewMode = "module_detail";
        window.AppState.neetM8SubView = null;
        if (typeof window.refreshNEETView === "function") {
          window.refreshNEETView();
        } else if (typeof window.renderNEETMain === "function") {
          window.renderNEETMain(window.AppState);
        }
      }
      return;
    }

    // 4. Chapter Prev/Next Navigation
    const navPrev = t.closest(".btn-m8-nav-prev");
    if (navPrev && !navPrev.disabled) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const cur = parseInt(navPrev.getAttribute("data-cur"), 10) || 1;
      if (cur > 1 && window.AppState) {
        window.AppState.neetActiveModuleSeq = 8;
        window.AppState.neetActiveChapterSeq = cur - 1;
        window.AppState.neetActiveChapterNum = cur - 1;
        window.AppState.neetViewMode = "chapter";
        window.AppState.neetM8SubView = null;
        safeRefreshM8(false);
        const panel = document.getElementById("main-content-panel");
        if (panel) panel.scrollTop = 0;
        window.scrollTo({ top: 0, behavior: "smooth" });
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }
      return;
    }
    const navNext = t.closest(".btn-m8-nav-next");
    if (navNext && !navNext.disabled) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const cur = parseInt(navNext.getAttribute("data-cur"), 10) || 1;
      if (window.AppState) {
        window.AppState.neetActiveModuleSeq = 8;
        if (cur < 6) {
          window.AppState.neetActiveChapterSeq = cur + 1;
          window.AppState.neetActiveChapterNum = cur + 1;
          window.AppState.neetViewMode = "chapter";
          window.AppState.neetM8SubView = null;
        } else {
          window.AppState.neetViewMode = "module_detail";
          window.AppState.neetM8SubView = "capstone_lab";
        }
        safeRefreshM8(false);
        const panel = document.getElementById("main-content-panel");
        if (panel) panel.scrollTop = 0;
        window.scrollTo({ top: 0, behavior: "smooth" });
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }
      return;
    }

    // 5. Worked Example Tabs Switcher (.m8-ex-tab-btn)
    const exTabBtn = t.closest(".m8-ex-tab-btn");
    if (exTabBtn) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const ch = exTabBtn.getAttribute("data-ch");
      const ex = exTabBtn.getAttribute("data-ex");

      const parentTabs = exTabBtn.parentElement;
      if (parentTabs) {
        parentTabs.querySelectorAll(".m8-ex-tab-btn").forEach(b => {
          b.style.background = "#FFFFFF";
          b.style.color = "#334155";
          b.style.borderColor = "#CBD5E1";
        });
      }
      exTabBtn.style.background = "#0F766E";
      exTabBtn.style.color = "#FFFFFF";
      exTabBtn.style.borderColor = "#0F766E";

      // Hide all panels for this chapter, show target
      for (let i = 1; i <= 5; i++) {
        const p = document.getElementById(`m8-ch${ch}-ex${i}-panel`);
        if (p) p.style.display = (i == ex) ? "block" : "none";
      }
      return;
    }

    // 6. Option Card Selection (.m8-opt-card)
    const optCard = t.closest(".m8-opt-card");
    if (optCard) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const radio = optCard.querySelector("input[type='radio']");
      if (radio) {
        radio.checked = true;
        const parentGrid = optCard.parentElement;
        if (parentGrid) {
          parentGrid.querySelectorAll(".m8-opt-card").forEach(c => {
            c.style.borderColor = "#CBD5E1";
            c.style.background = "#FFFFFF";
          });
        }
        optCard.style.borderColor = "#0F766E";
        optCard.style.background = "#F0FDFA";
      }
      return;
    }

    // 7. Submit Chapter Quiz (.btn-submit-m8-quiz)
    const submitQuiz = t.closest(".btn-submit-m8-quiz");
    if (submitQuiz) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const chSeq = parseInt(submitQuiz.getAttribute("data-ch"), 10) || 1;
      const qData = window.NEET_M8_QUIZ_DATA && window.NEET_M8_QUIZ_DATA[chSeq];
      if (!qData) return;

      const studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 1;
      const answers = {};
      let score = 0;
      let allAnswered = true;

      for (let qNum = 1; qNum <= 4; qNum++) {
        const qKey = `m8_ch${chSeq}_q${qNum}`;
        const radios = document.querySelectorAll(`input[name="${qKey}"]`);
        let selectedVal = "";
        radios.forEach(r => { if (r.checked) selectedVal = r.value; });
        answers[qKey] = selectedVal;

        const fb = document.getElementById(`m8-ch${chSeq}-q${qNum}-fb`);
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

      const badge = document.getElementById(`m8-ch${chSeq}-quiz-score-badge`);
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

        // Submit to server endpoint
        fetch(`/api/neet/modules/8/chapters/${chSeq}/quiz`, {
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
        .catch(err => console.warn("M8 Quiz server submission fallback:", err));
      }
      return;
    }

    // 8. Complete Chapter Button (.btn-complete-neet-m8-ch)
    const compBtn = t.closest(".btn-complete-neet-m8-ch");
    if (compBtn) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const chSeq = parseInt(compBtn.getAttribute("data-ch"), 10) || 1;
      const studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 1;
      const chapterId = 154 + chSeq; // Chapter IDs 155..160

      compBtn.style.background = "#15803D";
      if (chSeq < 6) {
        compBtn.innerHTML = `✓ Chapter 0${chSeq} Completed! Moving to Chapter ${chSeq + 1}...`;
      } else {
        compBtn.innerHTML = `✓ Chapter 06 Completed! Moving to Capstone Lab...`;
      }

      if (typeof window.showToast === "function") {
        if (chSeq < 6) {
          window.showToast("success", `Chapter 0${chSeq} completed! Advancing to Chapter ${chSeq + 1}...`);
        } else {
          window.showToast("success", `Chapter 06 completed! Advancing to Medical Science Capstone Lab...`);
        }
      }

      // Record in AppState immediately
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

      let advanced = false;
      function advanceNext() {
        if (advanced) return;
        advanced = true;
        if (window.AppState) {
          window.AppState.neetActiveModuleSeq = 8;
          if (chSeq < 6) {
            window.AppState.neetActiveChapterSeq = chSeq + 1;
            window.AppState.neetActiveChapterNum = chSeq + 1;
            window.AppState.neetViewMode = "chapter";
            window.AppState.neetM8SubView = null;
          } else {
            window.AppState.neetViewMode = "module_detail";
            window.AppState.neetM8SubView = "capstone_lab";
          }
        }
        safeRefreshM8(false);
        const panel = document.getElementById("main-content-panel");
        if (panel) panel.scrollTop = 0;
        window.scrollTo({ top: 0, behavior: "smooth" });
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }

      // Submit to server in background, navigate after short confirmation delay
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
      .catch(err => console.warn("Chapter completion server sync fallback:", err))
      .finally(() => {
        setTimeout(advanceNext, 350);
      });

      // Safety fallback timer if fetch hangs
      setTimeout(advanceNext, 750);
      return;
    }

    // 9. Capstone Option Cards (.m8-cap-opt-card)
    const capOpt = t.closest(".m8-cap-opt-card");
    if (capOpt) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const stage = capOpt.getAttribute("data-stage");
      const ans = capOpt.getAttribute("data-ans");
      const radio = capOpt.querySelector("input[type='radio']");
      if (radio) radio.checked = true;

      const parent = capOpt.parentElement;
      if (parent) {
        parent.querySelectorAll(".m8-cap-opt-card").forEach(c => {
          c.style.borderColor = "#CBD5E1";
          c.style.background = "#FFFFFF";
        });
      }
      capOpt.style.borderColor = "#0F766E";
      capOpt.style.background = "#F0FDFA";

      // Enable the Next button for this stage
      const nextBtn = document.getElementById(`btn-m8-cap-s${stage}-next`);
      if (nextBtn) {
        nextBtn.disabled = false;
        nextBtn.style.background = "#0F766E";
        nextBtn.style.cursor = "pointer";
      }

      // Show stage feedback
      const fb = document.getElementById(`m8-cap-s${stage}-fb`);
      if (fb) {
        fb.style.display = "block";
        fb.style.background = "#F0FDF4";
        fb.style.border = "1.5px solid #86EFAC";
        fb.style.color = "#166534";
        fb.innerHTML = `<strong>Validated Scientific Reasoning:</strong> Choice registered. Proceed to the next analytical step.`;
      }
      return;
    }

    // 10. Capstone Next/Prev Stage Buttons
    for (let s = 1; s <= 7; s++) {
      const nextBtn = t.closest(`#btn-m8-cap-s${s}-next`);
      if (nextBtn && !nextBtn.disabled) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        const container = document.getElementById("m8-capstone-active-stage-container");
        const nextStage = s + 1;
        const renderer = window[`renderNEETM8CapstoneStage${nextStage}`];
        if (container && typeof renderer === "function") {
          container.innerHTML = renderer();
          // Update stage pips
          for (let p = 1; p <= 8; p++) {
            const pip = document.getElementById(`m8-stage-indicator-${p}`);
            if (pip) {
              pip.style.background = (p <= nextStage) ? "#22C55E" : "rgba(255,255,255,0.25)";
            }
          }
          container.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }
    }

    const prevCapBtn = t.closest(".btn-m8-cap-prev");
    if (prevCapBtn) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const targetStage = parseInt(prevCapBtn.getAttribute("data-target"), 10) || 1;
      const container = document.getElementById("m8-capstone-active-stage-container");
      const renderer = window[`renderNEETM8CapstoneStage${targetStage}`];
      if (container && typeof renderer === "function") {
        container.innerHTML = renderer();
        container.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    // 11. Final Capstone Completion Button (#btn-m8-capstone-complete)
    const compCapstone = t.closest("#btn-m8-capstone-complete");
    if (compCapstone) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 1;

      // Submit to backend
      fetch('/api/neet/modules/8/capstone/complete', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId,
          stageResponses: { completed: true },
          conclusionText: "Full physiological CPET synthesis completed."
        })
      }).catch(err => console.warn("Capstone completion network fallback:", err));

      // Render Ceremony Screen
      const container = document.getElementById("m8-capstone-active-stage-container");
      if (container && typeof window.renderNEETM8CompletionCeremony === "function") {
        container.innerHTML = window.renderNEETM8CompletionCeremony();
        container.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    // 12. Living Body Network Organ Node Click
    const organNode = t.closest(".m8-organ-node");
    if (organNode) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const organ = organNode.getAttribute("data-organ");
      const titleEl = document.getElementById("m8-detail-title");
      const textEl = document.getElementById("m8-detail-text");
      const metricsEl = document.getElementById("m8-detail-metrics");

      const organData = {
        blood: {
          title: "Central Circulation & Blood Pool",
          text: "The cardiovascular circuit couples every physiological compartment. Deoxygenated blood is pumped to alveoli for gas diffusion, re-oxygenated blood transports glucose and nutrients from intestinal villi to working myocytes, and metabolic urea/creatinine are delivered to renal nephrons for excretion.",
          metrics: "Inputs: O2 from lungs, Nutrients from intestines • Outputs: Perfusion to tissues, waste to kidneys"
        },
        brain: {
          title: "Brain & Neuroendocrine Rhythmicity",
          text: "The medulla oblongata and hypothalamus regulate autonomic cardiovascular tone, tidal respiration volume, and neuroendocrine hormone cascades (ADH, ACTH) to preserve dynamic arterial pressure and fluid balance.",
          metrics: "Inputs: Arterial baroreceptor & chemoreceptor afferents • Outputs: Sympathetic / Parasympathetic autonomic efferents"
        },
        lungs: {
          title: "Pulmonary System & Alveolar Diffusion",
          text: "Over 300 million alveoli provide ~100 m² of surface area. Oxygen diffuses across the 0.5-micrometer membrane down a partial pressure gradient into pulmonary capillary erythrocytes, while CO2 diffuses outward to be exhaled.",
          metrics: "Inputs: Mixed venous blood (PO2 40 mmHg) • Outputs: Oxygenated arterial blood (PO2 100 mmHg), exhaled CO2"
        },
        digestive: {
          title: "Gastrointestinal Enteric Absorption",
          text: "Intestinal microvilli actively absorb monosaccharides, amino acids, and fatty acids. Nutrients enter the hepatic portal vein for hepatic processing and systemic distribution to fuel cellular ATP synthesis.",
          metrics: "Inputs: Ingested macronutrients • Outputs: Portal venous glucose, amino acids, and chylomicrons"
        },
        muscle: {
          title: "Working Skeletal Muscle Myocytes",
          text: "During exertion, skeletal myocytes hydrolyze ATP up to 100-fold faster. Local metabolic vasodilators trigger precapillary sphincter relaxation (functional hyperemia) to draw up to 85% of total cardiac output.",
          metrics: "Inputs: Oxygen, Glucose, Fatty Acids • Outputs: Mechanical tension, Heat, CO2, Lactate, H+"
        },
        kidneys: {
          title: "Renal Nephron Osmoregulation & Waste Clearance",
          text: "Glomerular filtration produces ~180 L of ultrafiltrate daily. Tubules reabsorb 99% of water and electrolytes, responding to ADH and Aldosterone to defend blood volume and clear nitrogenous urea.",
          metrics: "Inputs: Renal arterial blood • Outputs: Purified venous blood, concentrated urine"
        }
      };

      if (organData[organ] && titleEl && textEl && metricsEl) {
        titleEl.textContent = organData[organ].title;
        textEl.textContent = organData[organ].text;
        metricsEl.innerHTML = `<span>${organData[organ].metrics}</span>`;
      }
      return;
    }

    // 13. Running Mode Simulator Mode Buttons (.m8-sim-mode-btn)
    const simBtn = t.closest(".m8-sim-mode-btn");
    if (simBtn) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const mode = simBtn.getAttribute("data-mode");
      const parent = simBtn.parentElement;
      if (parent) {
        parent.querySelectorAll(".m8-sim-mode-btn").forEach(b => {
          b.style.background = "#FFFFFF";
          b.style.color = "#334155";
          b.style.borderColor = "#CBD5E1";
        });
      }
      simBtn.style.background = "#0F766E";
      simBtn.style.color = "#FFFFFF";
      simBtn.style.borderColor = "#0F766E";

      const hrEl = document.getElementById("m8-telemetry-hr");
      const coEl = document.getElementById("m8-telemetry-co");
      const rrEl = document.getElementById("m8-telemetry-rr");
      const veEl = document.getElementById("m8-telemetry-ve");
      const lacEl = document.getElementById("m8-telemetry-lactate");
      const atpEl = document.getElementById("m8-telemetry-atp");
      const barHr = document.getElementById("m8-bar-hr");
      const barRr = document.getElementById("m8-bar-rr");
      const barLac = document.getElementById("m8-bar-lactate");
      const narrEl = document.getElementById("m8-sim-narrative");

      if (mode === "rest") {
        if (hrEl) hrEl.textContent = "72 bpm";
        if (coEl) coEl.textContent = "Cardiac Output: 5.0 L/min";
        if (rrEl) rrEl.textContent = "14 breaths/min";
        if (veEl) veEl.textContent = "Minute Vent: 7.0 L/min";
        if (lacEl) lacEl.textContent = "1.1 mmol/L";
        if (atpEl) atpEl.textContent = "Primary: Aerobic Beta-Oxidation";
        if (barHr) barHr.style.width = "25%";
        if (barRr) barRr.style.width = "20%";
        if (barLac) barLac.style.width = "15%";
        if (narrEl) narrEl.innerHTML = "<strong>Baseline Homeostasis:</strong> Basal metabolic rate dominates. Parasympathetic vagal tone maintains resting heart rate at ~72 bpm. Pulmonary tidal volume is ~500 mL, easily satisfying baseline cellular oxidative phosphorylation. Kidneys receive ~20% of cardiac output for continuous glomerular filtration.";
      } else if (mode === "jog") {
        if (hrEl) hrEl.textContent = "135 bpm";
        if (coEl) coEl.textContent = "Cardiac Output: 14.5 L/min";
        if (rrEl) rrEl.textContent = "26 breaths/min";
        if (veEl) veEl.textContent = "Minute Vent: 45.0 L/min";
        if (lacEl) lacEl.textContent = "2.3 mmol/L";
        if (atpEl) atpEl.textContent = "Aerobic Glycolysis + Lipid Oxidation";
        if (barHr) barHr.style.width = "60%";
        if (barRr) barRr.style.width = "50%";
        if (barLac) barLac.style.width = "30%";
        if (narrEl) narrEl.innerHTML = "<strong>Moderate Aerobic Exertion:</strong> Sympathetic tone surges: stroke volume and heart rate both elevate. Skeletal muscle arteriolar vasodilation draws ~65% of cardiac output. Alveolar ventilation increases in direct proportion to metabolic CO2 output, keeping arterial PO2 and PCO2 steady.";
      } else if (mode === "sprint") {
        if (hrEl) hrEl.textContent = "182 bpm";
        if (coEl) coEl.textContent = "Cardiac Output: 22.0 L/min";
        if (rrEl) rrEl.textContent = "46 breaths/min";
        if (veEl) veEl.textContent = "Minute Vent: 115.0 L/min";
        if (lacEl) lacEl.textContent = "8.4 mmol/L";
        if (atpEl) atpEl.textContent = "Anaerobic Glycolysis Surge";
        if (barHr) barHr.style.width = "95%";
        if (barRr) barRr.style.width = "90%";
        if (barLac) barLac.style.width = "85%";
        if (narrEl) narrEl.innerHTML = "<strong>Maximal Anaerobic Sprint:</strong> Glycolytic flux outpaces mitochondrial pyruvate dehydrogenase capacity; LDH converts pyruvate to lactate to regenerate NAD+. Metabolic acidosis triggers carotid body hyperventilation (respiratory compensation). Active muscles claim >85% of total cardiac output.";
      }
      return;
    }

    // 14. 7-Tier Journey Ribbon Click (.m8-tier-btn)
    const tierBtn = t.closest(".m8-tier-btn");
    if (tierBtn) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const tier = parseInt(tierBtn.getAttribute("data-tier"), 10) || 1;
      const parent = tierBtn.parentElement;
      if (parent) {
        parent.querySelectorAll(".m8-tier-btn").forEach(b => {
          b.style.background = "#FFFFFF";
          b.style.color = "#334155";
          b.style.borderColor = "#CBD5E1";
        });
      }
      tierBtn.style.background = "#0F766E";
      tierBtn.style.color = "#FFFFFF";
      tierBtn.style.borderColor = "#0F766E";

      const titleEl = document.getElementById("m8-tier-title");
      const scaleEl = document.getElementById("m8-tier-scale");
      const descEl = document.getElementById("m8-tier-desc");
      const ruleEl = document.getElementById("m8-tier-chemical-rule");

      const tierData = {
        1: { title: "Tier 1: Atomic Building Blocks (C, H, O, N, P, S)", scale: "Scale: ~0.1 nm (1 Å)", desc: "Subatomic electron valence shells establish the rules of biological bonding. Carbon's tetravalency enables stable, covalent catenation forming the carbon skeleton of life.", rule: "Key Principle: Covalent bonding satisfies the octet rule; electronegativity creates polar dipoles." },
        2: { title: "Tier 2: Small Molecular Precursors (H2O, Amino Acids, Glucose)", scale: "Scale: ~0.5 - 1.0 nm", desc: "Monomeric units assemble through condensation (dehydration synthesis) reactions, linking peptide, glycosidic, and phosphodiester covalent bonds.", rule: "Key Principle: Water's dipole and hydrogen bonding drive hydrophobic exclusion and molecular folding." },
        3: { title: "Tier 3: Biological Macromolecules (Proteins, DNA, Lipids)", scale: "Scale: ~2 - 10 nm", desc: "Polymeric chains fold into intricate secondary (alpha-helices) and tertiary conformations stabilized by hydrogen bonds, ionic salt bridges, and disulfide linkages.", rule: "Key Principle: Spatial 3D stereochemistry determines enzyme-substrate catalytic specificity." },
        4: { title: "Tier 4: Cellular Organelles (Mitochondria, Ribosomes, Membranes)", scale: "Scale: ~50 nm - 2 μm", desc: "Macromolecules self-assemble into functional subcellular compartments. Mitochondrial cristae compartmentalize proton gradients across impermeable lipid bilayers.", rule: "Key Principle: Chemiosmotic proton-motive force powers ATP synthase molecular motors." },
        5: { title: "Tier 5: Specialized Cells (Erythrocytes, Neurons, Myocytes)", scale: "Scale: ~7 - 100 μm", desc: "Differential gene expression yields specialized cell types. Biconcave erythrocytes discard organelles to maximize hemoglobin capacity and capillary flexibility.", rule: "Key Principle: Cellular morphology is optimized for Fickian diffusion and transport kinetics." },
        6: { title: "Tier 6: Functional Tissues (Epithelium, Connective, Muscle, Nervous)", scale: "Scale: ~0.1 - 1.0 mm", desc: "Cells aggregate with extracellular matrix proteins to create continuous functional sheets, syncytia, and structural support networks.", rule: "Key Principle: Tight junctions and gap junctions provide selective barrier permeability and electrical coupling." },
        7: { title: "Tier 7: Integrated Organs (Heart, Lungs, Kidneys, Brain)", scale: "Scale: ~5 - 30 cm", desc: "Tissues assemble into macroscopic multi-chambered organs that generate hydrostatic pressure, filter ultrafiltrate, and coordinate whole-body homeostasis.", rule: "Key Principle: Organs operate within closed feedback loops to defend internal millieu interior." }
      };

      if (tierData[tier] && titleEl && scaleEl && descEl && ruleEl) {
        titleEl.textContent = tierData[tier].title;
        scaleEl.textContent = tierData[tier].scale;
        descEl.textContent = tierData[tier].desc;
        ruleEl.textContent = tierData[tier].rule;
      }
      return;
    }

  }, true);

  // 6. SLIDER & INPUT EVENT LISTENERS (Input event)
  document.addEventListener("input", function(e) {
    const t = e.target;
    if (!t) return;

    // Light Slider in Experiment Lab
    if (t.id === "m8-slider-light" || t.id === "m8-slider-co2" || t.id === "m8-slider-temp" || t.id === "m8-toggle-control") {
      const light = parseInt(document.getElementById("m8-slider-light")?.value || "40", 10);
      const co2 = parseInt(document.getElementById("m8-slider-co2")?.value || "1", 10);
      const temp = parseInt(document.getElementById("m8-slider-temp")?.value || "25", 10);
      const isControl = document.getElementById("m8-toggle-control")?.checked;

      const valLight = document.getElementById("m8-val-light");
      const valCo2 = document.getElementById("m8-val-co2");
      const valTemp = document.getElementById("m8-val-temp");
      const dispRate = document.getElementById("m8-display-rate");
      const limitEl = document.getElementById("m8-limiting-factor");
      const graphPt = document.getElementById("m8-graph-pt");
      const coordDisp = document.getElementById("m8-coord-display");

      if (valLight) valLight.textContent = light + "%";
      if (valCo2) valCo2.textContent = co2 === 1 ? "0.04% (Atmospheric)" : (co2 === 2 ? "0.10% (Elevated)" : "0.20% (Saturated)");
      if (valTemp) valTemp.textContent = temp + "°C";

      let rate = 0;
      let limiting = "Light Intensity";

      if (isControl) {
        rate = 0;
        limiting = "Negative Control (Zero Plant Present)";
      } else if (temp > 42) {
        rate = 2;
        limiting = "Enzyme Denaturation (High Temperature Stress)";
      } else {
        // Base rate formula mimicking Blackman's Law
        const maxRateByCO2 = co2 * 28;
        const potentialRateByLight = Math.round(light * 0.85);
        rate = Math.min(potentialRateByLight, maxRateByCO2);

        if (temp < 15) {
          rate = Math.round(rate * 0.4);
          limiting = "Low Temperature (Reduced Molecular Kinetic Energy)";
        } else if (potentialRateByLight >= maxRateByCO2) {
          limiting = `CO2 Availability (Saturated at ${co2 === 1 ? '0.04%' : (co2 === 2 ? '0.10%' : '0.20%')})`;
        } else {
          limiting = "Light Intensity (Photon Flux Density)";
        }
      }

      if (dispRate) dispRate.textContent = rate + " bubbles / min";
      if (limitEl) limitEl.textContent = "Rate-Limiting Factor: " + limiting;

      // Update graph point position
      if (graphPt && coordDisp) {
        const xPos = 60 + (light * 5.0);
        const yPos = 240 - (rate * 2.8);
        graphPt.setAttribute("cx", Math.min(560, Math.max(60, xPos)));
        graphPt.setAttribute("cy", Math.min(240, Math.max(30, yPos)));
        coordDisp.textContent = `x = ${light} AU, y = ${rate} bubbles/min`;
      }
      return;
    }

    // 100-Person Cohort Slider Updates
    if (t.id === "m8-slider-prev" || t.id === "m8-slider-sens" || t.id === "m8-slider-spec") {
      const prev = parseInt(document.getElementById("m8-slider-prev")?.value || "5", 10);
      const sens = parseInt(document.getElementById("m8-slider-sens")?.value || "95", 10);
      const spec = parseInt(document.getElementById("m8-slider-spec")?.value || "90", 10);

      const valPrev = document.getElementById("m8-val-prev");
      const valSens = document.getElementById("m8-val-sens");
      const valSpec = document.getElementById("m8-val-spec");

      if (valPrev) valPrev.textContent = prev + "%";
      if (valSens) valSens.textContent = sens + "%";
      if (valSpec) valSpec.textContent = spec + "%";

      // 100 total individuals
      const diseasedTotal = prev;
      const healthyTotal = 100 - prev;

      const tp = Math.round(diseasedTotal * (sens / 100));
      const fn = diseasedTotal - tp;
      const tn = Math.round(healthyTotal * (spec / 100));
      const fp = healthyTotal - tn;

      const ppv = (tp + fp) > 0 ? ((tp / (tp + fp)) * 100).toFixed(1) : "0.0";

      const countTp = document.getElementById("m8-count-tp");
      const countFp = document.getElementById("m8-count-fp");
      const countTn = document.getElementById("m8-count-tn");
      const valPpv = document.getElementById("m8-val-ppv");

      if (countTp) countTp.textContent = tp;
      if (countFp) countFp.textContent = fp;
      if (countTn) countTn.textContent = tn;
      if (valPpv) valPpv.textContent = ppv + "%";

      // Render 100 dots
      const dotsGrid = document.getElementById("m8-dots-grid");
      if (dotsGrid) {
        let dotsHTML = "";
        let remTp = tp, remFn = fn, remFp = fp, remTn = tn;
        for (let i = 0; i < 100; i++) {
          let color = "#94A3B8";
          if (remTp > 0) { color = "#16A34A"; remTp--; }
          else if (remFn > 0) { color = "#F59E0B"; remFn--; }
          else if (remFp > 0) { color = "#EF4444"; remFp--; }
          else if (remTn > 0) { color = "#94A3B8"; remTn--; }

          dotsHTML += `<span style="width:10px; height:10px; border-radius:50%; background:${color}; display:inline-block;" title="Individual ${i+1}"></span>`;
        }
        dotsGrid.innerHTML = dotsHTML;
      }
      return;
    }

    // AI Bias Slider
    if (t.id === "m8-bias-slider") {
      const val = parseInt(t.value, 10) || 85;
      const biasVal = document.getElementById("m8-bias-val");
      const accMaj = document.getElementById("m8-acc-majority");
      const fnMaj = document.getElementById("m8-fn-majority");
      const accMin = document.getElementById("m8-acc-minority");
      const fnMin = document.getElementById("m8-fn-minority");

      if (biasVal) biasVal.textContent = `${val}% Majority / ${100 - val}% Underrepresented`;

      // Skew formula
      const minAcc = (94.0 - ((val - 50) * 0.45)).toFixed(1);
      const minFn = (3.0 + ((val - 50) * 0.40)).toFixed(1);
      const majAcc = (94.0 + ((val - 50) * 0.08)).toFixed(1);
      const majFn = (3.0 - ((val - 50) * 0.03)).toFixed(1);

      if (accMaj) accMaj.textContent = majAcc + "% Accuracy";
      if (fnMaj) fnMaj.textContent = `False Negative Rate: ${majFn}% (Low Risk)`;
      if (accMin) accMin.textContent = minAcc + "% Accuracy";
      if (fnMin) fnMin.textContent = `False Negative Rate: ${minFn}% (ELEVATED RISK)`;
      return;
    }
  });

  // 7. Initialize default dots on load
  setTimeout(function() {
    if (typeof document !== "undefined" && typeof document.getElementById === "function") {
      const dotsGrid = document.getElementById("m8-dots-grid");
      if (dotsGrid && dotsGrid.children && dotsGrid.children.length === 0) {
        let dotsHTML = "";
        // 5 TP (green), 10 FP (red), 85 TN (slate)
        for (let i = 0; i < 5; i++) dotsHTML += `<span style="width:10px; height:10px; border-radius:50%; background:#16A34A; display:inline-block;"></span>`;
        for (let i = 0; i < 10; i++) dotsHTML += `<span style="width:10px; height:10px; border-radius:50%; background:#EF4444; display:inline-block;"></span>`;
        for (let i = 0; i < 85; i++) dotsHTML += `<span style="width:10px; height:10px; border-radius:50%; background:#94A3B8; display:inline-block;"></span>`;
        dotsGrid.innerHTML = dotsHTML;
      }
    }
  }, 300);

  // 8. DISPATCHER HOOK WRAPPERS FOR MODULE 8
  const origRenderDetail = window.renderNEETModuleDetail;
  window.renderNEETModuleDetail = function(state, modSeq = 1) {
    const curMod = (state && state.neetActiveModuleSeq) || (window.AppState && window.AppState.neetActiveModuleSeq) || modSeq;
    if (curMod === 8) {
      if ((state && (state.neetViewMode === "m8_capstone_lab" || state.neetM8SubView === "capstone_lab")) ||
          (window.AppState && (window.AppState.neetViewMode === "m8_capstone_lab" || window.AppState.neetM8SubView === "capstone_lab"))) {
        return window.renderNEETM8CapstoneLab(state);
      }
      return window.renderNEETM8ModuleDetail(state);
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
    if (curMod === 8) {
      if ((state && (state.neetViewMode === "m8_capstone_lab" || state.neetM8SubView === "capstone_lab")) ||
          (window.AppState && (window.AppState.neetViewMode === "m8_capstone_lab" || window.AppState.neetM8SubView === "capstone_lab"))) {
        return window.renderNEETM8CapstoneLab(state);
      }
      return window.renderNEETM8ChapterView(state, curCh);
    }
    if (typeof origRenderChapter === "function") {
      return origRenderChapter(state, modSeq, chSeq);
    }
    return "";
  };

  const origRenderExam = window.renderNEETMockExamHTML;
  window.renderNEETMockExamHTML = function(state, modSeq = 1) {
    const curMod = (state && state.neetActiveModuleSeq) || (window.AppState && window.AppState.neetActiveModuleSeq) || (state && state.activeNEETMock && state.activeNEETMock.moduleId) || modSeq;
    if (curMod === 8) {
      return window.renderNEETM8MockExamHTML ? window.renderNEETM8MockExamHTML(state, 8) : "";
    }
    return origRenderExam ? origRenderExam(state, modSeq) : "";
  };

  const origRenderResult = window.renderNEETMockResultHTML;
  window.renderNEETMockResultHTML = function(state, modSeq = 1) {
    const curMod = (state && state.neetActiveModuleSeq) || (window.AppState && window.AppState.neetActiveModuleSeq) || (state && state.neetMockResult && state.neetMockResult.moduleId) || modSeq;
    if (curMod === 8) {
      return window.renderNEETM8MockResultHTML ? window.renderNEETM8MockResultHTML(state, 8) : "";
    }
    return origRenderResult ? origRenderResult(state, modSeq) : "";
  };

  console.log("NEET Module 8: NEET Challenge Zone core engine & Big Mock loaded successfully.");
})();
