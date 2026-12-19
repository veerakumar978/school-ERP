// ========================================================================
// NEET FOUNDATION — MODULE 2: BIOLOGY FOUNDATIONS
// Auto-assembled by NEET M2 Builder
// ========================================================================


// =========================================================================
// NEET FOUNDATION MODULE 2 — BIOLOGY DISCOVERY LAB (SIGNATURE WORKBENCH)
// =========================================================================

window.renderNEETM2DiscoveryLabModal = function(activeStation = "classification") {
  const stations = [
    { id: "classification", name: "1. Life Classification", icon: "activity", desc: "Test criteria of living systems across specimens" },
    { id: "hierarchy", name: "2. Biological Hierarchy", icon: "layers", desc: "Build organizational levels from atoms to organisms" },
    { id: "microscopy", name: "3. Digital Microscope", icon: "microscope", desc: "Examine onion, cheek, and plant cell specimens" },
    { id: "cell_3d", name: "4. 3D Cell Anatomy", icon: "target", desc: "Inspect animal, plant, and bacterial organelles" },
    { id: "transport", name: "5. Membrane & Osmosis", icon: "compass", desc: "Simulate diffusion, osmosis, and active ATP pumps" },
    { id: "biomolecules", name: "6. Biomolecules Lab", icon: "flask-conical", desc: "Analyze carbohydrates, lipids, proteins, and DNA" },
    { id: "enzymes", name: "7. Enzyme Kinetics", icon: "heart-pulse", desc: "Dock substrates and test temperature & pH curves" },
    { id: "cell_division", name: "8. Cell Division Studio", icon: "dna", desc: "Step through mitosis stages and chromosome dynamics" }
  ];

  const currentSt = stations.find(s => s.id === activeStation) || stations[0];

  return `
    <div id="neet-m2-discovery-lab-modal" class="neet-m2-lab-overlay" style="position:fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(15, 23, 42, 0.75); backdrop-filter:blur(6px); z-index:99999; display:flex; align-items:center; justify-content:center; padding:16px;">
      <div style="background:#FCFDFC; width:100%; max-width:1180px; max-height:92vh; border-radius:20px; border:2px solid #0F766E; box-shadow:0 25px 60px rgba(15, 118, 110, 0.25); display:flex; flex-direction:column; overflow:hidden;">
        
        <!-- LAB WORKBENCH HEADER -->
        <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 50%, #12355B 100%); color:#ffffff; padding:18px 26px; display:flex; justify-content:space-between; align-items:center; flex-shrink:0;">
          <div style="display:flex; align-items:center; gap:14px;">
            <div style="width:42px; height:42px; border-radius:10px; background:rgba(255,255,255,0.18); display:flex; align-items:center; justify-content:center;">
              ${window.getNEETIcon("microscope", 24, 2, "#ffffff")}
            </div>
            <div>
              <div style="font-size:11px; font-weight:850; letter-spacing:1px; text-transform:uppercase; color:#A7F3D0;">
                NEET Foundation • Virtual Laboratory Workbench
              </div>
              <h2 style="font-size:20px; font-weight:900; margin:0; line-height:1.2;">
                BIOLOGY DISCOVERY LAB
              </h2>
            </div>
          </div>

          <div style="display:flex; align-items:center; gap:12px;">
            <span style="font-size:12px; background:rgba(255,255,255,0.15); padding:4px 12px; border-radius:999px; font-weight:750;">
              Active Station: ${currentSt.name}
            </span>
            <button id="btn-close-neet-m2-lab" style="background:rgba(255,255,255,0.2); hover:background:rgba(255,255,255,0.3); color:#ffffff; border:none; border-radius:8px; width:34px; height:34px; display:flex; align-items:center; justify-content:center; cursor:pointer; font-weight:900; font-size:16px;">
              ✕
            </button>
          </div>
        </div>

        <!-- LAB NAVIGATION TABS (8 STATIONS) -->
        <div style="background:#F1F5F9; border-bottom:1.5px solid #CBD5E1; padding:8px 16px; display:flex; gap:8px; overflow-x:auto; flex-shrink:0; scrollbar-width:thin;">
          ${stations.map(st => {
            const isActive = st.id === activeStation;
            return `
              <button type="button" class="neet-m2-lab-station-tab" data-station="${st.id}" style="background:${isActive ? '#0F766E' : '#ffffff'}; color:${isActive ? '#ffffff' : '#1E293B'}; border:1px solid ${isActive ? '#0F766E' : '#CBD5E1'}; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:800; cursor:pointer; white-space:nowrap; display:inline-flex; align-items:center; gap:6px; transition:all 0.15s ease;">
                ${window.getNEETIcon(st.icon, 14, 2, isActive ? '#ffffff' : '#0F766E')}
                <span>${st.name}</span>
              </button>
            `;
          }).join("")}
        </div>

        <!-- LAB WORKBENCH ACTIVE STATION CONTENT -->
        <div id="neet-m2-lab-station-body" style="padding:24px 28px; overflow-y:auto; flex-grow:1;">
          ${window.renderNEETM2StationContent(activeStation)}
        </div>

        <!-- LAB FOOTER -->
        <div style="background:#F8FAFC; border-top:1px solid #E2E8F0; padding:12px 24px; display:flex; justify-content:space-between; align-items:center; flex-shrink:0; font-size:12px; color:#64748B; font-weight:700;">
          <div>
            <span>Laboratory Environment: Validated First-Principles Biological Simulation</span>
          </div>
          <div style="display:flex; gap:10px;">
            <button type="button" id="btn-close-neet-m2-lab-footer" style="background:#E2E8F0; color:#334155; border:none; border-radius:6px; padding:6px 14px; font-weight:800; cursor:pointer;">
              Return to Module 2
            </button>
          </div>
        </div>

      </div>
    </div>
  `;
};

// Dispatcher for each station content
window.renderNEETM2StationContent = function(stationId) {
  switch (stationId) {
    case "classification": return window.renderStationClassification();
    case "hierarchy": return window.renderStationHierarchy();
    case "microscopy": return window.renderStationMicroscopy();
    case "cell_3d": return window.renderStationCell3D();
    case "transport": return window.renderStationTransport();
    case "biomolecules": return window.renderStationBiomolecules();
    case "enzymes": return window.renderStationEnzymes();
    case "cell_division": return window.renderStationCellDivision();
    default: return window.renderStationClassification();
  }
};

// -------------------------------------------------------------------------
// STATION 1: LIFE CLASSIFICATION ("IS IT ALIVE?" SPECIMEN ANALYZER)
// -------------------------------------------------------------------------
window.renderStationClassification = function() {
  const specimens = [
    { id: "dog", name: "Canine Organism (Dog)", type: "living", category: "Mammalian Vertebrate", summary: "Cellular, metabolizing, homeostatic, reproducing multicellular system.", cellular: "Yes (Trillions of specialized eukaryotic cells)", metabolism: "Yes (Cellular respiration, ATP generation)", growth: "Yes (Regulated cell division)", homeostasis: "Yes (Maintains 38.5°C body temperature)", heredity: "Yes (DNA organized in 78 chromosomes)", verdict: "Living Organism", rationale: "Satisfies all 7 biological criteria of life simultaneously with autonomous homeostatic regulation." },
    { id: "plant", name: "Green Plant (Sunflower)", type: "living", category: "Angiosperm Plant", summary: "Photosynthetic, multicellular autotroph with cellular division.", cellular: "Yes (Eukaryotic plant cells with cellulose walls)", metabolism: "Yes (Photosynthesis & cellular respiration)", growth: "Yes (Indeterminate apical meristem growth)", homeostasis: "Yes (Stomatal regulation of transpiration)", heredity: "Yes (Nuclear, mitochondrial & chloroplast DNA)", verdict: "Living Organism", rationale: "Exhibits active energy conversion, response to light (phototropism), and cellular continuity." },
    { id: "seed", name: "Dry Bean Seed", type: "living", category: "Dormant Embryonic Plant", summary: "Living organism in cryptobiotic dormancy awaiting water and oxygen.", cellular: "Yes (Preformed embryonic root & shoot cells)", metabolism: "Extremely low (Basal respiration rate < 0.1%)", growth: "Suspended until imbibition triggers germination", homeostasis: "Protective dehydration with heat-shock proteins", heredity: "Yes (Complete embryonic genome in seeds)", verdict: "Living (Metabolically Dormant)", rationale: "Contains living cellular tissues. Upon hydration, enzymes activate, cell division resumes, and growth emerges." },
    { id: "virus", name: "Bacteriophage / Influenza Virus", type: "borderline", category: "Obligate Intracellular Agent", summary: "Genetic material encased in protein; inert outside host cell.", cellular: "No (Acellular: lacks cytoplasm and organelles)", metabolism: "No (No independent energy generation or ATP)", growth: "No (Assembled inside host, no cellular enlargement)", homeostasis: "No (Cannot regulate internal chemical environment)", heredity: "Yes (RNA or DNA genetic sequence subject to evolution)", verdict: "Biological Edge Case (Non-Living Particle Outside Host)", rationale: "Possesses genetic material and evolves, but lacks independent metabolism and cellular structure. Active only inside a living host cell." },
    { id: "crystal", name: "Quartz Crystal", type: "nonliving", category: "Inorganic Mineral", summary: "Ordered non-living matter growing purely by external surface accretion.", cellular: "No (Periodic lattice of silicon and oxygen atoms)", metabolism: "No (Zero biochemical reactions or energy consumption)", growth: "External accretion only (precipitation from solution)", homeostasis: "No (Passively conforms to surrounding environment)", heredity: "No (No genetic material, no inheritance)", verdict: "Non-Living Matter", rationale: "External size increase is physical precipitation, not biological growth through cellular division or metabolism." },
    { id: "fire", name: "Wood Flame", type: "nonliving", category: "Exothermic Chemical Reaction", summary: "Rapid physical-chemical oxidation of fuel releasing heat and light.", cellular: "No (Gas plasma and thermal energy, zero cells)", metabolism: "No (Combustion reaction, not enzyme-regulated)", growth: "Apparent spreading as heat ignites adjacent fuel", homeostasis: "No (Unregulated; consumes until fuel is exhausted)", heredity: "No (No genetic code, no reproduction of information)", verdict: "Non-Living Phenomenon", rationale: "Consumes fuel and spreads, but has zero cellular organization, no homeostatic control, and no heredity." },
    { id: "robot", name: "Autonomous Medical Robot", type: "nonliving", category: "Engineered Cybernetic System", summary: "Programmed machine consuming electrical battery power.", cellular: "No (Silicon circuits, copper wiring, synthetic casing)", metabolism: "No (Electrical energy flow, no metabolic biosynthesis)", growth: "No (Fixed hardware structure)", homeostasis: "Simulated (Sensor-driven temperature fan control)", heredity: "No (Manufactured in factory; code copied, not inherited)", verdict: "Non-Living Machine", rationale: "Exhibits complex sensors and energy use, but lacks biological cellular structure, autonomous metabolic synthesis, and natural heredity." }
  ];

  const activeSpecId = window._neetM2ActiveSpecimen || "dog";
  const spec = specimens.find(s => s.id === activeSpecId) || specimens[0];

  return `
    <div>
      <div style="margin-bottom:18px;">
        <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          STATION 1 • EMPIRICAL SPECIMEN ANALYSIS
        </span>
        <h3 style="font-size:19px; font-weight:850; color:#12355B; margin:4px 0 6px;">
          "Is It Alive?" Scientific Comparison Workbench
        </h3>
        <p style="font-size:13.5px; color:#475569; margin:0; line-height:1.6;">
          Select any specimen below to systematically evaluate it against the 5 non-negotiable criteria of living systems: Cellularity, Metabolism, Homeostasis, Growth/Reproduction, and Heredity.
        </p>
      </div>

      <!-- SPECIMEN SELECTION STRIP -->
      <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:20px;">
        ${specimens.map(s => {
          const isSel = s.id === activeSpecId;
          const badgeColor = s.type === "living" ? "#16A34A" : s.type === "borderline" ? "#D97706" : "#475569";
          return `
            <button type="button" class="neet-m2-specimen-select-btn" data-spec-id="${s.id}" style="background:${isSel ? '#E8F7F3' : '#ffffff'}; border:2px solid ${isSel ? '#0F766E' : '#CBD5E1'}; border-radius:10px; padding:8px 14px; text-align:left; cursor:pointer; transition:all 0.15s ease;">
              <div style="font-size:11px; font-weight:800; color:${badgeColor}; text-transform:uppercase;">${s.type.toUpperCase()}</div>
              <div style="font-size:13.5px; font-weight:850; color:#12355B;">${s.name}</div>
            </button>
          `;
        }).join("")}
      </div>

      <!-- SELECTED SPECIMEN SCIENTIFIC DOSSIER -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:14px; padding:22px 24px; box-shadow:0 4px 16px rgba(18,53,91,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px; margin-bottom:16px; border-bottom:1px solid #E2E8F0; padding-bottom:14px;">
          <div>
            <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase;">SPECIMEN SCIENTIFIC DOSSIER</div>
            <h4 style="font-size:18px; font-weight:850; color:#12355B; margin:2px 0 4px;">${spec.name}</h4>
            <span style="font-size:12.5px; color:#64748B; font-weight:700;">Classification: ${spec.category}</span>
          </div>
          <div style="background:${spec.type === 'living' ? '#DCFCE7' : spec.type === 'borderline' ? '#FEF3C7' : '#F1F5F9'}; color:${spec.type === 'living' ? '#166534' : spec.type === 'borderline' ? '#B45309' : '#334155'}; padding:6px 16px; border-radius:999px; font-size:12px; font-weight:850; border:1px solid currentColor;">
            VERDICT: ${spec.verdict}
          </div>
        </div>

        <!-- 5-CRITERIA AUDIT GRID -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px; margin-bottom:18px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">1. Cellular Organization</div>
            <div style="font-size:13px; color:#1E293B; line-height:1.5;">${spec.cellular}</div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">2. Active Metabolism</div>
            <div style="font-size:13px; color:#1E293B; line-height:1.5;">${spec.metabolism}</div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">3. Regulated Growth</div>
            <div style="font-size:13px; color:#1E293B; line-height:1.5;">${spec.growth}</div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">4. Homeostatic Balance</div>
            <div style="font-size:13px; color:#1E293B; line-height:1.5;">${spec.homeostasis}</div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">5. Genetic Heredity</div>
            <div style="font-size:13px; color:#1E293B; line-height:1.5;">${spec.heredity}</div>
          </div>
        </div>

        <div style="background:#E8F7F3; border-left:4px solid #0F766E; border-radius:0 8px 8px 0; padding:12px 16px;">
          <strong style="color:#0F766E; font-size:12.5px; text-transform:uppercase; display:block; margin-bottom:4px;">First-Principles Biological Rationale:</strong>
          <span style="font-size:13.5px; color:#12355B; line-height:1.6;">${spec.rationale}</span>
        </div>
      </div>
    </div>
  `;
};

// -------------------------------------------------------------------------
// STATION 2: BIOLOGICAL HIERARCHY & ZOOM INTO LIFE
// -------------------------------------------------------------------------
window.renderStationHierarchy = function() {
  const levels = [
    { level: 1, title: "Organism", scale: "1 to 2 meters", example: "Homo sapiens (Human body)", desc: "A self-sustaining biological entity coordinating millions of interactions across multiple organ systems." },
    { level: 2, title: "Organ System", scale: "0.5 to 1 meter", example: "Circulatory System", desc: "A functional network of organs working together (Heart + Blood Vessels + Blood) to circulate nutrients and oxygen." },
    { level: 3, title: "Organ", scale: "10 to 15 centimeters", example: "Human Heart", desc: "A discrete anatomical unit composed of at least two specialized tissue types working toward a common biomechanical pump function." },
    { level: 4, title: "Tissue", scale: "1 to 10 millimeters", example: "Cardiac Muscle Tissue", desc: "A group of similarly specialized cells connected by intercalated discs that contract synchronously." },
    { level: 5, title: "Cell", scale: "10 to 100 micrometers", example: "Cardiomyocyte", desc: "The irreducible fundamental unit of life. Possesses independent metabolism, gene expression, and membrane potential." },
    { level: 6, title: "Organelle", scale: "1 to 5 micrometers", example: "Mitochondrion", desc: "A membrane-bound subcellular compartment dedicated to oxidative phosphorylation and ATP chemical energy conversion." },
    { level: 7, title: "Biomolecule", scale: "1 to 10 nanometers", example: "Actin & Myosin Filament / ATP", desc: "Organic molecular polymers whose precise chemical conformations perform mechanical work and metabolic catalysis." }
  ];

  const currentLevelNum = window._neetM2ActiveHierarchyLevel || 1;
  const currentL = levels.find(l => l.level === currentLevelNum) || levels[0];

  return `
    <div>
      <div style="margin-bottom:18px;">
        <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          STATION 2 • MULTI-SCALE BIOLOGICAL ORGANIZATION
        </span>
        <h3 style="font-size:19px; font-weight:850; color:#12355B; margin:4px 0 6px;">
          "Zoom Into Life": From Whole Organism to Organic Macromolecules
        </h3>
        <p style="font-size:13.5px; color:#475569; margin:0; line-height:1.6;">
          Life is organized in a hierarchical nested architecture where each level exhibits <strong>emergent properties</strong> — capabilities that do not exist at the lower levels alone.
        </p>
      </div>

      <!-- HIERARCHY INTERACTIVE STEPPER -->
      <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:20px; background:#ffffff; padding:12px 16px; border-radius:12px; border:1px solid #CBD5E1;">
        ${levels.map(l => {
          const isAct = l.level === currentLevelNum;
          return `
            <button type="button" class="neet-m2-hierarchy-step-btn" data-level="${l.level}" style="background:${isAct ? '#0F766E' : '#F1F5F9'}; color:${isAct ? '#ffffff' : '#334155'}; border:1px solid ${isAct ? '#0F766E' : '#CBD5E1'}; border-radius:8px; padding:8px 12px; font-size:12px; font-weight:800; cursor:pointer; display:inline-flex; align-items:center; gap:6px; transition:all 0.15s ease;">
              <span style="width:20px; height:20px; border-radius:50%; background:${isAct ? 'rgba(255,255,255,0.25)' : '#CBD5E1'}; display:flex; align-items:center; justify-content:center; font-size:11px;">${l.level}</span>
              <span>${l.title}</span>
            </button>
          `;
        }).join("")}
      </div>

      <!-- ACTIVE LEVEL DETAIL CARD -->
      <div style="background:#ffffff; border:2px solid #0F766E; border-radius:16px; padding:24px 28px; box-shadow:0 8px 24px rgba(15, 118, 110, 0.1);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:14px; border-bottom:1px solid #E2E8F0; padding-bottom:12px;">
          <div>
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase;">LEVEL 0${currentL.level} IN THE BIOLOGICAL CONTINUUM</span>
            <h4 style="font-size:22px; font-weight:900; color:#12355B; margin:2px 0 0;">${currentL.title}</h4>
          </div>
          <div style="display:flex; gap:8px;">
            <span style="background:#E0F2FE; color:#0369A1; padding:4px 12px; border-radius:999px; font-size:12px; font-weight:800;">
              Scale: ~${currentL.scale}
            </span>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:18px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px 16px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Medical / Biological Example:</div>
            <div style="font-size:15px; font-weight:800; color:#1E293B;">${currentL.example}</div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px 16px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Architectural Significance:</div>
            <div style="font-size:13.5px; color:#334155; line-height:1.5;">${currentL.desc}</div>
          </div>
        </div>

        <!-- EMERGENCE EXPLANATION CALLOUT -->
        <div style="background:#E8F7F3; border:1px solid #99F6E4; border-radius:8px; padding:12px 16px; font-size:13px; color:#134E4A; line-height:1.6;">
          <strong>Why this level matters:</strong> Life does not exist at the level of isolated atoms or molecules. Life <em>emerges</em> at the level of the <strong>cell</strong> because only the cell coordinates structural containment, metabolic transformation, and self-directed information flow simultaneously.
        </div>
      </div>
    </div>
  `;
};

// -------------------------------------------------------------------------
// STATION 3: DIGITAL MICROSCOPE (OPTICAL SPECIMEN SIMULATOR)
// -------------------------------------------------------------------------
window.renderStationMicroscopy = function() {
  const activeSlide = window._neetM2ActiveSlide || "onion";
  const activeMag = window._neetM2ActiveMag || 100;
  const labelsOn = window._neetM2LabelsOn !== false;
  const focusVal = window._neetM2FocusValue !== undefined ? window._neetM2FocusValue : 95;

  const blurAmount = Math.abs(focusVal - 100) * 0.12;

  const slides = [
    { id: "onion", name: "Plant Tissue: Onion Epidermis (Allium cepa)", stain: "Iodine / Safranin Stain", features: ["Prominent Cellulose Cell Wall", "Peripheral Flattened Nucleus", "Large Water-Filled Central Vacuole", "Thin Layer of Cytoplasm against Wall"], desc: "Hexagonal-to-rectangular plant cells tightly adjoined in a single-layered protective dermal sheet." },
    { id: "cheek", name: "Animal Tissue: Human Cheek Epithelial Cells", stain: "Methylene Blue Stain", features: ["Absence of Rigid Cell Wall", "Flexible Irregular Plasma Membrane", "Prominent Central Spherical Nucleus", "Granular Cytoplasm with Centrioles"], desc: "Non-keratinized stratified squamous epithelial cells gently sloughed from the oral mucosal lining." },
    { id: "elodea", name: "Living Plant Leaf Cell (Elodea canadensis)", stain: "Unstained Living Mount (Vital)", features: ["Double-Membrane Green Chloroplasts", "Active Cytoplasmic Streaming (Cyclosis)", "Cellulose Primary Cell Wall", "Visible Turgor Membrane Contact"], desc: "Aquatic plant leaf cells demonstrating living cytoplasmic circulation driven by actin-myosin microfilaments." }
  ];

  const currentSlide = slides.find(s => s.id === activeSlide) || slides[0];

  return `
    <div>
      <div style="margin-bottom:16px;">
        <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          STATION 3 • COMPOUND LIGHT MICROSCOPY
        </span>
        <h3 style="font-size:19px; font-weight:850; color:#12355B; margin:4px 0 6px;">
          Digital Optical Microscope Simulator
        </h3>
        <p style="font-size:13.5px; color:#475569; margin:0; line-height:1.6;">
          Experience first-hand observation of plant versus animal cellular architecture. Adjust magnification, fine focus, and histological labels.
        </p>
      </div>

      <div style="display:grid; grid-template-columns:1fr 340px; gap:20px; align-items:start;">
        
        <!-- MICROSCOPE OCULAR FIELD VIEWPORT -->
        <div style="background:#0F172A; border-radius:18px; padding:18px; display:flex; flex-direction:column; align-items:center; justify-content:center; position:relative; overflow:hidden; border:2px solid #334155; min-height:380px;">
          
          <!-- CIRCULAR OCULAR RETICLE -->
          <div style="width:320px; height:320px; border-radius:50%; background:${activeSlide === 'onion' ? 'radial-gradient(circle, #FEF9C3 0%, #FEF08A 40%, #CA8A04 100%)' : activeSlide === 'cheek' ? 'radial-gradient(circle, #E0F2FE 0%, #BAE6FD 50%, #0284C7 100%)' : 'radial-gradient(circle, #DCFCE7 0%, #86EFAC 50%, #16A34A 100%)'}; box-shadow:inset 0 0 45px rgba(0,0,0,0.8), 0 0 0 12px #1E293B; position:relative; overflow:hidden; filter:blur(${blurAmount}px); transition:filter 0.1s ease;">
            
            ${activeSlide === 'onion' ? `
              <!-- Onion Cells Pattern -->
              <svg width="320" height="320" viewBox="0 0 320 320" style="position:absolute; top:0; left:0; opacity:0.85;">
                <line x1="20" y1="50" x2="300" y2="50" stroke="#713F12" stroke-width="3" />
                <line x1="20" y1="120" x2="300" y2="120" stroke="#713F12" stroke-width="3" />
                <line x1="20" y1="190" x2="300" y2="190" stroke="#713F12" stroke-width="3" />
                <line x1="20" y1="260" x2="300" y2="260" stroke="#713F12" stroke-width="3" />
                
                <line x1="80" y1="50" x2="80" y2="120" stroke="#713F12" stroke-width="2.5" />
                <line x1="220" y1="50" x2="220" y2="120" stroke="#713F12" stroke-width="2.5" />
                <line x1="140" y1="120" x2="140" y2="190" stroke="#713F12" stroke-width="2.5" />
                <line x1="270" y1="120" x2="270" y2="190" stroke="#713F12" stroke-width="2.5" />
                <line x1="90" y1="190" x2="90" y2="260" stroke="#713F12" stroke-width="2.5" />
                <line x1="210" y1="190" x2="210" y2="260" stroke="#713F12" stroke-width="2.5" />

                <!-- Nuclei -->
                <circle cx="110" cy="85" r="9" fill="#854D0E" />
                <circle cx="190" cy="155" r="10" fill="#854D0E" />
                <circle cx="150" cy="225" r="9.5" fill="#854D0E" />
              </svg>
            ` : activeSlide === 'cheek' ? `
              <!-- Human Cheek Epithelial Cells Pattern -->
              <svg width="320" height="320" viewBox="0 0 320 320" style="position:absolute; top:0; left:0; opacity:0.85;">
                <polygon points="120,60 190,80 180,140 110,130 85,90" fill="rgba(14, 165, 233, 0.35)" stroke="#0369A1" stroke-width="2.5" />
                <circle cx="140" cy="100" r="11" fill="#0C4A6E" />

                <polygon points="160,160 250,170 240,240 150,230 130,190" fill="rgba(14, 165, 233, 0.35)" stroke="#0369A1" stroke-width="2.5" />
                <circle cx="195" cy="200" r="12" fill="#0C4A6E" />
              </svg>
            ` : `
              <!-- Elodea Chloroplasts Pattern -->
              <svg width="320" height="320" viewBox="0 0 320 320" style="position:absolute; top:0; left:0; opacity:0.85;">
                <rect x="50" y="70" width="220" height="180" rx="14" fill="rgba(22, 163, 74, 0.25)" stroke="#166534" stroke-width="3" />
                <!-- Streaming Chloroplasts -->
                <circle cx="80" cy="100" r="8" fill="#15803D" />
                <circle cx="110" cy="90" r="8" fill="#15803D" />
                <circle cx="150" cy="85" r="8.5" fill="#15803D" />
                <circle cx="200" cy="95" r="8" fill="#15803D" />
                <circle cx="240" cy="130" r="8.5" fill="#15803D" />
                <circle cx="245" cy="175" r="8" fill="#15803D" />
                <circle cx="230" cy="220" r="8" fill="#15803D" />
                <circle cx="180" cy="230" r="8.5" fill="#15803D" />
                <circle cx="120" cy="225" r="8" fill="#15803D" />
                <circle cx="75" cy="180" r="8" fill="#15803D" />
              </svg>
            `}
          </div>

          <!-- OPTICAL SCALE OVERLAY -->
          <div style="position:absolute; bottom:12px; left:16px; font-size:11px; color:#94A3B8; font-weight:800; font-family:monospace; background:rgba(0,0,0,0.6); padding:4px 8px; border-radius:4px;">
            FOV: ${activeMag === 40 ? '4.5 mm' : activeMag === 100 ? '1.8 mm' : '0.45 mm'} • Objective: ${activeMag / 10}x (Total: ${activeMag}x)
          </div>
        </div>

        <!-- MICROSCOPE CONTROL CONSOLE -->
        <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:14px; padding:18px 20px;">
          <h4 style="font-size:14.5px; font-weight:850; color:#12355B; margin:0 0 12px; text-transform:uppercase; letter-spacing:0.5px;">
            Microscope Console Controls
          </h4>

          <!-- SPECIMEN SELECTOR -->
          <div style="margin-bottom:14px;">
            <label style="font-size:12px; font-weight:800; color:#475569; display:block; margin-bottom:6px;">Select Histological Slide:</label>
            <div style="display:flex; flex-direction:column; gap:6px;">
              ${slides.map(sl => {
                const isCur = sl.id === activeSlide;
                return `
                  <button type="button" class="neet-m2-slide-select-btn" data-slide-id="${sl.id}" style="background:${isCur ? '#E8F7F3' : '#F8FAFC'}; color:${isCur ? '#0F766E' : '#334155'}; border:1.5px solid ${isCur ? '#0F766E' : '#E2E8F0'}; border-radius:6px; padding:8px 10px; font-size:12px; font-weight:800; text-align:left; cursor:pointer;">
                    ${sl.name}
                  </button>
                `;
              }).join("")}
            </div>
          </div>

          <!-- MAGNIFICATION SELECTOR -->
          <div style="margin-bottom:14px;">
            <label style="font-size:12px; font-weight:800; color:#475569; display:block; margin-bottom:6px;">Total Magnification:</label>
            <div style="display:flex; gap:8px;">
              ${[40, 100, 400].map(mag => {
                const isMag = mag === activeMag;
                return `
                  <button type="button" class="neet-m2-mag-select-btn" data-mag="${mag}" style="flex:1; background:${isMag ? '#0F766E' : '#ffffff'}; color:${isMag ? '#ffffff' : '#334155'}; border:1px solid ${isMag ? '#0F766E' : '#CBD5E1'}; border-radius:6px; padding:6px; font-size:12px; font-weight:850; cursor:pointer;">
                    ${mag}x
                  </button>
                `;
              }).join("")}
            </div>
          </div>

          <!-- FINE FOCUS SLIDER -->
          <div style="margin-bottom:14px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
              <label style="font-size:12px; font-weight:800; color:#475569;">Fine Focus Knob:</label>
              <span style="font-size:11px; font-weight:800; color:${focusVal === 100 ? '#16A34A' : '#D97706'};">${focusVal === 100 ? 'Sharp Focus (100%)' : `${focusVal}%`}</span>
            </div>
            <input type="range" id="neet-m2-microscope-focus-slider" min="60" max="140" value="${focusVal}" style="width:100%; accent-color:#0F766E; cursor:pointer;" />
          </div>

          <!-- LABEL TOGGLE -->
          <div style="margin-bottom:14px;">
            <button type="button" id="btn-toggle-microscope-labels" style="width:100%; background:${labelsOn ? '#E8F7F3' : '#F1F5F9'}; color:${labelsOn ? '#0F766E' : '#475569'}; border:1px solid ${labelsOn ? '#0F766E' : '#CBD5E1'}; border-radius:6px; padding:8px 12px; font-size:12px; font-weight:850; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:6px;">
              ${window.getNEETIcon("check-circle", 14, 2, labelsOn ? '#0F766E' : '#64748B')}
              <span>${labelsOn ? 'Histological Labels: ON' : 'Histological Labels: OFF'}</span>
            </button>
          </div>

          <!-- SPECIMEN NOTES -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px; font-size:11.5px; color:#334155; line-height:1.5;">
            <strong style="color:#0F766E; display:block; margin-bottom:2px;">Visible Diagnostic Features:</strong>
            <ul style="margin:0; padding-left:16px;">
              ${currentSlide.features.map(f => `<li>${f}</li>`).join("")}
            </ul>
          </div>

        </div>

      </div>
    </div>
  `;
};

// -------------------------------------------------------------------------
// STATION 4: 3D CELL ANATOMY (ANIMAL, PLANT, PROKARYOTE)
// -------------------------------------------------------------------------
window.renderStationCell3D = function() {
  const activeCellType = window._neetM2ActiveCellType || "animal";
  const activeOrgId = window._neetM2ActiveOrganelle || "nucleus";

  const organelles = {
    nucleus: { name: "Nucleus & Nucleolus", cell: "animal,plant", role: "Houses chromatin genomic DNA; nucleolus synthesizes ribosomal RNA (rRNA).", medical: "Nuclear membrane breakdown occurs in cell division; genetic mutations cause hereditary disease.", analogy: "The central command library containing all architectural blueprints." },
    mitochondria: { name: "Mitochondria", cell: "animal,plant", role: "Performs cellular respiration and oxidative phosphorylation, converting ADP to ATP.", medical: "Mitochondrial DNA is maternally inherited; myopathies affect high-energy tissues like heart and muscle.", analogy: "The power plant converting nutrient fuels into standardized cellular energy currency." },
    ribosome: { name: "Ribosomes (70S / 80S)", cell: "animal,plant,prokaryote", role: "Molecular machines translating messenger RNA (mRNA) into polypeptide chains.", medical: "Bacterial 70S ribosomes are targeted by antibiotics (tetracycline, chloramphenicol) leaving human 80S intact.", analogy: "The precision manufacturing robots assembling amino acid chains according to code." },
    rough_er: { name: "Rough Endoplasmic Reticulum", cell: "animal,plant", role: "Membranous network studded with ribosomes; folds and modifies nascent proteins.", medical: "Misfolded proteins in ER trigger the unfolded protein response (ER stress).", analogy: "The factory floor where raw proteins are assembled and quality-checked." },
    golgi: { name: "Golgi Apparatus", cell: "animal,plant", role: "Modifies, sorts, and packages glycoproteins and lipids into vesicles for export.", medical: "In I-cell disease, deficiency of Golgi tagging enzyme causes lysosomal enzymes to be misrouted.", analogy: "The postal shipping center applying address tags and dispatching parcels." },
    lysosome: { name: "Lysosomes", cell: "animal", role: "Contains acidic hydrolytic enzymes (pH ~4.5-5.0) that digest macromolecules and old organelles.", medical: "Tay-Sachs disease results from a genetic lack of hexosaminidase A inside lysosomes.", analogy: "The recycling and waste-disposal incineration plant." },
    chloroplast: { name: "Chloroplasts", cell: "plant", role: "Contains thylakoids and chlorophyll to capture photons and synthesize glucose via photosynthesis.", medical: "Autotrophic foundation of terrestrial food chains and atmospheric oxygen production.", analogy: "The solar energy farm synthesizing organic fuel from sunlight, water, and CO2." },
    cell_wall: { name: "Cell Wall (Cellulose / Peptidoglycan)", cell: "plant,prokaryote", role: "Rigid outer layer providing tensile strength and protection against osmotic lysis.", medical: "Penicillin blocks transpeptidase enzyme during bacterial peptidoglycan cell wall synthesis.", analogy: "The reinforced concrete perimeter wall preventing rupture under internal pressure." },
    nucleoid: { name: "Bacterial Nucleoid", cell: "prokaryote", role: "Region containing a single, continuous, closed-circular double-stranded DNA molecule without a nuclear membrane.", medical: "Bacterial DNA gyrase enzyme is selectively inhibited by fluoroquinolone antibiotics (ciprofloxacin).", analogy: "An open workspace floor plan where the instruction manual is directly accessible without walls." }
  };

  const orgKeys = Object.keys(organelles).filter(k => organelles[k].cell.includes(activeCellType));
  const selectedOrg = organelles[activeOrgId] || organelles[orgKeys[0]];

  return `
    <div>
      <div style="margin-bottom:16px;">
        <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          STATION 4 • CELLULAR ARCHITECTURE
        </span>
        <h3 style="font-size:19px; font-weight:850; color:#12355B; margin:4px 0 6px;">
          Interactive 3D Cell Anatomy Explorer
        </h3>
        <p style="font-size:13.5px; color:#475569; margin:0; line-height:1.6;">
          Switch between eukaryotic animal, plant, and prokaryotic bacterial cell architectures to inspect specialized organelles.
        </p>
      </div>

      <!-- CELL TYPE SWITCHER -->
      <div style="display:flex; gap:10px; margin-bottom:18px;">
        ${[
          { id: "animal", label: "Eukaryotic Animal Cell", icon: "activity" },
          { id: "plant", label: "Eukaryotic Plant Cell", icon: "layers" },
          { id: "prokaryote", label: "Prokaryotic Bacterial Cell", icon: "target" }
        ].map(ct => {
          const isAct = ct.id === activeCellType;
          return `
            <button type="button" class="neet-m2-celltype-select-btn" data-cell-type="${ct.id}" style="flex:1; background:${isAct ? '#0F766E' : '#ffffff'}; color:${isAct ? '#ffffff' : '#1E293B'}; border:2px solid ${isAct ? '#0F766E' : '#CBD5E1'}; border-radius:10px; padding:10px 14px; font-size:13px; font-weight:850; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:8px; transition:all 0.15s ease;">
              ${window.getNEETIcon(ct.icon, 16, 2, isAct ? '#ffffff' : '#0F766E')}
              <span>${ct.label}</span>
            </button>
          `;
        }).join("")}
      </div>

      <div style="display:grid; grid-template-columns:1fr 340px; gap:20px; align-items:start;">
        
        <!-- CELL DIAGRAM STAGE -->
        <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px; min-height:360px; display:flex; flex-direction:column; align-items:center; justify-content:center; position:relative; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
          
          <div style="font-size:11px; font-weight:850; color:#64748B; text-transform:uppercase; margin-bottom:12px;">
            Interactive Organelle Selector for ${activeCellType.toUpperCase()} CELL
          </div>

          <!-- ORGANELLE PILL SELECTOR CLUSTER -->
          <div style="display:flex; flex-wrap:wrap; gap:8px; justify-content:center; max-width:540px; margin-bottom:20px;">
            ${orgKeys.map(k => {
              const isSel = k === activeOrgId;
              return `
                <button type="button" class="neet-m2-organelle-select-btn" data-org-id="${k}" style="background:${isSel ? '#0F766E' : '#F1F5F9'}; color:${isSel ? '#ffffff' : '#1E293B'}; border:1.5px solid ${isSel ? '#0F766E' : '#CBD5E1'}; border-radius:999px; padding:8px 16px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.15s ease;">
                  ${organelles[k].name}
                </button>
              `;
            }).join("")}
          </div>

          <!-- SCHEMATIC CELL MODEL -->
          <div style="width:260px; height:260px; border-radius:${activeCellType === 'animal' ? '50%' : activeCellType === 'plant' ? '20px' : '40px'}; background:${activeCellType === 'animal' ? 'radial-gradient(circle, #FEF3C7 0%, #FDE68A 60%, #D97706 100%)' : activeCellType === 'plant' ? 'radial-gradient(circle, #DCFCE7 0%, #86EFAC 60%, #16A34A 100%)' : 'radial-gradient(circle, #E0F2FE 0%, #7DD3FC 60%, #0284C7 100%)'}; border:${activeCellType === 'plant' ? '8px solid #166534' : activeCellType === 'prokaryote' ? '6px solid #0369A1' : '3px dashed #B45309'}; display:flex; align-items:center; justify-content:center; position:relative; box-shadow:0 8px 30px rgba(0,0,0,0.12);">
            <div style="background:#ffffff; border-radius:50%; width:100px; height:100px; display:flex; align-items:center; justify-content:center; font-size:11px; font-weight:900; color:#12355B; text-align:center; padding:8px; border:2px solid #0F766E; box-shadow:0 4px 12px rgba(0,0,0,0.1);">
              ${selectedOrg.name}
            </div>
          </div>

        </div>

        <!-- ORGANELLE DOSSIER -->
        <div style="background:#ffffff; border:2px solid #0F766E; border-radius:16px; padding:22px 24px; box-shadow:0 8px 24px rgba(15, 118, 110, 0.1);">
          <span style="background:#E8F7F3; color:#0F766E; font-size:10.5px; font-weight:850; padding:2px 8px; border-radius:4px; text-transform:uppercase;">
            ORGANELLE INSPECTION
          </span>
          <h4 style="font-size:18px; font-weight:900; color:#12355B; margin:4px 0 10px;">
            ${selectedOrg.name}
          </h4>

          <div style="margin-bottom:12px;">
            <strong style="font-size:11px; color:#0F766E; text-transform:uppercase; display:block; margin-bottom:2px;">Biological Role:</strong>
            <p style="font-size:13px; color:#334155; margin:0; line-height:1.5;">${selectedOrg.role}</p>
          </div>

          <div style="margin-bottom:12px;">
            <strong style="font-size:11px; color:#0F766E; text-transform:uppercase; display:block; margin-bottom:2px;">Conceptual Analogy:</strong>
            <p style="font-size:13px; color:#334155; margin:0; line-height:1.5; font-style:italic;">"${selectedOrg.analogy}"</p>
          </div>

          <div style="background:#F0FDFA; border-left:3px solid #0F766E; padding:8px 12px; border-radius:0 6px 6px 0; font-size:12px; color:#134E4A; line-height:1.5;">
            <strong>Medical Connection:</strong> ${selectedOrg.medical}
          </div>
        </div>

      </div>
    </div>
  `;
};

// -------------------------------------------------------------------------
// STATION 5: MEMBRANE TRANSPORT & OSMOSIS SIMULATOR
// -------------------------------------------------------------------------
window.renderStationTransport = function() {
  const activeSim = window._neetM2ActiveSim || "diffusion";
  const simRunning = window._neetM2SimRunning === true;
  const soluteConc = window._neetM2SoluteConc !== undefined ? window._neetM2SoluteConc : 30;

  return `
    <div>
      <div style="margin-bottom:16px;">
        <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          STATION 5 • MEMBRANE DYNAMICS & TRANSPORT
        </span>
        <h3 style="font-size:19px; font-weight:850; color:#12355B; margin:4px 0 6px;">
          Diffusion, Osmosis & Active Transport Simulator
        </h3>
        <p style="font-size:13.5px; color:#475569; margin:0; line-height:1.6;">
          Understand the physical mechanics driving passive particle movement and energy-dependent cellular pumping.
        </p>
      </div>

      <!-- SIMULATOR TYPE TOGGLE -->
      <div style="display:flex; gap:10px; margin-bottom:18px;">
        ${[
          { id: "diffusion", label: "Simple & Facilitated Diffusion", icon: "activity" },
          { id: "osmosis", label: "Osmosis & Tonicity (U-Tube)", icon: "compass" },
          { id: "active", label: "ATP-Driven Active Pump", icon: "heart-pulse" }
        ].map(st => {
          const isA = st.id === activeSim;
          return `
            <button type="button" class="neet-m2-simtype-select-btn" data-sim-id="${st.id}" style="flex:1; background:${isA ? '#0F766E' : '#ffffff'}; color:${isA ? '#ffffff' : '#334155'}; border:2px solid ${isA ? '#0F766E' : '#CBD5E1'}; border-radius:10px; padding:10px 14px; font-size:13px; font-weight:850; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:8px;">
              ${window.getNEETIcon(st.icon, 16, 2, isA ? '#ffffff' : '#0F766E')}
              <span>${st.label}</span>
            </button>
          `;
        }).join("")}
      </div>

      <!-- ACTIVE SIMULATION CANVAS / STAGE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:22px 26px;">
        
        ${activeSim === "diffusion" ? `
          <!-- DIFFUSION SIMULATOR -->
          <div style="display:grid; grid-template-columns:1fr 280px; gap:20px; align-items:start;">
            <div style="background:#0F172A; border-radius:12px; padding:20px; min-height:260px; display:flex; flex-direction:column; justify-content:space-between; position:relative; overflow:hidden;">
              <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:800; color:#94A3B8; border-bottom:1px solid #334155; padding-bottom:8px;">
                <span>Side A: High Concentration (Origin)</span>
                <span>Side B: Low Concentration (Destination)</span>
              </div>
              
              <!-- SEMIPERMEABLE DIVIDER -->
              <div style="position:absolute; top:45px; bottom:20px; left:50%; width:4px; background:repeating-linear-gradient(to bottom, #0F766E 0, #0F766E 12px, transparent 12px, transparent 20px);"></div>

              <!-- SIMULATED PARTICLES -->
              <div style="height:180px; position:relative;">
                ${Array.from({ length: 24 }).map((_, i) => {
                  const leftPos = simRunning ? Math.floor(10 + Math.random() * 80) : Math.floor(8 + Math.random() * 38);
                  const topPos = Math.floor(10 + Math.random() * 80);
                  return `<div style="position:absolute; left:${leftPos}%; top:${topPos}%; width:10px; height:10px; border-radius:50%; background:#38BDF8; box-shadow:0 0 8px #38BDF8; transition:all 1s ease;"></div>`;
                }).join("")}
              </div>

              <div style="font-size:11px; color:#A7F3D0; font-family:monospace;">
                Dynamic State: ${simRunning ? 'Particles diffusing down gradient toward equilibrium (Net flux -> 0)' : 'Steep concentration gradient maintained across barrier'}
              </div>
            </div>

            <!-- DIFFUSION CONTROLS -->
            <div>
              <h4 style="font-size:14px; font-weight:850; color:#12355B; margin:0 0 10px;">Simulation Controls</h4>
              <button type="button" id="btn-toggle-diffusion-sim" style="width:100%; background:${simRunning ? '#D97706' : '#0F766E'}; color:#ffffff; border:none; border-radius:8px; padding:10px; font-size:13px; font-weight:850; cursor:pointer; margin-bottom:10px;">
                ${simRunning ? 'Pause Diffusion' : 'Start Diffusion Simulation ➔'}
              </button>
              <button type="button" id="btn-reset-diffusion-sim" style="width:100%; background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; border-radius:8px; padding:8px; font-size:12px; font-weight:800; cursor:pointer; margin-bottom:14px;">
                Reset Initial State
              </button>

              <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px; font-size:12px; color:#475569; line-height:1.5;">
                <strong style="color:#0F766E; display:block; margin-bottom:4px;">Core Law (Fick's Principle):</strong>
                Net diffusion rate is proportional to concentration gradient, surface area, and membrane permeability. At equilibrium, particle motion continues randomly without net directional change.
              </div>
            </div>
          </div>
        ` : activeSim === "osmosis" ? `
          <!-- OSMOSIS U-TUBE SIMULATOR -->
          <div style="display:grid; grid-template-columns:1fr 280px; gap:20px; align-items:start;">
            <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:20px; display:flex; flex-direction:column; align-items:center;">
              <div style="font-size:12px; font-weight:850; color:#12355B; margin-bottom:12px;">U-TUBE WITH SEMIPERMEABLE MEMBRANE</div>
              
              <!-- U-TUBE SCHEMATIC -->
              <div style="display:flex; align-items:flex-end; gap:0; border:4px solid #334155; border-top:none; border-radius:0 0 40px 40px; padding:0; width:220px; height:180px; overflow:hidden; position:relative; background:#E0F2FE;">
                <!-- Left Limb (Pure Water) -->
                <div style="width:50%; height:${100 - soluteConc * 0.5}%; background:#38BDF8; opacity:0.8; transition:height 0.3s ease; border-right:2px dashed #0F766E;">
                  <div style="font-size:10px; font-weight:800; color:#0C4A6E; text-align:center; padding-top:6px;">Pure H2O</div>
                </div>
                <!-- Right Limb (Solution with Solute) -->
                <div style="width:50%; height:${100 + soluteConc * 0.8}%; background:#0284C7; opacity:0.9; transition:height 0.3s ease;">
                  <div style="font-size:10px; font-weight:800; color:#ffffff; text-align:center; padding-top:6px;">${soluteConc}% Solute</div>
                </div>
              </div>

              <div style="font-size:12px; font-weight:800; color:#0F766E; margin-top:12px;">
                Osmotic Pressure Equilibrium Column: +${Math.round(soluteConc * 1.3)} mm H2O
              </div>
            </div>

            <!-- OSMOSIS CONTROLS -->
            <div>
              <h4 style="font-size:14px; font-weight:850; color:#12355B; margin:0 0 10px;">Right Limb Solute Conc:</h4>
              <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:800; color:#0F766E; margin-bottom:6px;">
                <span>10% (Hypotonic)</span>
                <span>${soluteConc}% Solute</span>
                <span>70% (Hypertonic)</span>
              </div>
              <input type="range" id="neet-m2-osmosis-conc-slider" min="10" max="70" value="${soluteConc}" style="width:100%; accent-color:#0F766E; cursor:pointer; margin-bottom:14px;" />

              <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px; font-size:12px; color:#475569; line-height:1.5;">
                <strong style="color:#0F766E; display:block; margin-bottom:4px;">Medical Insight:</strong>
                Water moves across the semipermeable barrier toward the side of <strong>higher solute concentration</strong> (lower water potential) until hydrostatic counter-pressure equals osmotic pressure.
              </div>
            </div>
          </div>
        ` : `
          <!-- ACTIVE TRANSPORT PUMP -->
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:12px; padding:20px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
              <div>
                <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase;">ELECTROCHEMICAL PUMPING</span>
                <h4 style="font-size:16px; font-weight:850; color:#12355B; margin:2px 0 0;">Na+/K+ ATPase Primary Active Transport</h4>
              </div>
              <span style="background:#FEF3C7; color:#B45309; padding:4px 12px; border-radius:999px; font-size:12px; font-weight:850;">
                Requires ATP Hydrolysis
              </span>
            </div>

            <!-- PUMP DIAGRAM -->
            <div style="background:#ffffff; border:2px solid #0F766E; border-radius:10px; padding:16px; margin-bottom:14px; display:flex; justify-content:space-around; align-items:center; flex-wrap:wrap; gap:16px;">
              <div style="text-align:center;">
                <div style="font-size:11.5px; font-weight:850; color:#0284C7; margin-bottom:4px;">EXTRACELLULAR FLUID</div>
                <div style="font-size:13px; font-weight:800; color:#1E293B;">High [Na+] (140 mM) • Low [K+] (4 mM)</div>
              </div>

              <div style="background:#E8F7F3; border:2px solid #0F766E; border-radius:8px; padding:10px 18px; text-align:center;">
                <div style="font-size:11px; font-weight:900; color:#0F766E;">PROTEIN CARRIER PUMP</div>
                <div style="font-size:13px; font-weight:850; color:#12355B;">3 Na+ OUT ⇈ | 2 K+ IN ⇊</div>
                <div style="font-size:10.5px; color:#B45309; font-weight:800; margin-top:4px;">ATP ➔ ADP + Pi (Energy Consumed)</div>
              </div>

              <div style="text-align:center;">
                <div style="font-size:11.5px; font-weight:850; color:#0284C7; margin-bottom:4px;">INTRACELLULAR CYTOSOL</div>
                <div style="font-size:13px; font-weight:800; color:#1E293B;">Low [Na+] (12 mM) • High [K+] (140 mM)</div>
              </div>
            </div>

            <p style="font-size:13px; color:#475569; margin:0; line-height:1.6;">
              Because ions are driven <strong>against their concentration gradients</strong>, diffusion cannot accomplish this task. The cell couples energy released from ATP terminal phosphate bond hydrolysis to force conformational shape changes in the carrier protein.
            </p>
          </div>
        `}

      </div>
    </div>
  `;
};

// -------------------------------------------------------------------------
// STATION 6: BIOMOLECULES LAB
// -------------------------------------------------------------------------
window.renderStationBiomolecules = function() {
  const activeMol = window._neetM2ActiveBiomolecule || "proteins";

  const molecules = {
    carbs: { name: "Carbohydrates", monomer: "Monosaccharide (e.g. Glucose C6H12O6)", polymer: "Polysaccharides (Glycogen, Starch, Cellulose)", bonds: "Glycosidic Linkages", roles: "Immediate cellular energy generation via glycolysis and structural support in plant cell walls.", medical: "Blood glucose regulation by insulin; glycogen storage in liver and skeletal muscles." },
    proteins: { name: "Proteins & Polypeptides", monomer: "Amino Acids (20 standard building blocks)", polymer: "Polypeptide Chains folded into 3D tertiary conformations", bonds: "Peptide Bonds (Amide linkages)", roles: "Enzymatic catalysis, structural scaffolding (collagen), immune defense (antibodies), and membrane transport.", medical: "Sickle cell anemia results from a single valine-for-glutamate substitution in hemoglobin beta chains." },
    lipids: { name: "Lipids & Phospholipids", monomer: "Glycerol + Fatty Acids", polymer: "Triglycerides, Phospholipid bilayers, Steroids", bonds: "Ester Bonds", roles: "High-density long-term energy reserves, thermal insulation, and selectively permeable cell membrane foundations.", medical: "Atherosclerosis involves low-density lipoprotein (LDL) cholesterol accumulation in arterial walls." },
    nucleic: { name: "Nucleic Acids (DNA & RNA)", monomer: "Nucleotides (Phosphate + Pentose + Nitrogenous Base)", polymer: "Double-stranded DNA helix / Single-stranded RNA", bonds: "Phosphodiester Bonds & Hydrogen Base Pairs", roles: "Storage, replication, and translation of genetic information across generations.", medical: "Retroviruses (like HIV) use reverse transcriptase to synthesize DNA from RNA genomes." }
  };

  const mol = molecules[activeMol] || molecules.proteins;

  return `
    <div>
      <div style="margin-bottom:16px;">
        <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          STATION 6 • BIOCHEMICAL ARCHITECTURE
        </span>
        <h3 style="font-size:19px; font-weight:850; color:#12355B; margin:4px 0 6px;">
          The Chemistry of Life: 4 Organic Macromolecules
        </h3>
        <p style="font-size:13.5px; color:#475569; margin:0; line-height:1.6;">
          Every living cell is built from carbon-based macromolecules. Examine their monomeric subunits, polymeric bonds, and biological functions.
        </p>
      </div>

      <!-- BIOMOLECULE TAB SELECTOR -->
      <div style="display:flex; gap:10px; margin-bottom:18px;">
        ${[
          { id: "carbs", label: "Carbohydrates", icon: "activity" },
          { id: "proteins", label: "Proteins", icon: "heart-pulse" },
          { id: "lipids", label: "Lipids", icon: "compass" },
          { id: "nucleic", label: "Nucleic Acids (DNA/RNA)", icon: "dna" }
        ].map(m => {
          const isSel = m.id === activeMol;
          return `
            <button type="button" class="neet-m2-biomol-select-btn" data-biomol="${m.id}" style="flex:1; background:${isSel ? '#0F766E' : '#ffffff'}; color:${isSel ? '#ffffff' : '#1E293B'}; border:2px solid ${isSel ? '#0F766E' : '#CBD5E1'}; border-radius:10px; padding:10px 12px; font-size:13px; font-weight:850; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:6px;">
              ${window.getNEETIcon(m.icon, 15, 2, isSel ? '#ffffff' : '#0F766E')}
              <span>${m.label}</span>
            </button>
          `;
        }).join("")}
      </div>

      <!-- BIOMOLECULE PROFILE CARD -->
      <div style="background:#ffffff; border:2px solid #0F766E; border-radius:16px; padding:24px 28px; box-shadow:0 8px 24px rgba(15, 118, 110, 0.1);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; border-bottom:1px solid #E2E8F0; padding-bottom:12px;">
          <div>
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase;">MACROMOLECULE PROFILE</span>
            <h4 style="font-size:20px; font-weight:900; color:#12355B; margin:2px 0 0;">${mol.name}</h4>
          </div>
          <span style="background:#E0F2FE; color:#0369A1; padding:4px 14px; border-radius:999px; font-size:12px; font-weight:800;">
            Key Linkage: ${mol.bonds}
          </span>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:3px;">Monomeric Subunit (Building Block):</div>
            <div style="font-size:13.5px; font-weight:800; color:#1E293B;">${mol.monomer}</div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:3px;">Polymeric Macromolecule:</div>
            <div style="font-size:13.5px; font-weight:800; color:#1E293B;">${mol.polymer}</div>
          </div>
        </div>

        <div style="margin-bottom:14px;">
          <strong style="font-size:12px; color:#0F766E; text-transform:uppercase; display:block; margin-bottom:4px;">Primary Cellular Roles:</strong>
          <p style="font-size:13.5px; color:#334155; margin:0; line-height:1.6;">${mol.roles}</p>
        </div>

        <div style="background:#F0FDFA; border-left:4px solid #0F766E; padding:10px 14px; border-radius:0 8px 8px 0; font-size:12.5px; color:#134E4A; line-height:1.5;">
          <strong>Medical & Physiological Insight:</strong> ${mol.medical}
        </div>
      </div>
    </div>
  `;
};

// -------------------------------------------------------------------------
// STATION 7: ENZYME KINETICS LAB (TEMPERATURE & pH SIMULATOR)
// -------------------------------------------------------------------------
window.renderStationEnzymes = function() {
  const temp = window._neetM2EnzymeTemp !== undefined ? window._neetM2EnzymeTemp : 37;
  const dockedSubstrate = window._neetM2DockedSubstrate || null;

  // Rate calculation formula based on temperature bell-curve (optimum around 37C, drops to 0 above 55C)
  let rate = 0;
  if (temp <= 37) {
    rate = Math.round((temp / 37) * 100);
  } else if (temp < 60) {
    rate = Math.max(0, Math.round(100 - ((temp - 37) / 23) * 100));
  } else {
    rate = 0; // Completely denatured
  }

  const isDenatured = temp >= 55;

  return `
    <div>
      <div style="margin-bottom:16px;">
        <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          STATION 7 • BIOLOGICAL CATALYSIS
        </span>
        <h3 style="font-size:19px; font-weight:850; color:#12355B; margin:4px 0 6px;">
          Enzyme Active Site Docking & Temperature Simulator
        </h3>
        <p style="font-size:13.5px; color:#475569; margin:0; line-height:1.6;">
          Enzymes are protein catalysts that lower activation energy without being consumed. Explore substrate specificity and observe structural denaturation under high thermal stress.
        </p>
      </div>

      <div style="display:grid; grid-template-columns:1fr 320px; gap:20px; align-items:start;">
        
        <!-- ENZYME ACTIVE SITE STAGE -->
        <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:22px; display:flex; flex-direction:column; align-items:center;">
          <div style="font-size:12px; font-weight:850; color:#12355B; margin-bottom:14px;">
            ACTIVE SITE GEOMETRY & SUBSTRATE COMPLEMENTARITY
          </div>

          <!-- ENZYME MODEL -->
          <div style="width:260px; height:180px; border-radius:30px 30px 60px 60px; background:${isDenatured ? '#FDA4AF' : '#99F6E4'}; border:3px solid ${isDenatured ? '#E11D48' : '#0F766E'}; position:relative; display:flex; flex-direction:column; align-items:center; justify-content:center; box-shadow:0 8px 24px rgba(0,0,0,0.08); transition:all 0.3s ease;">
            
            <!-- ACTIVE SITE POCKET -->
            <div style="width:70px; height:45px; background:#ffffff; border:2px dashed ${isDenatured ? '#E11D48' : '#0F766E'}; border-top:none; border-radius:0 0 16px 16px; position:absolute; top:0; display:flex; align-items:center; justify-content:center; font-size:9.5px; font-weight:800; color:#0F766E;">
              ${dockedSubstrate === 'matching' ? '<span style="color:#16A34A; font-weight:900;">ES COMPLEX</span>' : 'Active Site'}
            </div>

            <div style="text-align:center; padding:12px; margin-top:28px;">
              <div style="font-size:14px; font-weight:900; color:#12355B;">ENZYME CATALYST</div>
              <div style="font-size:11.5px; font-weight:800; color:${isDenatured ? '#BE123C' : '#0F766E'};">
                ${isDenatured ? 'DENATURED (Hydrogen bonds broken)' : 'Active Conformation'}
              </div>
            </div>
          </div>

          <!-- SUBSTRATE SELECTION DOCKING BUTTONS -->
          <div style="margin-top:18px; display:flex; gap:10px; width:100%;">
            <button type="button" class="btn-dock-substrate" data-sub="matching" style="flex:1; background:${dockedSubstrate === 'matching' ? '#DCFCE7' : '#ffffff'}; color:${dockedSubstrate === 'matching' ? '#166534' : '#12355B'}; border:1.5px solid ${dockedSubstrate === 'matching' ? '#16A34A' : '#CBD5E1'}; border-radius:8px; padding:10px; font-size:12px; font-weight:850; cursor:pointer;">
              Dock Complementary Substrate ✓
            </button>
            <button type="button" class="btn-dock-substrate" data-sub="mismatch" style="flex:1; background:${dockedSubstrate === 'mismatch' ? '#FEE2E2' : '#ffffff'}; color:${dockedSubstrate === 'mismatch' ? '#991B1B' : '#12355B'}; border:1.5px solid ${dockedSubstrate === 'mismatch' ? '#EF4444' : '#CBD5E1'}; border-radius:8px; padding:10px; font-size:12px; font-weight:850; cursor:pointer;">
              Dock Non-Matching Molecule ✗
            </button>
          </div>

          <div style="margin-top:12px; font-size:12px; color:#475569; text-align:center;">
            ${dockedSubstrate === 'matching' 
              ? '<span style="color:#16A34A; font-weight:800;">✓ Substrate fits active site: Transition state formed, activation energy lowered, product release proceeds.</span>' 
              : dockedSubstrate === 'mismatch'
              ? '<span style="color:#DC2626; font-weight:800;">✗ Shape mismatch: Incompatible spatial geometry prevents binding. Zero catalytic conversion.</span>'
              : 'Select a substrate above to test active site lock-and-key specificity.'}
          </div>
        </div>

        <!-- TEMPERATURE SLIDER & RATE CONSOLE -->
        <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:20px;">
          <h4 style="font-size:14px; font-weight:850; color:#12355B; margin:0 0 12px; text-transform:uppercase;">
            Thermal Kinetic Controller
          </h4>

          <div style="margin-bottom:16px;">
            <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:800; color:#475569; margin-bottom:4px;">
              <span>Reaction Temperature:</span>
              <span style="color:#0F766E; font-size:14px; font-weight:900;">${temp}°C</span>
            </div>
            <input type="range" id="neet-m2-enzyme-temp-slider" min="0" max="75" value="${temp}" style="width:100%; accent-color:#0F766E; cursor:pointer;" />
            <div style="display:flex; justify-content:space-between; font-size:10.5px; color:#94A3B8; font-weight:700; margin-top:2px;">
              <span>0°C (Frozen)</span>
              <span>37°C (Optimum)</span>
              <span>75°C (Denatured)</span>
            </div>
          </div>

          <!-- REACTION VELOCITY METER -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px; margin-bottom:14px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <span style="font-size:12px; font-weight:850; color:#12355B;">Catalytic Velocity (V):</span>
              <span style="font-size:14px; font-weight:900; color:${rate > 70 ? '#16A34A' : rate > 20 ? '#D97706' : '#DC2626'};">${rate}% of Vmax</span>
            </div>
            <div style="background:#E2E8F0; height:10px; border-radius:999px; overflow:hidden;">
              <div style="background:${rate > 70 ? '#16A34A' : rate > 20 ? '#D97706' : '#DC2626'}; width:${rate}%; height:100%; transition:width 0.2s ease;"></div>
            </div>
          </div>

          <div style="font-size:12px; color:#475569; line-height:1.5;">
            <strong>Medical Note on High Fever:</strong> At 37°C, human enzymes achieve peak kinetic collisions. At temperatures above 41°C, thermal kinetic vibrations disrupt non-covalent hydrogen and ionic bonds stabilizing tertiary protein structure, causing irreversible denaturation.
          </div>
        </div>

      </div>
    </div>
  `;
};

// -------------------------------------------------------------------------
// STATION 8: CELL DIVISION & MITOSIS STUDIO
// -------------------------------------------------------------------------
window.renderStationCellDivision = function() {
  const activeStageIdx = window._neetM2MitosisStageIdx || 0;

  const stages = [
    { name: "1. Interphase (G1, S, G2)", phase: "Interphase", dna: "Uncondensed chromatin replicates (2C ➔ 4C)", chromosomes: "46 chromosomes duplicate sister chromatids", events: "Metabolic growth, DNA replication during S phase, organelle duplication, cell volume increases.", visual: "Spherical nucleus with intact nuclear membrane and unspooled chromatin fibers." },
    { name: "2. Prophase", phase: "M Phase", dna: "Chromatin condenses into visible distinct chromosomes", chromosomes: "Sister chromatids joined at centromeres", events: "Nuclear envelope fragments, nucleolus disperses, mitotic spindle fibers emerge from centrosomes.", visual: "Visible X-shaped condensed chromosome pairs surrounded by radiating asters." },
    { name: "3. Metaphase", phase: "M Phase", dna: "Maximally condensed chromosomes", chromosomes: "46 chromosomes aligned at equatorial plate", events: "Spindle kinetochore microtubules attach to each centromere and align chromosomes along the cellular equator.", visual: "Chromosomes line up in a single file row down the center of the cell." },
    { name: "4. Anaphase", phase: "M Phase", dna: "Sister chromatids split into individual chromosomes", chromosomes: "Sister chromatids pulled to opposite poles", events: "Centromeres divide; kinetochore microtubules shorten, dragging sister chromatids to opposite centrosomal poles.", visual: "V-shaped chromatids being rapidly pulled apart toward opposite cellular poles." },
    { name: "5. Telophase & Cytokinesis", phase: "M Phase / Cytokinesis", dna: "Chromosomes decondense back to chromatin", chromosomes: "Two identical diploid (2n) sets enclosed", events: "Nuclear envelopes re-form around each daughter nucleus, nucleoli reappear, contractile actin ring pinches cleavage furrow to split cytoplasm.", visual: "Hourglass-shaped dividing cell with two complete, genetically identical daughter nuclei." }
  ];

  const st = stages[activeStageIdx] || stages[0];

  return `
    <div>
      <div style="margin-bottom:16px;">
        <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          STATION 8 • CELLULAR REPRODUCTION
        </span>
        <h3 style="font-size:19px; font-weight:850; color:#12355B; margin:4px 0 6px;">
          Step-by-Step Mitosis & Chromosome Distribution Studio
        </h3>
        <p style="font-size:13.5px; color:#475569; margin:0; line-height:1.6;">
          Follow the somatic cell cycle as a single parent cell faithfully duplicates its genome and divides into two genetically identical daughter cells.
        </p>
      </div>

      <!-- STAGE TIMELINE STEPPER -->
      <div style="display:flex; justify-content:space-between; gap:6px; flex-wrap:wrap; margin-bottom:18px;">
        ${stages.map((s, idx) => {
          const isAct = idx === activeStageIdx;
          return `
            <button type="button" class="neet-m2-mitosis-step-btn" data-stage-idx="${idx}" style="flex:1; min-width:140px; background:${isAct ? '#0F766E' : '#ffffff'}; color:${isAct ? '#ffffff' : '#1E293B'}; border:1.5px solid ${isAct ? '#0F766E' : '#CBD5E1'}; border-radius:8px; padding:8px 10px; font-size:11.5px; font-weight:850; cursor:pointer; text-align:center; transition:all 0.15s ease;">
              ${s.name}
            </button>
          `;
        }).join("")}
      </div>

      <!-- ACTIVE STAGE VISUAL STAGE -->
      <div style="background:#ffffff; border:2px solid #0F766E; border-radius:16px; padding:24px 28px; box-shadow:0 8px 24px rgba(15, 118, 110, 0.1);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:14px; border-bottom:1px solid #E2E8F0; padding-bottom:12px;">
          <div>
            <span style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase;">STAGE 0${activeStageIdx + 1} OF CELL CYCLE</span>
            <h4 style="font-size:20px; font-weight:900; color:#12355B; margin:2px 0 0;">${st.name}</h4>
          </div>
          <div style="display:flex; gap:8px;">
            <button type="button" id="btn-mitosis-prev-step" style="background:#ffffff; border:1px solid #CBD5E1; border-radius:6px; padding:6px 12px; font-size:12px; font-weight:800; cursor:pointer;" ${activeStageIdx === 0 ? 'disabled style="opacity:0.5;"' : ''}>
              ◀ Previous
            </button>
            <button type="button" id="btn-mitosis-next-step" style="background:#0F766E; color:#ffffff; border:none; border-radius:6px; padding:6px 12px; font-size:12px; font-weight:800; cursor:pointer;" ${activeStageIdx === stages.length - 1 ? 'disabled style="opacity:0.5;"' : ''}>
              Next Step ▶
            </button>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px; margin-bottom:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:3px;">Chromosome Configuration:</div>
            <div style="font-size:13px; font-weight:800; color:#1E293B;">${st.chromosomes}</div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:3px;">DNA Content State:</div>
            <div style="font-size:13px; font-weight:800; color:#1E293B;">${st.dna}</div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 14px;">
            <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:3px;">Key Cellular Events:</div>
            <div style="font-size:13px; color:#334155; line-height:1.4;">${st.events}</div>
          </div>
        </div>

        <div style="background:#E8F7F3; border:1px solid #99F6E4; border-radius:8px; padding:12px 16px; font-size:13px; color:#134E4A; line-height:1.6;">
          <strong>Visual Microscopic Appearance:</strong> ${st.visual}
        </div>
      </div>
    </div>
  `;
};




// =========================================================================
// NEET FOUNDATION MODULE 2 — BIOLOGY DISCOVERY LAB CONTROLLER
// =========================================================================

(function() {
  window._neetM2ActiveStation = "classification";
  window._neetM2ActiveSpecimen = "dog";
  window._neetM2ActiveHierarchyLevel = 1;
  window._neetM2ActiveSlide = "onion";
  window._neetM2ActiveMag = 100;
  window._neetM2LabelsOn = true;
  window._neetM2FocusValue = 95;
  window._neetM2ActiveCellType = "animal";
  window._neetM2ActiveOrganelle = null;
  window._neetM2ActiveSim = "diffusion";
  window._neetM2SimRunning = false;
  window._neetM2SoluteConc = 30;
  window._neetM2ActiveBiomolecule = "proteins";
  window._neetM2EnzymeTemp = 37;
  window._neetM2DockedSubstrate = null;
  window._neetM2MitosisStageIdx = 0;

  // Open Discovery Lab Modal
  window.openNEETM2DiscoveryLab = function(station = "classification") {
    window._neetM2ActiveStation = station;
    let host = document.getElementById("neet-m2-lab-host");
    if (!host) {
      host = document.createElement("div");
      host.id = "neet-m2-lab-host";
      document.body.appendChild(host);
    }
    if (window.renderNEETM2DiscoveryLabModal) {
      host.innerHTML = window.renderNEETM2DiscoveryLabModal(station);
    }
    window.attachNEETM2LabEvents();

    // Log station visit to server
    const studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 6;
    fetch('/api/neet/modules/2/lab/activity', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        studentId: parseInt(studentId, 10),
        stationId: station,
        action: 'open_lab'
      })
    }).catch(() => {});
  };

  // Close Discovery Lab Modal
  window.closeNEETM2DiscoveryLab = function() {
    const host = document.getElementById("neet-m2-lab-host");
    if (host) host.innerHTML = "";
  };

  // Helper to re-render station content and notify server
  window.refreshNEETM2Station = function(actionName, stateData) {
    const body = document.getElementById("neet-m2-lab-station-body");
    if (body && window.renderNEETM2StationContent) {
      body.innerHTML = window.renderNEETM2StationContent(window._neetM2ActiveStation);
    }

    // Persist to server asynchronously
    const studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 6;
    fetch('/api/neet/modules/2/lab/activity', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        studentId: parseInt(studentId, 10),
        stationId: window._neetM2ActiveStation,
        action: actionName || 'interaction',
        stateData: stateData || {}
      })
    }).catch(() => {});
  };

  // Attach Lab Delegated Listeners
  window.attachNEETM2LabEvents = function() {
    const modal = document.getElementById("neet-m2-discovery-lab-modal");
    if (!modal || modal._eventsAttached) return;
    modal._eventsAttached = true;

    modal.addEventListener("click", function(e) {
      // 1. Close Modal
      if (e.target.closest("#btn-close-neet-m2-lab") || e.target.closest("#btn-close-neet-m2-lab-footer")) {
        e.preventDefault();
        window.closeNEETM2DiscoveryLab();
        return;
      }

      // 2. Switch Station Tab
      const tab = e.target.closest(".neet-m2-lab-station-tab");
      if (tab) {
        e.preventDefault();
        const stId = tab.getAttribute("data-station");
        window._neetM2ActiveStation = stId;
        window.openNEETM2DiscoveryLab(stId);
        return;
      }

      // 3. Station 1: Specimen Selector
      const specBtn = e.target.closest(".neet-m2-specimen-select-btn");
      if (specBtn) {
        e.preventDefault();
        window._neetM2ActiveSpecimen = specBtn.getAttribute("data-spec-id") || "dog";
        window.refreshNEETM2Station("select_specimen", { specimen: window._neetM2ActiveSpecimen });
        return;
      }

      // 4. Station 2: Hierarchy Level Stepper
      const hierBtn = e.target.closest(".neet-m2-hierarchy-step-btn");
      if (hierBtn) {
        e.preventDefault();
        window._neetM2ActiveHierarchyLevel = Number(hierBtn.getAttribute("data-level") || 1);
        window.refreshNEETM2Station("change_hierarchy_level", { level: window._neetM2ActiveHierarchyLevel });
        return;
      }

      // 5. Station 3: Microscope Slide, Mag, Label
      const slideBtn = e.target.closest(".neet-m2-slide-select-btn");
      if (slideBtn) {
        e.preventDefault();
        window._neetM2ActiveSlide = slideBtn.getAttribute("data-slide-id") || "onion";
        window.refreshNEETM2Station("change_slide", { slide: window._neetM2ActiveSlide });
        return;
      }

      const magBtn = e.target.closest(".neet-m2-mag-select-btn");
      if (magBtn) {
        e.preventDefault();
        window._neetM2ActiveMag = Number(magBtn.getAttribute("data-mag") || 100);
        window.refreshNEETM2Station("change_magnification", { mag: window._neetM2ActiveMag });
        return;
      }

      const labelToggle = e.target.closest("#btn-toggle-microscope-labels");
      if (labelToggle) {
        e.preventDefault();
        window._neetM2LabelsOn = window._neetM2LabelsOn === false;
        window.refreshNEETM2Station("toggle_labels", { labelsOn: window._neetM2LabelsOn });
        return;
      }

      // 6. Station 4: Cell Anatomy Toggle & Organelle Inspector
      const cellTypeBtn = e.target.closest(".neet-m2-cell-type-btn");
      if (cellTypeBtn) {
        e.preventDefault();
        window._neetM2ActiveCellType = cellTypeBtn.getAttribute("data-cell-type") || "animal";
        window._neetM2ActiveOrganelle = null;
        window.refreshNEETM2Station("change_cell_type", { cellType: window._neetM2ActiveCellType });
        return;
      }

      const orgBtn = e.target.closest(".neet-m2-organelle-inspect-btn");
      if (orgBtn) {
        e.preventDefault();
        window._neetM2ActiveOrganelle = orgBtn.getAttribute("data-org-id");
        window.refreshNEETM2Station("inspect_organelle", { organelle: window._neetM2ActiveOrganelle });
        return;
      }

      // 7. Station 5: Membrane Transport Modes
      const simTypeBtn = e.target.closest(".neet-m2-simtype-select-btn");
      if (simTypeBtn) {
        e.preventDefault();
        window._neetM2ActiveSim = simTypeBtn.getAttribute("data-sim-id") || "diffusion";
        window.refreshNEETM2Station("change_sim_type", { sim: window._neetM2ActiveSim });
        return;
      }

      // 8. Station 6: Biomolecule Category Selection
      const biomolBtn = e.target.closest(".neet-m2-biomol-select-btn");
      if (biomolBtn) {
        e.preventDefault();
        window._neetM2ActiveBiomolecule = biomolBtn.getAttribute("data-biomol") || "proteins";
        window.refreshNEETM2Station("select_biomolecule", { biomol: window._neetM2ActiveBiomolecule });
        return;
      }

      // 9. Station 7: Substrate Docking Toggle
      const dockBtn = e.target.closest(".btn-dock-substrate");
      if (dockBtn) {
        e.preventDefault();
        window._neetM2DockedSubstrate = dockBtn.getAttribute("data-sub") || "matching";
        window.refreshNEETM2Station("dock_substrate", { substrate: window._neetM2DockedSubstrate });
        return;
      }

      // 10. Station 8: Mitosis Stepper
      const mitStepBtn = e.target.closest(".neet-m2-mitosis-step-btn");
      if (mitStepBtn) {
        e.preventDefault();
        window._neetM2MitosisStageIdx = Number(mitStepBtn.getAttribute("data-stage-idx") || 0);
        window.refreshNEETM2Station("set_mitosis_stage", { stageIdx: window._neetM2MitosisStageIdx });
        return;
      }

      if (e.target.closest("#btn-mitosis-prev-step")) {
        e.preventDefault();
        const cur = window._neetM2MitosisStageIdx || 0;
        if (cur > 0) {
          window._neetM2MitosisStageIdx = cur - 1;
          window.refreshNEETM2Station("prev_mitosis_stage", { stageIdx: window._neetM2MitosisStageIdx });
        }
        return;
      }

      if (e.target.closest("#btn-mitosis-next-step")) {
        e.preventDefault();
        const cur = window._neetM2MitosisStageIdx || 0;
        if (cur < 4) {
          window._neetM2MitosisStageIdx = cur + 1;
          window.refreshNEETM2Station("next_mitosis_stage", { stageIdx: window._neetM2MitosisStageIdx });
        }
        return;
      }

    });

    // Input Slider Listeners for Focus and Enzyme Temperature
    modal.addEventListener("input", function(e) {
      if (e.target.id === "neet-m2-microscope-focus-slider") {
        window._neetM2FocusValue = Number(e.target.value);
        const ocular = modal.querySelector("[style*='radial-gradient']");
        if (ocular) {
          const blur = Math.abs(100 - window._neetM2FocusValue) * 0.12;
          ocular.style.filter = `blur(${blur}px)`;
        }
      }

      if (e.target.id === "neet-m2-enzyme-temp-slider") {
        window._neetM2EnzymeTemp = Number(e.target.value);
        window.refreshNEETM2Station("change_enzyme_temp", { temp: window._neetM2EnzymeTemp });
      }
    });
  };

})();




// =========================================================================
// NEET FOUNDATION MODULE 2 — CHAPTER 1
// THE SCIENCE OF LIFE — WHAT MAKES SOMETHING LIVING?
// =========================================================================

window.renderNEETM2Chapter1 = function(state, ch, isCompleted, isUnlocked) {
  return `
    <div class="neet-chapter-content-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:20px;">
      
      <!-- 1. CHAPTER HERO & TITLE -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 60%, #12355B 100%); border-radius:20px; padding:32px 36px; color:#ffffff; margin-bottom:28px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.2);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
          <span style="background:rgba(255,255,255,0.18); color:#ffffff; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            NEET FOUNDATION • MODULE 02 • CHAPTER 01
          </span>
          <span style="font-size:12.5px; opacity:0.85; font-weight:750;">
            Estimated Time: 40 mins
          </span>
        </div>

        <h1 style="font-size:28px; font-weight:900; margin:0 0 10px; line-height:1.2;">
          The Science of Life — What Makes Something Living?
        </h1>
        <p style="font-size:15px; line-height:1.7; color:#E8F7F3; margin:0 0 18px; max-width:880px;">
          Explore the boundaries between animate living systems and inanimate matter. Move beyond superficial appearances to discover the five non-negotiable thermodynamic and cellular hallmarks that define life on Earth.
        </p>

        <!-- CORE QUESTION PILL -->
        <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.25); border-radius:10px; padding:12px 18px; display:inline-flex; align-items:center; gap:10px;">
          ${window.getNEETIcon("help-circle", 18, 2, "#A7F3D0")}
          <span style="font-size:13.5px; font-weight:800; color:#A7F3D0;">
            Core Inquiry: What fundamental physical and chemical properties separate a living organism from non-living matter?
          </span>
        </div>
      </div>

      <!-- 2. WHY THIS MATTERS IN MEDICINE & BIOLOGY -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-left:6px solid #0F766E; border-radius:14px; padding:22px 24px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
          ${window.getNEETIcon("stethoscope", 20, 2, "#0F766E")}
          <h3 style="font-size:16px; font-weight:850; color:#12355B; margin:0; text-transform:uppercase; letter-spacing:0.5px;">
            Why This Matters for Future Medical Students
          </h3>
        </div>
        <p style="font-size:14px; color:#334155; line-height:1.7; margin:0 0 10px;">
          In clinical medicine, understanding what defines life is not philosophy — it is critical science. Determining <strong>cellular viability</strong> is the foundation of organ transplantation: surgeons must preserve the metabolism and membrane integrity of kidneys, livers, and hearts outside the human body during hypothermic machine perfusion.
        </p>
        <p style="font-size:14px; color:#334155; line-height:1.7; margin:0;">
          Furthermore, defining cellular boundaries allows pharmacologists to design antibiotics and antivirals. Because viruses lack autonomous metabolism, treating viral infections requires entirely different pharmacological strategies than targeting bacterial cells.
        </p>
      </div>

      <!-- 3. CORE CONCEPT EXPLANATION -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          CORE CONCEPT
        </span>
        <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:6px 0 16px;">
          The Five Non-Negotiable Pillars of Living Systems
        </h2>

        <p style="font-size:14.5px; color:#334155; line-height:1.75; margin:0 0 16px;">
          In everyday speech, people identify life by simple movement: a running dog appears alive, whereas a stationary seed appears dead. Yet clouds move across the sky, crystals grow in caves, and flames consume wood and oxygen. To establish scientific clarity, biologists evaluate <strong>five non-negotiable thermodynamic and cellular hallmarks</strong>:
        </p>

        <!-- 5 PILLARS GRID -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:16px; margin-bottom:20px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:16px 18px;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
              <span style="width:24px; height:24px; border-radius:50%; background:#0F766E; color:#ffffff; display:flex; align-items:center; justify-content:center; font-size:11.5px; font-weight:850;">1</span>
              <strong style="font-size:14px; color:#12355B;">Cellular Organization</strong>
            </div>
            <p style="font-size:13px; color:#475569; line-height:1.6; margin:0;">
              Every living organism is composed of one or more membrane-bound cells. The cell establishes a controlled chemical micro-environment distinct from the chaotic external universe.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:16px 18px;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
              <span style="width:24px; height:24px; border-radius:50%; background:#0F766E; color:#ffffff; display:flex; align-items:center; justify-content:center; font-size:11.5px; font-weight:850;">2</span>
              <strong style="font-size:14px; color:#12355B;">Ordered Metabolism</strong>
            </div>
            <p style="font-size:13px; color:#475569; line-height:1.6; margin:0;">
              Living systems actively take in external matter and energy, transforming them through coordinated enzyme-catalyzed biochemical pathways (anabolism and catabolism) to generate ATP and drive synthetic work.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:16px 18px;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
              <span style="width:24px; height:24px; border-radius:50%; background:#0F766E; color:#ffffff; display:flex; align-items:center; justify-content:center; font-size:11.5px; font-weight:850;">3</span>
              <strong style="font-size:14px; color:#12355B;">Dynamic Homeostasis</strong>
            </div>
            <p style="font-size:13px; color:#475569; line-height:1.6; margin:0;">
              Living organisms expend metabolic energy to keep their internal physical and chemical variables (osmolarity, pH, ion concentrations, temperature) within narrow physiological limits despite environmental fluctuation.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:16px 18px;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
              <span style="width:24px; height:24px; border-radius:50%; background:#0F766E; color:#ffffff; display:flex; align-items:center; justify-content:center; font-size:11.5px; font-weight:850;">4</span>
              <strong style="font-size:14px; color:#12355B;">Regulated Growth & Reproduction</strong>
            </div>
            <p style="font-size:13px; color:#475569; line-height:1.6; margin:0;">
              Organisms grow by increasing cellular mass and cell count through regulated internal division. They generate offspring containing their genetic instructions, ensuring continuity of the species.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:16px 18px; grid-column:1 / -1;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
              <span style="width:24px; height:24px; border-radius:50%; background:#0F766E; color:#ffffff; display:flex; align-items:center; justify-content:center; font-size:11.5px; font-weight:850;">5</span>
              <strong style="font-size:14px; color:#12355B;">Genetic Heredity & Evolutionary Adaptation</strong>
            </div>
            <p style="font-size:13px; color:#475569; line-height:1.6; margin:0;">
              Organisms store developmental instructions in nucleic acids (DNA/RNA). Over generations, variation and selective pressure adapt populations to their niches.
            </p>
          </div>
        </div>

        <div style="background:#E8F7F3; border:1px solid #99F6E4; border-radius:10px; padding:14px 18px; font-size:13.5px; color:#134E4A; line-height:1.6;">
          <strong>Key Rule:</strong> No single characteristic alone is sufficient to prove life. A burning fire consumes fuel, releases heat, and spreads — yet it lacks cellular compartmentalization, DNA, and homeostatic feedback loops. Life requires the coordinated integration of all five pillars.
        </div>
      </div>

      <!-- 4. VISUAL EXPLANATION & "WHAT AM I SEEING?" -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:26px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
          <div>
            <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
              LIVE EXAMPLE WORKBENCH
            </span>
            <h3 style="font-size:19px; font-weight:850; color:#12355B; margin:4px 0 0;">
              The Live Seed Transition: From Cryptobiosis to Active Germination
            </h3>
          </div>
          <span style="font-size:12px; font-weight:800; color:#0F766E; background:#CCFBF1; padding:4px 12px; border-radius:999px;">
            5-Stage Dynamic Simulation
          </span>
        </div>

        <p style="font-size:13.5px; color:#475569; margin:0 0 16px; line-height:1.6;">
          Follow the metabolic awakening of a dormant seed. Click each stage below to observe physical swelling, enzyme synthesis, cellular elongation, and the transition into an autotrophic plant.
        </p>

        <!-- 5 STAGE SELECTOR BUTTONS -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:18px;">
          <button type="button" class="btn-m2-germ-step" data-step="1" style="flex:1; min-width:140px; background:#0F766E; color:#ffffff; border:1.5px solid #0F766E; border-radius:8px; padding:10px 12px; font-size:12px; font-weight:800; cursor:pointer; text-align:center; transition:all 0.15s ease;">
            1. Dry Dormant Seed
          </button>
          <button type="button" class="btn-m2-germ-step" data-step="2" style="flex:1; min-width:140px; background:#F8FAFC; color:#334155; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 12px; font-size:12px; font-weight:800; cursor:pointer; text-align:center; transition:all 0.15s ease;">
            2. Water Imbibition
          </button>
          <button type="button" class="btn-m2-germ-step" data-step="3" style="flex:1; min-width:140px; background:#F8FAFC; color:#334155; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 12px; font-size:12px; font-weight:800; cursor:pointer; text-align:center; transition:all 0.15s ease;">
            3. Radicle Protrusion
          </button>
          <button type="button" class="btn-m2-germ-step" data-step="4" style="flex:1; min-width:140px; background:#F8FAFC; color:#334155; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 12px; font-size:12px; font-weight:800; cursor:pointer; text-align:center; transition:all 0.15s ease;">
            4. Plumule Emergence
          </button>
          <button type="button" class="btn-m2-germ-step" data-step="5" style="flex:1; min-width:140px; background:#F8FAFC; color:#334155; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 12px; font-size:12px; font-weight:800; cursor:pointer; text-align:center; transition:all 0.15s ease;">
            5. Green Seedling
          </button>
        </div>

        <!-- DYNAMIC GRAPHIC DISPLAY & DETAILS PANEL -->
        <div style="display:grid; grid-template-columns:260px 1fr; gap:20px; align-items:center; background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:14px; padding:18px; margin-bottom:20px;">
          <div id="m2-germination-graphic" style="background:#ffffff; border:1px solid #CBD5E1; border-radius:12px; min-height:160px; display:flex; align-items:center; justify-content:center; padding:10px;">
            <!-- Rendered by JS -->
          </div>
          <div>
            <div id="m2-germination-text" style="font-size:13.5px; color:#1E293B; line-height:1.65; margin-bottom:12px;">
              <!-- Rendered by JS -->
            </div>
            <div style="display:flex; gap:16px; font-size:12px; font-weight:800;">
              <span style="background:#E0F2FE; color:#0369A1; padding:4px 10px; border-radius:6px;">Metabolic Status: Active Monitoring</span>
              <span style="background:#DCFCE7; color:#15803D; padding:4px 10px; border-radius:6px;">Physiological Shift: Reversible to Irreversible</span>
            </div>
          </div>
        </div>

        <!-- 3-TIER EXPLANATION STANDARD -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:14px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">WHAT AM I SEEING?</div>
            <p style="font-size:13px; color:#334155; margin:0; line-height:1.5;">
              A dormant living seed containing a preformed multicellular embryo transitioning from an inactive metabolic state to rapid cell division upon receiving water and oxygen.
            </p>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">WHAT DOES IT MEAN?</div>
            <p style="font-size:13px; color:#334155; margin:0; line-height:1.5;">
              Absence of visible movement does not equal death. The dry seed is in <em>cryptobiosis</em> — its cellular machinery is intact and capable of resuming autonomous metabolism when favorable conditions return.
            </p>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">WHY DOES IT MATTER?</div>
            <p style="font-size:13px; color:#334155; margin:0; line-height:1.5;">
              Proves that cellular integrity and potential for metabolic regulation are the true biological hallmarks of life, not continuous outward activity.
            </p>
          </div>
        </div>
      </div>

      <!-- 5. REAL-WORLD BIOLOGICAL CONNECTIONS -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:26px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          REAL-WORLD CONNECTIONS
        </span>
        <h3 style="font-size:19px; font-weight:850; color:#12355B; margin:6px 0 14px;">
          Life at the Edge: Extreme Adaptations & Clinical Hypothermia
        </h3>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:16px;">
            <strong style="font-size:14px; color:#12355B; display:block; margin-bottom:6px;">Tardigrade Cryptobiosis (Water Bears)</strong>
            <p style="font-size:13px; color:#475569; line-height:1.6; margin:0;">
              Microscopic tardigrades survive dehydration, freezing to -200°C, and even the vacuum of outer space by expelling almost all body water and replacing it with specialized protective proteins (TDPs). Their metabolism drops to undetectable levels, yet they resume life upon rehydration.
            </p>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:16px;">
            <strong style="font-size:14px; color:#12355B; display:block; margin-bottom:6px;">Therapeutic Hypothermia in Cardiac Arrest</strong>
            <p style="font-size:13px; color:#475569; line-height:1.6; margin:0;">
              In hospital intensive care units, patients resuscitated after cardiac arrest are cooled to 32°C–34°C. Lowering body temperature slows cerebral metabolic enzymatic consumption of ATP and oxygen by ~6% per degree Celsius, preserving neuronal cellular viability.
            </p>
          </div>
        </div>
      </div>

      <!-- 6. WORKED FIRST-PRINCIPLES EXAMPLE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:26px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
          <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
            WORKED EXAMPLE 1.1 • SCIENTIFIC METHOD IN ACTION
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750;">First-Principles Deductive Logic</span>
        </div>

        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 12px;">
          Problem: Classifying an Unknown Sub-Microscopic Infectious Agent
        </h3>

        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px 16px; margin-bottom:14px; font-size:13.5px; color:#1E293B; line-height:1.6;">
          <strong>Observational Data:</strong> A laboratory isolates a sub-microscopic agent causing agricultural crop blight. When incubated in nutrient broth containing glucose, amino acids, and oxygen, it displays <strong>zero ATP consumption, zero protein synthesis, and zero increase in number</strong>. However, when sprayed on healthy plant leaves, the leaves develop thousands of identical new copies of the agent within 48 hours. Is the isolated agent a living bacterium or a non-living virus particle?
        </div>

        <div style="background:#ffffff; border:1.5px solid #0F766E; border-radius:10px; padding:16px; font-size:13.5px; color:#334155; line-height:1.7;">
          <strong style="color:#0F766E; display:block; margin-bottom:6px;">Step-by-Step Deduction:</strong>
          <ol style="margin:0; padding-left:20px;">
            <li><strong>Test for Autonomous Metabolism:</strong> The agent cannot utilize glucose or generate ATP independently in nutrient broth. Bacteria have cellular machinery and multiply in culture; this agent fails the metabolic criterion.</li>
            <li><strong>Analyze Reproduction Mechanism:</strong> Multiplication occurs <em>only</em> inside living plant host cells. This indicates the agent is hijacking the host's ribosomes and enzymatic machinery to replicate.</li>
            <li><strong>Scientific Conclusion:</strong> The agent is an <strong>obligate intracellular parasite (a plant virus)</strong>. Outside the host plant cell, it exists as a non-living macromolecular assembly of nucleic acid and protein capsomeres.</li>
          </ol>
        </div>
      </div>

      <!-- 7. INTERACTIVE EXPLORATION LAUNCHER -->
      <div style="background:linear-gradient(135deg, #F0FDFA 0%, #E8F7F3 100%); border:2px solid #0F766E; border-radius:16px; padding:22px 26px; margin-bottom:28px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
        <div style="max-width:680px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">INTERACTIVE WORKBENCH ACCESS</div>
          <h4 style="font-size:18px; font-weight:900; color:#12355B; margin:0 0 6px;">
            Test Specimens in the Biology Discovery Lab
          </h4>
          <p style="font-size:13px; color:#334155; margin:0; line-height:1.5;">
            Launch the virtual laboratory to compare all 7 specimens (Dog, Sunflower, Seed, Virus, Crystal, Fire, Robot) against the criteria of life.
          </p>
        </div>
        <button type="button" class="btn-open-m2-lab-station" data-station="classification" style="background:#0F766E; color:#ffffff; border:none; border-radius:10px; padding:12px 20px; font-size:13px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px;">
          ${window.getNEETIcon("microscope", 16, 2, "#ffffff")}
          <span>Open Station 1 in Lab ➔</span>
        </button>
      </div>

      <!-- 8. COMMON MISCONCEPTION DEBUNKED -->
      <div style="background:#FEF2F2; border:1.5px solid #FECACA; border-left:6px solid #DC2626; border-radius:14px; padding:20px 24px; margin-bottom:28px;">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
          ${window.getNEETIcon("alert-triangle", 18, 2, "#DC2626")}
          <h4 style="font-size:15px; font-weight:850; color:#991B1B; margin:0; text-transform:uppercase;">
            Common Misconception Debunked
          </h4>
        </div>
        <div style="font-size:13.5px; color:#7F1D1D; line-height:1.6;">
          <strong>Misconception:</strong> "Growth proves that something is alive."<br>
          <strong>The Biological Reality:</strong> Non-living crystals in a saturated solution grow larger by adding mineral atoms to their exterior surface (accretion). Biological growth is fundamentally different: it occurs from the <em>inside out</em> (intussusception) through metabolic synthesis and regulated cell division.
        </div>
      </div>

      <!-- 9. MICRO KNOWLEDGE CHECKS (ACCESSIBLE, CLICKABLE MCQS) -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:26px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          FORMATIVE CHECK
        </span>
        <h3 style="font-size:19px; font-weight:850; color:#12355B; margin:6px 0 16px;">
          Concept Verification Questions
        </h3>

        <!-- MCQ 1 -->
        <div class="neet-m2-mcq-block" data-qid="m2_ch1_q1" data-correct="B" style="margin-bottom:22px; padding-bottom:18px; border-bottom:1px solid #E2E8F0;">
          <p style="font-size:14.5px; font-weight:800; color:#12355B; margin:0 0 12px;">
            1. Why is a dry plant seed classified as a living organism despite showing no visible movement?
          </p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn" data-opt="A" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; cursor:pointer; font-size:13.5px; color:#334155; transition:all 0.15s ease; text-align:left; width:100%;">
              <strong>A.</strong> It consumes atmospheric nitrogen continuously at high rates.
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn" data-opt="B" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; cursor:pointer; font-size:13.5px; color:#334155; transition:all 0.15s ease; text-align:left; width:100%;">
              <strong>B.</strong> It maintains intact cellular organization and retains the capacity for metabolism upon hydration.
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn" data-opt="C" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; cursor:pointer; font-size:13.5px; color:#334155; transition:all 0.15s ease; text-align:left; width:100%;">
              <strong>C.</strong> It performs active photosynthesis through its seed coat in the dark.
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn" data-opt="D" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; cursor:pointer; font-size:13.5px; color:#334155; transition:all 0.15s ease; text-align:left; width:100%;">
              <strong>D.</strong> It produces heat by rapid combustion like a flame.
            </button>
          </div>
          <div class="neet-m2-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px; line-height:1.5;"></div>
        </div>

        <!-- MCQ 2 -->
        <div class="neet-m2-mcq-block" data-qid="m2_ch1_q2" data-correct="C" style="margin-bottom:10px;">
          <p style="font-size:14.5px; font-weight:800; color:#12355B; margin:0 0 12px;">
            2. Which of the following best explains why viruses are considered on the borderline between living and non-living?
          </p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn" data-opt="A" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; cursor:pointer; font-size:13.5px; color:#334155; text-align:left; width:100%;">
              <strong>A.</strong> They possess cellular membranes but lack nucleic acids.
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn" data-opt="B" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; cursor:pointer; font-size:13.5px; color:#334155; text-align:left; width:100%;">
              <strong>B.</strong> They maintain constant body temperature through homeostasis.
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn" data-opt="C" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; cursor:pointer; font-size:13.5px; color:#334155; text-align:left; width:100%;">
              <strong>C.</strong> They contain genetic material and evolve, but lack independent cellular metabolism outside a host cell.
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn" data-opt="D" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; cursor:pointer; font-size:13.5px; color:#334155; text-align:left; width:100%;">
              <strong>D.</strong> They are composed purely of inorganic mineral crystals.
            </button>
          </div>
          <div class="neet-m2-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px; line-height:1.5;"></div>
        </div>

      </div>

      <!-- 10. APPLIED CHALLENGE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
          ${window.getNEETIcon("award", 18, 2, "#0F766E")}
          <h3 style="font-size:16px; font-weight:850; color:#12355B; margin:0; text-transform:uppercase;">
            Applied Challenge: Astrobiology Life Detection Protocol
          </h3>
        </div>
        <p style="font-size:13.5px; color:#334155; line-height:1.6; margin:0 0 12px;">
          NASA's Mars rover collects Martian soil. If scientists want to design a test to confirm whether microscopic life exists in the sample, which of the following experiments provides the most definitive biological evidence?
        </p>
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 14px; font-size:13px; color:#1E293B; line-height:1.5;">
          <strong>Diagnostic Experiment:</strong> Introducing a radioactively labeled carbon nutrient source (14C-glucose) and measuring whether radioactive CO2 gas is released over time. If released, it confirms <strong>enzyme-catalyzed metabolic respiration</strong>, which inorganic minerals cannot sustain.
        </div>
      </div>

      <!-- 11. CHAPTER RECAP -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          CHAPTER RECAP
        </span>
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:6px 0 12px;">
          Key Takeaways to Consolidate
        </h3>
        <ul style="margin:0; padding-left:22px; font-size:13.5px; color:#334155; line-height:1.7;">
          <li>Life is not defined by superficial movement, but by the simultaneous presence of cellular organization, ordered metabolism, homeostasis, regulated growth, and heredity.</li>
          <li>Inanimate systems (fire, crystals) can mimic individual traits like growth or fuel consumption, but lack cellular boundaries and genetic instructions.</li>
          <li>Cryptobiosis in seeds and tardigrades demonstrates that metabolic dormancy can preserve living cellular potential.</li>
          <li>Viruses lack autonomous metabolism and cytoplasm, existing as biological borderline particles between non-living chemistry and living hosts.</li>
        </ul>
      </div>

      <!-- 12. KEY TERMS GLOSSARY -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:17px; font-weight:850; color:#12355B; margin:0 0 14px;">
          Important Scientific Vocabulary
        </h3>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; font-size:13px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Metabolism</strong>
            The sum of all enzyme-catalyzed chemical reactions occurring within a living cell or organism.
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Homeostasis</strong>
            The maintenance of a steady physiological internal state despite wide fluctuations in the external environment.
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Cryptobiosis</strong>
            A state in which metabolic activities are reversibly brought to an almost complete standstill under severe environmental conditions.
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Intussusception</strong>
            Growth from within by synthesis and deposition of new cellular components, unique to biological systems.
          </div>
        </div>
      </div>

      <!-- 13. THINK LIKE A BIOLOGIST -->
      <div style="background:#F0FDFA; border:2px solid #0F766E; border-radius:16px; padding:22px 26px; margin-bottom:28px;">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
          ${window.getNEETIcon("target", 18, 2, "#0F766E")}
          <h4 style="font-size:15px; font-weight:850; color:#0F766E; margin:0; text-transform:uppercase;">
            Think Like a Biologist: Reasoning Challenge
          </h4>
        </div>
        <p style="font-size:13.5px; color:#134E4A; line-height:1.6; margin:0 0 10px;">
          A researcher discovers an entity in deep Antarctic ice that reproduces by splitting into two parts whenever it absorbs thermal heat, but chemical assays reveal that it contains no proteins, no nucleic acids, and no lipid membrane. Should the researcher classify this entity as a living organism?
        </p>
        <div style="background:#ffffff; border:1px solid #99F6E4; border-radius:8px; padding:10px 14px; font-size:12.5px; color:#115E59; line-height:1.5;">
          <strong>Scientific Reasoning:</strong> No. True biological reproduction requires genetic heredity (DNA/RNA) and cellular compartmentalization. Physical fragmentation driven by thermal expansion is a physical/mechanical process, not biological reproduction.
        </div>
      </div>

      <!-- 14. CHAPTER COMPLETION & VERIFICATION -->
      <div style="background:#ffffff; border:2px solid #16A34A; border-radius:16px; padding:24px 28px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px; box-shadow:0 6px 20px rgba(22,163,74,0.1);">
        <div>
          <div style="font-size:11.5px; font-weight:850; color:#16A34A; text-transform:uppercase;">CHAPTER 01 MASTERY STATUS</div>
          <h4 style="font-size:18px; font-weight:900; color:#12355B; margin:2px 0 4px;">
            ${isCompleted ? 'Chapter 01 Verified & Completed ✓' : 'Ready to Complete Chapter 01'}
          </h4>
          <span style="font-size:13px; color:#475569;">
            ${isCompleted ? 'Your progress has been recorded on the server.' : 'Review concepts above and click the button to verify server completion.'}
          </span>
        </div>

        <button type="button" id="btn-complete-neet-m2-ch1" data-chid="${ch.id || 162}" style="background:#16A34A; color:#ffffff; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 14px rgba(22,163,74,0.25);">
          ${window.getNEETIcon("check-circle", 16, 2, "#ffffff")}
          <span>${isCompleted ? 'Completed ✓ (Re-verify)' : 'Verify & Complete Chapter 01'}</span>
        </button>
      </div>

    </div>
  `;
};




// =========================================================================
// NEET FOUNDATION MODULE 2 — CHAPTER 2
// FROM ATOMS TO LIFE — THE ORGANIZATION OF LIVING SYSTEMS
// =========================================================================

window.renderNEETM2Chapter2 = function(state, ch, isCompleted, isUnlocked) {
  return `
    <div class="neet-chapter-content-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:20px;">
      
      <!-- 1. CHAPTER HERO & TITLE -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 60%, #12355B 100%); border-radius:20px; padding:32px 36px; color:#ffffff; margin-bottom:28px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.2);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
          <span style="background:rgba(255,255,255,0.18); color:#ffffff; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            NEET FOUNDATION • MODULE 02 • CHAPTER 02
          </span>
          <span style="font-size:12.5px; opacity:0.85; font-weight:750;">
            Estimated Time: 45 mins
          </span>
        </div>

        <h1 style="font-size:28px; font-weight:900; margin:0 0 10px; line-height:1.2;">
          From Atoms to Life — The Organization of Living Systems
        </h1>
        <p style="font-size:15px; line-height:1.7; color:#E8F7F3; margin:0 0 18px; max-width:880px;">
          Trace the continuous physical architecture of biology. Discover how non-living atomic building blocks assemble into macromolecules, organize into cellular compartments, and scale through specialized tissues and organ systems to form complex organisms.
        </p>

        <!-- CORE QUESTION PILL -->
        <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.25); border-radius:10px; padding:12px 18px; display:inline-flex; align-items:center; gap:10px;">
          ${window.getNEETIcon("help-circle", 18, 2, "#A7F3D0")}
          <span style="font-size:13.5px; font-weight:800; color:#A7F3D0;">
            Core Inquiry: How do inanimate chemical particles assemble to generate coordinated biological functions that no individual component can perform alone?
          </span>
        </div>
      </div>

      <!-- 2. WHY THIS MATTERS IN MEDICINE & CLINICAL PRACTICE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-left:6px solid #0F766E; border-radius:14px; padding:22px 24px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
          ${window.getNEETIcon("stethoscope", 20, 2, "#0F766E")}
          <h3 style="font-size:16px; font-weight:850; color:#12355B; margin:0; text-transform:uppercase; letter-spacing:0.5px;">
            Clinical Significance: Localization of Pathology
          </h3>
        </div>
        <p style="font-size:14px; color:#334155; line-height:1.7; margin:0 0 10px;">
          Every disease in human medicine originates at a specific organizational level before radiating upward. For example, in <strong>cystic fibrosis</strong>, a single mutated atomic chloride channel protein (<em>molecular level</em>) impairs epithelial transport (<em>cellular level</em>), leads to thick mucus in lung airways (<em>tissue & organ level</em>), and causes respiratory failure across the whole human body (<em>organismal level</em>).
        </p>
        <p style="font-size:14px; color:#334155; line-height:1.7; margin:0;">
          Physicians must navigate between these hierarchical tiers constantly: diagnosing symptoms at the organismal scale while prescribing pharmacological agents targeted at specific molecular receptors.
        </p>
      </div>

      <!-- 3. CORE CONCEPT EXPLANATION -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          CORE CONCEPT
        </span>
        <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:6px 0 16px;">
          The Nested Continuum of Biological Organization
        </h2>

        <p style="font-size:14.5px; color:#334155; line-height:1.75; margin:0 0 16px;">
          Living nature is structured like a set of nested Chinese boxes. Each level acts as the foundational building block for the next tier. However, this structure is governed by a fundamental scientific principle: <strong>Emergent Properties</strong>.
        </p>

        <!-- HIERARCHICAL LEVEL PROGRESSION CARDS -->
        <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:20px;">
          ${[
            { tier: "Level 1: Subatomic & Atomic", desc: "Carbon (C), Hydrogen (H), Oxygen (O), Nitrogen (N), Phosphorus (P), and Sulfur (S) form 99% of living mass.", ex: "Carbon atom (6 protons, 6 neutrons, 6 electrons)" },
            { tier: "Level 2: Molecular & Macromolecular", desc: "Atoms share covalent electrons to form organic polymers: carbohydrates, lipids, proteins, and nucleic acids.", ex: "Myosin motor protein polymer (~500 kDa)" },
            { tier: "Level 3: Subcellular Organelles", desc: "Macromolecules assemble into specialized membrane-enclosed micro-factories performing dedicated biochemical duties.", ex: "Mitochondrion synthesizing ATP via chemiosmosis" },
            { tier: "Level 4: The Cellular Unit", desc: "The first irreducible level of life. Coordinates autonomous metabolism, homeostasis, and genomic replication.", ex: "Cardiomyocyte (cardiac muscle cell)" },
            { tier: "Level 5: Tissues", desc: "Sheets or clusters of similarly specialized cells connected by intercellular junctions to execute a shared mechanical or physiological task.", ex: "Cardiac muscle tissue with intercalated discs" },
            { tier: "Level 6: Organs", desc: "Multitissue structural units composed of at least two (typically all four) primary tissue types cooperating to fulfill a specific organ duty.", ex: "Human Heart (Muscle + Epithelium + Connective + Neural)" },
            { tier: "Level 7: Organ Systems", desc: "Integrated groups of organs coordinating to manage overarching physiological processes for the body.", ex: "Cardiovascular System (Heart, Arteries, Capillaries, Veins)" },
            { tier: "Level 8: The Whole Organism", desc: "The fully integrated living individual maintaining homeostatic autonomy in an ecological environment.", ex: "Individual Human Being" }
          ].map((item, idx) => `
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-left:4px solid #0F766E; border-radius:8px; padding:12px 16px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
              <div>
                <strong style="font-size:13.5px; color:#12355B;">${item.tier}</strong>
                <p style="font-size:12.5px; color:#475569; margin:2px 0 0; line-height:1.5;">${item.desc}</p>
              </div>
              <span style="font-size:11.5px; font-weight:800; color:#0F766E; background:#E8F7F3; padding:4px 10px; border-radius:6px;">
                Ex: ${item.ex}
              </span>
            </div>
          `).join("")}
        </div>

        <div style="background:#E8F7F3; border:1px solid #99F6E4; border-radius:10px; padding:14px 18px; font-size:13.5px; color:#134E4A; line-height:1.6;">
          <strong>Crucial Biological Distinction:</strong> Not every organism possesses tissues, organs, or organ systems! A single-celled <em>Amoeba proteus</em> or <em>Escherichia coli</em> bacterium exists as a complete, independent organism at the <strong>single-cell tier</strong>, carrying out digestion, movement, respiration, and reproduction without ever forming a tissue.
        </div>
      </div>

      <!-- 4. VISUAL EXPLANATION & "WHAT AM I SEEING?" -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:26px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
          <div>
            <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
              LIVE EXAMPLE WORKBENCH
            </span>
            <h3 style="font-size:19px; font-weight:850; color:#12355B; margin:4px 0 0;">
              8-Tier Hierarchical Assembly & Emergent Properties
            </h3>
          </div>
          <button type="button" id="btn-reset-m2-hierarchy" style="background:#F1F5F9; border:1px solid #CBD5E1; border-radius:8px; padding:6px 14px; font-size:12px; font-weight:800; color:#0F766E; cursor:pointer;">
            Reset Sequence
          </button>
        </div>

        <p style="font-size:13.5px; color:#475569; margin:0 0 16px; line-height:1.6;">
          Build the continuous hierarchy from subatomic particles to the whole organism in order. Click each tier from smallest to largest to populate the slots below:
        </p>

        <!-- AVAILABLE TIERS POOL -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:18px; background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:14px;">
          <button type="button" class="btn-m2-order-pill" data-id="atom" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:800; color:#334155; cursor:pointer;">Atom (C, H, O, N)</button>
          <button type="button" class="btn-m2-order-pill" data-id="molecule" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:800; color:#334155; cursor:pointer;">Biomolecule (Hemoglobin/DNA)</button>
          <button type="button" class="btn-m2-order-pill" data-id="organelle" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:800; color:#334155; cursor:pointer;">Organelle (Mitochondrion)</button>
          <button type="button" class="btn-m2-order-pill" data-id="cell" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:800; color:#334155; cursor:pointer;">Cell (Cardiomyocyte)</button>
          <button type="button" class="btn-m2-order-pill" data-id="tissue" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:800; color:#334155; cursor:pointer;">Tissue (Myocardium)</button>
          <button type="button" class="btn-m2-order-pill" data-id="organ" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:800; color:#334155; cursor:pointer;">Organ (Heart Pump)</button>
          <button type="button" class="btn-m2-order-pill" data-id="system" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:800; color:#334155; cursor:pointer;">Organ System (Circulatory)</button>
          <button type="button" class="btn-m2-order-pill" data-id="organism" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:800; color:#334155; cursor:pointer;">Organism (Human)</button>
        </div>

        <!-- 8 ORDERED ASSEMBLY SLOTS -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(110px, 1fr)); gap:10px; margin-bottom:16px;">
          <div id="m2-slot-1" style="background:#ffffff; border:2px dashed #CBD5E1; border-radius:10px; padding:12px 8px; text-align:center; font-size:11.5px; color:#94A3B8; font-weight:800; min-height:48px; display:flex; align-items:center; justify-content:center;">Step 1</div>
          <div id="m2-slot-2" style="background:#ffffff; border:2px dashed #CBD5E1; border-radius:10px; padding:12px 8px; text-align:center; font-size:11.5px; color:#94A3B8; font-weight:800; min-height:48px; display:flex; align-items:center; justify-content:center;">Step 2</div>
          <div id="m2-slot-3" style="background:#ffffff; border:2px dashed #CBD5E1; border-radius:10px; padding:12px 8px; text-align:center; font-size:11.5px; color:#94A3B8; font-weight:800; min-height:48px; display:flex; align-items:center; justify-content:center;">Step 3</div>
          <div id="m2-slot-4" style="background:#ffffff; border:2px dashed #CBD5E1; border-radius:10px; padding:12px 8px; text-align:center; font-size:11.5px; color:#94A3B8; font-weight:800; min-height:48px; display:flex; align-items:center; justify-content:center;">Step 4</div>
          <div id="m2-slot-5" style="background:#ffffff; border:2px dashed #CBD5E1; border-radius:10px; padding:12px 8px; text-align:center; font-size:11.5px; color:#94A3B8; font-weight:800; min-height:48px; display:flex; align-items:center; justify-content:center;">Step 5</div>
          <div id="m2-slot-6" style="background:#ffffff; border:2px dashed #CBD5E1; border-radius:10px; padding:12px 8px; text-align:center; font-size:11.5px; color:#94A3B8; font-weight:800; min-height:48px; display:flex; align-items:center; justify-content:center;">Step 6</div>
          <div id="m2-slot-7" style="background:#ffffff; border:2px dashed #CBD5E1; border-radius:10px; padding:12px 8px; text-align:center; font-size:11.5px; color:#94A3B8; font-weight:800; min-height:48px; display:flex; align-items:center; justify-content:center;">Step 7</div>
          <div id="m2-slot-8" style="background:#ffffff; border:2px dashed #CBD5E1; border-radius:10px; padding:12px 8px; text-align:center; font-size:11.5px; color:#94A3B8; font-weight:800; min-height:48px; display:flex; align-items:center; justify-content:center;">Step 8</div>
        </div>

        <div id="m2-hierarchy-result" style="display:none; padding:12px 16px; border-radius:8px; font-size:13px; line-height:1.5; margin-bottom:18px;"></div>

        <!-- 3-TIER EXPLANATION -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:14px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">WHAT AM I SEEING?</div>
            <p style="font-size:13px; color:#334155; margin:0; line-height:1.5;">
              Individual muscle cells syncing via electrical gap junctions into a contractile myocardial tissue, which forms a 4-chambered pump capable of generating 120 mmHg arterial pressure.
            </p>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">WHAT DOES IT MEAN?</div>
            <p style="font-size:13px; color:#334155; margin:0; line-height:1.5;">
              Pumping blood is an <em>emergent property</em>. An isolated actin filament cannot pump blood; even an isolated cardiomyocyte merely twitches in a petri dish. Coordinated circulation emerges only when structured at the organ level.
            </p>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">WHY DOES IT MATTER?</div>
            <p style="font-size:13px; color:#334155; margin:0; line-height:1.5;">
              Demonstrates why medical treatment requires understanding multiple scales: a drug altering sodium ion channel proteins in cells changes systemic blood pressure in the whole patient.
            </p>
          </div>
        </div>
      </div>

      <!-- 5. REAL-WORLD CONNECTIONS -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:26px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          REAL-WORLD CONNECTIONS
        </span>
        <h3 style="font-size:19px; font-weight:850; color:#12355B; margin:6px 0 14px;">
          Histopathology: Diagnosing Cancer by Tissue Disorganization
        </h3>
        <p style="font-size:13.5px; color:#334155; line-height:1.7; margin:0 0 12px;">
          When an oncologist suspects malignancy, they take a tissue biopsy. Under a microscope, pathologists do not merely look at individual cells; they evaluate the <strong>architecture of the tissue</strong>. In normal breast tissue, epithelial cells form orderly glands surrounded by basement membranes. In invasive carcinoma, cells lose their organizational hierarchy, break through tissue boundaries, and invade adjacent blood vessels.
        </p>
        <div style="background:#F8FAFC; border-left:3px solid #0F766E; padding:10px 14px; font-size:12.5px; color:#1E293B;">
          <strong>Diagnostic Rule:</strong> Malignancy is fundamentally a loss of tissue-level architectural control.
        </div>
      </div>

      <!-- 6. WORKED FIRST-PRINCIPLES EXAMPLE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:26px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
          <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
            WORKED EXAMPLE 2.1 • CLINICAL REASONING
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:750;">Multi-Scale Deductive Logic</span>
        </div>

        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 12px;">
          Problem: Tracing Type 1 Diabetes Across Organizational Tiers
        </h3>

        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px 16px; margin-bottom:14px; font-size:13.5px; color:#1E293B; line-height:1.6;">
          <strong>Clinical Scenario:</strong> A 14-year-old patient presents with excessive thirst (polydipsia), frequent urination (polyuria), and severe fatigue. Diagnostic blood tests reveal hyperglycemia (blood glucose: 380 mg/dL). Trace the exact breakdown across the biological hierarchy: Which specific cells, tissue, organ, and organ system are compromised?
        </div>

        <div style="background:#ffffff; border:1.5px solid #0F766E; border-radius:10px; padding:16px; font-size:13.5px; color:#334155; line-height:1.7;">
          <strong style="color:#0F766E; display:block; margin-bottom:6px;">Hierarchical Trace:</strong>
          <ul style="margin:0; padding-left:20px;">
            <li><strong>Molecular Level:</strong> Deficiency of the peptide hormone <em>insulin</em> (a 51-amino-acid protein).</li>
            <li><strong>Cellular Level:</strong> Autoimmune destruction of <em>pancreatic beta cells</em> by autoreactive T lymphocytes.</li>
            <li><strong>Tissue Level:</strong> Depletion of endocrinological cell clusters within the <em>Islets of Langerhans</em>.</li>
            <li><strong>Organ Level:</strong> Impairment of the endocrine function of the <em>Pancreas</em>.</li>
            <li><strong>Organ System Level:</strong> Disruption of glucose homeostasis in the <em>Endocrine System</em> and secondary osmotic overload in the <em>Renal / Excretory System</em>.</li>
            <li><strong>Organism Level:</strong> Whole-body dehydration, cellular energy starvation, and clinical diabetic ketoacidosis.</li>
          </ul>
        </div>
      </div>

      <!-- 7. INTERACTIVE EXPLORATION LAUNCHER -->
      <div style="background:linear-gradient(135deg, #F0FDFA 0%, #E8F7F3 100%); border:2px solid #0F766E; border-radius:16px; padding:22px 26px; margin-bottom:28px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
        <div style="max-width:680px;">
          <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">INTERACTIVE WORKBENCH ACCESS</div>
          <h4 style="font-size:18px; font-weight:900; color:#12355B; margin:0 0 6px;">
            Explore the Hierarchy in the Biology Discovery Lab
          </h4>
          <p style="font-size:13px; color:#334155; margin:0; line-height:1.5;">
            Step through the interactive 7-level Zoom into Life and test your knowledge of emergent properties at Station 2.
          </p>
        </div>
        <button type="button" class="btn-open-m2-lab-station" data-station="hierarchy" style="background:#0F766E; color:#ffffff; border:none; border-radius:10px; padding:12px 20px; font-size:13px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px;">
          ${window.getNEETIcon("layers", 16, 2, "#ffffff")}
          <span>Open Station 2 in Lab ➔</span>
        </button>
      </div>

      <!-- 8. COMMON MISCONCEPTION DEBUNKED -->
      <div style="background:#FEF2F2; border:1.5px solid #FECACA; border-left:6px solid #DC2626; border-radius:14px; padding:20px 24px; margin-bottom:28px;">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
          ${window.getNEETIcon("alert-triangle", 18, 2, "#DC2626")}
          <h4 style="font-size:15px; font-weight:850; color:#991B1B; margin:0; text-transform:uppercase;">
            Common Misconception Debunked
          </h4>
        </div>
        <div style="font-size:13.5px; color:#7F1D1D; line-height:1.6;">
          <strong>Misconception:</strong> "All living organisms are organized into tissues, organs, and organ systems."<br>
          <strong>The Biological Reality:</strong> The vast majority of living organisms on Earth (all bacteria, archaea, protozoans, and many algae) are single-celled. A single unicellular organism contains zero tissues and zero organs, yet executes every hallmark of life within one autonomous membrane boundary.
        </div>
      </div>

      <!-- 9. MICRO KNOWLEDGE CHECKS -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:26px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          FORMATIVE CHECK
        </span>
        <h3 style="font-size:19px; font-weight:850; color:#12355B; margin:6px 0 16px;">
          Concept Verification Questions
        </h3>

        <!-- MCQ 1 -->
        <div class="neet-m2-mcq-block" data-qid="m2_ch2_q1" data-correct="B" style="margin-bottom:22px; padding-bottom:18px; border-bottom:1px solid #E2E8F0;">
          <p style="font-size:14.5px; font-weight:800; color:#12355B; margin:0 0 12px;">
            1. What is meant by the biological term "emergent property"?
          </p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn" data-opt="A" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; cursor:pointer; font-size:13.5px; color:#334155; text-align:left; width:100%;">
              <strong>A.</strong> The property of an organism to escape predators rapidly.
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn" data-opt="B" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; cursor:pointer; font-size:13.5px; color:#334155; text-align:left; width:100%;">
              <strong>B.</strong> A novel function that arises at a higher level of complexity which was not present in the individual components alone.
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn" data-opt="C" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; cursor:pointer; font-size:13.5px; color:#334155; text-align:left; width:100%;">
              <strong>C.</strong> The ability of atoms to decay into radioactive isotopes.
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn" data-opt="D" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; cursor:pointer; font-size:13.5px; color:#334155; text-align:left; width:100%;">
              <strong>D.</strong> The property of cells to divide only in the presence of sunlight.
            </button>
          </div>
          <div class="neet-m2-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px; line-height:1.5;"></div>
        </div>

        <!-- MCQ 2 -->
        <div class="neet-m2-mcq-block" data-qid="m2_ch2_q2" data-correct="D" style="margin-bottom:10px;">
          <p style="font-size:14.5px; font-weight:800; color:#12355B; margin:0 0 12px;">
            2. Which of the following correctly orders biological structures from smallest scale to largest scale?
          </p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn" data-opt="A" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; cursor:pointer; font-size:13.5px; color:#334155; text-align:left; width:100%;">
              <strong>A.</strong> Organ → Tissue → Cell → Organelle → Molecule
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn" data-opt="B" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; cursor:pointer; font-size:13.5px; color:#334155; text-align:left; width:100%;">
              <strong>B.</strong> Cell → Molecule → Organelle → Tissue → Organ
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn" data-opt="C" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; cursor:pointer; font-size:13.5px; color:#334155; text-align:left; width:100%;">
              <strong>C.</strong> Organelle → Molecule → Cell → Organ System → Organ
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn" data-opt="D" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; cursor:pointer; font-size:13.5px; color:#334155; text-align:left; width:100%;">
              <strong>D.</strong> Biomolecule → Organelle → Cell → Tissue → Organ → Organ System
            </button>
          </div>
          <div class="neet-m2-mcq-feedback" style="display:none; margin-top:10px; padding:10px 14px; border-radius:8px; font-size:13px; line-height:1.5;"></div>
        </div>

      </div>

      <!-- 10. APPLIED CHALLENGE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
          ${window.getNEETIcon("award", 18, 2, "#0F766E")}
          <h3 style="font-size:16px; font-weight:850; color:#12355B; margin:0; text-transform:uppercase;">
            Applied Challenge: Analyzing Artificial Organ Engineering
          </h3>
        </div>
        <p style="font-size:13.5px; color:#334155; line-height:1.6; margin:0 0 12px;">
          Bioengineers creating a 3D bioprinted artificial liver discover that hepatocytes (liver cells) cultured alone in a suspension fail to filter toxins effectively. Only when seeded onto a collagen extracellular matrix alongside endothelial blood vessel cells and bile duct cells do they begin filtering blood. Why?
        </p>
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 14px; font-size:13px; color:#1E293B; line-height:1.5;">
          <strong>Explanation:</strong> Liver detoxification is an <em>organ-level function</em> requiring tissue architecture. Hepatocytes need structural cell-to-cell polarity, blood perfusion interfaces from endothelial capillaries, and drainage ducts to establish the concentration gradients necessary for metabolic filtration.
        </div>
      </div>

      <!-- 11. CHAPTER RECAP -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          CHAPTER RECAP
        </span>
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:6px 0 12px;">
          Key Takeaways to Consolidate
        </h3>
        <ul style="margin:0; padding-left:22px; font-size:13.5px; color:#334155; line-height:1.7;">
          <li>Biological systems form an unbroken hierarchical continuum from atoms to whole organisms.</li>
          <li>Emergent properties occur at every transition step because structural interaction creates functions impossible for isolated components.</li>
          <li>Unicellular organisms function completely at the single-cell level without tissues, organs, or organ systems.</li>
          <li>Medical pathology localizes diagnostic disease mechanisms to specific organizational levels (e.g. molecular mutations causing organ failure).</li>
        </ul>
      </div>

      <!-- 12. KEY TERMS GLOSSARY -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:17px; font-weight:850; color:#12355B; margin:0 0 14px;">
          Important Scientific Vocabulary
        </h3>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; font-size:13px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Emergent Property</strong>
            A complex capability arising from the interaction and arrangement of simpler parts, absent in the parts themselves.
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Tissue</strong>
            An integrated group of cells with similar structure and function working together to perform specialized activities.
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Organ</strong>
            A distinct anatomical structure composed of two or more tissue types specialized for a specific physiological function.
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Histopathology</strong>
            The microscopic examination of biological tissue architecture to study the manifestations and progression of disease.
          </div>
        </div>
      </div>

      <!-- 13. THINK LIKE A BIOLOGIST -->
      <div style="background:#F0FDFA; border:2px solid #0F766E; border-radius:16px; padding:22px 26px; margin-bottom:28px;">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
          ${window.getNEETIcon("target", 18, 2, "#0F766E")}
          <h4 style="font-size:15px; font-weight:850; color:#0F766E; margin:0; text-transform:uppercase;">
            Think Like a Biologist: Reasoning Challenge
          </h4>
        </div>
        <p style="font-size:13.5px; color:#134E4A; line-height:1.6; margin:0 0 10px;">
          If an organism is composed of 100,000 cells, does it automatically belong to the "tissue level" of organization? Consider colonial green algae like <em>Volvox</em>.
        </p>
        <div style="background:#ffffff; border:1px solid #99F6E4; border-radius:8px; padding:10px 14px; font-size:12.5px; color:#115E59; line-height:1.5;">
          <strong>Scientific Reasoning:</strong> No. Number of cells alone does not make a tissue. Colonial organisms like <em>Volvox</em> have up to 50,000 cells embedded in a gelatinous matrix, but each cell retains mostly autonomous function with minimal physiological division of labor. True tissues require specialized cellular differentiation, intercellular signaling, and coordinated structural connection.
        </div>
      </div>

      <!-- 14. CHAPTER COMPLETION & VERIFICATION -->
      <div style="background:#ffffff; border:2px solid #16A34A; border-radius:16px; padding:24px 28px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px; box-shadow:0 6px 20px rgba(22,163,74,0.1);">
        <div>
          <div style="font-size:11.5px; font-weight:850; color:#16A34A; text-transform:uppercase;">CHAPTER 02 MASTERY STATUS</div>
          <h4 style="font-size:18px; font-weight:900; color:#12355B; margin:2px 0 4px;">
            ${isCompleted ? 'Chapter 02 Verified & Completed ✓' : 'Ready to Complete Chapter 02'}
          </h4>
          <span style="font-size:13px; color:#475569;">
            ${isCompleted ? 'Your progress has been recorded on the server.' : 'Review concepts above and click the button to verify server completion.'}
          </span>
        </div>

        <button type="button" id="btn-complete-neet-m2-ch2" data-chid="${ch.id || 162}" style="background:#16A34A; color:#ffffff; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 14px rgba(22,163,74,0.25);">
          ${window.getNEETIcon("check-circle", 16, 2, "#ffffff")}
          <span>${isCompleted ? 'Completed ✓ (Re-verify)' : 'Verify & Complete Chapter 02'}</span>
        </button>
      </div>

    </div>
  `;
};




// =========================================================================
// NEET FOUNDATION MODULE 2 — CHAPTER 3
// THE CELL — THE BASIC UNIT OF LIFE
// =========================================================================

window.renderNEETM2Chapter3 = function(state, ch, isCompleted, isUnlocked) {
  return `
    <div class="neet-chapter-content-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:20px;">
      
      <!-- 1. CHAPTER HERO & TITLE -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 60%, #12355B 100%); border-radius:20px; padding:32px 36px; color:#ffffff; margin-bottom:28px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.2);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
          <span style="background:rgba(255,255,255,0.18); color:#ffffff; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            NEET FOUNDATION • MODULE 02 • CHAPTER 03
          </span>
          <span style="font-size:12.5px; opacity:0.85; font-weight:750;">
            Estimated Time: 50 mins
          </span>
        </div>

        <h1 style="font-size:28px; font-weight:900; margin:0 0 10px; line-height:1.2;">
          The Cell — The Basic Unit of Life
        </h1>
        <p style="font-size:15px; line-height:1.7; color:#E8F7F3; margin:0 0 18px; max-width:880px;">
          Step into the fundamental unit of biological reality. Discover how historical microscopy uncovered the living cell, explore the universal postulates of Cell Theory, and deconstruct the profound architectural differences between prokaryotes, animal cells, and plant cells.
        </p>

        <!-- CORE QUESTION PILL -->
        <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.25); border-radius:10px; padding:12px 18px; display:inline-flex; align-items:center; gap:10px;">
          ${window.getNEETIcon("help-circle", 18, 2, "#A7F3D0")}
          <span style="font-size:13.5px; font-weight:800; color:#A7F3D0;">
            Core Inquiry: Why is a single isolated organelle incapable of independent life, while a single enclosed cell can survive, reproduce, and adapt?
          </span>
        </div>
      </div>

      <!-- 2. WHY THIS MATTERS IN MEDICINE & CLINICAL PRACTICE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-left:6px solid #0F766E; border-radius:14px; padding:22px 24px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
          ${window.getNEETIcon("stethoscope", 20, 2, "#0F766E")}
          <h3 style="font-size:16px; font-weight:850; color:#12355B; margin:0; text-transform:uppercase; letter-spacing:0.5px;">
            Clinical & Pharmacological Relevance: Selective Toxicity of Antibiotics
          </h3>
        </div>
        <p style="font-size:14px; line-height:1.65; color:#334155; margin:0 0 12px;">
          When a physician prescribes <strong>Penicillin</strong> or <strong>Amoxicillin</strong> for bacterial strep throat, how does the medicine eradicate billions of bacterial cells inside the human throat without poisoning human mucosal tissue? The answer lies entirely in fundamental cell biology:
        </p>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <strong style="color:#0F766E; font-size:13px; display:block; margin-bottom:4px;">Bacterial Target: Peptidoglycan Cell Wall</strong>
            <p style="font-size:12.5px; color:#475569; margin:0; line-height:1.5;">
              Bacteria maintain high internal osmotic pressure and rely on a rigid peptidoglycan cell wall cross-linked by transpeptidase enzymes. Beta-lactams bind and inhibit these enzymes, causing bacterial osmotic lysis. Human cells have no cell wall or peptidoglycan, so the antibiotic has zero structural target in host tissues.
            </p>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <strong style="color:#0F766E; font-size:13px; display:block; margin-bottom:4px;">Ribosomal Target: 70S vs 80S Subunits</strong>
            <p style="font-size:12.5px; color:#475569; margin:0; line-height:1.5;">
              Macrolides (Azithromycin) and Aminoglycosides bind selectively to the 50S or 30S subunits of bacterial <strong>70S ribosomes</strong>, halting translation. Human cytoplasmic ribosomes are <strong>80S</strong> (40S + 60S), rendering them immune to these therapeutic concentrations.
            </p>
          </div>
        </div>
      </div>

      <!-- 3. HISTORICAL TIMELINE OF CELL DISCOVERY -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <span style="background:#F0FDFA; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          HISTORICAL MILESTONES • NEET HIGH YIELD
        </span>
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:8px 0 16px;">
          The Discovery of the Microscopic World and Formulation of Cell Theory
        </h3>
        
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:12px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">1665 • ROBERT HOOKE</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">Discovery of "Cellulae"</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              Observed thin slices of dead cork tissue under a primitive compound microscope. Coined the Latin term <em>cellulae</em> (small rooms), observing empty cellulosic cell walls devoid of cytoplasm.
            </p>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">1674 • ANTON VAN LEEUWENHOEK</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">First Living Cells Observed</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              Constructed superior single-lens microscopes (magnification up to 300x). First to observe motile living microorganisms ("animalcules"), including bacteria, spirogyra, and human erythrocytes.
            </p>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">1838–1839 • SCHLEIDEN & SCHWANN</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">Classical Cell Theory</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              Matthias Schleiden (German Botanist) established all plant tissues consist of cells. Theodor Schwann (British Zoologist) expanded this to animals and noted that animal cells have a thin outer layer (plasma membrane).
            </p>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">1855 • RUDOLF VIRCHOW</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">Omnis Cellula e Cellula</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              Completed Cell Theory by explaining the origin of new cells: <em>Omnis cellula e cellula</em> ("all living cells arise only from pre-existing cells via division"), decisively disproving spontaneous generation.
            </p>
          </div>
        </div>

        <!-- POSTULATES CALLOUT -->
        <div style="margin-top:16px; background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:12px; padding:16px;">
          <h4 style="font-size:14px; font-weight:850; color:#0F766E; margin:0 0 8px;">The Three Central Postulates of Modern Cell Theory</h4>
          <ol style="margin:0; padding-left:20px; font-size:13px; color:#115E59; line-height:1.6;">
            <li>All living organisms are composed of one or more cells and products of cells.</li>
            <li>The cell is the most fundamental structural and physiological unit of life.</li>
            <li>New cells arise exclusively from the division of pre-existing living cells.</li>
          </ol>
          <div style="margin-top:8px; font-size:12px; color:#0D9488;">
            <strong>Notable Exceptions & Caveats:</strong> Viruses (acellular nucleoprotein complexes lacking autonomous metabolism), mature mammalian Red Blood Cells (lose nucleus and organelles upon maturation), and coenocytic algae/fungi (multinucleated single cytoplasmic masses without cellular partitions).
          </div>
        </div>
      </div>

      <!-- 4. CELLULAR ARCHITECTURES: PROKARYOTE VS EUKARYOTE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 14px;">
          Prokaryotic vs. Eukaryotic Cellular Blueprint
        </h3>
        <p style="font-size:14px; color:#334155; line-height:1.65; margin:0 0 16px;">
          All life on Earth is strictly divided into two fundamental organizational plans based on internal compartmentalization:
        </p>

        <div style="overflow-x:auto;">
          <table style="width:100%; border-collapse:collapse; font-size:13px; text-align:left;">
            <thead>
              <tr style="background:#F1F5F9; border-bottom:2px solid #CBD5E1;">
                <th style="padding:10px 14px; color:#12355B; font-weight:850;">Feature</th>
                <th style="padding:10px 14px; color:#0F766E; font-weight:850;">Prokaryotic Cells (Bacteria, Archaea)</th>
                <th style="padding:10px 14px; color:#1E3A8A; font-weight:850;">Eukaryotic Cells (Protists, Fungi, Plants, Animals)</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom:1px solid #E2E8F0;">
                <td style="padding:10px 14px; font-weight:800; color:#334155;">Nuclear Organization</td>
                <td style="padding:10px 14px; color:#475569;">No nuclear envelope; circular DNA lies naked in the cytoplasm in a region termed the <strong>nucleoid</strong>. No histones in eubacteria.</td>
                <td style="padding:10px 14px; color:#475569;">True double-membrane enclosed <strong>nucleus</strong> with nuclear pores, nucleolus, and linear chromosomes wound around histone proteins.</td>
              </tr>
              <tr style="border-bottom:1px solid #E2E8F0;">
                <td style="padding:10px 14px; font-weight:800; color:#334155;">Membrane-Bound Organelles</td>
                <td style="padding:10px 14px; color:#475569;"><strong>Absent</strong>. No mitochondria, endoplasmic reticulum, Golgi apparatus, chloroplasts, or lysosomes. Specialized plasma membrane invaginations (mesosomes) perform metabolic tasks.</td>
                <td style="padding:10px 14px; color:#475569;"><strong>Present</strong>. Extensive internal compartmentalization: mitochondria, ER, Golgi, lysosomes, peroxisomes, plastids.</td>
              </tr>
              <tr style="border-bottom:1px solid #E2E8F0;">
                <td style="padding:10px 14px; font-weight:800; color:#334155;">Ribosomes</td>
                <td style="padding:10px 14px; color:#475569;"><strong>70S</strong> sedimentation coefficient (comprising 50S large subunit + 30S small subunit).</td>
                <td style="padding:10px 14px; color:#475569;"><strong>80S</strong> in cytoplasm and RER (60S + 40S). (Note: Mitochondria and chloroplasts retain 70S ribosomes due to endosymbiotic ancestry).</td>
              </tr>
              <tr style="border-bottom:1px solid #E2E8F0;">
                <td style="padding:10px 14px; font-weight:800; color:#334155;">Typical Size Range</td>
                <td style="padding:10px 14px; color:#475569;">0.1 to 5.0 µm (e.g. Mycoplasma genitalium = 0.3 µm; E. coli = 1–2 µm).</td>
                <td style="padding:10px 14px; color:#475569;">10 to 100 µm (e.g. human erythrocyte = 7.0 µm diameter; human ovum = ~120 µm; ostrich egg cell = up to 15 cm).</td>
              </tr>
              <tr>
                <td style="padding:10px 14px; font-weight:800; color:#334155;">Cell Division</td>
                <td style="padding:10px 14px; color:#475569;">Binary fission; no spindle apparatus or classic mitotic phases.</td>
                <td style="padding:10px 14px; color:#475569;">Mitosis (somatic duplication) and Meiosis (gametogenesis) with microtubular mitotic spindle apparatus.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 5. INTERACTIVE 1: 3D CELL ARCHITECTURE VIEWER -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
          <div>
            <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
              INTERACTIVE BENCH 1
            </span>
            <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:4px 0 0;">
              Interactive Cell Architecture Explorer
            </h3>
          </div>
          <div style="display:flex; gap:6px;">
            <button type="button" class="btn-m2-cell-toggle active" data-cell="animal" style="padding:6px 14px; font-size:12px; font-weight:850; border-radius:6px; border:1px solid #0F766E; background:#0F766E; color:#ffffff; cursor:pointer;">
              Animal Cell
            </button>
            <button type="button" class="btn-m2-cell-toggle" data-cell="plant" style="padding:6px 14px; font-size:12px; font-weight:850; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">
              Plant Cell
            </button>
            <button type="button" class="btn-m2-cell-toggle" data-cell="bacterium" style="padding:6px 14px; font-size:12px; font-weight:850; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">
              Bacterium
            </button>
          </div>
        </div>

        <p style="font-size:13.5px; color:#475569; margin:0 0 16px;">
          Select a cell type to inspect its structural envelope, internal compartmentalization, and key differentiating organelles. Click any highlighted organelle to view its biochemical role.
        </p>

        <div style="display:grid; grid-template-columns:1.2fr 1fr; gap:20px; align-items:center;">
          <!-- SVG GRAPHIC CELL DISPLAY -->
          <div id="m2-cell-viewer-graphic" style="background:#0F172A; border-radius:14px; padding:18px; min-height:300px; display:flex; align-items:center; justify-content:center;">
            <!-- Rendered dynamically by JS -->
          </div>

          <!-- CELL INSPECTION DETAILS PANEL -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px;">
            <div id="m2-cell-info-title" style="font-size:16px; font-weight:850; color:#12355B; margin-bottom:6px;">
              Animal Cell (Homo sapiens)
            </div>
            <div id="m2-cell-info-badge" style="display:inline-block; font-size:11px; font-weight:800; color:#0F766E; background:#CCFBF1; padding:2px 8px; border-radius:4px; margin-bottom:10px;">
              Eukaryotic • Heterotrophic • Flexible Membrane
            </div>
            <div id="m2-cell-info-desc" style="font-size:13px; color:#334155; line-height:1.6; margin-bottom:14px;">
              Animal cells lack rigid cellulosic cell walls and chloroplasts. They possess flexible plasma membranes with cholesterol, centrioles for spindle organization during mitosis, and hydrolytic lysosomes for intracellular digestion.
            </div>
            
            <div style="border-top:1px solid #E2E8F0; padding-top:10px;">
              <span style="font-size:11.5px; font-weight:800; color:#64748B; text-transform:uppercase;">Clickable Components:</span>
              <div id="m2-cell-component-pills" style="display:flex; flex-wrap:wrap; gap:6px; margin-top:8px;">
                <!-- Populated dynamically -->
              </div>
            </div>

            <div id="m2-organelle-detail-box" style="margin-top:12px; background:#ffffff; border:1.5px solid #0F766E; border-radius:8px; padding:10px 12px; font-size:12.5px; color:#0F766E; display:none;">
              <!-- Selected organelle detail -->
            </div>
          </div>
        </div>
      </div>

      <!-- 6. INTERACTIVE 2: DIGITAL COMPOUND MICROSCOPE SIMULATOR -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
          <div>
            <span style="background:#F0FDFA; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
              INTERACTIVE BENCH 2
            </span>
            <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:4px 0 0;">
              Digital Compound Microscope & Resolution Simulator
            </h3>
          </div>
          <div style="display:flex; gap:6px;">
            <select id="m2-micro-specimen-select" style="padding:6px 12px; font-size:12.5px; font-weight:750; border-radius:6px; border:1px solid #CBD5E1; background:#ffffff; color:#12355B;">
              <option value="onion">Specimen: Onion Epidermal Cells (Plant)</option>
              <option value="cheek">Specimen: Human Buccal Cheek Smear (Animal)</option>
              <option value="bacillus">Specimen: Bacillus subtilis Smear (Bacteria)</option>
            </select>
          </div>
        </div>

        <p style="font-size:13.5px; color:#475569; margin:0 0 16px;">
          Experience practical laboratory microscopy. Switch objective lenses to alter magnification and adjust the fine-focus knob to resolve cellular boundaries, nucleus positions, and sub-cellular granularity.
        </p>

        <div style="display:grid; grid-template-columns:320px 1fr; gap:20px; align-items:center;">
          <!-- MICROSCOPE CIRCULAR FIELD OF VIEW -->
          <div style="display:flex; flex-direction:column; align-items:center;">
            <div style="width:260px; height:260px; border-radius:50%; background:#0B132B; border:8px solid #1E293B; box-shadow:inset 0 0 30px rgba(0,0,0,0.8), 0 6px 24px rgba(0,0,0,0.25); position:relative; overflow:hidden; display:flex; align-items:center; justify-content:center;">
              <div id="m2-microscope-reticle" style="position:absolute; width:100%; height:100%; border-radius:50%; pointer-events:none; background:radial-gradient(circle, transparent 70%, rgba(0,0,0,0.6) 100%); z-index:5;">
                <div style="position:absolute; top:50%; left:0; width:100%; height:1px; background:rgba(255,255,255,0.15);"></div>
                <div style="position:absolute; left:50%; top:0; width:1px; height:100%; background:rgba(255,255,255,0.15);"></div>
              </div>
              <div id="m2-microscope-specimen-view" style="width:100%; height:100%; display:flex; align-items:center; justify-content:center; transition:filter 0.2s ease, transform 0.3s ease;">
                <!-- Specimen vector content inserted dynamically -->
              </div>
            </div>
            <div style="margin-top:10px; font-size:12px; font-weight:800; color:#0F766E;">
              Total Magnification: <span id="m2-total-mag-label">100x (10x Eyepiece × 10x Objective)</span>
            </div>
          </div>

          <!-- CONTROLS PANEL -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px;">
            <div style="margin-bottom:16px;">
              <label style="font-size:12.5px; font-weight:850; color:#12355B; display:block; margin-bottom:6px;">
                Objective Lens Magnification:
              </label>
              <div style="display:flex; gap:8px;">
                <button type="button" class="btn-m2-mag-obj active" data-mag="10" style="padding:6px 12px; font-size:12px; font-weight:800; border-radius:6px; border:1px solid #0F766E; background:#0F766E; color:#ffffff; cursor:pointer;">
                  10x (Low Power)
                </button>
                <button type="button" class="btn-m2-mag-obj" data-mag="40" style="padding:6px 12px; font-size:12px; font-weight:800; border-radius:6px; border:1px solid #CBD5E1; background:#ffffff; color:#334155; cursor:pointer;">
                  40x (High Dry)
                </button>
                <button type="button" class="btn-m2-mag-obj" data-mag="100" style="padding:6px 12px; font-size:12px; font-weight:800; border-radius:6px; border:1px solid #CBD5E1; background:#ffffff; color:#334155; cursor:pointer;">
                  100x (Oil Immersion)
                </button>
              </div>
            </div>

            <div style="margin-bottom:16px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                <label style="font-size:12.5px; font-weight:850; color:#12355B;">Fine Focus Dial (Focal Plane):</label>
                <span id="m2-focus-val-label" style="font-size:12px; font-weight:800; color:#0F766E;">In Focus (100%)</span>
              </div>
              <input type="range" id="m2-focus-slider" min="0" max="100" value="100" style="width:100%; accent-color:#0F766E; cursor:pointer;">
              <div style="display:flex; justify-content:space-between; font-size:11px; color:#94A3B8; margin-top:2px;">
                <span>Blurry (Defocus)</span>
                <span>Crisp Resolution</span>
              </div>
            </div>

            <div id="m2-specimen-histology-notes" style="background:#ffffff; border:1px solid #CBD5E1; border-radius:8px; padding:10px 12px; font-size:12.5px; color:#334155; line-height:1.5;">
              <strong>Microscopic Field Observations (Onion):</strong> Distinct rectangular brick-like cellular mosaic with visible cell walls (cellulose), prominent peripheral cytoplasm, and flattened eccentric nucleus pushed against the wall by a massive central vacuole.
            </div>
          </div>
        </div>
      </div>

      <!-- 7. PLANT VS ANIMAL CELL DETAILED COMPARISON -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 14px;">
          Detailed Structural Divergence: Plant Cells vs Animal Cells
        </h3>
        <p style="font-size:14px; color:#334155; line-height:1.65; margin:0 0 16px;">
          Both are eukaryotic cells sharing core organelles (nucleus, mitochondria, ER, Golgi, peroxisomes), but fundamental evolutionary adaptations to sessile autotrophy vs motile heterotrophy created major differences:
        </p>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
          <div style="background:#F0FDF4; border:1.5px solid #BBF7D0; border-radius:12px; padding:16px;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
              ${window.getNEETIcon("layers", 18, 2, "#16A34A")}
              <h4 style="font-size:15px; font-weight:850; color:#15803D; margin:0;">Plant Cell Specializations</h4>
            </div>
            <ul style="margin:0; padding-left:18px; font-size:13px; color:#166534; line-height:1.6;">
              <li><strong>Rigid Cell Wall:</strong> Primary wall composed of cellulose, hemicellulose, and pectin. Provides mechanical tensile strength to resist hypoosmotic turgor lysis.</li>
              <li><strong>Plastids:</strong> Chloroplasts (chlorophyll-containing sites of photosynthetic carbon fixation), chromoplasts (carotenoid storage), and leucoplasts (starch/lipid storage).</li>
              <li><strong>Large Central Vacuole:</strong> Occupies up to 90% of mature cell volume; bounded by a selectively permeable membrane termed the <strong>tonoplast</strong>.</li>
              <li><strong>Plasmodesmata:</strong> Cytoplasmic channels traversing cell walls that link adjacent plant cells for symplastic intercellular transport.</li>
              <li><strong>Centrioles:</strong> Absent in most higher plants; spindle fibers form directly without centrosomes.</li>
            </ul>
          </div>

          <div style="background:#EFF6FF; border:1.5px solid #BFDBFE; border-radius:12px; padding:16px;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
              ${window.getNEETIcon("activity", 18, 2, "#2563EB")}
              <h4 style="font-size:15px; font-weight:850; color:#1D4ED8; margin:0;">Animal Cell Specializations</h4>
            </div>
            <ul style="margin:0; padding-left:18px; font-size:13px; color:#1E40AF; line-height:1.6;">
              <li><strong>No Cell Wall:</strong> Plasma membrane is the outermost boundary, enriched with cholesterol for membrane fluidity buffering.</li>
              <li><strong>Centrosome with Centrioles:</strong> Pair of perpendicular cylindrical structures made of 9 triplet microtubules (9+0 arrangement), organizing mitotic spindle apparatus.</li>
              <li><strong>Lysosomes:</strong> Abundant acid-hydrolase-filled digestive vesicles active at pH 4.5–5.0 for autophagy and phagocytosis.</li>
              <li><strong>Small Temporary Vacuoles:</strong> Small pinocytic or phagocytic vesicles rather than a permanent turgor-generating central reservoir.</li>
              <li><strong>Extracellular Matrix (ECM):</strong> Dense network of collagen, proteoglycans, and fibronectin providing tissue adhesion and signaling.</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- 8. FIRST-PRINCIPLES WORKED EXAMPLE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <span style="background:#FEF3C7; color:#B45309; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          FIRST-PRINCIPLES WORKED REASONING
        </span>
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:8px 0 12px;">
          Deriving Cell Size Limitations: Why Are Most Cells Microscopic?
        </h3>
        
        <div style="background:#FFFBEB; border:1px solid #FDE68A; border-radius:10px; padding:16px; margin-bottom:14px; font-size:13.5px; color:#92400E; line-height:1.6;">
          <strong>Problem Statement:</strong> An elephant is millions of times heavier than a mouse. Yet the liver cells, red blood cells, and renal epithelial cells of an elephant are roughly the same microscopic size (~10–20 µm) as those of a mouse. Why does organismal growth occur by increasing the total number of cells rather than expanding the volume of individual cells?
        </div>

        <div style="display:flex; flex-direction:column; gap:10px; font-size:13.5px; color:#334155; line-height:1.65;">
          <div style="background:#F8FAFC; border-left:4px solid #0F766E; padding:10px 14px; border-radius:0 8px 8px 0;">
            <strong>Step 1: The Geometry of Scaling (Surface Area to Volume Ratio)</strong><br>
            Consider a spherical cell of radius <em>r</em>. Its surface area is proportional to <em>r</em>² (<em>SA = 4πr²</em>), while its volume is proportional to <em>r</em>³ (<em>V = 4/3 πr³</em>). Therefore, the surface-area-to-volume ratio scales as <strong>SA/V = 3/r</strong>.
          </div>
          <div style="background:#F8FAFC; border-left:4px solid #0F766E; padding:10px 14px; border-radius:0 8px 8px 0;">
            <strong>Step 2: Metabolic Demand vs. Membrane Flux Capacity</strong><br>
            A cell's metabolic demand for oxygen, glucose, and amino acids is strictly proportional to its internal cytoplasmic volume (<em>r</em>³). However, the rate at which nutrients can enter and toxic metabolic wastes (urea, lactic acid, CO2) can exit is strictly limited by the surface area of the plasma membrane (<em>r</em>²).
          </div>
          <div style="background:#F8FAFC; border-left:4px solid #0F766E; padding:10px 14px; border-radius:0 8px 8px 0;">
            <strong>Step 3: The Diffusion Bottleneck and Nuclear Control</strong><br>
            As radius <em>r</em> triples, metabolic volume increases 27-fold while surface area expands only 9-fold. Transport by passive diffusion over intracellular distances scales with <em>distance²</em>. Beyond 20–30 µm, passive diffusion is far too slow to sustain aerobic respiration. Additionally, a single nucleus cannot transcribe mRNA rapidly enough to regulate vast cytoplasmic expanses (the Nucleocytoplasmic Ratio constraint).
          </div>
        </div>
      </div>

      <!-- 9. MISCONCEPTIONS DEBUNKED -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px;">
          Common NEET Misconceptions Debunked
        </h3>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">
          <div style="background:#FEF2F2; border:1px solid #FECACA; border-radius:10px; padding:14px;">
            <div style="display:flex; align-items:center; gap:6px; margin-bottom:6px;">
              ${window.getNEETIcon("alert-triangle", 16, 2, "#DC2626")}
              <strong style="color:#DC2626; font-size:13px;">Misconception 1: "Prokaryotes lack all organelles, so they lack ribosomes."</strong>
            </div>
            <p style="font-size:12.5px; color:#7F1D1D; margin:0; line-height:1.5;">
              <strong>Correction:</strong> Prokaryotes lack <em>membrane-bound</em> organelles (mitochondria, ER, Golgi). Ribosomes are non-membrane-bound ribonucleoprotein complexes present in every living cell on Earth, including all bacteria (70S). Protein synthesis is impossible without ribosomes.
            </p>
          </div>

          <div style="background:#FEF2F2; border:1px solid #FECACA; border-radius:10px; padding:14px;">
            <div style="display:flex; align-items:center; gap:6px; margin-bottom:6px;">
              ${window.getNEETIcon("alert-triangle", 16, 2, "#DC2626")}
              <strong style="color:#DC2626; font-size:13px;">Misconception 2: "Plant cells have chloroplasts instead of mitochondria."</strong>
            </div>
            <p style="font-size:12.5px; color:#7F1D1D; margin:0; line-height:1.5;">
              <strong>Correction:</strong> Plant cells contain <em>both</em> chloroplasts and mitochondria. Chloroplasts synthesize glucose using solar energy during daylight. Mitochondria are mandatory around the clock to oxidize those carbohydrates into ATP to power cellular processes, root water uptake, and nocturnal metabolism.
            </p>
          </div>
        </div>
      </div>

      <!-- 10. MICRO-CHECKS (3 FULLY CLICKABLE CARDS) -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
          <span style="background:#EDE9FE; color:#6D28D9; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
            CONCEPT CHECKS • INSTANT EXPLANATION
          </span>
        </div>
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px;">
          Test Your Conceptual Cell Biology
        </h3>

        <!-- MCQ 1 -->
        <div class="neet-m2-mcq-block neet-m2-mcq-card" data-qid="m2_ch3_q1" data-mcq="1" data-correct="C" style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
          <div style="font-size:13px; font-weight:850; color:#0F766E; margin-bottom:4px;">QUESTION 1 OF 3 • CELL THEORY HISTORY</div>
          <p style="font-size:14px; font-weight:800; color:#12355B; margin:0 0 12px; line-height:1.5;">
            Which scientist provided the vital philosophical and empirical completion of Cell Theory by establishing that all living cells arise strictly from the division of pre-existing cells (<em>Omnis cellula e cellula</em>)?
          </p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="1" data-opt="A" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>A)</strong> Matthias Schleiden
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="1" data-opt="B" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>B)</strong> Anton van Leeuwenhoek
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="1" data-opt="C" data-correct="true" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>C)</strong> Rudolf Virchow (1855)
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="1" data-opt="D" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>D)</strong> Robert Hooke
            </button>
          </div>
          <div class="neet-m2-mcq-feedback neet-m2-mcq-expl" data-mcq="1" style="display:none; margin-top:12px; padding:12px; border-radius:8px; font-size:12.5px; line-height:1.5;"></div>
        </div>

        <!-- MCQ 2 -->
        <div class="neet-m2-mcq-block neet-m2-mcq-card" data-qid="m2_ch3_q2" data-mcq="2" data-correct="B" style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
          <div style="font-size:13px; font-weight:850; color:#0F766E; margin-bottom:4px;">QUESTION 2 OF 3 • ULTRASTRUCTURE</div>
          <p style="font-size:14px; font-weight:800; color:#12355B; margin:0 0 12px; line-height:1.5;">
            A biologist analyzes an unknown unicellular microorganism. Biochemical analysis reveals 70S ribosomes, circular double-stranded DNA without histones, a cell wall containing peptidoglycan, and an absence of endoplasmic reticulum. This organism is classified as:
          </p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="2" data-opt="A" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>A)</strong> A microscopic unicellular plant green alga (Chlorella)
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="2" data-opt="B" data-correct="true" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>B)</strong> A eubacterial prokaryote (e.g., Bacillus or E. coli)
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="2" data-opt="C" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>C)</strong> A unicellular protozoan eukaryote (Amoeba)
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="2" data-opt="D" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>D)</strong> An enveloped retrovirus
            </button>
          </div>
          <div class="neet-m2-mcq-feedback neet-m2-mcq-expl" data-mcq="2" style="display:none; margin-top:12px; padding:12px; border-radius:8px; font-size:12.5px; line-height:1.5;"></div>
        </div>

        <!-- MCQ 3 -->
        <div class="neet-m2-mcq-block neet-m2-mcq-card" data-qid="m2_ch3_q3" data-mcq="3" data-correct="C" style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:18px;">
          <div style="font-size:13px; font-weight:850; color:#0F766E; margin-bottom:4px;">QUESTION 3 OF 3 • COMPARATIVE ORGANELLES</div>
          <p style="font-size:14px; font-weight:800; color:#12355B; margin:0 0 12px; line-height:1.5;">
            Which of the following structures is found in mature terrestrial plant cells but is universally ABSENT in human somatic cells?
          </p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="3" data-opt="A" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>A)</strong> Mitochondria and 80S cytosolic ribosomes
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="3" data-opt="B" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>B)</strong> Endoplasmic reticulum and peroxisomes
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="3" data-opt="C" data-correct="true" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>C)</strong> Cellulose cell wall, chloroplasts, and tonoplast-bound central vacuole
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="3" data-opt="D" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>D)</strong> Plasma membrane and Golgi apparatus
            </button>
          </div>
          <div class="neet-m2-mcq-feedback neet-m2-mcq-expl" data-mcq="3" style="display:none; margin-top:12px; padding:12px; border-radius:8px; font-size:12.5px; line-height:1.5;"></div>
        </div>
      </div>


      <!-- 11. CHAPTER RECAP -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          CHAPTER RECAP
        </span>
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:6px 0 12px;">
          Key Takeaways to Consolidate
        </h3>
        <ul style="margin:0; padding-left:22px; font-size:13.5px; color:#334155; line-height:1.7;">
          <li>Robert Hooke discovered cell walls in cork (1665); Leeuwenhoek observed living microbes (1674); Schleiden & Schwann proposed Cell Theory (1838–39); Virchow added <em>Omnis cellula e cellula</em> (1855).</li>
          <li>Prokaryotes lack membrane-enclosed organelles and have 70S ribosomes with naked circular DNA in the nucleoid. Eukaryotes possess a membrane-bound nucleus and 80S ribosomes.</li>
          <li>Plant cells possess cellulose cell walls, chloroplasts, and large tonoplast-bound central vacuoles; animal cells have centrioles, lysosomes, and lack rigid cell walls.</li>
          <li>Cell sizes are physically constrained by the Surface Area-to-Volume ratio (SA/V decreases as cells grow, bottlenecking membrane transport and diffusion).</li>
          <li>Selective antibiotic toxicity targets bacterial peptidoglycan and 70S ribosomes without harming human eukaryotic structures.</li>
        </ul>
      </div>

      <!-- 12. KEY TERMS GLOSSARY -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:17px; font-weight:850; color:#12355B; margin:0 0 14px;">
          Important Scientific Vocabulary
        </h3>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; font-size:13px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Nucleoid</strong>
            The irregularly-shaped region within a prokaryotic cell containing all or most of the circular genetic material without a bounding membrane.
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Tonoplast</strong>
            The semi-permeable membrane enclosing the large central vacuole in plant cells, actively concentrating ions and solutes against steep gradients.
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Plasmodesmata</strong>
            Microscopic channels through plant cell walls allowing cytoplasmic continuity and biochemical communication between neighboring plant cells.
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Peptidoglycan (Murein)</strong>
            A complex heteropolymer of N-acetylglucosamine (NAG) and N-acetylmuramic acid (NAM) cross-linked by short amino acid chains, forming bacterial cell walls.
          </div>
        </div>
      </div>

      <!-- 13. THINK LIKE A BIOLOGIST -->
      <div style="background:#F0FDFA; border:2px solid #0F766E; border-radius:16px; padding:22px 26px; margin-bottom:28px;">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
          ${window.getNEETIcon("target", 18, 2, "#0F766E")}
          <h4 style="font-size:15px; font-weight:850; color:#0F766E; margin:0; text-transform:uppercase;">
            Think Like a Biologist: Reasoning Challenge
          </h4>
        </div>
        <p style="font-size:13.5px; color:#134E4A; line-height:1.6; margin:0 0 10px;">
          The single-celled marine alga <em>Acetabularia</em> (Mermaid’s wineglass) can grow up to 5–10 cm in length, yet consists of only a single cell with a single nucleus located in its base rhizoid. How does this gigantic cell overcome the standard surface-area-to-volume and nucleocytoplasmic transport limits that restrict other cells to less than 50 µm?
        </p>
        <div style="background:#ffffff; border:1px solid #99F6E4; border-radius:8px; padding:10px 14px; font-size:12.5px; color:#115E59; line-height:1.5;">
          <strong>Scientific Reasoning:</strong> <em>Acetabularia</em> overcomes the limit by having a slender, elongated cylindrical stalk and umbrella cap, maximizing external surface area relative to its volume. Furthermore, the nucleus transcribes stable, long-lived messenger ribonucleoprotein complexes that are actively transported along microtubule motor tracks to the cap, decentralizing protein translation far from the nucleus.
        </div>
      </div>

      <!-- 14. CHAPTER COMPLETION & VERIFICATION -->
      <div style="background:#ffffff; border:2px solid #16A34A; border-radius:16px; padding:24px 28px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px; box-shadow:0 6px 20px rgba(22,163,74,0.1);">
        <div>
          <div style="font-size:11.5px; font-weight:850; color:#16A34A; text-transform:uppercase;">CHAPTER 03 MASTERY STATUS</div>
          <h4 style="font-size:18px; font-weight:900; color:#12355B; margin:2px 0 4px;">
            ${isCompleted ? 'Chapter 03 Verified & Completed ✓' : 'Ready to Complete Chapter 03'}
          </h4>
          <span style="font-size:13px; color:#475569;">
            ${isCompleted ? 'Your progress has been recorded on the server.' : 'Review concepts above and click the button to verify server completion.'}
          </span>
        </div>

        <button type="button" id="btn-complete-neet-m2-ch3" data-chid="${ch.id || 163}" style="background:#16A34A; color:#ffffff; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 14px rgba(22,163,74,0.25);">
          ${window.getNEETIcon("check-circle", 16, 2, "#ffffff")}
          <span>${isCompleted ? 'Completed ✓ (Re-verify)' : 'Verify & Complete Chapter 03'}</span>
        </button>
      </div>

    </div>
  `;
};




// =========================================================================
// NEET FOUNDATION MODULE 2 — CHAPTER 4
// INSIDE THE CELL — ORGANELLES AND THEIR JOBS
// =========================================================================

window.renderNEETM2Chapter4 = function(state, ch, isCompleted, isUnlocked) {
  return `
    <div class="neet-chapter-content-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:20px;">
      
      <!-- 1. CHAPTER HERO & TITLE -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 60%, #12355B 100%); border-radius:20px; padding:32px 36px; color:#ffffff; margin-bottom:28px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.2);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
          <span style="background:rgba(255,255,255,0.18); color:#ffffff; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            NEET FOUNDATION • MODULE 02 • CHAPTER 04
          </span>
          <span style="font-size:12.5px; opacity:0.85; font-weight:750;">
            Estimated Time: 55 mins
          </span>
        </div>

        <h1 style="font-size:28px; font-weight:900; margin:0 0 10px; line-height:1.2;">
          Inside the Cell — Organelles and Their Jobs
        </h1>
        <p style="font-size:15px; line-height:1.7; color:#E8F7F3; margin:0 0 18px; max-width:880px;">
          Enter the intricate microscopic metropolis of the eukaryotic cytoplasm. Uncover how membrane-bound organelles segregate incompatible biochemical reactions, orchestrate macromolecular synthesis and trafficking, and power aerobic metabolism through ancient endosymbionts.
        </p>

        <!-- CORE QUESTION PILL -->
        <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.25); border-radius:10px; padding:12px 18px; display:inline-flex; align-items:center; gap:10px;">
          ${window.getNEETIcon("help-circle", 18, 2, "#A7F3D0")}
          <span style="font-size:13.5px; font-weight:800; color:#A7F3D0;">
            Core Inquiry: How does cellular compartmentalization permit hundreds of mutually destructive biochemical reactions to proceed simultaneously inside a microscopic volume?
          </span>
        </div>
      </div>

      <!-- 2. CLINICAL & PATHOPHYSIOLOGICAL RELEVANCE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-left:6px solid #0F766E; border-radius:14px; padding:22px 24px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
          ${window.getNEETIcon("stethoscope", 20, 2, "#0F766E")}
          <h3 style="font-size:16px; font-weight:850; color:#12355B; margin:0; text-transform:uppercase; letter-spacing:0.5px;">
            Clinical Pathophysiology: Organelle Dysfunction Disorders
          </h3>
        </div>
        <p style="font-size:14px; line-height:1.65; color:#334155; margin:0 0 12px;">
          Organelles are not abstract textbook diagrams; their molecular failures cause severe human genetic syndromes:
        </p>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:14px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <strong style="color:#0F766E; font-size:13px; display:block; margin-bottom:4px;">Tay-Sachs Disease (Lysosomal Defect)</strong>
            <p style="font-size:12.5px; color:#475569; margin:0; line-height:1.5;">
              Deficiency in the lysosomal enzyme <em>Hexosaminidase A</em> prevents the hydrolytic breakdown of GM2 ganglioside lipids. Undigested lipids accumulate toxic swellings inside neuronal lysosomes, causing rapid neurodegeneration, blindness, and death in early childhood.
            </p>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <strong style="color:#0F766E; font-size:13px; display:block; margin-bottom:4px;">Mitochondrial Myopathies (MELAS / MERRF)</strong>
            <p style="font-size:12.5px; color:#475569; margin:0; line-height:1.5;">
              Mutations in maternally-inherited mitochondrial DNA (mtDNA) encoding electron transport complexes impair ATP synthesis. Tissues with the highest energetic demands—cardiac muscle, central nervous system, and skeletal muscle—suffer severe metabolic crisis and lactic acidosis.
            </p>
          </div>
        </div>
      </div>

      <!-- 3. THE ENDOMEMBRANE SYSTEM ARCHITECTURE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <span style="background:#F0FDFA; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          CORE BIOLOGICAL ARCHITECTURE • NEET HIGH YIELD
        </span>
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:8px 0 16px;">
          The Endomembrane System: Coordinated Transport Machinery
        </h3>
        <p style="font-size:14px; color:#334155; line-height:1.65; margin:0 0 16px;">
          The endomembrane system consists of membranes that are either directly physically continuous or linked through vesicle budding and fusion. Peroxisomes, mitochondria, and chloroplasts are <strong>excluded</strong> because their functions are not coordinated with this secretory pipeline.
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(230px, 1fr)); gap:14px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">NUCLEUS & RER</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">Information & Protein Synthesis</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              The nuclear outer membrane is continuous with the <strong>Rough Endoplasmic Reticulum (RER)</strong>. Membrane-bound 80S ribosomes translate nascent polypeptides carrying signal sequences directly into the RER lumen for chaperone-assisted folding.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">SMOOTH ER (SER)</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">Lipids, Detox & Calcium</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              Devoid of ribosomes. Principal site of phospholipid and steroid hormone synthesis (testosterone, estrogen). In hepatocytes, cytochrome P450 enzymes detoxify xenobiotics and drugs. In muscle cells, sarcoplasmic reticulum sequesters Ca²⁺ ions.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">GOLGI APPARATUS</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">Post-Office & Glycosylation</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              Discovered by Camillo Golgi (1898). Stacked flattened cisternae with distinct polarity: vesicles arrive at the convex <em>cis face</em>, undergo progressive glycosylation and phosphorylation across medial cisternae, and bud from the concave <em>trans face</em>.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">LYSOSOMES & VACUOLES</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">Digestion & Osmoregulation</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              Lysosomes contain over 50 acidic hydrolases (optimal pH 4.5–5.0 maintained by active H⁺ vacuolar ATPase pumps). Vacuoles maintain osmotic turgor in plants, or pump excess water in freshwater protists (contractile vacuoles).
            </p>
          </div>
        </div>
      </div>

      <!-- 4. SEMI-AUTONOMOUS ORGANELLES & ENDOSYMBIOSIS -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 14px;">
          The Semi-Autonomous Powerhouses: Mitochondria & Chloroplasts
        </h3>
        <p style="font-size:14px; color:#334155; line-height:1.65; margin:0 0 16px;">
          Mitochondria and chloroplasts are termed <strong>semi-autonomous</strong> because they possess their own genetic machinery, yet depend on the host nucleus for over 90% of their structural proteins:
        </p>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:16px;">
          <div style="background:#FFFBEB; border:1.5px solid #FDE68A; border-radius:12px; padding:16px;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
              ${window.getNEETIcon("zap", 18, 2, "#D97706")}
              <h4 style="font-size:15px; font-weight:850; color:#B45309; margin:0;">Mitochondrion Structure</h4>
            </div>
            <ul style="margin:0; padding-left:18px; font-size:13px; color:#92400E; line-height:1.6;">
              <li><strong>Outer Membrane:</strong> Smooth, contains pore-forming porin protein channels permeable to molecules < 5 kDa.</li>
              <li><strong>Inner Membrane:</strong> Highly folded into inward projections termed <strong>cristae</strong> to maximize surface area for Electron Transport Chain (ETC) complexes and F0-F1 ATP synthase oxysomes.</li>
              <li><strong>Matrix:</strong> Dense gel containing enzymes of the Krebs citric acid cycle, single circular double-stranded DNA molecule, RNA molecules, and 70S ribosomes.</li>
            </ul>
          </div>

          <div style="background:#F0FDF4; border:1.5px solid #BBF7D0; border-radius:12px; padding:16px;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
              ${window.getNEETIcon("sun", 18, 2, "#16A34A")}
              <h4 style="font-size:15px; font-weight:850; color:#15803D; margin:0;">Chloroplast Structure</h4>
            </div>
            <ul style="margin:0; padding-left:18px; font-size:13px; color:#166534; line-height:1.6;">
              <li><strong>Double Envelope:</strong> Inner membrane is selectively permeable, enclosing the semi-fluid ground matrix termed <strong>stroma</strong>.</li>
              <li><strong>Thylakoid System:</strong> Membrane-bound flattened sacs stacked like coins into <strong>grana</strong>, interconnected by stroma lamellae.</li>
              <li><strong>Photosynthetic Machineries:</strong> Thylakoid membranes harbor Photosystems I and II, chlorophyll pigments, and ATP synthase. The stroma contains RuBisCO enzymes for Calvin cycle dark reactions.</li>
            </ul>
          </div>
        </div>

        <!-- ENDOSYMBIOTIC EVIDENCE CALLOUT -->
        <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:10px; padding:14px; font-size:13px; color:#334155; line-height:1.6;">
          <strong style="color:#0F766E;">The Endosymbiotic Theory (Lynn Margulis, 1967):</strong>
          Mitochondria evolved from ancient engulfed aerobic alpha-proteobacteria, while chloroplasts arose from photosynthetic cyanobacteria. 
          <em>Universal Evidence:</em> Both organelles replicate autonomously via binary fission, retain naked circular DNA, possess prokaryotic-type 70S ribosomes (inhibited by chloramphenicol, not cycloheximide), and have a double membrane whose inner lipid composition features cardiolipin (bacterial hallmark).
        </div>
      </div>

      <!-- 5. INTERACTIVE 1: THE CELL CITY ANALOGY MATRIX -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          INTERACTIVE BENCH 1
        </span>
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:4px 0 14px;">
          "The Cell City" Functional Analogy Matrix
        </h3>
        <p style="font-size:13.5px; color:#475569; margin:0 0 16px;">
          Click any civic department of the "Cell Metropolis" to map municipal functions directly to specific subcellular organelles and their microscopic biochemistry.
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:10px; margin-bottom:16px;">
          <button type="button" class="btn-m2-city-org active" data-org="nucleus" style="background:#0F766E; color:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:10px 8px; font-size:12.5px; font-weight:800; cursor:pointer; text-align:center;">
            City Hall & Archives<br><small style="font-size:10.5px; opacity:0.85;">Nucleus</small>
          </button>
          <button type="button" class="btn-m2-city-org" data-org="mitochondria" style="background:#F8FAFC; color:#334155; border:1px solid #CBD5E1; border-radius:8px; padding:10px 8px; font-size:12.5px; font-weight:800; cursor:pointer; text-align:center;">
            Power Generating Station<br><small style="font-size:10.5px; opacity:0.85;">Mitochondria</small>
          </button>
          <button type="button" class="btn-m2-city-org" data-org="rer" style="background:#F8FAFC; color:#334155; border:1px solid #CBD5E1; border-radius:8px; padding:10px 8px; font-size:12.5px; font-weight:800; cursor:pointer; text-align:center;">
            Industrial Assembly Line<br><small style="font-size:10.5px; opacity:0.85;">Rough ER</small>
          </button>
          <button type="button" class="btn-m2-city-org" data-org="golgi" style="background:#F8FAFC; color:#334155; border:1px solid #CBD5E1; border-radius:8px; padding:10px 8px; font-size:12.5px; font-weight:800; cursor:pointer; text-align:center;">
            Postal Sorting Terminal<br><small style="font-size:10.5px; opacity:0.85;">Golgi Apparatus</small>
          </button>
          <button type="button" class="btn-m2-city-org" data-org="lysosome" style="background:#F8FAFC; color:#334155; border:1px solid #CBD5E1; border-radius:8px; padding:10px 8px; font-size:12.5px; font-weight:800; cursor:pointer; text-align:center;">
            Recycling & Waste Plant<br><small style="font-size:10.5px; opacity:0.85;">Lysosomes</small>
          </button>
          <button type="button" class="btn-m2-city-org" data-org="membrane" style="background:#F8FAFC; color:#334155; border:1px solid #CBD5E1; border-radius:8px; padding:10px 8px; font-size:12.5px; font-weight:800; cursor:pointer; text-align:center;">
            Border Checkpoints<br><small style="font-size:10.5px; opacity:0.85;">Cell Membrane</small>
          </button>
        </div>

        <div id="m2-city-detail-panel" style="background:#F8FAFC; border:1.5px solid #0F766E; border-radius:12px; padding:18px;">
          <!-- Populated by JS -->
        </div>
      </div>

      <!-- 6. INTERACTIVE 2: 3D CELL FACTORY SECRETORY PATHWAY -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
          <div>
            <span style="background:#F0FDFA; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
              INTERACTIVE BENCH 2
            </span>
            <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:4px 0 0;">
              The 3D Secretory Protein Pathway: "Deliver Insulin"
            </h3>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <button type="button" id="btn-m2-path-prev" style="padding:6px 14px; font-size:12px; font-weight:800; border-radius:6px; border:1px solid #CBD5E1; background:#ffffff; color:#334155; cursor:pointer;">
              ← Previous Stage
            </button>
            <span id="m2-path-step-counter" style="font-size:12.5px; font-weight:850; color:#0F766E; min-width:90px; text-align:center;">
              Stage 1 of 5
            </span>
            <button type="button" id="btn-m2-path-next" style="padding:6px 14px; font-size:12px; font-weight:800; border-radius:6px; border:none; background:#0F766E; color:#ffffff; cursor:pointer;">
              Next Stage →
            </button>
          </div>
        </div>

        <p style="font-size:13.5px; color:#475569; margin:0 0 16px;">
          Track the journey of an export protein (e.g. human preproinsulin synthesized in pancreatic beta cells) as it journeys through the eukaryotic endomembrane assembly line.
        </p>

        <!-- VISUAL DIAGRAM CANVAS / STAGES -->
        <div style="background:#0F172A; border-radius:14px; padding:20px; color:#ffffff; margin-bottom:16px;">
          <div id="m2-secretory-graphic" style="min-height:220px; display:flex; align-items:center; justify-content:center;">
            <!-- Rendered by JS -->
          </div>
        </div>

        <!-- STAGE EXPLANATION TEXT -->
        <div id="m2-secretory-stage-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:16px;">
          <!-- Rendered by JS -->
        </div>
      </div>

      <!-- 7. CYTOSKELETON AND MOTOR MOLECULES -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 14px;">
          The Cytoskeletal Dynamic Network: Architecture & Transport Motors
        </h3>
        <p style="font-size:14px; color:#334155; line-height:1.65; margin:0 0 16px;">
          The eukaryotic cytoplasm is not an amorphous liquid soup; it is reinforced by an intricate 3D web of filamentous protein polymers that provide mechanical rigidity, drive amoeboid motility, and act as railway tracks for molecular motors:
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:14px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">MICROFILAMENTS (~7 nm)</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">Actin Double Helices</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              Twisted strands of globular G-actin polymerized into F-actin. Concentrated in the cell cortex directly beneath the plasma membrane. Drives cytokinesis cleavage furrow pinching, amoeboid pseudopodia, cytoplasmic streaming (cyclosis), and interacts with <strong>myosin</strong> in muscle contraction.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">INTERMEDIATE FILAMENTS (~8–12 nm)</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">Mechanical Tensile Cables</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              High tensile strength fibrous proteins like <strong>keratin</strong> (epithelial cells), <strong>vimentin</strong>, and <strong>nuclear lamins</strong> that line the inner nuclear envelope. Extremely stable; anchors nucleus in position and prevents cellular rupture under mechanical shear stress.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">MICROTUBULES (~25 nm)</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">Tubulin Hollow Cylinders</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              Hollow cylinders formed from 13 protofilaments of alpha- and beta-tubulin heterodimers. Serve as tracks for ATP-driven motor proteins (<strong>kinesin</strong> for anterograde + transport, <strong>dynein</strong> for retrograde - transport). Form the mitotic spindle apparatus and the core 9+2 axoneme of cilia and flagella.
            </p>
          </div>
        </div>
      </div>

      <!-- 8. FIRST-PRINCIPLES WORKED EXAMPLE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <span style="background:#FEF3C7; color:#B45309; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          FIRST-PRINCIPLES WORKED REASONING
        </span>
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:8px 0 12px;">
          The Thermodynamic Necessity of Mitochondria: Why Prokaryotes Never Evolved Large Complex Bodies
        </h3>
        
        <div style="background:#FFFBEB; border:1px solid #FDE68A; border-radius:10px; padding:16px; margin-bottom:14px; font-size:13.5px; color:#92400E; line-height:1.6;">
          <strong>Bioenergetic Conundrum:</strong> Bacteria have been on Earth for 3.8 billion years with immense genetic diversity, yet remained microscopic single cells. Eukaryotes, originating from a single endosymbiotic event ~1.8 billion years ago, expanded in genome size by orders of magnitude and gave rise to all multicellular plants and animals. What physical thermodynamic barrier restricted bacteria?
        </div>

        <div style="display:flex; flex-direction:column; gap:10px; font-size:13.5px; color:#334155; line-height:1.65;">
          <div style="background:#F8FAFC; border-left:4px solid #0F766E; padding:10px 14px; border-radius:0 8px 8px 0;">
            <strong>Step 1: The Bioenergetic Bottleneck of the Outer Membrane</strong><br>
            A bacterium generates ATP via proton gradients (chemiosmosis) across its outer plasma membrane. If a bacterium increases in volume to accommodate a larger genome with complex regulatory genes, its membrane area increases by radius squared (<em>r</em>²), while cytoplasmic volume increases by radius cubed (<em>r</em>³). Its energy production per gene collapses exponentially.
          </div>
          <div style="background:#F8FAFC; border-left:4px solid #0F766E; padding:10px 14px; border-radius:0 8px 8px 0;">
            <strong>Step 2: The Endosymbiotic Power Multiplication</strong><br>
            Acquisition of mitochondria internalised ATP-generating membranes. A single eukaryotic cell can house thousands of individual mitochondria, each packed with cristae. This expands the respiratory membrane surface area by over 100,000-fold without expanding the outer cell boundary.
          </div>
          <div style="background:#F8FAFC; border-left:4px solid #0F766E; padding:10px 14px; border-radius:0 8px 8px 0;">
            <strong>Step 3: Genomic Liberation for Morphological Complexity</strong><br>
            With mitochondria supplying over 200,000 times more energy per gene than a bacterium could ever muster, eukaryotes possessed the surplus ATP needed to replicate massive genomes, express regulatory introns, and support cell differentiation into specialized tissues.
          </div>
        </div>
      </div>

      <!-- 9. MISCONCEPTIONS DEBUNKED -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px;">
          Common NEET Misconceptions Debunked
        </h3>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">
          <div style="background:#FEF2F2; border:1px solid #FECACA; border-radius:10px; padding:14px;">
            <div style="display:flex; align-items:center; gap:6px; margin-bottom:6px;">
              ${window.getNEETIcon("alert-triangle", 16, 2, "#DC2626")}
              <strong style="color:#DC2626; font-size:13px;">Misconception 1: "All proteins translated on ribosomes enter the Endoplasmic Reticulum."</strong>
            </div>
            <p style="font-size:12.5px; color:#7F1D1D; margin:0; line-height:1.5;">
              <strong>Correction:</strong> Only proteins destined for membrane insertion, lysosomes, or extracellular secretion have an N-terminal hydrophobic signal peptide directing them to the RER. Proteins destined for the cytosol, nucleus, mitochondria, or peroxisomes are translated completely on free cytoplasmic ribosomes.
            </p>
          </div>

          <div style="background:#FEF2F2; border:1px solid #FECACA; border-radius:10px; padding:14px;">
            <div style="display:flex; align-items:center; gap:6px; margin-bottom:6px;">
              ${window.getNEETIcon("alert-triangle", 16, 2, "#DC2626")}
              <strong style="color:#DC2626; font-size:13px;">Misconception 2: "Mitochondria can survive and reproduce independently outside the host cell."</strong>
            </div>
            <p style="font-size:12.5px; color:#7F1D1D; margin:0; line-height:1.5;">
              <strong>Correction:</strong> Despite having their own DNA and 70S ribosomes, mitochondria are only <em>semi-autonomous</em>. Over evolutionary time, the vast majority of original bacterial genes migrated to the host eukaryotic nucleus. Mitochondria cannot survive or replicate outside their host cytoplasm.
            </p>
          </div>
        </div>
      </div>

      <!-- 10. MICRO-CHECKS (3 FULLY CLICKABLE CARDS) -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
          <span style="background:#EDE9FE; color:#6D28D9; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
            CONCEPT CHECKS • INSTANT EXPLANATION
          </span>
        </div>
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px;">
          Test Your Organellar Mastery
        </h3>

        <!-- MCQ 1 -->
        <div class="neet-m2-mcq-block neet-m2-mcq-card" data-qid="m2_ch4_q1" data-mcq="1" data-correct="B" style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
          <div style="font-size:13px; font-weight:850; color:#0F766E; margin-bottom:4px;">QUESTION 1 OF 3 • ENDOMEMBRANE MEMBERSHIP</div>
          <p style="font-size:14px; font-weight:800; color:#12355B; margin:0 0 12px; line-height:1.5;">
            Which of the following groups of cellular compartments constitutes the coordinated eukaryotic <strong>Endomembrane System</strong> recognized in NEET biology?
          </p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="1" data-opt="A" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>A)</strong> Mitochondria, Chloroplasts, Peroxisomes, and Ribosomes
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="1" data-opt="B" data-correct="true" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>B)</strong> Endoplasmic reticulum, Golgi apparatus, Lysosomes, and Vacuoles
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="1" data-opt="C" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>C)</strong> Nucleus, Centrosome, Cytoskeleton, and Plasma membrane
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="1" data-opt="D" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>D)</strong> Mitochondria, Rough ER, Lysosomes, and Peroxisomes
            </button>
          </div>
          <div class="neet-m2-mcq-feedback neet-m2-mcq-expl" data-mcq="1" style="display:none; margin-top:12px; padding:12px; border-radius:8px; font-size:12.5px; line-height:1.5;"></div>
        </div>

        <!-- MCQ 2 -->
        <div class="neet-m2-mcq-block neet-m2-mcq-card" data-qid="m2_ch4_q2" data-mcq="2" data-correct="C" style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
          <div style="font-size:13px; font-weight:850; color:#0F766E; margin-bottom:4px;">QUESTION 2 OF 3 • ORGANELLE BIOCHEMISTRY</div>
          <p style="font-size:14px; font-weight:800; color:#12355B; margin:0 0 12px; line-height:1.5;">
            A drug addict develops significant metabolic tolerance to barbiturate medications, requiring increasingly large doses to achieve sedation. An autopsy liver biopsy reveals marked cellular proliferation of which specific organelle?
          </p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="2" data-opt="A" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>A)</strong> Rough Endoplasmic Reticulum (RER)
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="2" data-opt="B" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>B)</strong> Lysosomes containing acid phosphatases
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="2" data-opt="C" data-correct="true" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>C)</strong> Smooth Endoplasmic Reticulum (SER) with Cytochrome P450 detoxifying enzymes
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="2" data-opt="D" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>D)</strong> Golgi apparatus cis-cisternae
            </button>
          </div>
          <div class="neet-m2-mcq-feedback neet-m2-mcq-expl" data-mcq="2" style="display:none; margin-top:12px; padding:12px; border-radius:8px; font-size:12.5px; line-height:1.5;"></div>
        </div>

        <!-- MCQ 3 -->
        <div class="neet-m2-mcq-block neet-m2-mcq-card" data-qid="m2_ch4_q3" data-mcq="3" data-correct="C" style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:18px;">
          <div style="font-size:13px; font-weight:850; color:#0F766E; margin-bottom:4px;">QUESTION 3 OF 3 • ENDOSYMBIOTIC CHARACTERISTICS</div>
          <p style="font-size:14px; font-weight:800; color:#12355B; margin:0 0 12px; line-height:1.5;">
            Which structural and molecular feature provides direct experimental evidence that mitochondria and chloroplasts originated from ancestral prokaryotic endosymbionts?
          </p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="3" data-opt="A" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>A)</strong> They possess linear chromosomes wound around histone octamers
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="3" data-opt="B" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>B)</strong> Their protein translation is performed exclusively by eukaryotic 80S ribosomes
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="3" data-opt="C" data-correct="true" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>C)</strong> They contain circular double-stranded DNA, 70S ribosomes, and divide by binary fission
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="3" data-opt="D" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>D)</strong> They are directly continuous with the rough endoplasmic reticulum
            </button>
          </div>
          <div class="neet-m2-mcq-feedback neet-m2-mcq-expl" data-mcq="3" style="display:none; margin-top:12px; padding:12px; border-radius:8px; font-size:12.5px; line-height:1.5;"></div>
        </div>
      </div>

      <!-- 11. CHAPTER RECAP -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          CHAPTER RECAP
        </span>
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:6px 0 12px;">
          Key Takeaways to Consolidate
        </h3>
        <ul style="margin:0; padding-left:22px; font-size:13.5px; color:#334155; line-height:1.7;">
          <li>The Endomembrane System consists strictly of the nuclear envelope, RER, SER, Golgi complex, lysosomes, and vacuoles; its activities are coordinated via vesicles.</li>
          <li>RER synthesizes membrane and secretory proteins; SER synthesizes lipids, detoxifies drugs, and stores calcium.</li>
          <li>Mitochondria and chloroplasts are semi-autonomous endosymbionts with circular DNA, 70S ribosomes, and double membranes.</li>
          <li>The cytoskeleton comprises actin microfilaments (7 nm), intermediate filaments (10 nm), and tubulin microtubules (25 nm) for shape, motor transit, and division.</li>
          <li>Lysosomal enzyme deficiencies cause devastating storage diseases (e.g. Tay-Sachs), proving the vital necessity of organellar degradation.</li>
        </ul>
      </div>

      <!-- 12. KEY TERMS GLOSSARY -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:17px; font-weight:850; color:#12355B; margin:0 0 14px;">
          Important Scientific Vocabulary
        </h3>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; font-size:13px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Oxysomes (F0-F1 Particles)</strong>
            Knob-like ATP synthase complexes embedded in the inner mitochondrial cristae membrane driving phosphorylation of ADP to ATP via proton motive force.
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Cis vs Trans Face</strong>
            The convex receiving entrance of the Golgi apparatus facing the ER vs the concave shipping face that discharges secretory vesicles towards the membrane.
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Autophagy</strong>
            Regulated cellular degradation where double-membrane autophagosomes deliver damaged intracellular organelles to lysosomes for enzymatic recycling.
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Axoneme</strong>
            The central core of eukaryotic cilia and flagella composed of an array of 9 outer doublet microtubules surrounding 2 central singlets (9+2 arrangement).
          </div>
        </div>
      </div>

      <!-- 13. THINK LIKE A BIOLOGIST -->
      <div style="background:#F0FDFA; border:2px solid #0F766E; border-radius:16px; padding:22px 26px; margin-bottom:28px;">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
          ${window.getNEETIcon("target", 18, 2, "#0F766E")}
          <h4 style="font-size:15px; font-weight:850; color:#0F766E; margin:0; text-transform:uppercase;">
            Think Like a Biologist: Reasoning Challenge
          </h4>
        </div>
        <p style="font-size:13.5px; color:#134E4A; line-height:1.6; margin:0 0 10px;">
          If an accidental rupture occurs in a single lysosome within a healthy human macrophage, why does the cell NOT immediately digest itself from the inside out and undergo complete necrosis?
        </p>
        <div style="background:#ffffff; border:1px solid #99F6E4; border-radius:8px; padding:10px 14px; font-size:12.5px; color:#115E59; line-height:1.5;">
          <strong>Scientific Reasoning:</strong> Lysosomal acid hydrolases require an acidic environment (pH 4.5–5.0) to function catalytically. The surrounding cytosol is neutral to slightly alkaline (pH ~7.2). If a single lysosome leaks, its enzymes are immediately denatured and inactivated by cytosolic pH buffering, preventing destructive self-digestion. Only widespread simultaneous rupture of many lysosomes overpowers cytosolic buffering.
        </div>
      </div>

      <!-- 14. CHAPTER COMPLETION & VERIFICATION -->
      <div style="background:#ffffff; border:2px solid #16A34A; border-radius:16px; padding:24px 28px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px; box-shadow:0 6px 20px rgba(22,163,74,0.1);">
        <div>
          <div style="font-size:11.5px; font-weight:850; color:#16A34A; text-transform:uppercase;">CHAPTER 04 MASTERY STATUS</div>
          <h4 style="font-size:18px; font-weight:900; color:#12355B; margin:2px 0 4px;">
            ${isCompleted ? 'Chapter 04 Verified & Completed ✓' : 'Ready to Complete Chapter 04'}
          </h4>
          <span style="font-size:13px; color:#475569;">
            ${isCompleted ? 'Your progress has been recorded on the server.' : 'Review concepts above and click the button to verify server completion.'}
          </span>
        </div>

        <button type="button" id="btn-complete-neet-m2-ch4" data-chid="${ch.id || 164}" style="background:#16A34A; color:#ffffff; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 14px rgba(22,163,74,0.25);">
          ${window.getNEETIcon("check-circle", 16, 2, "#ffffff")}
          <span>${isCompleted ? 'Completed ✓ (Re-verify)' : 'Verify & Complete Chapter 04'}</span>
        </button>
      </div>

    </div>
  `;
};




// =========================================================================
// NEET FOUNDATION MODULE 2 — CHAPTER 5
// THE CELL MEMBRANE — MOVEMENT, TRANSPORT AND BALANCE
// =========================================================================

window.renderNEETM2Chapter5 = function(state, ch, isCompleted, isUnlocked) {
  return `
    <div class="neet-chapter-content-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:20px;">
      
      <!-- 1. CHAPTER HERO & TITLE -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 60%, #12355B 100%); border-radius:20px; padding:32px 36px; color:#ffffff; margin-bottom:28px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.2);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
          <span style="background:rgba(255,255,255,0.18); color:#ffffff; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            NEET FOUNDATION • MODULE 02 • CHAPTER 05
          </span>
          <span style="font-size:12.5px; opacity:0.85; font-weight:750;">
            Estimated Time: 55 mins
          </span>
        </div>

        <h1 style="font-size:28px; font-weight:900; margin:0 0 10px; line-height:1.2;">
          The Cell Membrane — Movement, Transport and Balance
        </h1>
        <p style="font-size:15px; line-height:1.7; color:#E8F7F3; margin:0 0 18px; max-width:880px;">
          Explore the master boundary of life. Understand how an ultra-thin 7.5 nm amphipathic lipid bilayer behaves as a two-dimensional fluid, selectively gating molecular traffic, generating bioelectric resting potentials, and preserving internal osmotic equilibrium.
        </p>

        <!-- CORE QUESTION PILL -->
        <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.25); border-radius:10px; padding:12px 18px; display:inline-flex; align-items:center; gap:10px;">
          ${window.getNEETIcon("help-circle", 18, 2, "#A7F3D0")}
          <span style="font-size:13.5px; font-weight:800; color:#A7F3D0;">
            Core Inquiry: How does a non-living lipid layer selectively allow vital polar sugars and amino acids to enter while completely blocking tiny, simple inorganic ions?
          </span>
        </div>
      </div>

      <!-- 2. CLINICAL & PHYSIOLOGICAL RELEVANCE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-left:6px solid #0F766E; border-radius:14px; padding:22px 24px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
          ${window.getNEETIcon("stethoscope", 20, 2, "#0F766E")}
          <h3 style="font-size:16px; font-weight:850; color:#12355B; margin:0; text-transform:uppercase; letter-spacing:0.5px;">
            Clinical Therapeutics: Fluid Resuscitation & Membrane Transporters
          </h3>
        </div>
        <p style="font-size:14px; line-height:1.65; color:#334155; margin:0 0 12px;">
          Understanding membrane transport thermodynamics is essential for clinical medicine and emergency therapeutics:
        </p>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:14px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <strong style="color:#0F766E; font-size:13px; display:block; margin-bottom:4px;">Why Pure Water Kills via Intravenous (IV) Line</strong>
            <p style="font-size:12.5px; color:#475569; margin:0; line-height:1.5;">
              Infusing pure distilled water into a patient’s vein creates a severely <strong>hypotonic</strong> intravascular environment. Water rushes down its osmotic gradient into erythrocytes via aquaporin channels, swelling cells past their membrane elastic limit, causing catastrophic mass <strong>intravascular hemolysis</strong> and death. Hence, hospitals strictly infuse isotonic solutions (0.9% Normal Saline or Ringer's Lactate, ~290 mOsm/L).
            </p>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <strong style="color:#0F766E; font-size:13px; display:block; margin-bottom:4px;">Oral Rehydration Salts (ORS) & Cholera</strong>
            <p style="font-size:12.5px; color:#475569; margin:0; line-height:1.5;">
              In cholera, bacterial enterotoxin locks intestinal chloride channels open, causing massive secretory diarrhea. However, the secondary active <strong>SGLT1 (Na⁺/Glucose symporter)</strong> on enterocytes remains undamaged. Feeding a precise mixture of salt and glucose drives sodium-coupled glucose absorption, dragging water back into circulation and saving millions of pediatric lives worldwide.
            </p>
          </div>
        </div>
      </div>

      <!-- 3. THE FLUID MOSAIC MODEL -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <span style="background:#F0FDFA; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          CORE BIOPHYSICAL MODEL • SINGER & NICOLSON 1972
        </span>
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:8px 0 16px;">
          Architecture of the Plasma Membrane: The Fluid Mosaic Model
        </h3>
        <p style="font-size:14px; color:#334155; line-height:1.65; margin:0 0 16px;">
          Proposed in 1972 by S.J. Singer and Garth L. Nicolson, this universally accepted model describes the membrane as a quasi-fluid sea of amphipathic phospholipids in which globular protein "icebergs" float with lateral mobility:
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">PHOSPHOLIPID BILAYER</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">Amphipathic Barrier</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              Composed of polar hydrophilic phosphate heads pointing outward toward aqueous environments, and non-polar hydrophobic fatty acid hydrocarbon tails tucked inward, creating an impermeable core against polar solutes.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">CHOLESTEROL BUFFER</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">Bidirectional Fluidity Regulator</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              Intercalated between phospholipid fatty acid chains. At high physiological temperatures, it restrains phospholipid movement, decreasing fluidity. At low temperatures, it prevents fatty acid chains from packing into a rigid crystalline gel.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">MEMBRANE PROTEINS</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">Integral vs Peripheral</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              <strong>Integral (intrinsic):</strong> Firmly embedded, spanning the bilayer (transmembrane channels, pumps, receptors).<br>
              <strong>Peripheral (extrinsic):</strong> Loosely bound to the surface via ionic bonds, easily dissociated with salt washes.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">GLYCOCALYX</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">Cell-Surface Identity</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              Oligosaccharide chains covalently bonded to proteins (glycoproteins) or lipids (glycolipids) located strictly on the extracellular monolayer. Serves in cellular recognition, immunological self/non-self defense, and ABO blood grouping.
            </p>
          </div>
        </div>
      </div>

      <!-- 4. MODES OF CELLULAR TRANSPORT -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 14px;">
          Taxonomy of Membrane Transport: Passive vs Active
        </h3>

        <div style="overflow-x:auto;">
          <table style="width:100%; border-collapse:collapse; font-size:13px; text-align:left;">
            <thead>
              <tr style="background:#F1F5F9; border-bottom:2px solid #CBD5E1;">
                <th style="padding:10px 14px; color:#12355B; font-weight:850;">Transport Mechanism</th>
                <th style="padding:10px 14px; color:#0F766E; font-weight:850;">Energy (ATP)</th>
                <th style="padding:10px 14px; color:#12355B; font-weight:850;">Gradient Direction</th>
                <th style="padding:10px 14px; color:#12355B; font-weight:850;">Protein Carrier Required?</th>
                <th style="padding:10px 14px; color:#12355B; font-weight:850;">Classic Biological Example</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom:1px solid #E2E8F0;">
                <td style="padding:10px 14px; font-weight:800; color:#334155;">Simple Diffusion</td>
                <td style="padding:10px 14px; color:#16A34A; font-weight:750;">No ATP</td>
                <td style="padding:10px 14px; color:#475569;">Downhill (High → Low)</td>
                <td style="padding:10px 14px; color:#475569;">No (direct bilayer transit)</td>
                <td style="padding:10px 14px; color:#475569;">Alveolar exchange of O₂ and CO₂; steroid hormones</td>
              </tr>
              <tr style="border-bottom:1px solid #E2E8F0;">
                <td style="padding:10px 14px; font-weight:800; color:#334155;">Facilitated Diffusion</td>
                <td style="padding:10px 14px; color:#16A34A; font-weight:750;">No ATP</td>
                <td style="padding:10px 14px; color:#475569;">Downhill (High → Low)</td>
                <td style="padding:10px 14px; color:#475569;">Yes (Channel / Carrier)</td>
                <td style="padding:10px 14px; color:#475569;">Glucose entry via GLUT1; Aquaporins (water channels)</td>
              </tr>
              <tr style="border-bottom:1px solid #E2E8F0;">
                <td style="padding:10px 14px; font-weight:800; color:#334155;">Primary Active Transport</td>
                <td style="padding:10px 14px; color:#DC2626; font-weight:750;">Direct ATP Hydrolysis</td>
                <td style="padding:10px 14px; color:#475569;">Uphill (Against Gradient)</td>
                <td style="padding:10px 14px; color:#475569;">Yes (ATP-driven Pump)</td>
                <td style="padding:10px 14px; color:#475569;">Na⁺/K⁺ ATPase (3 Na⁺ out, 2 K⁺ in per ATP)</td>
              </tr>
              <tr style="border-bottom:1px solid #E2E8F0;">
                <td style="padding:10px 14px; font-weight:800; color:#334155;">Secondary Active Transport</td>
                <td style="padding:10px 14px; color:#EA580C; font-weight:750;">Indirect (Ion Gradient)</td>
                <td style="padding:10px 14px; color:#475569;">One downhill, one uphill</td>
                <td style="padding:10px 14px; color:#475569;">Yes (Symporter / Antiporter)</td>
                <td style="padding:10px 14px; color:#475569;">SGLT1 (Na⁺-Glucose symporter in renal/gut epithelium)</td>
              </tr>
              <tr>
                <td style="padding:10px 14px; font-weight:800; color:#334155;">Bulk Vesicular Transport</td>
                <td style="padding:10px 14px; color:#DC2626; font-weight:750;">ATP Required</td>
                <td style="padding:10px 14px; color:#475569;">Vesicle fusion/pinching</td>
                <td style="padding:10px 14px; color:#475569;">Clathrin, SNARE proteins</td>
                <td style="padding:10px 14px; color:#475569;">Macrophage phagocytosis of bacteria; Insulin exocytosis</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 5. INTERACTIVE 1: MEMBRANE TRANSPORT SIMULATOR -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
          <div>
            <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
              INTERACTIVE BENCH 1
            </span>
            <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:4px 0 0;">
              Interactive Membrane Transport Simulator
            </h3>
          </div>
          <div style="display:flex; gap:6px;">
            <button type="button" class="btn-m2-trans-mode active" data-mode="simple" style="padding:6px 14px; font-size:12px; font-weight:850; border-radius:6px; border:1px solid #0F766E; background:#0F766E; color:#ffffff; cursor:pointer;">
              Simple Diffusion (O₂/CO₂)
            </button>
            <button type="button" class="btn-m2-trans-mode" data-mode="facilitated" style="padding:6px 14px; font-size:12px; font-weight:850; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">
              Facilitated (GLUT Carrier)
            </button>
            <button type="button" class="btn-m2-trans-mode" data-mode="active" style="padding:6px 14px; font-size:12px; font-weight:850; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">
              Active (Na⁺/K⁺ ATPase Pump)
            </button>
          </div>
        </div>

        <p style="font-size:13.5px; color:#475569; margin:0 0 16px;">
          Observe particle kinetics through the phospholipid bilayer. Switch transport modes to inspect passive downhill movement versus uphill primary ATP-powered pumping.
        </p>

        <div style="background:#0F172A; border-radius:14px; padding:20px; color:#ffffff; margin-bottom:16px;">
          <div id="m2-transport-canvas" style="min-height:240px; display:flex; flex-direction:column; align-items:center; justify-content:center;">
            <!-- Rendered dynamically by JS -->
          </div>
        </div>

        <div id="m2-transport-desc-panel" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:16px;">
          <!-- Dynamically populated -->
        </div>
      </div>

      <!-- 6. INTERACTIVE 2: OSMOSIS & TONICITY CHAMBER -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
          <div>
            <span style="background:#F0FDFA; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
              INTERACTIVE BENCH 2
            </span>
            <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:4px 0 0;">
              Osmosis & Cellular Tonicity Chamber
            </h3>
          </div>
          <div style="display:flex; gap:6px;">
            <button type="button" class="btn-m2-tonicity-toggle active" data-ton="iso" style="padding:6px 14px; font-size:12px; font-weight:850; border-radius:6px; border:1px solid #0F766E; background:#0F766E; color:#ffffff; cursor:pointer;">
              Isotonic Solution (0.9% NaCl)
            </button>
            <button type="button" class="btn-m2-tonicity-toggle" data-ton="hypo" style="padding:6px 14px; font-size:12px; font-weight:850; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">
              Hypotonic Solution (0.1% NaCl / Pure Water)
            </button>
            <button type="button" class="btn-m2-tonicity-toggle" data-ton="hyper" style="padding:6px 14px; font-size:12px; font-weight:850; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">
              Hypertonic Solution (3.0% NaCl)
            </button>
          </div>
        </div>

        <p style="font-size:13.5px; color:#475569; margin:0 0 16px;">
          Submerge human red blood cells and plant parenchyma cells simultaneously into solutions of different osmolarities. Compare animal cell lysis against plant cell wall turgor stabilization.
        </p>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px;">
          <!-- ANIMAL CELL PANEL -->
          <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:18px; text-align:center;">
            <h4 style="font-size:15px; font-weight:850; color:#12355B; margin:0 0 8px;">Human Red Blood Cell (Erythrocyte)</h4>
            <div id="m2-rbc-visual" style="height:160px; display:flex; align-items:center; justify-content:center;">
              <!-- Inserted dynamically -->
            </div>
            <div id="m2-rbc-status" style="font-size:13px; font-weight:800; color:#0F766E; margin-top:10px;">
              Normal Biconcave Disc (Dynamic Equilibrium)
            </div>
          </div>

          <!-- PLANT CELL PANEL -->
          <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:12px; padding:18px; text-align:center;">
            <h4 style="font-size:15px; font-weight:850; color:#12355B; margin:0 0 8px;">Plant Cell with Rigid Cellulose Wall</h4>
            <div id="m2-plant-cell-visual" style="height:160px; display:flex; align-items:center; justify-content:center;">
              <!-- Inserted dynamically -->
            </div>
            <div id="m2-plant-cell-status" style="font-size:13px; font-weight:800; color:#15803D; margin-top:10px;">
              Flaccid (Normal Balance, No Wall Pressure)
            </div>
          </div>
        </div>

        <div id="m2-tonicity-expl" style="margin-top:16px; background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:14px; font-size:13px; color:#115E59; line-height:1.6;">
          <!-- Dynamically updated -->
        </div>
      </div>

      <!-- 7. PRIMARY ACTIVE TRANSPORT: NA+/K+ ATPASE PUMP DEEP DIVE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 14px;">
          The Sodium-Potassium ATPase: The Bioelectric Generator of Animal Cells
        </h3>
        <p style="font-size:14px; color:#334155; line-height:1.65; margin:0 0 16px;">
          Consuming over 30% of total basal metabolic ATP in humans (and up to 70% in the human brain), the <strong>Na⁺/K⁺ ATPase pump</strong> is an electrogenic P-type ATPase enzyme that maintains steep ionic gradients essential for nerve impulses and secondary active transport:
        </p>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:16px;">
            <div style="font-size:12px; font-weight:850; color:#0F766E;">PUMPING STOICHIOMETRY</div>
            <h4 style="font-size:15px; font-weight:850; color:#12355B; margin:4px 0 8px;">3 Na⁺ Out, 2 K⁺ In per 1 ATP</h4>
            <p style="font-size:13px; color:#475569; line-height:1.6; margin:0;">
              For every molecule of ATP hydrolyzed to ADP + Pi:
              <br>• <strong>3 Na⁺ ions</strong> are pumped out of the cell against their steep chemical gradient.
              <br>• <strong>2 K⁺ ions</strong> are pumped into the cytoplasm.
              <br>Because 3 positive charges exit for every 2 entering, the pump is inherently <strong>electrogenic</strong>, creating a net negative electrical charge on the inner face of the plasma membrane (~ -70 mV resting membrane potential).
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:16px;">
            <div style="font-size:12px; font-weight:850; color:#0F766E;">PHYSIOLOGICAL FUNCTIONS</div>
            <h4 style="font-size:15px; font-weight:850; color:#12355B; margin:4px 0 8px;">Three Critical Roles</h4>
            <ul style="margin:0; padding-left:18px; font-size:13px; color:#475569; line-height:1.6;">
              <li><strong>Volume Regulation:</strong> Prevents cellular swelling; by expelling 3 Na⁺ for 2 K⁺, it reduces intracellular osmolar particles, preventing water from over-infiltrating.</li>
              <li><strong>Resting Membrane Potential:</strong> Creates the high intracellular K⁺ and low Na⁺ required for action potentials in neurons and cardiocytes.</li>
              <li><strong>Drives Secondary Transport:</strong> The massive extracellular Na⁺ gradient provides thermodynamic potential energy to cotransport glucose, amino acids, and iodide ions into cells.</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- 8. FIRST-PRINCIPLES WORKED EXAMPLE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <span style="background:#FEF3C7; color:#B45309; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          FIRST-PRINCIPLES WORKED REASONING
        </span>
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:8px 0 12px;">
          The Permeability Paradox: Why Small Hydrated Ions (Na⁺) Cannot Cross Lipid Bilayers Unassisted
        </h3>
        
        <div style="background:#FFFBEB; border:1px solid #FDE68A; border-radius:10px; padding:16px; margin-bottom:14px; font-size:13.5px; color:#92400E; line-height:1.6;">
          <strong>Physical Puzzle:</strong> A molecule of glycerol or oxygen is significantly larger and heavier than a sodium ion (Na⁺, ionic radius 0.095 nm). Yet oxygen and glycerol permeate artificial pure lipid membranes with ease, whereas Na⁺ ions have a membrane permeability that is nearly 10 orders of magnitude lower (practically zero). Why does size fail to predict membrane permeability?
        </div>

        <div style="display:flex; flex-direction:column; gap:10px; font-size:13.5px; color:#334155; line-height:1.65;">
          <div style="background:#F8FAFC; border-left:4px solid #0F766E; padding:10px 14px; border-radius:0 8px 8px 0;">
            <strong>Step 1: The Dielectric Barrier of the Hydrocarbon Core</strong><br>
            The center of a phospholipid bilayer is a hydrocarbon oil with a very low dielectric constant (ε ≈ 2). Aqueous cytosol has a high dielectric constant (ε ≈ 80). Moving any charged particle from high ε to low ε requires overcoming an enormous electrostatic Born energy penalty.
          </div>
          <div style="background:#F8FAFC; border-left:4px solid #0F766E; padding:10px 14px; border-radius:0 8px 8px 0;">
            <strong>Step 2: The Hydration Shell Effect</strong><br>
            In aqueous solution, Na⁺ is not a naked ion; its concentrated charge strongly coordinates 6 water dipoles into a rigid <strong>hydration shell</strong>. Its effective hydrodynamic radius is actually much larger than oxygen or ethanol. Stripping away this hydration shell to traverse the oily core requires over 400 kJ/mol of energy—an insurmountable thermodynamic barrier at body temperature.
          </div>
          <div style="background:#F8FAFC; border-left:4px solid #0F766E; padding:10px 14px; border-radius:0 8px 8px 0;">
            <strong>Step 3: Evolutionary Solution: Specialized Ion Channels</strong><br>
            Because lipid bilayers are intrinsically impermeable to ions, evolution created transmembrane protein ion channels with hydrophilic water-lined selectivity filters that mimic hydration shells, enabling rapid, controlled conductance.
          </div>
        </div>
      </div>

      <!-- 9. MISCONCEPTIONS DEBUNKED -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px;">
          Common NEET Misconceptions Debunked
        </h3>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">
          <div style="background:#FEF2F2; border:1px solid #FECACA; border-radius:10px; padding:14px;">
            <div style="display:flex; align-items:center; gap:6px; margin-bottom:6px;">
              ${window.getNEETIcon("alert-triangle", 16, 2, "#DC2626")}
              <strong style="color:#DC2626; font-size:13px;">Misconception 1: "Facilitated diffusion requires metabolic ATP because it uses a transport protein."</strong>
            </div>
            <p style="font-size:12.5px; color:#7F1D1D; margin:0; line-height:1.5;">
              <strong>Correction:</strong> Facilitated diffusion uses channel or carrier proteins, but requires <em>zero cellular ATP</em>. It is driven purely by the thermal kinetic energy of the solute moving <em>down</em> its own concentration gradient. Only active transport pumping against a gradient consumes metabolic ATP.
            </p>
          </div>

          <div style="background:#FEF2F2; border:1px solid #FECACA; border-radius:10px; padding:14px;">
            <div style="display:flex; align-items:center; gap:6px; margin-bottom:6px;">
              ${window.getNEETIcon("alert-triangle", 16, 2, "#DC2626")}
              <strong style="color:#DC2626; font-size:13px;">Misconception 2: "Water enters cells exclusively through simple lipid bilayer diffusion."</strong>
            </div>
            <p style="font-size:12.5px; color:#7F1D1D; margin:0; line-height:1.5;">
              <strong>Correction:</strong> While small amounts of water can slowly wiggle through lipid gaps, rapid biological water flux across renal collecting ducts and erythrocyte membranes occurs through specialized channel proteins called <strong>aquaporins</strong> (discovered by Nobel Laureate Peter Agre).
            </p>
          </div>
        </div>
      </div>

      <!-- 10. MICRO-CHECKS (3 FULLY CLICKABLE CARDS) -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
          <span style="background:#EDE9FE; color:#6D28D9; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
            CONCEPT CHECKS • INSTANT EXPLANATION
          </span>
        </div>
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px;">
          Test Your Membrane Transport Mastery
        </h3>

        <!-- MCQ 1 -->
        <div class="neet-m2-mcq-block neet-m2-mcq-card" data-qid="m2_ch5_q1" data-mcq="1" data-correct="C" style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
          <div style="font-size:13px; font-weight:850; color:#0F766E; margin-bottom:4px;">QUESTION 1 OF 3 • FLUID MOSAIC BUFFERING</div>
          <p style="font-size:14px; font-weight:800; color:#12355B; margin:0 0 12px; line-height:1.5;">
            In animal cell membranes, what is the precise physiological role of cholesterol molecules embedded between adjacent phospholipid hydrocarbon tails?
          </p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="1" data-opt="A" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>A)</strong> To hydrolyze ATP into ADP during active solute transport
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="1" data-opt="B" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>B)</strong> To serve as antigenic cell-identity markers on the extracellular surface
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="1" data-opt="C" data-correct="true" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>C)</strong> To act as a bidirectional fluidity buffer, dampening excessive fluidity at high temps and preventing crystallization at low temps
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="1" data-opt="D" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>D)</strong> To polymerize into microfilaments supporting the cell cortex
            </button>
          </div>
          <div class="neet-m2-mcq-feedback neet-m2-mcq-expl" data-mcq="1" style="display:none; margin-top:12px; padding:12px; border-radius:8px; font-size:12.5px; line-height:1.5;"></div>
        </div>

        <!-- MCQ 2 -->
        <div class="neet-m2-mcq-block neet-m2-mcq-card" data-qid="m2_ch5_q2" data-mcq="2" data-correct="B" style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
          <div style="font-size:13px; font-weight:850; color:#0F766E; margin-bottom:4px;">QUESTION 2 OF 3 • NA+/K+ PUMP ENERGETICS</div>
          <p style="font-size:14px; font-weight:800; color:#12355B; margin:0 0 12px; line-height:1.5;">
            During each single catalytic cycle of the plasma membrane Na⁺/K⁺ ATPase pump, what exact ion translocation stoichiometry and net electrical movement occurs?
          </p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="2" data-opt="A" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>A)</strong> 2 Na⁺ enter the cell and 3 K⁺ exit; cell interior becomes positive
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="2" data-opt="B" data-correct="true" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>B)</strong> 3 Na⁺ are pumped out and 2 K⁺ are pumped in; net 1 positive charge is expelled, creating an electronegative cell interior
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="2" data-opt="C" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>C)</strong> 3 Na⁺ and 3 K⁺ are moved symmetrically; no net electrical charge is displaced
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="2" data-opt="D" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>D)</strong> 1 Na⁺ exits and 2 K⁺ enter without consuming ATP
            </button>
          </div>
          <div class="neet-m2-mcq-feedback neet-m2-mcq-expl" data-mcq="2" style="display:none; margin-top:12px; padding:12px; border-radius:8px; font-size:12.5px; line-height:1.5;"></div>
        </div>

        <!-- MCQ 3 -->
        <div class="neet-m2-mcq-block neet-m2-mcq-card" data-qid="m2_ch5_q3" data-mcq="3" data-correct="C" style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:18px;">
          <div style="font-size:13px; font-weight:850; color:#0F766E; margin-bottom:4px;">QUESTION 3 OF 3 • PLANT CELL TONICITY</div>
          <p style="font-size:14px; font-weight:800; color:#12355B; margin:0 0 12px; line-height:1.5;">
            When living plant parenchyma cells are transferred into a hypertonic (10% sucrose) solution, what physical sequence of microscopic events occurs?
          </p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="3" data-opt="A" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>A)</strong> The plant cell bursts due to excessive water intake
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="3" data-opt="B" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>B)</strong> The rigid cellulose wall shrinks and shrivels inward to half its original volume
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="3" data-opt="C" data-correct="true" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>C)</strong> Water exosmosis occurs; the protoplast shrinks away from the rigid cell wall, a state called plasmolysis
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="3" data-opt="D" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>D)</strong> Turgor pressure increases dramatically against the cellulose wall
            </button>
          </div>
          <div class="neet-m2-mcq-feedback neet-m2-mcq-expl" data-mcq="3" style="display:none; margin-top:12px; padding:12px; border-radius:8px; font-size:12.5px; line-height:1.5;"></div>
        </div>
      </div>

      <!-- 11. CHAPTER RECAP -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          CHAPTER RECAP
        </span>
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:6px 0 12px;">
          Key Takeaways to Consolidate
        </h3>
        <ul style="margin:0; padding-left:22px; font-size:13.5px; color:#334155; line-height:1.7;">
          <li>Singer & Nicolson’s Fluid Mosaic Model depicts proteins embedded within an amphipathic lipid bilayer buffered by cholesterol.</li>
          <li>Passive transport operates strictly downhill without metabolic ATP expenditure (simple diffusion, channel/carrier facilitated diffusion).</li>
          <li>Aquaporins enable rapid bi-directional osmotic water transport across cell membranes.</li>
          <li>Hypotonic exposure lyses animal erythrocytes, whereas plant cells develop stabilizing mechanical turgor pressure against rigid cellulose walls.</li>
          <li>The electrogenic Na⁺/K⁺ ATPase hydrolyzes 1 ATP to pump 3 Na⁺ out and 2 K⁺ in, maintaining resting membrane potential and energizing secondary symporters.</li>
        </ul>
      </div>

      <!-- 12. KEY TERMS GLOSSARY -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:17px; font-weight:850; color:#12355B; margin:0 0 14px;">
          Important Scientific Vocabulary
        </h3>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; font-size:13px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Plasmolysis</strong>
            The shrinkage of a plant cell protoplast away from its surrounding cellulose cell wall when placed in a hypertonic medium due to water loss by exosmosis.
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Aquaporin</strong>
            A family of integral tetrameric transmembrane channel proteins that selectively conduct water molecules single-file while strictly excluding protons and ions.
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Crenation</strong>
            The notched, wrinkled appearance of animal erythrocytes placed into hypertonic solutions resulting from cytoplasmic water efflux.
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">SGLT1 Symporter</strong>
            A secondary active cotransporter utilizing the downhill influx of 2 Na⁺ ions to drive the uphill uptake of 1 glucose molecule against its concentration gradient into intestinal epithelial cells.
          </div>
        </div>
      </div>

      <!-- 13. THINK LIKE A BIOLOGIST -->
      <div style="background:#F0FDFA; border:2px solid #0F766E; border-radius:16px; padding:22px 26px; margin-bottom:28px;">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
          ${window.getNEETIcon("target", 18, 2, "#0F766E")}
          <h4 style="font-size:15px; font-weight:850; color:#0F766E; margin:0; text-transform:uppercase;">
            Think Like a Biologist: Reasoning Challenge
          </h4>
        </div>
        <p style="font-size:13.5px; color:#134E4A; line-height:1.6; margin:0 0 10px;">
          In arctic teleost fish swimming in sub-zero seawater (-1.8 °C), why do their cell membranes not freeze solid like butter, shutting down ion conduction and enzymatic function?
        </p>
        <div style="background:#ffffff; border:1px solid #99F6E4; border-radius:8px; padding:10px 14px; font-size:12.5px; color:#115E59; line-height:1.5;">
          <strong>Scientific Reasoning:</strong> Arctic poikilotherms homeoviscously adapt their membrane lipid composition. They dramatically increase the proportion of <strong>polyunsaturated fatty acids</strong> (PUFAs with multiple <em>cis</em>-double bonds, creating sharp molecular bends/kinks) and adjust membrane cholesterol. These structural kinks prevent adjacent fatty acid tails from packing closely into crystalline gels, keeping membranes fluid even below 0 °C.
        </div>
      </div>

      <!-- 14. CHAPTER COMPLETION & VERIFICATION -->
      <div style="background:#ffffff; border:2px solid #16A34A; border-radius:16px; padding:24px 28px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px; box-shadow:0 6px 20px rgba(22,163,74,0.1);">
        <div>
          <div style="font-size:11.5px; font-weight:850; color:#16A34A; text-transform:uppercase;">CHAPTER 05 MASTERY STATUS</div>
          <h4 style="font-size:18px; font-weight:900; color:#12355B; margin:2px 0 4px;">
            ${isCompleted ? 'Chapter 05 Verified & Completed ✓' : 'Ready to Complete Chapter 05'}
          </h4>
          <span style="font-size:13px; color:#475569;">
            ${isCompleted ? 'Your progress has been recorded on the server.' : 'Review concepts above and click the button to verify server completion.'}
          </span>
        </div>

        <button type="button" id="btn-complete-neet-m2-ch5" data-chid="${ch.id || 165}" style="background:#16A34A; color:#ffffff; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 14px rgba(22,163,74,0.25);">
          ${window.getNEETIcon("check-circle", 16, 2, "#ffffff")}
          <span>${isCompleted ? 'Completed ✓ (Re-verify)' : 'Verify & Complete Chapter 05'}</span>
        </button>
      </div>

    </div>
  `;
};




// =========================================================================
// NEET FOUNDATION MODULE 2 — CHAPTER 6
// THE CHEMISTRY OF LIFE — BIOMOLECULES AND ENZYMES
// =========================================================================

window.renderNEETM2Chapter6 = function(state, ch, isCompleted, isUnlocked) {
  return `
    <div class="neet-chapter-content-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:20px;">
      
      <!-- 1. CHAPTER HERO & TITLE -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 60%, #12355B 100%); border-radius:20px; padding:32px 36px; color:#ffffff; margin-bottom:28px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.2);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
          <span style="background:rgba(255,255,255,0.18); color:#ffffff; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            NEET FOUNDATION • MODULE 02 • CHAPTER 06
          </span>
          <span style="font-size:12.5px; opacity:0.85; font-weight:750;">
            Estimated Time: 60 mins
          </span>
        </div>

        <h1 style="font-size:28px; font-weight:900; margin:0 0 10px; line-height:1.2;">
          The Chemistry of Life — Biomolecules and Enzymes
        </h1>
        <p style="font-size:15px; line-height:1.7; color:#E8F7F3; margin:0 0 18px; max-width:880px;">
          Unravel the organic chemistry that animates living tissue. Deconstruct the four foundational macromolecular classes—carbohydrates, lipids, proteins, and nucleic acids—and master the catalytic mechanisms and kinetics of cellular enzymes.
        </p>

        <!-- CORE QUESTION PILL -->
        <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.25); border-radius:10px; padding:12px 18px; display:inline-flex; align-items:center; gap:10px;">
          ${window.getNEETIcon("help-circle", 18, 2, "#A7F3D0")}
          <span style="font-size:13.5px; font-weight:800; color:#A7F3D0;">
            Core Inquiry: How do protein enzymes lower activation energy barriers to accelerate biochemical reactions by up to 10¹⁴-fold without being consumed?
          </span>
        </div>
      </div>

      <!-- 2. CLINICAL & PHARMACOLOGICAL RELEVANCE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-left:6px solid #0F766E; border-radius:14px; padding:22px 24px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
          ${window.getNEETIcon("stethoscope", 20, 2, "#0F766E")}
          <h3 style="font-size:16px; font-weight:850; color:#12355B; margin:0; text-transform:uppercase; letter-spacing:0.5px;">
            Clinical Pharmacology: Enzyme Inhibition in Modern Therapeutics
          </h3>
        </div>
        <p style="font-size:14px; line-height:1.65; color:#334155; margin:0 0 12px;">
          Over half of all human prescription drugs function as competitive or non-competitive enzyme inhibitors:
        </p>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:14px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <strong style="color:#0F766E; font-size:13px; display:block; margin-bottom:4px;">Allopurinol in Gout Arthropathy</strong>
            <p style="font-size:12.5px; color:#475569; margin:0; line-height:1.5;">
              Gout is caused by hyperuricemia and sodium urate needle crystal deposition in joints. Allopurinol acts as a structural analog to hypoxanthine, competitively inhibiting <strong>Xanthine Oxidase</strong>. This blocks uric acid synthesis, redirecting purine degradation into highly soluble hypoxanthine and xanthine that are easily excreted by the kidneys.
            </p>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <strong style="color:#0F766E; font-size:13px; display:block; margin-bottom:4px;">Statins & Cardiovascular Disease</strong>
            <p style="font-size:12.5px; color:#475569; margin:0; line-height:1.5;">
              Atorvastatin and Rosuvastatin are reversible competitive inhibitors of <strong>HMG-CoA Reductase</strong>, the rate-limiting enzyme in hepatic cholesterol biosynthesis. By lowering internal hepatocyte cholesterol, they trigger upregulation of cell-surface LDL receptors, clearing atherogenic LDL from systemic circulation.
            </p>
          </div>
        </div>
      </div>

      <!-- 3. THE FOUR MACROMOLECULAR PILLARS -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <span style="background:#F0FDFA; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          MACROMOLECULAR ARCHITECTURE • NEET HIGH YIELD
        </span>
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:8px 0 16px;">
          The Four Foundational Biomolecules of Life
        </h3>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">CARBOHYDRATES</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">Sugars & Polysaccharides</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              Formed of monosaccharides linked by <strong>glycosidic bonds</strong> formed via dehydration synthesis.
              <br>• <strong>Starch:</strong> Plant energy storage (amylose α-1,4 + branched amylopectin α-1,6).
              <br>• <strong>Glycogen:</strong> Animal liver/muscle storage (highly branched α-1,4 and α-1,6).
              <br>• <strong>Cellulose:</strong> Structural wall (linear β-1,4 unbranched chains forming fibrils).
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">LIPIDS</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">Fats, Waxes & Steroids</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              Hydrophobic organic molecules soluble in non-polar solvents.
              <br>• <strong>Triglycerides:</strong> 1 glycerol + 3 fatty acids linked by <strong>ester bonds</strong>.
              <br>• <strong>Phospholipids:</strong> Amphipathic bilayer components with choline, phosphate, and 2 fatty acids.
              <br>• <strong>Sterols:</strong> 4 fused hydrocarbon rings (cholesterol, testosterone, cortisol).
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">PROTEINS</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">Polypeptide Chains</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              Heteropolymers of 20 standard L-alpha-amino acids joined by covalent <strong>peptide bonds (-CONH-)</strong>.
              <br>• <strong>Primary:</strong> Linear amino acid sequence.
              <br>• <strong>Secondary:</strong> α-helices & β-sheets (backbone H-bonds).
              <br>• <strong>Tertiary:</strong> 3D globular fold (disulfide, ionic, hydrophobic).
              <br>• <strong>Quaternary:</strong> Multi-subunit complex (Hemoglobin α2β2).
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">NUCLEIC ACIDS</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">DNA & RNA Polynucleotides</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              Nucleotide monomers consisting of nitrogenous base (Purines: A, G; Pyrimidines: C, T, U) + pentose sugar + phosphate group.
              <br>Linked by <strong>3'–5' phosphodiester bonds</strong>. Antiparallel double helix stabilized by Watson-Crick hydrogen bonding (A=T with 2 H-bonds, G≡C with 3 H-bonds).
            </p>
          </div>
        </div>
      </div>

      <!-- 4. ENZYME CATALYSIS & KINETICS -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 14px;">
          Enzymes: Biological Catalysts and Activation Energy (Ea)
        </h3>
        <p style="font-size:14px; color:#334155; line-height:1.65; margin:0 0 16px;">
          Enzymes are predominantly catalytic proteins (with rare catalytic RNAs termed ribozymes). They accelerate chemical reactions by binding substrates at their three-dimensional <strong>active sites</strong>, stabilizing the unstable high-energy <strong>transition state</strong>, thereby lowering the activation energy barrier (<em>Ea</em>):
        </p>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:16px;">
          <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:12px; padding:16px;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
              ${window.getNEETIcon("zap", 18, 2, "#0F766E")}
              <h4 style="font-size:15px; font-weight:850; color:#0F766E; margin:0;">Catalytic Characteristics</h4>
            </div>
            <ul style="margin:0; padding-left:18px; font-size:13px; color:#115E59; line-height:1.6;">
              <li><strong>High Specificity:</strong> Substrate fits precisely into the active site via induced fit conformational adjustments (Daniel Koshland).</li>
              <li><strong>Thermodynamic Invariance:</strong> Enzymes lower <em>Ea</em>, but do <strong>NOT</strong> change overall Gibbs free energy change (ΔG), equilibrium constant (Keq), or reaction direction.</li>
              <li><strong>Turnover Number (kcat):</strong> Number of substrate molecules converted to product per second (e.g. <em>Carbonic Anhydrase</em> hydrates 600,000 CO2 molecules/second!).</li>
            </ul>
          </div>

          <div style="background:#FFFBEB; border:1.5px solid #FDE68A; border-radius:12px; padding:16px;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
              ${window.getNEETIcon("sliders", 18, 2, "#D97706")}
              <h4 style="font-size:15px; font-weight:850; color:#B45309; margin:0;">Michaelis-Menten Parameters</h4>
            </div>
            <ul style="margin:0; padding-left:18px; font-size:13px; color:#92400E; line-height:1.6;">
              <li><strong>Vmax (Maximal Velocity):</strong> Theoretical maximum rate when all enzyme active sites are completely saturated with substrate.</li>
              <li><strong>Km (Michaelis Constant):</strong> Substrate concentration [S] at which reaction velocity is exactly half of Vmax (Vmax / 2).</li>
              <li><strong>Enzyme Affinity:</strong> Km is inversely related to substrate affinity (a low Km indicates high enzyme-substrate affinity, requiring very little substrate to achieve half-saturation).</li>
            </ul>
          </div>
        </div>

        <!-- INHIBITION COMPARISON TABLE -->
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
          <h4 style="font-size:14px; font-weight:850; color:#12355B; margin:0 0 8px;">Competitive vs Non-Competitive Inhibition Matrix</h4>
          <table style="width:100%; border-collapse:collapse; font-size:12.5px;">
            <thead>
              <tr style="background:#E2E8F0; text-align:left;">
                <th style="padding:6px 10px; color:#12355B;">Inhibition Mode</th>
                <th style="padding:6px 10px; color:#12355B;">Binding Site</th>
                <th style="padding:6px 10px; color:#0F766E;">Effect on Vmax</th>
                <th style="padding:6px 10px; color:#0F766E;">Effect on Km</th>
                <th style="padding:6px 10px; color:#12355B;">Classic NEET Example</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom:1px solid #CBD5E1;">
                <td style="padding:6px 10px; font-weight:800;">Competitive</td>
                <td style="padding:6px 10px;">Directly competes for the catalytic <strong>Active Site</strong></td>
                <td style="padding:6px 10px; font-weight:750; color:#16A34A;">Unchanged (overcome by high [S])</td>
                <td style="padding:6px 10px; font-weight:750; color:#DC2626;">Increases (apparent affinity drops)</td>
                <td style="padding:6px 10px;">Malonate competing with succinate for <em>Succinate Dehydrogenase</em></td>
              </tr>
              <tr>
                <td style="padding:6px 10px; font-weight:800;">Non-Competitive</td>
                <td style="padding:6px 10px;">Binds distinct regulatory <strong>Allosteric Site</strong></td>
                <td style="padding:6px 10px; font-weight:750; color:#DC2626;">Decreased (catalytic turnover disabled)</td>
                <td style="padding:6px 10px; font-weight:750; color:#16A34A;">Unchanged (substrate binding unaffected)</td>
                <td style="padding:6px 10px;">Cyanide poisoning <em>Cytochrome c Oxidase</em></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 5. INTERACTIVE 1: 3D MACROMOLECULE LAB -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
          <div>
            <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
              INTERACTIVE BENCH 1
            </span>
            <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:4px 0 0;">
              3D Macromolecule Lab & Chemical Bond Inspector
            </h3>
          </div>
          <div style="display:flex; gap:6px;">
            <button type="button" class="btn-m2-macro-toggle active" data-macro="carb" style="padding:6px 14px; font-size:12px; font-weight:850; border-radius:6px; border:1px solid #0F766E; background:#0F766E; color:#ffffff; cursor:pointer;">
              Carbohydrate (Maltose α-1,4)
            </button>
            <button type="button" class="btn-m2-macro-toggle" data-macro="lipid" style="padding:6px 14px; font-size:12px; font-weight:850; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">
              Lipid (Triglyceride)
            </button>
            <button type="button" class="btn-m2-macro-toggle" data-macro="protein" style="padding:6px 14px; font-size:12px; font-weight:850; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">
              Protein (Tripeptide)
            </button>
            <button type="button" class="btn-m2-macro-toggle" data-macro="dna" style="padding:6px 14px; font-size:12px; font-weight:850; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">
              Nucleic Acid (DNA Base Pair)
            </button>
          </div>
        </div>

        <p style="font-size:13.5px; color:#475569; margin:0 0 16px;">
          Inspect the covalent chemical bonds linking monomers into biological macromolecules. Click components to view bond formation through condensation dehydration reactions.
        </p>

        <div style="display:grid; grid-template-columns:1.2fr 1fr; gap:20px; align-items:center;">
          <div id="m2-macro-graphic-box" style="background:#0F172A; border-radius:14px; padding:18px; min-height:260px; display:flex; align-items:center; justify-content:center;">
            <!-- Rendered by JS -->
          </div>

          <div id="m2-macro-info-panel" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px;">
            <!-- Populated by JS -->
          </div>
        </div>
      </div>

      <!-- 6. INTERACTIVE 2: REAL-TIME ENZYME KINETICS SIMULATOR -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
          <div>
            <span style="background:#F0FDFA; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
              INTERACTIVE BENCH 2
            </span>
            <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:4px 0 0;">
              Real-Time Enzyme Kinetics & Catalysis Simulator
            </h3>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <label style="font-size:12px; font-weight:800; color:#12355B;">Competitive Inhibitor:</label>
            <input type="checkbox" id="m2-enzyme-inhibitor-toggle" style="width:18px; height:18px; accent-color:#DC2626; cursor:pointer;">
          </div>
        </div>

        <p style="font-size:13.5px; color:#475569; margin:0 0 16px;">
          Manipulate temperature and pH to observe how active site tertiary geometry changes, altering substrate binding kinetics and product formation velocity.
        </p>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px;">
          <!-- CONTROLS & GAUGES -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px;">
            <div style="margin-bottom:16px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                <label style="font-size:12.5px; font-weight:850; color:#12355B;">Incubation Temperature:</label>
                <span id="m2-temp-val-label" style="font-size:12.5px; font-weight:850; color:#0F766E;">37 °C (Physiological Optimum)</span>
              </div>
              <input type="range" id="m2-temp-slider" min="0" max="80" value="37" style="width:100%; accent-color:#0F766E; cursor:pointer;">
              <div style="display:flex; justify-content:space-between; font-size:11px; color:#94A3B8; margin-top:2px;">
                <span>0 °C (Inactivated)</span>
                <span>37 °C (Optimum)</span>
                <span>80 °C (Denatured)</span>
              </div>
            </div>

            <div style="margin-bottom:16px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                <label style="font-size:12.5px; font-weight:850; color:#12355B;">Buffer pH:</label>
                <span id="m2-ph-val-label" style="font-size:12.5px; font-weight:850; color:#0F766E;">pH 7.4 (Neutral)</span>
              </div>
              <input type="range" id="m2-ph-slider" min="1" max="14" step="0.1" value="7.4" style="width:100%; accent-color:#0F766E; cursor:pointer;">
              <div style="display:flex; justify-content:space-between; font-size:11px; color:#94A3B8; margin-top:2px;">
                <span>pH 1.5 (Pepsin)</span>
                <span>pH 7.4 (Neutral)</span>
                <span>pH 8.5 (Trypsin)</span>
              </div>
            </div>

            <div style="background:#ffffff; border:1px solid #CBD5E1; border-radius:8px; padding:12px; font-size:12.5px; color:#334155; line-height:1.5;">
              <div style="font-weight:850; color:#12355B; margin-bottom:4px;">Active Site Tertiary Status:</div>
              <div id="m2-active-site-status" style="color:#0F766E; font-weight:800;">
                Optimal Catalytic Conformation (100% Catalytic Velocity)
              </div>
            </div>
          </div>

          <!-- KINETIC RATE OUTPUT GRAPHIC -->
          <div style="background:#0F172A; border-radius:12px; padding:18px; color:#ffffff; display:flex; flex-direction:column; justify-content:center; align-items:center;">
            <div style="font-size:11px; font-weight:800; color:#94A3B8; text-transform:uppercase; margin-bottom:8px;">Live Reaction Velocity (V)</div>
            <div id="m2-velocity-gauge" style="font-size:36px; font-weight:900; color:#34D399; margin-bottom:4px;">
              100% Vmax
            </div>
            <div id="m2-inhibition-tag" style="font-size:12px; color:#F87171; display:none; font-weight:750;">
              Competitive Inhibitor Occupying 50% Active Sites
            </div>
            <div style="width:100%; height:10px; background:rgba(255,255,255,0.15); border-radius:5px; overflow:hidden; margin-top:14px;">
              <div id="m2-velocity-bar" style="height:100%; width:100%; background:#10B981; transition:width 0.2s ease, background 0.2s ease;"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- 7. PROTEIN CONFORMATION & DENATURATION -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 14px;">
          Protein Conformation and the Molecular Basis of Denaturation
        </h3>
        <p style="font-size:14px; color:#334155; line-height:1.65; margin:0 0 16px;">
          The biological function of a protein depends strictly on its unique three-dimensional conformation. When a protein is exposed to extreme temperatures, heavy metals, or drastic pH shifts:
        </p>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
          <div style="background:#FEF2F2; border:1.5px solid #FECACA; border-radius:12px; padding:16px;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
              ${window.getNEETIcon("alert-triangle", 18, 2, "#DC2626")}
              <h4 style="font-size:15px; font-weight:850; color:#B91C1C; margin:0;">What Denaturation Destroys</h4>
            </div>
            <ul style="margin:0; padding-left:18px; font-size:13px; color:#7F1D1D; line-height:1.6;">
              <li><strong>Secondary Structure:</strong> Disrupts regular hydrogen bonding holding α-helices and β-pleated sheets.</li>
              <li><strong>Tertiary & Quaternary Structure:</strong> Unravels delicate hydrophobic interactions, ionic salt bridges, and disulfide bonds holding active sites in catalytic orientation.</li>
              <li><strong>Biological Activity:</strong> Enzymatic catalysis or receptor binding capability drops to zero irreversibly.</li>
            </ul>
          </div>

          <div style="background:#F0FDF4; border:1.5px solid #BBF7D0; border-radius:12px; padding:16px;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
              ${window.getNEETIcon("check-circle", 18, 2, "#16A34A")}
              <h4 style="font-size:15px; font-weight:850; color:#15803D; margin:0;">What Denaturation Preserves</h4>
            </div>
            <ul style="margin:0; padding-left:18px; font-size:13px; color:#166534; line-height:1.6;">
              <li><strong>Primary Structure Unbroken:</strong> Covalent peptide bonds (-CONH-) between adjacent amino acids remain completely intact.</li>
              <li><strong>Polypeptide Sequence:</strong> The linear order of amino acids is preserved unless strong concentrated acids or proteolytic enzymes (pepsin, trypsin) are added to hydrolyze peptide bonds.</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- 8. FIRST-PRINCIPLES WORKED EXAMPLE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <span style="background:#FEF3C7; color:#B45309; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          FIRST-PRINCIPLES WORKED REASONING
        </span>
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:8px 0 12px;">
          Distinguishing Competitive from Non-Competitive Inhibition by Kinetic Titration
        </h3>
        
        <div style="background:#FFFBEB; border:1px solid #FDE68A; border-radius:10px; padding:16px; margin-bottom:14px; font-size:13.5px; color:#92400E; line-height:1.6;">
          <strong>Experimental Challenge:</strong> A biochemist tests an experimental cardiac drug that inhibits <em>Angiotensin Converting Enzyme (ACE)</em>. In the presence of fixed drug concentration, increasing the substrate concentration to extraordinarily high levels completely restores the maximum reaction velocity to 100% of the uninhibited control. What is the inhibition mechanism?
        </div>

        <div style="display:flex; flex-direction:column; gap:10px; font-size:13.5px; color:#334155; line-height:1.65;">
          <div style="background:#F8FAFC; border-left:4px solid #0F766E; padding:10px 14px; border-radius:0 8px 8px 0;">
            <strong>Step 1: The Law of Mass Action at the Active Site</strong><br>
            A competitive inhibitor binds reversibly to the exact same active site that the substrate seeks to occupy. The fraction of enzyme bound to inhibitor vs substrate is governed by the relative concentrations of inhibitor ([I]) and substrate ([S]).
          </div>
          <div style="background:#F8FAFC; border-left:4px solid #0F766E; padding:10px 14px; border-radius:0 8px 8px 0;">
            <strong>Step 2: Substrate Out-Competition Restores Vmax</strong><br>
            When [S] is elevated to immense concentrations ([S] >> [I]), the probability of a substrate colliding with an empty active site approaches 100%. The inhibitor is competitively displaced from the active site population, allowing the enzyme to operate at its full catalytic ceiling (<em>Vmax remains unchanged</em>).
          </div>
          <div style="background:#F8FAFC; border-left:4px solid #0F766E; padding:10px 14px; border-radius:0 8px 8px 0;">
            <strong>Step 3: Conclusion: Classic Competitive Inhibition</strong><br>
            Because Vmax is fully restored at high [S], but requires a higher [S] to reach half-maximal velocity (increased Km), the drug is definitively proven to be a <strong>reversible competitive inhibitor</strong>. (In non-competitive inhibition, Vmax can never be restored regardless of how much substrate is added).
          </div>
        </div>
      </div>

      <!-- 9. MISCONCEPTIONS DEBUNKED -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px;">
          Common NEET Misconceptions Debunked
        </h3>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">
          <div style="background:#FEF2F2; border:1px solid #FECACA; border-radius:10px; padding:14px;">
            <div style="display:flex; align-items:center; gap:6px; margin-bottom:6px;">
              ${window.getNEETIcon("alert-triangle", 16, 2, "#DC2626")}
              <strong style="color:#DC2626; font-size:13px;">Misconception 1: "Enzymes supply chemical energy to make endergonic reactions proceed."</strong>
            </div>
            <p style="font-size:12.5px; color:#7F1D1D; margin:0; line-height:1.5;">
              <strong>Correction:</strong> Enzymes supply zero energy. They only lower the kinetic activation energy hill (Ea). If a reaction is non-spontaneous (positive ΔG), an enzyme cannot make it go forward unless it is enzymatically coupled with an exergonic reaction like ATP hydrolysis.
            </p>
          </div>

          <div style="background:#FEF2F2; border:1px solid #FECACA; border-radius:10px; padding:14px;">
            <div style="display:flex; align-items:center; gap:6px; margin-bottom:6px;">
              ${window.getNEETIcon("alert-triangle", 16, 2, "#DC2626")}
              <strong style="color:#DC2626; font-size:13px;">Misconception 2: "Boiling an egg hydrolyzes the albumin protein into free amino acids."</strong>
            </div>
            <p style="font-size:12.5px; color:#7F1D1D; margin:0; line-height:1.5;">
              <strong>Correction:</strong> Boiling heat breaks weak secondary and tertiary hydrogen bonds, causing the protein chains to unfold and irreversibly coagulate. Covalent peptide bonds are unaffected by 100 °C boiling; only gastrointestinal protease enzymes break peptide bonds into free amino acids.
            </p>
          </div>
        </div>
      </div>

      <!-- 10. MICRO-CHECKS (3 FULLY CLICKABLE CARDS) -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
          <span style="background:#EDE9FE; color:#6D28D9; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
            CONCEPT CHECKS • INSTANT EXPLANATION
          </span>
        </div>
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px;">
          Test Your Biomolecules & Enzyme Mastery
        </h3>

        <!-- MCQ 1 -->
        <div class="neet-m2-mcq-block neet-m2-mcq-card" data-qid="m2_ch6_q1" data-mcq="1" data-correct="C" style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
          <div style="font-size:13px; font-weight:850; color:#0F766E; margin-bottom:4px;">QUESTION 1 OF 3 • ENZYMATIC THERMODYNAMICS</div>
          <p style="font-size:14px; font-weight:800; color:#12355B; margin:0 0 12px; line-height:1.5;">
            Which thermodynamic property of a biochemical reaction is altered by the addition of a specific catalytic enzyme?
          </p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="1" data-opt="A" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>A)</strong> The overall Gibbs free energy change (ΔG) of the reaction
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="1" data-opt="B" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>B)</strong> The chemical equilibrium constant (Keq)
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="1" data-opt="C" data-correct="true" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>C)</strong> The activation energy (Ea) required to reach the transition state
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="1" data-opt="D" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>D)</strong> The standard enthalpy of reaction (ΔH)
            </button>
          </div>
          <div class="neet-m2-mcq-feedback neet-m2-mcq-expl" data-mcq="1" style="display:none; margin-top:12px; padding:12px; border-radius:8px; font-size:12.5px; line-height:1.5;"></div>
        </div>

        <!-- MCQ 2 -->
        <div class="neet-m2-mcq-block neet-m2-mcq-card" data-qid="m2_ch6_q2" data-mcq="2" data-correct="B" style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
          <div style="font-size:13px; font-weight:850; color:#0F766E; margin-bottom:4px;">QUESTION 2 OF 3 • COMPETITIVE INHIBITION KINETICS</div>
          <p style="font-size:14px; font-weight:800; color:#12355B; margin:0 0 12px; line-height:1.5;">
            In the presence of a reversible competitive inhibitor such as malonate acting on succinate dehydrogenase, what happens to the kinetic parameters Vmax and Km?
          </p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="2" data-opt="A" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>A)</strong> Both Vmax and Km decrease proportionally
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="2" data-opt="B" data-correct="true" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>B)</strong> Vmax remains unchanged, while apparent Km increases
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="2" data-opt="C" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>C)</strong> Vmax decreases, while Km remains unchanged
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="2" data-opt="D" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>D)</strong> Both Vmax and Km remain completely unchanged
            </button>
          </div>
          <div class="neet-m2-mcq-feedback neet-m2-mcq-expl" data-mcq="2" style="display:none; margin-top:12px; padding:12px; border-radius:8px; font-size:12.5px; line-height:1.5;"></div>
        </div>

        <!-- MCQ 3 -->
        <div class="neet-m2-mcq-block neet-m2-mcq-card" data-qid="m2_ch6_q3" data-mcq="3" data-correct="D" style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:18px;">
          <div style="font-size:13px; font-weight:850; color:#0F766E; margin-bottom:4px;">QUESTION 3 OF 3 • PROTEIN DENATURATION</div>
          <p style="font-size:14px; font-weight:800; color:#12355B; margin:0 0 12px; line-height:1.5;">
            When a functional globular enzyme undergoes thermal denaturation at 75 °C, which level of its structural hierarchy remains completely intact?
          </p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="3" data-opt="A" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>A)</strong> Quaternary subunit geometry
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="3" data-opt="B" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>B)</strong> Tertiary globular active site conformation
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="3" data-opt="C" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>C)</strong> Secondary α-helices and β-pleated sheets
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="3" data-opt="D" data-correct="true" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>D)</strong> Primary structure (covalent peptide bonds between amino acids)
            </button>
          </div>
          <div class="neet-m2-mcq-feedback neet-m2-mcq-expl" data-mcq="3" style="display:none; margin-top:12px; padding:12px; border-radius:8px; font-size:12.5px; line-height:1.5;"></div>
        </div>
      </div>

      <!-- 11. CHAPTER RECAP -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          CHAPTER RECAP
        </span>
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:6px 0 12px;">
          Key Takeaways to Consolidate
        </h3>
        <ul style="margin:0; padding-left:22px; font-size:13.5px; color:#334155; line-height:1.7;">
          <li>Living organisms are constructed from carbohydrates (glycosidic bonds), lipids (ester bonds), proteins (peptide bonds), and nucleic acids (phosphodiester bonds).</li>
          <li>Enzymes accelerate reaction rates by stabilizing transition states and lowering activation energy (Ea) without altering ΔG or Keq.</li>
          <li>Enzyme velocity follows Michaelis-Menten kinetics where Km represents the substrate concentration yielding half-maximal velocity (Vmax/2).</li>
          <li>Competitive inhibitors compete for the active site (Vmax unchanged, Km increases); non-competitive inhibitors bind allosteric sites (Vmax reduced, Km unchanged).</li>
          <li>Thermal denaturation dismantles secondary and tertiary hydrogen and hydrophobic bonds, while leaving the primary covalent peptide backbone intact.</li>
        </ul>
      </div>

      <!-- 12. KEY TERMS GLOSSARY -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:17px; font-weight:850; color:#12355B; margin:0 0 14px;">
          Important Scientific Vocabulary
        </h3>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; font-size:13px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Activation Energy (Ea)</strong>
            The minimal quantity of kinetic energy that reacting chemical species must possess under standard physiological conditions to undergo a chemical reaction.
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Michaelis Constant (Km)</strong>
            The specific substrate concentration at which an enzyme-catalyzed reaction proceeds at half its theoretical maximal velocity (Vmax/2).
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Allosteric Site</strong>
            A specific regulatory receptor site on an enzyme molecule physically distinct from the catalytic active site, where effector molecules bind.
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Zwitterion</strong>
            A dipolar amino acid molecule having separate positively charged (-NH3⁺) and negatively charged (-COO⁻) groups with an overall net electrical charge of zero at its isoelectric point.
          </div>
        </div>
      </div>

      <!-- 13. THINK LIKE A BIOLOGIST -->
      <div style="background:#F0FDFA; border:2px solid #0F766E; border-radius:16px; padding:22px 26px; margin-bottom:28px;">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
          ${window.getNEETIcon("target", 18, 2, "#0F766E")}
          <h4 style="font-size:15px; font-weight:850; color:#0F766E; margin:0; text-transform:uppercase;">
            Think Like a Biologist: Reasoning Challenge
          </h4>
        </div>
        <p style="font-size:13.5px; color:#134E4A; line-height:1.6; margin:0 0 10px;">
          <em>Thermus aquaticus</em> bacteria thrive in volcanic boiling hot springs at 75–85 °C in Yellowstone National Park. Why does its DNA polymerase (Taq polymerase, used in PCR) not denature and coagulate into a useless precipitate like human DNA polymerase does at 45 °C?
        </p>
        <div style="background:#ffffff; border:1px solid #99F6E4; border-radius:8px; padding:10px 14px; font-size:12.5px; color:#115E59; line-height:1.5;">
          <strong>Scientific Reasoning:</strong> Taq polymerase evolved an exceptionally dense hydrophobic core with extensive internal ionic salt bridges (Arg-Glu/Asp pairs) and elevated proline residues that restrict polypeptide backbone flexibility. These thermal stabilizing bonds require far higher kinetic energy inputs to unravel, preserving active site catalytic geometry up to 95 °C.
        </div>
      </div>

      <!-- 14. CHAPTER COMPLETION & VERIFICATION -->
      <div style="background:#ffffff; border:2px solid #16A34A; border-radius:16px; padding:24px 28px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px; box-shadow:0 6px 20px rgba(22,163,74,0.1);">
        <div>
          <div style="font-size:11.5px; font-weight:850; color:#16A34A; text-transform:uppercase;">CHAPTER 06 MASTERY STATUS</div>
          <h4 style="font-size:18px; font-weight:900; color:#12355B; margin:2px 0 4px;">
            ${isCompleted ? 'Chapter 06 Verified & Completed ✓' : 'Ready to Complete Chapter 06'}
          </h4>
          <span style="font-size:13px; color:#475569;">
            ${isCompleted ? 'Your progress has been recorded on the server.' : 'Review concepts above and click the button to verify server completion.'}
          </span>
        </div>

        <button type="button" id="btn-complete-neet-m2-ch6" data-chid="${ch.id || 166}" style="background:#16A34A; color:#ffffff; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 14px rgba(22,163,74,0.25);">
          ${window.getNEETIcon("check-circle", 16, 2, "#ffffff")}
          <span>${isCompleted ? 'Completed ✓ (Re-verify)' : 'Verify & Complete Chapter 06'}</span>
        </button>
      </div>

    </div>
  `;
};




// =========================================================================
// NEET FOUNDATION MODULE 2 — CHAPTER 7
// CELL GROWTH AND DIVISION — HOW CELLS CONTINUE LIFE
// =========================================================================

window.renderNEETM2Chapter7 = function(state, ch, isCompleted, isUnlocked) {
  return `
    <div class="neet-chapter-content-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:20px;">
      
      <!-- 1. CHAPTER HERO & TITLE -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 60%, #12355B 100%); border-radius:20px; padding:32px 36px; color:#ffffff; margin-bottom:28px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.2);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
          <span style="background:rgba(255,255,255,0.18); color:#ffffff; font-size:11.5px; font-weight:850; padding:4px 14px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
            NEET FOUNDATION • MODULE 02 • CHAPTER 07
          </span>
          <span style="font-size:12.5px; opacity:0.85; font-weight:750;">
            Estimated Time: 60 mins
          </span>
        </div>

        <h1 style="font-size:28px; font-weight:900; margin:0 0 10px; line-height:1.2;">
          Cell Growth and Division — How Cells Continue Life
        </h1>
        <p style="font-size:15px; line-height:1.7; color:#E8F7F3; margin:0 0 18px; max-width:880px;">
          Discover how life perpetuates its architectural blueprint across generations. Master the tightly orchestrated phases of the eukaryotic cell cycle, the mechanical ballet of mitotic chromosome segregation, and the molecular surveillance checkpoints that prevent neoplastic cancer.
        </p>

        <!-- CORE QUESTION PILL -->
        <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.25); border-radius:10px; padding:12px 18px; display:inline-flex; align-items:center; gap:10px;">
          ${window.getNEETIcon("help-circle", 18, 2, "#A7F3D0")}
          <span style="font-size:13.5px; font-weight:800; color:#A7F3D0;">
            Core Inquiry: When a human cell duplicates 6 billion base pairs of DNA, how does it partition them with near-zero error into two identical daughter cells?
          </span>
        </div>
      </div>

      <!-- 2. CLINICAL ONCOLOGY & PHARMACOLOGICAL RELEVANCE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-left:6px solid #0F766E; border-radius:14px; padding:22px 24px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
          ${window.getNEETIcon("stethoscope", 20, 2, "#0F766E")}
          <h3 style="font-size:16px; font-weight:850; color:#12355B; margin:0; text-transform:uppercase; letter-spacing:0.5px;">
            Clinical Oncology: Cell Cycle Poisoning in Cancer Chemotherapy
          </h3>
        </div>
        <p style="font-size:14px; line-height:1.65; color:#334155; margin:0 0 12px;">
          Malignant cancer cells bypass physiological cell cycle checkpoints and divide uncontrollably. Modern oncology leverages phase-specific antimitotic chemotherapies to destroy rapidly dividing tumors:
        </p>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:14px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <strong style="color:#0F766E; font-size:13px; display:block; margin-bottom:4px;">Taxanes (Paclitaxel) & Vinca Alkaloids (Vincristine)</strong>
            <p style="font-size:12.5px; color:#475569; margin:0; line-height:1.5;">
              Vincristine binds tubulin dimers to inhibit microtubule assembly, arresting cells in metaphase. Paclitaxel (Taxol) binds polymerized beta-tubulin to freeze the mitotic spindle, preventing spindle disassembly during anaphase. Inability to pass the Spindle Assembly Checkpoint triggers p53-mediated apoptosis.
            </p>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 14px;">
            <strong style="color:#0F766E; font-size:13px; display:block; margin-bottom:4px;">The "Guardian of the Genome" (p53) & Li-Fraumeni Syndrome</strong>
            <p style="font-size:12.5px; color:#475569; margin:0; line-height:1.5;">
              The transcription factor <strong>p53</strong> monitors DNA integrity at the G1/S checkpoint. Upon detecting double-strand DNA breaks, p53 upregulates p21 (CDK inhibitor), pausing the cell cycle for DNA repair enzymes. If damage is irreparable, p53 activates BAX to induce apoptosis. In over 50% of human cancers, p53 is mutated or deleted.
            </p>
          </div>
        </div>
      </div>

      <!-- 3. THE PHASES OF THE EUKARYOTIC CELL CYCLE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <span style="background:#F0FDFA; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          CELL CYCLE ARCHITECTURE • INTERPHASE & M-PHASE
        </span>
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:8px 0 16px;">
          The Architecture of the Cell Cycle
        </h3>
        <p style="font-size:14px; color:#334155; line-height:1.65; margin:0 0 16px;">
          A typical dividing human somatic cell requires approximately 24 hours to complete one cell cycle. Over 95% of this duration is spent in <strong>Interphase</strong>, a period of intensive metabolic preparation, macromolecular synthesis, and genomic replication:
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">G1 PHASE (FIRST GAP)</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">Cell Growth & Organelle Biogenesis</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              Active RNA and protein synthesis. Mitochondria, ribosomes, and ER double in number. The cell grows to its maximum physiological size while evaluating nutrient availability and DNA integrity at the G1 restriction point.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">S PHASE (SYNTHESIS)</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">DNA Replication & Centrioles</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              Nuclear DNA replicates semi-conservatively. DNA content doubles from <strong>2C to 4C</strong>, but chromosome count remains strictly <strong>2n</strong> (46 chromosomes become 46 duplicated sister chromatid pairs). The cytoplasmic centriole pair also duplicates.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">G2 PHASE (SECOND GAP)</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">Spindle Tubulin & Repair</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              Synthesis of tubulin protein dimers needed to assemble the mitotic spindle apparatus. DNA repair enzymes scan newly replicated strands for mismatch errors before allowing entry into mitosis.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">G0 PHASE (QUIESCENCE)</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">Post-Mitotic Arrest</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              Cells that exit the cell cycle without dividing enter a quiescent non-dividing state termed G0. They remain metabolically active (e.g. mature neurons, cardiac myocytes). Some cells (hepatocytes) can re-enter G1 upon tissue injury.
            </p>
          </div>
        </div>
      </div>

      <!-- 4. MITOSIS: THE EQUATIONAL NUCLEAR DIVISION -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 14px;">
          The Four Stages of Mitosis (Karyokinesis)
        </h3>
        <p style="font-size:14px; color:#334155; line-height:1.65; margin:0 0 16px;">
          Mitosis is termed <strong>equational division</strong> because the chromosome count in daughter cells is identical to that of the parent cell (2n → 2n). It proceeds through four continuous morphological stages:
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">STAGE 1 • PROPHASE</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">Condensation & Spindle Setup</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              Chromatin condenses into distinct chromosomes composed of two sister chromatids joined at the centromere. Centrosomes move to opposite cell poles, radiating asters. Nuclear envelope and nucleolus disintegrate.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">STAGE 2 • METAPHASE</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">Equatorial Alignment</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              Chromosomes reach their highest state of condensation and align linearly along the <strong>metaphase plate</strong> (cell equator). Kinetochores on both sides of each centromere attach to kinetochore microtubules from opposite poles.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">STAGE 3 • ANAPHASE</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">Centromere Splitting</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              Centromeres split synchronously. Sister chromatids separate and are pulled toward opposite spindle poles by shortening kinetochore microtubules. Each individual chromatid is now officially recognized as an independent daughter chromosome.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:14px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E;">STAGE 4 • TELOPHASE</div>
            <h4 style="font-size:14px; font-weight:800; color:#12355B; margin:4px 0 6px;">Nuclear Envelope Reformation</h4>
            <p style="font-size:12px; color:#475569; line-height:1.5; margin:0;">
              Chromosomes cluster at opposite poles and decondense back into diffuse chromatin. A new nuclear envelope assembles around each chromosome set. Nucleoli, Golgi complexes, and ER re-form.
            </p>
          </div>
        </div>

        <!-- CYTOKINESIS COMPARISON CALLOUT -->
        <div style="margin-top:16px; background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:12px; padding:16px;">
          <h4 style="font-size:14px; font-weight:850; color:#0F766E; margin:0 0 8px;">Cytokinesis: Animal vs Plant Cell Division Mechanisms</h4>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; font-size:12.5px; color:#115E59; line-height:1.5;">
            <div>
              <strong>Animal Cells (Cleavage Furrow):</strong> Initiated by an actomyosin contractile ring located just beneath the plasma membrane. It pinches inward (<strong>centripetally</strong>) from periphery to center, cleaving the cell into two.
            </div>
            <div>
              <strong>Plant Cells (Cell Plate):</strong> Because of the rigid outer cellulose wall, furrowing is impossible. Golgi vesicles fuse at the equator to form a membrane-bound disk called the <strong>phragmoplast</strong>, growing outward (<strong>centrifugally</strong>) until it fuses with lateral walls.
            </div>
          </div>
        </div>
      </div>

      <!-- 5. INTERACTIVE 1: CELL CYCLE CLOCK NAVIGATOR -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
          <div>
            <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
              INTERACTIVE BENCH 1
            </span>
            <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:4px 0 0;">
              Interactive Cell Cycle Clock & DNA Counter
            </h3>
          </div>
          <div style="display:flex; gap:6px;">
            <button type="button" class="btn-m2-cycle-phase active" data-phase="g1" style="padding:6px 12px; font-size:12px; font-weight:850; border-radius:6px; border:1px solid #0F766E; background:#0F766E; color:#ffffff; cursor:pointer;">
              G1 Phase
            </button>
            <button type="button" class="btn-m2-cycle-phase" data-phase="s" style="padding:6px 12px; font-size:12px; font-weight:850; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">
              S Phase
            </button>
            <button type="button" class="btn-m2-cycle-phase" data-phase="g2" style="padding:6px 12px; font-size:12px; font-weight:850; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">
              G2 Phase
            </button>
            <button type="button" class="btn-m2-cycle-phase" data-phase="m" style="padding:6px 12px; font-size:12px; font-weight:850; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">
              M Phase (Mitosis)
            </button>
            <button type="button" class="btn-m2-cycle-phase" data-phase="g0" style="padding:6px 12px; font-size:12px; font-weight:850; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">
              G0 Quiescence
            </button>
          </div>
        </div>

        <p style="font-size:13.5px; color:#475569; margin:0 0 16px;">
          Click through each phase of the 24-hour cycle. Track how chromosome ploidy (n) and DNA content (C) evolve, and inspect active molecular checkpoints.
        </p>

        <div style="display:grid; grid-template-columns:1fr 1.2fr; gap:20px; align-items:center;">
          <!-- GRAPHICAL CLOCK -->
          <div style="background:#0F172A; border-radius:14px; padding:20px; display:flex; flex-direction:column; align-items:center; justify-content:center; min-height:240px;">
            <div id="m2-cycle-visual-clock" style="width:200px; height:200px; position:relative; display:flex; align-items:center; justify-content:center;">
              <!-- Inserted dynamically -->
            </div>
            <div id="m2-cycle-phase-badge" style="margin-top:12px; font-size:13px; font-weight:850; color:#34D399;">
              Current State: G1 Phase (~10 hours)
            </div>
          </div>

          <!-- PHASE DATA PANEL -->
          <div id="m2-cycle-data-panel" style="background:#F8FAFC; border:1.5px solid #0F766E; border-radius:12px; padding:18px;">
            <!-- Rendered dynamically -->
          </div>
        </div>
      </div>

      <!-- 6. INTERACTIVE 2: STEP-BY-STEP MITOSIS SEQUENCE VIEWER -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
          <div>
            <span style="background:#F0FDFA; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
              INTERACTIVE BENCH 2
            </span>
            <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:4px 0 0;">
              Step-by-Step Mitosis Sequence Viewer
            </h3>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <button type="button" id="btn-m2-mit-prev" style="padding:6px 14px; font-size:12px; font-weight:800; border-radius:6px; border:1px solid #CBD5E1; background:#ffffff; color:#334155; cursor:pointer;">
              ← Previous Phase
            </button>
            <span id="m2-mit-phase-label" style="font-size:12.5px; font-weight:850; color:#0F766E; min-width:110px; text-align:center;">
              1. Prophase
            </span>
            <button type="button" id="btn-m2-mit-next" style="padding:6px 14px; font-size:12px; font-weight:800; border-radius:6px; border:none; background:#0F766E; color:#ffffff; cursor:pointer;">
              Next Phase →
            </button>
          </div>
        </div>

        <p style="font-size:13.5px; color:#475569; margin:0 0 16px;">
          Step through nuclear division to inspect kinetochore spindle fiber attachments, sister chromatid separation at anaphase, and cytokinesis.
        </p>

        <div style="background:#0F172A; border-radius:14px; padding:20px; color:#ffffff; margin-bottom:16px;">
          <div id="m2-mitosis-canvas" style="min-height:220px; display:flex; align-items:center; justify-content:center;">
            <!-- Rendered by JS -->
          </div>
        </div>

        <div id="m2-mitosis-desc-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:16px;">
          <!-- Dynamically populated -->
        </div>
      </div>

      <!-- 7. MITOSIS VS MEIOSIS COMPARISON -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 14px;">
          Mitosis vs. Meiosis: The Two Strategies of Cellular Division
        </h3>
        <p style="font-size:14px; color:#334155; line-height:1.65; margin:0 0 16px;">
          Every human begins life as a single-celled zygote (2n = 46). Mitosis copies this diploid genome into trillions of somatic cells for tissue repair and growth, while Meiosis reduces ploidy to produce haploid gametes (n = 23):
        </p>

        <div style="overflow-x:auto;">
          <table style="width:100%; border-collapse:collapse; font-size:13px; text-align:left;">
            <thead>
              <tr style="background:#F1F5F9; border-bottom:2px solid #CBD5E1;">
                <th style="padding:10px 14px; color:#12355B; font-weight:850;">Feature</th>
                <th style="padding:10px 14px; color:#0F766E; font-weight:850;">Mitosis (Somatic Division)</th>
                <th style="padding:10px 14px; color:#1E3A8A; font-weight:850;">Meiosis (Gametogenesis)</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom:1px solid #E2E8F0;">
                <td style="padding:10px 14px; font-weight:800; color:#334155;">Site of Occurrence</td>
                <td style="padding:10px 14px; color:#475569;">All somatic body tissues (skin, bone marrow, gut lining).</td>
                <td style="padding:10px 14px; color:#475569;">Germline cells in gonads (testes seminiferous tubules, ovarian follicles).</td>
              </tr>
              <tr style="border-bottom:1px solid #E2E8F0;">
                <td style="padding:10px 14px; font-weight:800; color:#334155;">Number of Divisions</td>
                <td style="padding:10px 14px; color:#475569;">Single round of division (Karyokinesis + Cytokinesis).</td>
                <td style="padding:10px 14px; color:#475569;">Two consecutive divisions (Meiosis I reductional + Meiosis II equational) with only 1 round of S-phase DNA replication.</td>
              </tr>
              <tr style="border-bottom:1px solid #E2E8F0;">
                <td style="padding:10px 14px; font-weight:800; color:#334155;">Crossing Over (Chiasmata)</td>
                <td style="padding:10px 14px; color:#475569;"><strong>Absent</strong>. No pairing (synapsis) of homologous chromosomes.</td>
                <td style="padding:10px 14px; color:#475569;"><strong>Present</strong> in Pachytene stage of Prophase I. Recombinase enzyme exchanges non-sister chromatid segments to generate genetic diversity.</td>
              </tr>
              <tr style="border-bottom:1px solid #E2E8F0;">
                <td style="padding:10px 14px; font-weight:800; color:#334155;">Daughter Cell Outcome</td>
                <td style="padding:10px 14px; color:#475569;"><strong>2 diploid (2n) daughter cells</strong> genetically identical to parent cell and to each other.</td>
                <td style="padding:10px 14px; color:#475569;"><strong>4 haploid (n) gametes</strong> genetically unique due to crossing over and independent assortment.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 8. FIRST-PRINCIPLES WORKED EXAMPLE -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <span style="background:#FEF3C7; color:#B45309; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          FIRST-PRINCIPLES WORKED REASONING
        </span>
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:8px 0 12px;">
          The Chromosome vs. Chromatid Accounting Trap in NEET
        </h3>
        
        <div style="background:#FFFBEB; border:1px solid #FDE68A; border-radius:10px; padding:16px; margin-bottom:14px; font-size:13.5px; color:#92400E; line-height:1.6;">
          <strong>Classic NEET Examination Problem:</strong> A human somatic cell at G1 stage possesses 46 chromosomes and a DNA content of 2C (approx. 6.6 pg). What is the exact number of chromosomes, sister chromatids, and DNA C-value at: (a) G2 stage, (b) Metaphase, (c) Anaphase, and (d) each daughter cell after Telophase?
        </div>

        <div style="display:flex; flex-direction:column; gap:10px; font-size:13.5px; color:#334155; line-height:1.65;">
          <div style="background:#F8FAFC; border-left:4px solid #0F766E; padding:10px 14px; border-radius:0 8px 8px 0;">
            <strong>Step 1: The Definition of a Chromosome</strong><br>
            A chromosome is strictly counted by its <em>functional centromere</em>, regardless of whether it has 1 chromatid or 2 sister chromatids. 
            <br>• At G1: 46 single-chromatid chromosomes (46 centromeres), 0 sister chromatids, DNA = <strong>2C</strong>.
          </div>
          <div style="background:#F8FAFC; border-left:4px solid #0F766E; padding:10px 14px; border-radius:0 8px 8px 0;">
            <strong>Step 2: S-Phase Replication & Metaphase Alignment</strong><br>
            During S-phase, DNA replicates to form identical sister chromatids held by a single shared centromere. 
            <br>• At G2 & Metaphase: Still <strong>46 chromosomes</strong> (46 centromeres!), but now <strong>92 chromatids</strong>, and DNA = <strong>4C</strong> (13.2 pg).
          </div>
          <div style="background:#F8FAFC; border-left:4px solid #0F766E; padding:10px 14px; border-radius:0 8px 8px 0;">
            <strong>Step 3: The Anaphase Centromere Splitting</strong><br>
            At the onset of anaphase, the 46 centromeres divide simultaneously. Each sister chromatid now possesses its own independent centromere.
            <br>• At Anaphase: The cell temporarily contains <strong>92 chromosomes</strong> (92 centromeres!), 0 sister chromatids, and DNA = <strong>4C</strong>.
            <br>• After Cytokinesis: Each daughter cell receives 46 chromosomes with 1 chromatid each, restoring the baseline <strong>46 chromosomes, 2C DNA</strong>.
          </div>
        </div>
      </div>

      <!-- 9. MISCONCEPTIONS DEBUNKED -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px;">
          Common NEET Misconceptions Debunked
        </h3>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">
          <div style="background:#FEF2F2; border:1px solid #FECACA; border-radius:10px; padding:14px;">
            <div style="display:flex; align-items:center; gap:6px; margin-bottom:6px;">
              ${window.getNEETIcon("alert-triangle", 16, 2, "#DC2626")}
              <strong style="color:#DC2626; font-size:13px;">Misconception 1: "Interphase is a quiescent 'resting stage' where nothing happens."</strong>
            </div>
            <p style="font-size:12.5px; color:#7F1D1D; margin:0; line-height:1.5;">
              <strong>Correction:</strong> Interphase is the most metabolically intense phase of the cell’s life. The cell is constantly transcribing mRNA, synthesizing proteins, duplicating organelles, replicating 6 billion DNA base pairs, and correcting replication errors. It is "resting" only in the sense that physical chromosome segregation is not visible under a light microscope.
            </p>
          </div>

          <div style="background:#FEF2F2; border:1px solid #FECACA; border-radius:10px; padding:14px;">
            <div style="display:flex; align-items:center; gap:6px; margin-bottom:6px;">
              ${window.getNEETIcon("alert-triangle", 16, 2, "#DC2626")}
              <strong style="color:#DC2626; font-size:13px;">Misconception 2: "DNA replication doubles the chromosome number to 92 in S-phase."</strong>
            </div>
            <p style="font-size:12.5px; color:#7F1D1D; margin:0; line-height:1.5;">
              <strong>Correction:</strong> S-phase doubles the <em>DNA mass (C value)</em> from 2C to 4C, but does <strong>NOT</strong> double chromosome count. Because sister chromatids remain physically united at a common centromere, the chromosome count remains 46. Only when centromeres split at anaphase does the chromosome count temporarily become 92.
            </p>
          </div>
        </div>
      </div>

      <!-- 10. MICRO-CHECKS (3 FULLY CLICKABLE CARDS) -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px 28px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
          <span style="background:#EDE9FE; color:#6D28D9; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
            CONCEPT CHECKS • INSTANT EXPLANATION
          </span>
        </div>
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:0 0 16px;">
          Test Your Cell Division Mastery
        </h3>

        <!-- MCQ 1 -->
        <div class="neet-m2-mcq-block neet-m2-mcq-card" data-qid="m2_ch7_q1" data-mcq="1" data-correct="B" style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
          <div style="font-size:13px; font-weight:850; color:#0F766E; margin-bottom:4px;">QUESTION 1 OF 3 • S-PHASE EVENTS</div>
          <p style="font-size:14px; font-weight:800; color:#12355B; margin:0 0 12px; line-height:1.5;">
            During the Synthesis (S) phase of the eukaryotic cell cycle in an animal cell, which two critical biological duplication events occur simultaneously?
          </p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="1" data-opt="A" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>A)</strong> Nuclear envelope breakdown and spindle assembly
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="1" data-opt="B" data-correct="true" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>B)</strong> Semi-conservative replication of nuclear DNA and duplication of the cytoplasmic centriole pair
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="1" data-opt="C" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>C)</strong> Splitting of centromeres and homologous recombination
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="1" data-opt="D" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>D)</strong> Synthesis of tubulin and formation of the cleavage furrow
            </button>
          </div>
          <div class="neet-m2-mcq-feedback neet-m2-mcq-expl" data-mcq="1" style="display:none; margin-top:12px; padding:12px; border-radius:8px; font-size:12.5px; line-height:1.5;"></div>
        </div>

        <!-- MCQ 2 -->
        <div class="neet-m2-mcq-block neet-m2-mcq-card" data-qid="m2_ch7_q2" data-mcq="2" data-correct="C" style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
          <div style="font-size:13px; font-weight:850; color:#0F766E; margin-bottom:4px;">QUESTION 2 OF 3 • MITOTIC ANAPHASE</div>
          <p style="font-size:14px; font-weight:800; color:#12355B; margin:0 0 12px; line-height:1.5;">
            What morphological event defines the transition from Metaphase to Anaphase in somatic cell mitosis?
          </p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="2" data-opt="A" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>A)</strong> Formation of the contractile actomyosin cleavage furrow
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="2" data-opt="B" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>B)</strong> Alignment of chromosomes along the equatorial plate
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="2" data-opt="C" data-correct="true" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>C)</strong> Synchronous splitting of centromeres and migration of sister chromatids to opposite poles
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="2" data-opt="D" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>D)</strong> Decondensation of chromosomes into diffuse euchromatin
            </button>
          </div>
          <div class="neet-m2-mcq-feedback neet-m2-mcq-expl" data-mcq="2" style="display:none; margin-top:12px; padding:12px; border-radius:8px; font-size:12.5px; line-height:1.5;"></div>
        </div>

        <!-- MCQ 3 -->
        <div class="neet-m2-mcq-block neet-m2-mcq-card" data-qid="m2_ch7_q3" data-mcq="3" data-correct="B" style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:18px;">
          <div style="font-size:13px; font-weight:850; color:#0F766E; margin-bottom:4px;">QUESTION 3 OF 3 • CYTOKINESIS DIVERGENCE</div>
          <p style="font-size:14px; font-weight:800; color:#12355B; margin:0 0 12px; line-height:1.5;">
            Cytokinesis in higher plant cells proceeds centrifugally from center to periphery via the formation of which specialized structure?
          </p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="3" data-opt="A" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>A)</strong> Actomyosin contractile ring pinching the plasma membrane
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="3" data-opt="B" data-correct="true" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>B)</strong> Phragmoplast cell plate assembled from Golgi-derived pectin-rich vesicles
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="3" data-opt="C" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>C)</strong> Kinetochore microtubule constriction ring
            </button>
            <button type="button" class="neet-m2-opt-card neet-m2-opt-btn neet-m2-mcq-option" data-mcq="3" data-opt="D" data-correct="false" style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:10px; padding:12px 16px; font-size:13.5px; color:#334155; cursor:pointer; text-align:left; width:100%; transition:all 0.15s ease;">
              <strong>D)</strong> Centriolar aster invagination
            </button>
          </div>
          <div class="neet-m2-mcq-feedback neet-m2-mcq-expl" data-mcq="3" style="display:none; margin-top:12px; padding:12px; border-radius:8px; font-size:12.5px; line-height:1.5;"></div>
        </div>
      </div>

      <!-- 11. CHAPTER RECAP -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <span style="background:#E0F2FE; color:#0369A1; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
          CHAPTER RECAP
        </span>
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:6px 0 12px;">
          Key Takeaways to Consolidate
        </h3>
        <ul style="margin:0; padding-left:22px; font-size:13.5px; color:#334155; line-height:1.7;">
          <li>Interphase encompasses G1 (growth), S (DNA replication + centriole duplication), and G2 (protein synthesis & spindle preparation); G0 is post-mitotic quiescence.</li>
          <li>In S-phase, DNA content doubles (2C → 4C), but chromosome number remains diploid (2n = 46) because sister chromatids share a centromere.</li>
          <li>Mitosis comprises Prophase (condensation), Metaphase (equatorial alignment), Anaphase (centromere cleavage), and Telophase (envelope reformation).</li>
          <li>Cytokinesis in animals uses a centripetal actomyosin furrow; plants use a centrifugal Golgi-derived phragmoplast cell plate.</li>
          <li>The p53 tumor suppressor enforces the G1/S DNA repair checkpoint, preventing malignant carcinogenesis.</li>
        </ul>
      </div>

      <!-- 12. KEY TERMS GLOSSARY -->
      <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:16px; padding:24px; margin-bottom:28px; box-shadow:0 4px 16px rgba(18,53,91,0.05);">
        <h3 style="font-size:17px; font-weight:850; color:#12355B; margin:0 0 14px;">
          Important Scientific Vocabulary
        </h3>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; font-size:13px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Kinetochore</strong>
            A specialized disc-shaped trilaminar protein structure located on the centromere of each chromosome where spindle microtubules bind during metaphase.
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Phragmoplast</strong>
            A plant-specific microtubular and Golgi-vesicle scaffold that forms during late anaphase and telophase to construct the new cell plate centrifugally.
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Synapsis</strong>
            The lengthwise pairing of homologous chromosomes during zygotene of Meiosis I, mediated by the synaptonemal complex prior to crossing over.
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
            <strong style="color:#0F766E; display:block;">Spindle Checkpoint (SAC)</strong>
            A vital mitotic surveillance mechanism preventing anaphase onset until every kinetochore is stably attached to microtubules under tension.
          </div>
        </div>
      </div>

      <!-- 13. THINK LIKE A BIOLOGIST -->
      <div style="background:#F0FDFA; border:2px solid #0F766E; border-radius:16px; padding:22px 26px; margin-bottom:28px;">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
          ${window.getNEETIcon("target", 18, 2, "#0F766E")}
          <h4 style="font-size:15px; font-weight:850; color:#0F766E; margin:0; text-transform:uppercase;">
            Think Like a Biologist: Reasoning Challenge
          </h4>
        </div>
        <p style="font-size:13.5px; color:#134E4A; line-height:1.6; margin:0 0 10px;">
          If a plant breeder treats rapidly dividing onion root tip cells with the chemical <em>colchicine</em> (which prevents spindle microtubule assembly), what ploidy will the cells exhibit after 24 hours of attempted division?
        </p>
        <div style="background:#ffffff; border:1px solid #99F6E4; border-radius:8px; padding:10px 14px; font-size:12.5px; color:#115E59; line-height:1.5;">
          <strong>Scientific Reasoning:</strong> Colchicine disrupts microtubule polymerization, arresting cells in metaphase. However, because DNA replication in S-phase already occurred, and centromeres eventually split without spindle fibers to pull chromatids apart, the nuclear envelope reforms around all chromosomes in a single nucleus. This doubles the chromosome number without cell division, inducing <strong>autopolyploidy (tetraploidy, 4n)</strong>.
        </div>
      </div>

      <!-- 14. CHAPTER COMPLETION & VERIFICATION -->
      <div style="background:#ffffff; border:2px solid #16A34A; border-radius:16px; padding:24px 28px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px; box-shadow:0 6px 20px rgba(22,163,74,0.1);">
        <div>
          <div style="font-size:11.5px; font-weight:850; color:#16A34A; text-transform:uppercase;">CHAPTER 07 MASTERY STATUS</div>
          <h4 style="font-size:18px; font-weight:900; color:#12355B; margin:2px 0 4px;">
            ${isCompleted ? 'Chapter 07 Verified & Completed ✓' : 'Ready to Complete Chapter 07'}
          </h4>
          <span style="font-size:13px; color:#475569;">
            ${isCompleted ? 'Your progress has been recorded on the server.' : 'Review concepts above and click the button to verify server completion.'}
          </span>
        </div>

        <button type="button" id="btn-complete-neet-m2-ch7" data-chid="${ch.id || 167}" style="background:#16A34A; color:#ffffff; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 14px rgba(22,163,74,0.25);">
          ${window.getNEETIcon("check-circle", 16, 2, "#ffffff")}
          <span>${isCompleted ? 'Completed ✓ (Re-verify)' : 'Verify & Complete Chapter 07'}</span>
        </button>
      </div>

    </div>
  `;
};




// =========================================================================
// NEET FOUNDATION MODULE 2 — CHAPTER INTERACTIVE ENGINES
// =========================================================================

window.initM2ChapterInteractions = function(chNum) {
  console.log("Initializing interactions for Chapter " + chNum);

  // -----------------------------------------------------------------------
  // CHAPTER 1 INTERACTION: SEED GERMINATION & IS-IT-ALIVE
  // -----------------------------------------------------------------------
  if (chNum === 1) {
    const germSteps = [
      {
        title: "Stage 1: Quiescent Dry Seed (Cryptobiosis)",
        desc: "Moisture content is below 10%. Metabolic respiration is barely measurable (0.01% of normal). The embryo relies on ABA (abscisic acid) dormancy arrest.",
        svg: `<svg width="220" height="150" viewBox="0 0 220 150">
          <ellipse cx="110" cy="85" rx="45" ry="30" fill="#92400E" stroke="#78350F" stroke-width="3"/>
          <path d="M 85 85 Q 110 75 135 85" stroke="#B45309" stroke-width="2" fill="none"/>
          <text x="110" y="135" font-size="11" font-weight="bold" fill="#78350F" text-anchor="middle">Dry Dormant Seed</text>
        </svg>`
      },
      {
        title: "Stage 2: Imbibition (Rapid Water Uptake)",
        desc: "Physical passive water absorption swells seed coat. Hydrolytic enzymes (alpha-amylase) synthesize in response to gibberellin, mobilizing endosperm starches.",
        svg: `<svg width="220" height="150" viewBox="0 0 220 150">
          <ellipse cx="110" cy="80" rx="55" ry="38" fill="#B45309" stroke="#92400E" stroke-width="3"/>
          <circle cx="85" cy="50" r="4" fill="#38BDF8"/><circle cx="135" cy="50" r="4" fill="#38BDF8"/><circle cx="110" cy="35" r="4" fill="#38BDF8"/>
          <text x="110" y="138" font-size="11" font-weight="bold" fill="#0F766E" text-anchor="middle">Imbibition: Swelling & Hydration</text>
        </svg>`
      },
      {
        title: "Stage 3: Radicle Protrusion (Primary Root)",
        desc: "The embryonic root (radicle) pierces the seed coat via cell elongation and active mitosis in the apical meristem, demonstrating positive geotropism.",
        svg: `<svg width="220" height="150" viewBox="0 0 220 150">
          <ellipse cx="100" cy="70" rx="45" ry="32" fill="#B45309" stroke="#92400E" stroke-width="3"/>
          <path d="M 125 80 Q 150 95 160 125" stroke="#F59E0B" stroke-width="6" fill="none" stroke-linecap="round"/>
          <text x="110" y="142" font-size="11" font-weight="bold" fill="#B45309" text-anchor="middle">Radicle Protrusion (Root)</text>
        </svg>`
      },
      {
        title: "Stage 4: Plumule Emergence (Embryonic Shoot)",
        desc: "The plumule emerges and curves upward (negative geotropism, positive phototropism). Cotyledons unfold to nourish developing vascular tissues.",
        svg: `<svg width="220" height="150" viewBox="0 0 220 150">
          <line x1="110" y1="120" x2="110" y2="40" stroke="#16A34A" stroke-width="5" stroke-linecap="round"/>
          <path d="M 110 50 Q 80 40 75 55" stroke="#22C55E" stroke-width="4" fill="none"/>
          <path d="M 110 40 Q 140 30 145 45" stroke="#22C55E" stroke-width="4" fill="none"/>
          <text x="110" y="142" font-size="11" font-weight="bold" fill="#15803D" text-anchor="middle">Plumule Emergence (Shoot)</text>
        </svg>`
      },
      {
        title: "Stage 5: Autonomous Photosynthetic Seedling",
        desc: "True leaves unfold with active chloroplasts carrying out the light reactions of photosynthesis. The plant enters fully autotrophic adulthood.",
        svg: `<svg width="220" height="150" viewBox="0 0 220 150">
          <line x1="110" y1="130" x2="110" y2="30" stroke="#15803D" stroke-width="6"/>
          <ellipse cx="75" cy="50" rx="26" ry="14" fill="#16A34A" transform="rotate(-20 75 50)"/>
          <ellipse cx="145" cy="40" rx="26" ry="14" fill="#16A34A" transform="rotate(20 145 40)"/>
          <text x="110" y="145" font-size="11" font-weight="bold" fill="#15803D" text-anchor="middle">Photosynthetic Seedling</text>
        </svg>`
      }
    ];

    document.querySelectorAll(".btn-m2-germ-step").forEach(btn => {
      btn.addEventListener("click", function() {
        document.querySelectorAll(".btn-m2-germ-step").forEach(b => {
          b.style.background = "#F8FAFC";
          b.style.color = "#334155";
          b.style.borderColor = "#CBD5E1";
        });
        this.style.background = "#0F766E";
        this.style.color = "#ffffff";
        this.style.borderColor = "#0F766E";

        const stepIdx = Number(this.getAttribute("data-step") || 1) - 1;
        const cur = germSteps[stepIdx] || germSteps[0];
        const gBox = document.getElementById("m2-germination-graphic");
        const tBox = document.getElementById("m2-germination-text");
        if (gBox) gBox.innerHTML = cur.svg;
        if (tBox) tBox.innerHTML = `<strong>${cur.title}:</strong> ${cur.desc}`;
      });
    });

    // Trigger step 1 initially
    const firstStep = document.querySelector(".btn-m2-germ-step");
    if (firstStep) firstStep.click();
  }

  // -----------------------------------------------------------------------
  // CHAPTER 2 INTERACTION: HIERARCHY VALIDATOR & ZOOM LEVEL
  // -----------------------------------------------------------------------
  if (chNum === 2) {
    const correctOrder = ["atom", "molecule", "organelle", "cell", "tissue", "organ", "system", "organism"];
    let userOrder = [];

    document.querySelectorAll(".btn-m2-order-pill").forEach(pill => {
      pill.addEventListener("click", function() {
        const id = this.getAttribute("data-id");
        if (!userOrder.includes(id)) {
          userOrder.push(id);
          this.style.background = "#0F766E";
          this.style.color = "#ffffff";
          this.disabled = true;

          const slot = document.getElementById("m2-slot-" + userOrder.length);
          if (slot) {
            slot.textContent = this.textContent.trim();
            slot.style.background = "#CCFBF1";
            slot.style.borderColor = "#0F766E";
            slot.style.color = "#0F766E";
            slot.style.fontWeight = "bold";
          }

          if (userOrder.length === 8) {
            const isAllCorrect = userOrder.every((val, idx) => val === correctOrder[idx]);
            const res = document.getElementById("m2-hierarchy-result");
            if (res) {
              res.style.display = "block";
              if (isAllCorrect) {
                res.style.background = "#DCFCE7";
                res.style.border = "1px solid #86EFAC";
                res.style.color = "#166534";
                res.innerHTML = "<strong>Hierarchy Verified!</strong> Excellent. You correctly assembled the continuous biological spectrum from subatomic particles to the organism.";
              } else {
                res.style.background = "#FEF2F2";
                res.style.border = "1px solid #FECACA";
                res.style.color = "#991B1B";
                res.innerHTML = "<strong>Sequence Discrepancy:</strong> Remember: Atoms → Macromolecules → Organelles → Cells → Tissues → Organs → Organ Systems → Organism. Click Reset to retry.";
              }
            }
          }
        }
      });
    });

    const resetBtn = document.getElementById("btn-reset-m2-hierarchy");
    if (resetBtn) {
      resetBtn.addEventListener("click", function() {
        userOrder = [];
        document.querySelectorAll(".btn-m2-order-pill").forEach(p => {
          p.disabled = false;
          p.style.background = "#F8FAFC";
          p.style.color = "#334155";
        });
        for (let i = 1; i <= 8; i++) {
          const slot = document.getElementById("m2-slot-" + i);
          if (slot) {
            slot.textContent = "Step " + i;
            slot.style.background = "#ffffff";
            slot.style.borderColor = "#CBD5E1";
            slot.style.color = "#94A3B8";
          }
        }
        const res = document.getElementById("m2-hierarchy-result");
        if (res) res.style.display = "none";
      });
    }
  }

  // -----------------------------------------------------------------------
  // CHAPTER 3 INTERACTION: CELL VIEWER & DIGITAL MICROSCOPE
  // -----------------------------------------------------------------------
  if (chNum === 3) {
    const cellData = {
      animal: {
        title: "Animal Cell (Homo sapiens Somatic Cell)",
        badge: "Eukaryotic • Heterotrophic • Centrosome Present",
        desc: "Enclosed by a flexible cholesterol-buffered plasma membrane without a cell wall. Contains lysosomes, centrioles, and mitochondria, but lacks chloroplasts and central vacuoles.",
        components: ["Plasma Membrane", "Nucleus", "Mitochondria", "Rough ER", "Golgi Apparatus", "Lysosome", "Centrosome"],
        svg: `<svg width="260" height="220" viewBox="0 0 260 220">
          <ellipse cx="130" cy="110" rx="110" ry="90" fill="#0E7490" opacity="0.3" stroke="#06B6D4" stroke-width="3"/>
          <circle cx="120" cy="105" r="35" fill="#1E3A8A" stroke="#3B82F6" stroke-width="2.5"/>
          <circle cx="120" cy="105" r="14" fill="#60A5FA"/>
          <!-- Mitochondria -->
          <ellipse cx="60" cy="80" rx="20" ry="10" fill="#D97706" stroke="#F59E0B" stroke-width="2" transform="rotate(-30 60 80)"/>
          <ellipse cx="190" cy="130" rx="20" ry="10" fill="#D97706" stroke="#F59E0B" stroke-width="2" transform="rotate(20 190 130)"/>
          <!-- Lysosome -->
          <circle cx="75" cy="140" r="10" fill="#DC2626"/>
          <!-- Centrioles -->
          <rect x="160" y="70" width="6" height="14" fill="#F43F5E"/><rect x="156" y="74" width="14" height="6" fill="#F43F5E"/>
        </svg>`
      },
      plant: {
        title: "Plant Cell (Leaf Mesophyll Parenchyma)",
        badge: "Eukaryotic • Autotrophic • Cellulose Cell Wall",
        desc: "Surrounded by a rigid cellulose cell wall. Houses chloroplasts for photosynthesis and a massive central vacuole generating turgor pressure against the tonoplast.",
        components: ["Cellulose Cell Wall", "Plasma Membrane", "Large Central Vacuole", "Chloroplasts", "Nucleus", "Mitochondria"],
        svg: `<svg width="260" height="220" viewBox="0 0 260 220">
          <rect x="25" y="20" width="210" height="180" rx="14" fill="#065F46" opacity="0.4" stroke="#10B981" stroke-width="4"/>
          <!-- Central Vacuole -->
          <ellipse cx="135" cy="110" rx="65" ry="50" fill="#0284C7" opacity="0.3" stroke="#38BDF8" stroke-width="2"/>
          <!-- Chloroplasts -->
          <ellipse cx="55" cy="60" rx="18" ry="10" fill="#16A34A" stroke="#22C55E" stroke-width="2"/>
          <ellipse cx="55" cy="160" rx="18" ry="10" fill="#16A34A" stroke="#22C55E" stroke-width="2"/>
          <ellipse cx="200" cy="70" rx="18" ry="10" fill="#16A34A" stroke="#22C55E" stroke-width="2"/>
          <!-- Nucleus pushed to edge -->
          <circle cx="190" cy="145" r="22" fill="#1E3A8A" stroke="#3B82F6" stroke-width="2"/>
        </svg>`
      },
      bacterium: {
        title: "Bacterium (Bacillus subtilis)",
        badge: "Prokaryotic • Peptidoglycan Wall • 70S Ribosomes",
        desc: "Lacks membrane-bound organelles. Genetic material is naked circular DNA in the nucleoid. Features a protective peptidoglycan cell wall and a flagellum for motility.",
        components: ["Peptidoglycan Cell Wall", "Plasma Membrane", "Nucleoid (Circular DNA)", "70S Ribosomes", "Flagellum"],
        svg: `<svg width="260" height="220" viewBox="0 0 260 220">
          <rect x="50" y="70" width="130" height="70" rx="35" fill="#78350F" opacity="0.4" stroke="#D97706" stroke-width="3"/>
          <!-- Nucleoid tangle -->
          <path d="M 80 100 Q 95 85 115 105 T 140 100" stroke="#FBBF24" stroke-width="3" fill="none"/>
          <!-- Flagellum -->
          <path d="M 180 105 Q 210 85 230 115 T 250 100" stroke="#D97706" stroke-width="2.5" fill="none"/>
          <!-- Ribosome dots -->
          <circle cx="85" cy="85" r="2" fill="#FEF08A"/><circle cx="135" cy="120" r="2" fill="#FEF08A"/>
        </svg>`
      }
    };

    function renderCellViewer(type) {
      const d = cellData[type] || cellData.animal;
      const gBox = document.getElementById("m2-cell-viewer-graphic");
      const tBox = document.getElementById("m2-cell-info-title");
      const bBox = document.getElementById("m2-cell-info-badge");
      const descBox = document.getElementById("m2-cell-info-desc");
      const pBox = document.getElementById("m2-cell-component-pills");
      const dBox = document.getElementById("m2-organelle-detail-box");

      if (gBox) gBox.innerHTML = d.svg;
      if (tBox) tBox.textContent = d.title;
      if (bBox) bBox.textContent = d.badge;
      if (descBox) descBox.textContent = d.desc;
      if (dBox) dBox.style.display = "none";

      if (pBox) {
        pBox.innerHTML = d.components.map(comp => `
          <button type="button" class="btn-m2-comp-pill" data-comp="${comp}" style="background:#ffffff; border:1px solid #CBD5E1; border-radius:6px; padding:4px 10px; font-size:11.5px; font-weight:750; color:#334155; cursor:pointer;">
            ${comp}
          </button>
        `).join("");

        pBox.querySelectorAll(".btn-m2-comp-pill").forEach(p => {
          p.addEventListener("click", function() {
            pBox.querySelectorAll(".btn-m2-comp-pill").forEach(b => {
              b.style.background = "#ffffff";
              b.style.color = "#334155";
              b.style.borderColor = "#CBD5E1";
            });
            this.style.background = "#0F766E";
            this.style.color = "#ffffff";
            this.style.borderColor = "#0F766E";

            if (dBox) {
              dBox.style.display = "block";
              dBox.innerHTML = `<strong>${this.getAttribute("data-comp")}:</strong> Fundamental structural/physiological component in this cellular blueprint.`;
            }
          });
        });
      }
    }

    document.querySelectorAll(".btn-m2-cell-toggle").forEach(btn => {
      btn.addEventListener("click", function() {
        document.querySelectorAll(".btn-m2-cell-toggle").forEach(b => {
          b.style.background = "#F8FAFC";
          b.style.color = "#334155";
          b.style.borderColor = "#CBD5E1";
        });
        this.style.background = "#0F766E";
        this.style.color = "#ffffff";
        this.style.borderColor = "#0F766E";
        renderCellViewer(this.getAttribute("data-cell"));
      });
    });

    renderCellViewer("animal");

    // Microscope interactive handlers
    const specSelect = document.getElementById("m2-micro-specimen-select");
    const focusSlider = document.getElementById("m2-focus-slider");
    const sView = document.getElementById("m2-microscope-specimen-view");
    const magLabel = document.getElementById("m2-total-mag-label");
    const notesBox = document.getElementById("m2-specimen-histology-notes");

    let curMag = 10;
    let curSpec = "onion";

    function updateMicroscope() {
      const focusVal = focusSlider ? Number(focusSlider.value) : 100;
      const blurPx = Math.abs(100 - focusVal) / 10;
      
      let scale = 1;
      if (curMag === 40) scale = 1.8;
      if (curMag === 100) scale = 2.6;

      if (sView) {
        sView.style.filter = `blur(${blurPx}px)`;
        sView.style.transform = `scale(${scale})`;

        if (curSpec === "onion") {
          sView.innerHTML = `<svg width="220" height="220" viewBox="0 0 220 220">
            <rect x="20" y="20" width="80" height="50" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
            <circle cx="85" cy="45" r="5" fill="#92400E"/>
            <rect x="110" y="20" width="80" height="50" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
            <circle cx="170" cy="45" r="5" fill="#92400E"/>
            <rect x="20" y="80" width="80" height="50" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
            <circle cx="85" cy="105" r="5" fill="#92400E"/>
            <rect x="110" y="80" width="80" height="50" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
            <circle cx="170" cy="105" r="5" fill="#92400E"/>
          </svg>`;
          if (notesBox) notesBox.innerHTML = "<strong>Microscopic Field Observations (Onion):</strong> Distinct rectangular brick-like cellular mosaic with visible cell walls (cellulose), prominent peripheral cytoplasm, and flattened eccentric nucleus pushed against the wall by a massive central vacuole.";
        } else if (curSpec === "cheek") {
          sView.innerHTML = `<svg width="220" height="220" viewBox="0 0 220 220">
            <polygon points="50,40 100,20 110,70 60,80" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
            <circle cx="80" cy="50" r="6" fill="#1E3A8A"/>
            <polygon points="120,60 170,40 180,90 130,100" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
            <circle cx="150" cy="70" r="6" fill="#1E3A8A"/>
          </svg>`;
          if (notesBox) notesBox.innerHTML = "<strong>Microscopic Field Observations (Cheek):</strong> Irregular polygonal squamous epithelial cells with flexible folded cell boundaries, central circular nucleus, granular cytoplasm, and no cell wall.";
        } else {
          sView.innerHTML = `<svg width="220" height="220" viewBox="0 0 220 220">
            <rect x="40" y="50" width="30" height="10" rx="5" fill="#F87171"/>
            <rect x="90" y="80" width="30" height="10" rx="5" fill="#F87171"/>
            <rect x="130" y="120" width="30" height="10" rx="5" fill="#F87171"/>
            <rect x="70" y="150" width="30" height="10" rx="5" fill="#F87171"/>
          </svg>`;
          if (notesBox) notesBox.innerHTML = "<strong>Microscopic Field Observations (Bacillus):</strong> Slender, microscopic rod-shaped bacteria (1–2 µm). Barely resolvable at 10x; distinct cylindrical rods observable under 100x oil immersion.";
        }
      }

      if (magLabel) magLabel.textContent = `${curMag * 10}x (10x Eyepiece × ${curMag}x Objective)`;
      const fLabel = document.getElementById("m2-focus-val-label");
      if (fLabel) fLabel.textContent = focusVal >= 85 ? "Crisp Resolution (100%)" : "Defocused / Blurry";
    }

    document.querySelectorAll(".btn-m2-mag-obj").forEach(btn => {
      btn.addEventListener("click", function() {
        document.querySelectorAll(".btn-m2-mag-obj").forEach(b => {
          b.style.background = "#ffffff";
          b.style.color = "#334155";
          b.style.borderColor = "#CBD5E1";
        });
        this.style.background = "#0F766E";
        this.style.color = "#ffffff";
        this.style.borderColor = "#0F766E";
        curMag = Number(this.getAttribute("data-mag") || 10);
        updateMicroscope();
      });
    });

    if (specSelect) {
      specSelect.addEventListener("change", function() {
        curSpec = this.value;
        updateMicroscope();
      });
    }

    if (focusSlider) {
      focusSlider.addEventListener("input", updateMicroscope);
    }

    updateMicroscope();
  }

  // -----------------------------------------------------------------------
  // CHAPTER 4 INTERACTION: CELL CITY & SECRETORY PROTEIN PATHWAY
  // -----------------------------------------------------------------------
  if (chNum === 4) {
    const cityData = {
      nucleus: {
        dept: "City Hall & Master Archives",
        org: "The Nucleus & Chromatin",
        func: "Houses master genomic blueprints (DNA chromosomes), executes transcription of messenger RNA, and directs all civic/cellular synthesis."
      },
      mitochondria: {
        dept: "Municipal Power Generation Grid",
        org: "Mitochondria (Cristae & ATP Synthase)",
        func: "Oxidizes carbohydrate fuel through the Krebs cycle and chemiosmotic electron transport to synthesize cellular currency (ATP)."
      },
      rer: {
        dept: "Heavy Industrial Manufacturing Assembly Line",
        org: "Rough Endoplasmic Reticulum (RER)",
        func: "Ribosome-studded membranes synthesize, fold, and quality-check membrane proteins and exported hormones."
      },
      golgi: {
        dept: "Central Postal Sorting & Packaging Terminal",
        org: "Golgi Apparatus (Cis & Trans Cisternae)",
        func: "Receives transport vesicles, performs post-translational carbohydrate tagging (glycosylation), and routes packages to lysosomes or plasma membrane."
      },
      lysosome: {
        dept: "Sanitation, Hazardous Waste & Recycling Facility",
        org: "Lysosomes (Acid Hydrolases)",
        func: "Acidic vesicles hydrolyze cellular debris, worn-out organelles (autophagy), and engulfed foreign pathogens."
      },
      membrane: {
        dept: "Customs Security & Border Checkpoint",
        org: "Plasma Membrane & Transporters",
        func: "Regulates entry and exit of molecules via selective permeability, transport proteins, and receptor signaling."
      }
    };

    function updateCityPanel(key) {
      const d = cityData[key] || cityData.nucleus;
      const p = document.getElementById("m2-city-detail-panel");
      if (p) {
        p.innerHTML = `
          <div style="font-size:11.5px; font-weight:850; color:#0F766E; text-transform:uppercase;">${d.dept}</div>
          <h4 style="font-size:16px; font-weight:850; color:#12355B; margin:4px 0 8px;">Subcellular Counterpart: ${d.org}</h4>
          <p style="font-size:13px; color:#334155; line-height:1.6; margin:0;">${d.func}</p>
        `;
      }
    }

    document.querySelectorAll(".btn-m2-city-org").forEach(btn => {
      btn.addEventListener("click", function() {
        document.querySelectorAll(".btn-m2-city-org").forEach(b => {
          b.style.background = "#F8FAFC";
          b.style.color = "#334155";
          b.style.borderColor = "#CBD5E1";
        });
        this.style.background = "#0F766E";
        this.style.color = "#ffffff";
        this.style.borderColor = "#0F766E";
        updateCityPanel(this.getAttribute("data-org"));
      });
    });
    updateCityPanel("nucleus");

    // Secretory Pathway Stepper
    let curPathStage = 1;
    const pathStages = [
      {
        num: 1,
        title: "Stage 1: Nuclear Transcription & mRNA Nuclear Pore Export",
        desc: "The insulin gene is transcribed into pre-mRNA in the nucleus, spliced, capped, and exported through nuclear pore complexes into the cytoplasm.",
        svg: `<svg width="240" height="150" viewBox="0 0 240 150">
          <circle cx="70" cy="75" r="55" fill="#1E3A8A" stroke="#3B82F6" stroke-width="3"/>
          <path d="M 70 75 Q 110 50 150 75" stroke="#FBBF24" stroke-width="3" fill="none" stroke-dasharray="4"/>
          <text x="70" y="80" font-size="11" font-weight="bold" fill="#ffffff" text-anchor="middle">Nucleus</text>
        </svg>`
      },
      {
        num: 2,
        title: "Stage 2: Translation at the Rough ER & Signal Cleavage",
        desc: "An 80S ribosome begins translating the mRNA. A signal recognition particle (SRP) directs the ribosome to the RER translocon pore, translocating the nascent polypeptide into the lumen.",
        svg: `<svg width="240" height="150" viewBox="0 0 240 150">
          <path d="M 40 40 Q 90 20 140 40 T 200 40" stroke="#0D9488" stroke-width="12" fill="none"/>
          <circle cx="90" cy="30" r="6" fill="#F59E0B"/><circle cx="140" cy="30" r="6" fill="#F59E0B"/>
          <text x="120" y="80" font-size="12" font-weight="bold" fill="#0D9488" text-anchor="middle">Rough ER Translocation</text>
        </svg>`
      },
      {
        num: 3,
        title: "Stage 3: COPII Transport Vesicle Budding to Golgi Cis-Face",
        desc: "Correctly folded proinsulin is packaged into COPII-coated transport vesicles that bud off the transitional ER and fuse with the convex cis-cisternae of the Golgi apparatus.",
        svg: `<svg width="240" height="150" viewBox="0 0 240 150">
          <circle cx="60" cy="75" r="16" fill="#0F766E" stroke="#2DD4BF" stroke-width="2"/>
          <path d="M 85 75 L 145 75" stroke="#94A3B8" stroke-width="3" stroke-dasharray="4"/>
          <path d="M 160 40 Q 150 75 160 110" stroke="#6366F1" stroke-width="8" fill="none"/>
          <text x="120" y="115" font-size="11" font-weight="bold" fill="#94A3B8" text-anchor="middle">Vesicle Transit</text>
        </svg>`
      },
      {
        num: 4,
        title: "Stage 4: Medial Cisternae Glycosylation & Trans Sorting",
        desc: "Enzymes in the Golgi cisternae cleave the C-peptide and trim proinsulin into mature active insulin, sorting it into secretory storage granules at the trans face.",
        svg: `<svg width="240" height="150" viewBox="0 0 240 150">
          <path d="M 80 40 Q 65 75 80 110" stroke="#6366F1" stroke-width="8" fill="none"/>
          <path d="M 110 40 Q 95 75 110 110" stroke="#818CF8" stroke-width="8" fill="none"/>
          <circle cx="160" cy="75" r="14" fill="#10B981"/>
          <text x="110" y="130" font-size="11" font-weight="bold" fill="#6366F1" text-anchor="middle">Golgi Maturation</text>
        </svg>`
      },
      {
        num: 5,
        title: "Stage 5: SNARE-Mediated Exocytosis at Plasma Membrane",
        desc: "In response to elevated blood glucose, secretory vesicles fuse with the plasma membrane via SNARE complexes, discharging mature insulin into systemic blood capillaries.",
        svg: `<svg width="240" height="150" viewBox="0 0 240 150">
          <line x1="200" y1="20" x2="200" y2="130" stroke="#0284C7" stroke-width="8"/>
          <circle cx="170" cy="75" r="16" fill="#10B981"/>
          <circle cx="215" cy="75" r="5" fill="#10B981"/><circle cx="225" cy="65" r="5" fill="#10B981"/>
          <text x="120" y="135" font-size="11" font-weight="bold" fill="#0284C7" text-anchor="middle">Exocytosis to Blood</text>
        </svg>`
      }
    ];

    function updatePathStage() {
      const cur = pathStages[curPathStage - 1] || pathStages[0];
      const gBox = document.getElementById("m2-secretory-graphic");
      const cBox = document.getElementById("m2-secretory-stage-card");
      const sCounter = document.getElementById("m2-path-step-counter");
      if (gBox) gBox.innerHTML = cur.svg;
      if (cBox) {
        cBox.innerHTML = `
          <h4 style="font-size:15px; font-weight:850; color:#12355B; margin:0 0 6px;">${cur.title}</h4>
          <p style="font-size:13px; color:#475569; margin:0; line-height:1.6;">${cur.desc}</p>
        `;
      }
      if (sCounter) sCounter.textContent = `Stage ${curPathStage} of 5`;
    }

    const prevBtn = document.getElementById("btn-m2-path-prev");
    const nextBtn = document.getElementById("btn-m2-path-next");
    if (prevBtn) {
      prevBtn.addEventListener("click", function() {
        if (curPathStage > 1) { curPathStage--; updatePathStage(); }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function() {
        if (curPathStage < 5) { curPathStage++; updatePathStage(); }
      });
    }
    updatePathStage();
  }

  // -----------------------------------------------------------------------
  // CHAPTER 5 INTERACTION: MEMBRANE TRANSPORT & TONICITY CHAMBER
  // -----------------------------------------------------------------------
  if (chNum === 5) {
    const transModes = {
      simple: {
        title: "Simple Diffusion (Non-Polar Gases: O₂, CO₂)",
        desc: "Molecules move purely downhill through intermolecular gaps in the phospholipid bilayer driven by thermal kinetic energy. No transport protein and no ATP required.",
        svg: `<svg width="280" height="160" viewBox="0 0 280 160">
          <line x1="20" y1="60" x2="260" y2="60" stroke="#0F766E" stroke-width="8"/>
          <line x1="20" y1="100" x2="260" y2="100" stroke="#0F766E" stroke-width="8"/>
          <circle cx="60" cy="30" r="6" fill="#38BDF8"/><circle cx="120" cy="30" r="6" fill="#38BDF8"/><circle cx="180" cy="30" r="6" fill="#38BDF8"/>
          <path d="M 120 40 L 120 120" stroke="#38BDF8" stroke-width="2.5" stroke-dasharray="4"/>
          <circle cx="120" cy="130" r="6" fill="#38BDF8"/>
          <text x="140" y="85" font-size="11" font-weight="bold" fill="#A7F3D0" text-anchor="middle">Lipid Bilayer</text>
        </svg>`
      },
      facilitated: {
        title: "Facilitated Diffusion (GLUT Glucose Carrier)",
        desc: "Polar glucose binds to outer binding site of GLUT carrier, triggering conformational shift that opens the channel inwardly. Downhill passive transit; no ATP.",
        svg: `<svg width="280" height="160" viewBox="0 0 280 160">
          <line x1="20" y1="60" x2="110" y2="60" stroke="#0F766E" stroke-width="8"/>
          <line x1="170" y1="60" x2="260" y2="60" stroke="#0F766E" stroke-width="8"/>
          <line x1="20" y1="100" x2="110" y2="100" stroke="#0F766E" stroke-width="8"/>
          <line x1="170" y1="100" x2="260" y2="100" stroke="#0F766E" stroke-width="8"/>
          <rect x="110" y="45" width="60" height="70" rx="8" fill="#6366F1"/>
          <circle cx="140" cy="30" r="7" fill="#F59E0B"/>
          <text x="140" y="85" font-size="11" font-weight="bold" fill="#ffffff" text-anchor="middle">GLUT Carrier</text>
        </svg>`
      },
      active: {
        title: "Primary Active Transport (Na⁺/K⁺ ATPase Pump)",
        desc: "Hydrolyzes 1 ATP to pump 3 Na⁺ ions outward against their steep gradient, while pumping 2 K⁺ inward. Inherently electrogenic, maintaining -70 mV resting potential.",
        svg: `<svg width="280" height="160" viewBox="0 0 280 160">
          <rect x="100" y="45" width="80" height="70" rx="10" fill="#DC2626"/>
          <path d="M 80 130 Q 140 100 140 30" stroke="#F59E0B" stroke-width="3" fill="none" stroke-dasharray="3"/>
          <text x="140" y="80" font-size="11" font-weight="bold" fill="#ffffff" text-anchor="middle">3 Na⁺ OUT</text>
          <text x="140" y="95" font-size="10" font-weight="bold" fill="#FEF08A" text-anchor="middle">2 K⁺ IN (ATP)</text>
        </svg>`
      }
    };

    function updateTransportMode(mode) {
      const d = transModes[mode] || transModes.simple;
      const cBox = document.getElementById("m2-transport-canvas");
      const dBox = document.getElementById("m2-transport-desc-panel");
      if (cBox) cBox.innerHTML = d.svg;
      if (dBox) {
        dBox.innerHTML = `
          <h4 style="font-size:15px; font-weight:850; color:#12355B; margin:0 0 6px;">${d.title}</h4>
          <p style="font-size:13px; color:#475569; margin:0; line-height:1.6;">${d.desc}</p>
        `;
      }
    }

    document.querySelectorAll(".btn-m2-trans-mode").forEach(btn => {
      btn.addEventListener("click", function() {
        document.querySelectorAll(".btn-m2-trans-mode").forEach(b => {
          b.style.background = "#F8FAFC";
          b.style.color = "#334155";
          b.style.borderColor = "#CBD5E1";
        });
        this.style.background = "#0F766E";
        this.style.color = "#ffffff";
        this.style.borderColor = "#0F766E";
        updateTransportMode(this.getAttribute("data-mode"));
      });
    });
    updateTransportMode("simple");

    // Tonicity chamber toggle
    const tonicityData = {
      iso: {
        rbcStatus: "Normal Biconcave Disc (Dynamic Equilibrium)",
        plantStatus: "Flaccid (Balanced Osmotic Exchange)",
        rbcColor: "#DC2626",
        rbcRadius: 40,
        plantShrunk: false,
        expl: "<strong>Isotonic (0.9% NaCl):</strong> Solute concentrations inside and outside the cell are equal. Net water flux is zero. Human erythrocytes maintain normal biconcave disc shape."
      },
      hypo: {
        rbcStatus: "Swollen / Osmotic Hemolysis (Lysis Burst!)",
        plantStatus: "Turgid (Maximal Mechanical Turgor Pressure)",
        rbcColor: "#EF4444",
        rbcRadius: 58,
        plantShrunk: false,
        expl: "<strong>Hypotonic (Pure Water):</strong> Water rushes down its osmotic gradient into cells. Animal RBCs swell past membrane elasticity and burst (hemolysis). Plant cells resist bursting due to the rigid cellulose cell wall, reaching stabilizing turgor."
      },
      hyper: {
        rbcStatus: "Crenated (Shriveled & Spiky)",
        plantStatus: "Plasmolyzed (Protoplast Retracted from Wall)",
        rbcColor: "#991B1B",
        rbcRadius: 28,
        plantShrunk: true,
        expl: "<strong>Hypertonic (3.0% NaCl):</strong> Extracellular osmolarity is higher than cytoplasm. Water rushes out by exosmosis. Animal erythrocytes shrivel (crenation); plant protoplasts detach from the cellulose wall (plasmolysis)."
      }
    };

    function updateTonicity(ton) {
      const d = tonicityData[ton] || tonicityData.iso;
      const rVisual = document.getElementById("m2-rbc-visual");
      const rStatus = document.getElementById("m2-rbc-status");
      const pVisual = document.getElementById("m2-plant-cell-visual");
      const pStatus = document.getElementById("m2-plant-cell-status");
      const tExpl = document.getElementById("m2-tonicity-expl");

      if (rVisual) {
        rVisual.innerHTML = `<svg width="120" height="120" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="${d.rbcRadius}" fill="${d.rbcColor}" opacity="0.85" stroke="#7F1D1D" stroke-width="2"/>
        </svg>`;
      }
      if (rStatus) rStatus.textContent = d.rbcStatus;

      if (pVisual) {
        if (d.plantShrunk) {
          pVisual.innerHTML = `<svg width="120" height="120" viewBox="0 0 120 120">
            <rect x="15" y="15" width="90" height="90" fill="none" stroke="#15803D" stroke-width="4"/>
            <ellipse cx="60" cy="60" rx="25" ry="25" fill="#16A34A" opacity="0.6"/>
          </svg>`;
        } else {
          pVisual.innerHTML = `<svg width="120" height="120" viewBox="0 0 120 120">
            <rect x="15" y="15" width="90" height="90" fill="#16A34A" opacity="0.5" stroke="#15803D" stroke-width="4"/>
          </svg>`;
        }
      }
      if (pStatus) pStatus.textContent = d.plantStatus;
      if (tExpl) tExpl.innerHTML = d.expl;
    }

    document.querySelectorAll(".btn-m2-tonicity-toggle").forEach(btn => {
      btn.addEventListener("click", function() {
        document.querySelectorAll(".btn-m2-tonicity-toggle").forEach(b => {
          b.style.background = "#F8FAFC";
          b.style.color = "#334155";
          b.style.borderColor = "#CBD5E1";
        });
        this.style.background = "#0F766E";
        this.style.color = "#ffffff";
        this.style.borderColor = "#0F766E";
        updateTonicity(this.getAttribute("data-ton"));
      });
    });
    updateTonicity("iso");
  }

  // -----------------------------------------------------------------------
  // CHAPTER 6 INTERACTION: MACROMOLECULE LAB & ENZYME KINETICS
  // -----------------------------------------------------------------------
  if (chNum === 6) {
    const macroData = {
      carb: {
        title: "Carbohydrate: Maltose Disaccharide (α-1,4 Glycosidic Bond)",
        desc: "Two alpha-D-glucose rings joined by an alpha-1,4-glycosidic bond formed via dehydration condensation with release of 1 water molecule (H₂O).",
        svg: `<svg width="240" height="140" viewBox="0 0 240 140">
          <polygon points="40,50 65,30 90,50 90,80 65,100 40,80" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
          <polygon points="140,50 165,30 190,50 190,80 165,100 140,80" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
          <path d="M 90 65 L 115 75 L 140 65" stroke="#B45309" stroke-width="3" fill="none"/>
          <text x="115" y="95" font-size="10" font-weight="bold" fill="#B45309" text-anchor="middle">α-1,4 Bond</text>
        </svg>`
      },
      lipid: {
        title: "Lipid: Triglyceride (Ester Bonds)",
        desc: "1 glycerol backbone condensed with 3 fatty acid hydrocarbon chains through 3 ester linkages (-COO-), highly reduced and hydrophobic.",
        svg: `<svg width="240" height="140" viewBox="0 0 240 140">
          <line x1="40" y1="30" x2="40" y2="110" stroke="#0F766E" stroke-width="6"/>
          <path d="M 40 40 L 190 40" stroke="#F59E0B" stroke-width="3"/>
          <path d="M 40 70 L 190 70" stroke="#F59E0B" stroke-width="3"/>
          <path d="M 40 100 L 190 100" stroke="#F59E0B" stroke-width="3"/>
          <text x="115" y="25" font-size="10" font-weight="bold" fill="#0F766E" text-anchor="middle">3 Ester Linkages</text>
        </svg>`
      },
      protein: {
        title: "Protein: Tripeptide (Peptide Bonds -CONH-)",
        desc: "Three amino acids joined by covalent peptide bonds formed between the alpha-carboxyl carbon of one and alpha-amino nitrogen of the next.",
        svg: `<svg width="240" height="140" viewBox="0 0 240 140">
          <circle cx="50" cy="70" r="18" fill="#93C5FD"/><circle cx="120" cy="70" r="18" fill="#60A5FA"/><circle cx="190" cy="70" r="18" fill="#3B82F6"/>
          <line x1="68" y1="70" x2="102" y2="70" stroke="#1E3A8A" stroke-width="4"/>
          <line x1="138" y1="70" x2="172" y2="70" stroke="#1E3A8A" stroke-width="4"/>
          <text x="85" y="95" font-size="10" font-weight="bold" fill="#1E3A8A" text-anchor="middle">-CONH-</text>
        </svg>`
      },
      dna: {
        title: "Nucleic Acid: DNA Watson-Crick Base Pair (G ≡ C)",
        desc: "Guanine paired with Cytosine via 3 complementary hydrogen bonds. Deoxyribose sugar-phosphate backbones run antiparallel (5' to 3').",
        svg: `<svg width="240" height="140" viewBox="0 0 240 140">
          <rect x="30" y="45" width="60" height="50" rx="6" fill="#10B981"/>
          <rect x="150" y="45" width="60" height="50" rx="6" fill="#06B6D4"/>
          <line x1="90" y1="58" x2="150" y2="58" stroke="#FBBF24" stroke-width="3" stroke-dasharray="4"/>
          <line x1="90" y1="70" x2="150" y2="70" stroke="#FBBF24" stroke-width="3" stroke-dasharray="4"/>
          <line x1="90" y1="82" x2="150" y2="82" stroke="#FBBF24" stroke-width="3" stroke-dasharray="4"/>
          <text x="60" y="75" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">G</text>
          <text x="180" y="75" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">C</text>
        </svg>`
      }
    };

    function updateMacro(m) {
      const d = macroData[m] || macroData.carb;
      const gBox = document.getElementById("m2-macro-graphic-box");
      const iBox = document.getElementById("m2-macro-info-panel");
      if (gBox) gBox.innerHTML = d.svg;
      if (iBox) {
        iBox.innerHTML = `
          <h4 style="font-size:15px; font-weight:850; color:#12355B; margin:0 0 6px;">${d.title}</h4>
          <p style="font-size:13px; color:#475569; margin:0; line-height:1.6;">${d.desc}</p>
        `;
      }
    }

    document.querySelectorAll(".btn-m2-macro-toggle").forEach(btn => {
      btn.addEventListener("click", function() {
        document.querySelectorAll(".btn-m2-macro-toggle").forEach(b => {
          b.style.background = "#F8FAFC";
          b.style.color = "#334155";
          b.style.borderColor = "#CBD5E1";
        });
        this.style.background = "#0F766E";
        this.style.color = "#ffffff";
        this.style.borderColor = "#0F766E";
        updateMacro(this.getAttribute("data-macro"));
      });
    });
    updateMacro("carb");

    // Enzyme Kinetics Simulator
    const tSlider = document.getElementById("m2-temp-slider");
    const pSlider = document.getElementById("m2-ph-slider");
    const inhToggle = document.getElementById("m2-enzyme-inhibitor-toggle");
    const vGauge = document.getElementById("m2-velocity-gauge");
    const vBar = document.getElementById("m2-velocity-bar");
    const inhTag = document.getElementById("m2-inhibition-tag");
    const aStatus = document.getElementById("m2-active-site-status");

    function updateEnzymeKinetics() {
      const temp = tSlider ? Number(tSlider.value) : 37;
      const ph = pSlider ? Number(pSlider.value) : 7.4;
      const hasInhibitor = inhToggle ? inhToggle.checked : false;

      // Bell curve for temperature around 37 °C
      let tempFactor = 1.0;
      if (temp < 37) {
        tempFactor = Math.max(0.1, temp / 37);
      } else {
        tempFactor = Math.max(0, 1 - Math.pow((temp - 37) / 25, 2));
      }

      // Bell curve for pH around 7.4
      let phFactor = Math.max(0, 1 - Math.pow((ph - 7.4) / 3, 2));

      let netVel = Math.round(tempFactor * phFactor * 100);
      if (hasInhibitor) {
        netVel = Math.round(netVel * 0.45); // Competitive reduction at standard [S]
      }

      const tLabel = document.getElementById("m2-temp-val-label");
      const pLabel = document.getElementById("m2-ph-val-label");
      if (tLabel) tLabel.textContent = `${temp} °C (${temp > 50 ? 'Thermal Denaturation' : (temp < 20 ? 'Low Kinetic Energy' : 'Optimal Temperature')})`;
      if (pLabel) pLabel.textContent = `pH ${ph.toFixed(1)} (${ph < 4 ? 'Extreme Acid' : (ph > 10 ? 'Extreme Alkaline' : 'Near-Physiological')})`;

      if (vGauge) vGauge.textContent = `${netVel}% Vmax`;
      if (vBar) {
        vBar.style.width = `${netVel}%`;
        vBar.style.background = netVel > 70 ? "#10B981" : (netVel > 30 ? "#F59E0B" : "#EF4444");
      }

      if (inhTag) inhTag.style.display = hasInhibitor ? "block" : "none";

      if (aStatus) {
        if (temp >= 55) {
          aStatus.style.color = "#DC2626";
          aStatus.textContent = "Irreversibly Denatured (Hydrogen/Hydrophobic bonds broken; active site unraveled)";
        } else if (ph < 4 || ph > 11) {
          aStatus.style.color = "#DC2626";
          aStatus.textContent = "pH Denaturation (Ionizable active site amino acid side chains disrupted)";
        } else if (hasInhibitor) {
          aStatus.style.color = "#D97706";
          aStatus.textContent = "Competitive Inhibition (Substrate analog occupies active site)";
        } else {
          aStatus.style.color = "#0F766E";
          aStatus.textContent = "Optimal Catalytic Conformation (Full enzyme activity)";
        }
      }
    }

    if (tSlider) tSlider.addEventListener("input", updateEnzymeKinetics);
    if (pSlider) pSlider.addEventListener("input", updateEnzymeKinetics);
    if (inhToggle) inhToggle.addEventListener("change", updateEnzymeKinetics);
    updateEnzymeKinetics();
  }

  // -----------------------------------------------------------------------
  // CHAPTER 7 INTERACTION: CELL CYCLE CLOCK & MITOSIS SEQUENCE
  // -----------------------------------------------------------------------
  if (chNum === 7) {
    const phaseData = {
      g1: {
        title: "G1 Phase (First Gap): Active Growth & Checkpoint",
        time: "~10 to 11 Hours",
        dna: "Ploidy: 2n (46 chromosomes) | DNA Content: 2C (6.6 pg)",
        events: "Intensive transcription and protein translation. Centrosomes begin preparation. G1 restriction point (p53 / Rb) evaluates DNA integrity before S-phase commitment.",
        svg: `<svg width="180" height="180" viewBox="0 0 180 180">
          <circle cx="90" cy="90" r="70" fill="none" stroke="#0F766E" stroke-width="16" stroke-dasharray="110 330"/>
          <text x="90" y="95" font-size="16" font-weight="900" fill="#34D399" text-anchor="middle">G1 Phase</text>
        </svg>`
      },
      s: {
        title: "S Phase (Synthesis): DNA & Centriole Duplication",
        time: "~8 Hours",
        dna: "Ploidy: 2n (46 chromosomes) | DNA Content: Doubles 2C → 4C",
        events: "DNA polymerases replicate all 46 nuclear chromosomes semi-conservatively. Centrioles duplicate in cytoplasm. Each chromosome now consists of 2 identical sister chromatids.",
        svg: `<svg width="180" height="180" viewBox="0 0 180 180">
          <circle cx="90" cy="90" r="70" fill="none" stroke="#3B82F6" stroke-width="16" stroke-dasharray="90 350" stroke-dashoffset="-110"/>
          <text x="90" y="95" font-size="16" font-weight="900" fill="#60A5FA" text-anchor="middle">S Phase</text>
        </svg>`
      },
      g2: {
        title: "G2 Phase (Second Gap): Spindle Tubulin Synthesis",
        time: "~4 Hours",
        dna: "Ploidy: 2n (46 chromosomes) | DNA Content: 4C (13.2 pg)",
        events: "Synthesis of tubulin dimers and mitosis-promoting factors (MPF: Cyclin B / CDK1). G2/M DNA damage checkpoint ensures complete replication before mitotic entry.",
        svg: `<svg width="180" height="180" viewBox="0 0 180 180">
          <circle cx="90" cy="90" r="70" fill="none" stroke="#F59E0B" stroke-width="16" stroke-dasharray="50 390" stroke-dashoffset="-200"/>
          <text x="90" y="95" font-size="16" font-weight="900" fill="#FBBF24" text-anchor="middle">G2 Phase</text>
        </svg>`
      },
      m: {
        title: "M Phase (Mitosis & Cytokinesis): Equational Division",
        time: "~1 Hour",
        dna: "Ploidy: 2n → 2n | DNA Content: 4C partitions into two 2C cells",
        events: "Prophase, Metaphase, Anaphase, Telophase followed by Cytokinesis. Equational segregation yields two identical diploid daughter cells.",
        svg: `<svg width="180" height="180" viewBox="0 0 180 180">
          <circle cx="90" cy="90" r="70" fill="none" stroke="#DC2626" stroke-width="16" stroke-dasharray="40 400" stroke-dashoffset="-250"/>
          <text x="90" y="95" font-size="16" font-weight="900" fill="#F87171" text-anchor="middle">M Phase</text>
        </svg>`
      },
      g0: {
        title: "G0 Phase (Quiescent Post-Mitotic State)",
        time: "Indefinite / Permanent",
        dna: "Ploidy: 2n | DNA Content: 2C",
        events: "Differentiated cells that exit the cell cycle without dividing (e.g. mature neurons, skeletal muscle fibers). Metabolically active but non-proliferative.",
        svg: `<svg width="180" height="180" viewBox="0 0 180 180">
          <circle cx="90" cy="90" r="70" fill="none" stroke="#94A3B8" stroke-width="10" stroke-dasharray="6 6"/>
          <text x="90" y="95" font-size="16" font-weight="900" fill="#CBD5E1" text-anchor="middle">G0 State</text>
        </svg>`
      }
    };

    function updateCyclePhase(p) {
      const d = phaseData[p] || phaseData.g1;
      const cBox = document.getElementById("m2-cycle-visual-clock");
      const dBox = document.getElementById("m2-cycle-data-panel");
      const bBadge = document.getElementById("m2-cycle-phase-badge");
      if (cBox) cBox.innerHTML = d.svg;
      if (bBadge) bBadge.textContent = `Current State: ${d.title.split(":")[0]} (${d.time})`;
      if (dBox) {
        dBox.innerHTML = `
          <h4 style="font-size:16px; font-weight:850; color:#12355B; margin:0 0 6px;">${d.title}</h4>
          <div style="font-size:12.5px; font-weight:800; color:#0F766E; margin-bottom:8px;">${d.dna}</div>
          <p style="font-size:13px; color:#334155; line-height:1.6; margin:0;">${d.events}</p>
        `;
      }
    }

    document.querySelectorAll(".btn-m2-cycle-phase").forEach(btn => {
      btn.addEventListener("click", function() {
        document.querySelectorAll(".btn-m2-cycle-phase").forEach(b => {
          b.style.background = "#F8FAFC";
          b.style.color = "#334155";
          b.style.borderColor = "#CBD5E1";
        });
        this.style.background = "#0F766E";
        this.style.color = "#ffffff";
        this.style.borderColor = "#0F766E";
        updateCyclePhase(this.getAttribute("data-phase"));
      });
    });
    updateCyclePhase("g1");

    // Mitosis Stepper
    let curMitStage = 1;
    const mitStages = [
      {
        title: "1. Prophase",
        desc: "Chromatin condenses into visible chromosomes. Nucleolus and nuclear envelope disintegrate. Centrosomes migrate to opposite poles radiating mitotic asters.",
        svg: `<svg width="240" height="150" viewBox="0 0 240 150">
          <circle cx="120" cy="75" r="55" fill="none" stroke="#38BDF8" stroke-width="2" stroke-dasharray="4"/>
          <!-- Condensed X chromosomes -->
          <path d="M 100 60 L 115 85 M 115 60 L 100 85" stroke="#F43F5E" stroke-width="4"/>
          <path d="M 130 65 L 145 90 M 145 65 L 130 90" stroke="#F43F5E" stroke-width="4"/>
        </svg>`
      },
      {
        title: "2. Metaphase",
        desc: "Chromosomes reach peak condensation and align along the equatorial metaphase plate. Kinetochore microtubules from opposite poles attach to centromeric kinetochores under tension.",
        svg: `<svg width="240" height="150" viewBox="0 0 240 150">
          <line x1="30" y1="75" x2="210" y2="75" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="3"/>
          <circle cx="30" cy="75" r="6" fill="#F59E0B"/><circle cx="210" cy="75" r="6" fill="#F59E0B"/>
          <!-- Chromosomes lined at equator -->
          <path d="M 115 45 L 125 65 M 125 45 L 115 65" stroke="#F43F5E" stroke-width="4"/>
          <path d="M 115 75 L 125 95 M 125 75 L 115 95" stroke="#F43F5E" stroke-width="4"/>
        </svg>`
      },
      {
        title: "3. Anaphase",
        desc: "Centromeres split synchronously. Sister chromatids are pulled apart toward opposite poles by depolymerizing kinetochore microtubules, becoming individual daughter chromosomes.",
        svg: `<svg width="240" height="150" viewBox="0 0 240 150">
          <circle cx="30" cy="75" r="6" fill="#F59E0B"/><circle cx="210" cy="75" r="6" fill="#F59E0B"/>
          <!-- V-shaped moving chromatids -->
          <path d="M 75 55 L 65 65 L 75 75" stroke="#F43F5E" stroke-width="3" fill="none"/>
          <path d="M 165 55 L 175 65 L 165 75" stroke="#F43F5E" stroke-width="3" fill="none"/>
        </svg>`
      },
      {
        title: "4. Telophase",
        desc: "Chromosomes arrive at poles and decondense into diffuse euchromatin. Nuclear envelopes assemble around each daughter nucleus. Nucleoli reappear.",
        svg: `<svg width="240" height="150" viewBox="0 0 240 150">
          <ellipse cx="70" cy="75" rx="35" ry="40" fill="none" stroke="#38BDF8" stroke-width="2"/>
          <ellipse cx="170" cy="75" rx="35" ry="40" fill="none" stroke="#38BDF8" stroke-width="2"/>
          <circle cx="70" cy="75" r="8" fill="#F43F5E" opacity="0.6"/>
          <circle cx="170" cy="75" r="8" fill="#F43F5E" opacity="0.6"/>
        </svg>`
      },
      {
        title: "5. Cytokinesis",
        desc: "In animals, an actomyosin cleavage furrow constricts centripetally. In plants, a centrifugal phragmoplast cell plate forms. Two distinct daughter cells are finalized.",
        svg: `<svg width="240" height="150" viewBox="0 0 240 150">
          <circle cx="65" cy="75" r="42" fill="#0E7490" opacity="0.3" stroke="#06B6D4" stroke-width="2"/>
          <circle cx="175" cy="75" r="42" fill="#0E7490" opacity="0.3" stroke="#06B6D4" stroke-width="2"/>
        </svg>`
      }
    ];

    function updateMitosis() {
      const cur = mitStages[curMitStage - 1] || mitStages[0];
      const mCanvas = document.getElementById("m2-mitosis-canvas");
      const mCard = document.getElementById("m2-mitosis-desc-card");
      const mLabel = document.getElementById("m2-mit-phase-label");
      if (mCanvas) mCanvas.innerHTML = cur.svg;
      if (mCard) {
        mCard.innerHTML = `
          <h4 style="font-size:15px; font-weight:850; color:#12355B; margin:0 0 6px;">${cur.title}</h4>
          <p style="font-size:13px; color:#475569; margin:0; line-height:1.6;">${cur.desc}</p>
        `;
      }
      if (mLabel) mLabel.textContent = cur.title;
    }

    const prevMit = document.getElementById("btn-m2-mit-prev");
    const nextMit = document.getElementById("btn-m2-mit-next");
    if (prevMit) {
      prevMit.addEventListener("click", function() {
        if (curMitStage > 1) { curMitStage--; updateMitosis(); }
      });
    }
    if (nextMit) {
      nextMit.addEventListener("click", function() {
        if (curMitStage < 5) { curMitStage++; updateMitosis(); }
      });
    }
    updateMitosis();
  }
};



// =========================================================================
// NEET FOUNDATION MODULE 2 — CORE CONTROLLER & ROUTER
// BIOLOGY FOUNDATIONS • CHAPTERS 1–7 • DISCOVERY LAB • BIG MOCK
// =========================================================================

(function() {
  console.log("Initializing NEET Foundation Module 2: Biology Foundations...");

  // Chapter Metadata Catalog for Module 2
  window.NEET_M2_CHAPTERS = [
    {
      num: 1,
      id: 162,
      title: "The Science of Life — What Makes Something Living?",
      tag: "Foundational Biology",
      time: "40 mins",
      desc: "Distinguish animate living systems from non-living matter through the 5 biological pillars: Cellularity, Metabolism, Homeostasis, Growth/Reproduction, and Heredity."
    },
    {
      num: 2,
      id: 163,
      title: "From Atoms to Life — The Organization of Living Systems",
      tag: "Structural Hierarchy",
      time: "45 mins",
      desc: "Trace biological architecture from subatomic particles and macromolecules to cells, tissues, organs, and emergent complex organisms."
    },
    {
      num: 3,
      id: 164,
      title: "The Cell — The Basic Unit of Life",
      tag: "Cell Theory & Structure",
      time: "50 mins",
      desc: "Explore classical and modern Cell Theory, prokaryotic vs. eukaryotic blueprints, plant vs. animal cells, and surface-area-to-volume constraints."
    },
    {
      num: 4,
      id: 165,
      title: "Inside the Cell — Organelles and Their Jobs",
      tag: "Organelles & Bioenergetics",
      time: "55 mins",
      desc: "Deconstruct the endomembrane secretory pipeline, semi-autonomous mitochondria and chloroplasts, and the dynamic cytoskeletal transport matrix."
    },
    {
      num: 5,
      id: 166,
      title: "The Cell Membrane — Movement, Transport and Balance",
      tag: "Membrane Transport",
      time: "55 mins",
      desc: "Master the Fluid Mosaic Model, passive diffusion, aquaporins, osmosis and tonicity dynamics, and primary/secondary electrogenic active transport."
    },
    {
      num: 6,
      id: 167,
      title: "The Chemistry of Life — Biomolecules and Enzymes",
      tag: "Biomolecules & Kinetics",
      time: "60 mins",
      desc: "Investigate carbohydrates, lipids, proteins, nucleic acids, and transition-state enzyme kinetics, Michaelis-Menten parameters, and competitive inhibition."
    },
    {
      num: 7,
      id: 168,
      title: "Cell Growth and Division — How Cells Continue Life",
      tag: "Cell Cycle & Mitosis",
      time: "60 mins",
      desc: "Unpack the 24-hour eukaryotic cell cycle, chromosome vs. chromatid accounting, equational mitosis, cytokinesis mechanisms, and tumor checkpoint surveillance."
    }
  ];

  // Global helper for timer formatting
  if (typeof window.formatNEETMockTimer !== "function") {
    window.formatNEETMockTimer = function(seconds) {
      const s = Math.max(0, parseInt(seconds, 10) || 0);
      const mins = Math.floor(s / 60);
      const secs = s % 60;
      return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };
  }

  // -------------------------------------------------------------------------
  // 1. RENDER MODULE 2 DETAIL VIEW (Chapter Roadmap & Milestone Card)
  // -------------------------------------------------------------------------
  window.renderNEETM2ModuleDetail = function(state) {
    if (!state) state = window.AppState || {};
    const chapters = window.NEET_M2_CHAPTERS;
    const completedSet = new Set((state.neetCompletedChapters || []).map(id => Number(id)));

    // Calculate completion metrics
    let completedCount = 0;
    chapters.forEach(ch => {
      if (completedSet.has(ch.id) || (state.neetCompletedChapterNums && state.neetCompletedChapterNums.includes(ch.num))) {
        completedCount++;
      }
    });
    const percent = Math.round((completedCount / chapters.length) * 100);

    return `
      <div class="neet-m2-container animate-fade-in" style="max-width:1100px; margin:0 auto; padding:24px 20px 60px;">
        
        <!-- BREADCRUMBS -->
        <div style="display:flex; align-items:center; gap:8px; font-size:13px; font-weight:750; color:#64748B; margin-bottom:20px;">
          <a href="#" class="neet-btn-back-to-modules neet-btn-back-modules" data-view="modules" style="color:#0F766E; text-decoration:none; display:inline-flex; align-items:center; gap:4px;">
            ${window.getNEETIcon("arrow-left", 14, 2, "#0F766E")}
            <span>All NEET Modules</span>
          </a>
          <span>/</span>
          <span style="color:#12355B;">Module 02: Biology Foundations</span>
        </div>

        <!-- HERO BANNER -->
        <div style="background:linear-gradient(135deg, #064E3B 0%, #0F766E 50%, #12355B 100%); border-radius:24px; padding:36px 40px; color:#ffffff; margin-bottom:32px; box-shadow:0 12px 36px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
          <div style="position:relative; z-index:2; max-width:850px;">
            <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.16); padding:4px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.6px; margin-bottom:14px; text-transform:uppercase;">
              ${window.getNEETIcon("dna", 14, 2, "#A7F3D0")}
              <span>NEET Medical Foundation • Grade 9–10 Pre-Med</span>
            </div>

            <h1 style="font-size:32px; font-weight:900; margin:0 0 12px; line-height:1.2; letter-spacing:-0.5px;">
              Module 02: Biology Foundations
            </h1>
            <p style="font-size:15.5px; line-height:1.7; color:#E6F4F1; margin:0 0 24px; max-width:760px;">
              From macromolecules to cellular systems. Step into a rigorous digital biology textbook and interactive laboratory covering the structural, chemical, and genetic foundations of life.
            </p>

            <!-- STATS PILLS -->
            <div style="display:flex; flex-wrap:wrap; gap:12px;">
              <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.2); border-radius:10px; padding:8px 16px; display:flex; align-items:center; gap:8px;">
                ${window.getNEETIcon("book-open", 16, 2, "#A7F3D0")}
                <span style="font-size:13px; font-weight:800;">7 Complete Chapters</span>
              </div>
              <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.2); border-radius:10px; padding:8px 16px; display:flex; align-items:center; gap:8px;">
                ${window.getNEETIcon("microscope", 16, 2, "#A7F3D0")}
                <span style="font-size:13px; font-weight:800;">8 Discovery Lab Stations</span>
              </div>
              <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.2); border-radius:10px; padding:8px 16px; display:flex; align-items:center; gap:8px;">
                ${window.getNEETIcon("check-circle", 16, 2, "#A7F3D0")}
                <span style="font-size:13px; font-weight:800;">Progress: ${completedCount}/7 Chapters (${percent}%)</span>
              </div>
            </div>
          </div>
        </div>

        <!-- SIGNATURE FEATURE: BIOLOGY DISCOVERY LAB BANNER -->
        <div style="background:linear-gradient(135deg, #F0FDFA 0%, #E6FFFA 100%); border:2px solid #0F766E; border-radius:20px; padding:28px 32px; margin-bottom:36px; box-shadow:0 6px 20px rgba(15, 118, 110, 0.08); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:20px;">
          <div style="max-width:680px;">
            <div style="display:inline-flex; align-items:center; gap:6px; background:#0F766E; color:#ffffff; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase; margin-bottom:8px;">
              ${window.getNEETIcon("cpu", 13, 2, "#ffffff")}
              <span>SIGNATURE LABORATORY ENVIRONMENT</span>
            </div>
            <h2 style="font-size:22px; font-weight:900; color:#12355B; margin:0 0 8px;">
              The Biology Discovery Lab (8 Active Virtual Stations)
            </h2>
            <p style="font-size:13.5px; color:#334155; line-height:1.6; margin:0;">
              Immerse yourself in our interactive laboratory benches: Classification of Life, Biological Hierarchy, Digital Microscopy (10x–100x), 3D Animal vs Plant Cells, Membrane Transport & Osmosis, Macromolecule Inspector, Enzyme Catalysis Kinetics, and 3D Mitosis Division.
            </p>
          </div>
          <div>
            <button type="button" id="btn-open-neet-m2-discovery-lab" class="btn-open-m2-lab-station" data-station="classification" style="background:#0F766E; color:#ffffff; border:none; border-radius:12px; padding:14px 26px; font-size:14.5px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:10px; box-shadow:0 6px 18px rgba(15, 118, 110, 0.3); transition:all 0.15s ease;">
              ${window.getNEETIcon("microscope", 18, 2, "#ffffff")}
              <span>Launch Discovery Lab</span>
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
              All 7 foundational chapters are immediately accessible for study, interactive exploration, and laboratory verification.
            </p>
          </div>
          <span style="font-size:12.5px; font-weight:850; color:#0F766E; background:#CCFBF1; padding:4px 12px; border-radius:999px;">
            All Chapters Unlocked
          </span>
        </div>

        <!-- CHAPTER CARDS LIST -->
        <div style="display:flex; flex-direction:column; gap:16px; margin-bottom:36px;">
          ${chapters.map(ch => {
            const isDone = completedSet.has(ch.id) || (state.neetCompletedChapterNums && state.neetCompletedChapterNums.includes(ch.num));
            return `
              <div class="neet-chapter-card" style="background:#ffffff; border:1.5px solid ${isDone ? '#86EFAC' : '#E2E8F0'}; border-radius:16px; padding:22px 24px; box-shadow:0 4px 12px rgba(18,53,91,0.04); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px; transition:border-color 0.2s ease;">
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
                  <button type="button" class="neet-btn-open-chapter" data-mod="2" data-seq="${ch.num}" data-ch="${ch.num}" style="background:#0F766E; color:#ffffff; border:none; border-radius:10px; padding:10px 20px; font-size:13.5px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 12px rgba(15, 118, 110, 0.2); transition:all 0.15s ease;">
                    <span>${isDone ? 'Review Chapter' : 'Start Chapter'}</span>
                    ${window.getNEETIcon("arrow-right", 14, 2, "#ffffff")}
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- MODULE 2 BIG MOCK MILESTONE ASSESSMENT CARD -->
        ${(() => {
          const studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 6;
          const mockStatus = (state && state.neetM2MockStatus) || (window.AppState && window.AppState.neetM2MockStatus);

          if (!mockStatus && !window._loadingNEETM2MockStatus) {
            window._loadingNEETM2MockStatus = true;
            fetch(`/api/neet/modules/2/mock/status?studentId=${studentId}`)
              .then(r => r.json())
              .then(d => {
                window._loadingNEETM2MockStatus = false;
                if (d && d.success) {
                  if (state) state.neetM2MockStatus = d;
                  if (window.AppState) window.AppState.neetM2MockStatus = d;
                  if (typeof window.refreshNEETView === "function") window.refreshNEETView();
                }
              })
              .catch(() => { window._loadingNEETM2MockStatus = false; });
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
            statusBadgeHtml = `<span style="background:#DCFCE7; color:#166534; border:1px solid #BBF7D0; padding:4px 12px; border-radius:999px; font-size:11.5px; font-weight:850;">MODULE 2 MOCK PASSED ✓ (${bestScore}/30)</span>`;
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
            <div class="neet-m2-mock-banner-card" style="background: linear-gradient(135deg, #F0FDFA 0%, #E8F7F3 50%, #E0F2FE 100%); border: 2px solid #0F766E; border-radius: 20px; padding: 28px 32px; box-shadow: 0 10px 25px -5px rgba(15, 118, 110, 0.12);">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:20px;">
                <div style="max-width:720px;">
                  <div style="display:inline-flex; align-items:center; gap:8px; background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:12px;">
                    ${window.getNEETIcon("award", 13, 2, "#ffffff")}
                    <span>NEET Foundation • Module 2 Milestone Assessment</span>
                  </div>
                  <h2 style="font-size:24px; font-weight:900; color:#12355B; margin:0 0 8px; line-height:1.3;">
                    Module 2 Big Mock: Biology Foundations Grand Challenge
                  </h2>
                  <p style="font-size:14px; line-height:1.6; color:#334155; margin:0 0 16px;">
                    Verify your comprehensive understanding of biological systems, cellular organization, organelles, transport, biomolecules, enzymes, and cell division across all 7 foundational chapters.
                  </p>

                  <!-- Rules Pills -->
                  <div style="display:flex; flex-wrap:wrap; gap:10px; font-size:12.5px; font-weight:750;">
                    <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; padding:5px 12px; border-radius:8px; display:inline-flex; align-items:center; gap:6px;">
                      ${window.getNEETIcon("clipboard", 13, 2, "#0F766E")}
                      30 Single-Correct Questions
                    </span>
                    <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; padding:5px 12px; border-radius:8px; display:inline-flex; align-items:center; gap:6px;">
                      ${window.getNEETIcon("clock", 13, 2, "#0F766E")}
                      40 Minutes (Server Timer)
                    </span>
                    <span style="background:#ffffff; border:1px solid #CBD5E1; color:#16A34A; padding:5px 12px; border-radius:8px; display:inline-flex; align-items:center; gap:6px;">
                      ${window.getNEETIcon("check-circle", 13, 2, "#16A34A")}
                      21/30 to Pass (70%)
                    </span>
                    <span style="background:#ffffff; border:1px solid #CBD5E1; color:#64748B; padding:5px 12px; border-radius:8px; display:inline-flex; align-items:center; gap:6px;">
                      No Negative Marking
                    </span>
                  </div>
                </div>

                <div style="text-align:center; min-width:220px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px; padding-top:8px;">
                  ${statusBadgeHtml}
                  <button id="btn-start-neet-m2-mock" class="neet-btn-start-mock" data-mod="2" style="background:#0F766E; color:#ffffff; border:none; border-radius:12px; padding:14px 28px; font-size:15px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 6px 18px rgba(15, 118, 110, 0.3); transition:all 0.2s ease;">
                    <span>${btnText}</span>
                    ${window.getNEETIcon("arrow-right", 16, 2.5, "#ffffff")}
                  </button>
                  ${attemptsCount > 0 && mockStatus && mockStatus.latestAttempt ? `
                    <button id="btn-view-neet-m2-latest-result" class="neet-btn-view-result" data-att-id="${mockStatus.latestAttempt.id}" data-mod="2" style="background:transparent; color:#0F766E; border:1.5px solid #0F766E; border-radius:8px; padding:6px 14px; font-size:12px; font-weight:800; cursor:pointer;">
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

  // -------------------------------------------------------------------------
  // 2. RENDER MODULE 2 CHAPTER VIEW (Wrapper & Chapter Content Router)
  // -------------------------------------------------------------------------
  window.renderNEETM2ChapterView = function(state, chSeq) {
    if (!state) state = window.AppState || {};
    const chNum = Number(chSeq || state.neetActiveChapterNum || state.neetActiveChapterSeq || (window.AppState && window.AppState.neetActiveChapterSeq) || 1);
    const chapterMeta = (window.NEET_M2_CHAPTERS || []).find(c => c.num === chNum) || window.NEET_M2_CHAPTERS[0];
    const completedSet = new Set((state.neetCompletedChapters || (window.AppState && window.AppState.neetCompletedChapters) || []).map(id => Number(id)));
    const isCompleted = completedSet.has(chapterMeta.id) || (state.neetCompletedChapterNums && state.neetCompletedChapterNums.includes(chNum));

    // Schedule chapter interactions
    setTimeout(() => {
      if (typeof window.initM2ChapterInteractions === "function") {
        window.initM2ChapterInteractions(chNum);
      }
      // Load saved quiz state from server
      const studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 6;
      fetch(`/api/neet/modules/2/chapters/${chNum}/quiz-state?studentId=${studentId}`)
        .then(r => r.json())
        .then(d => {
          if (d && d.hasAttempt && d.metadata && d.metadata.answers) {
            Object.entries(d.metadata.answers).forEach(([qid, ans]) => {
              const qBlock = document.querySelector(`.neet-m2-mcq-block[data-qid="${qid}"], .neet-m2-mcq-card[data-qid="${qid}"]`);
              if (qBlock) {
                const optBtn = qBlock.querySelector(`[data-opt="${ans}"]`);
                if (optBtn) {
                  const correctOpt = qBlock.getAttribute("data-correct") || (d.metadata.results && d.metadata.results[qid] && d.metadata.results[qid].correct);
                  const isCorrect = ans === correctOpt;
                  optBtn.style.borderColor = isCorrect ? "#16A34A" : "#DC2626";
                  optBtn.style.background = isCorrect ? "#F0FDF4" : "#FEF2F2";
                  optBtn.style.color = isCorrect ? "#15803D" : "#B91C1C";
                  if (!isCorrect && correctOpt) {
                    const cBtn = qBlock.querySelector(`[data-opt="${correctOpt}"]`);
                    if (cBtn) {
                      cBtn.style.borderColor = "#16A34A";
                      cBtn.style.background = "#F0FDF4";
                      cBtn.style.color = "#15803D";
                    }
                  }
                  const fbBox = qBlock.querySelector(".neet-m2-mcq-feedback, .neet-m2-mcq-expl");
                  const rationale = (d.metadata.results && d.metadata.results[qid] && d.metadata.results[qid].rationale) || "";
                  if (fbBox) {
                    fbBox.style.display = "block";
                    fbBox.style.background = isCorrect ? "#DCFCE7" : "#FEF2F2";
                    fbBox.style.border = isCorrect ? "1.5px solid #86EFAC" : "1.5px solid #FECACA";
                    fbBox.style.color = isCorrect ? "#166534" : "#991B1B";
                    fbBox.innerHTML = isCorrect
                      ? `<strong>Previously Verified (Option ${ans}):</strong> Correct. ${rationale}`
                      : `<strong>Saved Answer (Option ${ans}):</strong> The correct choice is Option ${correctOpt}. ${rationale}`;
                  }
                }
              }
            });
          }
        }).catch(() => {});
    }, 60);

    // Render inner content from chapter specific renderer
    let innerContent = "";
    if (chNum === 1 && window.renderNEETM2Chapter1) {
      innerContent = window.renderNEETM2Chapter1(state, chapterMeta, isCompleted, true);
    } else if (chNum === 2 && window.renderNEETM2Chapter2) {
      innerContent = window.renderNEETM2Chapter2(state, chapterMeta, isCompleted, true);
    } else if (chNum === 3 && window.renderNEETM2Chapter3) {
      innerContent = window.renderNEETM2Chapter3(state, chapterMeta, isCompleted, true);
    } else if (chNum === 4 && window.renderNEETM2Chapter4) {
      innerContent = window.renderNEETM2Chapter4(state, chapterMeta, isCompleted, true);
    } else if (chNum === 5 && window.renderNEETM2Chapter5) {
      innerContent = window.renderNEETM2Chapter5(state, chapterMeta, isCompleted, true);
    } else if (chNum === 6 && window.renderNEETM2Chapter6) {
      innerContent = window.renderNEETM2Chapter6(state, chapterMeta, isCompleted, true);
    } else if (chNum === 7 && window.renderNEETM2Chapter7) {
      innerContent = window.renderNEETM2Chapter7(state, chapterMeta, isCompleted, true);
    } else {
      innerContent = `<div style="padding:40px; text-align:center;">Chapter ${chNum} content loading...</div>`;
    }

    const prevCh = chNum > 1 ? chNum - 1 : null;
    const nextCh = chNum < 7 ? chNum + 1 : null;

    return `
      <div class="neet-m2-chapter-view-wrapper animate-fade-in" style="max-width:1100px; margin:0 auto; padding:20px 20px 80px;">
        
        <!-- BREADCRUMB & NAVIGATION BAR -->
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:24px; padding-bottom:16px; border-bottom:1px solid #E2E8F0;">
          <div style="display:flex; align-items:center; gap:8px; font-size:13.5px; font-weight:750; color:#64748B;">
            <a href="#" class="neet-btn-back-to-module" data-mod="2" style="color:#0F766E; text-decoration:none; display:inline-flex; align-items:center; gap:4px;">
              ${window.getNEETIcon("arrow-left", 14, 2, "#0F766E")}
              <span>Module 02 Overview</span>
            </a>
            <span>/</span>
            <span style="color:#12355B;">Chapter 0${chNum}</span>
          </div>

          <div style="display:flex; align-items:center; gap:10px;">
            <button type="button" class="btn-open-m2-lab-station" data-station="${chNum === 1 ? 'classification' : (chNum === 2 ? 'hierarchy' : (chNum === 3 ? 'microscope' : (chNum === 4 ? 'cell3d' : (chNum === 5 ? 'membrane' : (chNum === 6 ? 'macromolecules' : 'mitosis')))))}" style="background:#E6FFFA; color:#0F766E; border:1px solid #99F6E4; border-radius:8px; padding:7px 14px; font-size:12.5px; font-weight:800; cursor:pointer; display:inline-flex; align-items:center; gap:6px;">
              ${window.getNEETIcon("microscope", 14, 2, "#0F766E")}
              <span>Open Lab Station 0${chNum}</span>
            </button>
          </div>
        </div>

        <!-- CHAPTER CONTENT BODY -->
        <div class="neet-m2-chapter-body-container">
          ${innerContent}
        </div>

        <!-- BOTTOM CHAPTER STEPPER & NAVIGATION -->
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px; margin-top:48px; padding-top:24px; border-top:1.5px solid #E2E8F0;">
          <div>
            ${prevCh ? `
              <button type="button" class="neet-btn-open-chapter" data-mod="2" data-seq="${prevCh}" data-ch="${prevCh}" style="background:#ffffff; border:1.5px solid #CBD5E1; color:#334155; border-radius:10px; padding:10px 18px; font-size:13.5px; font-weight:800; cursor:pointer; display:inline-flex; align-items:center; gap:8px;">
                ${window.getNEETIcon("arrow-left", 14, 2, "#334155")}
                <span>Previous: Chapter 0${prevCh}</span>
              </button>
            ` : `
              <button type="button" class="neet-btn-back-to-module" data-mod="2" style="background:#ffffff; border:1.5px solid #CBD5E1; color:#334155; border-radius:10px; padding:10px 18px; font-size:13.5px; font-weight:800; cursor:pointer; display:inline-flex; align-items:center; gap:8px;">
                ${window.getNEETIcon("arrow-left", 14, 2, "#334155")}
                <span>Back to Module 02</span>
              </button>
            `}
          </div>

          <div>
            ${nextCh ? `
              <button type="button" class="neet-btn-open-chapter" data-mod="2" data-seq="${nextCh}" data-ch="${nextCh}" style="background:#0F766E; color:#ffffff; border:none; border-radius:10px; padding:11px 22px; font-size:14px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 12px rgba(15, 118, 110, 0.25);">
                <span>Next: Chapter 0${nextCh}</span>
                ${window.getNEETIcon("arrow-right", 15, 2, "#ffffff")}
              </button>
            ` : `
              <button type="button" id="btn-start-neet-m2-mock" class="neet-btn-start-mock" data-mod="2" style="background:#0F766E; color:#ffffff; border:none; border-radius:10px; padding:11px 22px; font-size:14px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 12px rgba(15, 118, 110, 0.25);">
                <span>Take Module 02 Big Mock</span>
                ${window.getNEETIcon("award", 15, 2, "#ffffff")}
              </button>
            `}
          </div>
        </div>

      </div>
    `;
  };

  // -------------------------------------------------------------------------
  // 3. RENDER ACTIVE MODULE 2 BIG MOCK EXAM INTERFACE
  // -------------------------------------------------------------------------
  window.renderNEETM2MockExamHTML = function(state, modSeq = 2) {
    if (!state) state = window.AppState || {};
    const mock = state.activeNEETMock || (window.AppState && window.AppState.activeNEETMock);
    if (!mock || !mock.questions || mock.questions.length === 0) {
      return `
        <div style="padding:60px 20px; text-align:center; max-width:600px; margin:0 auto;">
          <div class="spinner color-primary" style="margin:0 auto 16px;"></div>
          <h3 style="font-size:18px; font-weight:800; color:#12355B;">Loading Module 2 Big Mock...</h3>
          <p style="color:#64748B; font-size:14px;">Preparing 30 single-correct Biology Foundations questions and server timer.</p>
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

    // Module 2 Exact Chapter Names
    const chNames = [
      "The Science of Life — What Makes Something Living?",
      "From Atoms to Life — The Organization of Living Systems",
      "The Cell — The Basic Unit of Life",
      "Inside the Cell — Organelles and Their Jobs",
      "The Cell Membrane — Movement, Transport and Balance",
      "The Chemistry of Life — Biomolecules and Enzymes",
      "Cell Growth and Division — How Cells Continue Life"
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

    // Options A, B, C, D
    const options = [
      { key: "A", text: q.option_a },
      { key: "B", text: q.option_b },
      { key: "C", text: q.option_c },
      { key: "D", text: q.option_d }
    ];

    const optionsHTML = options.map(opt => {
      const isSel = selectedOpt === opt.key;
      return `
        <div class="neet-mock-opt-card ${isSel ? 'selected' : ''}" data-opt-key="${opt.key}" tabindex="0" role="radio" aria-checked="${isSel}">
          <div class="neet-mock-opt-badge">${opt.key}</div>
          <div class="neet-mock-opt-text">${opt.text}</div>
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
            <h3 style="font-size:21px; font-weight:850; color:#12355B; margin:0 0 8px;">Submit Module 2 Big Mock?</h3>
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
              BIOLOGY FOUNDATIONS • MODULE 2 BIG MOCK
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
                ${window.formatNEETMockTimer(mock.remainingSeconds)}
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

  // -------------------------------------------------------------------------
  // 4. RENDER COMPREHENSIVE MODULE 2 BIG MOCK RESULT DASHBOARD
  // -------------------------------------------------------------------------
  window.renderNEETM2MockResultHTML = function(state, modSeq = 2) {
    if (!state) state = window.AppState || {};
    const res = state.neetMockResult || (window.AppState && window.AppState.neetMockResult);
    if (!res) {
      return `
        <div style="padding:60px 20px; text-align:center; max-width:600px; margin:0 auto;">
          <p style="color:#64748B;">No mock test result found for Module 2.</p>
          <button id="btn-back-to-module2-from-result" class="neet-btn-back-module" data-mod="2" style="background:#0F766E; color:#ffffff; border:none; padding:10px 20px; border-radius:8px; font-weight:800; cursor:pointer;">
            ← Return to Module 2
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
          <button id="btn-back-to-module2-from-result" class="neet-btn-back-module" data-mod="2" style="background:#ffffff; border:1.5px solid #CBD5E1; color:#334155; padding:8px 16px; border-radius:8px; font-size:13px; font-weight:750; cursor:pointer; display:inline-flex; align-items:center; gap:6px;">
            ${window.getNEETIcon("arrow-left", 14, 2, "#334155")}
            <span>Back to Module 2</span>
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
                ${isPass ? 'Assessment Passed • Module 2 Complete' : 'Assessment Result • Retry Available'}
              </div>
              <h1 style="font-size:30px; font-weight:900; margin:0 0 6px; letter-spacing:-0.5px; line-height:1.2;">
                ${isPass ? 'Module 2 Big Mock Passed' : 'Module 2 Big Mock Not Passed'}
              </h1>
              <div style="font-size:15px; font-weight:700; opacity:0.95; margin-bottom:8px;">
                Biology Foundations
              </div>
              <p style="font-size:14px; opacity:0.9; margin:0; max-width:620px; line-height:1.6;">
                ${isPass 
                  ? 'Congratulations! You demonstrated a comprehensive understanding of biological systems, cellular organization, organelles, transport, biomolecules, enzymes, and cell division across all 7 foundational chapters.' 
                  : 'A score of 70% (21/30 correct answers) is required to pass the Module 2 Big Mock. Review your chapter analysis below, strengthen your understanding, and retry the assessment.'}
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
                <span>Continue to Next Module</span>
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
            <div style="font-size:26px; font-weight:900; color:#0F766E;">${window.formatNEETMockTimer(timeUsedSec)}</div>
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
  // 5. GLOBAL MOCK DELEGATION WRAPPERS (DISPATCHES M2 vs M1)
  // -------------------------------------------------------------------------
  const origRenderExam = window.renderNEETMockExamHTML;
  window.renderNEETMockExamHTML = function(state, modSeq = 1) {
    const curMod = (state && state.neetActiveModuleSeq) || (window.AppState && window.AppState.neetActiveModuleSeq) || modSeq;
    if (curMod === 2) {
      return window.renderNEETM2MockExamHTML(state, 2);
    }
    return origRenderExam ? origRenderExam(state, modSeq) : "";
  };

  const origRenderResult = window.renderNEETMockResultHTML;
  window.renderNEETMockResultHTML = function(state, modSeq = 1) {
    const curMod = (state && state.neetActiveModuleSeq) || (window.AppState && window.AppState.neetActiveModuleSeq) || modSeq;
    if (curMod === 2) {
      return window.renderNEETM2MockResultHTML(state, 2);
    }
    return origRenderResult ? origRenderResult(state, modSeq) : "";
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

  const origSubmitNEETModuleMock = window.submitNEETModuleMock;
  window.submitNEETModuleMock = async function(moduleId = 1, isAutoSubmit = false) {
    if (window.AppState) {
      window.AppState.neetActiveModuleSeq = moduleId;
    }
    if (origSubmitNEETModuleMock) {
      await origSubmitNEETModuleMock(moduleId, isAutoSubmit);
      if (moduleId === 2 && window.AppState && window.AppState.neetMockResult) {
        const data = window.AppState.neetMockResult;
        if (!window.AppState.neetM2MockStatus) {
          window.AppState.neetM2MockStatus = {
            success: true,
            moduleId: 2,
            totalQuestions: 30,
            isUnlocked: true,
            attemptsCount: 0,
            hasActiveAttempt: false,
            hasPassed: false,
            bestScore: 0,
            latestAttempt: null
          };
        }
        window.AppState.neetM2MockStatus.attemptsCount = (window.AppState.neetM2MockStatus.attemptsCount || 0) + 1;
        window.AppState.neetM2MockStatus.hasActiveAttempt = false;
        if (data.passStatus) {
          window.AppState.neetM2MockStatus.hasPassed = true;
          window.AppState.neetM2MockStatus.bestScore = Math.max(window.AppState.neetM2MockStatus.bestScore || 0, data.score);
        }
        window.AppState.neetM2MockStatus.latestAttempt = data;
        if (typeof window.refreshNEETView === "function") window.refreshNEETView();
      }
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

  // -------------------------------------------------------------------------
  // 6. ATTACH DYNAMIC EVENT LISTENERS (CAPTURE-PHASE MASTER ROUTER)
  // -------------------------------------------------------------------------
  window.attachNEETM2EventListeners = function() {
    if (window._neetM2ListenersAttached) return;
    window._neetM2ListenersAttached = true;
    console.log("Attaching NEET Module 2 Capture-Phase Delegated Event Listeners...");

    // Helper to get active student ID
    function getNEETStudentId() {
      if (window.AppState && window.AppState.user) {
        return window.AppState.user.id || window.AppState.user.rollNumber || 6;
      }
      return 6;
    }

    // Unified Capture-Phase Click Router
    document.addEventListener("click", function(e) {
      const state = window.AppState || {};

      // A) Back to All Modules
      const backMods = e.target.closest(".neet-btn-back-to-modules, .neet-btn-back-modules, [data-view='modules']");
      if (backMods) {
        e.preventDefault();
        e.stopPropagation();
        if (window.AppState) window.AppState.neetViewMode = "modules";
        if (typeof window.refreshNEETView === "function") window.refreshNEETView();
        else if (typeof window.switchView === "function") window.switchView("neet");
        return;
      }

      // B) Back to Module 2 Overview
      const backMod = e.target.closest(".neet-btn-back-to-module, .neet-btn-back-module, [data-view='module_detail'], #btn-back-to-m2-from-lab, #btn-back-to-module2-from-result");
      if (backMod) {
        const m = backMod.getAttribute("data-mod") || "2";
        if (m === "2" || (window.AppState && window.AppState.neetActiveModuleSeq === 2)) {
          e.preventDefault();
          e.stopPropagation();
          if (window.AppState) {
            window.AppState.neetViewMode = "module_detail";
            window.AppState.neetActiveModuleSeq = 2;
          }
          if (typeof window.refreshNEETView === "function") window.refreshNEETView();
          else if (typeof window.switchView === "function") window.switchView("neet");
          return;
        }
      }

      // C) Open Specific Chapter in Module 2
      const chBtn = e.target.closest(".neet-btn-open-chapter, [data-action='open-neet-chapter']");
      if (chBtn) {
        const modId = parseInt(chBtn.getAttribute("data-mod"), 10) || (window.AppState && window.AppState.neetActiveModuleSeq) || 2;
        if (modId === 2) {
          e.preventDefault();
          e.stopPropagation();
          const targetCh = parseInt(chBtn.getAttribute("data-seq") || chBtn.getAttribute("data-ch"), 10) || 1;
          if (window.AppState) {
            window.AppState.neetViewMode = "chapter";
            window.AppState.neetActiveModuleSeq = 2;
            window.AppState.neetActiveChapterSeq = targetCh;
          }
          if (typeof window.refreshNEETView === "function") window.refreshNEETView();
          else if (typeof window.switchView === "function") window.switchView("neet");
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
      }

      // D) Open Discovery Lab
      const openLabBtn = e.target.closest("#btn-open-neet-m2-discovery-lab, #btn-top-open-discovery-lab, .btn-open-m2-lab-station");
      if (openLabBtn) {
        e.preventDefault();
        e.stopPropagation();
        const station = openLabBtn.getAttribute("data-station") || "classification";
        if (typeof window.openNEETM2DiscoveryLab === "function") {
          window.openNEETM2DiscoveryLab(station);
        }
        return;
      }

      // E) START / RESUME MODULE 2 BIG MOCK
      const startM2MockBtn = e.target.closest("#btn-start-neet-m2-mock, .neet-btn-start-mock[data-mod='2']");
      if (startM2MockBtn) {
        e.preventDefault();
        e.stopPropagation();
        if (window.AppState) {
          window.AppState.neetActiveModuleSeq = 2;
        }
        if (typeof window.startNEETModuleMock === "function") {
          window.startNEETModuleMock(2);
        }
        return;
      }

      // F) VIEW MODULE 2 PAST ATTEMPT RESULT
      const viewM2ResultBtn = e.target.closest("#btn-view-neet-m2-latest-result, .neet-btn-view-result[data-mod='2']");
      if (viewM2ResultBtn) {
        e.preventDefault();
        e.stopPropagation();
        const attId = parseInt(viewM2ResultBtn.getAttribute("data-att-id"), 10);
        if (attId && typeof window.loadNEETMockAttemptReview === "function") {
          if (window.AppState) window.AppState.neetActiveModuleSeq = 2;
          window.loadNEETMockAttemptReview(attId, 2);
        }
        return;
      }

      // G) RETRY BIG MOCK (FROM RESULT SCREEN)
      const retryMockBtn = e.target.closest("#btn-result-retry-neet-mock");
      if (retryMockBtn) {
        const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || 2;
        if (curMod === 2) {
          e.preventDefault();
          e.stopImmediatePropagation();
          if (typeof window.startNEETModuleMock === "function") {
            window.startNEETModuleMock(2, true);
          }
          return;
        }
      }

      // H) CONTINUE TO NEXT MODULE (FROM RESULT SCREEN)
      const contNextBtn = e.target.closest("#btn-result-continue-next-module");
      if (contNextBtn) {
        const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || 2;
        if (curMod === 2) {
          e.preventDefault();
          e.stopImmediatePropagation();
          if (window.AppState) window.AppState.neetViewMode = "modules";
          if (typeof window.refreshNEETView === "function") window.refreshNEETView();
          else if (typeof window.switchView === "function") window.switchView("neet");
          return;
        }
      }

      // I) SCROLL TO REVIEWS (FROM RESULT SCREEN)
      const scrollReviewsBtn = e.target.closest("#btn-scroll-to-reviews");
      if (scrollReviewsBtn) {
        e.preventDefault();
        e.stopImmediatePropagation();
        const el = document.getElementById("neet-mock-reviews-anchor");
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        return;
      }

      // J) REVIEW FILTER BUTTONS (FROM RESULT SCREEN)
      const filterBtn = e.target.closest(".neet-review-filter-btn");
      if (filterBtn) {
        e.preventDefault();
        e.stopImmediatePropagation();
        const filterVal = filterBtn.getAttribute("data-review-filter") || "all";
        if (window.AppState) window.AppState.neetMockReviewFilter = filterVal;
        if (typeof window.refreshNEETView === "function") window.refreshNEETView();
        return;
      }

      // L) MCQ Option Click Handler (Universal for all 7 chapters, Instant Feedback & Backend Sync)
      const optBtn = e.target.closest(".neet-m2-opt-btn, .neet-m2-opt-card, .neet-m2-mcq-option");
      if (optBtn) {
        e.preventDefault();
        e.stopPropagation();
        const card = optBtn.closest(".neet-m2-mcq-block, .neet-m2-mcq-card");
        if (!card) return;

        const chNum = Number((window.AppState && window.AppState.neetActiveChapterSeq) || 1);
        const mcqIdx = card.getAttribute("data-mcq") || (card.getAttribute("data-qid") ? card.getAttribute("data-qid").split("_q")[1] : "1");
        const qid = card.getAttribute("data-qid") || `m2_ch${chNum}_q${mcqIdx}`;
        
        // Determine correct answer
        let isCorrect = false;
        let correctOpt = card.getAttribute("data-correct");
        if (optBtn.hasAttribute("data-correct")) {
          isCorrect = optBtn.getAttribute("data-correct") === "true";
          if (isCorrect) {
            correctOpt = optBtn.getAttribute("data-opt");
          } else {
            const cElem = card.querySelector(`[data-correct="true"]`);
            if (cElem) correctOpt = cElem.getAttribute("data-opt");
          }
        } else if (correctOpt) {
          isCorrect = optBtn.getAttribute("data-opt") === correctOpt;
        }

        const selectedOpt = optBtn.getAttribute("data-opt") || "A";
        const fbBox = card.querySelector(".neet-m2-mcq-feedback, .neet-m2-mcq-expl");

        // Reset sibling options in this block
        card.querySelectorAll(".neet-m2-opt-btn, .neet-m2-opt-card, .neet-m2-mcq-option").forEach(b => {
          b.style.borderColor = "#CBD5E1";
          b.style.background = "#ffffff";
          b.style.color = "#334155";
        });

        // Highlight chosen option
        if (isCorrect) {
          optBtn.style.borderColor = "#16A34A";
          optBtn.style.background = "#F0FDF4";
          optBtn.style.color = "#15803D";
          if (fbBox) {
            fbBox.style.display = "block";
            fbBox.style.background = "#DCFCE7";
            fbBox.style.border = "1.5px solid #86EFAC";
            fbBox.style.color = "#166534";
            fbBox.innerHTML = `<strong>Correct (Option ${selectedOpt})!</strong> Outstanding reasoning. This directly aligns with NEET foundational principles.`;
          }
        } else {
          optBtn.style.borderColor = "#DC2626";
          optBtn.style.background = "#FEF2F2";
          optBtn.style.color = "#B91C1C";
          const correctBtn = card.querySelector(`[data-opt="${correctOpt}"], [data-correct="true"]`);
          if (correctBtn) {
            correctBtn.style.borderColor = "#16A34A";
            correctBtn.style.background = "#F0FDF4";
            correctBtn.style.color = "#15803D";
          }
          if (fbBox) {
            fbBox.style.display = "block";
            fbBox.style.background = "#FEF2F2";
            fbBox.style.border = "1.5px solid #FECACA";
            fbBox.style.color = "#991B1B";
            fbBox.innerHTML = `<strong>Incorrect (Selected Option ${selectedOpt}).</strong> The correct choice is Option ${correctOpt}. Review the core concept above.`;
          }
        }

        // Persist to server
        const studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 6;
        fetch(`/api/neet/modules/2/chapters/${chNum}/quiz`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            studentId: parseInt(studentId, 10),
            answers: { [qid]: selectedOpt }
          })
        }).then(r => r.json()).then(d => {
          console.log("NEET Module 2 Quiz Answer Persisted to Server:", d);
          if (d && d.results && d.results[qid] && d.results[qid].rationale && fbBox) {
            const rText = d.results[qid].rationale;
            if (isCorrect) {
              fbBox.innerHTML = `<strong>Correct (Option ${selectedOpt})!</strong> ${rText}`;
            } else {
              fbBox.innerHTML = `<strong>Incorrect (Selected Option ${selectedOpt}).</strong> The correct choice is Option ${correctOpt}. ${rText}`;
            }
          }
        }).catch(err => {
          console.error("Error persisting quiz answer:", err);
        });
        return;
      }

      // M) Chapter Completion Button Click Handler (Server-side Persistence)
      const compBtn = e.target.closest("[id^='btn-complete-neet-m2-ch']");
      if (compBtn) {
        e.preventDefault();
        e.stopPropagation();
        const chId = compBtn.getAttribute("data-chid") || 162;
        const studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 6;
        
        compBtn.disabled = true;
        compBtn.innerHTML = `<span>Saving to Server...</span>`;

        fetch(`/api/neet/chapters/${chId}/complete`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            studentId: parseInt(studentId, 10),
            contentViewed: true,
            interactiveCompleted: true,
            knowledgeCheckCompleted: true
          })
        })
        .then(res => res.json())
        .then(data => {
          console.log("Chapter completion response:", data);
          if (window.AppState) {
            if (!window.AppState.neetCompletedChapters) window.AppState.neetCompletedChapters = [];
            window.AppState.neetCompletedChapters.push(Number(chId));
          }
          
          compBtn.style.background = "#15803D";
          compBtn.innerHTML = `<span>Verified & Completed ✓</span>`;
          
          if (window.showToast) {
            window.showToast("Progress Saved! Chapter marked as completed on server.", "success");
          }
        })
        .catch(err => {
          console.error("Error saving chapter completion:", err);
          compBtn.disabled = false;
          compBtn.innerHTML = `<span>Retry Completion</span>`;
        });
        return;
      }

    }, true); // Use capture phase so clicks are handled reliably
  };

  // Auto-attach listeners on script load
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", window.attachNEETM2EventListeners);
  } else {
    window.attachNEETM2EventListeners();
  }

})();
