// =========================================================================
// NEET FOUNDATION — VECTOR-STYLE BIOLOGICAL & MEDICAL FLOWCHARTS ENGINE
// Clean curved vector paths, soft medical color palettes, biological icons
// Zero emojis • Interactive node inspection • Responsive SVG architecture
// =========================================================================

(function() {
  "use strict";

  // Flowchart data registry
  const NEET_FLOWCHARTS = {
    career_path: {
      id: "career_path",
      title: "The Path from High School to MBBS & Medical Specialist",
      category: "Medical Career Architecture",
      subtitle: "A step-by-step roadmap from school scientific foundations to hospital clinical consultant",
      color: "#0F766E",
      accent: "#E8F7F3",
      nodes: [
        {
          id: "step_school",
          num: "01",
          title: "High School Foundation",
          badge: "Class 6 – 10",
          icon: "book-open",
          summary: "Develop first-principles thinking, natural observation, and biological curiosity without rote memorization.",
          details: "Master fundamental biology (cell structures, life processes, taxonomy), core physics (mechanics, optics, fluids), and foundational chemistry (atoms, reactions, solutions). Build cognitive stamina and habits of inquiry.",
          tags: ["Core Science", "Inquiry Habit", "Zero Cramming"]
        },
        {
          id: "step_neet_ug",
          num: "02",
          title: "NEET-UG Qualifying Gate",
          badge: "Class 11 – 12",
          icon: "target",
          summary: "Standardized national entrance examination assessing conceptual speed, accuracy, and syllabus mastery.",
          details: "720-mark national benchmark covering NCERT Physics, Chemistry, and Biology (Botany & Zoology). Tests deep application, graphical analysis, numerical problem-solving, and negative-marking risk management.",
          tags: ["720 Marks", "Biology (360)", "Physics & Chem"]
        },
        {
          id: "step_mbbs",
          num: "03",
          title: "MBBS Undergraduate Course",
          badge: "5.5 Years Total",
          icon: "stethoscope",
          summary: "Rigorous university medical training spanning pre-clinical, para-clinical, and clinical sciences.",
          details: "Phase 1: Anatomy, Physiology, Biochemistry. Phase 2: Pathology, Microbiology, Pharmacology, Forensic Medicine. Phase 3: General Medicine, Surgery, Obstetrics & Gynecology, Pediatrics, Ophthalmology, ENT, Community Medicine.",
          tags: ["19 Subjects", "Cadaveric Anatomy", "Hospital Wards"]
        },
        {
          id: "step_internship",
          num: "04",
          title: "Compulsory Rotatory Internship",
          badge: "1 Full Year",
          icon: "clipboard",
          summary: "Hands-on supervised clinical practice across core hospital departments and emergency centers.",
          details: "Interns manage emergency admissions, monitor ICU vitals, assist in operating theaters, draw blood cultures, insert IV lines, and serve in rural health centers under senior medical registrar supervision.",
          tags: ["Emergency Duty", "Ward Rounds", "Clinical Procedures"]
        },
        {
          id: "step_next_pg",
          num: "05",
          title: "NExT / NEET-PG Licensing Gate",
          badge: "National Exit Exam",
          icon: "award",
          summary: "Comprehensive clinical knowledge and diagnostic decision-making assessment for licensing and PG entry.",
          details: "Evaluates clinical case problem-solving, diagnostic judgment, and ethical decision-making. High scores determine merit allotment for competitive postgraduate clinical residency seats.",
          tags: ["Licensure", "Merit Rank", "Clinical Reasoning"]
        },
        {
          id: "step_residency",
          num: "06",
          title: "Post-Graduate Residency (MD / MS)",
          badge: "3 Years Residency",
          icon: "heart-pulse",
          summary: "Intense specialization in a specific medical or surgical discipline with extensive clinical autonomy.",
          details: "MD tracks (Cardiology, Internal Medicine, Pediatrics, Radiology) focus on non-operative clinical mastery. MS tracks (General Surgery, Orthopedics, Ophthalmology, ENT) focus on operative techniques and surgical management.",
          tags: ["MD / MS", "Specialist License", "Surgical Training"]
        },
        {
          id: "step_fellowship",
          num: "07",
          title: "Super-Specialist / Consultant",
          badge: "DM / MCh / Fellowship",
          icon: "microscope",
          summary: "Apex tier of modern clinical medicine, tertiary referral leadership, and medical research.",
          details: "Advanced 3-year tertiary training (e.g., Cardiothoracic Surgery, Interventional Cardiology, Neuro-surgery, Pediatric Oncology). Consultants direct hospital units, pioneer surgical trials, and mentor junior surgeons.",
          tags: ["DM / MCh", "Tertiary Care", "Academic Research"]
        }
      ]
    },

    cardiovascular: {
      id: "cardiovascular",
      title: "Cardiovascular Dual-Loop Circuit",
      category: "Human Physiology Flow",
      subtitle: "Systemic and pulmonary hemodynamics: oxygenation, pressure gradients, and cellular delivery",
      color: "#E05A5A",
      accent: "#FFF1F2",
      nodes: [
        {
          id: "cv_venous",
          num: "01",
          title: "Systemic Venous Return",
          badge: "Deoxygenated Blood",
          icon: "activity",
          summary: "Low-pressure return of deoxygenated blood carrying metabolic waste products from body tissues.",
          details: "Superior Vena Cava collects venous blood from head, neck, and upper limbs; Inferior Vena Cava collects blood from trunk, viscera, and lower extremities. Blood pressure is low (~2-6 mmHg) with high $CO_2$ tension.",
          tags: ["SVC & IVC", "$pCO_2 \\approx 45\\text{ mmHg}$", "Low Pressure"]
        },
        {
          id: "cv_right_heart",
          num: "02",
          title: "Right Heart Chambers",
          badge: "Atrium & Ventricle",
          icon: "heart-pulse",
          summary: "Right Atrium receives venous blood $\\to$ Tricuspid Valve $\\to$ Right Ventricle $\\to$ Pulmonary Valve.",
          details: "Right Ventricle contracts with moderate pressure (~25 mmHg systolic) to propel blood through the pulmonary semilunar valve into the Pulmonary Arteries toward both lungs without overwhelming thin alveolar beds.",
          tags: ["Tricuspid Valve", "RV Systole ~25 mmHg", "Pulmonary Artery"]
        },
        {
          id: "cv_pulmonary",
          num: "03",
          title: "Pulmonary Gas Exchange",
          badge: "Alveolar Capillary Bed",
          icon: "activity",
          summary: "Diffusion of carbon dioxide out of erythrocytes and binding of fresh alveolar oxygen to hemoglobin.",
          details: "Thin respiratory membrane (alveolar epithelium, basement membrane, capillary endothelium <0.5 $\\mu$m) enables rapid passive gas diffusion according to Fick's Law. Hemoglobin saturation jumps from ~75% to 98%.",
          tags: ["Alveoli", "$pO_2 \\approx 104\\text{ mmHg}$", "O2 Saturation 98%"]
        },
        {
          id: "cv_left_heart",
          num: "04",
          title: "Left Heart Pump",
          badge: "High-Pressure System",
          icon: "heart-pulse",
          summary: "Oxygenated blood flows via 4 Pulmonary Veins $\\to$ Left Atrium $\\to$ Bicuspid/Mitral Valve $\\to$ Left Ventricle.",
          details: "The thick muscular wall of the Left Ventricle contracts forcefully (~120 mmHg systolic) to overcome systemic vascular resistance and eject stroke volume through the aortic semilunar valve into the Aorta.",
          tags: ["Mitral Valve", "Thick LV Wall", "LV Systole ~120 mmHg"]
        },
        {
          id: "cv_systemic",
          num: "05",
          title: "Systemic Arterial Distribution",
          badge: "Aorta & Arterioles",
          icon: "target",
          summary: "High-velocity distribution through elastic aorta, muscular conduit arteries, and resistance arterioles.",
          details: "Arterioles serve as the primary resistance vessels regulating regional blood flow via precapillary sphincters. Mean arterial pressure (MAP $\\approx 93\\text{ mmHg}$) drives adequate perfusion to brain, kidneys, liver, and limbs.",
          tags: ["Aortic Arch", "Arterioles", "MAP ~93 mmHg"]
        },
        {
          id: "cv_tissue",
          num: "06",
          title: "Microvascular Tissue Perfusion",
          badge: "Capillary Beds & Villi",
          icon: "microscope",
          summary: "Exchange of oxygen, glucose, hormones, and electrolytes with interstitial fluid to sustain cell metabolism.",
          details: "At the systemic capillary level, slow blood flow velocity allows oxygen to unload from oxyhemoglobin into metabolizing cells. Carbon dioxide and metabolic lactic acid diffuse into plasma, completing the cycle.",
          tags: ["Internal Respiration", "Nutrient Delivery", "Waste Clearance"]
        }
      ]
    },

    respiration: {
      id: "respiration",
      title: "Cellular Respiration & Bioenergetic Flow",
      category: "Biochemistry & Cellular Mechanics",
      subtitle: "The chemical transformation of glucose into high-energy ATP across cytoplasm and mitochondria",
      color: "#16A34A",
      accent: "#DCFCE7",
      nodes: [
        {
          id: "resp_glucose",
          num: "01",
          title: "Glucose Substrate Input",
          badge: "$C_6H_{12}O_6$ Ingestion",
          icon: "flask-conical",
          summary: "Dietary carbohydrates digested into D-glucose molecules and transported intracellularly via GLUT transporters.",
          details: "Glucose enters the cellular cytoplasm where it is immediately phosphorylated by Hexokinase into Glucose-6-Phosphate using 1 ATP molecule. This phosphorylation traps glucose inside the cell.",
          tags: ["Hexokinase", "Glucose-6-P", "Cellular Trapping"]
        },
        {
          id: "resp_glycolysis",
          num: "02",
          title: "Glycolysis (EMP Pathway)",
          badge: "Cytoplasm / Anaerobic",
          icon: "layers",
          summary: "10-step enzymatic cleavage of 1 6-carbon glucose molecule into 2 3-carbon Pyruvate molecules.",
          details: "Consumes 2 ATP in preparatory phase; yields 4 ATP via substrate-level phosphorylation and 2 NADH molecules. Net energy harvest: 2 ATP + 2 NADH per glucose. Requires zero molecular oxygen.",
          tags: ["Net 2 ATP", "2 NADH", "Zero Oxygen Needed"]
        },
        {
          id: "resp_link",
          num: "03",
          title: "Link Reaction (Pyruvate Decarboxylation)",
          badge: "Mitochondrial Matrix",
          icon: "activity",
          summary: "Pyruvate is transported across mitochondrial membranes and oxidized into Acetyl-CoA + $CO_2$.",
          details: "Catalyzed by the multi-enzyme Pyruvate Dehydrogenase Complex (PDC). Yields 1 molecule of $CO_2$ and 1 NADH per pyruvate (total: 2 $CO_2$ and 2 NADH per original glucose molecule).",
          tags: ["Pyruvate Dehydrogenase", "Acetyl-CoA", "First CO2 Released"]
        },
        {
          id: "resp_krebs",
          num: "04",
          title: "Krebs / Citric Acid Cycle (TCA)",
          badge: "Mitochondrial Matrix",
          icon: "dna",
          summary: "Cyclic 8-step metabolic oxidation of Acetyl-CoA combined with Oxaloacetate to produce Citrate.",
          details: "Per turn of cycle (2 turns per glucose): produces 2 $CO_2$, 3 NADH, 1 $FADH_2$, and 1 GTP/ATP via substrate-level phosphorylation. Total per glucose: 4 $CO_2$, 6 NADH, 2 $FADH_2$, 2 ATP.",
          tags: ["Citric Acid", "6 NADH + 2 FADH2", "2 ATP / GTP"]
        },
        {
          id: "resp_etc",
          num: "05",
          title: "Electron Transport Chain (ETC)",
          badge: "Inner Mitochondrial Membrane",
          icon: "heart-pulse",
          summary: "Electrons donated from NADH & $FADH_2$ traverse Complexes I–IV, pumping protons ($H^+$) into intermembrane space.",
          details: "Complexes I, III, and IV pump protons into the intermembrane space, generating a steep electrochemical proton-motive force ($\\Delta \\mu_{H^+}$). Oxygen serves as the terminal electron acceptor, forming metabolic water ($H_2O$).",
          tags: ["Complexes I-IV", "Proton Gradient", "Terminal O2 Acceptor"]
        },
        {
          id: "resp_atp",
          num: "06",
          title: "Chemiosmosis & ATP Synthase",
          badge: "Yield: ~32-34 ATP",
          icon: "award",
          summary: "Rotary molecular motor ATP Synthase utilizes proton flow to phosphorylate ADP + Pi into cellular ATP.",
          details: "Protons rush through the $F_0$ rotor subunit, driving the conformational changes in the $F_1$ catalytic head to synthesize ATP. Total aerobic net yield reaches 36–38 ATP molecules per glucose molecule.",
          tags: ["F0-F1 ATP Synthase", "36-38 Total ATP", "Cellular Fuel"]
        }
      ]
    },

    clinical_reasoning: {
      id: "clinical_reasoning",
      title: "Diagnostic Reasoning in Clinical Medicine",
      category: "Medical Problem-Solving",
      subtitle: "How physicians transform patient symptoms and clinical clues into accurate, evidence-based treatment",
      color: "#0284C7",
      accent: "#E0F2FE",
      nodes: [
        {
          id: "diag_presentation",
          num: "01",
          title: "Patient Presentation & Vitals",
          badge: "Intake & Triage",
          icon: "activity",
          summary: "Initial assessment of physiological stability: airway, breathing, circulation, and vital signs.",
          details: "Check 5 cardinal vitals: Blood Pressure, Pulse/Heart Rate, Respiratory Rate, Core Body Temperature, and Oxygen Saturation ($SpO_2$). Immediate identification of red flags or clinical shock.",
          tags: ["5 Cardinal Vitals", "Triage Stability", "Emergency Screening"]
        },
        {
          id: "diag_history",
          num: "02",
          title: "Chief Complaint & Medical History",
          badge: "Subjective Exploration",
          icon: "clipboard",
          summary: "Active clinical listening to determine symptom onset, duration, location, radiation, and aggravating factors.",
          details: "Apply the SOCRATES pain framework: Site, Onset, Character, Radiation, Associations, Time course, Exacerbating factors, Severity (1-10 scale). Review past medical history, drug allergies, and family history.",
          tags: ["SOCRATES Framework", "Drug Allergies", "Chronology"]
        },
        {
          id: "diag_physical",
          num: "03",
          title: "Targeted Physical Examination",
          badge: "Objective Signs",
          icon: "stethoscope",
          summary: "Systematic physical investigation: Inspection, Palpation, Percussion, and Auscultation.",
          details: "Inspect chest expansion, palpate abdomen for organomegaly or tenderness, percuss lung fields for dullness/hyperresonance, and auscultate heart sounds (S1, S2, murmurs) and breath sounds (wheezes, crackles).",
          tags: ["Auscultation", "Palpation", "Objective Signs"]
        },
        {
          id: "diag_differential",
          num: "04",
          title: "Differential Diagnosis Formulation",
          badge: "Scientific Hypotheses",
          icon: "target",
          summary: "Formulating a prioritized list of 3–5 candidate medical conditions that explain the constellation of signs.",
          details: "Categorize candidate diagnoses by VINDICATE mnemonic: Vascular, Infectious, Neoplastic, Degenerative, Iatrogenic, Congenital, Autoimmune, Traumatic, Endocrine. Rank by likelihood and life-threat severity.",
          tags: ["VINDICATE", "Candidate Conditions", "Probability Ranking"]
        },
        {
          id: "diag_investigation",
          num: "05",
          title: "Targeted Clinical Investigations",
          badge: "Laboratory & Imaging",
          icon: "flask-conical",
          summary: "Ordering specific biochemical tests, microbiological cultures, and radiological imaging to test hypotheses.",
          details: "Select tests with high sensitivity/specificity: Complete Blood Count, Serum Electrolytes, Renal/Liver panels, ECG, Chest X-Ray, CT Scan, or Ultrasound. Interpret results against physiological reference ranges.",
          tags: ["CBC & Chemistry", "Radiology / ECG", "Rule-In / Rule-Out"]
        },
        {
          id: "diag_treatment",
          num: "06",
          title: "Definitive Diagnosis & Management",
          badge: "Evidence-Based Plan",
          icon: "check-circle",
          summary: "Synthesizing all data points into a confirmed diagnosis and formulating an evidence-based treatment protocol.",
          details: "Prescribe targeted pharmacological therapy (antibiotics, anti-hypertensives, analgesics), fluid resuscitation, or surgical intervention. Provide patient counseling on lifestyle, diet, and disease mechanism.",
          tags: ["Confirmed Pathology", "Pharmacology", "Patient Counseling"]
        },
        {
          id: "diag_monitoring",
          num: "07",
          title: "Dynamic Response & Follow-Up",
          badge: "Clinical Verification",
          icon: "heart-pulse",
          summary: "Continuous monitoring of vital trends, lab normalization, and therapeutic response over time.",
          details: "Re-evaluate patient 24–48 hours post-intervention. If symptoms fail to resolve as predicted, trigger diagnostic re-evaluation to detect drug resistance, atypical presentations, or co-morbidities.",
          tags: ["Vital Trends", "Lab Normalization", "Audit Resolution"]
        }
      ]
    }
  };

  // 1. RENDER VECTOR FLOWCHART CARD (Inline or Full Screen)
  window.renderNEETVectorFlowchart = function(chartKey = "career_path", options = {}) {
    const chart = NEET_FLOWCHARTS[chartKey] || NEET_FLOWCHARTS.career_path;
    const isInteractive = options.interactive !== false;
    const selectedNodeId = options.selectedNode || chart.nodes[0].id;
    const activeNode = chart.nodes.find(n => n.id === selectedNodeId) || chart.nodes[0];

    return `
      <div class="neet-flowchart-wrapper animate-fade-in" id="neet-flowchart-${chart.id}" style="background:#ffffff; border:1.5px solid ${chart.color}; border-radius:20px; padding:28px 24px; margin:24px 0; box-shadow:0 10px 30px rgba(15, 118, 110, 0.08); box-sizing:border-box;">
        
        <!-- FLOWCHART TOP BAR -->
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:20px; flex-wrap:wrap; gap:12px;">
          <div>
            <div style="display:inline-flex; align-items:center; gap:8px; background:${chart.accent}; color:${chart.color}; padding:4px 12px; border-radius:999px; font-size:11.5px; font-weight:850; letter-spacing:0.5px; margin-bottom:8px;">
              ${window.getNEETIcon("activity", 13, 2.5, chart.color)}
              <span>${chart.category.toUpperCase()}</span>
            </div>
            <h3 style="font-size:22px; font-weight:900; color:#12355B; margin:0 0 6px; letter-spacing:-0.3px;">
              ${chart.title}
            </h3>
            <p style="font-size:14px; color:#475569; margin:0; max-width:780px; line-height:1.6;">
              ${chart.subtitle}
            </p>
          </div>

          <div style="display:flex; align-items:center; gap:8px;">
            <span style="font-size:12px; color:#64748b; font-weight:700;">
              ${chart.nodes.length} Sequential Stages
            </span>
          </div>
        </div>

        <!-- SVG CURVED PATH VECTOR CANVAS -->
        <div class="neet-vector-canvas-container" style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:16px; padding:24px 16px; margin-bottom:24px; overflow-x:auto;">
          <div style="min-width:760px; position:relative;">
            
            <!-- CONNECTING VECTOR SVG CURVE -->
            <svg viewBox="0 0 800 60" style="width:100%; height:44px; display:block; margin-bottom:-10px; overflow:visible;" preserveAspectRatio="none">
              <defs>
                <linearGradient id="grad-${chart.id}" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="${chart.color}" stop-opacity="0.3" />
                  <stop offset="50%" stop-color="${chart.color}" stop-opacity="0.9" />
                  <stop offset="100%" stop-color="${chart.color}" stop-opacity="0.4" />
                </linearGradient>
                <marker id="arrow-${chart.id}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="${chart.color}" />
                </marker>
              </defs>
              <!-- Elegant curved biological flow line with arrows -->
              <path d="M 40 30 Q 200 10 400 30 T 760 30" fill="none" stroke="url(#grad-${chart.id})" stroke-width="4" stroke-linecap="round" stroke-dasharray="6,4" marker-end="url(#arrow-${chart.id})" />
            </svg>

            <!-- INTERACTIVE VECTOR NODES ROW -->
            <div style="display:grid; grid-template-columns:repeat(${chart.nodes.length}, 1fr); gap:10px; position:relative; z-index:2;">
              ${chart.nodes.map((node, idx) => {
                const isActive = node.id === activeNode.id;
                const nodeBg = isActive ? chart.color : "#ffffff";
                const nodeTextColor = isActive ? "#ffffff" : "#12355B";
                const nodeBorder = isActive ? chart.color : "#cbd5e1";
                const iconColor = isActive ? "#ffffff" : chart.color;

                return `
                  <button type="button" 
                    class="neet-flow-node-btn ${isActive ? 'active' : ''}" 
                    data-chart="${chart.id}" 
                    data-node="${node.id}"
                    style="background:${nodeBg}; border:2px solid ${nodeBorder}; border-radius:14px; padding:12px 8px; text-align:center; cursor:pointer; transition:all 0.2s cubic-bezier(0.16, 1, 0.3, 1); box-shadow:${isActive ? '0 8px 20px rgba(15, 118, 110, 0.28)' : '0 2px 8px rgba(0,0,0,0.04)'}; display:flex; flex-direction:column; align-items:center; justify-content:space-between; min-height:120px; user-select:none;">
                    
                    <div style="display:flex; align-items:center; justify-content:space-between; width:100%; margin-bottom:6px; font-size:10px; font-weight:850;">
                      <span style="background:${isActive ? 'rgba(255,255,255,0.25)' : chart.accent}; color:${isActive ? '#ffffff' : chart.color}; padding:2px 6px; border-radius:999px;">
                        ${node.num}
                      </span>
                      <span style="opacity:0.8; color:${nodeTextColor}; font-size:9.5px;">${node.badge}</span>
                    </div>

                    <div style="width:34px; height:34px; border-radius:10px; background:${isActive ? 'rgba(255,255,255,0.2)' : chart.accent}; color:${iconColor}; display:flex; align-items:center; justify-content:center; margin-bottom:6px;">
                      ${window.getNEETIcon(node.icon, 18, 2, iconColor)}
                    </div>

                    <div style="font-size:12px; font-weight:850; color:${nodeTextColor}; line-height:1.25; margin-bottom:4px; max-width:100%; overflow:hidden; text-overflow:ellipsis;">
                      ${node.title}
                    </div>

                    <div style="font-size:10px; color:${isActive ? 'rgba(255,255,255,0.9)' : '#64748b'}; font-weight:600;">
                      ${isActive ? 'Selected' : 'Click to View'}
                    </div>
                  </button>
                `;
              }).join("")}
            </div>
          </div>
        </div>

        <!-- SELECTED NODE DEEP CLINICAL DETAIL PANEL -->
        <div id="neet-flow-detail-panel-${chart.id}" class="animate-fade-in" style="background:#FCFDFC; border:1.5px solid ${chart.color}; border-left:6px solid ${chart.color}; border-radius:14px; padding:22px 24px; box-shadow:0 4px 16px rgba(0,0,0,0.04);">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px; flex-wrap:wrap; gap:8px;">
            <div style="display:flex; align-items:center; gap:10px;">
              <span style="background:${chart.color}; color:#ffffff; font-size:12px; font-weight:850; padding:4px 10px; border-radius:8px;">
                STAGE ${activeNode.num}
              </span>
              <h4 style="font-size:18px; font-weight:900; color:#12355B; margin:0;">
                ${activeNode.title}
              </h4>
            </div>
            <span style="background:${chart.accent}; color:${chart.color}; font-size:12px; font-weight:850; padding:4px 12px; border-radius:999px;">
              ${activeNode.badge}
            </span>
          </div>

          <p style="font-size:14.5px; color:#1e293b; line-height:1.7; margin:0 0 14px; font-weight:600;">
            ${activeNode.summary}
          </p>

          <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:10px; padding:14px 16px; margin-bottom:14px;">
            <strong style="color:${chart.color}; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:6px;">Deep Medical & Scientific Foundations:</strong>
            <div style="font-size:13.5px; color:#334155; line-height:1.7;">${activeNode.details}</div>
          </div>

          <!-- KEY TAGS ROW -->
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span style="font-size:11.5px; font-weight:800; color:#64748b; text-transform:uppercase;">Key Principles:</span>
            ${activeNode.tags.map(t => `
              <span style="background:#f1f5f9; color:#12355B; border:1px solid #cbd5e1; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">
                ${t}
              </span>
            `).join("")}
          </div>
        </div>

      </div>
    `;
  };

  // 2. MASTER FLOWCHART VIEWER MODAL (Allows switching between all 4 medical flowcharts)
  window.renderNEETFlowchartViewerModal = function(state) {
    const activeChartKey = (state && state.neetActiveFlowchart) || "career_path";
    const chartKeys = ["career_path", "cardiovascular", "respiration", "clinical_reasoning"];
    const labels = {
      career_path: "1. High School to MBBS",
      cardiovascular: "2. Cardiovascular Circuit",
      respiration: "3. Cellular Respiration",
      clinical_reasoning: "4. Diagnostic Reasoning"
    };

    return `
      <div id="neet-flowchart-modal" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; z-index:99999; background:rgba(15, 23, 42, 0.7); backdrop-filter:blur(6px); align-items:center; justify-content:center; padding:20px; box-sizing:border-box;">
        <div style="background:#ffffff; border-radius:24px; max-width:1080px; width:100%; max-height:92vh; overflow-y:auto; padding:32px; box-shadow:0 24px 60px rgba(0,0,0,0.3); border:1px solid #cbd5e1; position:relative; box-sizing:border-box;">
          
          <!-- MODAL HEADER -->
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; border-bottom:1px solid #e2e8f0; padding-bottom:16px;">
            <div style="display:flex; align-items:center; gap:12px;">
              <div style="width:44px; height:44px; border-radius:12px; background:#E8F7F3; color:#0F766E; display:flex; align-items:center; justify-content:center;">
                ${window.getNEETIcon("activity", 22, 2, "#0F766E")}
              </div>
              <div>
                <h3 style="font-size:22px; font-weight:900; color:#12355B; margin:0;">NEET Foundation Vector Flowcharts</h3>
                <span style="font-size:12.5px; color:#64748b;">Visualizing medical pathways, physiological loops, and diagnostic reasoning</span>
              </div>
            </div>

            <button type="button" id="neet-btn-close-flowchart-modal" style="background:#f1f5f9; border:none; width:36px; height:36px; border-radius:10px; color:#475569; font-weight:800; cursor:pointer; display:flex; align-items:center; justify-content:center; transition:all 0.2s ease;">
              ${window.getNEETIcon("x", 18, 2.5, "#475569")}
            </button>
          </div>

          <!-- FLOWCHART TABS ROW -->
          <div style="display:flex; gap:10px; margin-bottom:20px; flex-wrap:wrap; border-bottom:1px solid #e2e8f0; padding-bottom:14px;">
            ${chartKeys.map(ck => {
              const isActive = ck === activeChartKey;
              return `
                <button type="button" 
                  class="neet-modal-flowchart-tab ${isActive ? 'active' : ''}" 
                  data-chart="${ck}"
                  style="background:${isActive ? '#0F766E' : '#f8fafc'}; color:${isActive ? '#ffffff' : '#334155'}; border:1px solid ${isActive ? '#0F766E' : '#cbd5e1'}; border-radius:10px; padding:10px 16px; font-size:13px; font-weight:800; cursor:pointer; display:flex; align-items:center; gap:6px; transition:all 0.2s ease;">
                  ${labels[ck]}
                </button>
              `;
            }).join("")}
          </div>

          <!-- FLOWCHART CONTENT AREA -->
          <div id="neet-modal-flowchart-content">
            ${window.renderNEETVectorFlowchart(activeChartKey, { selectedNode: state && state.neetSelectedFlowNode })}
          </div>

        </div>
      </div>
    `;
  };

  // 3. EVENT BINDER FOR VECTOR FLOWCHARTS
  window.attachNEETFlowchartListeners = function(container, state, refreshView) {
    if (!container) container = document;
    if (!state) state = {};

    container.addEventListener("click", function(e) {
      // 1. CLICK ON A FLOWCHART NODE TO INSPECT
      const nodeBtn = e.target.closest(".neet-flow-node-btn");
      if (nodeBtn) {
        e.preventDefault();
        const chartId = nodeBtn.getAttribute("data-chart");
        const nodeId = nodeBtn.getAttribute("data-node");
        state.neetSelectedFlowNode = nodeId;

        // Re-render just this flowchart wrapper
        const wrapper = document.getElementById(`neet-flowchart-${chartId}`);
        if (wrapper && typeof window.renderNEETVectorFlowchart === "function") {
          const newHtml = window.renderNEETVectorFlowchart(chartId, { selectedNode: nodeId });
          const temp = document.createElement("div");
          temp.innerHTML = newHtml;
          if (temp.firstElementChild) {
            wrapper.replaceWith(temp.firstElementChild);
          }
        }
        return;
      }

      // 2. SWITCH FLOWCHART TAB IN MODAL
      const tabBtn = e.target.closest(".neet-modal-flowchart-tab");
      if (tabBtn) {
        e.preventDefault();
        const chartKey = tabBtn.getAttribute("data-chart");
        state.neetActiveFlowchart = chartKey;
        state.neetSelectedFlowNode = null;

        const contentArea = document.getElementById("neet-modal-flowchart-content");
        if (contentArea && typeof window.renderNEETVectorFlowchart === "function") {
          contentArea.innerHTML = window.renderNEETVectorFlowchart(chartKey);
        }

        // Update tab styles
        const tabs = container.querySelectorAll(".neet-modal-flowchart-tab");
        tabs.forEach(t => {
          if (t.getAttribute("data-chart") === chartKey) {
            t.style.background = "#0F766E";
            t.style.color = "#ffffff";
            t.style.borderColor = "#0F766E";
          } else {
            t.style.background = "#f8fafc";
            t.style.color = "#334155";
            t.style.borderColor = "#cbd5e1";
          }
        });
        return;
      }

      // 3. OPEN FLOWCHART MODAL BUTTON
      const openModalBtn = e.target.closest(".btn-open-neet-flowcharts, #btn-view-flowcharts-hero");
      if (openModalBtn) {
        e.preventDefault();
        const chartKey = openModalBtn.getAttribute("data-chart") || state.neetActiveFlowchart || "career_path";
        state.neetActiveFlowchart = chartKey;
        const modal = document.getElementById("neet-flowchart-modal");
        if (modal) {
          modal.style.display = "flex";
          const contentArea = document.getElementById("neet-modal-flowchart-content");
          if (contentArea && typeof window.renderNEETVectorFlowchart === "function") {
            contentArea.innerHTML = window.renderNEETVectorFlowchart(chartKey);
          }
        }
        return;
      }

      // 4. CLOSE FLOWCHART MODAL BUTTON
      const closeBtn = e.target.closest("#neet-btn-close-flowchart-modal");
      if (closeBtn) {
        e.preventDefault();
        const modal = document.getElementById("neet-flowchart-modal");
        if (modal) modal.style.display = "none";
        return;
      }
    });
  };

  // Expose dictionary of flowcharts for direct inspection
  window.NEET_FLOWCHARTS = NEET_FLOWCHARTS;

})();
