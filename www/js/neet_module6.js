/**
 * =======================================================================
 * NEET FOUNDATION MODULE 6: MEDICAL SCIENCE, HEALTH & THE HUMAN BODY INTEGRATION
 * "From understanding the human body to understanding modern healthcare"
 * 
 * Production educational module for Mount Carmel Student Learning Platform.
 * 7 In-depth digital textbook chapters, 28+ structured clinical worked examples,
 * interactive simulation engines, progressive guided practice, 2 challenges/ch,
 * and 4-question server-scored knowledge checks.
 * 
 * Strict constraints: Zero emojis, Zero point inflation, Medical Green theme (#0F766E).
 * Version: 20260917_neet_m6_v1
 * =======================================================================
 */


// ================= SECTION 1: SIMULATION & VISUALIZATION ENGINES ================


(function() {
  window.NEET_M6_VISUALS = window.NEET_M6_VISUALS || {};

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

  window.cancelNEETM6Anims = function() {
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
        fbDiv.className = 'm6-fallback-container';
        fbDiv.innerHTML = fallbackHtml || `
          <div style="background:#F0FDFA; border:1.5px solid #0F766E; border-radius:12px; padding:20px; text-align:center;">
            <p style="color:#0F766E; font-weight:700;">Interactive Visualization Fallback</p>
            <p style="color:#334155; font-size:13px;">Graphical acceleration is disabled or unsupported. A simplified educational diagram is displayed.</p>
            <button class="m6-btn-retry" onclick="window.location.reload()" style="background:#0F766E; color:#fff; border:none; padding:8px 16px; border-radius:8px; font-weight:700; cursor:pointer;">Retry Visualization</button>
          </div>
        `;
        canvas.parentElement.appendChild(fbDiv);
      }
      return null;
    }
  }

  // -------------------------------------------------------------------------
  // 1. CHAPTER 1: THE HUMAN BODY AS AN INTEGRATED SYSTEM & INTEGRATION MODE
  // -------------------------------------------------------------------------
  window.initNEETM6BodyExplorer = function(canvasId, infoPanelId) {
    const res = getCanvasCtx(canvasId, infoPanelId);
    if (!res) return;
    const { canvas, ctx } = res;

    cancelAnim('m6_body_map');

    let activeSystem = 'musculoskeletal';
    let integrationStep = 0;
    let inIntegrationMode = false;
    let pulseAngle = 0;

    const systemsData = {
      musculoskeletal: {
        name: "Musculoskeletal System",
        role: "Structural support, mechanical leverage, locomotion, and organ protection.",
        organs: "206 bones, 600+ skeletal muscles, tendons, ligaments, and cartilage.",
        connections: "Cooperates with nervous system for motor coordination; receives oxygen and glucose from circulatory system; stores 99% of bodily calcium.",
        color: "#E11D48"
      },
      respiratory: {
        name: "Respiratory System",
        role: "Gas exchange: supplying atmospheric oxygen to blood and removing metabolic carbon dioxide.",
        organs: "Nasal cavity, pharynx, larynx, trachea, bronchi, bronchioles, and 300 million alveoli.",
        connections: "Direct functional interface with circulatory system at alveolar-capillary membrane; regulated by brainstem respiratory centers detecting arterial pH.",
        color: "#0EA5E9"
      },
      circulatory: {
        name: "Circulatory (Cardiovascular) System",
        role: "Rapid systemic transport of nutrients, dissolved gases, hormones, electrolytes, and metabolic wastes.",
        organs: "Four-chambered heart, extensive vascular network (arteries, arterioles, capillaries, venules, veins), and ~5 liters of blood.",
        connections: "Transports pulmonary oxygen to peripheral tissues; carries hepatic glucose to working muscles; routes urea to kidneys for excretion.",
        color: "#DC2626"
      },
      nervous: {
        name: "Nervous System",
        role: "High-speed electrical communication, sensory reception, central integration, and homeostasis regulation.",
        organs: "Brain (cerebrum, cerebellum, brainstem), spinal cord, peripheral cranial/spinal nerves, and autonomic ganglia.",
        connections: "Regulates heart rate via autonomic vagus and sympathetic cardiac nerves; adjusts ventilation depth; receives sensory feedback from muscle spindles.",
        color: "#8B5CF6"
      },
      digestive: {
        name: "Digestive System",
        role: "Mechanical breakdown, chemical hydrolysis, nutrient absorption, and solid waste elimination.",
        organs: "Gastrointestinal tract (mouth, esophagus, stomach, small intestine, colon) and accessory organs (liver, gallbladder, pancreas).",
        connections: "Supplies glucose, amino acids, and fatty acids to circulatory system; liver stores glycogen mobilized during exercise; mucosal immune tissue (GALT) protects host.",
        color: "#D97706"
      },
      excretory: {
        name: "Excretory (Renal) System",
        role: "Osmoregulation, nitrogenous waste filtration (urea, creatinine), blood pressure maintenance, and electrolyte homeostasis.",
        organs: "Bilateral kidneys (1 million nephrons each), ureters, urinary bladder, and urethra.",
        connections: "Filters circulating blood plasma; adjusts urine concentration in response to posterior pituitary ADH; secretes erythropoietin to stimulate red cell production.",
        color: "#059669"
      },
      endocrine: {
        name: "Endocrine System",
        role: "Slower, prolonged humoral communication and homeostatic regulation via circulating chemical messengers (hormones).",
        organs: "Hypothalamus, pituitary gland, thyroid, parathyroids, adrenals, pancreas (islets of Langerhans), and gonads.",
        connections: "Pancreatic insulin and glucagon regulate systemic glycemic balance; adrenal epinephrine primes cardiopulmonary circulation during physiological stress.",
        color: "#F59E0B"
      },
      immune: {
        name: "Immune & Lymphatic System",
        role: "Surveillance, host defense against foreign pathogens, tissue repair, and return of interstitial fluid to circulation.",
        organs: "Bone marrow, thymus, spleen, lymph nodes, lymphatic vessels, mucosal-associated lymphoid tissue (MALT), and circulating white blood cells.",
        connections: "Patrols endothelial linings; returns excess tissue fluid to subclavian veins; collaborates with circulatory leukocytes during acute inflammation.",
        color: "#10B981"
      }
    };

    const integrationSteps = [
      {
        title: "Step 1: Muscular Energy Demand Increases",
        desc: "Skeletal muscles contract vigorously, rapidly depleting intracellular ATP. Cellular respiration accelerates, consuming stored glycogen and oxygen.",
        highlight: ["musculoskeletal", "nervous"]
      },
      {
        title: "Step 2: Neural Feedback & Cardiopulmonary Drive",
        desc: "Muscle proprioceptors and central motor cortex signal brainstem centers. Sympathetic nerve activity elevates heart rate and dilates bronchioles.",
        highlight: ["nervous", "respiratory", "circulatory"]
      },
      {
        title: "Step 3: Accelerated Pulmonary Oxygen Uptake",
        desc: "Respiratory rate and tidal volume increase dramatically. Atmospheric oxygen diffuses across 300 million alveoli into pulmonary capillary blood.",
        highlight: ["respiratory", "circulatory"]
      },
      {
        title: "Step 4: Systemic Delivery to Active Muscle Cells",
        desc: "Left ventricle pumps oxygenated blood through aorta to capillary beds of active muscles. Hemoglobin releases O2 for mitochondrial aerobic respiration.",
        highlight: ["circulatory", "musculoskeletal"]
      },
      {
        title: "Step 5: Metabolic Waste & Carbon Dioxide Clearance",
        desc: "Cellular metabolism produces carbon dioxide and heat. Venous blood carries CO2 as bicarbonate to pulmonary capillaries for exhalation.",
        highlight: ["circulatory", "respiratory"]
      },
      {
        title: "Step 6: Homeostatic Recovery & Waste Filtration",
        desc: "Renal blood flow maintains electrolyte balance, excretes metabolic nitrogenous waste, while skin evaporative sweating dissipates excess metabolic heat.",
        highlight: ["excretory", "circulatory"]
      }
    ];

    function updateInfoPanel(sysKey) {
      const p = document.getElementById(infoPanelId);
      if (!p) return;
      const data = systemsData[sysKey] || systemsData.musculoskeletal;
      p.innerHTML = `
        <div style="background:#ffffff; border:1.5px solid #CCFBF1; border-radius:12px; padding:18px; box-shadow:0 4px 12px rgba(15,118,110,0.08);">
          <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
            <span style="display:inline-block; width:12px; height:12px; border-radius:50%; background:${data.color};"></span>
            <strong style="color:#0F766E; font-size:16px;">${data.name}</strong>
          </div>
          <p style="font-size:13.5px; color:#1E293B; margin:0 0 10px; line-height:1.5;"><strong>Major Physiological Role:</strong> ${data.role}</p>
          <div style="background:#F0FDFA; border-left:3px solid #0F766E; padding:8px 12px; margin-bottom:10px; border-radius:0 6px 6px 0;">
            <span style="font-size:12.5px; color:#115E59; font-weight:700;">Key Anatomical Organs:</span>
            <div style="font-size:13px; color:#334155; margin-top:2px;">${data.organs}</div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; padding:8px 12px; border-radius:8px;">
            <span style="font-size:12.5px; color:#12355B; font-weight:700;">Inter-System Physiological Connections:</span>
            <div style="font-size:13px; color:#475569; margin-top:2px;">${data.connections}</div>
          </div>
        </div>
      `;
    }

    function render() {
      const w = canvas.width / (window.devicePixelRatio || 1);
      const h = canvas.height / (window.devicePixelRatio || 1);
      ctx.clearRect(0, 0, w, h);

      // Dark medical slate gradient backdrop
      const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
      bgGrad.addColorStop(0, '#0F172A');
      bgGrad.addColorStop(1, '#042F2E');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Subtle anatomical grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 30) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 30) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      pulseAngle += 0.04;
      const pulseScale = 1 + 0.08 * Math.sin(pulseAngle);

      const cx = w * 0.5;
      const cy = h * 0.46;

      // Draw stylized anatomical silhouette
      ctx.save();
      ctx.strokeStyle = 'rgba(204, 251, 241, 0.25)';
      ctx.lineWidth = 2;
      ctx.fillStyle = 'rgba(15, 118, 110, 0.12)';

      // Head
      ctx.beginPath();
      ctx.arc(cx, cy - 130, 26, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      // Neck
      ctx.fillRect(cx - 9, cy - 104, 18, 16);

      // Torso & Pelvis
      ctx.beginPath();
      ctx.moveTo(cx - 36, cy - 88);
      ctx.lineTo(cx + 36, cy - 88);
      ctx.lineTo(cx + 28, cy + 30);
      ctx.lineTo(cx + 32, cy + 60);
      ctx.lineTo(cx - 32, cy + 60);
      ctx.lineTo(cx - 28, cy + 30);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Upper Limbs
      ctx.beginPath();
      ctx.moveTo(cx - 36, cy - 84);
      ctx.lineTo(cx - 65, cy - 20);
      ctx.lineTo(cx - 75, cy + 40);
      ctx.moveTo(cx + 36, cy - 84);
      ctx.lineTo(cx + 65, cy - 20);
      ctx.lineTo(cx + 75, cy + 40);
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(15, 118, 110, 0.25)';
      ctx.stroke();

      // Lower Limbs
      ctx.beginPath();
      ctx.moveTo(cx - 18, cy + 60);
      ctx.lineTo(cx - 22, cy + 130);
      ctx.lineTo(cx - 24, cy + 190);
      ctx.moveTo(cx + 18, cy + 60);
      ctx.lineTo(cx + 22, cy + 130);
      ctx.lineTo(cx + 24, cy + 190);
      ctx.lineWidth = 14;
      ctx.stroke();
      ctx.restore();

      // Active highlighting based on selected system or integration mode
      const highlighted = inIntegrationMode
        ? integrationSteps[integrationStep].highlight
        : [activeSystem];

      // Draw organ hubs
      const hubs = [
        { id: 'nervous', x: cx, y: cy - 130, r: 16, label: "Brain/Nervous" },
        { id: 'respiratory', x: cx - 14, y: cy - 50, r: 18, label: "Lungs/Airway" },
        { id: 'circulatory', x: cx + 12, y: cy - 42, r: 15, label: "Heart/Vessels" },
        { id: 'digestive', x: cx, y: cy + 5, r: 20, label: "GI Tract/Liver" },
        { id: 'excretory', x: cx - 18, y: cy + 22, r: 12, label: "Kidneys/Bladder" },
        { id: 'endocrine', x: cx, y: cy - 90, r: 10, label: "Endocrine Axis" },
        { id: 'immune', x: cx + 22, y: cy + 10, r: 14, label: "Spleen/Lymph" },
        { id: 'musculoskeletal', x: cx - 55, y: cy + 10, r: 18, label: "Locomotor System" }
      ];

      hubs.forEach(hub => {
        const isHL = highlighted.includes(hub.id);
        const col = systemsData[hub.id].color;
        const currentR = isHL ? hub.r * pulseScale : hub.r;

        ctx.save();
        if (isHL) {
          ctx.shadowColor = col;
          ctx.shadowBlur = 18;
        }

        // Connector lines to central integration axis
        ctx.beginPath();
        ctx.moveTo(cx, cy - 20);
        ctx.lineTo(hub.x, hub.y);
        ctx.strokeStyle = isHL ? col : 'rgba(255, 255, 255, 0.12)';
        ctx.lineWidth = isHL ? 2.5 : 1;
        ctx.stroke();

        // Hub circle
        ctx.beginPath();
        ctx.arc(hub.x, hub.y, currentR, 0, Math.PI * 2);
        ctx.fillStyle = isHL ? col : 'rgba(30, 41, 59, 0.85)';
        ctx.fill();
        ctx.strokeStyle = isHL ? '#FFFFFF' : 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = isHL ? 2.5 : 1.5;
        ctx.stroke();

        // Label
        if (isHL) {
          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 11px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(hub.label, hub.x, hub.y + currentR + 14);
        }
        ctx.restore();
      });

      // Overlay mode tag
      ctx.save();
      ctx.fillStyle = '#14B8A6';
      ctx.font = 'bold 12px system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(inIntegrationMode ? `INTEGRATION MODE: STEP ${integrationStep + 1}/6` : `ANATOMICAL MAPPER: ${systemsData[activeSystem].name.toUpperCase()}`, 16, 24);

      if (inIntegrationMode) {
        ctx.fillStyle = '#E2E8F0';
        ctx.font = '12px system-ui, sans-serif';
        ctx.fillText(integrationSteps[integrationStep].title, 16, 42);
      }
      ctx.restore();

      animFrames['m6_body_map'] = requestAnimationFrame(render);
    }

    function resize() {
      const rect = canvas.parentElement ? canvas.parentElement.getBoundingClientRect() : { width: 500, height: 380 };
      const dpr = window.devicePixelRatio || 1;
      canvas.width = (rect.width || 500) * dpr;
      canvas.height = 380 * dpr;
      canvas.style.width = '100%';
      canvas.style.height = '380px';
      ctx.scale(dpr, dpr);
    }

    resize();
    updateInfoPanel(activeSystem);
    render();

    window.addEventListener('resize', resize);

    // Exposed controls
    window.selectNEETM6System = function(sysKey) {
      inIntegrationMode = false;
      activeSystem = sysKey;
      updateInfoPanel(sysKey);
    };

    window.setNEETM6IntegrationStep = function(stepIdx) {
      inIntegrationMode = true;
      integrationStep = Math.max(0, Math.min(5, stepIdx));
      const p = document.getElementById(infoPanelId);
      if (p) {
        const step = integrationSteps[integrationStep];
        p.innerHTML = `
          <div style="background:#ffffff; border:1.5px solid #0EA5E9; border-radius:12px; padding:18px; box-shadow:0 4px 12px rgba(14,165,233,0.12);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <span style="background:#E0F2FE; color:#0284C7; font-size:11px; font-weight:850; padding:4px 10px; border-radius:999px;">
                INTEGRATION PROTOCOL: RUNNING EXERCISE
              </span>
              <span style="font-size:12px; color:#64748B; font-weight:700;">Step ${integrationStep + 1} of 6</span>
            </div>
            <h4 style="color:#0F172A; font-size:16px; margin:0 0 8px;">${step.title}</h4>
            <p style="font-size:13.5px; color:#334155; line-height:1.6; margin:0 0 12px;">${step.desc}</p>
            <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:8px; padding:10px;">
              <span style="font-size:12px; color:#0F766E; font-weight:700; text-transform:uppercase;">Coordinating Systems:</span>
              <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:4px;">
                ${step.highlight.map(h => `<span style="background:#CCFBF1; color:#115E59; padding:3px 8px; border-radius:6px; font-size:11.5px; font-weight:700;">${systemsData[h].name}</span>`).join('')}
              </div>
            </div>
          </div>
        `;
      }
    };
  };

  // -------------------------------------------------------------------------
  // 1B. CHAPTER 1: HOMEOSTASIS BALANCE MODEL
  // -------------------------------------------------------------------------
  window.initNEETM6HomeostasisVisual = function(containerId) {
    const c = document.getElementById(containerId);
    if (!c) return;

    let selectedParam = 'temperature';
    let stressLevel = 0; // -2 to +2

    const models = {
      temperature: {
        title: "Thermoregulation Homeostasis",
        normal: "37.0°C (Normal Set Point: 36.5°C – 37.5°C)",
        states: {
          "-2": { label: "Severe Hypothermia (<35.0°C)", response: "Vigorous shivering thermogenesis, maximal cutaneous vasoconstriction, piloerection, shivering heat production.", status: "Negative feedback working maximally" },
          "-1": { label: "Mild Cold Stress (35.8°C)", response: "Cutaneous vasoconstriction reduces heat radiation; metabolic rate shifts upward.", status: "Compensating toward 37.0°C" },
          "0": { label: "Homeostatic Equilibrium (37.0°C)", response: "Balanced heat generation and dissipation; cutaneous blood flow normal.", status: "In physiological balance" },
          "1": { label: "Mild Heat Stress (37.8°C)", response: "Cutaneous vasodilation increases radiative cooling; eccrine sweat glands activate.", status: "Compensating toward 37.0°C" },
          "2": { label: "Hyperthermia / Heat Exhaustion (>38.5°C)", response: "Profuse diaphoresis (evaporative cooling), intense peripheral vasodilation, elevated heart rate.", status: "Extreme feedback compensation" }
        }
      },
      glucose: {
        title: "Glycemic Regulation (Blood Glucose)",
        normal: "90 mg/dL (Normal Fasting Range: 70–100 mg/dL)",
        states: {
          "-2": { label: "Severe Hypoglycemia (<55 mg/dL)", response: "Pancreatic alpha cells secrete glucagon; hepatic glycogenolysis and gluconeogenesis activated.", status: "Mobilizing glucose reserves" },
          "-1": { label: "Mild Fasting State (72 mg/dL)", response: "Basal glucagon secretion prevents further dip; cellular glucose uptake moderated.", status: "Compensating toward 90 mg/dL" },
          "0": { label: "Normoglycemic Balance (90 mg/dL)", response: "Equilibrium between insulin and glucagon; basal metabolic supply stable.", status: "In physiological balance" },
          "1": { label: "Post-Prandial Elevation (130 mg/dL)", response: "Pancreatic beta cells release insulin; GLUT4 transporters translocate; liver synthesizes glycogen.", status: "Clearing glucose toward 90 mg/dL" },
          "2": { label: "Marked Post-Meal Peak (175 mg/dL)", response: "High-rate insulin synthesis, maximal peripheral glycogen and adipose lipogenesis.", status: "Strong compensatory clearance" }
        }
      },
      water: {
        title: "Osmoregulation (Water & Electrolyte Balance)",
        normal: "290 mOsm/kg (Normal Serum Osmolality)",
        states: {
          "-2": { label: "Severe Dehydration (>305 mOsm/kg)", response: "Hypothalamic osmoreceptors trigger intense thirst; posterior pituitary releases maximum ADH (vasopressin); renal water reabsorption maximized.", status: "Water retention maximal" },
          "-1": { label: "Mild Fluid Deficit (298 mOsm/kg)", response: "Moderate ADH secretion; concentrated urine production; fluid intake stimulated.", status: "Compensating toward 290 mOsm/kg" },
          "0": { label: "Hydration Equilibrium (290 mOsm/kg)", response: "Balanced fluid intake, insensible losses, and controlled renal excretion.", status: "In physiological balance" },
          "1": { label: "Mild Over-Hydration (282 mOsm/kg)", response: "ADH secretion suppressed; collecting ducts become impermeable; dilute urine excreted.", status: "Excreting surplus water" },
          "2": { label: "High Fluid Intake (275 mOsm/kg)", response: "Zero ADH release; maximal water diuresis (clear urine) protects against cellular edema.", status: "Rapid water clearance" }
        }
      }
    };

    function renderUI() {
      const cur = models[selectedParam];
      const st = cur.states[String(stressLevel)];

      // Needle angle: -2 -> -45deg, 0 -> 0deg, +2 -> +45deg
      const angle = stressLevel * 22.5;

      c.innerHTML = `
        <div style="background:#ffffff; border:1.5px solid #CCFBF1; border-radius:14px; padding:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
            <div style="display:flex; gap:8px;">
              <button type="button" class="m6-homeo-tab ${selectedParam === 'temperature' ? 'active' : ''}" data-param="temperature" style="background:${selectedParam === 'temperature' ? '#0F766E' : '#F0FDFA'}; color:${selectedParam === 'temperature' ? '#FFFFFF' : '#0F766E'}; border:1px solid #0F766E; border-radius:8px; padding:6px 14px; font-weight:700; font-size:12.5px; cursor:pointer;">
                Body Temperature
              </button>
              <button type="button" class="m6-homeo-tab ${selectedParam === 'glucose' ? 'active' : ''}" data-param="glucose" style="background:${selectedParam === 'glucose' ? '#0F766E' : '#F0FDFA'}; color:${selectedParam === 'glucose' ? '#FFFFFF' : '#0F766E'}; border:1px solid #0F766E; border-radius:8px; padding:6px 14px; font-weight:700; font-size:12.5px; cursor:pointer;">
                Blood Glucose
              </button>
              <button type="button" class="m6-homeo-tab ${selectedParam === 'water' ? 'active' : ''}" data-param="water" style="background:${selectedParam === 'water' ? '#0F766E' : '#F0FDFA'}; color:${selectedParam === 'water' ? '#FFFFFF' : '#0F766E'}; border:1px solid #0F766E; border-radius:8px; padding:6px 14px; font-weight:700; font-size:12.5px; cursor:pointer;">
                Water Balance
              </button>
            </div>
            <span style="font-size:11.5px; color:#0F766E; background:#CCFBF1; padding:4px 10px; border-radius:999px; font-weight:800;">SIMPLIFIED EDUCATIONAL MODEL</span>
          </div>

          <div style="display:grid; grid-template-columns: minmax(0, 1fr) minmax(280px, 1fr); gap:20px; align-items:center;">
            <!-- Balance Dial Gauge -->
            <div style="background:#0F172A; border-radius:12px; padding:20px; text-align:center; position:relative; overflow:hidden;">
              <div style="font-size:12px; color:#94A3B8; text-transform:uppercase; font-weight:700; margin-bottom:8px;">PHYSIOLOGICAL EQUILIBRIUM GAUGE</div>
              <svg viewBox="0 0 200 120" style="width:100%; max-width:220px; margin:0 auto; display:block;">
                <!-- Gauge Arc -->
                <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="#334155" stroke-width="14" stroke-linecap="round" />
                <!-- Normal Green Zone in middle -->
                <path d="M 85 22 A 80 80 0 0 1 115 22" fill="none" stroke="#10B981" stroke-width="14" />
                <!-- Indicator Needle -->
                <g transform="translate(100, 100) rotate(${angle})">
                  <line x1="0" y1="0" x2="0" y2="-72" stroke="#F43F5E" stroke-width="3.5" stroke-linecap="round" />
                  <circle cx="0" cy="0" r="6" fill="#F43F5E" />
                </g>
              </svg>
              <div style="font-size:14px; color:#FFFFFF; font-weight:800; margin-top:6px;">${st.label}</div>
              <div style="font-size:12px; color:#14B8A6; font-weight:700; margin-top:2px;">Set Point: ${cur.normal}</div>

              <!-- Controls -->
              <div style="display:flex; justify-content:center; gap:8px; margin-top:14px;">
                <button type="button" class="m6-homeo-btn" data-delta="-1" style="background:#1E293B; color:#FFFFFF; border:1px solid #475569; border-radius:6px; padding:6px 12px; font-weight:800; cursor:pointer;">- Deficit</button>
                <button type="button" class="m6-homeo-btn" data-reset="true" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:6px; padding:6px 14px; font-weight:800; cursor:pointer;">Reset to Balance</button>
                <button type="button" class="m6-homeo-btn" data-delta="1" style="background:#1E293B; color:#FFFFFF; border:1px solid #475569; border-radius:6px; padding:6px 12px; font-weight:800; cursor:pointer;">+ Surplus</button>
              </div>
            </div>

            <!-- Mechanistic Response Card -->
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px;">
              <h5 style="color:#0F766E; font-size:15px; margin:0 0 6px;">Homeostatic Counter-Regulatory Response</h5>
              <p style="font-size:13px; color:#334155; line-height:1.6; margin:0 0 10px;">
                <strong>Negative Feedback Action:</strong> ${st.response}
              </p>
              <div style="background:#FFFFFF; border-left:3px solid #10B981; padding:8px 12px; border-radius:0 6px 6px 0;">
                <span style="font-size:12px; color:#0F766E; font-weight:700;">System Status:</span>
                <div style="font-size:12.5px; color:#334155;">${st.status}</div>
              </div>
            </div>
          </div>
        </div>
      `;

      // Event listeners
      c.querySelectorAll('.m6-homeo-tab').forEach(b => {
        b.onclick = () => {
          selectedParam = b.getAttribute('data-param');
          stressLevel = 0;
          renderUI();
        };
      });

      c.querySelectorAll('.m6-homeo-btn').forEach(b => {
        b.onclick = () => {
          if (b.getAttribute('data-reset') === 'true') {
            stressLevel = 0;
          } else {
            const d = parseInt(b.getAttribute('data-delta'), 10);
            stressLevel = Math.max(-2, Math.min(2, stressLevel + d));
          }
          renderUI();
        };
      });
    }

    renderUI();
  };

  // -------------------------------------------------------------------------
  // 2. CHAPTER 2: VIRTUAL MICROSCOPY LAB
  // -------------------------------------------------------------------------
  window.initNEETM6Microscope = function(canvasId, infoPanelId) {
    const res = getCanvasCtx(canvasId, infoPanelId);
    if (!res) return;
    const { canvas, ctx } = res;

    cancelAnim('m6_microscope');

    let currentOrganism = 'bacterium';
    let zoom = 1.0;
    let rotation = 0;
    let focus = 8; // 0 (blurry) to 10 (crisp)
    let isRotating = false;

    const organisms = {
      bacterium: {
        name: "Bacterium (*Escherichia coli*)",
        type: "Prokaryotic Microorganism",
        scale: "Approx. 1.0 – 2.0 micrometers (µm)",
        structure: "Peptidoglycan cell wall, plasma membrane, cytoplasm, 70S ribosomes, circular nucleoid DNA, flagella, and piliated capsule.",
        traits: "Unicellular prokaryote reproducing via binary fission; lacks membrane-bound organelles or nucleus.",
        humanRel: "Commensal gut inhabitant aiding digestion and vitamin K production; certain pathogenic strains cause gastrointestinal infection."
      },
      virus: {
        name: "Virus (Influenza A Virion)",
        type: "Acellular Infectious Agent",
        scale: "Approx. 80 – 120 nanometers (nm) (Sub-microscopic)",
        structure: "Lipid envelope derived from host membrane, hemagglutinin (HA) & neuraminidase (NA) surface spikes, protein capsid, and negative-sense single-stranded RNA genome segments.",
        traits: "Completely acellular, metabolically inert outside a host cell; cannot replicate without hijacking host ribosome/polymerase machinery.",
        humanRel: "Obligate intracellular respiratory pathogen causing acute viral influenza; antibiotics possess zero pharmacological activity against it."
      },
      fungus: {
        name: "Fungus (*Saccharomyces cerevisiae* Yeast)",
        type: "Eukaryotic Microorganism",
        scale: "Approx. 4.0 – 10.0 micrometers (µm)",
        structure: "Rigid chitin cell wall, true membrane-bound nucleus with nucleolus, mitochondria, endoplasmic reticulum, vacuole, and budding daughter cells.",
        traits: "Unicellular eukaryote reproducing asexually via budding; facultative anaerobe capable of alcoholic fermentation.",
        humanRel: "Essential in baking and biomedical research; model organism for eukaryotic cell biology; harmless commensal."
      },
      protozoan: {
        name: "Protozoan (*Amoeba proteus*)",
        type: "Unicellular Eukaryote (Protist)",
        scale: "Approx. 250 – 500 micrometers (µm) (Visible under low-power light microscopy)",
        structure: "Flexible plasma membrane, granular endoplasm and clear ectoplasm, lobose pseudopodia, contractile vacuole (osmoregulation), and nucleus.",
        traits: "Motile heterotroph moving via cytoplasmic streaming and engulfing food particles via phagocytosis.",
        humanRel: "Free-living freshwater organism; related pathogenic protozoa include *Entamoeba histolytica* (amoebic dysentery)."
      }
    };

    function updateInfo() {
      const p = document.getElementById(infoPanelId);
      if (!p) return;
      const org = organisms[currentOrganism];
      p.innerHTML = `
        <div style="background:#ffffff; border:1.5px solid #CCFBF1; border-radius:12px; padding:18px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <strong style="color:#0F766E; font-size:16px;">${org.name}</strong>
            <span style="background:#F0FDFA; color:#0F766E; font-size:11.5px; font-weight:700; padding:3px 10px; border-radius:999px; border:1px solid #99F6E4;">${org.type}</span>
          </div>
          <p style="font-size:13px; color:#475569; margin:0 0 8px;"><strong>Physical Scale:</strong> ${org.scale}</p>
          <div style="background:#F8FAFC; border-left:3px solid #0F766E; padding:8px 12px; margin-bottom:10px; border-radius:0 6px 6px 0;">
            <strong style="font-size:12px; color:#12355B;">Key Anatomical Architecture:</strong>
            <div style="font-size:13px; color:#334155; margin-top:2px;">${org.structure}</div>
          </div>
          <div style="font-size:12.5px; color:#334155; line-height:1.6; margin-bottom:8px;">
            <strong>General Characteristics:</strong> ${org.traits}
          </div>
          <div style="background:#F0FDF4; border:1px solid #BBF7D0; padding:8px 12px; border-radius:8px; font-size:12.5px; color:#166534;">
            <strong>Human & Medical Relationship:</strong> ${org.humanRel}
          </div>
        </div>
      `;
    }

    function render() {
      const w = canvas.width / (window.devicePixelRatio || 1);
      const h = canvas.height / (window.devicePixelRatio || 1);
      ctx.clearRect(0, 0, w, h);

      // Microscope optical field (Circular lens with vignette)
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = Math.min(cx, cy) - 20;

      // Dark microscope body border
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(0, 0, w, h);

      // Light optical field
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();

      const fieldGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, r);
      fieldGrad.addColorStop(0, '#FFFFFF');
      fieldGrad.addColorStop(0.75, '#F0FDFA');
      fieldGrad.addColorStop(1, '#CCFBF1');
      ctx.fillStyle = fieldGrad;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

      // Reticle grid
      ctx.strokeStyle = 'rgba(15, 118, 110, 0.12)';
      ctx.lineWidth = 1;
      for (let x = cx - r; x < cx + r; x += 25) {
        ctx.beginPath(); ctx.moveTo(x, cy - r); ctx.lineTo(x, cy + r); ctx.stroke();
      }
      for (let y = cy - r; y < cy + r; y += 25) {
        ctx.beginPath(); ctx.moveTo(cx - r, y); ctx.lineTo(cx + r, y); ctx.stroke();
      }

      // Draw specimen inside optical field
      ctx.save();
      ctx.translate(cx, cy);
      if (isRotating) rotation += 0.008;
      ctx.rotate(rotation);
      ctx.scale(zoom, zoom);

      // Focus blur emulation
      const blurAmt = Math.abs(10 - focus) * 0.8;
      ctx.filter = blurAmt > 0.5 ? `blur(${blurAmt}px)` : 'none';

      if (currentOrganism === 'bacterium') {
        // Rod-shaped bacterium (bacillus)
        ctx.fillStyle = '#0D9488';
        ctx.strokeStyle = '#115E59';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(-60, -25, 120, 50, 25);
        ctx.fill(); ctx.stroke();

        // Inner nucleoid region
        ctx.strokeStyle = '#F0FDFA';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-35, 0);
        ctx.bezierCurveTo(-20, -14, -5, 14, 10, -10);
        ctx.bezierCurveTo(20, 12, 35, -8, 45, 0);
        ctx.stroke();

        // Flagella
        ctx.strokeStyle = '#0F766E';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-60, 0);
        ctx.bezierCurveTo(-90, -30, -110, 30, -140, 0);
        ctx.stroke();
      } else if (currentOrganism === 'virus') {
        // Spherical virus virion with spikes
        const virR = 48;
        ctx.fillStyle = '#8B5CF6';
        ctx.strokeStyle = '#6D28D9';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, virR, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();

        // Core RNA/DNA
        ctx.strokeStyle = '#F3E8FF';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, 22, 0, Math.PI * 2);
        ctx.stroke();

        // Glycoprotein spikes
        for (let a = 0; a < Math.PI * 2; a += Math.PI / 8) {
          const sx = Math.cos(a) * virR;
          const sy = Math.sin(a) * virR;
          const ex = Math.cos(a) * (virR + 18);
          const ey = Math.sin(a) * (virR + 18);
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(ex, ey);
          ctx.strokeStyle = '#C084FC';
          ctx.lineWidth = 3;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(ex, ey, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = '#E879F9';
          ctx.fill();
        }
      } else if (currentOrganism === 'fungus') {
        // Budding yeast cells
        ctx.fillStyle = '#EAB308';
        ctx.strokeStyle = '#CA8A04';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(-15, 0, 48, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();

        // Nucleus
        ctx.fillStyle = '#A16207';
        ctx.beginPath();
        ctx.arc(-22, -10, 14, 0, Math.PI * 2);
        ctx.fill();

        // Budding daughter cell
        ctx.fillStyle = '#FDE047';
        ctx.beginPath();
        ctx.arc(42, -20, 24, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
      } else if (currentOrganism === 'protozoan') {
        // Irregular Amoeba with pseudopodia
        ctx.fillStyle = 'rgba(16, 185, 129, 0.65)';
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(-60, -20);
        ctx.bezierCurveTo(-80, -60, -20, -80, 20, -60);
        ctx.bezierCurveTo(80, -50, 90, 10, 60, 40);
        ctx.bezierCurveTo(40, 80, -20, 70, -50, 50);
        ctx.bezierCurveTo(-90, 40, -80, 0, -60, -20);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Nucleus & contractile vacuole
        ctx.fillStyle = '#047857';
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.beginPath();
        ctx.arc(30, -20, 10, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
      }
      ctx.restore();

      // Vignette shadow around ocular lens
      const lensEdge = ctx.createRadialGradient(cx, cy, r - 30, cx, cy, r);
      lensEdge.addColorStop(0, 'rgba(0,0,0,0)');
      lensEdge.addColorStop(1, 'rgba(0,0,0,0.6)');
      ctx.fillStyle = lensEdge;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      // Optical crosshair in center
      ctx.strokeStyle = 'rgba(15, 118, 110, 0.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - 20, cy); ctx.lineTo(cx + 20, cy);
      ctx.moveTo(cx, cy - 20); ctx.lineTo(cx, cy + 20);
      ctx.stroke();

      ctx.restore();

      // Lens bezel ring
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      // Overlay status
      ctx.fillStyle = '#14B8A6';
      ctx.font = 'bold 11.5px system-ui, sans-serif';
      ctx.fillText(`MAGNIFICATION: ${(zoom * 400).toFixed(0)}X | FOCUS: ${focus}/10 | ROTATION: ${(rotation * 57.3).toFixed(0)}°`, 16, 22);

      animFrames['m6_microscope'] = requestAnimationFrame(render);
    }

    function resize() {
      const rect = canvas.parentElement ? canvas.parentElement.getBoundingClientRect() : { width: 500, height: 380 };
      const dpr = window.devicePixelRatio || 1;
      canvas.width = (rect.width || 500) * dpr;
      canvas.height = 380 * dpr;
      canvas.style.width = '100%';
      canvas.style.height = '380px';
      ctx.scale(dpr, dpr);
    }

    resize();
    updateInfo();
    render();

    window.selectNEETM6Organism = function(orgKey) {
      currentOrganism = orgKey;
      zoom = 1.0;
      rotation = 0;
      focus = 8;
      updateInfo();
    };

    window.adjustNEETM6MicroscopeZoom = function(delta) {
      zoom = Math.max(0.6, Math.min(2.5, zoom + delta));
    };

    window.setNEETM6MicroscopeFocus = function(val) {
      focus = Math.max(0, Math.min(10, parseInt(val, 10)));
    };

    window.toggleNEETM6MicroscopeRotate = function() {
      isRotating = !isRotating;
    };

    window.resetNEETM6Microscope = function() {
      zoom = 1.0;
      rotation = 0;
      focus = 8;
      isRotating = false;
    };
  };

  // -------------------------------------------------------------------------
  // 3. CHAPTER 3: IMMUNE DEFENSE JOURNEY & VACCINATION KINETICS
  // -------------------------------------------------------------------------
    // -------------------------------------------------------------------------
  // 3. CHAPTER 3: CELLULAR IMMUNE DEFENSE & PHAGOCYTOSIS CANVAS SIMULATION
  // -------------------------------------------------------------------------
  window.initNEETM6ImmuneJourney = function(containerId) {
    const c = document.getElementById(containerId);
    if (!c) return;

    cancelAnim('m6_immune_sim');

    let activeStage = 0;
    let t = 0;

    const stages = [
      {
        title: "Stage 1: External Barrier Defense",
        subtitle: "Mechanical & Chemical Exclusion",
        mechanism: "Intact stratified squamous keratinized epithelium (skin) and tight junctions prevent microbial penetrance. Sebaceous glands secrete lactic and fatty acids (pH 5.5), while tears and saliva deliver bactericidal lysozyme.",
        actors: "Keratinized epidermal barrier, ciliated respiratory mucociliary escalator, gastric hydrochloric acid (pH 1.5–2.0), lysozyme."
      },
      {
        title: "Stage 2: Tissue Breach & Acute Inflammation",
        subtitle: "Vascular Permeability & Chemical Alarm",
        mechanism: "Pathogens penetrate damaged skin. Resident mast cells and macrophages release histamine, leukotrienes, and chemokines, inducing local vasodilation, increased capillary permeability, and cellular recruitment.",
        actors: "Resident tissue macrophages, mast cells, histamine, prostaglandins, complement proteins."
      },
      {
        title: "Stage 3: Innate Phagocytic Engulfment",
        subtitle: "Non-Specific Cellular Destruction",
        mechanism: "Circulating neutrophils and extravasating monocytes (macrophages) recognize broad Pathogen-Associated Molecular Patterns (PAMPs). Microbes are engulfed into phagosomes and fused with lysosomes containing reactive oxygen species.",
        actors: "Neutrophils, circulating monocytes, activated macrophages, phagolysosomal enzymes."
      },
      {
        title: "Stage 4: Antigen Presentation & Helper T Signaling",
        subtitle: "The Bridge from Innate to Adaptive",
        mechanism: "Dendritic cells process degraded microbial proteins into linear peptide epitopes and present them on Major Histocompatibility Complex (MHC-II) molecules to naive CD4+ Helper T cells in local lymph nodes.",
        actors: "Dendritic antigen-presenting cells (APCs), MHC-II surface complexes, naive CD4+ T helper lymphocytes."
      },
      {
        title: "Stage 5: Humoral Clonal Selection & Antibody Secretion",
        subtitle: "High-Affinity Target Neutralization",
        mechanism: "Activated Helper T cells stimulate antigen-specific B lymphocytes. Selected B cells undergo clonal proliferation and differentiate into antibody-secreting plasma cells producing thousands of specific Y-shaped immunoglobulins per second.",
        actors: "Activated B lymphocytes, plasma cells, Y-shaped immunoglobulins (IgM & IgG), neutralizing antibodies."
      },
      {
        title: "Stage 6: Immunological Memory Formation",
        subtitle: "Long-Term Adaptive Protection",
        mechanism: "Following pathogen clearance, the majority of effector cells undergo apoptosis, leaving behind long-lived memory B and memory T cells. Any future encounter triggers a near-instantaneous, high-titer secondary immune response.",
        actors: "Long-lived memory B cells, central/effector memory T cells, elevated baseline serum antibody titers."
      }
    ];

    function setupCanvas() {
      const canvas = document.getElementById('m6-ch3-immune-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const w = (rect.width || 800);
      const h = 260;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.scale(dpr, dpr);

      function draw() {
        t += 0.03;
        ctx.clearRect(0, 0, w, h);

        // Dark medical slate background
        const bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, '#09131F');
        bg.addColorStop(1, '#042F2E');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // Grid lines
        ctx.strokeStyle = 'rgba(204, 251, 241, 0.05)';
        ctx.lineWidth = 1;
        for (let x = 0; x < w; x += 30) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        for (let y = 0; y < h; y += 30) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }

        const cx = w * 0.5;
        const cy = h * 0.5;

        if (activeStage === 0) {
          // STAGE 0: Epithelial Barrier & Pathogen Deflection
          // Keratinocyte cells
          for (let i = 0; i < 8; i++) {
            const kx = 100 + i * (w - 200) / 7;
            ctx.fillStyle = '#115E59';
            ctx.strokeStyle = '#2DD4BF';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(kx - 24, cy - 20, 48, 80, 8);
            ctx.fill(); ctx.stroke();
            // Nucleus
            ctx.fillStyle = '#0F766E';
            ctx.beginPath(); ctx.arc(kx, cy + 20, 8, 0, Math.PI * 2); ctx.fill();
          }
          // Tight junctions
          ctx.strokeStyle = '#F59E0B';
          ctx.lineWidth = 3;
          ctx.setLineDash([4, 2]);
          ctx.beginPath(); ctx.moveTo(80, cy - 18); ctx.lineTo(w - 80, cy - 18); ctx.stroke();
          ctx.setLineDash([]);

          // Pathogens deflecting off top
          for (let j = 0; j < 5; j++) {
            const px = 120 + j * 130 + Math.sin(t + j) * 20;
            const py = 50 + Math.cos(t * 1.5 + j) * 15;
            ctx.fillStyle = '#EF4444';
            ctx.beginPath(); ctx.ellipse(px, py, 14, 7, Math.PI / 4, 0, Math.PI * 2); ctx.fill();
            // Deflection shield flash
            ctx.strokeStyle = 'rgba(45, 212, 191, 0.6)';
            ctx.beginPath(); ctx.arc(px, cy - 20, 16, Math.PI, 0); ctx.stroke();
          }

          ctx.fillStyle = '#CCFBF1';
          ctx.font = 'bold 12.5px sans-serif';
          ctx.fillText("KERATINIZED EPITHELIAL BARRIER & ACIDIC SECRETIONS (pH 5.5)", 30, 30);
          ctx.fillStyle = '#94A3B8';
          ctx.font = '11px sans-serif';
          ctx.fillText("Deflecting foreign microbes prior to tissue infiltration", 30, 48);

        } else if (activeStage === 1) {
          // STAGE 1: Acute Inflammation & Capillary Diapedesis
          // Capillary vessel
          ctx.fillStyle = 'rgba(239, 68, 68, 0.15)';
          ctx.fillRect(40, cy - 60, w - 80, 120);
          ctx.strokeStyle = '#DC2626';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(40, cy - 60); ctx.lineTo(w - 40, cy - 60); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(40, cy + 60); ctx.lineTo(w - 40, cy + 60); ctx.stroke();

          // Neutrophils crossing endothelium (Diapedesis)
          const stepFrac = (Math.sin(t * 2) + 1) / 2;
          ctx.fillStyle = '#E2E8F0';
          ctx.strokeStyle = '#94A3B8';
          ctx.lineWidth = 2;

          // Flowing cells inside vessel
          for (let k = 0; k < 6; k++) {
            const rx = (k * 120 + t * 40) % (w - 120) + 60;
            ctx.beginPath(); ctx.arc(rx, cy, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            // Multi-lobed nucleus
            ctx.fillStyle = '#475569';
            ctx.beginPath(); ctx.arc(rx - 4, cy - 2, 4, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(rx + 4, cy + 2, 4, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#E2E8F0';
          }

          // Extravasating cell squeezing through pore
          ctx.beginPath();
          ctx.ellipse(cx, cy + 55 + stepFrac * 30, 12, 18, 0, 0, Math.PI * 2);
          ctx.fill(); ctx.stroke();

          // Histamine alarm rings
          ctx.strokeStyle = 'rgba(245, 158, 11, ' + (0.8 - stepFrac * 0.5) + ')';
          ctx.beginPath(); ctx.arc(cx, cy + 60, 20 + stepFrac * 40, 0, Math.PI * 2); ctx.stroke();

          ctx.fillStyle = '#F87171';
          ctx.font = 'bold 12.5px sans-serif';
          ctx.fillText("HISTAMINE-MEDIATED VASODILATION & NEUTROPHIL DIAPEDESIS", 30, 30);
          ctx.fillStyle = '#94A3B8';
          ctx.font = '11px sans-serif';
          ctx.fillText("Increased capillary permeability enables leukocyte extravasation", 30, 48);

        } else if (activeStage === 2) {
          // STAGE 2: Phagocytic Engulfment by Macrophage
          // Macrophage body
          ctx.fillStyle = 'rgba(15, 118, 110, 0.85)';
          ctx.strokeStyle = '#2DD4BF';
          ctx.lineWidth = 3;

          const arm = Math.sin(t * 2) * 20;
          ctx.beginPath();
          ctx.moveTo(cx - 80, cy - 60);
          ctx.bezierCurveTo(cx - 100, cy - 20, cx - 100, cy + 40, cx - 70, cy + 70);
          ctx.bezierCurveTo(cx - 20, cy + 90, cx + 50, cy + 80, cx + 70, cy + 50);
          // Pseudopodia reaching out
          ctx.bezierCurveTo(cx + 80 + arm, cy + 20, cx + 110 + arm, cy - 10, cx + 80, cy - 30);
          ctx.bezierCurveTo(cx + 50, cy - 10, cx + 20, cy - 20, cx, cy - 70);
          ctx.closePath();
          ctx.fill(); ctx.stroke();

          // Nucleus & Lysosomes
          ctx.fillStyle = '#134E4A';
          ctx.beginPath(); ctx.ellipse(cx - 25, cy + 10, 28, 20, 0, 0, Math.PI * 2); ctx.fill();

          // Lysosomes with enzymes
          for (let l = 0; l < 4; l++) {
            const lx = cx - 10 + Math.cos(l * 1.5) * 25;
            const ly = cy - 20 + Math.sin(l * 1.5) * 25;
            ctx.fillStyle = '#F59E0B';
            ctx.beginPath(); ctx.arc(lx, ly, 6, 0, Math.PI * 2); ctx.fill();
          }

          // Bacterium being engulfed
          const bx = cx + 50 + Math.cos(t * 2) * 8;
          const by = cy - 10 + Math.sin(t * 2) * 5;
          ctx.fillStyle = '#EF4444';
          ctx.beginPath(); ctx.ellipse(bx, by, 16, 8, Math.PI / 4, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#FCA5A5';
          ctx.lineWidth = 1.5; ctx.stroke();

          ctx.fillStyle = '#2DD4BF';
          ctx.font = 'bold 12.5px sans-serif';
          ctx.fillText("PHAGOCYTE PSEUDOPODIA ENGULFING PATHOGEN (PHAGOSOME)", 30, 30);
          ctx.fillStyle = '#94A3B8';
          ctx.font = '11px sans-serif';
          ctx.fillText("Lysosomal fusion generates reactive oxygen species to digest microbe", 30, 48);

        } else if (activeStage === 3) {
          // STAGE 3: Antigen Presentation (Dendritic Cell + CD4+ T Cell)
          // Dendritic Cell (Left)
          ctx.fillStyle = '#0F766E';
          ctx.strokeStyle = '#2DD4BF';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(cx - 90, cy, 55, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 11px sans-serif';
          ctx.fillText("Dendritic APC", cx - 130, cy + 4);

          // MHC Class II Complex on surface
          ctx.fillStyle = '#F59E0B';
          ctx.fillRect(cx - 36, cy - 12, 24, 24);
          // Antigen peptide epitope in groove
          ctx.fillStyle = '#EF4444';
          ctx.beginPath(); ctx.arc(cx - 24, cy, 6, 0, Math.PI * 2); ctx.fill();

          // CD4+ Helper T Cell (Right)
          ctx.fillStyle = '#1E3A8A';
          ctx.strokeStyle = '#60A5FA';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(cx + 90, cy, 55, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 11px sans-serif';
          ctx.fillText("CD4+ T Cell", cx + 55, cy + 4);

          // T-Cell Receptor (TCR) docking
          ctx.fillStyle = '#60A5FA';
          ctx.fillRect(cx + 12, cy - 10, 24, 20);

          // Cytokine pulses
          const pulse = (Math.sin(t * 3) + 1) / 2;
          ctx.strokeStyle = 'rgba(52, 211, 153, ' + (0.9 - pulse * 0.5) + ')';
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(cx, cy, 25 + pulse * 20, 0, Math.PI * 2); ctx.stroke();

          ctx.fillStyle = '#60A5FA';
          ctx.font = 'bold 12.5px sans-serif';
          ctx.fillText("MHC-II PEPTIDE PRESENTATION TO T-CELL RECEPTOR (TCR)", 30, 30);
          ctx.fillStyle = '#94A3B8';
          ctx.font = '11px sans-serif';
          ctx.fillText("Dendritic cell activates Helper T-cell via co-stimulatory cytokines", 30, 48);

        } else if (activeStage === 4) {
          // STAGE 4: Antibody Secretion & Neutralization
          // Plasma Cell (Left)
          ctx.fillStyle = '#065F46';
          ctx.strokeStyle = '#34D399';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(cx - 130, cy, 50, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 11px sans-serif';
          ctx.fillText("Plasma Cell", cx - 165, cy + 4);

          // Fired Y-shaped antibodies flying rightward
          for (let a = 0; a < 6; a++) {
            const ax = cx - 70 + ((t * 80 + a * 50) % (w * 0.45));
            const ay = cy - 50 + Math.sin(t * 2 + a) * 40;
            // Draw Y-shaped antibody
            ctx.strokeStyle = '#38BDF8';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(ax - 8, ay - 10); ctx.lineTo(ax, ay);
            ctx.moveTo(ax + 8, ay - 10); ctx.lineTo(ax, ay);
            ctx.moveTo(ax, ay); ctx.lineTo(ax, ay + 14);
            ctx.stroke();
          }

          // Target Pathogen Virion (Right) being bound
          const vx = cx + 130;
          const vy = cy;
          ctx.fillStyle = '#991B1B';
          ctx.strokeStyle = '#F87171';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(vx, vy, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          // Viral spikes
          for (let sp = 0; sp < 8; sp++) {
            const ang = sp * Math.PI / 4;
            ctx.beginPath();
            ctx.moveTo(vx + Math.cos(ang) * 28, vy + Math.sin(ang) * 28);
            ctx.lineTo(vx + Math.cos(ang) * 38, vy + Math.sin(ang) * 38);
            ctx.stroke();
          }
          // Neutralized label
          ctx.fillStyle = '#38BDF8';
          ctx.font = 'bold 10px sans-serif';
          ctx.fillText("NEUTRALIZED", vx - 34, vy + 48);

          ctx.fillStyle = '#38BDF8';
          ctx.font = 'bold 12.5px sans-serif';
          ctx.fillText("PLASMA B-CELL SECRETING SPECIFIC Y-SHAPED ANTIBODIES (IgG)", 30, 30);
          ctx.fillStyle = '#94A3B8';
          ctx.font = '11px sans-serif';
          ctx.fillText("High-affinity immunoglobulins bind surface epitopes and block entry", 30, 48);

        } else if (activeStage === 5) {
          // STAGE 5: Long-lived Immunological Memory
          // Memory B & Memory T cells with protective shield
          ctx.fillStyle = '#065F46';
          ctx.strokeStyle = '#10B981';
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(cx - 70, cy, 45, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 11px sans-serif';
          ctx.fillText("Memory B", cx - 98, cy + 4);

          ctx.fillStyle = '#1E3A8A';
          ctx.strokeStyle = '#3B82F6';
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(cx + 70, cy, 45, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 11px sans-serif';
          ctx.fillText("Memory T", cx + 42, cy + 4);

          // Pulsing protective shield
          const sRad = 150 + Math.sin(t * 2) * 8;
          ctx.strokeStyle = 'rgba(45, 212, 191, 0.4)';
          ctx.lineWidth = 2.5;
          ctx.setLineDash([6, 4]);
          ctx.beginPath(); ctx.arc(cx, cy, sRad, 0, Math.PI * 2); ctx.stroke();
          ctx.setLineDash([]);

          ctx.fillStyle = '#34D399';
          ctx.font = 'bold 12.5px sans-serif';
          ctx.fillText("IMMUNOLOGICAL MEMORY & RAPID SECONDARY RE-EXPOSURE SHIELD", 30, 30);
          ctx.fillStyle = '#94A3B8';
          ctx.font = '11px sans-serif';
          ctx.fillText("Decades-long surveillance affords rapid, robust protective defense", 30, 48);
        }

        animFrames['m6_immune_sim'] = requestAnimationFrame(draw);
      }

      draw();
    }

    function render() {
      const st = stages[activeStage];
      c.innerHTML = `
        <div style="background:#ffffff; border:1.5px solid #CCFBF1; border-radius:14px; padding:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
            <span style="font-size:12px; color:#0F766E; font-weight:800; background:#F0FDFA; border:1px solid #99F6E4; padding:4px 12px; border-radius:999px;">
              INTERACTIVE 3D-STYLE HOST DEFENSE CASCADE • 6 PHASES
            </span>
            <span style="font-size:12.5px; color:#64748B; font-weight:700;">Stage ${activeStage + 1} of 6</span>
          </div>

          <!-- 3D Cellular Simulation Canvas -->
          <canvas id="m6-ch3-immune-canvas" width="800" height="260" style="width:100%; height:260px; display:block; border-radius:12px; margin-bottom:16px; background:#0F172A; box-shadow:0 6px 18px rgba(15,118,110,0.15);"></canvas>

          <!-- Progress Ribbon -->
          <div style="display:grid; grid-template-columns: repeat(6, 1fr); gap:6px; margin-bottom:18px;">
            ${stages.map((s, idx) => `
              <button type="button" class="m6-stage-tab" data-stage="${idx}" style="background:${idx === activeStage ? '#0F766E' : (idx < activeStage ? '#CCFBF1' : '#F1F5F9')}; color:${idx === activeStage ? '#FFFFFF' : '#1E293B'}; border:none; border-radius:6px; padding:8px 4px; font-size:11px; font-weight:800; cursor:pointer; text-align:center;">
                ${idx + 1}. ${s.title.split(':')[0].replace('Stage ', '')}
              </button>
            `).join('')}
          </div>

          <!-- Active Stage Card -->
          <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:20px;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:10px;">
              <div>
                <h4 style="font-size:17px; color:#12355B; margin:0 0 4px;">${st.title}</h4>
                <span style="font-size:13px; color:#0F766E; font-weight:700;">${st.subtitle}</span>
              </div>
            </div>

            <p style="font-size:14px; color:#334155; line-height:1.7; margin:0 0 14px;">
              ${st.mechanism}
            </p>

            <div style="background:#FFFFFF; border-left:4px solid #0F766E; padding:10px 14px; border-radius:0 8px 8px 0; box-shadow:0 2px 6px rgba(0,0,0,0.04);">
              <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">Primary Biological Actors:</strong>
              <div style="font-size:13px; color:#1E293B; margin-top:2px;">${st.actors}</div>
            </div>

            <div style="display:flex; justify-content:space-between; margin-top:16px;">
              <button type="button" class="m6-stage-nav" data-dir="-1" ${activeStage === 0 ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : 'style="cursor:pointer;"'} style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; padding:8px 16px; font-size:13px; font-weight:700; color:#334155;">Previous Stage</button>
              <button type="button" class="m6-stage-nav" data-dir="1" ${activeStage === 5 ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : 'style="cursor:pointer;"'} style="background:#0F766E; border:none; border-radius:8px; padding:8px 18px; font-size:13px; font-weight:700; color:#FFFFFF;">Next Stage</button>
            </div>
          </div>
        </div>
      `;

      c.querySelectorAll('.m6-stage-tab').forEach(b => {
        b.onclick = () => {
          activeStage = parseInt(b.getAttribute('data-stage'), 10);
          render();
        };
      });

      c.querySelectorAll('.m6-stage-nav').forEach(b => {
        b.onclick = () => {
          const d = parseInt(b.getAttribute('data-dir'), 10);
          activeStage = Math.max(0, Math.min(5, activeStage + d));
          render();
        };
      });

      setupCanvas();
    }

    render();
  };

  // -------------------------------------------------------------------------
  // 4. CHAPTER 4: CHAIN OF INFECTION & OUTBREAK SIMULATION CANVAS
  // -------------------------------------------------------------------------
  window.initNEETM6ChainOfInfection = function(containerId) {
    const c = document.getElementById(containerId);
    if (!c) return;

    cancelAnim('m6_chain_sim');

    let selectedLink = 3; // Transmission mode
    let brokenLinks = [];
    let t = 0;

    const links = [
      { id: 0, name: "1. Infectious Agent", desc: "Pathogenic microorganism capable of causing disease (e.g., bacterium, virus, fungus, protozoan).", breakAction: "Antimicrobial therapy, sterilization" },
      { id: 1, name: "2. Reservoir", desc: "Natural habitat where the pathogen lives, multiplies, and survives (e.g., human host, water supply, animal carrier).", breakAction: "Isolation, sanitation, vector eradication" },
      { id: 2, name: "3. Portal of Exit", desc: "Path by which pathogen leaves the reservoir (e.g., respiratory droplet spray, blood, digestive tract secretions).", breakAction: "Face coverings, containment of excretions" },
      { id: 3, name: "4. Mode of Transmission", desc: "Mechanism of movement from reservoir to host (e.g., direct contact, airborne nuclei, fomites, contaminated food/water).", breakAction: "Hand hygiene, surface disinfection, physical distancing, ventilation" },
      { id: 4, name: "5. Portal of Entry", desc: "Site through which pathogen gains access into the host (e.g., broken cutaneous laceration, mucous membranes, inhalation).", breakAction: "PPE (gloves, masks), wound dressing, sterile catheters" },
      { id: 5, name: "6. Susceptible Host", desc: "Individual lacking specific immunity or possessing impaired physiological defenses against the pathogen.", breakAction: "Vaccination, nutrition, treatment of underlying conditions" }
    ];

    function setupCanvas() {
      const canvas = document.getElementById('m6-ch4-chain-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const w = (rect.width || 800);
      const h = 260;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.scale(dpr, dpr);

      function draw() {
        t += 0.025;
        ctx.clearRect(0, 0, w, h);

        // Dark background
        const bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, '#0F172A');
        bg.addColorStop(1, '#022C22');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        const cx = w * 0.5;
        const cy = h * 0.5;
        const radius = Math.min(w * 0.35, 95);

        const nodeCoords = [];
        for (let i = 0; i < 6; i++) {
          const angle = (i * Math.PI / 3) - Math.PI / 2;
          nodeCoords.push({
            x: cx + Math.cos(angle) * (radius * 1.6),
            y: cy + Math.sin(angle) * (radius * 0.85),
            id: i
          });
        }

        // Draw connecting transmission paths
        const hasBreak = brokenLinks.length > 0;
        for (let i = 0; i < 6; i++) {
          const nextIdx = (i + 1) % 6;
          const p1 = nodeCoords[i];
          const p2 = nodeCoords[nextIdx];
          const isLinkBroken = brokenLinks.includes(i);

          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          if (isLinkBroken) {
            ctx.strokeStyle = '#EF4444';
            ctx.lineWidth = 3;
            ctx.setLineDash([6, 4]);
            ctx.stroke();
            ctx.setLineDash([]);
            // Sever mark
            const mx = (p1.x + p2.x) / 2;
            const my = (p1.y + p2.y) / 2;
            ctx.fillStyle = '#EF4444';
            ctx.beginPath(); ctx.arc(mx, my, 8, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 9px sans-serif';
            ctx.fillText("X", mx - 3, my + 3);
          } else {
            ctx.strokeStyle = hasBreak ? '#64748B' : '#0F766E';
            ctx.lineWidth = 2.5;
            ctx.stroke();

            // Traveling pathogen packet if not broken
            if (!hasBreak) {
              const packetPos = (t + i * 0.3) % 1;
              const px = p1.x + (p2.x - p1.x) * packetPos;
              const py = p1.y + (p2.y - p1.y) * packetPos;
              ctx.fillStyle = '#34D399';
              ctx.beginPath(); ctx.arc(px, py, 4, 0, Math.PI * 2); ctx.fill();
            }
          }
        }

        // Draw Nodes
        nodeCoords.forEach((nc, idx) => {
          const isSel = selectedLink === idx;
          const isBrk = brokenLinks.includes(idx);
          ctx.beginPath();
          ctx.arc(nc.x, nc.y, 22, 0, Math.PI * 2);
          ctx.fillStyle = isBrk ? '#7F1D1D' : (isSel ? '#0F766E' : '#1E293B');
          ctx.fill();
          ctx.strokeStyle = isBrk ? '#EF4444' : (isSel ? '#2DD4BF' : '#475569');
          ctx.lineWidth = isSel ? 3 : 2;
          ctx.stroke();

          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 11px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText((idx + 1).toString(), nc.x, nc.y + 4);
        });

        // Center Status Badge
        ctx.textAlign = 'center';
        if (hasBreak) {
          ctx.fillStyle = 'rgba(22, 101, 52, 0.85)';
          ctx.fillRect(cx - 150, cy - 20, 300, 40);
          ctx.strokeStyle = '#86EFAC';
          ctx.lineWidth = 1.5; ctx.strokeRect(cx - 150, cy - 20, 300, 40);
          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 12px sans-serif';
          ctx.fillText("TRANSMISSION BROKEN • R0 < 1.0", cx, cy - 2);
          ctx.fillStyle = '#CCFBF1';
          ctx.font = '10.5px sans-serif';
          ctx.fillText("Epidemic propagation terminated by intervention", cx, cy + 12);
        } else {
          ctx.fillStyle = 'rgba(153, 27, 27, 0.85)';
          ctx.fillRect(cx - 150, cy - 20, 300, 40);
          ctx.strokeStyle = '#FECACA';
          ctx.lineWidth = 1.5; ctx.strokeRect(cx - 150, cy - 20, 300, 40);
          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 12px sans-serif';
          ctx.fillText("ACTIVE TRANSMISSION CYCLE • R0 = 3.2", cx, cy - 2);
          ctx.fillStyle = '#FEE2E2';
          ctx.font = '10.5px sans-serif';
          ctx.fillText("Click any link below to apply barrier intervention", cx, cy + 12);
        }
        ctx.textAlign = 'left';

        animFrames['m6_chain_sim'] = requestAnimationFrame(draw);
      }

      draw();
    }

    function render() {
      const cur = links[selectedLink];
      c.innerHTML = `
        <div style="background:#ffffff; border:1.5px solid #CCFBF1; border-radius:14px; padding:22px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
            <span style="font-size:12px; color:#0F766E; font-weight:800; background:#F0FDFA; padding:4px 12px; border-radius:999px; border:1px solid #99F6E4;">
              INTERACTIVE 6-LINK CHAIN OF INFECTION & R0 TRANSMISSION SIMULATOR
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Break Any Link to Halt Outbreak</span>
          </div>

          <!-- Dynamic Orbital Canvas -->
          <canvas id="m6-ch4-chain-canvas" width="800" height="260" style="width:100%; height:260px; display:block; border-radius:12px; margin-bottom:16px; background:#0B132B; box-shadow:0 6px 18px rgba(15,118,110,0.15);"></canvas>

          <!-- Chain Links Buttons -->
          <div style="display:grid; grid-template-columns: repeat(6, 1fr); gap:8px; margin-bottom:18px;">
            ${links.map(l => {
              const isBroken = brokenLinks.includes(l.id);
              const isSelected = selectedLink === l.id;
              return `
                <div class="m6-chain-box" data-id="${l.id}" style="background:${isBroken ? '#FEF2F2' : (isSelected ? '#0F766E' : '#F0FDFA')}; color:${isBroken ? '#DC2626' : (isSelected ? '#FFFFFF' : '#0F766E')}; border:1.5px solid ${isBroken ? '#F87171' : '#0F766E'}; border-radius:10px; padding:12px 6px; text-align:center; cursor:pointer; transition:all 0.2s;">
                  <div style="font-size:11px; font-weight:800; margin-bottom:4px;">${l.name.split('.')[0]}</div>
                  <div style="font-size:12px; font-weight:700; line-height:1.2;">${l.name.split('. ')[1]}</div>
                  <div style="font-size:10.5px; font-weight:800; margin-top:6px; color:${isBroken ? '#DC2626' : (isSelected ? '#99F6E4' : '#14B8A6')}">${isBroken ? 'BROKEN' : 'ACTIVE'}</div>
                </div>
              `;
            }).join('')}
          </div>

          <!-- Inspector Panel -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <h4 style="color:#0F766E; font-size:16px; margin:0;">${cur.name}</h4>
              <button type="button" class="m6-toggle-break" data-id="${cur.id}" style="background:${brokenLinks.includes(cur.id) ? '#10B981' : '#E11D48'}; color:#FFFFFF; border:none; border-radius:8px; padding:6px 14px; font-size:12px; font-weight:800; cursor:pointer;">
                ${brokenLinks.includes(cur.id) ? 'Restore Link' : 'Break Link With Intervention'}
              </button>
            </div>
            <p style="font-size:13.5px; color:#334155; line-height:1.6; margin:0 0 10px;">${cur.desc}</p>
            <div style="background:#FFFFFF; border-left:3px solid #0F766E; padding:8px 12px; border-radius:0 6px 6px 0;">
              <span style="font-size:12px; color:#0F766E; font-weight:700;">Targeted Interventions That Break This Link:</span>
              <div style="font-size:13px; color:#1E293B; margin-top:2px;">${cur.breakAction}</div>
            </div>
          </div>
        </div>
      `;

      c.querySelectorAll('.m6-chain-box').forEach(b => {
        b.onclick = () => {
          selectedLink = parseInt(b.getAttribute('data-id'), 10);
          render();
        };
      });

      const breakBtn = c.querySelector('.m6-toggle-break');
      if (breakBtn) {
        breakBtn.onclick = () => {
          const id = parseInt(breakBtn.getAttribute('data-id'), 10);
          if (brokenLinks.includes(id)) {
            brokenLinks = brokenLinks.filter(x => x !== id);
          } else {
            brokenLinks.push(id);
          }
          render();
        };
      }

      setupCanvas();
    }

    render();
  };

  // -------------------------------------------------------------------------
  // 5. CHAPTER 5: CLINICAL DIAGNOSTIC REASONING & ROC TELEMETRY CANVAS
  // -------------------------------------------------------------------------
  window.initNEETM6DiagnosticReasoning = function(containerId) {
    const c = document.getElementById(containerId);
    if (!c) return;

    cancelAnim('m6_diag_sim');

    let selectedEv = 'vitals';
    let rocCutoff = 0.55; // 0 to 1
    let t = 0;

    const evidenceOptions = {
      cbc: {
        title: "Complete Blood Count (CBC) with Peripheral Smear",
        findings: "Hemoglobin: 10.2 g/dL (Low, Reference 12.0–15.5 g/dL). Mean Corpuscular Volume (MCV): 72 fL (Microcytic, Reference 80–100 fL). Platelets and total leukocyte count normal.",
        clinicalUtility: "Confirms microcytic hypochromic anemia. Highly useful to establish presence and morphological category of anemia.",
        limitation: "Does NOT establish underlying etiology (e.g. dietary iron deficiency vs thalassemia trait vs chronic blood loss)."
      },
      cxr: {
        title: "Standard Posterior-Anterior (PA) Chest Radiograph",
        findings: "Lungs fully aerated with zero focal consolidation, pneumothorax, or pleural effusion. Normal cardiothoracic ratio (<50%).",
        clinicalUtility: "Effectively rules out gross pulmonary infection (lobar pneumonia), pulmonary edema, and gross cardiomegaly.",
        limitation: "Cannot evaluate biochemical anemias, microvascular dysfunction, or cellular metabolic deficits."
      },
      vitals: {
        title: "Orthostatic Blood Pressure & Pulse Oximetry Telemetry",
        findings: "Supine BP: 122/78 mmHg, Heart Rate: 72 bpm. Standing BP: 120/76 mmHg, Heart Rate: 78 bpm. Arterial Oxygen Saturation (SpO2): 99% on room air.",
        clinicalUtility: "Demonstrates adequate resting pulmonary arterial oxygenation and rules out significant acute hypovolemic orthostasis.",
        limitation: "Normal SpO2 indicates hemoglobin is well-saturated with oxygen, but does not indicate total hemoglobin concentration."
      },
      history: {
        title: "Focused Nutritional & Menstrual Clinical History",
        findings: "Patient reports adopting a strict unfortified plant-based diet 14 months ago with minimal bioavailable iron sources. No melena, hematochezia, or menorrhagia.",
        clinicalUtility: "Crucial epidemiological context that elevates pre-test probability for nutritional iron-deficiency anemia.",
        limitation: "Subjective patient report; cannot quantify biochemical ferritin depletion without confirmatory serum laboratory assays."
      }
    };

    function setupCanvas() {
      const canvas = document.getElementById('m6-ch5-diag-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const w = (rect.width || 800);
      const h = 260;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.scale(dpr, dpr);

      function draw() {
        t += 0.03;
        ctx.clearRect(0, 0, w, h);

        // Dark medical monitor background
        ctx.fillStyle = '#050B14';
        ctx.fillRect(0, 0, w, h);

        // Split screen: Left = Telemetry Monitor, Right = ROC Curve
        const midX = w * 0.52;

        // Divider
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(midX, 10); ctx.lineTo(midX, h - 10); ctx.stroke();

        // --- LEFT: TELEMETRY OSCILLOSCOPE ---
        ctx.fillStyle = '#10B981';
        ctx.font = 'bold 11px monospace';
        ctx.fillText("LEAD II ECG: 74 BPM [NORMAL SINUS]", 20, 24);

        // ECG Lead II trace
        ctx.strokeStyle = '#10B981';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = 20; x < midX - 20; x += 2) {
          const phase = ((x + t * 60) % 180) / 180;
          let yOffset = 0;
          if (phase > 0.15 && phase < 0.25) yOffset = -8 * Math.sin((phase - 0.15) * 10 * Math.PI);
          else if (phase > 0.38 && phase < 0.44) yOffset = 35 * Math.sin((phase - 0.38) * 16.6 * Math.PI);
          else if (phase >= 0.44 && phase < 0.48) yOffset = -12 * Math.sin((phase - 0.44) * 25 * Math.PI);
          else if (phase > 0.65 && phase < 0.8) yOffset = -12 * Math.sin((phase - 0.65) * 6.6 * Math.PI);

          const py = 65 + yOffset;
          if (x === 20) ctx.moveTo(x, py); else ctx.lineTo(x, py);
        }
        ctx.stroke();

        // SpO2 Photoplethysmograph trace
        ctx.fillStyle = '#06B6D4';
        ctx.fillText("SpO2 PLETH: 99% [ADEQUATE HEMOGLOBIN SATURATION]", 20, 120);
        ctx.strokeStyle = '#06B6D4';
        ctx.beginPath();
        for (let x = 20; x < midX - 20; x += 2) {
          const phase = ((x + t * 50) % 160) / 160;
          const py = 155 - 18 * Math.sin(phase * Math.PI) * (1 - phase * 0.5);
          if (x === 20) ctx.moveTo(x, py); else ctx.lineTo(x, py);
        }
        ctx.stroke();

        // Arterial BP reading
        ctx.fillStyle = '#F59E0B';
        ctx.fillText("ARTERIAL PRESSURE: 122/78 mmHg (MAP: 92)", 20, 215);
        ctx.strokeStyle = '#F59E0B';
        ctx.beginPath();
        for (let x = 20; x < midX - 20; x += 2) {
          const phase = ((x + t * 45) % 170) / 170;
          const py = 240 - 15 * Math.pow(Math.sin(phase * Math.PI), 2);
          if (x === 20) ctx.moveTo(x, py); else ctx.lineTo(x, py);
        }
        ctx.stroke();

        // --- RIGHT: RECEIVER OPERATING CHARACTERISTIC (ROC) CURVE ---
        const rw = w - midX - 40;
        const rh = h - 60;
        const ox = midX + 30;
        const oy = h - 25;

        ctx.fillStyle = '#E2E8F0';
        ctx.font = 'bold 11px sans-serif';
        ctx.fillText("DIAGNOSTIC ROC CURVE (AUC = 0.92)", ox, 22);

        // Axes
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(ox, oy); ctx.lineTo(ox + rw, oy); // X-axis (1 - Specificity)
        ctx.moveTo(ox, oy); ctx.lineTo(ox, oy - rh); // Y-axis (Sensitivity)
        ctx.stroke();

        ctx.fillStyle = '#94A3B8';
        ctx.font = '9.5px sans-serif';
        ctx.fillText("0", ox - 10, oy + 12);
        ctx.fillText("1 - Specificity (FPR)", ox + rw * 0.35, oy + 18);
        ctx.fillText("1.0", ox + rw - 10, oy + 12);

        ctx.fillText("1.0", ox - 20, oy - rh + 6);
        ctx.save();
        ctx.translate(ox - 14, oy - rh * 0.4);
        ctx.rotate(-Math.PI / 2);
        ctx.fillText("Sensitivity (TPR)", 0, 0);
        ctx.restore();

        // Chance line
        ctx.strokeStyle = '#334155';
        ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + rw, oy - rh); ctx.stroke();
        ctx.setLineDash([]);

        // Idealized ROC Curve: y = x^0.25
        ctx.strokeStyle = '#2DD4BF';
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let s = 0; s <= 1; s += 0.02) {
          const fpr = s;
          const tpr = Math.pow(s, 0.28);
          const px = ox + fpr * rw;
          const py = oy - tpr * rh;
          if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Current cutoff marker
        const curFpr = 1 - rocCutoff;
        const curTpr = Math.pow(curFpr, 0.28);
        const mx = ox + curFpr * rw;
        const my = oy - curTpr * rh;

        ctx.fillStyle = '#EF4444';
        ctx.beginPath(); ctx.arc(mx, my, 6, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.5; ctx.stroke();

        // Stats Box
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.fillRect(ox + rw - 130, 35, 125, 60);
        ctx.strokeStyle = '#0F766E'; ctx.strokeRect(ox + rw - 130, 35, 125, 60);

        ctx.fillStyle = '#2DD4BF';
        ctx.font = 'bold 10.5px sans-serif';
        ctx.fillText("Cutoff: " + rocCutoff.toFixed(2), ox + rw - 120, 52);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText("Sensitivity: " + Math.round(curTpr * 100) + "%", ox + rw - 120, 68);
        ctx.fillText("Specificity: " + Math.round(rocCutoff * 100) + "%", ox + rw - 120, 84);

        animFrames['m6_diag_sim'] = requestAnimationFrame(draw);
      }

      draw();
    }

    function render() {
      c.innerHTML = `
        <div style="background:#ffffff; border:1.5px solid #CCFBF1; border-radius:14px; padding:22px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
            <span style="font-size:12px; color:#0F766E; font-weight:800; background:#F0FDFA; padding:4px 12px; border-radius:999px; border:1px solid #99F6E4;">
              CLINICAL TELEMETRY MONITOR & ROC SENSITIVITY/SPECIFICITY LAB
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Multi-Parametric Diagnostic Synthesis</span>
          </div>

          <!-- Diagnostic Telemetry Canvas -->
          <canvas id="m6-ch5-diag-canvas" width="800" height="260" style="width:100%; height:260px; display:block; border-radius:12px; margin-bottom:16px; background:#050B14; box-shadow:0 6px 18px rgba(15,118,110,0.15);"></canvas>

          <!-- Cutoff Threshold Slider -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:12px 18px; margin-bottom:16px; display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap;">
            <strong style="font-size:12.5px; color:#0F766E;">Adjust Diagnostic Decision Threshold (Cutoff):</strong>
            <div style="display:flex; align-items:center; gap:10px; flex:1; min-width:200px;">
              <span style="font-size:11px; color:#64748B;">High Sensitivity (Rule-Out)</span>
              <input type="range" id="m6-roc-slider" min="0.10" max="0.95" step="0.05" value="${rocCutoff}" style="flex:1; cursor:pointer;">
              <span style="font-size:11px; color:#64748B;">High Specificity (Rule-In)</span>
            </div>
          </div>

          <!-- Patient Scenario Card -->
          <div style="background:#F0FDFA; border-left:4px solid #0F766E; border-radius:0 10px 10px 0; padding:14px 18px; margin-bottom:16px;">
            <strong style="color:#0F766E; font-size:14px; text-transform:uppercase;">Clinical Scenario:</strong>
            <p style="font-size:13.5px; color:#1E293B; margin:4px 0 0; line-height:1.6;">
              A 32-year-old individual reports a 2-month history of progressive fatigue, reduced exercise tolerance, and cold intolerance. Physical exam reveals mild conjunctival pallor. Select diagnostic investigations below to evaluate clinical reasoning.
            </p>
          </div>

          <!-- Evidence Selector Buttons -->
          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap:10px; margin-bottom:18px;">
            <button type="button" class="m6-ev-btn ${selectedEv === 'cbc' ? 'active' : ''}" data-ev="cbc" style="background:${selectedEv === 'cbc' ? '#0F766E' : '#FFFFFF'}; color:${selectedEv === 'cbc' ? '#FFFFFF' : '#0F766E'}; border:1.5px solid #0F766E; border-radius:8px; padding:10px; font-size:12.5px; font-weight:700; cursor:pointer;">
              Complete Blood Count (CBC)
            </button>
            <button type="button" class="m6-ev-btn ${selectedEv === 'cxr' ? 'active' : ''}" data-ev="cxr" style="background:${selectedEv === 'cxr' ? '#0F766E' : '#FFFFFF'}; color:${selectedEv === 'cxr' ? '#FFFFFF' : '#0F766E'}; border:1.5px solid #0F766E; border-radius:8px; padding:10px; font-size:12.5px; font-weight:700; cursor:pointer;">
              Chest Radiograph (X-Ray)
            </button>
            <button type="button" class="m6-ev-btn ${selectedEv === 'vitals' ? 'active' : ''}" data-ev="vitals" style="background:${selectedEv === 'vitals' ? '#0F766E' : '#FFFFFF'}; color:${selectedEv === 'vitals' ? '#FFFFFF' : '#0F766E'}; border:1.5px solid #0F766E; border-radius:8px; padding:10px; font-size:12.5px; font-weight:700; cursor:pointer;">
              Vital Signs & Telemetry
            </button>
            <button type="button" class="m6-ev-btn ${selectedEv === 'history' ? 'active' : ''}" data-ev="history" style="background:${selectedEv === 'history' ? '#0F766E' : '#FFFFFF'}; color:${selectedEv === 'history' ? '#FFFFFF' : '#0F766E'}; border:1.5px solid #0F766E; border-radius:8px; padding:10px; font-size:12.5px; font-weight:700; cursor:pointer;">
              Nutritional History
            </button>
          </div>

          <!-- Evaluation Display -->
          <div id="m6-ev-display" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px;">
            ${selectedEv ? `
              <h5 style="color:#12355B; font-size:15px; margin:0 0 6px;">${evidenceOptions[selectedEv].title}</h5>
              <div style="background:#FFFFFF; border:1px solid #E2E8F0; padding:10px 14px; border-radius:8px; margin-bottom:10px;">
                <span style="font-size:11.5px; color:#64748B; font-weight:700; text-transform:uppercase;">Observed Findings:</span>
                <div style="font-size:13.5px; color:#1E293B; margin-top:2px;">${evidenceOptions[selectedEv].findings}</div>
              </div>
              <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
                <div style="background:#F0FDF4; border-left:3px solid #16A34A; padding:8px 12px; border-radius:0 6px 6px 0;">
                  <strong style="font-size:11.5px; color:#166534; text-transform:uppercase;">What It Establishes:</strong>
                  <div style="font-size:12.5px; color:#166534; margin-top:2px;">${evidenceOptions[selectedEv].clinicalUtility}</div>
                </div>
                <div style="background:#FEF2F2; border-left:3px solid #EF4444; padding:8px 12px; border-radius:0 6px 6px 0;">
                  <strong style="font-size:11.5px; color:#991B1B; text-transform:uppercase;">Critical Diagnostic Limitation:</strong>
                  <div style="font-size:12.5px; color:#991B1B; margin-top:2px;">${evidenceOptions[selectedEv].limitation}</div>
                </div>
              </div>
            ` : `
              <p style="font-size:13.5px; color:#64748B; text-align:center; margin:10px 0;">
                Click any diagnostic investigation above to analyze what that evidence can and cannot establish.
              </p>
            `}
          </div>
        </div>
      `;

      c.querySelectorAll('.m6-ev-btn').forEach(b => {
        b.onclick = () => {
          selectedEv = b.getAttribute('data-ev');
          render();
        };
      });

      const slider = c.querySelector('#m6-roc-slider');
      if (slider) {
        slider.oninput = () => {
          rocCutoff = parseFloat(slider.value);
        };
      }

      setupCanvas();
    }

    render();
  };

  // -------------------------------------------------------------------------
  // 6. CHAPTER 6: 12-LEAD ECG & CARDIAC CONDUCTION DYNAMIC SIMULATOR
  // -------------------------------------------------------------------------
  window.initNEETM6HeartEcgVisualizer = function(canvasId) {
    const res = getCanvasCtx(canvasId);
    if (!res) return;
    const { canvas, ctx } = res;

    cancelAnim('m6_heart_ecg');

    let ecgX = 0;
    let cardiacCyclePhase = 0; // 0 to 1
    let isPaused = false;
    let cycleSpeed = 0.012; // ~72 beats per minute
    let rhythmMode = 'normal'; // 'normal', 'tachy', 'brady', 'stemi', 'arrhythmia'

    const ecgPoints = [];
    const maxPoints = 400;

    function getEcgYAtPhase(phase) {
      if (rhythmMode === 'stemi') {
        // STEMI: elevated ST segment
        if (phase >= 0.12 && phase <= 0.24) return 14 * Math.sin(((phase - 0.12) / 0.12) * Math.PI);
        if (phase >= 0.35 && phase < 0.38) return -8 * Math.sin(((phase - 0.35) / 0.03) * Math.PI);
        if (phase >= 0.38 && phase <= 0.44) return 65 * Math.sin(((phase - 0.38) / 0.06) * Math.PI);
        if (phase > 0.44 && phase <= 0.75) {
          // Sustained ST elevation > 35px
          return 35 + 10 * Math.sin(((phase - 0.44) / 0.31) * Math.PI);
        }
        return 0;
      }
      if (rhythmMode === 'arrhythmia') {
        // Irregular chaotic fibrillatory waves
        return (Math.sin(phase * 40) * 8 + Math.cos(phase * 70) * 12 + (phase > 0.4 && phase < 0.5 ? 45 : 0));
      }

      // Standard idealized Lead II waveform
      if (phase >= 0.12 && phase <= 0.24) {
        return 14 * Math.sin(((phase - 0.12) / 0.12) * Math.PI); // P wave
      }
      if (phase >= 0.34 && phase < 0.37) {
        return -8 * Math.sin(((phase - 0.34) / 0.03) * Math.PI); // Q wave
      }
      if (phase >= 0.37 && phase <= 0.43) {
        return 70 * Math.sin(((phase - 0.37) / 0.06) * Math.PI); // R wave peak
      }
      if (phase > 0.43 && phase <= 0.47) {
        return -22 * Math.sin(((phase - 0.43) / 0.04) * Math.PI); // S wave
      }
      if (phase >= 0.62 && phase <= 0.78) {
        return 22 * Math.sin(((phase - 0.62) / 0.16) * Math.PI); // T wave
      }
      return 0;
    }

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.parentElement ? canvas.parentElement.getBoundingClientRect() : { width: 800, height: 260 };
      canvas.width = (rect.width || 800) * dpr;
      canvas.height = 260 * dpr;
      canvas.style.width = '100%';
      canvas.style.height = '260px';
      ctx.scale(dpr, dpr);
    }

    resize();
    window.addEventListener('resize', resize);

    function render() {
      const w = canvas.width / (window.devicePixelRatio || 1);
      const h = canvas.height / (window.devicePixelRatio || 1);
      ctx.clearRect(0, 0, w, h);

      // Dark clinical telemetry grid
      ctx.fillStyle = '#06131D';
      ctx.fillRect(0, 0, w, h);

      // ECG Millimeter Grid Lines (Light cyan/green grid)
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.08)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 15) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 15) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }
      // Major Grid Lines
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.18)';
      for (let x = 0; x < w; x += 75) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 75) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      const baseY = h * 0.58;

      if (!isPaused) {
        let actualSpeed = cycleSpeed;
        if (rhythmMode === 'tachy') actualSpeed = 0.022;
        if (rhythmMode === 'brady') actualSpeed = 0.007;

        cardiacCyclePhase = (cardiacCyclePhase + actualSpeed) % 1.0;
        const currentY = baseY - getEcgYAtPhase(cardiacCyclePhase);

        ecgPoints.push({ x: ecgX, y: currentY });
        if (ecgPoints.length > maxPoints) ecgPoints.shift();

        ecgX = (ecgX + 2.5) % w;
      }

      // Draw ECG Lead II Green Glow Trace
      ctx.shadowColor = '#10B981';
      ctx.shadowBlur = 8;
      ctx.strokeStyle = '#34D399';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i < ecgPoints.length; i++) {
        const pt = ecgPoints[i];
        if (i === 0 || Math.abs(pt.x - ecgPoints[i - 1].x) > 10) {
          ctx.moveTo(pt.x, pt.y);
        } else {
          ctx.lineTo(pt.x, pt.y);
        }
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Sweep head dot
      if (ecgPoints.length > 0) {
        const last = ecgPoints[ecgPoints.length - 1];
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(last.x, last.y, 4, 0, Math.PI * 2); ctx.fill();
      }

      // Cardiac status HUD
      ctx.fillStyle = '#10B981';
      ctx.font = 'bold 12px monospace';
      const bpm = rhythmMode === 'tachy' ? 132 : (rhythmMode === 'brady' ? 44 : 74);
      ctx.fillText("LEAD II • " + bpm + " BPM • 25 mm/s • 10 mm/mV", 20, 26);

      ctx.fillStyle = rhythmMode === 'stemi' ? '#EF4444' : (rhythmMode === 'arrhythmia' ? '#F59E0B' : '#A7F3D0');
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText("Rhythm: " + rhythmMode.toUpperCase() + (rhythmMode === 'stemi' ? ' (ACUTE ST ELEVATION DETECTED)' : ''), 20, 44);

      animFrames['m6_heart_ecg'] = requestAnimationFrame(render);
    }

    render();

    // Export controls
    window.setNEETM6HeartRhythm = function(mode) {
      rhythmMode = mode;
      ecgPoints.length = 0;
    };
    window.toggleNEETM6HeartEcg = function() {
      isPaused = !isPaused;
    };
    window.resetNEETM6HeartEcg = function() {
      ecgPoints.length = 0;
      ecgX = 0;
      cardiacCyclePhase = 0;
    };
  };

  // -------------------------------------------------------------------------
  // 7. CHAPTER 7: AI NEURAL NETWORK CLASSIFIER & GENOMIC LAB CANVAS
  // -------------------------------------------------------------------------
  window.initNEETM6AiImagingDemo = function(containerId) {
    const c = document.getElementById(containerId);
    if (!c) return;

    cancelAnim('m6_ai_sim');

    let activeStep = 0;
    let t = 0;

    const demoSteps = [
      {
        step: 1,
        title: "1. Raw Radiographic Acquisition & Normalization",
        desc: "A digital chest radiograph is acquired and contrast-normalized. Dense anatomical structures (clavicles, ribs, cardiac silhouette) are processed as 1024x1024 pixel intensity matrices.",
        aiOutput: "Pre-processing: Histogram Equalization & Lung Field Segmentation Complete."
      },
      {
        step: 2,
        title: "2. Deep Convolutional Feature Extraction",
        desc: "Convolutional neural network filters compute spatial gradients across 256 feature maps, highlighting subtle parenchymal densities and air bronchograms.",
        aiOutput: "Feature Maps: 256 Convolutional Kernels Active • Gradient Maps Extracted."
      },
      {
        step: 3,
        title: "3. Heatmap Activation (Grad-CAM) & Bounding",
        desc: "Class Activation Mapping highlights an abnormal high-density opacity in the right lower lobe. The model flags alveolar consolidation with 88.4% confidence.",
        aiOutput: "Candidate Pathology: Lobar Consolidation • Confidence Score: 88.4%."
      },
      {
        step: 4,
        title: "4. Human-in-the-Loop Clinical Synthesis",
        desc: "The physician integrates the AI flag with clinical auscultation (inspiratory crackles) and elevated fever (38.9°C), confirming community-acquired pneumonia.",
        aiOutput: "Final Verdict: Physician-Verified Bacterial Pneumonia • Targeted Therapy Initiated."
      }
    ];

    function setupCanvas() {
      const canvas = document.getElementById('m6-ch7-ai-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const w = (rect.width || 800);
      const h = 260;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.scale(dpr, dpr);

      function draw() {
        t += 0.03;
        ctx.clearRect(0, 0, w, h);

        // Dark background
        ctx.fillStyle = '#060D17';
        ctx.fillRect(0, 0, w, h);

        const midX = w * 0.44;

        // --- LEFT: DIGITAL CHEST RADIOGRAPH ---
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(20, 20, midX - 40, h - 40);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(20, 20, midX - 40, h - 40);

        const cx = 20 + (midX - 40) / 2;
        const cy = h / 2;

        // Radiographic silhouette
        ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
        // Lungs
        ctx.beginPath(); ctx.ellipse(cx - 35, cy - 10, 30, 65, -0.1, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(cx + 35, cy - 10, 30, 65, 0.1, 0, Math.PI * 2); ctx.fill();
        // Mediastinum & Cardiac silhouette
        ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
        ctx.beginPath(); ctx.ellipse(cx + 10, cy + 15, 24, 38, 0.3, 0, Math.PI * 2); ctx.fill();
        // Spine column
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(cx, 25); ctx.lineTo(cx, h - 25); ctx.stroke();

        // AI Heatmap Overlay (Steps 2, 3, 4)
        if (activeStep >= 1) {
          const pulse = (Math.sin(t * 3) + 1) / 2;
          const heatGrad = ctx.createRadialGradient(cx - 35, cy + 15, 2, cx - 35, cy + 15, 26 + pulse * 4);
          heatGrad.addColorStop(0, 'rgba(239, 68, 68, 0.85)');
          heatGrad.addColorStop(0.5, 'rgba(245, 158, 11, 0.6)');
          heatGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
          ctx.fillStyle = heatGrad;
          ctx.beginPath(); ctx.arc(cx - 35, cy + 15, 30, 0, Math.PI * 2); ctx.fill();

          if (activeStep >= 2) {
            ctx.strokeStyle = '#EF4444';
            ctx.lineWidth = 2;
            ctx.setLineDash([4, 2]);
            ctx.strokeRect(cx - 56, cy - 8, 44, 46);
            ctx.setLineDash([]);
            ctx.fillStyle = '#EF4444';
            ctx.font = 'bold 9px monospace';
            ctx.fillText("AI: 88.4%", cx - 54, cy - 12);
          }
        }

        ctx.fillStyle = '#94A3B8';
        ctx.font = '10px monospace';
        ctx.fillText("CHEST PA RADIOGRAPH MATRIX", 28, 36);

        // --- RIGHT: DEEP NEURAL NETWORK ARCHITECTURE ---
        const layers = [4, 6, 8, 5, 2];
        const layerNames = ["Input", "Conv1", "Conv2", "Dense", "Class"];
        const rxStart = midX + 30;
        const rxEnd = w - 40;
        const layerSpacing = (rxEnd - rxStart) / (layers.length - 1);

        const nodeCoords = [];
        layers.forEach((count, lIdx) => {
          const lx = rxStart + lIdx * layerSpacing;
          const layerNodes = [];
          const spacing = (h - 90) / (count + 1);
          for (let n = 0; n < count; n++) {
            const ny = 55 + (n + 1) * spacing;
            layerNodes.push({ x: lx, y: ny });
          }
          nodeCoords.push(layerNodes);

          ctx.fillStyle = '#64748B';
          ctx.font = '9.5px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(layerNames[lIdx], lx, h - 16);
        });
        ctx.textAlign = 'left';

        // Connect weights
        for (let l = 0; l < nodeCoords.length - 1; l++) {
          const curr = nodeCoords[l];
          const next = nodeCoords[l + 1];
          curr.forEach((n1, i1) => {
            next.forEach((n2, i2) => {
              ctx.strokeStyle = 'rgba(15, 118, 110, 0.15)';
              ctx.lineWidth = 1;
              ctx.beginPath(); ctx.moveTo(n1.x, n1.y); ctx.lineTo(n2.x, n2.y); ctx.stroke();

              // Pulsing data forward pass
              const dataPos = (t * 2 + (i1 + i2) * 0.15) % 1;
              if (activeStep >= 1) {
                const px = n1.x + (n2.x - n1.x) * dataPos;
                const py = n1.y + (n2.y - n1.y) * dataPos;
                ctx.fillStyle = '#2DD4BF';
                ctx.beginPath(); ctx.arc(px, py, 1.5, 0, Math.PI * 2); ctx.fill();
              }
            });
          });
        }

        // Draw Nodes
        nodeCoords.forEach((layer, lIdx) => {
          layer.forEach(n => {
            ctx.fillStyle = lIdx === layers.length - 1 ? '#F59E0B' : '#0F766E';
            ctx.beginPath(); ctx.arc(n.x, n.y, 4, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#2DD4BF'; ctx.lineWidth = 1; ctx.stroke();
          });
        });

        animFrames['m6_ai_sim'] = requestAnimationFrame(draw);
      }

      draw();
    }

    function render() {
      const cur = demoSteps[activeStep];
      c.innerHTML = `
        <div style="background:#ffffff; border:1.5px solid #CCFBF1; border-radius:14px; padding:22px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
            <span style="font-size:12px; color:#0F766E; font-weight:800; background:#F0FDFA; padding:4px 12px; border-radius:999px; border:1px solid #99F6E4;">
              DEEP LEARNING NEURAL NETWORK & RADIOGRAPHIC HEATMAP (Grad-CAM)
            </span>
            <span style="font-size:11.5px; color:#E11D48; background:#FFF1F2; padding:3px 10px; border-radius:6px; font-weight:700;">
              AI ASSISTS • HUMAN PHYSICIAN DECIDES
            </span>
          </div>

          <!-- Dynamic Deep Learning Canvas -->
          <canvas id="m6-ch7-ai-canvas" width="800" height="260" style="width:100%; height:260px; display:block; border-radius:12px; margin-bottom:16px; background:#060D17; box-shadow:0 6px 18px rgba(15,118,110,0.15);"></canvas>

          <!-- Step Buttons -->
          <div style="display:flex; justify-content:center; gap:8px; margin-bottom:16px; flex-wrap:wrap;">
            ${demoSteps.map((s, idx) => `
              <button type="button" class="m6-ai-step-btn" data-step="${idx}" style="background:${activeStep === idx ? '#0F766E' : '#F1F5F9'}; color:${activeStep === idx ? '#FFFFFF' : '#334155'}; border:none; border-radius:6px; padding:8px 14px; font-size:12px; font-weight:700; cursor:pointer;">
                ${s.step}. ${s.title.split('. ')[1].split(' &')[0]}
              </button>
            `).join('')}
          </div>

          <!-- Descriptive Panel -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px;">
            <h5 style="color:#0F766E; font-size:15px; margin:0 0 8px;">${cur.title}</h5>
            <p style="font-size:13.5px; color:#334155; line-height:1.6; margin:0 0 12px;">${cur.desc}</p>
            <div style="background:#0F172A; border-radius:8px; padding:10px 14px; font-family:monospace; font-size:12px; color:#14B8A6;">
              ${cur.aiOutput}
            </div>
          </div>
        </div>
      `;

      c.querySelectorAll('.m6-ai-step-btn').forEach(b => {
        b.onclick = () => {
          activeStep = parseInt(b.getAttribute('data-step'), 10);
          render();
        };
      });

      setupCanvas();
    }

    render();
  };

  // -------------------------------------------------------------------------
  // 8. MASTER CHAPTER VISUALIZER DISPATCHER
  // -------------------------------------------------------------------------
  window.initNEETM6Visualizer = function(seq) {
    const ch = parseInt(seq, 10) || 1;
    if (typeof window.cancelNEETM6Anims === 'function') {
      window.cancelNEETM6Anims();
    }

    try {
      if (ch === 1) {
        if (typeof window.initNEETM6BodyExplorer === 'function') {
          window.initNEETM6BodyExplorer('m6-ch1-body-canvas', 'm6-ch1-body-info');
        }
        if (typeof window.initNEETM6HomeostasisVisual === 'function') {
          window.initNEETM6HomeostasisVisual('m6-ch1-homeo-container');
        }
      } else if (ch === 2) {
        if (typeof window.initNEETM6Microscope === 'function') {
          window.initNEETM6Microscope('m6-ch2-micro-canvas', 'm6-ch2-micro-info');
        }
      } else if (ch === 3) {
        if (typeof window.initNEETM6ImmuneJourney === 'function') {
          window.initNEETM6ImmuneJourney('m6-ch3-journey-container');
        }
      } else if (ch === 4) {
        if (typeof window.initNEETM6ChainOfInfection === 'function') {
          window.initNEETM6ChainOfInfection('m6-ch4-chain-container');
        }
      } else if (ch === 5) {
        if (typeof window.initNEETM6DiagnosticReasoning === 'function') {
          window.initNEETM6DiagnosticReasoning('m6-diag-sim-container');
        }
      } else if (ch === 6) {
        if (typeof window.initNEETM6HeartEcgVisualizer === 'function') {
          window.initNEETM6HeartEcgVisualizer('m6-ecg-canvas');
        }
      } else if (ch === 7) {
        if (typeof window.initNEETM6AiImagingDemo === 'function') {
          window.initNEETM6AiImagingDemo('m6-ai-sim-container');
        }
      }
    } catch (e) {
      console.error("Error initializing visualizer for Chapter " + ch + ":", e);
    }
  };

})();



// ================= SECTION 2: CHAPTER 1 TEXTBOOK & EXAMPLES ================


window.renderNEETM6Chapter1 = function() {
  return `
    <div class="neet-chapter-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 20px;">
      
      <!-- HERO HEADER -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 50%, #12355B 100%); border-radius:20px; padding:36px 32px; color:#ffffff; margin-bottom:30px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:5px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.5px; margin-bottom:12px;">
          <span>MODULE 6 • CHAPTER 1</span>
        </div>
        <h1 style="font-size:30px; font-weight:900; margin:0 0 10px; line-height:1.25; color:#FFFFFF !important;">
          HEALTH, DISEASE & THE HUMAN BODY
        </h1>
        <p style="font-size:15.5px; line-height:1.7; max-width:820px; margin:0; opacity:0.95; color:#E8F7F3;">
          How does science define health? Explore the human body as an interconnected physiological system, understand how homeostasis maintains equilibrium, distinguish signs from symptoms, and analyze the complex interplay between genetics, environment, and lifestyle.
        </p>
      </div>

      <!-- SECTION 1: INTRODUCTION & WHY THIS MATTERS -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 12px; display:flex; align-items:center; gap:10px;">
          <span>1. What Is Health? Beyond the Absence of Disease</span>
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
          In popular usage, health is frequently described as simply not being bedridden or free of acute sickness. Scientifically, however, the World Health Organization (WHO) and modern physiology define health as <strong>a dynamic state of complete physical, mental, and social well-being</strong>, not merely the passive absence of disease or infirmity.
        </p>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
          From a biological standpoint, health represents <strong>homeostasis</strong>: the active capacity of living tissues, cells, and organs to coordinate their metabolic processes, respond to internal and external perturbations, and continuously restore internal balance. Health is active, resilient, and multidimensional.
        </p>
        
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:16px; margin-top:18px;">
          <div style="background:#F0FDFA; border-left:4px solid #0F766E; border-radius:0 10px 10px 0; padding:14px 16px;">
            <strong style="color:#0F766E; font-size:13px; text-transform:uppercase; display:block; margin-bottom:4px;">Physical Dimension</strong>
            <span style="font-size:13.5px; color:#334155; line-height:1.6;">Optimal physiological functioning of cells, tissues, organs, and organ systems, including cardiovascular efficiency, metabolic regulation, and cellular integrity.</span>
          </div>
          <div style="background:#F8FAFC; border-left:4px solid #12355B; border-radius:0 10px 10px 0; padding:14px 16px;">
            <strong style="color:#12355B; font-size:13px; text-transform:uppercase; display:block; margin-bottom:4px;">Mental & Cognitive Dimension</strong>
            <span style="font-size:13.5px; color:#334155; line-height:1.6;">Cognitive clarity, emotional adaptability, psychological equilibrium, and the neurobiological capacity to process life stress without physiological decompensation.</span>
          </div>
        </div>
      </div>

      <!-- SECTION 2: DISEASE, DISORDERS, SIGNS AND SYMPTOMS -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          2. Signs vs. Symptoms: The Foundation of Clinical Observation
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
          One of the first principles of medical science is differentiating between subjective patient experiences and objective clinical measurements. This distinction forms the cornerstone of scientific diagnosis.
        </p>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:18px; margin-bottom:20px;">
          <div style="background:#F0FDF4; border:1.5px solid #86EFAC; border-radius:10px; padding:18px;">
            <div style="font-size:12px; color:#166534; font-weight:800; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:6px;">Objective Metric</div>
            <h4 style="font-size:16px; color:#14532D; margin:0 0 8px;">CLINICAL SIGNS</h4>
            <p style="font-size:13.5px; color:#334155; line-height:1.6; margin:0 0 10px;">
              A <strong>sign</strong> is an objective, verifiable finding observed and measured by an external examiner using physical senses or calibrated instruments.
            </p>
            <div style="font-size:12.5px; color:#166534; background:#DCFCE7; padding:8px 12px; border-radius:6px;">
              <strong>Examples:</strong> Core body temperature of 39.2°C, blood pressure of 145/92 mmHg, wheezing on auscultation, peripheral edema, or elevated serum bilirubin.
            </div>
          </div>

          <div style="background:#FEF2F2; border:1.5px solid #FECACA; border-radius:10px; padding:18px;">
            <div style="font-size:12px; color:#991B1B; font-weight:800; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:6px;">Subjective Report</div>
            <h4 style="font-size:16px; color:#7F1D1D; margin:0 0 8px;">PATIENT SYMPTOMS</h4>
            <p style="font-size:13.5px; color:#334155; line-height:1.6; margin:0 0 10px;">
              A <strong>symptom</strong> is an internal, subjective sensation experienced and articulated exclusively by the patient that cannot be directly measured by an observer.
            </p>
            <div style="font-size:12.5px; color:#991B1B; background:#FEE2E2; padding:8px 12px; border-radius:6px;">
              <strong>Examples:</strong> Throbbing frontal headache, generalized fatigue, nausea, visceral abdominal pain, dizziness, or tingling in fingertips.
            </div>
          </div>
        </div>

        <div style="background:#F8FAFC; border-left:4px solid #0F766E; border-radius:0 8px 8px 0; padding:14px 18px;">
          <strong style="color:#0F766E; font-size:13px; text-transform:uppercase;">Acute vs. Chronic Classifications:</strong>
          <p style="font-size:13.5px; color:#334155; line-height:1.65; margin:4px 0 0;">
            An <strong>acute condition</strong> has a rapid onset, severe symptoms, and typically runs a defined, shorter clinical course (e.g., acute viral pharyngitis, fractured radius). A <strong>chronic condition</strong> develops gradually over months or years, persists for prolonged intervals (>3 months), and requires continuous physiological management (e.g., essential hypertension, osteoarthritis).
          </p>
        </div>
      </div>

      <!-- SECTION 3: INTERACTIVE VISUALIZER 1 — THE HUMAN BODY AS AN INTEGRATED SYSTEM -->
      <div class="visualization-shell" style="background:#ffffff; border:1.5px solid #0F766E; border-radius:16px; padding:24px; margin-bottom:30px; box-shadow:0 8px 24px rgba(15,118,110,0.1);">
        <div class="visualization-header" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
          <div>
            <span style="font-size:11.5px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:3px 10px; border-radius:999px; font-weight:800;">
              INTERACTIVE ANATOMY & PHYSIOLOGY LAB
            </span>
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">The Human Body as an Integrated System</h3>
          </div>
          <span style="font-size:12px; color:#64748B; font-weight:700;">8 Major Systems & Integration Protocol</span>
        </div>

        <!-- 8-System Selector Buttons -->
        <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:18px;">
          <button type="button" class="m6-sys-btn" onclick="window.selectNEETM6System('musculoskeletal')" style="background:#F0FDFA; color:#0F766E; border:1px solid #0F766E; border-radius:6px; padding:6px 12px; font-size:12px; font-weight:700; cursor:pointer;">Musculoskeletal</button>
          <button type="button" class="m6-sys-btn" onclick="window.selectNEETM6System('respiratory')" style="background:#F0FDFA; color:#0F766E; border:1px solid #0F766E; border-radius:6px; padding:6px 12px; font-size:12px; font-weight:700; cursor:pointer;">Respiratory</button>
          <button type="button" class="m6-sys-btn" onclick="window.selectNEETM6System('circulatory')" style="background:#F0FDFA; color:#0F766E; border:1px solid #0F766E; border-radius:6px; padding:6px 12px; font-size:12px; font-weight:700; cursor:pointer;">Circulatory</button>
          <button type="button" class="m6-sys-btn" onclick="window.selectNEETM6System('nervous')" style="background:#F0FDFA; color:#0F766E; border:1px solid #0F766E; border-radius:6px; padding:6px 12px; font-size:12px; font-weight:700; cursor:pointer;">Nervous</button>
          <button type="button" class="m6-sys-btn" onclick="window.selectNEETM6System('digestive')" style="background:#F0FDFA; color:#0F766E; border:1px solid #0F766E; border-radius:6px; padding:6px 12px; font-size:12px; font-weight:700; cursor:pointer;">Digestive</button>
          <button type="button" class="m6-sys-btn" onclick="window.selectNEETM6System('excretory')" style="background:#F0FDFA; color:#0F766E; border:1px solid #0F766E; border-radius:6px; padding:6px 12px; font-size:12px; font-weight:700; cursor:pointer;">Excretory</button>
          <button type="button" class="m6-sys-btn" onclick="window.selectNEETM6System('endocrine')" style="background:#F0FDFA; color:#0F766E; border:1px solid #0F766E; border-radius:6px; padding:6px 12px; font-size:12px; font-weight:700; cursor:pointer;">Endocrine</button>
          <button type="button" class="m6-sys-btn" onclick="window.selectNEETM6System('immune')" style="background:#F0FDFA; color:#0F766E; border:1px solid #0F766E; border-radius:6px; padding:6px 12px; font-size:12px; font-weight:700; cursor:pointer;">Immune</button>
        </div>

        <div style="display:grid; grid-template-columns: minmax(0, 1.2fr) minmax(320px, 0.8fr); gap:20px; align-items:start;">
          <div class="visualization-stage" style="border-radius:12px; overflow:hidden; border:1px solid #0F766E;">
            <canvas id="m6-ch1-body-canvas" style="width:100%; height:380px; display:block; border-radius:12px; background:#0F172A;"></canvas>
          </div>
          <div id="m6-ch1-body-info"></div>
        </div>

        <!-- Integration Mode Switcher -->
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:16px; margin-top:20px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
            <strong style="color:#0F766E; font-size:14px; text-transform:uppercase;">Integration Protocol: Coordinated Running Response</strong>
            <span style="font-size:12px; color:#64748B;">Click each step to trace the multi-organ cascade</span>
          </div>
          <div style="display:grid; grid-template-columns: repeat(6, 1fr); gap:6px;">
            <button type="button" onclick="window.setNEETM6IntegrationStep(0)" style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px; padding:8px 4px; font-size:11px; font-weight:700; cursor:pointer; color:#334155;">1. Muscle ATP</button>
            <button type="button" onclick="window.setNEETM6IntegrationStep(1)" style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px; padding:8px 4px; font-size:11px; font-weight:700; cursor:pointer; color:#334155;">2. Neural Drive</button>
            <button type="button" onclick="window.setNEETM6IntegrationStep(2)" style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px; padding:8px 4px; font-size:11px; font-weight:700; cursor:pointer; color:#334155;">3. Pulmonary O2</button>
            <button type="button" onclick="window.setNEETM6IntegrationStep(3)" style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px; padding:8px 4px; font-size:11px; font-weight:700; cursor:pointer; color:#334155;">4. Delivery</button>
            <button type="button" onclick="window.setNEETM6IntegrationStep(4)" style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px; padding:8px 4px; font-size:11px; font-weight:700; cursor:pointer; color:#334155;">5. CO2 Return</button>
            <button type="button" onclick="window.setNEETM6IntegrationStep(5)" style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px; padding:8px 4px; font-size:11px; font-weight:700; cursor:pointer; color:#334155;">6. Recovery</button>
          </div>
        </div>
      </div>

      <!-- SECTION 4: HOMEOSTASIS VISUALIZER -->
      <div style="margin-bottom:30px;">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 12px;">
          3. Homeostatic Equilibrium: Feedback Loops & Set Points
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
          Homeostasis relies on negative feedback loops: sensors detect deviation from a set point, an integrating center computes the error signal, and effectors mount counter-regulatory responses that push the physiological variable back toward normal limits.
        </p>
        <div id="m6-ch1-homeo-container"></div>
      </div>

      <!-- SECTION 5: WORKED EXAMPLES (EXACT 4 HIGH-YIELD EXAMPLES WITH SCHEMATICS) -->
      <div style="margin-bottom:30px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <div>
            <span style="font-size:12px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:4px 12px; border-radius:999px; font-weight:800;">
              HIGH-YIELD CLINICAL & BIOLOGICAL EXAMPLES
            </span>
            <h3 style="font-size:22px; color:#12355B; margin:6px 0 0;">Structured Worked Examples</h3>
          </div>
          <span style="font-size:13px; color:#64748B; font-weight:700;">4 Complete Multi-Step Derivations</span>
        </div>

        <!-- WORKED EXAMPLE 1 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 1: SYSTEM COOPERATION
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Physiological Integration</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: A student begins a strenuous 400-meter sprint. What physiological cascade coordinates the musculoskeletal, nervous, respiratory, and circulatory systems?
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              Resting muscle relies on aerobic metabolism. High-intensity muscular work increases ATP demand >20-fold, rapidly exhausting local phosphocreatine and accumulating lactic acid and dissolved CO2, which shifts arterial pH downward.
            </p>
          </div>

          <!-- Embedded Visual Schematic -->
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px; margin-bottom:16px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase; display:block; margin-bottom:8px;">Physiological Flow Schematic:</strong>
            <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:8px; text-align:center;">
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:10px 6px;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">1. MUSCLE</div>
                <div style="font-size:12px; color:#334155; margin-top:2px;">ATP consumption & CO2 release</div>
              </div>
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:10px 6px;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">2. BRAINSTEM</div>
                <div style="font-size:12px; color:#334155; margin-top:2px;">Chemoreceptors sense low pH</div>
              </div>
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:10px 6px;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">3. CARDIO-RESP</div>
                <div style="font-size:12px; color:#334155; margin-top:2px;">HR & ventilation accelerate</div>
              </div>
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:10px 6px;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">4. CLEARANCE</div>
                <div style="font-size:12px; color:#334155; margin-top:2px;">O2 delivered, CO2 exhaled</div>
              </div>
            </div>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1 (Concept Identification):</strong> Identify the primary perturbation: sudden mechanical cross-bridge cycling in skeletal muscles consumes glycogen and oxygen, yielding metabolic CO2 and H+ ions.</p>
            <p><strong>Step 2 (Information Interpretation):</strong> Medullary respiratory chemoreceptors detect falling arterial pH and elevated PaCO2, while carotid/aortic baroreceptors register hemodynamic demands.</p>
            <p><strong>Step 3 (Concept Application):</strong> Sympathetic outflow from the autonomic nervous system triggers sinoatrial node depolarization (increasing heart rate), enhances ventricular inotropy, and stimulates diaphragmatic contraction to increase ventilation.</p>
            <p><strong>Step 4 (Conclusion Formulation):</strong> The lungs rapidly clear volatile acid (CO2) into expired air, while circulating cardiac output redistributes blood from splanchnic organs directly to active skeletal muscle capillary beds.</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              The body does not operate as isolated silos. Muscular mechanical demand is instantly matched by autonomic nervous regulation, which synchronizes pulmonary gas exchange and cardiovascular transport in an unbroken physiological circuit.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Thinking that the respiratory rate increases primarily because "oxygen runs out." In reality, arterial carbon dioxide (PaCO2) and pH shifts are the primary, most sensitive chemical drivers of ventilation under normal physiology.
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> In clinical cardiopulmonary exercise testing (CPET), physicians simultaneously measure VO2, VCO2, and ECG to detect subclinical cardiac or pulmonary impairments before resting symptoms appear.
          </div>
        </div>

        <!-- WORKED EXAMPLE 2 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 2: HOMEOSTATIC THERMOREGULATION
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Negative Feedback Loop</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: A trekker enters an icy alpine environment (-10°C). Explain step-by-step how hypothalamic negative feedback loops maintain core body temperature near 37°C.
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              Core body temperature set point is ~37.0°C. Cold atmospheric air creates a steep thermal gradient, driving heat loss via conduction, convection, and radiation. Core hypothermia (<35°C) impairs enzymatic function.
            </p>
          </div>

          <!-- Embedded Visual Schematic -->
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px; margin-bottom:16px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase; display:block; margin-bottom:8px;">Negative Feedback Thermoregulatory Loop:</strong>
            <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:10px; text-align:center;">
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:10px;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">STIMULUS & SENSORS</div>
                <div style="font-size:12px; color:#334155; margin-top:4px;">Skin cold thermoreceptors & preoptic hypothalamus sense drop</div>
              </div>
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:10px;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">EFFECTORS</div>
                <div style="font-size:12px; color:#334155; margin-top:4px;">Sympathetic vasoconstriction + shivering somatic tremor</div>
              </div>
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:10px;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">RESPONSE</div>
                <div style="font-size:12px; color:#334155; margin-top:4px;">Reduced heat loss + elevated heat production -> Core 37°C</div>
              </div>
            </div>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> External cold activates peripheral cutaneous thermoreceptors (TRPM8 channels) that transmit rapid afferent sensory impulses via spinothalamic tracts to the posterior hypothalamus.</p>
            <p><strong>Step 2:</strong> The hypothalamus acts as the integrating comparator, detecting that incoming thermal signals fall below the 37°C reference set point.</p>
            <p><strong>Step 3:</strong> Efferent sympathetic stimulation causes alpha-1 adrenergic vasoconstriction of dermal arterioles, diverting warm blood away from cold skin surfaces toward deep vital viscera.</p>
            <p><strong>Step 4:</strong> Simultaneously, hypothalamic motor center outputs through the brainstem trigger synchronous skeletal muscle contractions (shivering), generating endogenous metabolic heat up to 400% above basal rate.</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              Through negative feedback, vasoconstriction minimizes heat dissipation while involuntary shivering elevates thermogenesis, opposing the external disturbance and stabilizing internal core temperature at 37°C.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Confusing "negative feedback" with a negative or harmful outcome. Negative feedback simply means the response operates in the <em>opposite direction</em> of the initial deviation to restore balance.
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> In therapeutic hypothermia protocols post-cardiac arrest, medical teams purposefully cool patients to 32–34°C while pharmacologically paralyzing shivering to protect ischemic cerebral tissue.
          </div>
        </div>

        <!-- WORKED EXAMPLE 3 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 3: CLINICAL CLASSIFICATION
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Communicable vs Non-Communicable</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: A medical survey records two patients: Patient A has acute influenza, and Patient B has type 2 diabetes mellitus. Compare their epidemiological classification, causation, transmission, and prevention.
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              Diseases are epidemiologically classified into communicable (infectious, transmissible via biological pathogens) and non-communicable (chronic, non-infectious, multifactorial etiology).
            </p>
          </div>

          <!-- Embedded Comparison Table Schematic -->
          <div style="overflow-x:auto; margin-bottom:16px;">
            <table style="width:100%; border-collapse:collapse; font-size:13px; text-align:left;">
              <thead>
                <tr style="background:#0F766E; color:#ffffff;">
                  <th style="padding:10px 12px;">Feature</th>
                  <th style="padding:10px 12px;">Patient A (Influenza)</th>
                  <th style="padding:10px 12px;">Patient B (Type 2 Diabetes)</th>
                </tr>
              </thead>
              <tbody>
                <tr style="background:#F0FDFA; border-bottom:1px solid #CCFBF1;">
                  <td style="padding:10px 12px; font-weight:700; color:#0F766E;">Classification</td>
                  <td style="padding:10px 12px; color:#334155;">Communicable (Infectious)</td>
                  <td style="padding:10px 12px; color:#334155;">Non-Communicable (Metabolic)</td>
                </tr>
                <tr style="background:#ffffff; border-bottom:1px solid #E2E8F0;">
                  <td style="padding:10px 12px; font-weight:700; color:#0F766E;">Primary Cause</td>
                  <td style="padding:10px 12px; color:#334155;">Influenza virus (Biological pathogen)</td>
                  <td style="padding:10px 12px; color:#334155;">Polygenic susceptibility + lifestyle/diet</td>
                </tr>
                <tr style="background:#F0FDFA; border-bottom:1px solid #CCFBF1;">
                  <td style="padding:10px 12px; font-weight:700; color:#0F766E;">Transmission</td>
                  <td style="padding:10px 12px; color:#334155;">Airborne droplets, aerosols, fomites</td>
                  <td style="padding:10px 12px; color:#334155;">Non-transmissible between individuals</td>
                </tr>
                <tr style="background:#ffffff;">
                  <td style="padding:10px 12px; font-weight:700; color:#0F766E;">Core Prevention</td>
                  <td style="padding:10px 12px; color:#334155;">Vaccination, masking, hand hygiene</td>
                  <td style="padding:10px 12px; color:#334155;">Physical activity, nutrition, weight control</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Classify the condition nature: Influenza is caused by an exogenous biological agent (orthomyxovirus) capable of replicating in host tissue and transferring horizontally to other hosts.</p>
            <p><strong>Step 2:</strong> Classify Diabetes: Type 2 Diabetes is an endogenous endocrine/metabolic disorder characterized by progressive peripheral insulin receptor resistance and impaired pancreatic beta-cell insulin secretion.</p>
            <p><strong>Step 3:</strong> Contrast public health strategies: Controlling influenza requires interrupting the transmission chain (droplet containment, air filtration, annual immunization). Managing diabetes requires long-term lifestyle modification, metabolic monitoring, and pharmacological glycemic regulation.</p>
            <p><strong>Step 4:</strong> Formulate conclusion based on medical evidence.</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              Communicable diseases spread horizontally via distinct biological transmission routes requiring barrier and immunizing interventions. Non-communicable diseases stem from complex genetic-environmental interactions requiring chronic lifestyle and physiological modulation.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Assuming non-communicable diseases are "100% genetic." While genetic variants alter susceptibility, environmental exposures, physical activity, and nutritional patterns heavily modulate whether disease phenotypes manifest.
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> Modern healthcare systems face an "epidemiological transition": while infectious disease mortality has dropped over the past century, non-communicable cardiovascular and metabolic diseases now account for over 70% of global mortality.
          </div>
        </div>

        <!-- WORKED EXAMPLE 4 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 4: EPIDEMIOLOGICAL CAUSATION
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Risk Factor vs Direct Cause</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: A public health article claims "Cigarette smoking causes coronary heart disease, but not all smokers get heart disease, and some non-smokers do." Scientifically, why is smoking classified as a major risk factor rather than a deterministic singular cause?
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              A <strong>direct cause</strong> is a necessary and sufficient condition that invariably generates the pathology (e.g. *Mycobacterium tuberculosis* is necessary for TB). A <strong>risk factor</strong> is an exposure or characteristic that increases the statistical probability of developing a condition across populations.
            </p>
          </div>

          <!-- Embedded Multifactorial Risk Diagram -->
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px; margin-bottom:16px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase; display:block; margin-bottom:8px;">Multifactorial Liability Model:</strong>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
              <div style="background:#ffffff; border:1.5px solid #EF4444; border-radius:8px; padding:8px 12px; font-size:12px; font-weight:700; color:#991B1B;">Smoking (Endothelial Injury)</div>
              <span style="font-weight:900; color:#0F766E;">+</span>
              <div style="background:#ffffff; border:1.5px solid #F59E0B; border-radius:8px; padding:8px 12px; font-size:12px; font-weight:700; color:#B45309;">Elevated LDL Cholesterol</div>
              <span style="font-weight:900; color:#0F766E;">+</span>
              <div style="background:#ffffff; border:1.5px solid #3B82F6; border-radius:8px; padding:8px 12px; font-size:12px; font-weight:700; color:#1D4ED8;">Hypertension</div>
              <span style="font-weight:900; color:#0F766E;">+</span>
              <div style="background:#ffffff; border:1.5px solid #8B5CF6; border-radius:8px; padding:8px 12px; font-size:12px; font-weight:700; color:#6D28D9;">Genetic Predisposition</div>
              <span style="font-weight:900; color:#0F766E;">=</span>
              <div style="background:#0F766E; color:#ffffff; border-radius:8px; padding:8px 14px; font-size:12px; font-weight:800;">Atherosclerotic CAD</div>
            </div>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Identify the biological nature of atherosclerosis: Coronary artery disease is a chronic inflammatory disorder of arterial walls resulting from multiple converging factors, not a single monolithic pathogen.</p>
            <p><strong>Step 2:</strong> Analyze the mechanism of smoking: Cigarette smoke delivers nicotine, carbon monoxide, and reactive oxidant species that induce vascular endothelial dysfunction, accelerate LDL oxidation, and promote platelet aggregation.</p>
            <p><strong>Step 3:</strong> Apply probability reasoning: Smoking multiplies coronary risk by 2- to 4-fold. However, an individual with exceptional protective lipid genetics and low blood pressure may not reach the clinical threshold for myocardial infarction, while a non-smoker with familial hypercholesterolemia may cross it easily.</p>
            <p><strong>Step 4:</strong> Differentiate risk factor from singular determinism.</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              Smoking is a powerful, modifiable risk factor that biologically accelerates vascular damage, elevating statistical probability. Because coronary heart disease follows a multifactorial liability model, no single risk factor is entirely necessary or sufficient on its own.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Dismissing a risk factor because "my grandfather smoked and lived to 90." This is the anecdotal fallacy: statistical population probabilities describe real physiological risks that cannot be refuted by individual outlier exceptions.
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> Clinicians use multi-variable calculators (e.g. Framingham Risk Score or ASCVD Score) that combine age, systolic BP, cholesterol ratio, and smoking status to compute 10-year cardiovascular event probability.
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
          Practice Problem: High-Altitude Acclimatization
        </h4>
        <p style="font-size:14px; color:#334155; line-height:1.7; margin:0 0 14px;">
          A sea-level resident travels to Ladakh (elevation 3,500 meters) where barometric atmospheric pressure is 35% lower. Within 48 hours, their resting ventilation rate is elevated. Over the subsequent two weeks, their total red blood cell count increases by 18%. Explain which body systems cooperate and how negative feedback loops restore tissue oxygenation.
        </p>

        <!-- Progressive Hints -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
          <button type="button" id="btn-m6-ch1-hint1" class="m6-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 1: Immediate Chemical Trigger</button>
          <button type="button" id="btn-m6-ch1-hint2" class="m6-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 2: Renal Endocrine Response</button>
          <button type="button" id="btn-m6-ch1-hint-sol" class="m6-hint-btn" style="background:#12355B; color:#FFFFFF; border:none; border-radius:8px; padding:8px 16px; font-size:12.5px; font-weight:700; cursor:pointer;">Reveal Complete Solution</button>
        </div>

        <div id="m6-ch1-hint-panel" style="display:none; background:#F0FDFA; border:1.5px solid #0F766E; border-radius:10px; padding:16px; animation:fadeIn 0.2s ease;"></div>
      </div>

      <!-- SECTION 7: INTERACTIVE CHALLENGES (MINIMUM 2 CHALLENGES) -->
      <div style="margin-bottom:30px;">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          4. Interactive Biological Challenges
        </h3>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:18px;">
          <!-- CHALLENGE 1 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 1</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Classify Signs vs Symptoms</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              Select whether <strong>"Tympanic membrane temperature of 38.6°C"</strong> is a sign or a symptom:
            </p>
            <div style="display:flex; gap:8px;">
              <button type="button" class="m6-ch1-c1-btn" data-type="sign" style="flex:1; background:#0F766E; color:#ffffff; border:none; border-radius:6px; padding:8px; font-size:12.5px; font-weight:700; cursor:pointer;">Objective Sign</button>
              <button type="button" class="m6-ch1-c1-btn" data-type="symptom" style="flex:1; background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; border-radius:6px; padding:8px; font-size:12.5px; font-weight:700; cursor:pointer;">Subjective Symptom</button>
            </div>
            <div id="m6-ch1-c1-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
          </div>

          <!-- CHALLENGE 2 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 2</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Homeostatic Counter-Regulation</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              When serum osmolality rises sharply during dehydration, which endocrine action restores water homeostasis?
            </p>
            <div style="display:flex; flex-direction:column; gap:6px;">
              <button type="button" class="m6-ch1-c2-btn" data-ans="adh" style="background:#F0FDFA; border:1px solid #0F766E; color:#0F766E; border-radius:6px; padding:8px 10px; font-size:12.5px; font-weight:700; text-align:left; cursor:pointer;">
                Posterior pituitary releases ADH to increase renal water reabsorption
              </button>
              <button type="button" class="m6-ch1-c2-btn" data-ans="insulin" style="background:#F8FAFC; border:1px solid #CBD5E1; color:#334155; border-radius:6px; padding:8px 10px; font-size:12.5px; font-weight:700; text-align:left; cursor:pointer;">
                Pancreatic beta cells release insulin to dilute plasma electrolytes
              </button>
            </div>
            <div id="m6-ch1-c2-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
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
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">Knowledge Check: Health & Disease Foundations</h3>
          </div>
          <span style="font-size:12px; color:#64748B; font-weight:700;">4 High-Yield MCQs</span>
        </div>

        <form id="m6-ch1-quiz-form">
          <!-- Q1 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 1 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              Which of the following statements most accurately reflects the scientific biological definition of human health?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch1_q1" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Health is the complete absence of any physical doctor visits or pharmaceutical prescriptions.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch1_q1" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Health is an active, dynamic multidimensional state of physical, mental, and social homeostasis.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch1_q1" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Health is a static condition determined solely by unalterable genetic inheritance at birth.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch1_q1" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Health requires 100% muscle mass and zero bodily fatigue under all environmental extremes.</span>
              </label>
            </div>
            <div id="m6-ch1-q1-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q2 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 2 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              In clinical medicine, how is an objective "sign" differentiated from a subjective "symptom"?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch1_q2" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Signs can only be perceived by the patient; symptoms are recorded by laboratory machines.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch1_q2" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Signs indicate chronic conditions only, whereas symptoms always indicate acute bacterial infections.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch1_q2" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. A sign is an objective finding measurable by an observer, while a symptom is a subjective experience reported by the patient.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch1_q2" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. There is zero scientific or clinical difference between the two terms.</span>
              </label>
            </div>
            <div id="m6-ch1-q2-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q3 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 3 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              During intense aerobic exercise, which coordinated physiological mechanism ensures adequate cellular ATP production and waste removal?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch1_q3" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Muscular demand prompts autonomic neural drive to elevate heart rate and ventilation, delivering oxygen and exhaling carbon dioxide.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch1_q3" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. The musculoskeletal system shuts down digestive blood flow completely for 48 hours without neural control.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch1_q3" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Blood circulation stops in the brain and concentrates 100% in the quadriceps muscles.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch1_q3" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. The lungs eliminate glucose directly while kidneys absorb carbon dioxide into bone marrow.</span>
              </label>
            </div>
            <div id="m6-ch1-q3-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q4 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:20px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 4 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              What is the key epidemiological distinction between a "risk factor" and a "direct cause"?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch1_q4" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Risk factors only apply to infectious viral illnesses, while direct causes only apply to fractures.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch1_q4" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. A risk factor guarantees 100% disease manifestation, whereas a direct cause is purely theoretical.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch1_q4" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Direct causes are unmodifiable, whereas all risk factors are completely preventable by diet alone.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch1_q4" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. A risk factor statistically increases the probability of developing a condition across populations, but does not singularly dictate or guarantee the disease.</span>
              </label>
            </div>
            <div id="m6-ch1-q4-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
            <button type="button" id="btn-submit-m6-ch1-quiz" class="btn-submit-m6-quiz" data-ch="1" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 28px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
              Submit Chapter 1 Assessment
            </button>
            <div id="m6-ch1-quiz-score-badge" style="display:none; font-size:14px; font-weight:800; padding:6px 16px; border-radius:999px;"></div>
          </div>
        </form>
      </div>

      <!-- SECTION 9: SUMMARY & COMPLETION -->
      <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:16px; padding:26px; margin-bottom:30px;">
        <h4 style="font-size:18px; color:#0F766E; margin:0 0 10px;">Chapter 1 Summary: What You Can Now Explain</h4>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; margin-bottom:18px;">
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Define health as a dynamic multidimensional state of homeostasis.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Differentiate objective clinical signs from subjective patient symptoms.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Trace multi-system organ cooperation during acute physiological stress.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Distinguish modifiable statistical risk factors from deterministic causes.
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <span style="font-size:13px; color:#115E59; font-weight:700;">Complete Chapter 1 to record verified progress in your student profile:</span>
          <button type="button" id="btn-complete-neet-m6-ch1" class="btn-complete-neet-m6-ch" data-ch="1" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
            Complete Chapter 1 & Return to Overview
          </button>
        </div>
      </div>

    </div>
  `;
};


// ================= SECTION 3: CHAPTER 2 TEXTBOOK & EXAMPLES ================


window.renderNEETM6Chapter2 = function() {
  return `
    <div class="neet-chapter-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 20px;">
      
      <!-- HERO HEADER -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 50%, #12355B 100%); border-radius:20px; padding:36px 32px; color:#ffffff; margin-bottom:30px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:5px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.5px; margin-bottom:12px;">
          <span>MODULE 6 • CHAPTER 2</span>
        </div>
        <h1 style="font-size:30px; font-weight:900; margin:0 0 10px; line-height:1.25; color:#FFFFFF !important;">
          MICROORGANISMS — THE INVISIBLE WORLD
        </h1>
        <p style="font-size:15.5px; line-height:1.7; max-width:820px; margin:0; opacity:0.95; color:#E8F7F3;">
          Journey into the microscopic universe. Discover the fundamental distinctions between prokaryotic bacteria, acellular viruses, eukaryotic fungi, and protists. Understand the vital functions of the human microbiome and why antibiotics fail against viral pathogens.
        </p>
      </div>

      <!-- SECTION 1: WHAT ARE MICROORGANISMS & THE MAJOR DOMAINS -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 12px;">
          1. The Microbial Landscape: Domains of Microscopic Life
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
          Microorganisms are microscopic entities—ranging in size from fractions of a micrometer (bacteria) to sub-microscopic nanometers (viruses)—that cannot be resolved with the naked human eye. They represent the oldest, most biochemically diverse forms of life on Earth.
        </p>

        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:14px; margin-top:16px;">
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px;">
            <strong style="color:#0F766E; font-size:14px; display:block; margin-bottom:6px;">Bacteria (Prokaryotes)</strong>
            <span style="font-size:13px; color:#334155; line-height:1.6;">Unicellular organisms lacking a membrane-bound nucleus. Genetic material resides in a circular nucleoid. Enclosed in a peptidoglycan cell wall; reproduce via binary fission.</span>
          </div>

          <div style="background:#FDF4FF; border:1px solid #F0ABFC; border-radius:10px; padding:16px;">
            <strong style="color:#A21CAF; font-size:14px; display:block; margin-bottom:6px;">Viruses (Acellular)</strong>
            <span style="font-size:13px; color:#334155; line-height:1.6;">Non-cellular biological entities composed of a nucleic acid core (DNA or RNA) enclosed in a protein capsid. Completely metabolically inert outside a host cell.</span>
          </div>

          <div style="background:#FEFCE8; border:1px solid #FDE047; border-radius:10px; padding:16px;">
            <strong style="color:#A16207; font-size:14px; display:block; margin-bottom:6px;">Fungi (Eukaryotes)</strong>
            <span style="font-size:13px; color:#334155; line-height:1.6;">Eukaryotic organisms (unicellular yeasts or multicellular molds) with rigid chitinous cell walls, true membrane-bound nuclei, and heterotrophic absorptive nutrition.</span>
          </div>

          <div style="background:#F0FDF4; border:1px solid #BBF7D0; border-radius:10px; padding:16px;">
            <strong style="color:#166534; font-size:14px; display:block; margin-bottom:6px;">Protozoa (Protists)</strong>
            <span style="font-size:13px; color:#334155; line-height:1.6;">Diverse unicellular heterotrophic eukaryotes lacking cell walls. Highly motile via pseudopodia, flagella, or cilia; reproduce asexually and sexually.</span>
          </div>
        </div>
      </div>

      <!-- SECTION 2: BACTERIAL CELL ARCHITECTURE VS VIRAL STRUCTURE -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          2. Cellular vs. Acellular: Why Viruses Are Not Cells
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
          A fundamental concept in medical biology is that <strong>a virus is not a cell</strong>. Understanding this chemical and structural divergence is essential for understanding clinical pharmacology and why antibiotics have zero antiviral efficacy.
        </p>

        <!-- Comparison Cards -->
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:18px; margin-bottom:18px;">
          <!-- Bacterial Cell Structure -->
          <div style="background:#F8FAFC; border:1.5px solid #0F766E; border-radius:12px; padding:18px;">
            <span style="font-size:11px; color:#0F766E; font-weight:800; background:#CCFBF1; padding:3px 8px; border-radius:6px; text-transform:uppercase;">Cellular Machinery</span>
            <h4 style="font-size:16px; color:#12355B; margin:8px 0 10px;">Bacterial Cell Architecture</h4>
            <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:#334155;">
              <div>• <strong>Cell Wall:</strong> Cross-linked peptidoglycan (murein) matrix providing osmotic rigidity.</div>
              <div>• <strong>Plasma Membrane:</strong> Phospholipid bilayer governing active transport and respiration.</div>
              <div>• <strong>Ribosomes:</strong> 70S prokaryotic ribosomes synthesizing proteins autonomously.</div>
              <div>• <strong>Nucleoid:</strong> Closed circular double-stranded DNA undergoing semi-conservative replication.</div>
              <div>• <strong>Metabolism:</strong> Independent autonomous enzymatic ATP generation via glycolysis/respiration.</div>
            </div>
          </div>

          <!-- Viral Structure -->
          <div style="background:#F8FAFC; border:1.5px solid #8B5CF6; border-radius:12px; padding:18px;">
            <span style="font-size:11px; color:#6D28D9; font-weight:800; background:#EDE9FE; padding:3px 8px; border-radius:6px; text-transform:uppercase;">Acellular Particle</span>
            <h4 style="font-size:16px; color:#12355B; margin:8px 0 10px;">Viral Virion Architecture</h4>
            <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:#334155;">
              <div>• <strong>Capsid:</strong> Symmetrical protein shell composed of repeating capsomers.</div>
              <div>• <strong>Genetic Material:</strong> Either DNA or RNA (single or double stranded), but never both.</div>
              <div>• <strong>Lipid Envelope:</strong> Present in some viruses (derived from host cell membrane during budding).</div>
              <div>• <strong>Ribosomes:</strong> NONE. Completely lacks protein synthesis machinery.</div>
              <div>• <strong>Metabolism:</strong> Zero metabolic enzymes or ATP production; obligate intracellular parasite.</div>
            </div>
          </div>
        </div>

        <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:12px 16px; border-radius:0 8px 8px 0;">
          <strong style="color:#991B1B; font-size:13px; text-transform:uppercase;">The Pharmacological Rule:</strong>
          <span style="font-size:13.5px; color:#7F1D1D; display:block; margin-top:2px; line-height:1.6;">
            Antibiotics (such as penicillin or azithromycin) target prokaryotic cell wall synthesis or 70S bacterial ribosomes. Because viruses lack cell walls, peptidoglycan, and ribosomes, <strong>antibiotics have zero pharmacological effect against viral infections</strong> (such as the common cold, influenza, or viral gastroenteritis).
          </span>
        </div>
      </div>

      <!-- SECTION 3: INTERACTIVE VISUALIZER — VIRTUAL MICROSCOPY LAB -->
      <div class="visualization-shell" style="background:#ffffff; border:1.5px solid #0F766E; border-radius:16px; padding:24px; margin-bottom:30px; box-shadow:0 8px 24px rgba(15,118,110,0.1);">
        <div class="visualization-header" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
          <div>
            <span style="font-size:11.5px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:3px 10px; border-radius:999px; font-weight:800;">
              VIRTUAL MICROSCOPY LABORATORY
            </span>
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">Virtual Microscope Examination</h3>
          </div>
          <span style="font-size:12px; color:#64748B; font-weight:700;">Educational Specimen Visualizer</span>
        </div>

        <!-- Specimen Selection Tabs -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:16px;">
          <button type="button" onclick="window.selectNEETM6Organism('bacterium')" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:6px; padding:8px 16px; font-size:12.5px; font-weight:700; cursor:pointer;">1. Bacterium (*E. coli*)</button>
          <button type="button" onclick="window.selectNEETM6Organism('virus')" style="background:#F0FDFA; color:#0F766E; border:1px solid #0F766E; border-radius:6px; padding:8px 16px; font-size:12.5px; font-weight:700; cursor:pointer;">2. Virus (Influenza A)</button>
          <button type="button" onclick="window.selectNEETM6Organism('fungus')" style="background:#F0FDFA; color:#0F766E; border:1px solid #0F766E; border-radius:6px; padding:8px 16px; font-size:12.5px; font-weight:700; cursor:pointer;">3. Fungus (Yeast)</button>
          <button type="button" onclick="window.selectNEETM6Organism('protozoan')" style="background:#F0FDFA; color:#0F766E; border:1px solid #0F766E; border-radius:6px; padding:8px 16px; font-size:12.5px; font-weight:700; cursor:pointer;">4. Protozoan (*Amoeba*)</button>
        </div>

        <div style="display:grid; grid-template-columns: minmax(0, 1.2fr) minmax(320px, 0.8fr); gap:20px; align-items:start;">
          <div>
            <div class="visualization-stage" style="border-radius:12px; overflow:hidden; border:1px solid #0F766E; background:#0F172A;">
              <canvas id="m6-ch2-micro-canvas" style="width:100%; height:380px; display:block; border-radius:12px; background:#042F2E;"></canvas>
            </div>
            <!-- Microscope Stage Controls -->
            <div style="display:flex; justify-content:space-between; align-items:center; background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:10px 14px; margin-top:10px;">
              <div style="display:flex; gap:6px;">
                <button type="button" onclick="window.adjustNEETM6MicroscopeZoom(0.2)" style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px; padding:6px 12px; font-weight:800; font-size:13px; cursor:pointer;">Zoom +</button>
                <button type="button" onclick="window.adjustNEETM6MicroscopeZoom(-0.2)" style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px; padding:6px 12px; font-weight:800; font-size:13px; cursor:pointer;">Zoom -</button>
                <button type="button" onclick="window.toggleNEETM6MicroscopeRotate()" style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px; padding:6px 12px; font-weight:800; font-size:13px; cursor:pointer;">Rotate</button>
                <button type="button" onclick="window.resetNEETM6Microscope()" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:6px; padding:6px 12px; font-weight:800; font-size:13px; cursor:pointer;">Reset</button>
              </div>
              <div style="display:flex; align-items:center; gap:8px;">
                <span style="font-size:12px; font-weight:700; color:#475569;">Focus:</span>
                <input type="range" min="0" max="10" value="8" oninput="window.setNEETM6MicroscopeFocus(this.value)" style="width:90px; cursor:pointer;">
              </div>
            </div>
          </div>
          <div id="m6-ch2-micro-info"></div>
        </div>
      </div>

      <!-- SECTION 4: HELPFUL MICROORGANISMS & THE HUMAN MICROBIOME -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 12px;">
          3. Beneficial Microbes: The Commensal Human Microbiome
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
          A common public misconception is that all microbes are "germs" that cause disease. Scientifically, less than 1% of known bacterial species are pathogenic to humans. The human body hosts over 38 trillion bacterial cells—primarily in the gastrointestinal tract—functioning as a symbiotic metabolic organ.
        </p>

        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap:14px;">
          <div style="background:#F0FDFA; border-left:4px solid #0F766E; border-radius:0 8px 8px 0; padding:12px 16px;">
            <strong style="color:#0F766E; font-size:13px; text-transform:uppercase;">Nutrient Biosynthesis</strong>
            <span style="font-size:13px; color:#334155; display:block; margin-top:4px; line-height:1.6;">
              Intestinal bacteria synthesize essential vitamin K (critical for hepatic coagulation factor synthesis) and biotin (vitamin B7).
            </span>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 8px 8px 0; padding:12px 16px;">
            <strong style="color:#166534; font-size:13px; text-transform:uppercase;">Competitive Exclusion</strong>
            <span style="font-size:13px; color:#334155; display:block; margin-top:4px; line-height:1.6;">
              Commensal flora occupy mucosal niches, consume available nutrients, and secrete bacteriocins that prevent colonization by opportunistic pathogens like *Clostridioides difficile*.
            </span>
          </div>
        </div>
      </div>

      <!-- SECTION 5: WORKED EXAMPLES (EXACT 4 HIGH-YIELD EXAMPLES WITH SCHEMATICS) -->
      <div style="margin-bottom:30px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <div>
            <span style="font-size:12px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:4px 12px; border-radius:999px; font-weight:800;">
              HIGH-YIELD MICROBIOLOGY EXAMPLES
            </span>
            <h3 style="font-size:22px; color:#12355B; margin:6px 0 0;">Structured Worked Examples</h3>
          </div>
          <span style="font-size:13px; color:#64748B; font-weight:700;">4 Complete Multi-Step Derivations</span>
        </div>

        <!-- WORKED EXAMPLE 1 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 1: TAXONOMIC IDENTIFICATION
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Microbial Characteristics</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: A clinical laboratory isolates an unknown unicellular specimen. Electron microscopy reveals a peptidoglycan cell wall, 70S ribosomes, and a single circular chromosome, with zero nuclear membrane or mitochondria. Identify the organism class.
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              Organisms are classified based on cellularity (cellular vs acellular), nuclear architecture (prokaryotic vs eukaryotic), ribosome sedimentation coefficient (70S vs 80S), and cell wall biochemistry.
            </p>
          </div>

          <!-- Embedded Feature Diagnostic Table -->
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px; margin-bottom:16px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase; display:block; margin-bottom:8px;">Diagnostic Feature Matching:</strong>
            <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:8px; text-align:center;">
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:10px 4px;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">PEPTIDOGLYCAN</div>
                <div style="font-size:12px; color:#166534; font-weight:700; margin-top:2px;">Unique to Bacteria</div>
              </div>
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:10px 4px;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">70S RIBOSOMES</div>
                <div style="font-size:12px; color:#166534; font-weight:700; margin-top:2px;">Prokaryote Flag</div>
              </div>
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:10px 4px;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">NO NUCLEUS</div>
                <div style="font-size:12px; color:#166534; font-weight:700; margin-top:2px;">Rules Out Eukaryotes</div>
              </div>
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:10px 4px;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">CELLULAR</div>
                <div style="font-size:12px; color:#166534; font-weight:700; margin-top:2px;">Rules Out Viruses</div>
              </div>
            </div>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Evaluate cellularity: Presence of ribosomes, cytoplasm, and plasma membrane confirms the organism is cellular, definitively eliminating viruses.</p>
            <p><strong>Step 2:</strong> Evaluate nuclear organization: Absence of a membrane-bound nucleus and presence of a single circular chromosome defines a prokaryotic organization, definitively eliminating fungi and protozoa (which are eukaryotes with 80S cytosolic ribosomes and membrane-bound nuclei).</p>
            <p><strong>Step 3:</strong> Evaluate biochemical composition: A cell wall composed of cross-linked peptidoglycan (N-acetylglucosamine and N-acetylmuramic acid) is the unique biochemical signature of true bacteria (Eubacteria).</p>
            <p><strong>Step 4:</strong> Synthesize diagnostic conclusion.</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              The isolated organism is a <strong>Bacterium</strong> (Prokaryote). The triad of peptidoglycan cell wall, 70S ribosomes, and nucleoid DNA is pathognomonic for bacterial life.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Confusing the bacterial cell wall (peptidoglycan) with plant/fungal cell walls (cellulose/chitin). Only bacteria synthesize peptidoglycan.
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> Beta-lactam antibiotics (penicillins, cephalosporins) target bacterial transpeptidase enzymes that cross-link peptidoglycan, causing osmotic lysis of bacterial cells while exerting zero toxicity against human cells (which lack peptidoglycan).
          </div>
        </div>

        <!-- WORKED EXAMPLE 2 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 2: PHARMACOLOGICAL MECHANISM
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Antibiotic vs Antiviral Targets</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: A patient with acute rhinovirus (common cold) requests an amoxicillin prescription. Explain using biochemical cellular mechanisms why amoxicillin cannot alter the course of viral illness.
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              Amoxicillin is a beta-lactam antibiotic that competitively inhibits bacterial penicillin-binding proteins (PBPs). Rhinovirus is a non-enveloped, positive-sense single-stranded RNA virus.
            </p>
          </div>

          <!-- Embedded Schematic -->
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px; margin-bottom:16px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase; display:block; margin-bottom:8px;">Target Structural Mismatch:</strong>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:10px;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">AMOXICILLIN TARGET</div>
                <div style="font-size:12.5px; color:#334155; margin-top:2px;">Bacterial transpeptidase enzymes & peptidoglycan cell wall synthesis.</div>
              </div>
              <div style="background:#ffffff; border:1.5px solid #EF4444; border-radius:8px; padding:10px;">
                <div style="font-size:11px; font-weight:800; color:#DC2626;">RHINOVIRUS ARCHITECTURE</div>
                <div style="font-size:12.5px; color:#334155; margin-top:2px;">Icosahedral protein capsid enclosing RNA genome. ZERO cell wall or PBPs.</div>
              </div>
            </div>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Identify the molecular drug target: Amoxicillin binds covalently to transpeptidases (penicillin-binding proteins) located on bacterial cytoplasmic membranes, preventing cross-linking of peptide chains during bacterial cell wall synthesis.</p>
            <p><strong>Step 2:</strong> Analyze the viral infectious cycle: Rhinovirus attaches to host cell ICAM-1 receptors, enters via endocytosis, uncoats its RNA genome, and relies strictly on host respiratory epithelial cell 80S ribosomes to synthesize viral polyproteins.</p>
            <p><strong>Step 3:</strong> Match drug mechanism to pathogen biology: Because rhinovirus has no cell wall, no peptidoglycan, and no transpeptidases, amoxicillin has zero biochemical target receptor to bind.</p>
            <p><strong>Step 4:</strong> Assess adverse consequences: Ingesting amoxicillin during a viral cold disrupts beneficial commensal intestinal flora and selects for resistant bacterial populations without killing a single virus.</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              Antibiotics require specific prokaryotic molecular targets. Since viruses possess neither peptidoglycan cell walls nor prokaryotic metabolic machinery, amoxicillin is completely inert against viral pathogens.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Believing that "strong antibiotics kill everything." Antibiotics have strict biochemical specificity for bacteria. Treating viral colds with antibiotics promotes antimicrobial resistance (AMR).
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> Global public health organizations champion "Antibiotic Stewardship" programs to eliminate unnecessary antibiotic prescriptions for self-limiting viral respiratory infections.
          </div>
        </div>

        <!-- WORKED EXAMPLE 3 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 3: DUAL BIOLOGICAL ROLES
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Beneficial vs Opportunistic Roles</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: *Escherichia coli* is an essential commensal of the healthy human colon, yet it is also the leading cause of uncomplicated urinary tract infections (UTIs). Explain this dual biological phenomenon.
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              Microbial pathogenicity is contextual: an organism that is harmless or beneficial in its native physiological niche can become an opportunistic pathogen when introduced into a normally sterile anatomical compartment.
            </p>
          </div>

          <!-- Embedded Anatomical Compartment Diagram -->
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px; margin-bottom:16px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase; display:block; margin-bottom:8px;">Anatomical Niche Divergence:</strong>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
              <div style="background:#ffffff; border-left:4px solid #10B981; padding:10px; border-radius:0 8px 8px 0;">
                <strong style="color:#0F766E; font-size:12px;">Native Niche: Colonic Lumen</strong>
                <div style="font-size:12px; color:#334155; margin-top:4px;">Anaerobic environment, mutualistic coexistence, synthesis of vitamin K, colonization resistance.</div>
              </div>
              <div style="background:#ffffff; border-left:4px solid #EF4444; padding:10px; border-radius:0 8px 8px 0;">
                <strong style="color:#DC2626; font-size:12px;">Displaced Niche: Urothelium (Bladder)</strong>
                <div style="font-size:12px; color:#334155; margin-top:4px;">Sterile tract; uropathogenic *E. coli* uses P-fimbriae to adhere to urothelial cells, triggering acute cystitis.</div>
              </div>
            </div>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Identify native role: In the large intestine, non-pathogenic *E. coli* strains live commensally, fermenting undigested carbohydrates, maintaining gut microbial diversity, and producing metabolic precursors.</p>
            <p><strong>Step 2:</strong> Analyze mechanism of displacement: Fecal contamination of the perineum allows bacteria to ascend the urethra into the urinary bladder, an anatomical space that is normally completely sterile.</p>
            <p><strong>Step 3:</strong> Apply virulence factor principles: Uropathogenic *E. coli* (UPEC) possess specialized surface filamentous adhesins (Type 1 and P-fimbriae) that bind avidly to mannosylated uroplakin receptors on bladder epithelial cells, preventing urine wash-out.</p>
            <p><strong>Step 4:</strong> Conclude how anatomical context governs pathogenicity.</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              Pathogenicity depends on anatomical localization and virulence factors. *E. coli* is beneficial inside the colonic lumen but behaves as an opportunistic pathogen when translocated into the sterile urinary tract.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Assuming microbes are strictly "good" or "evil." Microorganisms adapt to ecological niches; pathogenicity is an ecological consequence of barrier disruption or anatomical displacement.
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> Disruption of the normal gut microbiome following broad-spectrum clindamycin therapy can allow opportunistic *Clostridioides difficile* spores to germinate, causing pseudomembranous colitis.
          </div>
        </div>

        <!-- WORKED EXAMPLE 4 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 4: MICROSCOPY INTERPRETATION
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Magnification & Resolution Limits</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: A student uses a standard compound light microscope with a 100x oil-immersion objective (total magnification 1000x) and attempts to visualize influenza viral particles in saliva. Explain why this observation is physically impossible.
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              Optical resolution is governed by Abbe's diffraction limit: $d = \frac{\lambda}{2 \cdot NA}$, where visible light wavelength $\lambda \approx 400 - 700\text{ nm}$. Light microscope resolution limit is $\sim 200\text{ nm}$. Influenza virions measure $\sim 80 - 120\text{ nm}$.
            </p>
          </div>

          <!-- Embedded Scale & Resolution Comparison -->
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px; margin-bottom:16px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase; display:block; margin-bottom:8px;">Optical Resolution vs Biological Scale:</strong>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; text-align:center;">
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:8px 12px; flex:1;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">VIRUS VIRION</div>
                <div style="font-size:12px; color:#E11D48; font-weight:800; margin-top:2px;">~80 – 120 nm</div>
              </div>
              <span style="font-size:14px; font-weight:900; color:#64748B;"><</span>
              <div style="background:#ffffff; border:1.5px solid #0F766E; border-radius:8px; padding:8px 12px; flex:1;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">LIGHT MICROSCOPE LIMIT</div>
                <div style="font-size:12px; color:#0F766E; font-weight:800; margin-top:2px;">~200 nm (0.2 µm)</div>
              </div>
              <span style="font-size:14px; font-weight:900; color:#64748B;"><</span>
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:8px 12px; flex:1;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">BACTERIAL CELL</div>
                <div style="font-size:12px; color:#10B981; font-weight:800; margin-top:2px;">~1,000 – 2,000 nm</div>
              </div>
            </div>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Differentiate magnification from resolving power: Magnification makes an image larger, but <em>resolving power</em> is the minimum distance between two distinct points at which they can still be distinguished as separate entities.</p>
            <p><strong>Step 2:</strong> Apply the physical limit of visible light: Because visible light photons have wavelengths between 400 nm and 700 nm, diffractive interference prevents any optical microscope from resolving details smaller than roughly half the wavelength of blue light (~200 nm).</p>
            <p><strong>Step 3:</strong> Compare dimensions: At 80–120 nm, influenza virions are smaller than the diffraction limit of visible light. Simply increasing eyepiece magnification yields "empty magnification"—a larger, blurrier smudge with zero resolved structural detail.</p>
            <p><strong>Step 4:</strong> Identify the correct instrument: To resolve virions, scientists use Transmission Electron Microscopy (TEM), utilizing accelerated electron beams with picometer wavelengths.</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              Viruses (~100 nm) are smaller than the diffraction limit of visible light (~200 nm). No optical light microscope can resolve viral virions regardless of magnification; electron microscopy is mandatory.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Believing that an optical microscope with 5000x magnification could see a virus. Beyond 1000–1500x, optical microscopy enters "empty magnification" where no additional resolution is physically possible.
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> Clinical virology diagnoses viral infections using molecular nucleic acid amplification (RT-PCR) or rapid antigen immunoassay test strips rather than direct optical microscopic examination.
          </div>
        </div>
      </div>

      <!-- SECTION 6: GUIDED PRACTICE -->
      <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:24px; margin-bottom:28px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <span style="font-size:12px; color:#166534; background:#DCFCE7; border:1px solid #BBF7D0; padding:4px 12px; border-radius:999px; font-weight:800;">
            GUIDED PRACTICE CASE
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:700;">Progressive Hint System</span>
        </div>

        <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
          Practice Problem: Broad-Spectrum Antibiotics & Secondary Fungal Infections
        </h4>
        <p style="font-size:14px; color:#334155; line-height:1.7; margin:0 0 14px;">
          A patient takes a 14-day course of broad-spectrum oral ampicillin for a severe bacterial pneumonia. On day 10, the patient develops oral thrush (white mucosal plaques caused by the fungus *Candida albicans*). Explain using microbial ecology and pharmacological mechanisms why this occurred.
        </p>

        <!-- Progressive Hints -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
          <button type="button" id="btn-m6-ch2-hint1" class="m6-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 1: Spectrum of Action</button>
          <button type="button" id="btn-m6-ch2-hint2" class="m6-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 2: Colonization Resistance</button>
          <button type="button" id="btn-m6-ch2-hint-sol" class="m6-hint-btn" style="background:#12355B; color:#FFFFFF; border:none; border-radius:8px; padding:8px 16px; font-size:12.5px; font-weight:700; cursor:pointer;">Reveal Complete Solution</button>
        </div>

        <div id="m6-ch2-hint-panel" style="display:none; background:#F0FDFA; border:1.5px solid #0F766E; border-radius:10px; padding:16px; animation:fadeIn 0.2s ease;"></div>
      </div>

      <!-- SECTION 7: INTERACTIVE CHALLENGES -->
      <div style="margin-bottom:30px;">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          4. Interactive Microbiology Challenges
        </h3>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:18px;">
          <!-- CHALLENGE 1 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 1</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Microbial Taxon Classifier</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              An isolated microbe possesses chitin in its cell wall and reproduces by budding. Which taxon is it?
            </p>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:6px;">
              <button type="button" class="m6-ch2-c1-btn" data-type="bacteria" style="background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; border-radius:6px; padding:8px; font-size:12px; font-weight:700; cursor:pointer;">Bacterium</button>
              <button type="button" class="m6-ch2-c1-btn" data-type="fungi" style="background:#0F766E; color:#ffffff; border:none; border-radius:6px; padding:8px; font-size:12px; font-weight:700; cursor:pointer;">Fungus (Yeast)</button>
              <button type="button" class="m6-ch2-c1-btn" data-type="virus" style="background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; border-radius:6px; padding:8px; font-size:12px; font-weight:700; cursor:pointer;">Virus</button>
              <button type="button" class="m6-ch2-c1-btn" data-type="protozoa" style="background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; border-radius:6px; padding:8px; font-size:12px; font-weight:700; cursor:pointer;">Protozoan</button>
            </div>
            <div id="m6-ch2-c1-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
          </div>

          <!-- CHALLENGE 2 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 2</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Antibiotic Target Evaluation</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              Which cellular target allows penicillins to destroy bacteria without harming human host cells?
            </p>
            <div style="display:flex; flex-direction:column; gap:6px;">
              <button type="button" class="m6-ch2-c2-btn" data-ans="peptidoglycan" style="background:#F0FDFA; border:1px solid #0F766E; color:#0F766E; border-radius:6px; padding:8px 10px; font-size:12.5px; font-weight:700; text-align:left; cursor:pointer;">
                Inhibition of peptidoglycan cell wall cross-linking (absent in human cells)
              </button>
              <button type="button" class="m6-ch2-c2-btn" data-ans="membrane" style="background:#F8FAFC; border:1px solid #CBD5E1; color:#334155; border-radius:6px; padding:8px 10px; font-size:12.5px; font-weight:700; text-align:left; cursor:pointer;">
                Disruption of phospholipid bilayer fluid mosaic structure
              </button>
            </div>
            <div id="m6-ch2-c2-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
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
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">Knowledge Check: Microbiology Foundations</h3>
          </div>
          <span style="font-size:12px; color:#64748B; font-weight:700;">4 High-Yield MCQs</span>
        </div>

        <form id="m6-ch2-quiz-form">
          <!-- Q1 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 1 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              Which structural characteristic accurately defines all true bacterial cells (Eubacteria)?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch2_q1" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Presence of membrane-bound mitochondria, Golgi bodies, and 80S ribosomes.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch2_q1" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Prokaryotic organization with a peptidoglycan cell wall and circular nucleoid DNA.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch2_q1" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Complete lack of genetic material, reproducing solely through lipid vesicles.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch2_q1" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Obligate intracellular dependency with zero independent metabolic enzymes.</span>
              </label>
            </div>
            <div id="m6-ch2-q1-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q2 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 2 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              Why are viruses classified as acellular infectious agents rather than living cellular organisms?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch2_q2" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Viruses have cellulose cell walls and perform oxygenic photosynthesis.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch2_q2" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Viruses contain nuclei but lack genetic material of any kind.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch2_q2" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Viruses lack cytoplasm, metabolic machinery, and ribosomes, relying strictly on host cellular machinery to replicate.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch2_q2" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Viruses are multicellular macroscopic parasites visible without lenses.</span>
              </label>
            </div>
            <div id="m6-ch2-q2-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q3 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 3 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              Which of the following is an established physiological benefit of the normal human intestinal microbiome?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch2_q3" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Synthesis of essential micronutrients (vitamin K) and competitive exclusion of pathogens.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch2_q3" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Elimination of all red blood cells to prevent iron toxicity.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch2_q3" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Permanent destruction of the human immune system to prevent allergic reactions.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch2_q3" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Converting blood hemoglobin into atmospheric nitrogen gas.</span>
              </label>
            </div>
            <div id="m6-ch2-q3-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q4 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:20px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 4 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              What fundamental biological fact explains why antibiotics are completely ineffective against viral respiratory infections?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch2_q4" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Viruses are too fast for antibiotic molecules to physically collide with them.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch2_q4" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Viruses digest antibiotic capsules and convert them into viral genetic material.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch2_q4" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Antibiotics only work inside cold environments below 0°C.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch2_q4" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Antibiotics target bacterial structures (peptidoglycan cell walls, 70S ribosomes) that viruses completely lack.</span>
              </label>
            </div>
            <div id="m6-ch2-q4-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
            <button type="button" id="btn-submit-m6-ch2-quiz" class="btn-submit-m6-quiz" data-ch="2" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 28px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
              Submit Chapter 2 Assessment
            </button>
            <div id="m6-ch2-quiz-score-badge" style="display:none; font-size:14px; font-weight:800; padding:6px 16px; border-radius:999px;"></div>
          </div>
        </form>
      </div>

      <!-- SECTION 9: SUMMARY & COMPLETION -->
      <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:16px; padding:26px; margin-bottom:30px;">
        <h4 style="font-size:18px; color:#0F766E; margin:0 0 10px;">Chapter 2 Summary: What You Can Now Explain</h4>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; margin-bottom:18px;">
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Differentiate bacteria, viruses, fungi, and protozoa by cellular architecture.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Explain why acellular viruses depend on host cellular machinery to replicate.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Describe the physiological and metabolic roles of the commensal gut microbiome.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Articulate the molecular reason why antibiotics possess zero antiviral efficacy.
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <span style="font-size:13px; color:#115E59; font-weight:700;">Complete Chapter 2 to record verified progress in your student profile:</span>
          <button type="button" id="btn-complete-neet-m6-ch2" class="btn-complete-neet-m6-ch" data-ch="2" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
            Complete Chapter 2 & Return to Overview
          </button>
        </div>
      </div>

    </div>
  `;
};


// ================= SECTION 4: CHAPTER 3 TEXTBOOK & EXAMPLES ================


window.renderNEETM6Chapter3 = function() {
  return `
    <div class="neet-chapter-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 20px;">
      
      <!-- HERO HEADER -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 50%, #12355B 100%); border-radius:20px; padding:36px 32px; color:#ffffff; margin-bottom:30px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:5px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.5px; margin-bottom:12px;">
          <span>MODULE 6 • CHAPTER 3</span>
        </div>
        <h1 style="font-size:30px; font-weight:900; margin:0 0 10px; line-height:1.25; color:#FFFFFF !important;">
          THE IMMUNE SYSTEM — HOW THE BODY DEFENDS ITSELF
        </h1>
        <p style="font-size:15.5px; line-height:1.7; max-width:820px; margin:0; opacity:0.95; color:#E8F7F3;">
          How does the human body protect itself from trillions of environmental microbes? Unravel the multi-tiered defense architecture: mechanical barriers, rapid innate phagocytosis, specific adaptive lymphocytes, Y-shaped antibodies, and the scientific foundation of immune memory and vaccination.
        </p>
      </div>

      <!-- SECTION 1: MULTI-TIERED IMMUNE ARCHITECTURE -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 12px;">
          1. The Multi-Tiered Defense System
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
          The human immune system is not an isolated organ; it is a distributed, mobile physiological network comprising physical barriers, specialized circulating leukocytes, lymphoid organs, and soluble proteins. It functions through three coordinated tiers of defense:
        </p>

        <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:16px; margin-top:16px;">
          <div style="background:#F0FDFA; border-top:4px solid #0F766E; border-radius:8px; padding:16px;">
            <span style="font-size:11px; color:#0F766E; font-weight:850; text-transform:uppercase;">First Line of Defense</span>
            <h4 style="font-size:16px; color:#12355B; margin:6px 0 8px;">EXTERNAL BARRIERS</h4>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:0;">
              Mechanical, chemical, and biological barriers (skin, mucosal secretions, gastric acid, lysozyme) that physically block entry.
            </p>
          </div>

          <div style="background:#F0FDF4; border-top:4px solid #16A34A; border-radius:8px; padding:16px;">
            <span style="font-size:11px; color:#166534; font-weight:850; text-transform:uppercase;">Second Line of Defense</span>
            <h4 style="font-size:16px; color:#12355B; margin:6px 0 8px;">INNATE IMMUNITY</h4>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:0;">
              Rapid, non-specific response within minutes to hours: neutrophils, macrophages, complement proteins, and acute inflammation.
            </p>
          </div>

          <div style="background:#EFF6FF; border-top:4px solid #2563EB; border-radius:8px; padding:16px;">
            <span style="font-size:11px; color:#1D4ED8; font-weight:850; text-transform:uppercase;">Third Line of Defense</span>
            <h4 style="font-size:16px; color:#12355B; margin:6px 0 8px;">ADAPTIVE IMMUNITY</h4>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:0;">
              Highly specific recognition of foreign antigens by B and T lymphocytes; generates high-affinity antibodies and long-lived memory.
            </p>
          </div>
        </div>
      </div>

      <!-- SECTION 2: ANTIGENS AND ANTIBODIES -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          2. Antigens & Antibodies: The Molecular Recognition Unit
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
          Adaptive immunity depends on precise molecular recognition between foreign target structures (antigens) and host defensive proteins (antibodies).
        </p>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:18px; margin-bottom:18px;">
          <div style="background:#F8FAFC; border:1.5px solid #0F766E; border-radius:12px; padding:18px;">
            <div style="font-size:11px; color:#0F766E; font-weight:800; background:#CCFBF1; padding:3px 8px; border-radius:6px; display:inline-block;">TARGET MOLECULE</div>
            <h4 style="font-size:16px; color:#12355B; margin:8px 0 8px;">WHAT IS AN ANTIGEN?</h4>
            <p style="font-size:13.5px; color:#334155; line-height:1.6; margin:0 0 10px;">
              An <strong>antigen</strong> (antibody-generator) is any foreign molecular substance—typically a protein, glycoprotein, or complex polysaccharide—that can be bound specifically by antibodies or T-cell receptors.
            </p>
            <div style="font-size:12.5px; color:#0F766E; background:#F0FDFA; padding:8px 12px; border-radius:6px;">
              <strong>Epitope:</strong> The specific miniature 3D molecular surface patch on an antigen directly recognized by an antibody binding site.
            </div>
          </div>

          <div style="background:#F8FAFC; border:1.5px solid #2563EB; border-radius:12px; padding:18px;">
            <div style="font-size:11px; color:#1D4ED8; font-weight:800; background:#DBEAFE; padding:3px 8px; border-radius:6px; display:inline-block;">EFFECTOR PROTEIN</div>
            <h4 style="font-size:16px; color:#12355B; margin:8px 0 8px;">WHAT IS AN ANTIBODY?</h4>
            <p style="font-size:13.5px; color:#334155; line-height:1.6; margin:0 0 10px;">
              An <strong>antibody</strong> (immunoglobulin) is a Y-shaped glycoprotein synthesized exclusively by activated plasma B cells. It contains two identical heavy chains and two identical light chains.
            </p>
            <div style="font-size:12.5px; color:#1D4ED8; background:#EFF6FF; padding:8px 12px; border-radius:6px;">
              <strong>Fab & Fc Regions:</strong> The tips of the Y (Fab) form hypervariable antigen-binding pockets, while the stem (Fc) binds host phagocyte receptors and complement.
            </div>
          </div>
        </div>

        <div style="background:#F0FDFA; border-left:4px solid #0F766E; border-radius:0 8px 8px 0; padding:12px 16px;">
          <strong style="color:#0F766E; font-size:13px; text-transform:uppercase;">Four Antibody Effector Mechanisms:</strong>
          <span style="font-size:13px; color:#334155; display:block; margin-top:4px; line-height:1.6;">
            1. <strong>Neutralization:</strong> Blocking viral attachment proteins or bacterial exotoxins.<br>
            2. <strong>Opsonization:</strong> Coating pathogen surfaces to dramatically enhance macrophage phagocytosis.<br>
            3. <strong>Agglutination:</strong> Cross-linking particulate microbes into clumping aggregates for rapid clearance.<br>
            4. <strong>Complement Activation:</strong> Triggering membrane-attack complex (MAC) formation to lyse target pathogens.
          </span>
        </div>
      </div>

      <!-- SECTION 3: INTERACTIVE VISUALIZER — IMMUNE DEFENSE JOURNEY -->
      <div class="visualization-shell" style="background:#ffffff; border:1.5px solid #0F766E; border-radius:16px; padding:24px; margin-bottom:30px; box-shadow:0 8px 24px rgba(15,118,110,0.1);">
        <div class="visualization-header" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
          <div>
            <span style="font-size:11.5px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:3px 10px; border-radius:999px; font-weight:800;">
              INTERACTIVE DEFENSE JOURNEY
            </span>
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">The Host Defense Sequence</h3>
          </div>
          <span style="font-size:12px; color:#64748B; font-weight:700;">From Physical Barrier to Adaptive Memory</span>
        </div>

        <div id="m6-ch3-journey-container"></div>
      </div>

      <!-- SECTION 4: VACCINATION & IMMUNOLOGICAL MEMORY -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          3. Immunological Memory & The Science of Vaccination
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
          Upon first exposure to an unfamiliar antigen, the adaptive immune system requires a lag phase of 7 to 14 days to identify naive B/T cells, complete clonal selection, proliferate, and synthesize specific antibodies (the <strong>Primary Response</strong>).
        </p>

        <!-- Primary vs Secondary Response Chart Schematic -->
        <div style="background:#0F172A; border-radius:12px; padding:22px; margin-bottom:18px; color:#ffffff;">
          <div style="font-size:12px; color:#14B8A6; font-weight:800; text-transform:uppercase; margin-bottom:8px;">KINETICS OF ANTIBODY TITER</div>
          <svg viewBox="0 0 400 160" style="width:100%; max-width:500px; margin:0 auto; display:block;">
            <!-- Axes -->
            <line x1="40" y1="130" x2="380" y2="130" stroke="#475569" stroke-width="2" />
            <line x1="40" y1="20" x2="40" y2="130" stroke="#475569" stroke-width="2" />
            <text x="380" y="145" fill="#94A3B8" font-size="10" text-anchor="end">Time (Days)</text>
            <text x="35" y="15" fill="#94A3B8" font-size="10" text-anchor="end">Serum Antibody Titer</text>

            <!-- First exposure mark at Day 0 -->
            <line x1="50" y1="130" x2="50" y2="120" stroke="#0F766E" stroke-width="2" />
            <text x="50" y="145" fill="#0EA5E9" font-size="9" text-anchor="middle">Day 0 (1st Exposure)</text>

            <!-- Primary curve: slow rise, modest peak -->
            <path d="M 50 130 Q 80 130 90 100 Q 110 80 130 95 Q 160 115 180 125" fill="none" stroke="#0EA5E9" stroke-width="2.5" />
            <text x="110" y="70" fill="#0EA5E9" font-size="10" font-weight="bold">Primary: Modest Peak (IgM)</text>

            <!-- Second exposure mark at Day 28 -->
            <line x1="200" y1="130" x2="200" y2="120" stroke="#10B981" stroke-width="2" />
            <text x="200" y="145" fill="#10B981" font-size="9" text-anchor="middle">Day 28 (Re-exposure)</text>

            <!-- Secondary curve: near-instant spike, massive peak -->
            <path d="M 200 125 Q 215 40 240 30 Q 280 28 360 65" fill="none" stroke="#10B981" stroke-width="3.5" />
            <text x="250" y="22" fill="#10B981" font-size="10" font-weight="bold">Secondary: Accelerated, High-Titer (IgG)</text>
          </svg>
        </div>

        <div style="background:#F0FDF4; border:1px solid #BBF7D0; border-radius:10px; padding:16px;">
          <strong style="color:#166534; font-size:13.5px; display:block; margin-bottom:4px;">How Vaccination Employs This Principle:</strong>
          <span style="font-size:13px; color:#14532D; line-height:1.65; display:block;">
            Vaccines present safe antigenic components (e.g. inactivated pathogen, purified recombinant surface proteins, or mRNA encoding an antigen) without causing clinical disease. This primes the immune system to generate long-lived memory B and T cell clones. If the individual is subsequently exposed to the live pathogen, the immune response is instantaneous and robust, neutralizing the invader before clinical infection can establish.
          </span>
        </div>
      </div>

      <!-- SECTION 5: WORKED EXAMPLES (EXACT 4 HIGH-YIELD EXAMPLES WITH SCHEMATICS) -->
      <div style="margin-bottom:30px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <div>
            <span style="font-size:12px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:4px 12px; border-radius:999px; font-weight:800;">
              HIGH-YIELD IMMUNOLOGY EXAMPLES
            </span>
            <h3 style="font-size:22px; color:#12355B; margin:6px 0 0;">Structured Worked Examples</h3>
          </div>
          <span style="font-size:13px; color:#64748B; font-weight:700;">4 Complete Multi-Step Derivations</span>
        </div>

        <!-- WORKED EXAMPLE 1 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 1: IMMUNE KINETICS
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Primary vs Secondary Exposure</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: A laboratory technician is exposed to an antigen on Day 0 and again on Day 42. Serum antibody testing reveals a 10-day lag phase with low-affinity IgM initially, followed by a 24-hour response with a 50-fold higher IgG titer upon re-exposure. Explain the biological mechanism behind this difference.
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              Primary immune response begins with naive B cells with baseline frequency ~1 in 100,000. Secondary response relies on pre-existing antigen-primed memory B and T cell pools with higher frequency and affinity.
            </p>
          </div>

          <!-- Embedded Schematic -->
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px; margin-bottom:16px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase; display:block; margin-bottom:8px;">Cellular Pool Expansion:</strong>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
              <div style="background:#ffffff; border-left:4px solid #0EA5E9; padding:10px; border-radius:0 8px 8px 0;">
                <div style="font-size:11px; font-weight:800; color:#0284C7;">DAY 0: NAIVE POOL</div>
                <div style="font-size:12.5px; color:#334155; margin-top:4px;">Low precursor frequency, slow clonal expansion, initial IgM secretion followed by class switching.</div>
              </div>
              <div style="background:#ffffff; border-left:4px solid #10B981; padding:10px; border-radius:0 8px 8px 0;">
                <div style="font-size:11px; font-weight:800; color:#166534;">DAY 42: MEMORY POOL</div>
                <div style="font-size:12.5px; color:#334155; margin-top:4px;">Elevated precursor pool, somatic hypermutation completed, rapid differentiation into high-affinity IgG plasma cells.</div>
              </div>
            </div>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Identify primary response bottleneck: On Day 0, the body possesses only rare naive B lymphocytes whose variable receptors happen to fit the novel antigen. Finding, selecting, and clonally expanding these cells takes 7–10 days.</p>
            <p><strong>Step 2:</strong> Trace initial antibody production: Activated naive B cells first secrete pentameric IgM (lower affinity, early response) before germinal center follicular helper T cells facilitate isotype switching to IgG.</p>
            <p><strong>Step 3:</strong> Contrast with Day 42 memory state: After the primary infection subsides, a dedicated population of long-lived memory B cells and memory CD4+ T cells persists in lymphoid organs. Their precursor frequency is orders of magnitude higher.</p>
            <p><strong>Step 4:</strong> Formulate conclusion: Re-exposure bypasses the naive search phase; memory cells immediately undergo blast transformation into IgG-secreting plasma cells within 24–48 hours.</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              The dramatic difference in kinetics and magnitude is driven by **immunological memory**. Memory B cell pools expand clonal frequency, undergo affinity maturation, and switch class to IgG, turning a slow 10-day primary lag into a near-instantaneous protective secondary response.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Assuming memory cells live forever without antigen stimulation or that they continuously pump out maximum antibodies at all times. Memory cells remain largely quiescent (resting) until re-stimulated by matching antigen.
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> Many vaccine regimens utilize booster doses (e.g. tetanus-diphtheria toxoid every 10 years or multi-dose hepatitis B vaccines) to restimulate memory pools and maintain robust secondary immunity.
          </div>
        </div>

        <!-- WORKED EXAMPLE 2 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 2: INNATE EXTRAVASATION
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Barrier Failure & Phagocytosis</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: A wooden splinter penetrates 2 mm into a gardener's dermis, introducing environmental *Staphylococcus epidermidis*. Describe the physiological sequence of the acute inflammatory response over the next 4 hours.
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              Mechanical breach of the keratinized stratum corneum allows microbial inoculation into vascularized dermis. Acute inflammation coordinates local vascular and cellular events.
            </p>
          </div>

          <!-- Embedded Schematic -->
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px; margin-bottom:16px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase; display:block; margin-bottom:8px;">Acute Inflammatory Cascade:</strong>
            <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:8px; text-align:center;">
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:8px 4px;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">1. BREACH</div>
                <div style="font-size:12px; color:#334155; margin-top:2px;">Physical puncture introduces bacteria</div>
              </div>
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:8px 4px;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">2. MEDIATORS</div>
                <div style="font-size:12px; color:#334155; margin-top:2px;">Histamine & leukotrienes release</div>
              </div>
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:8px 4px;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">3. VASODILATION</div>
                <div style="font-size:12px; color:#334155; margin-top:2px;">Capillary gaps open; fluid exudate</div>
              </div>
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:8px 4px;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">4. PHAGOCYTOSIS</div>
                <div style="font-size:12px; color:#334155; margin-top:2px;">Neutrophils extravasate & ingest</div>
              </div>
            </div>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Resident tissue surveillance: Dermal resident macrophages and dendritic cells encounter bacterial peptidoglycan and lipoteichoic acids via Toll-Like Receptors (TLR-2).</p>
            <p><strong>Step 2:</strong> Chemical alarm signaling: Activated mast cells degranulate, releasing histamine. Endothelial cells upregulate selectins and ICAM-1 adhesion molecules.</p>
            <p><strong>Step 3:</strong> Vascular hemodynamic response: Local arteriolar vasodilation increases blood flow (erythema/rubor and warmth/calor). Endothelial cell retraction increases permeability, leaking protein-rich fluid (exudate) into tissue (swelling/tumor), which stimulates nociceptors (pain/dolor).</p>
            <p><strong>Step 4:</strong> Leukocyte extravasation & clearance: Circulating neutrophils marginate, roll along endothelium, tightly adhere, and diapedese (squeeze through endothelial junctions) following CXCL8 chemokine gradients to phagocytose the bacteria.</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              Acute inflammation is a vital homeostatic defense. Chemical mediators rapidly convert resting vascular endothelium into an active gateway, delivering fluid antibodies, complement, and phagocytic neutrophils directly to the site of injury.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Viewing acute inflammation purely as a disease or damage. Acute inflammation is the essential, protective physiological mechanism by which tissues eliminate pathogens and initiate repair.
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> In patients with severe neutropenia (e.g. post-chemotherapy), the inability to mount a neutrophil extravasation response turns minor skin scratches into life-threatening bacteremia.
          </div>
        </div>

        <!-- WORKED EXAMPLE 3 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 3: IMMUNITY MATRIX
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Innate vs Adaptive Comparison</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: Construct a comparative matrix differentiating Innate and Adaptive Immunity across response time, target specificity, diversity of recognition, and memory generation.
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              Innate immunity represents evolutionary ancient, germline-encoded molecular defenses. Adaptive immunity utilizes somatic recombination (V(D)J) to generate a vast repertoire of unique antigen receptors.
            </p>
          </div>

          <!-- Embedded Comparison Table -->
          <div style="overflow-x:auto; margin-bottom:16px;">
            <table style="width:100%; border-collapse:collapse; font-size:13px; text-align:left;">
              <thead>
                <tr style="background:#0F766E; color:#ffffff;">
                  <th style="padding:10px 12px;">Characteristic</th>
                  <th style="padding:10px 12px;">Innate Immunity</th>
                  <th style="padding:10px 12px;">Adaptive Immunity</th>
                </tr>
              </thead>
              <tbody>
                <tr style="background:#F0FDFA; border-bottom:1px solid #CCFBF1;">
                  <td style="padding:10px 12px; font-weight:700; color:#0F766E;">Response Time</td>
                  <td style="padding:10px 12px; color:#334155;">Immediate (Minutes to Hours)</td>
                  <td style="padding:10px 12px; color:#334155;">Delayed Primary (7–14 Days); Rapid Secondary</td>
                </tr>
                <tr style="background:#ffffff; border-bottom:1px solid #E2E8F0;">
                  <td style="padding:10px 12px; font-weight:700; color:#0F766E;">Specificity</td>
                  <td style="padding:10px 12px; color:#334155;">Non-specific (Broad PAMP patterns)</td>
                  <td style="padding:10px 12px; color:#334155;">Exquisitely specific (Individual molecular epitopes)</td>
                </tr>
                <tr style="background:#F0FDFA; border-bottom:1px solid #CCFBF1;">
                  <td style="padding:10px 12px; font-weight:700; color:#0F766E;">Genetic Origin</td>
                  <td style="padding:10px 12px; color:#334155;">Germline-encoded receptors (TLRs)</td>
                  <td style="padding:10px 12px; color:#334155;">Somatic V(D)J gene segment rearrangement</td>
                </tr>
                <tr style="background:#ffffff;">
                  <td style="padding:10px 12px; font-weight:700; color:#0F766E;">Immunological Memory</td>
                  <td style="padding:10px 12px; color:#334155;">None (Same response on repeat exposure)</td>
                  <td style="padding:10px 12px; color:#334155;">Present (Memory B and T cells generate heightened protection)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Analyze innate receptors: Innate cells use Pattern Recognition Receptors (PRRs) that bind molecular motifs shared across whole classes of microbes (e.g. LPS on Gram-negative bacteria, flagellin). Receptor genes do not alter during an individual's lifetime.</p>
            <p><strong>Step 2:</strong> Analyze adaptive receptors: B-cell receptors (antibodies) and T-cell receptors are assembled by random somatic recombination of gene segments in developing bone marrow and thymus, yielding >10^11 distinct receptor variants.</p>
            <p><strong>Step 3:</strong> Synthesize the evolutionary cooperation: Innate immunity buys critical time by containing microbial proliferation and provides the essential danger signals (via APCs) required to activate adaptive lymphocytes.</p>
            <p><strong>Step 4:</strong> Conclude integrated function.</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              Innate and adaptive branches form an indispensable partnership: innate immunity provides immediate, broad containment, while adaptive immunity delivers bespoke molecular precision and persistent memory.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Thinking that the adaptive immune system acts independently. Without dendritic cells from the innate arm processing and presenting antigen on MHC molecules, adaptive T cells cannot be activated.
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> Severe Combined Immunodeficiency (SCID) results from defects in adaptive lymphocyte development (B and T cells), leaving infants completely vulnerable to opportunistic infections despite functional innate phagocytes.
          </div>
        </div>

        <!-- WORKED EXAMPLE 4 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 4: VACCINATION SCIENCE
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Inactivated vs Attenuated Antigens</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: Why does an inactivated toxoid vaccine (e.g. tetanus toxoid) induce robust antibody protection without risking clinical tetanus toxin neurological poisoning?
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              Tetanus pathology is caused by tetanospasmin, an exotoxin that cleaves synaptobrevin and blocks inhibitory glycine/GABA neurotransmission, inducing spastic paralysis. Formaldehyde treatment converts the active toxin into a non-toxic toxoid.
            </p>
          </div>

          <!-- Embedded Antigen-Toxoid Molecular Diagram -->
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px; margin-bottom:16px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase; display:block; margin-bottom:8px;">Toxoid Chemical Inactivation Principle:</strong>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
              <div style="background:#ffffff; border-left:4px solid #EF4444; padding:10px; border-radius:0 8px 8px 0;">
                <div style="font-size:11px; font-weight:800; color:#DC2626;">ACTIVE TETANUS TOXIN</div>
                <div style="font-size:12.5px; color:#334155; margin-top:2px;">Functional catalytic enzymatic domain (cleaves synaptobrevin) + intact binding domain -> Fatal spastic tetanus.</div>
              </div>
              <div style="background:#ffffff; border-left:4px solid #10B981; padding:10px; border-radius:0 8px 8px 0;">
                <div style="font-size:11px; font-weight:800; color:#166534;">FORMALIN-TREATED TOXOID</div>
                <div style="font-size:12.5px; color:#334155; margin-top:2px;">Formaldehyde cross-links active site (ZERO catalytic toxicity) while preserving 3D surface epitopes for B-cell recognition.</div>
              </div>
            </div>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Identify the functional dual-domain structure of exotoxins: Protein exotoxins possess an enzymatically toxic domain and an immunogenic surface epitope domain.</p>
            <p><strong>Step 2:</strong> Evaluate chemical toxoid processing: Controlled treatment with formaldehyde forms intramolecular covalent cross-links, denaturing the toxic enzymatic catalytic cleft while keeping the 3D surface tertiary architecture intact.</p>
            <p><strong>Step 3:</strong> Analyze the immune response to the toxoid: Antigen-presenting cells and B cells recognize the intact surface epitopes, generating high-affinity neutralizing anti-tetanus IgG antibodies.</p>
            <p><strong>Step 4:</strong> Determine protection against real infection: When live *Clostridium tetani* spores contaminate a wound and secrete virulent active toxin, circulating neutralizing IgG antibodies instantly bind to the toxin's receptor-binding domain, sterically blocking entry into peripheral nerve terminals.</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              Chemical toxoids eliminate catalytic enzymatic toxicity while preserving antigenic surface geometry. This safely trains the immune system to synthesize neutralizing antibodies that intercept live toxin before it can reach neurological synapses.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Believing that vaccines inject "live poison" into patients. Inactivated vaccines and toxoids are thoroughly biochemically neutralized; they retain only the molecular shape needed to educate lymphocytes.
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> Tetanus toxoid immunization has nearly eradicated neonatal and maternal tetanus worldwide—a disease that once carried a >90% fatality rate in unvaccinated newborns.
          </div>
        </div>
      </div>

      <!-- SECTION 6: GUIDED PRACTICE -->
      <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:24px; margin-bottom:28px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <span style="font-size:12px; color:#166534; background:#DCFCE7; border:1px solid #BBF7D0; padding:4px 12px; border-radius:999px; font-weight:800;">
            GUIDED PRACTICE CASE
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:700;">Progressive Hint System</span>
        </div>

        <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
          Practice Problem: Passive vs Active Immunization in Snake Envenomation
        </h4>
        <p style="font-size:14px; color:#334155; line-height:1.7; margin:0 0 14px;">
          A patient bitten by a venomous viper is administered equine-derived antivenom (purified antibody fragments) rather than a vaccine. Explain why antivenom confers immediate protection but fails to provide permanent immunological memory.
        </p>

        <!-- Progressive Hints -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
          <button type="button" id="btn-m6-ch3-hint1" class="m6-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 1: Source of Antibodies</button>
          <button type="button" id="btn-m6-ch3-hint2" class="m6-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 2: Host Lymphocyte Activation</button>
          <button type="button" id="btn-m6-ch3-hint-sol" class="m6-hint-btn" style="background:#12355B; color:#FFFFFF; border:none; border-radius:8px; padding:8px 16px; font-size:12.5px; font-weight:700; cursor:pointer;">Reveal Complete Solution</button>
        </div>

        <div id="m6-ch3-hint-panel" style="display:none; background:#F0FDFA; border:1.5px solid #0F766E; border-radius:10px; padding:16px; animation:fadeIn 0.2s ease;"></div>
      </div>

      <!-- SECTION 7: INTERACTIVE CHALLENGES -->
      <div style="margin-bottom:30px;">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          4. Interactive Immunology Challenges
        </h3>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:18px;">
          <!-- CHALLENGE 1 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 1</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Sequence the Immune Response</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              Which biological event occurs immediately AFTER a dendritic cell captures and processes microbial antigen?
            </p>
            <div style="display:flex; flex-direction:column; gap:6px;">
              <button type="button" class="m6-ch3-c1-btn" data-ans="apc" style="background:#F0FDFA; border:1px solid #0F766E; color:#0F766E; border-radius:6px; padding:8px 10px; font-size:12px; font-weight:700; text-align:left; cursor:pointer;">
                Dendritic cell migrates to regional lymph node and presents peptide-MHC to naive Helper T cells
              </button>
              <button type="button" class="m6-ch3-c1-btn" data-ans="memory" style="background:#F8FAFC; border:1px solid #CBD5E1; color:#334155; border-radius:6px; padding:8px 10px; font-size:12px; font-weight:700; text-align:left; cursor:pointer;">
                Dendritic cell immediately undergoes meiosis and transforms directly into antibody molecules
              </button>
            </div>
            <div id="m6-ch3-c1-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
          </div>

          <!-- CHALLENGE 2 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 2</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Antibody Structural Anatomy</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              Which region of the Y-shaped immunoglobulin molecule confers exquisite epitope binding specificity?
            </p>
            <div style="display:flex; flex-direction:column; gap:6px;">
              <button type="button" class="m6-ch3-c2-btn" data-ans="fab" style="background:#0F766E; color:#ffffff; border:none; border-radius:6px; padding:8px 10px; font-size:12px; font-weight:700; text-align:left; cursor:pointer;">
                Hypervariable Fab (Fragment antigen-binding) tips of the Y
              </button>
              <button type="button" class="m6-ch3-c2-btn" data-ans="fc" style="background:#F8FAFC; border:1px solid #CBD5E1; color:#334155; border-radius:6px; padding:8px 10px; font-size:12px; font-weight:700; text-align:left; cursor:pointer;">
                Constant Fc (Fragment crystallizable) stem region
              </button>
            </div>
            <div id="m6-ch3-c2-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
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
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">Knowledge Check: Immunology Foundations</h3>
          </div>
          <span style="font-size:12px; color:#64748B; font-weight:700;">4 High-Yield MCQs</span>
        </div>

        <form id="m6-ch3-quiz-form">
          <!-- Q1 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 1 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              Which component functions as an essential chemical and mechanical first-line barrier against pathogenic invasion?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch3_q1" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Red blood cell hemoglobin molecules circulating through coronary capillaries.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch3_q1" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Keratinized stratified squamous epithelium (skin) with acidic sebum and mucosal lysozyme.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch3_q1" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Pancreatic digestive trypsin and chymotrypsin enzymes in the duodenum.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch3_q1" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Somatic motor neurons innervating skeletal muscle fibers.</span>
              </label>
            </div>
            <div id="m6-ch3-q1-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q2 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 2 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              What is the cellular mechanism of phagocytosis performed by neutrophils and macrophages during the innate immune response?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch3_q2" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Recognizing broad microbial surface patterns (PAMPs), engulfing targets into phagosomes, and fusing with lysosomes for enzymatic degradation.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch3_q2" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Injecting bacterial DNA into red blood cells to produce viral antigens.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch3_q2" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Secreting concentrated hydrochloric acid into circulating arterial blood.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch3_q2" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Converting extracellular bacteria into glucose through photosynthesis.</span>
              </label>
            </div>
            <div id="m6-ch3-q2-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q3 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 3 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              Which statement accurately defines the fundamental biological distinction between an antigen and an antibody?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch3_q3" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Antigens are produced exclusively by plasma cells, while antibodies are always viral proteins.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch3_q3" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Antigens destroy pathogens directly, whereas antibodies are inert structural bones.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch3_q3" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. An antigen is a foreign molecular structure that triggers an immune response, whereas an antibody is a Y-shaped protein synthesized by host plasma cells that binds specifically to that antigen.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch3_q3" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Antigens only exist in plants, whereas antibodies only exist in aquatic fish.</span>
              </label>
            </div>
            <div id="m6-ch3-q3-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q4 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:20px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 4 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              What is the core scientific principle explaining how vaccines generate lasting protective immunity without causing clinical illness?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch3_q4" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Vaccines mutate the patient's nuclear DNA to eliminate all receptors permanently.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch3_q4" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Vaccines provide oral antibiotics that remain stored in liver tissue for 70 years.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch3_q4" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Vaccines replace bone marrow with artificial synthetic micro-filters.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch3_q4" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Vaccines safely introduce harmless antigenic determinants, generating memory B and T cell clones that mount a rapid, high-affinity secondary immune response upon real pathogen encounter.</span>
              </label>
            </div>
            <div id="m6-ch3-q4-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
            <button type="button" id="btn-submit-m6-ch3-quiz" class="btn-submit-m6-quiz" data-ch="3" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 28px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
              Submit Chapter 3 Assessment
            </button>
            <div id="m6-ch3-quiz-score-badge" style="display:none; font-size:14px; font-weight:800; padding:6px 16px; border-radius:999px;"></div>
          </div>
        </form>
      </div>

      <!-- SECTION 9: SUMMARY & COMPLETION -->
      <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:16px; padding:26px; margin-bottom:30px;">
        <h4 style="font-size:18px; color:#0F766E; margin:0 0 10px;">Chapter 3 Summary: What You Can Now Explain</h4>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; margin-bottom:18px;">
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Trace the 3 tiers of host defense from external barriers to adaptive memory.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Detail the cellular extravasation and phagocytosis cascade during inflammation.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Differentiate antigens from Y-shaped neutralizing antibodies.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Explain how vaccination trains adaptive memory cells for an accelerated secondary response.
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <span style="font-size:13px; color:#115E59; font-weight:700;">Complete Chapter 3 to record verified progress in your student profile:</span>
          <button type="button" id="btn-complete-neet-m6-ch3" class="btn-complete-neet-m6-ch" data-ch="3" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
            Complete Chapter 3 & Return to Overview
          </button>
        </div>
      </div>

    </div>
  `;
};


// ================= SECTION 5: CHAPTER 4 TEXTBOOK & EXAMPLES ================


window.renderNEETM6Chapter4 = function() {
  return `
    <div class="neet-chapter-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 20px;">
      
      <!-- HERO HEADER -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 50%, #12355B 100%); border-radius:20px; padding:36px 32px; color:#ffffff; margin-bottom:30px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:5px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.5px; margin-bottom:12px;">
          <span>MODULE 6 • CHAPTER 4</span>
        </div>
        <h1 style="font-size:30px; font-weight:900; margin:0 0 10px; line-height:1.25; color:#FFFFFF !important;">
          INFECTION, TRANSMISSION & PREVENTION
        </h1>
        <p style="font-size:15.5px; line-height:1.7; max-width:820px; margin:0; opacity:0.95; color:#E8F7F3;">
          How do pathogens move through human populations? Deconstruct the six links of the chain of infection, differentiate direct contact from airborne aerosols and fomites, master public health hygiene and sanitation, and understand the mathematical threshold of herd immunity.
        </p>
      </div>

      <!-- SECTION 1: WHAT IS AN INFECTION & PATHOGEN RESERVOIRS -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 12px;">
          1. Colonization vs. Infection: Pathogens and Reservoirs
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
          Scientifically, <strong>colonization</strong> refers to the presence and replication of microorganisms on a host body surface (e.g. skin or gut flora) without tissue invasion, cellular damage, or immune inflammation. In contrast, an <strong>infection</strong> occurs when an infectious agent breaches host barriers, multiplies within tissue parenchyma, and triggers a host inflammatory immune response.
        </p>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
          Pathogens survive and perpetuate within biological <strong>reservoirs</strong>:
        </p>

        <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:14px;">
          <div style="background:#F0FDFA; border-left:4px solid #0F766E; border-radius:0 8px 8px 0; padding:12px 14px;">
            <strong style="color:#0F766E; font-size:13px; text-transform:uppercase;">Human Reservoirs</strong>
            <span style="font-size:13px; color:#334155; display:block; margin-top:4px; line-height:1.6;">
              Symptomatic patients and asymptomatic/subclinical carriers (e.g. chronic typhoid carriers harboring *Salmonella typhi* in the gallbladder).
            </span>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; border-radius:0 8px 8px 0; padding:12px 14px;">
            <strong style="color:#166534; font-size:13px; text-transform:uppercase;">Animal Reservoirs (Zoonoses)</strong>
            <span style="font-size:13px; color:#334155; display:block; margin-top:4px; line-height:1.6;">
              Vertebrate animals harboring infectious agents that transmit to humans under natural conditions (e.g. rabies in bats/dogs, influenza in birds/swine).
            </span>
          </div>

          <div style="background:#EFF6FF; border-left:4px solid #2563EB; border-radius:0 8px 8px 0; padding:12px 14px;">
            <strong style="color:#1D4ED8; font-size:13px; text-transform:uppercase;">Environmental Reservoirs</strong>
            <span style="font-size:13px; color:#334155; display:block; margin-top:4px; line-height:1.6;">
              Soil, stagnant water, and contaminated municipal systems (e.g. *Clostridium tetani* endospores in soil, *Legionella* in cooling towers).
            </span>
          </div>
        </div>
      </div>

      <!-- SECTION 2: MODES OF TRANSMISSION (DROPLET VS AIRBORNE VS FOMITE) -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          2. Modes of Transmission: Droplets, Aerosols, Fomites & Vectors
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
          Understanding exact physical routes of transmission dictates the design of rational public health and clinical infection control protocols.
        </p>

        <!-- Transmission Grid -->
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px; margin-bottom:18px;">
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:16px;">
            <strong style="color:#0F766E; font-size:14px;">Direct Contact & Large Droplets</strong>
            <div style="font-size:13px; color:#334155; line-height:1.6; margin-top:6px;">
              • <strong>Direct Physical Contact:</strong> Skin-to-skin touch, mucous membrane exchange.<br>
              • <strong>Droplet Spray:</strong> Large exhaled respiratory particles (>5–10 µm) that follow ballistic trajectories and fall under gravity within 1 to 2 meters. Requires close face-to-face proximity.
            </div>
          </div>

          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:16px;">
            <strong style="color:#0F766E; font-size:14px;">Indirect Airborne & Fomite Spread</strong>
            <div style="font-size:13px; color:#334155; line-height:1.6; margin-top:6px;">
              • <strong>Airborne Aerosols:</strong> Microscopic droplet nuclei (<5 µm) that remain suspended in ambient air currents for hours and travel across indoor rooms.<br>
              • <strong>Fomite Transmission:</strong> Inanimate objects (doorknobs, medical equipment) contaminated with pathogens transferred by touch.
            </div>
          </div>
        </div>

        <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:16px;">
          <strong style="color:#0F766E; font-size:14px;">Vector-Borne Transmission</strong>
          <p style="font-size:13px; color:#334155; line-height:1.6; margin:6px 0 0;">
            Living arthropods that transport pathogens between hosts: <strong>biological vectors</strong> (where the pathogen undergoes replication or lifecycle metamorphosis within the vector, e.g. *Plasmodium* in female *Anopheles* mosquitoes) versus <strong>mechanical vectors</strong> (passive physical transport on insect bodies, e.g. houseflies carrying *Shigella* to food).
          </p>
        </div>
      </div>

      <!-- SECTION 3: INTERACTIVE VISUALIZER — CHAIN OF INFECTION -->
      <div class="visualization-shell" style="background:#ffffff; border:1.5px solid #0F766E; border-radius:16px; padding:24px; margin-bottom:30px; box-shadow:0 8px 24px rgba(15,118,110,0.1);">
        <div class="visualization-header" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
          <div>
            <span style="font-size:11.5px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:3px 10px; border-radius:999px; font-weight:800;">
              EPIDEMIOLOGICAL MODEL LAB
            </span>
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">Chain of Infection & Intervention Mapping</h3>
          </div>
          <span style="font-size:12px; color:#64748B; font-weight:700;">Break Any Link to Halt Spread</span>
        </div>

        <div id="m6-ch4-chain-container">
          <canvas id="m6-ch4-chain-canvas" width="800" height="260" style="width:100%; height:260px; display:block; border-radius:12px; margin-bottom:16px; background:#0B132B; box-shadow:0 6px 18px rgba(15,118,110,0.15);"></canvas>
        </div>
      </div>

      <!-- SECTION 4: HERD IMMUNITY & PUBLIC HEALTH MATHEMATICS -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          3. The Mathematics of Prevention: R0 & Herd Immunity
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
          Epidemiology uses quantitative metrics to model pathogen spread. The <strong>basic reproduction number ($R_0$)</strong> represents the average number of secondary cases generated by a single infected individual in a completely susceptible population.
        </p>

        <div style="background:#0F172A; border-radius:12px; padding:20px; color:#ffffff; margin-bottom:16px;">
          <div style="font-size:12px; color:#14B8A6; font-weight:800; text-transform:uppercase; margin-bottom:6px;">HERD IMMUNITY THRESHOLD (HIT) FORMULA</div>
          <div style="font-size:18px; font-family:monospace; color:#A7F3D0; margin-bottom:10px;">
            H = 1 - (1 / R₀)
          </div>
          <p style="font-size:13.5px; color:#CBD5E1; line-height:1.6; margin:0;">
            Where <strong>H</strong> is the minimum fraction of the population that must possess protective immunity (via vaccination or recovery) to cause transmission chains to decline ($R_{effective} < 1$).
          </p>
        </div>

        <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:12px;">
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
            <div style="font-size:11px; font-weight:800; color:#64748B;">INFLUENZA</div>
            <div style="font-size:14px; font-weight:850; color:#0F766E; margin-top:2px;">R₀ ≈ 1.3 – 1.6</div>
            <div style="font-size:12px; color:#334155; margin-top:4px;">Threshold H ≈ 30% – 40%</div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
            <div style="font-size:11px; font-weight:800; color:#64748B;">POLIO</div>
            <div style="font-size:14px; font-weight:850; color:#0F766E; margin-top:2px;">R₀ ≈ 5 – 7</div>
            <div style="font-size:12px; color:#334155; margin-top:4px;">Threshold H ≈ 80% – 85%</div>
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px;">
            <div style="font-size:11px; font-weight:800; color:#64748B;">MEASLES</div>
            <div style="font-size:14px; font-weight:850; color:#0F766E; margin-top:2px;">R₀ ≈ 12 – 18</div>
            <div style="font-size:12px; color:#334155; margin-top:4px;">Threshold H ≈ 92% – 95%</div>
          </div>
        </div>
      </div>

      <!-- SECTION 5: WORKED EXAMPLES (EXACT 4 HIGH-YIELD EXAMPLES WITH SCHEMATICS) -->
      <div style="margin-bottom:30px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <div>
            <span style="font-size:12px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:4px 12px; border-radius:999px; font-weight:800;">
              HIGH-YIELD EPIDEMIOLOGICAL EXAMPLES
            </span>
            <h3 style="font-size:22px; color:#12355B; margin:6px 0 0;">Structured Worked Examples</h3>
          </div>
          <span style="font-size:13px; color:#64748B; font-weight:700;">4 Complete Multi-Step Derivations</span>
        </div>

        <!-- WORKED EXAMPLE 1 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 1: OUTBREAK INVESTIGATION
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Identifying Transmission Route</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: In a residential school, 48 students develop acute watery diarrhea within 36 hours. All affected students ate from Salad Bar Station B during Monday lunch; students who ate cooked hot meals remained unaffected. What is the vehicle, reservoir, and transmission route?
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              Point-source gastrointestinal outbreak: 48 cases, sharp epidemic curve, 36-hour cluster, strong statistical association with uncooked salad from Station B.
            </p>
          </div>

          <!-- Embedded Schematic -->
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px; margin-bottom:16px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase; display:block; margin-bottom:8px;">Epidemiological Outbreak Triad:</strong>
            <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:10px; text-align:center;">
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:10px;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">RESERVOIR</div>
                <div style="font-size:12px; color:#334155; margin-top:2px;">Infected food handler (fecal shedding) or contaminated rinse water</div>
              </div>
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:10px;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">VEHICLE</div>
                <div style="font-size:12px; color:#334155; margin-top:2px;">Uncooked raw leafy vegetables (Salad Station B)</div>
              </div>
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:10px;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">PORTAL OF ENTRY</div>
                <div style="font-size:12px; color:#334155; margin-top:2px;">Oral ingestion (Gastrointestinal tract)</div>
              </div>
            </div>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Analyze the epidemiological curve: An explosive, synchronous onset within 36 hours indicates a common-source vehicle rather than progressive person-to-person spread.</p>
            <p><strong>Step 2:</strong> Differentiate cooked vs uncooked foods: Heat sterilization kills bacterial pathogens (e.g. *Salmonella*, *Campylobacter*) and enteric viruses in hot meals. Cold uncooked salad greens preserve viable pathogen loads.</p>
            <p><strong>Step 3:</strong> Deduce the transmission route: The pathogen followed the indirect food-borne fecal-oral vehicle transmission route.</p>
            <p><strong>Step 4:</strong> Identify targeted intervention: Removing the salad station, testing kitchen handlers for enteric carriage, and mandating strict hand hygiene with chlorination of wash water terminates the outbreak.</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              The outbreak represents indirect food-borne vehicle transmission (fecal-oral route). The raw salad served as the intermediate vehicle linking a human or agricultural reservoir to susceptible host digestive portals of entry.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Assuming food poisoning is always caused by "air in the room." Gastrointestinal pathogens cannot aerosolize across a cafeteria to selectively infect students who ate salad; a specific ingested physical vehicle is required.
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> In 1854, Dr. John Snow mapped London cholera clusters and traced the common vehicle to the Broad Street water pump handle, establishing the modern discipline of field epidemiology.
          </div>
        </div>

        <!-- WORKED EXAMPLE 2 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 2: INFECTION CONTROL
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Breaking the Nosocomial Chain</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: In an intensive care unit (ICU), a nurse caring for a patient colonized with Methicillin-Resistant *Staphylococcus aureus* (MRSA) performs hand hygiene with alcohol rub before and after touching bedside monitors and the patient. Which link in the chain of infection is severed?
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              MRSA persists on cutaneous surfaces and hospital fomites. Healthcare workers' hands represent the primary vector for transient horizontal transmission between patients.
            </p>
          </div>

          <!-- Embedded Schematic -->
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px; margin-bottom:16px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase; display:block; margin-bottom:8px;">Transmission Disruption Schematic:</strong>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; text-align:center;">
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:8px 12px; flex:1;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">INFECTED PATIENT</div>
                <div style="font-size:11.5px; color:#334155; margin-top:2px;">Reservoir</div>
              </div>
              <span style="font-size:16px; font-weight:900; color:#0F766E;">-></span>
              <div style="background:#FEF2F2; border:1.5px dashed #EF4444; border-radius:8px; padding:8px 12px; flex:1;">
                <div style="font-size:11px; font-weight:800; color:#DC2626;">HANDS / FOMITES</div>
                <div style="font-size:11.5px; color:#991B1B; margin-top:2px;">SEVERED BY ALCOHOL</div>
              </div>
              <span style="font-size:16px; font-weight:900; color:#94A3B8;">X</span>
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:8px 12px; flex:1;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">ADJACENT PATIENT</div>
                <div style="font-size:11.5px; color:#334155; margin-top:2px;">Susceptible Host Protected</div>
              </div>
            </div>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Identify the pathogen reservoir: The colonized index patient and surrounding high-touch surfaces (bed rails, IV poles) serve as the reservoir.</p>
            <p><strong>Step 2:</strong> Trace the vehicle route: Healthcare workers touching the colonized patient transfer transient bacteria onto the epidermis of their hands.</p>
            <p><strong>Step 3:</strong> Analyze the chemical intervention: 70% ethyl alcohol rapidly denatures bacterial proteins and dissolves lipid membranes, eliminating >99.9% of transient vegetative bacteria within 20 seconds.</p>
            <p><strong>Step 4:</strong> Conclude which link is broken: Hand hygiene specifically interrupts the <strong>Mode of Transmission</strong> (Link 4). Without a viable transmission vehicle, the pathogen cannot reach a new susceptible host.</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              Hand hygiene disrupts the <strong>Mode of Transmission</strong> (indirect contact via transient hand carriage). It does not cure the index patient (the reservoir) nor alter the next patient's susceptibility, but it definitively breaks the chain by eliminating the transport vector.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Thinking hand hygiene "cures the disease" or "eliminates the reservoir." Hand hygiene is strictly a transmission barrier.
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> In the 1840s, Ignaz Semmelweis demonstrated that mandatory chlorine hand-washing by medical staff reduced puerperal fever mortality in maternity wards from 18% to under 2%.
          </div>
        </div>

        <!-- WORKED EXAMPLE 3 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 3: TRANSMISSION PHYSICS
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Droplets vs Airborne Aerosols</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: Compare the physical aerodynamics, spatial travel distance, settling velocity, and protective engineering controls required for large respiratory droplets vs microscopic airborne droplet nuclei.
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              Particles settle according to Stokes' law ($v \propto r^2$). Large droplets (>10 µm) fall within seconds near the source. Evaporated microscopic residues (<5 µm, droplet nuclei) have negligible settling velocity and follow airflow streamlines.
            </p>
          </div>

          <!-- Embedded Physics Comparison Table -->
          <div style="overflow-x:auto; margin-bottom:16px;">
            <table style="width:100%; border-collapse:collapse; font-size:13px; text-align:left;">
              <thead>
                <tr style="background:#0F766E; color:#ffffff;">
                  <th style="padding:10px 12px;">Parameter</th>
                  <th style="padding:10px 12px;">Large Respiratory Droplets</th>
                  <th style="padding:10px 12px;">Airborne Droplet Nuclei (Aerosols)</th>
                </tr>
              </thead>
              <tbody>
                <tr style="background:#F0FDFA; border-bottom:1px solid #CCFBF1;">
                  <td style="padding:10px 12px; font-weight:700; color:#0F766E;">Particle Diameter</td>
                  <td style="padding:10px 12px; color:#334155;">>5 – 10 µm (Heavy liquid droplets)</td>
                  <td style="padding:10px 12px; color:#334155;"><5 µm (Evaporated desiccated nuclei)</td>
                </tr>
                <tr style="background:#ffffff; border-bottom:1px solid #E2E8F0;">
                  <td style="padding:10px 12px; font-weight:700; color:#0F766E;">Aerodynamic Behavior</td>
                  <td style="padding:10px 12px; color:#334155;">Ballistic trajectory; falls rapidly under gravity</td>
                  <td style="padding:10px 12px; color:#334155;">Neutral buoyancy; drifts with indoor air currents</td>
                </tr>
                <tr style="background:#F0FDFA; border-bottom:1px solid #CCFBF1;">
                  <td style="padding:10px 12px; font-weight:700; color:#0F766E;">Spatial Travel Distance</td>
                  <td style="padding:10px 12px; color:#334155;">Short range (<1 to 2 meters)</td>
                  <td style="padding:10px 12px; color:#334155;">Long range (Across rooms, through ducts)</td>
                </tr>
                <tr style="background:#ffffff;">
                  <td style="padding:10px 12px; font-weight:700; color:#0F766E;">Primary Control Measure</td>
                  <td style="padding:10px 12px; color:#334155;">Physical distancing (2m), fluid-resistant masks</td>
                  <td style="padding:10px 12px; color:#334155;">Ventilation (ACH), HEPA filtration, N95 respirators</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Apply Stokes' Law: Settling velocity is proportional to the square of particle radius. A 50 µm droplet falls to the ground in ~5 seconds, whereas a 2 µm aerosol requires hours to settle.</p>
            <p><strong>Step 2:</strong> Analyze evaporation kinetics: Exhaled mucus droplets rapidly lose water in dry ambient air, shrinking into concentrated solid nuclei harboring viable viruses or *Mycobacterium tuberculosis* bacteria.</p>
            <p><strong>Step 3:</strong> Match engineering controls: For large droplets, 2-meter physical spacing and standard surgical masks provide physical impaction shielding. For aerosols, particles bypass loose mask gaps and remain suspended, requiring negative-pressure isolation and high air changes per hour (ACH).</p>
            <p><strong>Step 4:</strong> Conclude clinical infection control strategy.</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              Droplet transmission is localized and gravity-governed, mitigated by 2-meter spacing and barrier masks. Aerosol transmission is airborne and buoyant, requiring room-wide ventilation engineering and tight-fitting particulate respirators (N95).
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Assuming simple cloth masks block fine aerosols. While cloth masks reduce source exhalation velocity, microscopic aerosols easily penetrate porous cloth and require electrostatic meltblown polypropylene filter media (N95).
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> Airborne Infection Isolation Rooms (AIIR) in tuberculosis wards use negative air pressure relative to corridors so that contaminated air cannot leak into hospital hallways.
          </div>
        </div>

        <!-- WORKED EXAMPLE 4 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 4: EPIDEMIOLOGICAL MATHEMATICS
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Herd Immunity Threshold Calculation</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: A newly emergent respiratory virus has an estimated basic reproduction number $R_0 = 4.0$. Calculate the minimum population herd immunity threshold ($H$) required to halt transmission, and explain how this protects unimmunized individuals.
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              $R_0 = 4.0$. The herd immunity threshold equation is $H = 1 - \frac{1}{R_0}$. When the proportion of immune individuals $p \ge H$, the effective reproduction number $R_e = R_0 \cdot (1 - p) < 1.0$.
            </p>
          </div>

          <!-- Embedded Calculation Schematic -->
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px; margin-bottom:16px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase; display:block; margin-bottom:8px;">Mathematical Derivation:</strong>
            <div style="font-family:monospace; font-size:14px; color:#0F766E; line-height:1.8;">
              H = 1 - (1 / R₀)<br>
              H = 1 - (1 / 4.0) = 1 - 0.25 = 0.75 (75.0%)<br>
              If 75% are immune -> Each infected person encounters only: 4.0 x (1 - 0.75) = 1.0 susceptible contact.
            </div>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Define R0 meaning: An infected individual transmits the virus to an average of 4 susceptible people in a fully naive population ($R_0 = 4$).</p>
            <p><strong>Step 2:</strong> Substitute R0 into the threshold equation: $H = 1 - (1 / 4.0) = 0.75$. Thus, exactly 75% of the population must possess protective antibodies.</p>
            <p><strong>Step 3:</strong> Calculate the effective transmission dynamic: In a population where 75% are immune, out of the 4 contacts made by an infected person, 3 will be immune and will neutralize the virus without developing infection. Only 1 contact will be susceptible ($R_e = 1.0$). If immunization exceeds 75% (e.g. 80%), $R_e = 4 \times 0.20 = 0.8 < 1$, causing transmission chains to extinguish.</p>
            <p><strong>Step 4:</strong> Conclude the societal mechanism: Unimmunized individuals (e.g. infants, individuals with severe allergies to vaccine ingredients, or cancer patients undergoing immunosuppressive chemotherapy) are rarely exposed to the virus because chains of transmission cannot cross the immune population barrier.</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              The herd immunity threshold is **75.0%**. High community immunization builds an immunological "firewall" that protects medically vulnerable individuals who cannot be safely vaccinated themselves.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Assuming herd immunity means "nobody can ever get infected." An unvaccinated person exposed to a contagious traveler can still fall ill; herd immunity simply prevents sustained community epidemics.
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> Smallpox was completely eradicated globally in 1980 through targeted ring vaccination, which drove population immunity above the transmission threshold in endemic foci worldwide.
          </div>
        </div>
      </div>

      <!-- SECTION 6: GUIDED PRACTICE -->
      <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:24px; margin-bottom:28px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <span style="font-size:12px; color:#166534; background:#DCFCE7; border:1px solid #BBF7D0; padding:4px 12px; border-radius:999px; font-weight:800;">
            GUIDED PRACTICE CASE
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:700;">Progressive Hint System</span>
        </div>

        <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
          Practice Problem: Dengue vs Malaria Vector Control
        </h4>
        <p style="font-size:14px; color:#334155; line-height:1.7; margin:0 0 14px;">
          Both Dengue and Malaria are vector-borne diseases transmitted by mosquitoes (*Aedes aegypti* and *Anopheles stephensi*, respectively). However, nighttime bed nets are highly effective against Malaria but ineffective against Dengue. Explain this epidemiological discrepancy using mosquito biological behaviors.
        </p>

        <!-- Progressive Hints -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
          <button type="button" id="btn-m6-ch4-hint1" class="m6-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 1: Biting Diurnal Rhythm</button>
          <button type="button" id="btn-m6-ch4-hint2" class="m6-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 2: Breeding Micro-Habitats</button>
          <button type="button" id="btn-m6-ch4-hint-sol" class="m6-hint-btn" style="background:#12355B; color:#FFFFFF; border:none; border-radius:8px; padding:8px 16px; font-size:12.5px; font-weight:700; cursor:pointer;">Reveal Complete Solution</button>
        </div>

        <div id="m6-ch4-hint-panel" style="display:none; background:#F0FDFA; border:1.5px solid #0F766E; border-radius:10px; padding:16px; animation:fadeIn 0.2s ease;"></div>
      </div>

      <!-- SECTION 7: INTERACTIVE CHALLENGES -->
      <div style="margin-bottom:30px;">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          4. Interactive Transmission Challenges
        </h3>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:18px;">
          <!-- CHALLENGE 1 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 1</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Break the Transmission Chain</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              Which public health measure directly breaks the <strong>Portal of Exit</strong> for an airborne respiratory pathogen?
            </p>
            <div style="display:flex; flex-direction:column; gap:6px;">
              <button type="button" class="m6-ch4-c1-btn" data-ans="mask" style="background:#0F766E; color:#ffffff; border:none; border-radius:6px; padding:8px 10px; font-size:12px; font-weight:700; text-align:left; cursor:pointer;">
                Infected individuals wearing well-fitting masks to contain exhaled droplets at the source
              </button>
              <button type="button" class="m6-ch4-c1-btn" data-ans="water" style="background:#F8FAFC; border:1px solid #CBD5E1; color:#334155; border-radius:6px; padding:8px 10px; font-size:12px; font-weight:700; text-align:left; cursor:pointer;">
                Boiling municipal tap water before drinking
              </button>
            </div>
            <div id="m6-ch4-c1-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
          </div>

          <!-- CHALLENGE 2 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 2</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Herd Immunity Metric</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              If a pathogen has $R_0 = 10$, what percentage of the population must be immune to establish herd immunity?
            </p>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:6px;">
              <button type="button" class="m6-ch4-c2-btn" data-ans="50" style="background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; border-radius:6px; padding:8px; font-size:12px; font-weight:700; cursor:pointer;">50.0%</button>
              <button type="button" class="m6-ch4-c2-btn" data-ans="75" style="background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; border-radius:6px; padding:8px; font-size:12px; font-weight:700; cursor:pointer;">75.0%</button>
              <button type="button" class="m6-ch4-c2-btn" data-ans="90" style="background:#0F766E; color:#ffffff; border:none; border-radius:6px; padding:8px; font-size:12px; font-weight:700; cursor:pointer;">90.0% (1 - 1/10)</button>
              <button type="button" class="m6-ch4-c2-btn" data-ans="99" style="background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; border-radius:6px; padding:8px; font-size:12px; font-weight:700; cursor:pointer;">99.0%</button>
            </div>
            <div id="m6-ch4-c2-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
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
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">Knowledge Check: Infection & Prevention</h3>
          </div>
          <span style="font-size:12px; color:#64748B; font-weight:700;">4 High-Yield MCQs</span>
        </div>

        <form id="m6-ch4-quiz-form">
          <!-- Q1 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 1 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              What occurs when any single link within the six-stage chain of infection is successfully disrupted?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch4_q1" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. The pathogen transforms into a beneficial plant enzyme within seconds.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch4_q1" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. The infection accelerates because all other five links compensate automatically.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch4_q1" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Transmission is terminated because infectious disease spread requires an unbroken chain of all six links.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch4_q1" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. The human host loses all red blood cell production permanently.</span>
              </label>
            </div>
            <div id="m6-ch4-q1-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q2 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 2 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              What physical aerodynamic difference distinguishes large respiratory droplets from airborne droplet nuclei (aerosols)?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch4_q2" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Droplets are large liquid particles that settle quickly within short distances, whereas aerosols are microscopic droplet nuclei that remain suspended in air currents over longer distances.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch4_q2" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Droplets are solid metal particles, while aerosols are purely electrical currents.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch4_q2" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Droplets only travel through underground pipes; aerosols only travel through satellite waves.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch4_q2" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. There is zero physical or aerodynamic difference between droplet and airborne spread.</span>
              </label>
            </div>
            <div id="m6-ch4-q2-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q3 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 3 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              Decontaminating shared clinical equipment and high-touch surfaces breaks which link in the chain of infection?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch4_q3" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. It permanently changes the genetic code of the susceptible host.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch4_q3" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. It breaks the indirect vehicle/fomite mode of transmission, preventing microbial transfer to hosts.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch4_q3" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. It eliminates the pathogen's natural animal reservoir in wild forests.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch4_q3" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. It increases viral mutation rates to produce harmless variants.</span>
              </label>
            </div>
            <div id="m6-ch4-q3-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q4 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:20px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 4 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              What is the epidemiological mechanism by which herd immunity protects unvaccinated individuals in a population?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch4_q4" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Vaccinated individuals exhale chemical antibiotics that cure nearby people through breathing.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch4_q4" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Pathogens voluntarily leave the country when population density rises.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch4_q4" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Unvaccinated individuals automatically absorb memory B cells through drinking water.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch4_q4" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. When a critical proportion of the population is immune, transmission chains cannot sustain (R_eff < 1), shielding susceptible people from exposure.</span>
              </label>
            </div>
            <div id="m6-ch4-q4-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
            <button type="button" id="btn-submit-m6-ch4-quiz" class="btn-submit-m6-quiz" data-ch="4" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 28px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
              Submit Chapter 4 Assessment
            </button>
            <div id="m6-ch4-quiz-score-badge" style="display:none; font-size:14px; font-weight:800; padding:6px 16px; border-radius:999px;"></div>
          </div>
        </form>
      </div>

      <!-- SECTION 9: SUMMARY & COMPLETION -->
      <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:16px; padding:26px; margin-bottom:30px;">
        <h4 style="font-size:18px; color:#0F766E; margin:0 0 10px;">Chapter 4 Summary: What You Can Now Explain</h4>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; margin-bottom:18px;">
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Identify and break the 6 links in the chain of infection.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Differentiate large droplet spray from airborne aerosol droplet nuclei.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Calculate the herd immunity threshold using the basic reproduction number (R0).
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Explain how hygiene and engineering controls interrupt disease transmission.
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <span style="font-size:13px; color:#115E59; font-weight:700;">Complete Chapter 4 to record verified progress in your student profile:</span>
          <button type="button" id="btn-complete-neet-m6-ch4" class="btn-complete-neet-m6-ch" data-ch="4" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
            Complete Chapter 4 & Return to Overview
          </button>
        </div>
      </div>

    </div>
  `;
};


// ================= SECTION 6: CHAPTER 5 TEXTBOOK & EXAMPLES ================


window.renderNEETM6Chapter5 = function() {
  return `
    <div class="neet-chapter-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 20px;">
      
      <!-- HERO HEADER -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 50%, #12355B 100%); border-radius:20px; padding:36px 32px; color:#ffffff; margin-bottom:30px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:5px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.5px; margin-bottom:12px;">
          <span>MODULE 6 • CHAPTER 5</span>
        </div>
        <h1 style="font-size:30px; font-weight:900; margin:0 0 10px; line-height:1.25; color:#FFFFFF !important;">
          MEDICAL DIAGNOSIS: FROM SYMPTOMS TO SCIENTIFIC EVIDENCE
        </h1>
        <p style="font-size:15.5px; line-height:1.7; max-width:820px; margin:0; opacity:0.95; color:#E8F7F3;">
          How do clinicians convert subjective patient complaints into objective biological proof? Master the clinical diagnostic algorithm, differentiate physical signs from subjective symptoms, analyze the 2x2 contingency matrix of sensitivity and specificity, understand population screening versus confirmatory testing, and triangulate evidence for definitive diagnosis.
        </p>
      </div>

      <!-- SECTION 1: THE CLINICAL DIAGNOSTIC METHOD -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 12px;">
          1. The Clinical Diagnostic Process: Scientific Deduction
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
          Medical diagnosis is a structured process of scientific deduction. Rather than guessing, a clinician formulates and tests hypotheses using sequential layers of evidence:
        </p>

        <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:12px; margin-bottom:16px;">
          <div style="background:#F0FDFA; border-top:3px solid #0F766E; border-radius:8px; padding:14px;">
            <span style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase;">Phase 1</span>
            <strong style="display:block; color:#12355B; font-size:14px; margin:4px 0 6px;">Clinical History</strong>
            <p style="font-size:12.5px; color:#475569; line-height:1.5; margin:0;">
              Chief complaint, chronology of onset, past medical history, family pedigree, occupational exposures, and lifestyle factors.
            </p>
          </div>

          <div style="background:#F0FDFA; border-top:3px solid #0F766E; border-radius:8px; padding:14px;">
            <span style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase;">Phase 2</span>
            <strong style="display:block; color:#12355B; font-size:14px; margin:4px 0 6px;">Physical Examination</strong>
            <p style="font-size:12.5px; color:#475569; line-height:1.5; margin:0;">
              Objective bedside evaluation: inspection, palpation, percussion, auscultation, and standardized vital signs.
            </p>
          </div>

          <div style="background:#F0FDFA; border-top:3px solid #0F766E; border-radius:8px; padding:14px;">
            <span style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase;">Phase 3</span>
            <strong style="display:block; color:#12355B; font-size:14px; margin:4px 0 6px;">Differential Diagnosis</strong>
            <p style="font-size:12.5px; color:#475569; line-height:1.5; margin:0;">
              A prioritized list of candidate pathophysiological conditions ranked by biological plausibility and clinical urgency.
            </p>
          </div>

          <div style="background:#F0FDFA; border-top:3px solid #0F766E; border-radius:8px; padding:14px;">
            <span style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase;">Phase 4</span>
            <strong style="display:block; color:#12355B; font-size:14px; margin:4px 0 6px;">Targeted Diagnostics</strong>
            <p style="font-size:12.5px; color:#475569; line-height:1.5; margin:0;">
              Laboratory biochemistry, hematology, microbiology, medical imaging, and histopathology to verify or eliminate hypotheses.
            </p>
          </div>
        </div>

        <p style="font-size:14px; line-height:1.7; color:#334155; margin:0;">
          A key principle of modern medicine is that diagnostic investigations must be <em>hypothesis-driven</em>. Ordering indiscriminate batteries of laboratory tests without clear clinical questions generates false positives, unneeded patient anxiety, and unnecessary financial costs.
        </p>
      </div>

      <!-- SECTION 2: OBJECTIVE SIGNS VS SUBJECTIVE SYMPTOMS -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          2. Objective Signs vs. Subjective Symptoms: The Core Distinction
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
          The foundation of clinical data collection rests on distinguishing between what the patient experiences subjectively and what the clinician detects and measures objectively.
        </p>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px; margin-bottom:18px;">
          <!-- SYMPTOMS -->
          <div style="background:#F8FAFC; border-left:4px solid #F59E0B; border-radius:0 10px 10px 0; padding:18px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <strong style="color:#B45309; font-size:15px; text-transform:uppercase;">Subjective Symptoms</strong>
              <span style="font-size:11.5px; background:#FEF3C7; color:#92400E; font-weight:800; padding:2px 8px; border-radius:4px;">Patient Reported</span>
            </div>
            <p style="font-size:13.5px; color:#334155; line-height:1.6; margin:0 0 10px;">
              Internal perceptions, sensations, or functional disturbances felt exclusively by the individual. They cannot be directly measured or verified with an external physical instrument.
            </p>
            <div style="font-size:12.5px; color:#475569; line-height:1.6;">
              <strong>Clinical Examples:</strong> Nausea, fatigue, throbbing headache, muscle ache (myalgia), dizziness (vertigo), shortness of breath (dyspnea), anxiety, or numbness.
            </div>
          </div>

          <!-- SIGNS -->
          <div style="background:#F8FAFC; border-left:4px solid #0F766E; border-radius:0 10px 10px 0; padding:18px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <strong style="color:#0F766E; font-size:15px; text-transform:uppercase;">Objective Signs</strong>
              <span style="font-size:11.5px; background:#CCFBF1; color:#0F766E; font-weight:800; padding:2px 8px; border-radius:4px;">Clinician Observed</span>
            </div>
            <p style="font-size:13.5px; color:#334155; line-height:1.6; margin:0 0 10px;">
              Physical, quantifiable biological manifestations detected, measured, or confirmed by a healthcare professional using physical senses or calibrated diagnostic instruments.
            </p>
            <div style="font-size:12.5px; color:#475569; line-height:1.6;">
              <strong>Clinical Examples:</strong> Core body temperature 39.1°C (thermometer), arterial blood pressure 160/100 mmHg, heart murmur on auscultation, localized skin rash, jaundice, or leg edema.
            </div>
          </div>
        </div>

        <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:14px 18px;">
          <strong style="color:#0F766E; font-size:13.5px;">Clinical Synthesis:</strong>
          <span style="font-size:13.5px; color:#334155; margin-left:6px; line-height:1.6;">
            A symptom prompts the patient to seek healthcare (e.g. "My chest hurts"); the clinician's objective examination discovers the physical sign (e.g. ST-segment elevation on a 12-lead ECG, elevated cardiac troponin I in blood plasma) that confirms myocardial infarction.
          </span>
        </div>
      </div>

      <!-- SECTION 3: THE 2x2 CONTINGENCY MATRIX & SENSITIVITY VS SPECIFICITY -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          3. Diagnostic Accuracy: The 2x2 Contingency Matrix
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
          Every diagnostic test—whether a rapid lateral-flow antigen cassette, an RT-PCR assay, or an ultrasound scan—is evaluated by comparing its results against an established gold standard reference method. This comparison generates a fundamental 2x2 contingency matrix:
        </p>

        <!-- 2x2 TABLE -->
        <div style="overflow-x:auto; margin-bottom:18px;">
          <table style="width:100%; border-collapse:collapse; font-size:13.5px; text-align:center;">
            <thead>
              <tr style="background:#0F766E; color:#ffffff;">
                <th style="padding:12px; border:1px solid #0D9488;">Test Result</th>
                <th style="padding:12px; border:1px solid #0D9488;">Disease Truly PRESENT (D+)</th>
                <th style="padding:12px; border:1px solid #0D9488;">Disease Truly ABSENT (D-)</th>
                <th style="padding:12px; border:1px solid #0D9488;">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="padding:12px; font-weight:800; background:#F8FAFC; border:1px solid #CBD5E1; color:#0F766E;">Test POSITIVE (T+)</td>
                <td style="padding:12px; background:#F0FDF4; border:1px solid #CBD5E1; color:#166534;">
                  <strong>True Positive (TP)</strong><br>
                  <span style="font-size:12px; color:#475569;">Sick person correctly detected</span>
                </td>
                <td style="padding:12px; background:#FEF2F2; border:1px solid #CBD5E1; color:#991B1B;">
                  <strong>False Positive (FP)</strong><br>
                  <span style="font-size:12px; color:#475569;">Healthy person falsely flagged (Type I error)</span>
                </td>
                <td style="padding:12px; background:#F8FAFC; border:1px solid #CBD5E1; font-weight:700;">Total Positive Tests (TP + FP)</td>
              </tr>
              <tr>
                <td style="padding:12px; font-weight:800; background:#F8FAFC; border:1px solid #CBD5E1; color:#0F766E;">Test NEGATIVE (T-)</td>
                <td style="padding:12px; background:#FEF2F2; border:1px solid #CBD5E1; color:#991B1B;">
                  <strong>False Negative (FN)</strong><br>
                  <span style="font-size:12px; color:#475569;">Sick person missed (Type II error)</span>
                </td>
                <td style="padding:12px; background:#F0FDF4; border:1px solid #CBD5E1; color:#166534;">
                  <strong>True Negative (TN)</strong><br>
                  <span style="font-size:12px; color:#475569;">Healthy person correctly cleared</span>
                </td>
                <td style="padding:12px; background:#F8FAFC; border:1px solid #CBD5E1; font-weight:700;">Total Negative Tests (FN + TN)</td>
              </tr>
              <tr style="background:#F1F5F9; font-weight:800;">
                <td style="padding:12px; border:1px solid #CBD5E1;">Total</td>
                <td style="padding:12px; border:1px solid #CBD5E1; color:#0F766E;">All Diseased (TP + FN)</td>
                <td style="padding:12px; border:1px solid #CBD5E1; color:#0F766E;">All Healthy (FP + TN)</td>
                <td style="padding:12px; border:1px solid #CBD5E1;">Grand Total (N)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- MATHEMATICAL DEFINITIONS -->
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px;">
          <div style="background:#F0FDFA; border:1.5px solid #0F766E; border-radius:10px; padding:16px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <strong style="color:#0F766E; font-size:15px;">Diagnostic Sensitivity</strong>
              <span style="font-size:12px; color:#0F766E; font-weight:800;">True Positive Rate</span>
            </div>
            <div style="font-family:monospace; font-size:14px; color:#115E59; background:#ffffff; padding:6px 10px; border-radius:6px; border:1px solid #CCFBF1; margin-bottom:8px;">
              Sensitivity = TP / (TP + FN)
            </div>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:0;">
              The probability that the test will be positive given that the patient truly has the disease. A test with 98% sensitivity misses only 2% of truly diseased individuals. 
              <strong>Clinical mnemonic: SnNOut</strong> (A test with high <strong>S</strong>e<strong>n</strong>sitivity, when <strong>N</strong>egative, rules <strong>Out</strong> disease).
            </p>
          </div>

          <div style="background:#F0FDFA; border:1.5px solid #0F766E; border-radius:10px; padding:16px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <strong style="color:#0F766E; font-size:15px;">Diagnostic Specificity</strong>
              <span style="font-size:12px; color:#0F766E; font-weight:800;">True Negative Rate</span>
            </div>
            <div style="font-family:monospace; font-size:14px; color:#115E59; background:#ffffff; padding:6px 10px; border-radius:6px; border:1px solid #CCFBF1; margin-bottom:8px;">
              Specificity = TN / (TN + FP)
            </div>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:0;">
              The probability that the test will be negative given that the patient truly does not have the disease. A test with 99% specificity falsely flags only 1% of healthy individuals. 
              <strong>Clinical mnemonic: SpPIn</strong> (A test with high <strong>Sp</strong>ecificity, when <strong>P</strong>ositive, rules <strong>In</strong> disease).
            </p>
          </div>
        </div>
      </div>

      <!-- SECTION 4: SCREENING VS DIAGNOSTIC TESTING & PREVALENCE PARADOX -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          4. Population Screening vs. Diagnostic Confirmation
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
          Public health and clinical medicine deploy tests under two distinct strategic paradigms:
        </p>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px; margin-bottom:18px;">
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:16px;">
            <strong style="color:#0F766E; font-size:14px; text-transform:uppercase;">Screening Tests</strong>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:8px 0 0;">
              • <strong>Target Population:</strong> Asymptomatic, apparently healthy individuals.<br>
              • <strong>Primary Goal:</strong> Early detection of subclinical pathology before irreversible organ damage occurs.<br>
              • <strong>Required Metric:</strong> <strong>High Sensitivity</strong> (minimizing false negatives; we cannot afford to miss cases).<br>
              • <strong>Examples:</strong> Newborn phenylketonuria heel-prick, Pap smear for cervical dysplasia, mammography, blood pressure checks.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:16px;">
            <strong style="color:#0F766E; font-size:14px; text-transform:uppercase;">Diagnostic Tests</strong>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:8px 0 0;">
              • <strong>Target Population:</strong> Symptomatic patients or those with positive screening findings.<br>
              • <strong>Primary Goal:</strong> Definitive confirmation or refutation of a specific clinical disease hypothesis.<br>
              • <strong>Required Metric:</strong> <strong>High Specificity</strong> (minimizing false positives; we must avoid harmful misdirected therapy).<br>
              • <strong>Examples:</strong> Tissue biopsy for cancer histopathology, coronary angiography, bacterial blood cultures.
            </p>
          </div>
        </div>

        <div style="background:#FEF3C7; border-left:4px solid #F59E0B; border-radius:0 8px 8px 0; padding:14px 18px;">
          <strong style="color:#92400E; font-size:13.5px;">The Low-Prevalence False Positive Paradox:</strong>
          <p style="font-size:13px; color:#78350F; line-height:1.6; margin:4px 0 0;">
            When a screening test is applied across a general population where true disease prevalence is very low (e.g. 1 in 1,000), even a test with an impressive 99% specificity will generate approximately 10 false positive results for every 1 true positive case. Therefore, a positive screening test is <em>never</em> a final diagnosis—it mandates a high-specificity confirmatory workup.
          </p>
        </div>
      </div>

      <!-- SECTION 5: INTERACTIVE VISUALIZER — DIAGNOSTIC REASONING SIMULATOR -->
      <div class="neet-card-standard" style="background:#ffffff; border:1.5px solid #0F766E; border-radius:16px; padding:26px; margin-bottom:30px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <div>
            <span style="font-size:12px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:4px 12px; border-radius:999px; font-weight:800;">
              INTERACTIVE CLINICAL LAB
            </span>
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">
              Diagnostic Reasoning Simulator: Evidence Synthesis
            </h3>
          </div>
          <span style="font-size:12px; color:#64748B; font-weight:700;">Triangulate 4 Clinical Findings</span>
        </div>

        <p style="font-size:14px; line-height:1.7; color:#334155; margin:0 0 16px;">
          A 22-year-old student presents with progressive fatigue, exertional shortness of breath, and pale palpebral conjunctiva. Select diagnostic evidence sources below to evaluate their clinical utility, specific findings, and diagnostic limitations:
        </p>

        <!-- Container for simulation -->
        <div id="m6-diag-sim-container" style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:12px; padding:20px;">
          <canvas id="m6-ch5-diag-canvas" width="800" height="260" style="width:100%; height:260px; display:block; border-radius:12px; margin-bottom:16px; background:#050B14; box-shadow:0 6px 18px rgba(15,118,110,0.15);"></canvas>
        </div>
      </div>

      <!-- SECTION 6: FOUR DETAILED WORKED EXAMPLES -->
      <div style="margin-bottom:30px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <h3 style="color:#0F766E; font-size:22px; margin:0;">
            Worked Clinical Examples (NEET Foundation Standard)
          </h3>
          <span style="font-size:12px; background:#CCFBF1; color:#0F766E; font-weight:800; padding:4px 10px; border-radius:999px;">
            4 Comprehensive Cases
          </span>
        </div>

        <!-- WORKED EXAMPLE 1 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 1: DATA CATEGORIZATION
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Objective Signs vs Subjective Symptoms</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: A 17-year-old patient arrives at the emergency department with acute right lower quadrant abdominal pain. The triage nurse records: (1) Patient reports severe nausea and dull aching pain around the umbilicus; (2) Digital thermometer measures core temperature of 38.6°C; (3) Palpation reveals sharp localized tenderness with voluntary muscular guarding at McBurney’s point; (4) Patient states they feel chilled and dizzy. Classify each of these four findings as an objective sign or a subjective symptom with scientific justification.
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              A subjective symptom is an internal sensation experienced and verbalized by the patient that cannot be verified by external instrumentation. An objective sign is a measurable, physical manifestation directly evaluated, quantified, or elicited by a clinician.
            </p>
          </div>

          <!-- Embedded Visual Schematic -->
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px; margin-bottom:16px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase; display:block; margin-bottom:10px;">Clinical Evidence Classification Matrix:</strong>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
              <div style="background:#ffffff; border:1px solid #F59E0B; border-radius:8px; padding:10px;">
                <div style="font-size:12px; font-weight:800; color:#B45309; margin-bottom:4px;">SUBJECTIVE SYMPTOMS</div>
                <ul style="font-size:12.5px; color:#334155; margin:0; padding-left:18px; line-height:1.6;">
                  <li>Report of periumbilical aching pain</li>
                  <li>Sensation of nausea and anorexia</li>
                  <li>Subjective feeling of chills and dizziness</li>
                </ul>
              </div>
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:10px;">
                <div style="font-size:12px; font-weight:800; color:#0F766E; margin-bottom:4px;">OBJECTIVE SIGNS</div>
                <ul style="font-size:12.5px; color:#334155; margin:0; padding-left:18px; line-height:1.6;">
                  <li>Pyrexia (38.6°C measured by thermometer)</li>
                  <li>Point tenderness at McBurney's landmark</li>
                  <li>Involuntary muscular guarding on palpation</li>
                </ul>
              </div>
            </div>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Evaluate Finding 1 (nausea and periumbilical pain): Nausea and pain are internal sensory experiences communicated by the patient. An observer cannot calibrate a meter to measure how nauseated a patient feels. Therefore, Finding 1 is a <strong>symptom</strong>.</p>
            <p><strong>Step 2:</strong> Evaluate Finding 2 (38.6°C core temperature): Core body temperature is an objective, reproducible biophysical parameter measured with a calibrated thermometer. An observer independent of the patient can verify the value. Therefore, Finding 2 is a <strong>sign</strong> (pyrexia).</p>
            <p><strong>Step 3:</strong> Evaluate Finding 3 (McBurney’s point tenderness and muscular guarding): The physician physically palpates the right lower quadrant, observing reflexive involuntary abdominal wall muscle contraction (guarding) and localized anatomical tenderness. Therefore, Finding 3 is an elicited physical <strong>sign</strong>.</p>
            <p><strong>Step 4:</strong> Evaluate Finding 4 (feeling chilled and dizzy): Lightheadedness and sensation of feeling cold are self-reported patient impressions. Unless corroborated by an objective instrument (e.g. measuring orthostatic blood pressure for postural hypotension), they remain <strong>symptoms</strong>.</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              Findings (1) and (4) are subjective symptoms reported by the patient. Findings (2) and (3) are objective clinical signs verified through clinical instruments and physical examination maneuvers.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Calling fever a "symptom" when measured with a thermometer. While "feeling hot" is a symptom, a recorded temperature reading is an objective sign.
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> In acute appendicitis scoring systems (e.g. Alvarado Score), symptoms (migratory pain, anorexia, nausea) and signs (right lower quadrant tenderness, fever, leukocytosis) are assigned specific numerical points to guide ultrasound imaging vs urgent surgical intervention.
          </div>
        </div>

        <!-- WORKED EXAMPLE 2 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 2: STRATEGIC DIAGNOSTICS
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Screening vs Confirmatory Workflow</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: A regional public health institute initiates a national program to eliminate human immunodeficiency virus (HIV) transmission. Why does the clinical protocol strictly mandate a two-stage testing strategy—starting with a high-sensitivity rapid ELISA/antigen screening test, followed by a high-specificity Western blot or Nucleic Acid Amplification Test (NAAT)—rather than relying on either test alone?
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              Screening tests must minimize false negatives (high sensitivity, $Sn \approx 99.8\%$). Confirmatory tests must minimize false positives (high specificity, $Sp \approx 99.9\%$). High specificity tests are typically more labor-intensive and expensive.
            </p>
          </div>

          <!-- Embedded SVG Flowchart -->
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px; margin-bottom:16px; text-align:center;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase; display:block; margin-bottom:8px;">Two-Tier Diagnostic Algorithm:</strong>
            <div style="display:flex; align-items:center; justify-content:center; gap:8px; flex-wrap:wrap; font-size:12px; font-weight:700;">
              <div style="background:#ffffff; border:1.5px solid #0F766E; border-radius:8px; padding:8px 12px; color:#0F766E;">
                STAGE 1: Rapid Screening (ELISA)<br>
                <span style="font-size:11px; font-weight:400; color:#475569;">High Sensitivity (99.8%) • Catches all cases</span>
              </div>
              <span style="font-size:16px; color:#0F766E;">-> IF POSITIVE -></span>
              <div style="background:#ffffff; border:1.5px solid #12355B; border-radius:8px; padding:8px 12px; color:#12355B;">
                STAGE 2: Confirmatory Assay (NAAT)<br>
                <span style="font-size:11px; font-weight:400; color:#475569;">High Specificity (99.9%) • Rules out FP</span>
              </div>
              <span style="font-size:16px; color:#16A34A;">-></span>
              <div style="background:#DCFCE7; border:1.5px solid #16A34A; border-radius:8px; padding:8px 12px; color:#166534;">
                DEFINITIVE DIAGNOSIS<br>
                <span style="font-size:11px; font-weight:400; color:#166534;">Lifelong Therapy Initiated</span>
              </div>
            </div>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Analyze Stage 1 purpose: In a population screening setting, missing an infected person (a false negative) carries devastating public health consequences (continued transmission, delayed antiretroviral therapy). Therefore, Stage 1 uses a test with maximum sensitivity ($>99.8\%$) to rule out negative individuals with high certainty.</p>
            <p><strong>Step 2:</strong> Identify the limitation of Stage 1: In a low-prevalence general population, high sensitivity is accompanied by a slight rate of false positives ($FP = 1 - Specificity$). If false positives are treated as final diagnoses, healthy patients would experience severe psychological distress and potentially receive unnecessary medication.</p>
            <p><strong>Step 3:</strong> Analyze Stage 2 purpose: The confirmatory test targets only those samples that tested positive in Stage 1. By deploying a method with virtually 100% specificity (direct molecular viral RNA detection via RT-PCR/NAAT), false positives from Stage 1 are rapidly identified and discarded.</p>
            <p><strong>Step 4:</strong> Conclude cost-benefit efficiency: Deploying expensive molecular NAAT tests on millions of healthy citizens upfront would be economically unsustainable. The two-stage protocol optimizes both clinical safety and health system resources.</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              A two-stage testing workflow leverages high sensitivity in the first stage to avoid missing true cases (eliminating false negatives), followed by high specificity in the second stage to confirm true disease (eliminating false positives), ensuring 100% diagnostic accuracy prior to initiating treatment.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Assuming that a positive rapid screening test is sufficient to start lifelong pharmacological therapy without confirmatory secondary testing.
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> National blood bank donation centers screen every donated unit with high-sensitivity enzyme immunoassays, immediately discarding any reactive unit and sending samples for confirmatory nucleic acid testing before notifying the donor.
          </div>
        </div>

        <!-- WORKED EXAMPLE 3 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 3: MATHEMATICAL EPIDEMIOLOGY
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">False Positives & Positive Predictive Value</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: A medical screening test with 95.0% sensitivity and 95.0% specificity is deployed across a community of 10,000 individuals. The true prevalence of the disease in this community is 1.0% (100 per 10,000). Construct the full 2x2 contingency matrix, determine the total number of positive test results, and calculate the Positive Predictive Value (PPV)—the probability that an individual with a positive test truly has the disease.
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              $N = 10,000$. True Disease Prevalence $= 1.0\% \implies 100$ diseased ($D+$) and $9,900$ healthy ($D-$). Sensitivity $= 95.0\%$. Specificity $= 95.0\%$. $PPV = \frac{TP}{TP + FP}$.
            </p>
          </div>

          <!-- Embedded 2x2 Matrix Calculation -->
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px; margin-bottom:16px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase; display:block; margin-bottom:8px;">Contingency Matrix Population Derivation:</strong>
            <div style="font-family:monospace; font-size:13.5px; color:#0F766E; line-height:1.8;">
              • Diseased Population (D+): 1% of 10,000 = 100 patients<br>
              &nbsp;&nbsp;- True Positives (TP): 95% of 100 = 95 patients<br>
              &nbsp;&nbsp;- False Negatives (FN): 5% of 100 = 5 patients missed<br>
              • Healthy Population (D-): 99% of 10,000 = 9,900 people<br>
              &nbsp;&nbsp;- True Negatives (TN): 95% of 9,900 = 9,405 people<br>
              &nbsp;&nbsp;- False Positives (FP): 5% of 9,900 = 495 people falsely flagged<br>
              • Total Positive Tests: TP + FP = 95 + 495 = 590 positive tests
            </div>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Calculate True Positives: Of the 100 individuals who truly harbor the pathogen, 95% test positive: $TP = 100 \times 0.95 = 95$.</p>
            <p><strong>Step 2:</strong> Calculate False Positives: Of the 9,900 completely healthy individuals, 5% test falsely positive ($1 - Specificity = 0.05$): $FP = 9,900 \times 0.05 = 495$.</p>
            <p><strong>Step 3:</strong> Calculate total positive results: $Total\ Positive\ Tests = TP + FP = 95 + 495 = 590$. Notice that false positives (495) outnumber true positives (95) by more than 5 to 1!</p>
            <p><strong>Step 4:</strong> Calculate the Positive Predictive Value:
              $$PPV = \frac{TP}{TP + FP} = \frac{95}{95 + 495} = \frac{95}{590} \approx 0.1610\ (16.1\%)$$
            </p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              The total positive tests equal **590**, and the Positive Predictive Value is only **16.1%**. Despite a 95% accurate test, if an individual tests positive, there is only a 16.1% mathematical chance that they actually have the condition.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Confusing sensitivity with positive predictive value. Students frequently assume that if a test is "95% sensitive", a positive result means the patient has a 95% chance of being sick. In low prevalence, PPV is governed heavily by disease prevalence.
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> This exact mathematical phenomenon is why medical guidelines do not recommend whole-body CT scans for asymptomatic young people; the astronomical rate of incidental false-positive findings leads to unneeded, risky invasive biopsies.
          </div>
        </div>

        <!-- WORKED EXAMPLE 4 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 4: CLINICAL SYNTHESIS
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Multivariable Evidence Triangulation</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: A 45-year-old patient presents with 3 months of chronic lethargy and brittle fingernails. Laboratory CBC reveals Hemoglobin = 8.8 g/dL (reference: 13.0–17.0 g/dL) and Mean Corpuscular Volume (MCV) = 68 fL (reference: 80–100 fL). How does a physician triangulate physical exam findings, hematological parameters, and biochemical serum ferritin assays to establish a definitive diagnosis of Iron Deficiency Anemia while ruling out Thalassemia Minor?
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              Low Hemoglobin defines anemia. MCV < 80 fL indicates microcytic erythrocytes. Both Iron Deficiency Anemia (IDA) and Thalassemia Minor produce microcytic hypochromic red cells. Serum ferritin reflects total body reticuloendothelial iron stores.
            </p>
          </div>

          <!-- Embedded Comparison Table -->
          <div style="overflow-x:auto; margin-bottom:16px;">
            <table style="width:100%; border-collapse:collapse; font-size:13px; text-align:left;">
              <thead>
                <tr style="background:#0F766E; color:#ffffff;">
                  <th style="padding:10px 12px;">Diagnostic Parameter</th>
                  <th style="padding:10px 12px;">Iron Deficiency Anemia (IDA)</th>
                  <th style="padding:10px 12px;">Thalassemia Minor (Trait)</th>
                </tr>
              </thead>
              <tbody>
                <tr style="background:#F0FDFA; border-bottom:1px solid #CCFBF1;">
                  <td style="padding:10px 12px; font-weight:700; color:#0F766E;">Serum Ferritin</td>
                  <td style="padding:10px 12px; color:#DC2626; font-weight:700;">Severely Depleted (<15 ng/mL)</td>
                  <td style="padding:10px 12px; color:#166534;">Normal or Elevated (>50 ng/mL)</td>
                </tr>
                <tr style="background:#ffffff; border-bottom:1px solid #E2E8F0;">
                  <td style="padding:10px 12px; font-weight:700; color:#0F766E;">Red Cell Count (RBC)</td>
                  <td style="padding:10px 12px; color:#334155;">Decreased (<4.0 million/µL)</td>
                  <td style="padding:10px 12px; color:#334155;">Elevated (>5.0 million/µL; microcytosis with erythrocytosis)</td>
                </tr>
                <tr style="background:#F0FDFA; border-bottom:1px solid #CCFBF1;">
                  <td style="padding:10px 12px; font-weight:700; color:#0F766E;">Hemoglobin Electrophoresis</td>
                  <td style="padding:10px 12px; color:#334155;">Normal Adult HbA distribution</td>
                  <td style="padding:10px 12px; color:#334155;">Elevated HbA2 (>3.5%)</td>
                </tr>
                <tr style="background:#ffffff;">
                  <td style="padding:10px 12px; font-weight:700; color:#0F766E;">Clinical Response to Iron</td>
                  <td style="padding:10px 12px; color:#166534; font-weight:700;">Rapid reticulocyte response & Hb recovery</td>
                  <td style="padding:10px 12px; color:#DC2626; font-weight:700;">No improvement; risk of systemic iron overload!</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Confirm anemia and morphology: Hb = 8.8 g/dL confirms moderate anemia. MCV = 68 fL categorizes the anemia as microcytic (under-sized cells lacking adequate hemoglobin filling).</p>
            <p><strong>Step 2:</strong> Generate differential hypotheses: The top two biological differentials for microcytic anemia are acquired iron deficiency (depleted substrate for heme synthesis) and congenital thalassemia (genetic impairment of globin chain synthesis).</p>
            <p><strong>Step 3:</strong> Deploy high-specificity biochemical assays: A serum ferritin assay measures stored iron. If ferritin is <12 ng/mL, total body iron stores are exhausted, confirming Iron Deficiency Anemia with >98% specificity. If ferritin is normal and red blood cell count is disproportionately high, hemoglobin electrophoresis is performed to quantify HbA2 for Thalassemia Minor.</p>
            <p><strong>Step 4:</strong> Investigate underlying etiology: Establishing "Iron Deficiency" is not the end of diagnosis. In a 45-year-old adult, the clinician must investigate <em>why</em> iron was lost (e.g. occult gastrointestinal bleeding from a peptic ulcer or colonic lesion via colonoscopy/endoscopy).</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              Triangulating CBC morphology (microcytic hypochromic) with a low serum ferritin assay definitively establishes Iron Deficiency Anemia and rules out Thalassemia Minor, protecting the patient from dangerous misdiagnosis and iron toxicity.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Prescribing oral iron supplements to anyone with a low hemoglobin without checking serum ferritin or iron indices. In Thalassemia Minor patients, extra iron cannot be utilized and builds up toxic organ deposits (hemochromatosis).
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> Diagnostic triangulation prevents therapeutic errors: treating the root cause (e.g. diagnosing a bleeding colonic polyp early) saves lives before malignant transformation.
          </div>
        </div>
      </div>

      <!-- SECTION 7: GUIDED PRACTICE WITH PROGRESSIVE HINTS -->
      <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:24px; margin-bottom:28px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <span style="font-size:12px; color:#166534; background:#DCFCE7; border:1px solid #BBF7D0; padding:4px 12px; border-radius:999px; font-weight:800;">
            GUIDED PRACTICE CASE
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:700;">Progressive Hint System</span>
        </div>

        <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
          Practice Problem: Diagnostic Performance of a Rapid Antigen Test
        </h4>
        <p style="font-size:14px; color:#334155; line-height:1.7; margin:0 0 14px;">
          A clinical trial tests a rapid lateral-flow antigen test on 200 patients confirmed to have influenza by reference RT-PCR (D+) and 300 healthy uninfected controls (D-). The rapid test correctly identifies 160 influenza patients and correctly clears 285 healthy controls. Calculate the test's Sensitivity and Specificity.
        </p>

        <!-- Progressive Hints -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
          <button type="button" id="btn-m6-ch5-hint1" class="m6-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 1: Map the Numbers to Matrix</button>
          <button type="button" id="btn-m6-ch5-hint2" class="m6-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 2: Formulas for Sn and Sp</button>
          <button type="button" id="btn-m6-ch5-hint-sol" class="m6-hint-btn" style="background:#12355B; color:#FFFFFF; border:none; border-radius:8px; padding:8px 16px; font-size:12.5px; font-weight:700; cursor:pointer;">Reveal Complete Solution</button>
        </div>

        <div id="m6-ch5-hint-panel" style="display:none; background:#F0FDFA; border:1.5px solid #0F766E; border-radius:10px; padding:16px; animation:fadeIn 0.2s ease;"></div>
      </div>

      <!-- SECTION 8: INTERACTIVE CHALLENGES -->
      <div style="margin-bottom:30px;">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          5. Interactive Diagnostic Challenges
        </h3>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:18px;">
          <!-- CHALLENGE 1 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 1</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Clinical Rule-Out Selection</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              An emergency physician needs to confidently <strong>rule out</strong> a fatal pulmonary embolism in a young patient. Which test property is mathematically mandatory?
            </p>
            <div style="display:flex; flex-direction:column; gap:6px;">
              <button type="button" class="m6-ch5-c1-btn" data-ans="sens" style="background:#0F766E; color:#ffffff; border:none; border-radius:6px; padding:8px 10px; font-size:12px; font-weight:700; text-align:left; cursor:pointer;">
                Extremely High Sensitivity (SnNOut: minimal false negatives)
              </button>
              <button type="button" class="m6-ch5-c1-btn" data-ans="spec" style="background:#F8FAFC; border:1px solid #CBD5E1; color:#334155; border-radius:6px; padding:8px 10px; font-size:12px; font-weight:700; text-align:left; cursor:pointer;">
                Extremely High Specificity (SpPIn: minimal false positives)
              </button>
            </div>
            <div id="m6-ch5-c1-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
          </div>

          <!-- CHALLENGE 2 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 2</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">2x2 Matrix Calculation</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              If a clinical diagnostic test identifies 90 True Positives (TP) and misses 10 False Negatives (FN), what is its Sensitivity?
            </p>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:6px;">
              <button type="button" class="m6-ch5-c2-btn" data-ans="80" style="background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; border-radius:6px; padding:8px; font-size:12px; font-weight:700; cursor:pointer;">80.0%</button>
              <button type="button" class="m6-ch5-c2-btn" data-ans="90" style="background:#0F766E; color:#ffffff; border:none; border-radius:6px; padding:8px; font-size:12px; font-weight:700; cursor:pointer;">90.0% (90 / 100)</button>
              <button type="button" class="m6-ch5-c2-btn" data-ans="95" style="background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; border-radius:6px; padding:8px; font-size:12px; font-weight:700; cursor:pointer;">95.0%</button>
              <button type="button" class="m6-ch5-c2-btn" data-ans="99" style="background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; border-radius:6px; padding:8px; font-size:12px; font-weight:700; cursor:pointer;">99.0%</button>
            </div>
            <div id="m6-ch5-c2-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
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
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">Knowledge Check: Medical Diagnosis</h3>
          </div>
          <span style="font-size:12px; color:#64748B; font-weight:700;">4 High-Yield MCQs</span>
        </div>

        <form id="m6-ch5-quiz-form">
          <!-- Q1 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 1 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              What does diagnostic sensitivity represent in clinical testing?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch5_q1" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Diagnostic sensitivity represents the true positive rate—the mathematical probability that a test will correctly identify a person who truly has the disease.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch5_q1" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. The emotional sensitivity and empathy of the doctor during examination.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch5_q1" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. The speed at which electrical signals travel along motor neurons.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch5_q1" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. The percentage of healthy individuals who mistakenly test positive.</span>
              </label>
            </div>
            <div id="m6-ch5-q1-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q2 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 2 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              What does diagnostic specificity measure in clinical medicine?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch5_q2" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. The total cost of hospital diagnostic laboratory equipment.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch5_q2" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. The probability that a sick individual is missed by the test.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch5_q2" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Diagnostic specificity represents the true negative rate—the mathematical probability that a test will correctly identify an individual who does not have the target condition.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch5_q2" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. The volume of blood plasma required to run an automated assay.</span>
              </label>
            </div>
            <div id="m6-ch5-q2-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q3 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 3 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              What is the fundamental difference between a screening test and a diagnostic test?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch5_q3" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Screening tests are only performed by computer robots, while diagnostic tests are performed by hand.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch5_q3" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Screening tests are applied broadly across asymptomatic populations to identify risk early, whereas diagnostic evaluations are thorough investigations performed on symptomatic patients to confirm a disease.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch5_q3" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Screening tests cure bacterial infections, whereas diagnostic tests cause fevers.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch5_q3" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. There is no distinction; the two terms are identical synonyms in medical literature.</span>
              </label>
            </div>
            <div id="m6-ch5-q3-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q4 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:20px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 4 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              Why can a highly specific test still produce more false positives than true positives when deployed across a healthy general population?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch5_q4" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Because the chemical reagents decompose within seconds of opening the box.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch5_q4" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Because patients intentionally give incorrect blood samples.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch5_q4" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Because human blood types mutate into viral colonies when exposed to room air.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch5_q4" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. In low-prevalence populations, even highly specific tests yield false positives that can outnumber true positives, requiring clinicians to combine patient history, physical examination, and confirmatory diagnostics.</span>
              </label>
            </div>
            <div id="m6-ch5-q4-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
            <button type="button" id="btn-submit-m6-ch5-quiz" class="btn-submit-m6-quiz" data-ch="5" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 28px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
              Submit Chapter 5 Assessment
            </button>
            <div id="m6-ch5-quiz-score-badge" style="display:none; font-size:14px; font-weight:800; padding:6px 16px; border-radius:999px;"></div>
          </div>
        </form>
      </div>

      <!-- SECTION 10: SUMMARY & COMPLETION -->
      <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:16px; padding:26px; margin-bottom:30px;">
        <h4 style="font-size:18px; color:#0F766E; margin:0 0 10px;">Chapter 5 Summary: What You Can Now Explain</h4>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; margin-bottom:18px;">
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Differentiate subjective patient symptoms from clinician-measured objective signs.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Construct and solve the 2x2 contingency matrix (TP, FP, FN, TN).
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Calculate Sensitivity, Specificity, and Positive Predictive Value (PPV).
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Explain why high-sensitivity screening requires high-specificity confirmatory follow-up.
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <span style="font-size:13px; color:#115E59; font-weight:700;">Complete Chapter 5 to record verified progress in your student profile:</span>
          <button type="button" id="btn-complete-neet-m6-ch5" class="btn-complete-neet-m6-ch" data-ch="5" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
            Complete Chapter 5 & Return to Overview
          </button>
        </div>
      </div>

    </div>
  `;
};


// ================= SECTION 7: CHAPTER 6 TEXTBOOK & EXAMPLES ================


window.renderNEETM6Chapter6 = function() {
  return `
    <div class="neet-chapter-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 20px;">
      
      <!-- HERO HEADER -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 50%, #12355B 100%); border-radius:20px; padding:36px 32px; color:#ffffff; margin-bottom:30px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:5px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.5px; margin-bottom:12px;">
          <span>MODULE 6 • CHAPTER 6</span>
        </div>
        <h1 style="font-size:30px; font-weight:900; margin:0 0 10px; line-height:1.25; color:#FFFFFF !important;">
          MEDICAL TECHNOLOGY: IMAGING, MONITORING & BIOMEDICAL SCIENCE
        </h1>
        <p style="font-size:15.5px; line-height:1.7; max-width:820px; margin:0; opacity:0.95; color:#E8F7F3;">
          How do physical principles illuminate living human biology? Explore the biophysics of non-invasive diagnostics: ionizing photon attenuation in X-rays and CT, acoustic piezoelectric echoes in Ultrasound, nuclear proton spin relaxation in MRI, cardiac electrical vectors on the 12-lead ECG, and dual-wavelength spectrophotometry in pulse oximetry.
        </p>
      </div>

      <!-- SECTION 1: THE BIOPHYSICAL BASIS OF MEDICAL TECHNOLOGY -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 12px;">
          1. The Biophysical Spectrum: Seeing Inside the Living Body
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
          Modern medicine peers into the intact human organism by interrogating tissue with controlled physical energy fields. Different modalities harness distinct regions of the physical spectrum:
        </p>

        <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:12px; margin-bottom:16px;">
          <div style="background:#F0FDFA; border-top:3px solid #0F766E; border-radius:8px; padding:14px;">
            <strong style="display:block; color:#0F766E; font-size:13px; text-transform:uppercase;">X-Ray & CT</strong>
            <span style="font-size:11.5px; color:#64748B; display:block; margin:2px 0 6px;">Electromagnetic (Ionizing)</span>
            <p style="font-size:12.5px; color:#334155; line-height:1.5; margin:0;">
              High-frequency photons ($10^{16} - 10^{19}$ Hz) that differentially penetrate tissue based on atomic electron density ($Z^3$).
            </p>
          </div>

          <div style="background:#F0FDFA; border-top:3px solid #0F766E; border-radius:8px; padding:14px;">
            <strong style="display:block; color:#0F766E; font-size:13px; text-transform:uppercase;">Ultrasound</strong>
            <span style="font-size:11.5px; color:#64748B; display:block; margin:2px 0 6px;">Mechanical Acoustic Waves</span>
            <p style="font-size:12.5px; color:#334155; line-height:1.5; margin:0;">
              Longitudinal compression waves (2–15 MHz) reflected at mechanical interfaces differing in acoustic impedance ($Z = \rho v$).
            </p>
          </div>

          <div style="background:#F0FDFA; border-top:3px solid #0F766E; border-radius:8px; padding:14px;">
            <strong style="display:block; color:#0F766E; font-size:13px; text-transform:uppercase;">MRI</strong>
            <span style="font-size:11.5px; color:#64748B; display:block; margin:2px 0 6px;">Magnetic Fields & RF</span>
            <p style="font-size:12.5px; color:#334155; line-height:1.5; margin:0;">
              Radiofrequency resonance of hydrogen nuclei ($^1H$) aligned in Tesla-strength magnetic fields ($B_0$).
            </p>
          </div>

          <div style="background:#F0FDFA; border-top:3px solid #0F766E; border-radius:8px; padding:14px;">
            <strong style="display:block; color:#0F766E; font-size:13px; text-transform:uppercase;">ECG & EEG</strong>
            <span style="font-size:11.5px; color:#64748B; display:block; margin:2px 0 6px;">Bioelectric Potentials</span>
            <p style="font-size:12.5px; color:#334155; line-height:1.5; margin:0;">
              Microvolt surface recordings of synchronized transmembrane ion fluxes ($Na^+, K^+, Ca^{2+}$) across excitable cells.
            </p>
          </div>
        </div>
      </div>

      <!-- SECTION 2: MEDICAL IMAGING MODALITIES COMPARISON -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          2. The Four Pillar Imaging Modalities: Physical Comparison
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
          Selecting the appropriate imaging tool requires balancing diagnostic resolution, anatomical tissue contrast, acquisition speed, and biological safety risks:
        </p>

        <!-- Modalities Grid -->
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px; margin-bottom:18px;">
          <!-- X-Ray & CT -->
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:18px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <strong style="color:#0F766E; font-size:14.5px;">Planar X-Ray & Computed Tomography (CT)</strong>
              <span style="font-size:11px; background:#FEE2E2; color:#991B1B; font-weight:800; padding:2px 6px; border-radius:4px;">Ionizing Radiation</span>
            </div>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:0 0 10px;">
              • <strong>Physical Mechanism:</strong> X-ray photons pass through the body. Tissues with high atomic numbers (calcium in bones, $Z=20$) absorb photons (photoelectric effect), casting white shadows (<strong>radiopaque</strong>). Air-filled lungs absorb minimally, exposing the detector black (<strong>radiolucent</strong>).<br>
              • <strong>CT Advantage:</strong> Uses a rapidly rotating gantry to acquire volumetric cross-sections, eliminating anatomical superimposition.<br>
              • <strong>Clinical Gold Standard For:</strong> Acute bone fractures, emergent trauma hemorrhage, pulmonary emboli, and acute ischemic stroke exclusion.
            </p>
          </div>

          <!-- Ultrasound -->
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:18px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <strong style="color:#0F766E; font-size:14.5px;">Ultrasound (Sonography)</strong>
              <span style="font-size:11px; background:#DCFCE7; color:#166534; font-weight:800; padding:2px 6px; border-radius:4px;">Zero Radiation</span>
            </div>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:0 0 10px;">
              • <strong>Physical Mechanism:</strong> Piezoelectric crystals emit high-frequency acoustic pulses. Waves reflect back whenever they strike boundaries between tissues with different acoustic impedance ($Z$). Doppler effect shifts frequency to quantify blood velocity.<br>
              • <strong>Safety & Portability:</strong> Completely non-ionizing, safe for embryonic/fetal monitoring, portable bedside assessment (POCUS).<br>
              • <strong>Clinical Gold Standard For:</strong> Fetal development, gallbladder cholelithiasis, deep vein thrombosis (DVT), and bedside cardiac kinetics (echocardiography).
            </p>
          </div>

          <!-- MRI -->
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:18px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <strong style="color:#0F766E; font-size:14.5px;">Magnetic Resonance Imaging (MRI)</strong>
              <span style="font-size:11px; background:#DCFCE7; color:#166534; font-weight:800; padding:2px 6px; border-radius:4px;">Zero Radiation</span>
            </div>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:0 0 10px;">
              • <strong>Physical Mechanism:</strong> Powerful superconducting magnets (1.5T to 3.0T) align water hydrogen protons. Radiofrequency pulses tip proton spins. When RF pulses stop, protons relax back to equilibrium, releasing RF echoes reflecting local chemical environments (T1 and T2 relaxation).<br>
              • <strong>Supreme Soft Tissue Contrast:</strong> Differentiates gray matter, white matter, ligaments, cartilage, and neoplastic tissue.<br>
              • <strong>Contraindications:</strong> Ferromagnetic metal implants, cardiac pacemakers, severe claustrophobia.
            </p>
          </div>

          <!-- Endoscopy -->
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:18px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <strong style="color:#0F766E; font-size:14.5px;">Endoscopy & Optical Diagnostics</strong>
              <span style="font-size:11px; background:#EFF6FF; color:#1D4ED8; font-weight:800; padding:2px 6px; border-radius:4px;">Direct Luminal View</span>
            </div>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:0 0 10px;">
              • <strong>Physical Mechanism:</strong> Total internal reflection within flexible fiber-optic cables and miniature digital CMOS video sensors delivers true-color visual inspection of internal epithelial surfaces.<br>
              • <strong>Diagnostic + Interventional:</strong> Enables direct visualization plus simultaneous tissue biopsy sampling, polyp electrocautery resection, and hemorrhage ligation.<br>
              • <strong>Clinical Gold Standard For:</strong> Peptic ulcers, colon cancer screening, bronchial tumor evaluation.
            </p>
          </div>
        </div>
      </div>

      <!-- SECTION 3: ELECTROPHYSIOLOGY & THE 12-LEAD ECG -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          3. Electrophysiology: The Science of the Electrocardiogram (ECG)
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
          Every mechanical heartbeat is preceded and dictated by an orderly wave of bioelectric depolarization originating in specialized pacemaker tissue:
        </p>

        <!-- Waveform Breakdown -->
        <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:14px; margin-bottom:18px;">
          <div style="background:#F0FDFA; border-left:4px solid #0F766E; border-radius:0 8px 8px 0; padding:14px;">
            <div style="font-size:14px; font-weight:800; color:#0F766E; margin-bottom:4px;">P Wave</div>
            <strong style="color:#12355B; font-size:13px;">Atrial Depolarization</strong>
            <p style="font-size:12.5px; color:#334155; line-height:1.6; margin:6px 0 0;">
              Sinoatrial (SA) node fires. Electrical wave spreads across both atria, causing synchronized atrial muscular contraction (atrial systole).
            </p>
          </div>

          <div style="background:#F0FDFA; border-left:4px solid #0F766E; border-radius:0 8px 8px 0; padding:14px;">
            <div style="font-size:14px; font-weight:800; color:#0F766E; margin-bottom:4px;">QRS Complex</div>
            <strong style="color:#12355B; font-size:13px;">Ventricular Depolarization</strong>
            <p style="font-size:12.5px; color:#334155; line-height:1.6; margin:6px 0 0;">
              Impulse traverses the AV node delay, bundle of His, and Purkinje fibers, triggering rapid, forceful ventricular contraction (ventricular systole).
            </p>
          </div>

          <div style="background:#F0FDFA; border-left:4px solid #0F766E; border-radius:0 8px 8px 0; padding:14px;">
            <div style="font-size:14px; font-weight:800; color:#0F766E; margin-bottom:4px;">T Wave</div>
            <strong style="color:#12355B; font-size:13px;">Ventricular Repolarization</strong>
            <p style="font-size:12.5px; color:#334155; line-height:1.6; margin:6px 0 0;">
              Ventricular myocytes restore their negative resting membrane potential via potassium efflux ($K^+$), preparing the heart muscle for the next cycle.
            </p>
          </div>
        </div>

        <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:14px 18px;">
          <strong style="color:#0F766E; font-size:13.5px;">Why Is Atrial Repolarization Missing?</strong>
          <span style="font-size:13.5px; color:#334155; margin-left:6px; line-height:1.6;">
            Atrial repolarization occurs simultaneously with ventricular depolarization. Because the ventricular muscular mass is dramatically larger than the atria, the massive electrical vector of the QRS complex completely masks the small atrial repolarization wave.
          </span>
        </div>
      </div>

      <!-- SECTION 4: INTERACTIVE VISUALIZER — SYNCHRONIZED CARDIAC & ECG ENGINE -->
      <div class="neet-card-standard" style="background:#ffffff; border:1.5px solid #0F766E; border-radius:16px; padding:26px; margin-bottom:30px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <div>
            <span style="font-size:12px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:4px 12px; border-radius:999px; font-weight:800;">
              REAL-TIME BIOPHYSICAL LAB
            </span>
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">
              Synchronized Cardiac Cycle & 12-Lead ECG Visualizer
            </h3>
          </div>
          <span style="font-size:12px; color:#64748B; font-weight:700;">Real-Time Mechanical & Electrical Correlation</span>
        </div>

        <p style="font-size:14px; line-height:1.7; color:#334155; margin:0 0 16px;">
          Observe how each electrical vector recorded by surface skin electrodes corresponds with anatomical chamber contraction and valve closure during a standard cardiac cycle:
        </p>

        <!-- ECG Canvas container -->
        <div style="background:#022C22; border-radius:12px; padding:16px; text-align:center; box-shadow:inset 0 2px 10px rgba(0,0,0,0.5);">
          <canvas id="m6-ecg-canvas" width="800" height="240" style="width:100%; max-width:800px; height:auto; display:block; margin:0 auto;"></canvas>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:12px; font-size:12px; color:#64748B;">
          <span>Green sweep: Continuous Lead II ECG recording trace</span>
          <span>Sweep speed: 25 mm/s standard medical calibration</span>
        </div>
      </div>

      <!-- SECTION 5: PULSE OXIMETRY & BEER-LAMBERT LAW -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          4. Pulse Oximetry: Dual-Wavelength Spectrophotometry
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
          A clinical pulse oximeter measures arterial blood oxygen saturation ($SpO_2$) non-invasively by applying spectrophotometry across a pulsating vascular bed (e.g. fingertip or earlobe):
        </p>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px; margin-bottom:18px;">
          <div style="background:#FEF2F2; border-left:4px solid #DC2626; border-radius:0 10px 10px 0; padding:16px;">
            <strong style="color:#B91C1C; font-size:14px;">Red Light (660 nm)</strong>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:6px 0 0;">
              <strong>Deoxygenated Hemoglobin (Hb)</strong> absorbs significantly more Red light at 660 nm than oxygenated hemoglobin ($HbO_2$). A low $SpO_2$ state transmits less Red light through the tissue.
            </p>
          </div>

          <div style="background:#F0FDFA; border-left:4px solid #0F766E; border-radius:0 10px 10px 0; padding:16px;">
            <strong style="color:#0F766E; font-size:14px;">Infrared Light (940 nm)</strong>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:6px 0 0;">
              <strong>Oxygenated Hemoglobin ($HbO_2$)</strong> absorbs significantly more Infrared light at 940 nm than deoxygenated hemoglobin. Highly saturated arterial blood transmits less 940 nm light.
            </p>
          </div>
        </div>

        <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:16px;">
          <strong style="color:#0F766E; font-size:14px;">The Photoplethysmographic (PPG) Ratio:</strong>
          <p style="font-size:13px; color:#334155; line-height:1.6; margin:6px 0 0;">
            Tissue contains skin pigment, bone, venous blood, and arterial blood. To isolate arterial blood exclusively, the device analyzes the alternating ($AC$) pulsatile component corresponding to cardiac systolic pulse waves divided by the static ($DC$) background absorption. The ratio of ratios $R = (AC/DC)_{660} / (AC/DC)_{940}$ maps directly to empirical calibration curves to report arterial $SpO_2$ with $\pm 2\%$ accuracy.
          </p>
        </div>
      </div>

      <!-- SECTION 6: FOUR DETAILED WORKED EXAMPLES -->
      <div style="margin-bottom:30px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <h3 style="color:#0F766E; font-size:22px; margin:0;">
            Worked Engineering & Clinical Examples
          </h3>
          <span style="font-size:12px; background:#CCFBF1; color:#0F766E; font-weight:800; padding:4px 10px; border-radius:999px;">
            4 Comprehensive Cases
          </span>
        </div>

        <!-- WORKED EXAMPLE 1 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 1: MODALITY SELECTION
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Matching Clinical Scenario to Physics</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: A clinical team must select the optimal medical imaging modality for four distinct patient presentations: (1) A 24-year-old athlete with acute knee twisting injury and suspected anterior cruciate ligament (ACL) tear; (2) A 65-year-old patient presenting to the emergency room with sudden right-sided hemiplegia and suspected acute ischemic/hemorrhagic stroke; (3) A 28-year-old pregnant patient in the second trimester undergoing anatomical fetal screening; (4) A 14-year-old with a wrist deformity following a fall onto an outstretched hand. Specify the primary imaging modality for each scenario and justify using biophysical principles.
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              Different physical energy forms interact specifically with matter: X-rays highlight high-Z dense cortical bone; CT provides rapid emergent 3D intracranial hemorrhage detection; Ultrasound has zero ionizing radiation for pregnancy; MRI provides high-contrast soft tissue ligament and cartilage visualization.
            </p>
          </div>

          <!-- Embedded Decision Table -->
          <div style="overflow-x:auto; margin-bottom:16px;">
            <table style="width:100%; border-collapse:collapse; font-size:13px; text-align:left;">
              <thead>
                <tr style="background:#0F766E; color:#ffffff;">
                  <th style="padding:10px 12px;">Scenario</th>
                  <th style="padding:10px 12px;">Optimal Modality</th>
                  <th style="padding:10px 12px;">Biophysical Justification</th>
                </tr>
              </thead>
              <tbody>
                <tr style="background:#F0FDFA; border-bottom:1px solid #CCFBF1;">
                  <td style="padding:10px 12px; font-weight:700; color:#0F766E;">1. Suspected ACL Knee Tear</td>
                  <td style="padding:10px 12px; color:#12355B; font-weight:700;">Magnetic Resonance Imaging (MRI)</td>
                  <td style="padding:10px 12px; color:#334155;">Proton density and T2 relaxation highlight water edema in torn collagenous fibrous tissue without ionizing radiation.</td>
                </tr>
                <tr style="background:#ffffff; border-bottom:1px solid #E2E8F0;">
                  <td style="padding:10px 12px; font-weight:700; color:#0F766E;">2. Acute Stroke in ER</td>
                  <td style="padding:10px 12px; color:#12355B; font-weight:700;">Non-Contrast Head CT</td>
                  <td style="padding:10px 12px; color:#334155;">Scans in <30 seconds; hyperdense extravasated blood (50–100 HU) immediately rules out intracranial hemorrhage prior to thrombolysis.</td>
                </tr>
                <tr style="background:#F0FDFA; border-bottom:1px solid #CCFBF1;">
                  <td style="padding:10px 12px; font-weight:700; color:#0F766E;">3. Fetal Gestational Anatomy</td>
                  <td style="padding:10px 12px; color:#12355B; font-weight:700;">Diagnostic Ultrasound (Sonography)</td>
                  <td style="padding:10px 12px; color:#334155;">Completely avoids ionizing radiation; acoustic impedance provides high real-time fetal organ and cardiac valve imaging.</td>
                </tr>
                <tr style="background:#ffffff;">
                  <td style="padding:10px 12px; font-weight:700; color:#0F766E;">4. Suspected Wrist Fracture</td>
                  <td style="padding:10px 12px; color:#12355B; font-weight:700;">Planar Radiography (X-Ray)</td>
                  <td style="padding:10px 12px; color:#334155;">Low radiation dose, rapid, inexpensive; dense cortical bone calcium provides excellent contrast to detect cortical discontinuity.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Evaluate Scenario 1: Ligaments and tendons are fibrous soft tissues. On X-ray or CT, ligaments appear with faint, undifferentiated gray contrast. MRI provides high-contrast resolution for intra-articular soft tissues.</p>
            <p><strong>Step 2:</strong> Evaluate Scenario 2: In acute stroke, "time is brain." While MRI Diffusion-Weighted Imaging is sensitive, an emergent non-contrast CT takes under 30 seconds and definitively rules out acute hemorrhage, enabling emergency administration of tissue plasminogen activator (tPA).</p>
            <p><strong>Step 3:</strong> Evaluate Scenario 3: Fetal organs are undergoing rapid mitosis and organogenesis, making them vulnerable to DNA ionization. Ultrasound relies on non-ionizing mechanical sound waves, providing safe monitoring throughout gestation.</p>
            <p><strong>Step 4:</strong> Evaluate Scenario 4: Cortical bone contains calcium phosphate (hydroxyapatite), with an effective atomic number ($Z \approx 13.8$) much higher than surrounding soft tissue ($Z \approx 7.4$). A simple two-view planar X-ray is the standard of care.</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              (1) MRI for soft tissue ACL ligament integrity; (2) Non-contrast CT for rapid stroke hemorrhage exclusion; (3) Ultrasound for safe radiation-free fetal assessment; (4) Planar X-ray for cortical bone fracture detection.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Ordering an MRI for an acute stroke when emergency thrombolysis is needed within a 3-hour window; obtaining an MRI takes 30–45 minutes and requires careful screening for metal implants.
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> Emergency departments utilize the ALARA principle ("As Low As Reasonably Achievable") to balance radiographic diagnostic benefit against cumulative patient radiation exposure.
          </div>
        </div>

        <!-- WORKED EXAMPLE 2 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 2: RADIOGRAPHIC PHYSICS
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">X-Ray Attenuation vs Proton Spin Relaxation</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: Compare the physical contrast mechanisms of planar X-rays versus Magnetic Resonance Imaging (MRI). Explain why dense bone appears bright white on a standard X-ray yet dark (signal void) on a standard T1-weighted MRI, while subcutaneous adipose tissue exhibits opposite contrast.
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              X-ray contrast depends on photon absorption via the photoelectric effect ($\propto Z^3 / E^3$) and physical density ($\rho$). MRI contrast depends on the concentration of mobile hydrogen nuclei ($^1H$) and their longitudinal (T1) and transverse (T2) magnetic relaxation rates.
            </p>
          </div>

          <!-- Embedded Physics Schematic -->
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px; margin-bottom:16px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase; display:block; margin-bottom:10px;">Biophysical Contrast Comparison:</strong>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
              <div style="background:#ffffff; border:1px solid #0F766E; border-radius:8px; padding:10px;">
                <strong style="color:#0F766E; font-size:12.5px;">Planar X-Ray Attenuation:</strong>
                <p style="font-size:12px; color:#334155; line-height:1.5; margin:4px 0 0;">
                  • <strong>Cortical Bone:</strong> High $Z$ (calcium) and high density $\implies$ high photon attenuation $\implies$ unexposed film $\implies$ <strong>Bright White</strong>.<br>
                  • <strong>Adipose Tissue:</strong> Moderate density $\implies$ intermediate attenuation $\implies$ <strong>Medium Gray</strong>.
                </p>
              </div>
              <div style="background:#ffffff; border:1px solid #12355B; border-radius:8px; padding:10px;">
                <strong style="color:#12355B; font-size:12.5px;">T1-Weighted MRI Relaxation:</strong>
                <p style="font-size:12px; color:#334155; line-height:1.5; margin:4px 0 0;">
                  • <strong>Cortical Bone:</strong> Minimal mobile water ($^1H$) protons; rigidly bound lattice $\implies$ no RF signal $\implies$ <strong>Signal Void (Black)</strong>.<br>
                  • <strong>Adipose Tissue:</strong> Abundant mobile $-CH_2-$ protons with rapid T1 longitudinal recovery $\implies$ strong RF echo $\implies$ <strong>Bright White</strong>.
                </p>
              </div>
            </div>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Analyze X-ray interaction with bone: Cortical bone contains high concentrations of calcium ($Z=20$) and phosphorus ($Z=15$). The probability of photoelectric absorption scales with $Z^3$. Photons cannot penetrate through to strike the detector screen beneath the patient, leaving that region unexposed (radiopaque / bright white).</p>
            <p><strong>Step 2:</strong> Analyze X-ray interaction with adipose: Fat consists primarily of hydrocarbons ($C, H, O$) with an effective atomic number close to water ($Z \approx 6.5$) and lower physical density ($\rho \approx 0.9\text{ g/cm}^3$). More photons pass through, producing a medium gray shadow.</p>
            <p><strong>Step 3:</strong> Analyze MRI interaction with cortical bone: MRI relies exclusively on radiofrequency signals emitted by precessing mobile hydrogen protons ($^1H$). Cortical bone consists of a densely calcified, desiccated crystalline mineral matrix with negligible free water. Because there are virtually no mobile protons to emit RF echoes, cortical bone produces a complete signal void (appears jet black on both T1 and T2 sequences).</p>
            <p><strong>Step 4:</strong> Analyze MRI interaction with adipose: Triglycerides contain densely packed $-CH_2-$ fatty acid chains. The rotational tumbling frequency of these large lipid molecules closely matches the Larmor precession frequency of clinical magnets (~64 MHz at 1.5T). This facilitates rapid energy transfer to the lattice (short T1 relaxation time), generating a strong RF echo that appears bright white on T1-weighted images.</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              Cortical bone is bright on X-ray due to heavy photon attenuation by calcium, but dark on MRI due to lack of mobile hydrogen protons. Adipose tissue is gray on X-ray due to low electron density, but bright white on T1 MRI due to efficient proton spin-lattice relaxation.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Believing that bone is bright on all imaging modalities. On MRI, cortical bone appears black, while the inner vascularized bone marrow (containing fat and blood cells) produces a signal.
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> Because cortical bone produces a signal void on MRI, radiofrequency energy penetrates deep inside the skull without bony interference, enabling high-resolution neuroimaging of the cerebral cortex.
          </div>
        </div>

        <!-- WORKED EXAMPLE 3 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 3: CARDIAC ELECTROPHYSIOLOGY
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Correlating ECG Waves to Mechanical Cycle</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: Trace the temporal sequence of a single cardiac cycle by mapping each ECG waveform (P wave, PR segment, QRS complex, ST segment, T wave) directly to its mechanical event, active electrical pathway, and corresponding heart valve state (Mitral and Aortic valves).
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              Electrical depolarization triggers intracellular $Ca^{2+}$ release from the sarcoplasmic reticulum (excitation-contraction coupling), causing muscular systole. Electrical repolarization triggers active $Ca^{2+}$ re-uptake, allowing muscular diastole.
            </p>
          </div>

          <!-- Embedded Correlation Flow -->
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px; margin-bottom:16px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase; display:block; margin-bottom:10px;">Electro-Mechanical Timeline:</strong>
            <div style="display:flex; flex-direction:column; gap:8px; font-size:12.5px;">
              <div style="background:#ffffff; border-left:3px solid #0F766E; padding:8px 12px;">
                <strong>1. P Wave:</strong> SA node firing $\implies$ Atrial depolarization $\implies$ Atrial Systole. Mitral valve OPEN; Aortic valve CLOSED.
              </div>
              <div style="background:#ffffff; border-left:3px solid #0F766E; padding:8px 12px;">
                <strong>2. PR Segment:</strong> AV node delay (~0.12–0.20s). Allows complete ventricular filling before ventricular contraction begins.
              </div>
              <div style="background:#ffffff; border-left:3px solid #DC2626; padding:8px 12px;">
                <strong>3. QRS Complex:</strong> His-Purkinje propagation $\implies$ Ventricular depolarization $\implies$ Isovolumetric ventricular contraction $\implies$ Rapid Ejection. Mitral valve SNAPS SHUT (First Heart Sound, S1); Aortic valve FORCED OPEN.
              </div>
              <div style="background:#ffffff; border-left:3px solid #0F766E; padding:8px 12px;">
                <strong>4. ST Segment:</strong> Plateau phase of ventricular action potential. Ventricular myocardium fully depolarized; peak ventricular ejection.
              </div>
              <div style="background:#ffffff; border-left:3px solid #0F766E; padding:8px 12px;">
                <strong>5. T Wave:</strong> Ventricular repolarization $\implies$ Ventricular relaxation (Diastole). Ventricular pressure drops $\implies$ Aortic valve SNAPS SHUT (Second Heart Sound, S2).
              </div>
            </div>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Trace atrial events: The SA node spontaneously generates action potentials. The P wave reflects spread of depolarization across the atria, culminating in atrial contraction ("atrial kick").</p>
            <p><strong>Step 2:</strong> Analyze the AV nodal delay: The slow conduction velocity through small, non-branching AV nodal fibers produces the isoelectric PR segment. This delay is biologically vital: it ensures atrial emptying is completed before the ventricles contract.</p>
            <p><strong>Step 3:</strong> Trace ventricular systole: The QRS complex records rapid depolarization of the interventricular septum (Q), apex and left ventricular free wall (R), and base (S). As intraventricular pressure spikes above atrial pressure, the atrioventricular (mitral/tricuspid) valves slam shut, creating the $S_1$ heart sound ("lub"). Once pressure exceeds aortic pressure (~80 mmHg), the aortic valve opens, ejecting stroke volume.</p>
            <p><strong>Step 4:</strong> Trace ventricular diastole: The T wave records outward $K^+$ current restoring the negative resting potential. As ventricular muscle relaxes, intraventricular pressure plunges below aortic pressure, causing backflow that snaps the aortic and pulmonic valves shut, producing the $S_2$ heart sound ("dub").</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              Every electrical deflection on an ECG coordinates a precise mechanical event: P wave triggers atrial contraction, PR interval ensures ventricular filling, QRS drives ventricular ejection and $S_1$ valve closure, and T wave initiates ventricular relaxation and $S_2$ valve closure.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Thinking that the ECG directly measures heart muscle contractions. An ECG records exclusively extracellular electrical potential differences; severe conditions like PEA (Pulseless Electrical Activity) exhibit organized ECG waveforms despite zero mechanical cardiac pumping.
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> Acute myocardial infarction produces characteristic ST-segment elevation (STEMI) because ischemic myocytes lose membrane integrity and leak current, creating an injury potential detected on surface leads.
          </div>
        </div>

        <!-- WORKED EXAMPLE 4 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 4: OPTICAL BIOPHYSICS
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Pulse Oximetry Spectrophotometry</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: A clinical finger pulse oximeter passes 660 nm (Red) and 940 nm (Infrared) light through a patient’s finger. Explain how the device uses the Beer-Lambert Law to isolate arterial blood from background venous blood and tissue, and how the absorption ratio $R = \frac{(AC/DC)_{660}}{(AC/DC)_{940}}$ allows algorithmic calculation of arterial oxygen saturation ($SpO_2$).
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              Beer-Lambert Law: $I = I_0 e^{-\epsilon C d}$. Non-oxygenated hemoglobin (Hb) has higher extinction coefficient ($\epsilon$) at 660 nm than oxygenated hemoglobin ($HbO_2$). At 940 nm, $HbO_2$ has higher extinction coefficient than Hb.
            </p>
          </div>

          <!-- Embedded Formula Diagram -->
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px; margin-bottom:16px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase; display:block; margin-bottom:8px;">Optical Modulation Architecture:</strong>
            <div style="font-family:monospace; font-size:13.5px; color:#0F766E; line-height:1.8;">
              • DC Component: Constant light absorption by bone, skin pigment, and static venous blood.<br>
              • AC Component: Pulsatile light absorption caused by systolic arterial blood expansion.<br>
              • Modulation Ratio: R = [ AC(660) / DC(660) ] / [ AC(940) / DC(940) ]<br>
              &nbsp;&nbsp;- If R = 0.4 -> SpO2 ≈ 100% (Infrared absorption dominates, arterial blood fully oxygenated)<br>
              &nbsp;&nbsp;- If R = 1.0 -> SpO2 ≈ 85% (Equal Red & Infrared modulation)<br>
              &nbsp;&nbsp;- If R = 2.0 -> SpO2 ≈ 0% (Red absorption dominates, blood completely deoxygenated)
            </div>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Identify the clinical measurement challenge: A patient's finger contains skin melanin, connective tissue, bone, capillaries, venous blood, and arterial blood. A simple single-wavelength transmission measurement cannot isolate arterial oxygenation from static background tissue absorption.</p>
            <p><strong>Step 2:</strong> Apply plethysmographic AC/DC separation: With every cardiac systole, a pulse wave of fresh arterial blood enters the finger bed, transiently increasing arterial vascular diameter ($d$). This produces a small, periodic dip in transmitted light ($AC$ signal) superimposed on a large, steady baseline transmission ($DC$ signal). Dividing $AC$ by $DC$ normalizes for skin thickness, fingernail polish, and finger size.</p>
            <p><strong>Step 3:</strong> Calculate the dual-wavelength ratio $R$: By alternating red (660 nm) and infrared (940 nm) LEDs at hundreds of cycles per second, the photodiode measures the modulation ratio $R = \frac{(AC/DC)_{660}}{(AC/DC)_{940}}$.</p>
            <p><strong>Step 4:</strong> Map $R$ to oxygen saturation: Because $HbO_2$ absorbs more infrared (940 nm) and Hb absorbs more red (660 nm), high oxygen saturation produces a very low ratio ($R \approx 0.4 \implies SpO_2 \approx 100\%$). A microprocessor looks up the empirical calibration value to report $SpO_2$ instantaneously.</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              By taking the ratio of normalized pulsatile absorbance at 660 nm and 940 nm ($R$), pulse oximetry eliminates non-pulsatile background tissue interference and calculates arterial $SpO_2$ non-invasively in real time.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Assuming pulse oximetry measures blood oxygen content in milliliters or partial pressure ($PaO_2$). It measures the *fraction* of oxygenated hemoglobin molecules ($HbO_2 / [HbO_2 + Hb]$); a severely anemic patient with 5 g/dL Hb can still exhibit 99% $SpO_2$ despite profound bodily hypoxia!
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> Pulse oximetry is recognized by the World Health Organization (WHO) as the "fifth vital sign," indispensable for patient safety during general anesthesia and critical care monitoring.
          </div>
        </div>
      </div>

      <!-- SECTION 7: GUIDED PRACTICE -->
      <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:24px; margin-bottom:28px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <span style="font-size:12px; color:#166534; background:#DCFCE7; border:1px solid #BBF7D0; padding:4px 12px; border-radius:999px; font-weight:800;">
            GUIDED PRACTICE CASE
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:700;">Progressive Hint System</span>
        </div>

        <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
          Practice Problem: Investigating an Arrhythmia Tracing
        </h4>
        <p style="font-size:14px; color:#334155; line-height:1.7; margin:0 0 14px;">
          An ECG monitor in the cardiac ICU alerts the nurse: the heart rate is 160 beats/min with wide, bizarre QRS complexes (>0.16 seconds) and complete absence of preceding P waves. Contrast this rhythm (Ventricular Tachycardia) with Sinus Tachycardia (HR 160 bpm with narrow QRS <0.10 seconds and preceding P waves) in terms of the anatomical origin of the pacemaker impulse.
        </p>

        <!-- Progressive Hints -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
          <button type="button" id="btn-m6-ch6-hint1" class="m6-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 1: Conduction Velocity & QRS Width</button>
          <button type="button" id="btn-m6-ch6-hint2" class="m6-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 2: His-Purkinje vs Myocyte-to-Myocyte</button>
          <button type="button" id="btn-m6-ch6-hint-sol" class="m6-hint-btn" style="background:#12355B; color:#FFFFFF; border:none; border-radius:8px; padding:8px 16px; font-size:12.5px; font-weight:700; cursor:pointer;">Reveal Complete Solution</button>
        </div>

        <div id="m6-ch6-hint-panel" style="display:none; background:#F0FDFA; border:1.5px solid #0F766E; border-radius:10px; padding:16px; animation:fadeIn 0.2s ease;"></div>
      </div>

      <!-- SECTION 8: INTERACTIVE CHALLENGES -->
      <div style="margin-bottom:30px;">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          5. Interactive Biomedical Challenges
        </h3>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:18px;">
          <!-- CHALLENGE 1 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 1</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Radiation Safety in Imaging</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              Which imaging modality carries <strong>zero risk</strong> of ionizing radiation and is completely safe for repeated fetal examinations?
            </p>
            <div style="display:flex; flex-direction:column; gap:6px;">
              <button type="button" class="m6-ch6-c1-btn" data-ans="us" style="background:#0F766E; color:#ffffff; border:none; border-radius:6px; padding:8px 10px; font-size:12px; font-weight:700; text-align:left; cursor:pointer;">
                Diagnostic Ultrasound (Acoustic sound waves)
              </button>
              <button type="button" class="m6-ch6-c1-btn" data-ans="ct" style="background:#F8FAFC; border:1px solid #CBD5E1; color:#334155; border-radius:6px; padding:8px 10px; font-size:12px; font-weight:700; text-align:left; cursor:pointer;">
                Computed Tomography (CT)
              </button>
            </div>
            <div id="m6-ch6-c1-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
          </div>

          <!-- CHALLENGE 2 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 2</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">ECG Waveform Identification</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              Which electrical deflection on a normal surface ECG reflects rapid depolarization of the ventricular muscle mass?
            </p>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:6px;">
              <button type="button" class="m6-ch6-c2-btn" data-ans="p" style="background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; border-radius:6px; padding:8px; font-size:12px; font-weight:700; cursor:pointer;">P Wave</button>
              <button type="button" class="m6-ch6-c2-btn" data-ans="qrs" style="background:#0F766E; color:#ffffff; border:none; border-radius:6px; padding:8px; font-size:12px; font-weight:700; cursor:pointer;">QRS Complex</button>
              <button type="button" class="m6-ch6-c2-btn" data-ans="t" style="background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; border-radius:6px; padding:8px; font-size:12px; font-weight:700; cursor:pointer;">T Wave</button>
              <button type="button" class="m6-ch6-c2-btn" data-ans="u" style="background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; border-radius:6px; padding:8px; font-size:12px; font-weight:700; cursor:pointer;">U Wave</button>
            </div>
            <div id="m6-ch6-c2-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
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
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">Knowledge Check: Medical Technology</h3>
          </div>
          <span style="font-size:12px; color:#64748B; font-weight:700;">4 High-Yield MCQs</span>
        </div>

        <form id="m6-ch6-quiz-form">
          <!-- Q1 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 1 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              How does Magnetic Resonance Imaging (MRI) produce detailed anatomical images?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch6_q1" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. By firing heavy radioactive alpha particles directly through bone tissue.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch6_q1" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Magnetic Resonance Imaging (MRI) utilizes powerful magnetic fields to align hydrogen proton nuclear spins and radiofrequency pulses to detect soft tissue relaxation rates without ionizing radiation.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch6_q1" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. By injecting radioactive dye into every muscle cell simultaneously.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch6_q1" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. By listening to ultrasonic sound waves reflected off the gallbladder.</span>
              </label>
            </div>
            <div id="m6-ch6-q1-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q2 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 2 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              Why does cortical bone appear radiopaque (bright white) on a standard planar X-ray, while healthy lung tissue appears radiolucent (dark)?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch6_q2" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Dense calcium in cortical bone attenuates (absorbs) X-ray photons significantly, appearing radiopaque (bright white), whereas low-density aerated lung tissue allows photons through, appearing radiolucent (dark).</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch6_q2" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Bone reflects sound waves back into space, while lungs emit visible white light.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch6_q2" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Bones generate electric currents that bleach the photographic film.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch6_q2" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Because X-ray machines are programmed to artificially paint bones white and lungs black.</span>
              </label>
            </div>
            <div id="m6-ch6-q2-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q3 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 3 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              What electrophysiological events correspond to the P wave, QRS complex, and T wave on a normal ECG tracing?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch6_q3" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. P wave = Ventricular contraction; QRS = Brain activity; T wave = Lung exhalation.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch6_q3" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. P wave = Muscle fatigue; QRS = Blood clotting; T wave = Nerve damage.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch6_q3" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. On an electrocardiogram, the P wave reflects atrial electrical depolarization, the QRS complex represents ventricular depolarization, and the T wave corresponds to ventricular repolarization.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch6_q3" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. All three waveforms represent identical mechanical pressure waves from the aorta.</span>
              </label>
            </div>
            <div id="m6-ch6-q3-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q4 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:20px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 4 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              How does a clinical pulse oximeter measure arterial oxygen saturation (SpO2) non-invasively?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch6_q4" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. By piercing the skin with microscopic carbon-fiber needles to withdraw gas bubbles.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch6_q4" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. By measuring the temperature of the fingernail bed with an infrared laser.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch6_q4" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. By sending sound waves through the fingertip to calculate blood speed.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch6_q4" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Pulse oximeters emit red (660 nm) and infrared (940 nm) light across a vascular bed; oxygenated and deoxygenated hemoglobin absorb these wavelengths differentially, allowing algorithmic calculation of arterial SpO2.</span>
              </label>
            </div>
            <div id="m6-ch6-q4-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
            <button type="button" id="btn-submit-m6-ch6-quiz" class="btn-submit-m6-quiz" data-ch="6" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 28px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
              Submit Chapter 6 Assessment
            </button>
            <div id="m6-ch6-quiz-score-badge" style="display:none; font-size:14px; font-weight:800; padding:6px 16px; border-radius:999px;"></div>
          </div>
        </form>
      </div>

      <!-- SECTION 10: SUMMARY & COMPLETION -->
      <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:16px; padding:26px; margin-bottom:30px;">
        <h4 style="font-size:18px; color:#0F766E; margin:0 0 10px;">Chapter 6 Summary: What You Can Now Explain</h4>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; margin-bottom:18px;">
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Compare the physical mechanisms of X-ray, Ultrasound, CT, MRI, and Endoscopy.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Correlate ECG electrical vectors (P, QRS, T) with mechanical heart chamber pumping.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Apply the Beer-Lambert law to explain dual-wavelength pulse oximetry.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Select optimal imaging modalities based on clinical presentation and radiation risk.
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <span style="font-size:13px; color:#115E59; font-weight:700;">Complete Chapter 6 to record verified progress in your student profile:</span>
          <button type="button" id="btn-complete-neet-m6-ch6" class="btn-complete-neet-m6-ch" data-ch="6" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
            Complete Chapter 6 & Return to Overview
          </button>
        </div>
      </div>

    </div>
  `;
};


// ================= SECTION 8: CHAPTER 7 TEXTBOOK & EXAMPLES ================


window.renderNEETM6Chapter7 = function() {
  return `
    <div class="neet-chapter-container animate-fade-in" style="max-width:1040px; margin:0 auto; padding:24px 20px;">
      
      <!-- HERO HEADER -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 50%, #12355B 100%); border-radius:20px; padding:36px 32px; color:#ffffff; margin-bottom:30px; box-shadow:0 10px 30px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
        <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:5px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.5px; margin-bottom:12px;">
          <span>MODULE 6 • CHAPTER 7</span>
        </div>
        <h1 style="font-size:30px; font-weight:900; margin:0 0 10px; line-height:1.25; color:#FFFFFF !important;">
          THE FUTURE OF MEDICINE: DATA, GENOMICS, AI & SCIENTIFIC THINKING
        </h1>
        <p style="font-size:15.5px; line-height:1.7; max-width:820px; margin:0; opacity:0.95; color:#E8F7F3;">
          How will big data, individual genomes, and artificial intelligence reshape the next century of healthcare? Explore precision medicine, pharmacogenomics, computer vision neural networks, algorithmic bias in training cohorts, and master the scientific rigor required to separate true causal mechanisms from spurious statistical correlations.
        </p>
      </div>

      <!-- SECTION 1: THE PRECISION MEDICINE REVOLUTION -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 12px;">
          1. The Paradigm Shift: From "One-Size-Fits-All" to Precision Medicine
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 14px;">
          Historically, clinical pharmacology operated under a <strong>population-average paradigm</strong>: if a drug demonstrated statistical efficacy in a clinical trial cohort, it was prescribed uniformly to all patients carrying the clinical diagnosis. However, human biochemical individuality means that identical dosages produce therapeutic cures in some individuals, zero response in others, and severe adverse drug reactions (ADRs) in a third subgroup.
        </p>

        <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:14px; margin-bottom:16px;">
          <div style="background:#F0FDFA; border-left:4px solid #0F766E; border-radius:0 8px 8px 0; padding:14px;">
            <strong style="color:#0F766E; font-size:13px; text-transform:uppercase;">Genomic Profiling</strong>
            <p style="font-size:12.5px; color:#334155; line-height:1.6; margin:6px 0 0;">
              High-throughput next-generation sequencing (NGS) identifies point mutations, copy number variations, and chromosomal rearrangements driving specific disease phenotypes.
            </p>
          </div>

          <div style="background:#F0FDFA; border-left:4px solid #0F766E; border-radius:0 8px 8px 0; padding:14px;">
            <strong style="color:#0F766E; font-size:13px; text-transform:uppercase;">Pharmacogenomics</strong>
            <p style="font-size:12.5px; color:#334155; line-height:1.6; margin:6px 0 0;">
              Genotyping hepatic cytochrome P450 enzymes (e.g. CYP2D6, CYP2C19) categorizes patients as poor, intermediate, extensive, or ultra-rapid metabolizers to calibrate personalized drug dosing.
            </p>
          </div>

          <div style="background:#F0FDFA; border-left:4px solid #0F766E; border-radius:0 8px 8px 0; padding:14px;">
            <strong style="color:#0F766E; font-size:13px; text-transform:uppercase;">Targeted Molecular Therapy</strong>
            <p style="font-size:12.5px; color:#334155; line-height:1.6; margin:6px 0 0;">
              Designing synthetic small-molecule inhibitors or monoclonal antibodies tailored to inhibit mutant oncogenic kinases (e.g. Imatinib for BCR-ABL, Trastuzumab for HER2+).
            </p>
          </div>
        </div>
      </div>

      <!-- SECTION 2: AI & MACHINE LEARNING IN HEALTHCARE -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          2. Artificial Intelligence in Diagnostics & Clinical Decision Support
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
          Deep learning models, particularly Convolutional Neural Networks (CNNs), excel at high-dimensional pattern recognition across large biomedical datasets:
        </p>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px; margin-bottom:18px;">
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:16px;">
            <strong style="color:#0F766E; font-size:14px;">Computer Vision in Medical Imaging</strong>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:6px 0 0;">
              Algorithms ingest millions of digitized chest radiographs, mammograms, and retinal fundus photographs. Layered mathematical kernels detect subtle pixel density gradients, flagging micro-nodules, diabetic retinopathy micro-aneurysms, and acute intracranial hemorrhages in seconds.
            </p>
          </div>

          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:16px;">
            <strong style="color:#0F766E; font-size:14px;">Clinical Decision Support Systems (CDSS)</strong>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:6px 0 0;">
              Electronic Health Records (EHR) cross-reference real-time patient telemetry, laboratory biochemistry, and pharmacy orders to alert clinicians to potential adverse drug-drug interactions, rising sepsis risk scores, and deteriorating hemodynamic trends.
            </p>
          </div>
        </div>

        <div style="background:#F0FDFA; border:1.5px solid #0F766E; border-radius:10px; padding:14px 18px;">
          <strong style="color:#0F766E; font-size:13.5px;">The Essential Principle of Human-in-the-Loop Oversight:</strong>
          <span style="font-size:13.5px; color:#334155; margin-left:6px; line-height:1.6;">
            AI in medicine is strictly an <em>augmentative decision-support aid</em>, never an autonomous physician substitute. Machine learning models predict statistical patterns based on past training data; they cannot synthesize holistic patient values, perform physical palpation, or assume ethical and legal accountability for patient care.
          </span>
        </div>
      </div>

      <!-- SECTION 3: INTERACTIVE VISUALIZER — AI MEDICAL IMAGING DEMO -->
      <div class="neet-card-standard" style="background:#ffffff; border:1.5px solid #0F766E; border-radius:16px; padding:26px; margin-bottom:30px; box-shadow:0 8px 24px rgba(15,118,110,0.08);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <div>
            <span style="font-size:12px; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:4px 12px; border-radius:999px; font-weight:800;">
              INTERACTIVE AI LAB
            </span>
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">
              AI Computer Vision & Physician Synthesis Simulator
            </h3>
          </div>
          <span style="font-size:12px; color:#64748B; font-weight:700;">4-Stage Algorithmic Pipeline</span>
        </div>

        <p style="font-size:14px; line-height:1.7; color:#334155; margin:0 0 16px;">
          Step through how a modern deep convolutional neural network processes a digital chest radiograph from raw pixel acquisition to feature extraction, candidate anomaly detection, and final human physician synthesis:
        </p>

        <!-- AI Simulator Container -->
        <div id="m6-ai-sim-container" style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:12px; padding:20px;">
          <!-- Visuals engine injects 4-step interactive pipeline -->
        </div>
      </div>

      <!-- SECTION 4: ALGORITHMIC BIAS & TRAINING COHORTS -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          3. Algorithmic Bias: Why Representative Training Data Matters
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
          A machine learning model is only as unbiased as the data from which it learns. If a diagnostic algorithm is trained predominantly on patients of a specific demographic, geographic, or socioeconomic background, its predictive accuracy degrades sharply when deployed in broader clinical settings:
        </p>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px; margin-bottom:18px;">
          <div style="background:#FEF2F2; border-left:4px solid #DC2626; border-radius:0 10px 10px 0; padding:16px;">
            <strong style="color:#B91C1C; font-size:14px;">The Dermatology Bias Case Study</strong>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:6px 0 0;">
              Early melanoma-detection CNNs trained on photographic datasets where >90% of lesions were from fair skin types (Fitzpatrick types I and II). When tested on darker skin types (Fitzpatrick V and VI), the false negative rate increased substantially because the model had never learned the distinctive visual features of acral lentiginous melanoma on dark epidermis.
            </p>
          </div>

          <div style="background:#F0FDFA; border-left:4px solid #0F766E; border-radius:0 10px 10px 0; padding:16px;">
            <strong style="color:#0F766E; font-size:14px;">The Solution: Representative Cohort Engineering</strong>
            <p style="font-size:13px; color:#334155; line-height:1.6; margin:6px 0 0;">
              High-performance biomedical AI requires multi-institutional, globally stratified training datasets. Data governance protocols must audit validation cohorts across age, biological sex, ancestral diversity, comorbidity profiles, and healthcare facility types (tertiary medical centers vs rural community clinics).
            </p>
          </div>
        </div>
      </div>

      <!-- SECTION 5: SCIENTIFIC THINKING — CORRELATION VS CAUSATION -->
      <div class="neet-card-standard" style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:26px; margin-bottom:26px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          4. Scientific Epistemology: Correlation Does NOT Equal Causation
        </h3>
        <p style="font-size:14.5px; line-height:1.75; color:#334155; margin:0 0 16px;">
          The single most vital skill for a future medical scientist is the ability to critically evaluate evidence and reject spurious claims. In health sciences, two variables frequently correlate strongly without any underlying causal relationship:
        </p>

        <!-- Epistemology Table -->
        <div style="overflow-x:auto; margin-bottom:16px;">
          <table style="width:100%; border-collapse:collapse; font-size:13px; text-align:left;">
            <thead>
              <tr style="background:#0F766E; color:#ffffff;">
                <th style="padding:10px 12px;">Concept</th>
                <th style="padding:10px 12px;">Scientific Definition</th>
                <th style="padding:10px 12px;">Classic Clinical Example</th>
              </tr>
            </thead>
            <tbody>
              <tr style="background:#F0FDFA; border-bottom:1px solid #CCFBF1;">
                <td style="padding:10px 12px; font-weight:700; color:#0F766E;">Statistical Correlation</td>
                <td style="padding:10px 12px; color:#334155;">A measurable mathematical association where two variables change together ($r \ne 0$). Does NOT explain mechanism.</td>
                <td style="padding:10px 12px; color:#334155;">Carrying a cigarette lighter in one's pocket correlates strongly with developing lung cancer.</td>
              </tr>
              <tr style="background:#ffffff; border-bottom:1px solid #E2E8F0;">
                <td style="padding:10px 12px; font-weight:700; color:#0F766E;">Confounding Variable</td>
                <td style="padding:10px 12px; color:#334155;">An unmeasured third factor associated with both the exposure and the outcome, creating a false illusion of direct causality.</td>
                <td style="padding:10px 12px; color:#334155;"><strong>Tobacco smoking</strong> is the confounder: smoking causes lighter possession AND directly causes lung carcinogenesis. Lighters do not cause cancer!</td>
              </tr>
              <tr style="background:#F0FDFA; border-bottom:1px solid #CCFBF1;">
                <td style="padding:10px 12px; font-weight:700; color:#0F766E;">Biological Causation</td>
                <td style="padding:10px 12px; color:#334155;">Direct physiological proof that altering variable A directly produces change in outcome B (Bradford Hill criteria).</td>
                <td style="padding:10px 12px; color:#334155;">Polycyclic aromatic hydrocarbons in tobacco smoke covalently form DNA adducts at codon 248 of the TP53 tumor suppressor gene, driving malignant transformation.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style="background:#F0FDFA; border-left:4px solid #16A34A; padding:12px 16px; border-radius:0 8px 8px 0;">
          <strong style="color:#166534; font-size:13.5px;">The Gold Standard for Proving Causality:</strong>
          <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
            To establish true causation, researchers conduct a <strong>Double-Blind Randomized Controlled Trial (RCT)</strong>. By randomizing participants to intervention versus placebo, baseline confounding variables (known and unknown) are distributed equally across both arms, isolating the causal effect of the experimental intervention.
          </span>
        </div>
      </div>

      <!-- SECTION 6: FOUR DETAILED WORKED EXAMPLES -->
      <div style="margin-bottom:30px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <h3 style="color:#0F766E; font-size:22px; margin:0;">
            Worked Scientific Thinking Examples
          </h3>
          <span style="font-size:12px; background:#CCFBF1; color:#0F766E; font-weight:800; padding:4px 10px; border-radius:999px;">
            4 Comprehensive Cases
          </span>
        </div>

        <!-- WORKED EXAMPLE 1 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 1: DATA INTERPRETATION
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Health Scatter Plot & Confounders</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: An observational cohort study tracks 20,000 adults over 10 years and plots daily coffee consumption (cups/day) against cardiovascular mortality on a scatter plot. The regression line reveals a statistically significant negative correlation ($r = -0.42, p < 0.001$), indicating that individuals drinking 3–4 cups of coffee per day have lower cardiovascular mortality than non-coffee drinkers. Can a public health agency conclude that drinking coffee directly protects the coronary arteries, and what confounding variables must be rigorously controlled?
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              $r = -0.42$ demonstrates an inverse observational association. An observational study cannot eliminate confounding variables or establish directional biological causation without controlling for lifestyle, socioeconomic status, and reverse causality.
            </p>
          </div>

          <!-- Embedded Visual Schematic -->
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px; margin-bottom:16px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase; display:block; margin-bottom:8px;">Confounding Variable Triangulation:</strong>
            <div style="font-family:monospace; font-size:13px; color:#0F766E; line-height:1.7;">
              [ Coffee Intake ] -------------------> [ Lower Heart Mortality ]<br>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;^&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;^<br>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;|<br>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;+------- [ CONVOLUTED CONFOUNDERS ] -------+<br>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;• Socioeconomic Status (Affordability/Healthcare access)<br>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;• Reverse Causation (Sick people avoid caffeine)<br>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;• Physical Activity & Dietary Fiber Co-factors
            </div>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Recognize study design limitations: This is a prospective observational cohort study, not a randomized controlled trial. Participants self-selected whether and how much coffee they drank.</p>
            <p><strong>Step 2:</strong> Identify potential "Sick Quitter" reverse causation: Patients diagnosed with severe hypertension, cardiac arrhythmias, or gastroesophageal reflux are often medically advised to stop drinking coffee. Consequently, the "zero-coffee" group may disproportionately harbor individuals with pre-existing heart disease, artificially skewing their mortality higher.</p>
            <p><strong>Step 3:</strong> Identify socioeconomic and lifestyle confounders: Regular daily coffee consumers may have higher average disposable income, better health insurance, lower rates of heavy manual labor stress, or higher consumption of heart-healthy dietary patterns.</p>
            <p><strong>Step 4:</strong> Conclude scientific recommendation: While the association is intriguing and hypothesis-generating, public health agencies cannot issue a causal health directive stating "drinking coffee cures heart disease" based solely on an observational scatter plot.</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              No. Correlation does not prove causation. Confounders such as reverse causation (unhealthy individuals avoiding caffeine), socioeconomic differences, and dietary patterns must be statistically adjusted using multivariable Cox regression before making any causal inferences.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Confusing a statistically significant p-value ($p < 0.001$) with clinical causation. A tiny p-value only proves that the observed correlation is unlikely due to random sampling chance; it does not prove that variable A causes variable B.
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> For decades, hormone replacement therapy (HRT) was correlated with lower heart disease in observational studies. When the randomized Women's Health Initiative (WHI) trial was conducted, HRT was found to actually *increase* stroke and cardiovascular risk; the earlier correlation had been entirely driven by higher socioeconomic status among HRT users.
          </div>
        </div>

        <!-- WORKED EXAMPLE 2 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 2: EXPERIMENTAL DESIGN
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Designing an RCT to Test a Health Claim</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: A supplement manufacturer advertises that "Compound Z drops fasting blood glucose by 40 mg/dL in type 2 diabetes patients." Design a randomized, double-blind, placebo-controlled clinical trial protocol to experimentally test whether Compound Z has a genuine causal hypoglycemic effect. Specify participant eligibility, randomization, blinding, and outcome measures.
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              An RCT requires an experimental arm (Compound Z) and an identical control arm (Placebo). Double-blinding prevents conscious or unconscious observer bias. Randomization balances confounding variables across groups.
            </p>
          </div>

          <!-- Embedded RCT Architecture -->
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px; margin-bottom:16px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase; display:block; margin-bottom:8px;">Standard Double-Blind RCT Architecture:</strong>
            <div style="display:flex; flex-direction:column; gap:6px; font-size:12.5px;">
              <div style="background:#ffffff; border:1px solid #CBD5E1; padding:8px 12px; border-radius:6px;">
                <strong>1. Eligible Cohort:</strong> 500 adult patients with confirmed Type 2 Diabetes (HbA1c 7.5–9.0%), matched for age and baseline diet.
              </div>
              <div style="background:#ffffff; border:1px solid #CBD5E1; padding:8px 12px; border-radius:6px;">
                <strong>2. Computerized 1:1 Randomization:</strong> Patients assigned randomly to Group A or Group B.
              </div>
              <div style="background:#ffffff; border:1px solid #CBD5E1; padding:8px 12px; border-radius:6px;">
                <strong>3. Double-Blinding:</strong> Group A receives Compound Z; Group B receives an identical inert cellulose capsule (Placebo). Neither patients nor treating physicians know group identity.
              </div>
              <div style="background:#ffffff; border:1px solid #CBD5E1; padding:8px 12px; border-radius:6px;">
                <strong>4. Primary Endpoint:</strong> Change in Glycated Hemoglobin (HbA1c) and fasting plasma glucose at 12 and 24 weeks.
              </div>
            </div>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Define the population and inclusion criteria: 500 patients with medically verified Type 2 Diabetes on stable metformin therapy to ensure internal validity.</p>
            <p><strong>Step 2:</strong> Implement computer-generated block randomization: Random allocation ensures that age, baseline BMI, exercise habits, and duration of diabetes are equally distributed between both arms, neutralizing confounders.</p>
            <p><strong>Step 3:</strong> Enforce strict double-blinding: The placebo capsule must have identical size, color, texture, and taste as Compound Z. Double-blinding prevents the placebo effect in patients (e.g. patients subconsciously improving diet because they believe they are taking a miracle pill) and prevents measurement bias in physicians.</p>
            <p><strong>Step 4:</strong> Statistical hypothesis testing: An independent Data Safety and Monitoring Board (DSMB) unblinds the data after 24 weeks. If the difference in mean glucose reduction between Compound Z and Placebo exceeds the pre-specified superiority margin with $p < 0.01$, a true biological causal effect is proven.</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              A randomized, double-blind, placebo-controlled trial with 500 patients over 24 weeks provides the gold-standard causal methodology to isolate Compound Z's biochemical effect from placebo response and confounding variables.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Suggesting a "before-and-after" study without a control group. In a single-arm study, the "Hawthorne effect" (patients improving because they know they are being monitored) frequently mimics drug efficacy.
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> Regulatory agencies such as the US FDA and European EMA mandate at least two independent Phase III randomized double-blind controlled trials before granting marketing approval for any new therapeutic entity.
          </div>
        </div>

        <!-- WORKED EXAMPLE 3 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 3: CLINICAL AI OVERSIGHT
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">AI Decision Support vs Clinical Responsibility</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: A hospital installs an FDA-cleared deep-learning AI system to triage emergency chest radiographs. At 02:00 AM, the AI flags a radiograph with a "92% probability of large tension pneumothorax" on an asymptomatic patient who was radiographed for mild back pain after lifting boxes. Describe the clinical workflow, physician responsibilities, and explain why acting purely on the AI prediction without clinical verification is a grave medical error.
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              A tension pneumothorax is an acute life-threatening surgical emergency characterized by hemodynamic collapse, tracheal deviation, and absent breath sounds. An asymptomatic, hemodynamically stable patient *cannot* physiologically have a true tension pneumothorax.
            </p>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Recognize the clinical triage role: The AI system serves as an early-warning prioritization tool, bumping suspected emergencies to the top of the radiologist's worklist.</p>
            <p><strong>Step 2:</strong> Immediate bedside clinical evaluation: The emergency physician immediately examines the patient. Physical findings: Blood pressure 124/80 mmHg, Heart rate 74 bpm, respiratory rate 14 breaths/min, oxygen saturation 99% on room air, bilateral equal breath sounds, midline trachea. The patient is calm and smiling.</p>
            <p><strong>Step 3:</strong> Radiographic re-inspection for image artifacts: The physician re-inspects the radiograph. A dark linear shadow crosses the left hemithorax, but lung markings (bronchovascular vessels) clearly extend *past* the line all the way to the lateral chest wall. The line represents a <strong>skin fold (pseudopneumothorax)</strong> or clothing wrinkle, which the AI convolutional filter misinterpreted as a visceral pleural edge.</p>
            <p><strong>Step 4:</strong> Conclude clinical synthesis: If the physician had blindly trusted the 92% AI probability, they would have performed an emergency needle decompression or chest tube thoracostomy, puncturing a healthy lung and creating an iatrogenic pneumothorax!</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              AI models are probabilistic pattern detectors susceptible to image artifacts (e.g. skin folds). The human physician must correlate the algorithm's alert with patient physical status and expert image review. The human clinician bears sole legal and ethical responsibility for patient intervention.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Believing that if an algorithm has a 92% confidence score, it is correct in 92% of bizarre edge cases. Neural network confidence outputs reflect mathematical distance from decision boundaries, not biological certainty.
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> "Automation bias"—the tendency of human operators to uncritically trust automated algorithmic outputs—is a recognized patient safety hazard under investigation by the WHO Global Observatory on AI in Health.
          </div>
        </div>

        <!-- WORKED EXAMPLE 4 -->
        <div class="neet-worked-example-card neet-worked-ex-card" style="border-left:6px solid #0F766E; background:#ffffff; border:1.5px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:22px; box-shadow:0 6px 18px rgba(15,118,110,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:800; padding:4px 12px; border-radius:999px;">
              WORKED CLINICAL EXAMPLE 4: ALGORITHMIC BIAS
            </span>
            <span style="font-size:12px; color:#64748B; font-weight:700;">Training Cohort Imbalance Analysis</span>
          </div>

          <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
            QUESTION / SCENARIO: A computer vision algorithm trained on 100,000 clinical dermatological photographs demonstrates an overall diagnostic sensitivity of 94.0% for detecting malignant melanoma. However, an audit reveals that 92% of the training dataset comprised fair skin types (Fitzpatrick types I and II), while only 2% represented dark skin types (Fitzpatrick types V and VI). When independently tested on 500 patients with dark skin, the model's sensitivity dropped to 61.0%. Explain the mathematical and computational mechanisms causing this performance drop, and propose three data science solutions.
          </h4>

          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 16px; margin-bottom:14px;">
            <strong style="color:#0F766E; font-size:12px; text-transform:uppercase;">What Do We Know?</strong>
            <p style="font-size:13.5px; color:#334155; margin:4px 0 0; line-height:1.6;">
              Deep convolutional neural networks minimize loss across the training distribution. In heavily imbalanced datasets, the network optimizes gradient descent for the majority class, treating minority classes as statistical noise.
            </p>
          </div>

          <div style="font-size:13.5px; color:#334155; line-height:1.7; margin-bottom:14px;">
            <p><strong>Step 1:</strong> Identify the loss optimization mechanism: With 92% fair skin images, the optimizer achieves a low global cross-entropy loss by fitting decision boundaries specifically to fair skin pigment contrasts, regardless of how poorly it performs on the 2% dark skin samples.</p>
            <p><strong>Step 2:</strong> Analyze optical and feature disparities: On light skin, melanoma lesions exhibit strong contrast against pale epidermis, with characteristic asymmetry, border irregularity, and multi-color variegation. On dark skin (high melanin concentration), contrast dynamics are markedly altered, and lesions frequently present with different morphology (e.g. acral lentiginous melanoma on palms, soles, and subungual nail beds), features never learned by the network.</p>
            <p><strong>Step 3:</strong> Formulate Solution 1 (Stratified Active Re-sampling): Curate balanced training cohorts with equal representation across all 6 Fitzpatrick phototypes, oversampling underrepresented groups.</p>
            <p><strong>Step 4:</strong> Formulate Solution 2 & 3 (Data Augmentation & Disaggregated Metric Reporting): Apply domain-adaptation transformations (varying baseline skin chromaticity) and mandate that diagnostic sensitivity and specificity must be audited and reported separately for each demographic subgroup before regulatory approval.</p>
          </div>

          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:10px 14px; border-radius:0 8px 8px 0; margin-bottom:12px;">
            <strong style="color:#166534; font-size:13px;">ANSWER / CONCLUSION:</strong>
            <span style="font-size:13.5px; color:#14532D; display:block; margin-top:2px;">
              Severe training cohort imbalance causes neural networks to optimize exclusively for majority demographic patterns. Resolving algorithmic bias requires stratified representative data collection, targeted data augmentation, and mandatory disaggregated performance validation across diverse populations.
            </span>
          </div>

          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:8px 14px; border-radius:0 8px 8px 0; font-size:13px; color:#991B1B; margin-bottom:8px;">
            <strong>Common Student Mistake:</strong> Evaluating machine learning models using single aggregate accuracy scores (e.g. "94% accurate overall") without examining disaggregated performance metrics across demographic subgroups.
          </div>
          <div style="font-size:12.5px; color:#64748B;">
            <strong>Real-World Medical Connection:</strong> International AI ethics guidelines (e.g. WHO Guidance on Ethics and Governance of AI for Health) now mandate representative training data and algorithmic audits to prevent perpetuating health disparities.
          </div>
        </div>
      </div>

      <!-- SECTION 7: GUIDED PRACTICE -->
      <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:14px; padding:24px; margin-bottom:28px; box-shadow:0 4px 14px rgba(15,118,110,0.06);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <span style="font-size:12px; color:#166534; background:#DCFCE7; border:1px solid #BBF7D0; padding:4px 12px; border-radius:999px; font-weight:800;">
            GUIDED PRACTICE CASE
          </span>
          <span style="font-size:12px; color:#64748B; font-weight:700;">Progressive Hint System</span>
        </div>

        <h4 style="font-size:17px; color:#12355B; margin:0 0 10px;">
          Practice Problem: Deconstructing a Sensational Health Headline
        </h4>
        <p style="font-size:14px; color:#334155; line-height:1.7; margin:0 0 14px;">
          A national news outlet publishes the headline: <em>"Eating Organic Blueberries Halves Risk of Developing Alzheimer's Disease, 20-Year Study Confirms!"</em> Reading the underlying scientific paper reveals an observational questionnaire tracking 5,000 retirees where frequent blueberry consumption was associated with lower dementia diagnosis ($HR = 0.52$). Deconstruct this headline using the principles of scientific thinking.
        </p>

        <!-- Progressive Hints -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
          <button type="button" id="btn-m6-ch7-hint1" class="m6-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 1: Observational vs Interventional</button>
          <button type="button" id="btn-m6-ch7-hint2" class="m6-hint-btn" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:8px; padding:8px 14px; font-size:12.5px; font-weight:700; cursor:pointer;">Hint 2: Healthy User Confounders</button>
          <button type="button" id="btn-m6-ch7-hint-sol" class="m6-hint-btn" style="background:#12355B; color:#FFFFFF; border:none; border-radius:8px; padding:8px 16px; font-size:12.5px; font-weight:700; cursor:pointer;">Reveal Complete Solution</button>
        </div>

        <div id="m6-ch7-hint-panel" style="display:none; background:#F0FDFA; border:1.5px solid #0F766E; border-radius:10px; padding:16px; animation:fadeIn 0.2s ease;"></div>
      </div>

      <!-- SECTION 8: INTERACTIVE CHALLENGES -->
      <div style="margin-bottom:30px;">
        <h3 style="color:#0F766E; font-size:20px; margin:0 0 14px;">
          5. Interactive Scientific Challenges
        </h3>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:18px;">
          <!-- CHALLENGE 1 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 1</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Causation vs Correlation</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              Which study design is scientifically required to prove that an experimental drug causes a clinical reduction in viral load?
            </p>
            <div style="display:flex; flex-direction:column; gap:6px;">
              <button type="button" class="m6-ch7-c1-btn" data-ans="rct" style="background:#0F766E; color:#ffffff; border:none; border-radius:6px; padding:8px 10px; font-size:12px; font-weight:700; text-align:left; cursor:pointer;">
                Double-Blind Randomized Controlled Trial (RCT)
              </button>
              <button type="button" class="m6-ch7-c1-btn" data-ans="survey" style="background:#F8FAFC; border:1px solid #CBD5E1; color:#334155; border-radius:6px; padding:8px 10px; font-size:12px; font-weight:700; text-align:left; cursor:pointer;">
                Online self-reported patient social media survey
              </button>
            </div>
            <div id="m6-ch7-c1-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
          </div>

          <!-- CHALLENGE 2 -->
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:12px; padding:20px; box-shadow:0 4px 12px rgba(15,118,110,0.06);">
            <div style="font-size:11.5px; color:#0F766E; font-weight:800; text-transform:uppercase; margin-bottom:6px;">Challenge 2</div>
            <h4 style="font-size:16px; color:#12355B; margin:0 0 8px;">Pharmacogenomics Principle</h4>
            <p style="font-size:13px; color:#334155; line-height:1.5; margin:0 0 12px;">
              Why do two patients receiving the exact same dose of a prodrug experience completely different therapeutic outcomes?
            </p>
            <div style="display:flex; flex-direction:column; gap:6px;">
              <button type="button" class="m6-ch7-c2-btn" data-ans="cyp" style="background:#0F766E; color:#ffffff; border:none; border-radius:6px; padding:8px 10px; font-size:12px; font-weight:700; text-align:left; cursor:pointer;">
                Genomic variations in liver cytochrome P450 enzymes alter hepatic drug metabolism rates
              </button>
              <button type="button" class="m6-ch7-c2-btn" data-ans="color" style="background:#F8FAFC; border:1px solid #CBD5E1; color:#334155; border-radius:6px; padding:8px 10px; font-size:12px; font-weight:700; text-align:left; cursor:pointer;">
                The color of the patient's clothing neutralizes the chemical bonds
              </button>
            </div>
            <div id="m6-ch7-c2-fb" style="display:none; margin-top:10px; font-size:12.5px; padding:8px 12px; border-radius:6px;"></div>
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
            <h3 style="font-size:20px; color:#12355B; margin:6px 0 0;">Knowledge Check: Future of Medicine</h3>
          </div>
          <span style="font-size:12px; color:#64748B; font-weight:700;">4 High-Yield MCQs</span>
        </div>

        <form id="m6-ch7-quiz-form">
          <!-- Q1 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 1 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              What is the primary objective of precision medicine?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch7_q1" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Precision medicine utilizes individual genetic sequencing, environmental exposures, and lifestyle variables to target clinical treatments specifically suited to a patient's molecular profile.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch7_q1" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Giving every hospital patient the exact same dosage of penicillin regardless of illness.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch7_q1" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Replacing all hospital surgeries with psychological meditation apps.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch7_q1" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Preventing all scientific research into human genetics.</span>
              </label>
            </div>
            <div id="m6-ch7-q1-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q2 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 2 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              How do machine learning models assist radiologists in medical imaging?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch7_q2" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. By automatically performing open-heart surgeries without human doctors present.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch7_q2" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Machine learning models analyze complex pixel patterns in imaging datasets to flag potential anomalies, serving as clinical decision-support aids that always require expert human physician oversight.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch7_q2" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. By deleting patient medical records to reduce computer memory usage.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch7_q2" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. By firing ionizing gamma radiation at hospital ward walls.</span>
              </label>
            </div>
            <div id="m6-ch7-q2-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q3 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:16px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 3 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              What is algorithmic bias in medical artificial intelligence?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch7_q3" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. The electrical resistance inside computer silicon microchips.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch7_q3" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. When computers run out of battery during winter storms.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch7_q3" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Algorithmic bias occurs when training cohorts under-represent certain demographic or physiological populations, causing machine learning models to exhibit elevated error rates in those groups.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch7_q3" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. A software bug that turns all monitor displays green.</span>
              </label>
            </div>
            <div id="m6-ch7-q3-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <!-- Q4 -->
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:20px;">
            <div style="font-size:12px; color:#0F766E; font-weight:800; margin-bottom:4px;">QUESTION 4 OF 4</div>
            <p style="font-size:14.5px; color:#1E293B; font-weight:700; margin:0 0 12px; line-height:1.5;">
              Why can a strong observational correlation never prove that an exposure causes a medical outcome?
            </p>
            <div class="m6-opt-group" style="display:flex; flex-direction:column; gap:8px;">
              <label class="m6-opt-card" data-opt-key="A" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch7_q4" value="A" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">A. Because mathematics does not exist in living biological systems.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="B" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch7_q4" value="B" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">B. Because observational studies are always written in foreign languages.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="C" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch7_q4" value="C" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">C. Because all clinical patients lie during health questionnaires.</span>
              </label>
              <label class="m6-opt-card" data-opt-key="D" style="display:flex; align-items:center; gap:10px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:8px; padding:10px 14px; cursor:pointer;">
                <input type="radio" name="m6_ch7_q4" value="D" style="pointer-events:none;">
                <span style="font-size:13.5px; color:#334155; pointer-events:none;">D. Observational correlation indicates only a statistical association between variables; rigorous experimental control and mechanistic biological evidence are required to substantiate causation.</span>
              </label>
            </div>
            <div id="m6-ch7-q4-fb" class="m6-q-feedback" style="display:none; margin-top:10px; font-size:13px; padding:10px 14px; border-radius:8px;"></div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
            <button type="button" id="btn-submit-m6-ch7-quiz" class="btn-submit-m6-quiz" data-ch="7" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 28px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
              Submit Chapter 7 Assessment
            </button>
            <div id="m6-ch7-quiz-score-badge" style="display:none; font-size:14px; font-weight:800; padding:6px 16px; border-radius:999px;"></div>
          </div>
        </form>
      </div>

      <!-- SECTION 10: SUMMARY & COMPLETION -->
      <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:16px; padding:26px; margin-bottom:30px;">
        <h4 style="font-size:18px; color:#0F766E; margin:0 0 10px;">Chapter 7 Summary: What You Can Now Explain</h4>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; margin-bottom:18px;">
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Explain how pharmacogenomics and molecular profiling enable precision medicine.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Describe how deep learning computer vision assists medical imaging diagnosis.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Identify and mitigate algorithmic bias through representative training cohorts.
          </div>
          <div style="background:#ffffff; border:1px solid #CCFBF1; border-radius:8px; padding:10px 14px; font-size:13px; color:#334155;">
            • Apply rigorous scientific thinking to separate correlation from causation.
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <span style="font-size:13px; color:#115E59; font-weight:700;">Complete Chapter 7 to record verified progress in your student profile:</span>
          <button type="button" id="btn-complete-neet-m6-ch7" class="btn-complete-neet-m6-ch" data-ch="7" style="background:#0F766E; color:#FFFFFF; border:none; border-radius:10px; padding:12px 24px; font-size:14px; font-weight:800; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
            Complete Chapter 7 & Return to Overview
          </button>
        </div>
      </div>

    </div>
  `;
};


// ================= SECTION 9: CORE RUNTIME, ROUTING & DISPATCHER ================


// =========================================================================
// NEET FOUNDATION MODULE 6: CORE ROUTING, BIG MODULE MOCK & EVENT DELEGATION
// MEDICAL SCIENCE, HEALTH & THE HUMAN BODY INTEGRATION
// =========================================================================

(function() {
  // -----------------------------------------------------------------------
  // 1. CHAPTER CATALOG METADATA (7 CHAPTERS)
  // -----------------------------------------------------------------------
  window.NEET_M6_CHAPTERS = [
    {
      num: 1,
      id: 146,
      title: "HEALTH, DISEASE & THE HUMAN BODY",
      subtitle: "Homeostasis, Body Systems & Physiological Integration",
      estTime: "50 mins",
      summary: "Health as dynamic equilibrium, anatomical hierarchy, 11 organ systems, multi-system integration during exertion, homeostatic feedback loops, and root causes of disease.",
      objectives: [
        "Define health and physiological homeostasis across cellular and systemic levels",
        "Survey the primary roles and anatomical components of the 11 organ systems",
        "Model real-time multi-system physiological integration during physical exertion",
        "Differentiate objective physical signs from subjective patient symptoms"
      ]
    },
    {
      num: 2,
      id: 147,
      title: "MICROORGANISMS — THE INVISIBLE WORLD",
      subtitle: "Bacterial, Viral, Fungal & Parasitic Biology",
      estTime: "55 mins",
      summary: "Prokaryotes vs acellular viruses, fungi, protozoa, beneficial human microbiota, selective antimicrobial pharmacology, and antibiotic resistance mechanisms.",
      objectives: [
        "Compare cellular structures of bacteria, viruses, fungi, and protozoa",
        "Explain the vital metabolic and protective roles of the human gut microbiome",
        "Understand selective toxicity mechanisms of antimicrobial medications",
        "Analyze the biological drivers and clinical impact of antimicrobial resistance (AMR)"
      ]
    },
    {
      num: 3,
      id: 148,
      title: "THE IMMUNE SYSTEM — HOW THE BODY DEFENDS ITSELF",
      subtitle: "Innate Barriers, Adaptive Immunity & Immunological Memory",
      estTime: "55 mins",
      summary: "Anatomical barriers, innate phagocytosis, complement cascade, inflammation, antigen presentation, B-cell humoral antibodies, T-cell cell-mediated immunity, and vaccination kinetics.",
      objectives: [
        "Distinguish anatomical barriers, innate immunity, and adaptive defense",
        "Describe how macrophages and neutrophils phagocytose pathogens",
        "Differentiate humoral antibody immunity from cell-mediated cytotoxicity",
        "Explain primary and secondary immunological memory during vaccination"
      ]
    },
    {
      num: 4,
      id: 149,
      title: "INFECTIOUS DISEASES & EPIDEMIOLOGY",
      subtitle: "Transmission Chains, Public Health & Outbreak Control",
      estTime: "50 mins",
      summary: "The 6-step chain of infection, direct vs indirect transmission, R0 reproduction number, outbreak containment strategies, herd immunity thresholds, and vector control.",
      objectives: [
        "Trace pathogen transit through the six links in the chain of infection",
        "Model epidemic transmission speed and population spread using R0",
        "Calculate theoretical herd immunity thresholds: H = 1 - 1/R0",
        "Design targeted public health interventions to interrupt specific transmission links"
      ]
    },
    {
      num: 5,
      id: 150,
      title: "DIAGNOSTIC THINKING & MEDICAL INVESTIGATIONS",
      subtitle: "Clinical History, Physical Exam, Laboratory Tests & Imaging",
      estTime: "50 mins",
      summary: "The 4-step diagnostic hierarchy (history, examination, lab tests, imaging), sensitivity vs specificity (SnNOut / SpPIn), interpreting reference ranges, and choosing appropriate modalities.",
      objectives: [
        "Understand the structured hierarchy of clinical diagnostic investigations",
        "Calculate and interpret clinical test sensitivity, specificity, and predictive values",
        "Compare non-ionizing ultrasound and MRI with ionizing radiography and CT",
        "Synthesize clinical findings to avoid diagnostic fixation and cognitive bias"
      ]
    },
    {
      num: 6,
      id: 174,
      title: "LIFESTYLE, NON-COMMUNICABLE DISEASES & PREVENTION",
      subtitle: "Cardiovascular, Metabolic, Respiratory & Oncological Pathology",
      estTime: "50 mins",
      summary: "Chronic multifactorial diseases, atherosclerosis pathophysiology, type 2 diabetes insulin resistance, COPD alveolar destruction, carcinogenesis biology, and organ-system integration.",
      objectives: [
        "Distinguish acute infectious pathogens from chronic multifactorial NCDs",
        "Trace atherosclerotic plaque accumulation from endothelial injury to infarction",
        "Explain cellular insulin receptor resistance and downstream micro/macrovascular damage",
        "Differentiate modifiable behavioral risk factors from non-modifiable genetic risk"
      ]
    },
    {
      num: 7,
      id: 175,
      title: "FRONTIERS OF MEDICINE & SCIENTIFIC INQUIRY",
      subtitle: "Biotechnology, Genomics, Artificial Intelligence & Bioethics",
      estTime: "50 mins",
      summary: "CRISPR-Cas9 gene editing, mRNA therapeutic platforms, artificial intelligence diagnostic assistance, the hierarchy of scientific evidence (RCTs vs anecdotes), and biomedical ethics.",
      objectives: [
        "Explain molecular mechanisms of CRISPR-Cas9 targeted genome modification",
        "Understand synthetic mRNA lipid nanoparticle delivery and translation",
        "Appraise the strengths and limitations of machine learning in clinical radiology",
        "Apply the 4 core bioethical principles: autonomy, beneficence, non-maleficence, justice"
      ]
    }
  ];

  // Helper safe refresh for Module 6 views
  function safeRefreshM6() {
    if (typeof window.refreshNEETView === "function") {
      window.refreshNEETView();
    } else if (typeof window.switchView === "function") {
      window.switchView("neet");
    } else if (typeof window.renderApp === "function") {
      window.renderApp();
    }
  }

  // -----------------------------------------------------------------------
  // 2. RENDER MODULE 6 DETAIL OVERVIEW (With Big Module Mock Card)
  // -----------------------------------------------------------------------
  window.renderNEETM6ModuleDetail = function(state) {
    if (!state) state = window.AppState || {};
    const chapters = window.NEET_M6_CHAPTERS;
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
              <span style="font-weight:700; color:#0F766E;">Content:</span> Clinical Simulation & 4 MCQs
            </div>
            <button class="neet-btn-open-chapter" data-mod="6" data-seq="${ch.num}" style="width:100%; padding:11px 16px; font-size:13.5px; font-weight:850; border-radius:10px; border:none; background:${isDone ? '#166534' : '#0F766E'}; color:#FFFFFF; cursor:pointer; box-shadow:0 4px 12px rgba(15,118,110,0.2); transition:all 0.2s ease;">
              ${isDone ? 'Review Chapter 0' + ch.num : 'Start Chapter 0' + ch.num} &rarr;
            </button>
          </div>
        </div>
      `;
    }).join("");

    // Module 6 Big Mock Milestone Assessment Card logic
    const studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 1;
    const mockStatus = (state && state.neetM6MockStatus) || (window.AppState && window.AppState.neetM6MockStatus);

    if (!mockStatus && !window._loadingNEETM6MockStatus) {
      window._loadingNEETM6MockStatus = true;
      fetch(`/api/neet/modules/6/mock/status?studentId=${studentId}`)
        .then(r => r.json())
        .then(d => {
          window._loadingNEETM6MockStatus = false;
          if (d && d.success) {
            if (state) state.neetM6MockStatus = d;
            if (window.AppState) window.AppState.neetM6MockStatus = d;
            safeRefreshM6();
          }
        })
        .catch(() => { window._loadingNEETM6MockStatus = false; });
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
      statusBadgeHtml = `<span style="background:#DCFCE7; color:#166534; border:1px solid #BBF7D0; padding:4px 12px; border-radius:999px; font-size:11.5px; font-weight:850;">MODULE 6 MOCK PASSED ✓ (${bestScore}/30)</span>`;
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
      <div id="neet-m6-mock-banner-card" style="background: linear-gradient(135deg, #F0FDFA 0%, #E8F7F3 50%, #E0F2FE 100%); border: 2px solid #0F766E; border-radius: 20px; padding: 28px 32px; box-shadow: 0 10px 25px -5px rgba(15, 118, 110, 0.12); margin-top:36px;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:20px;">
          <div style="max-width:740px;">
            <div style="display:inline-flex; align-items:center; gap:8px; background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:12px;">
              ${window.getNEETIcon("award", 13, 2, "#ffffff")}
              <span>NEET Foundation • Module 6 Milestone Assessment</span>
            </div>
            <h2 style="font-size:24px; font-weight:900; color:#12355B; margin:0 0 8px; line-height:1.3;">
              MODULE 6 BIG MODULE MOCK
            </h2>
            <div style="font-size:16px; font-weight:800; color:#0F766E; margin-bottom:10px;">
              Medical Science, Health & The Human Body Integration
            </div>
            <p style="font-size:14px; line-height:1.6; color:#334155; margin:0 0 16px;">
              Comprehensive assessment evaluating your understanding of medicine as art and science, pathogenic classification and selective antimicrobial mechanisms, innate vs adaptive immunology, chain of infection and public health control, clinical diagnostic reasoning and lab interpretation, non-communicable lifestyle disease pathophysiology, and biomedical frontiers across all 7 Module 6 chapters.
            </p>

            <!-- Topics Covered -->
            <div style="margin-bottom:16px;">
              <strong style="font-size:12.5px; color:#12355B; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:8px;">Topics Assessed:</strong>
              <div style="display:flex; flex-wrap:wrap; gap:6px;">
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">Health & Body Systems</span>
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">Microorganisms & Pathogens</span>
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">The Immune System & Defense</span>
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">Infectious Diseases & Epidemiology</span>
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">Diagnostic Thinking & Tests</span>
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">Lifestyle & Non-Communicable Diseases</span>
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">Frontiers of Modern Medicine</span>
              </div>
            </div>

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
              <span style="background:#ffffff; border:1px solid #CBD5E1; color:#166534; padding:5px 12px; border-radius:8px; display:inline-flex; align-items:center; gap:6px;">
                ${window.getNEETIcon("check-circle", 13, 2, "#166534")}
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
            <button id="btn-start-neet-m6-mock" class="neet-btn-start-mock" data-mod="6" style="background:#0F766E; color:#ffffff; border:none; border-radius:12px; padding:14px 28px; font-size:15px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 6px 18px rgba(15, 118, 110, 0.25); transition:all 0.2s ease;">
              <span>${btnText}</span>
              ${window.getNEETIcon("arrow-right", 16, 2.5, "#ffffff")}
            </button>
            ${attemptsCount > 0 && mockStatus && mockStatus.latestAttempt ? `
              <button id="btn-view-neet-m6-latest-result" class="neet-btn-view-result" data-att-id="${mockStatus.latestAttempt.id}" data-mod="6" style="background:transparent; color:#0F766E; border:1.5px solid #0F766E; border-radius:8px; padding:6px 14px; font-size:12px; font-weight:800; cursor:pointer;">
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
            <button class="neet-btn-back-to-modules" style="background:none; border:none; color:#0F766E; font-size:13px; font-weight:800; cursor:pointer; padding:0; display:flex; align-items:center; gap:4px;">
              ← Back to All NEET Modules
            </button>
            <span>/</span>
            <span>Module 06</span>
          </div>
          <div style="font-size:12px; font-weight:800; color:#0F766E; background:#F0FDFA; border:1px solid #99F6E4; padding:5px 12px; border-radius:999px;">
            NEET Foundation 2026 Curriculum
          </div>
        </div>

        <!-- HERO HEADER -->
        <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 50%, #12355B 100%); border-radius:24px; padding:40px 36px; color:#FFFFFF; margin-bottom:34px; box-shadow:0 12px 34px rgba(15, 118, 110, 0.22); position:relative; overflow:hidden;">
          <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.18); padding:6px 14px; border-radius:999px; font-size:12px; font-weight:850; letter-spacing:0.5px; margin-bottom:14px;">
            <span>NEET FOUNDATION • MODULE 06</span>
          </div>
          <h1 style="font-size:32px; font-weight:900; margin:0 0 12px; line-height:1.25; color:#FFFFFF !important;">
            Medical Science, Health & The Human Body Integration
          </h1>
          <p style="font-size:16px; line-height:1.75; max-width:860px; margin:0 0 24px; opacity:0.95; color:#E8F7F3;">
            From understanding the human body to understanding modern healthcare: explore human physiological systems integration, microbiology, immunology, infectious disease epidemiology, scientific medical diagnosis, biomedical technology, genomics, and artificial intelligence in medicine.
          </p>

          <!-- STATS BANNER -->
          <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:14px; max-width:880px;">
            <div style="background:rgba(255,255,255,0.14); border-radius:12px; padding:12px 16px; backdrop-filter:blur(6px);">
              <div style="font-size:22px; font-weight:900; color:#FFFFFF;">7 Chapters</div>
              <div style="font-size:12px; color:#CCFBF1; font-weight:700;">Complete Curriculum</div>
            </div>
            <div style="background:rgba(255,255,255,0.14); border-radius:12px; padding:12px 16px; backdrop-filter:blur(6px);">
              <div style="font-size:22px; font-weight:900; color:#FFFFFF;">28+ Cases</div>
              <div style="font-size:12px; color:#CCFBF1; font-weight:700;">Structured Worked Examples</div>
            </div>
            <div style="background:rgba(255,255,255,0.14); border-radius:12px; padding:12px 16px; backdrop-filter:blur(6px);">
              <div style="font-size:22px; font-weight:900; color:#FFFFFF;">7 Sim Labs</div>
              <div style="font-size:12px; color:#CCFBF1; font-weight:700;">Interactive Engines</div>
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

        <!-- MODULE 6 BIG MOCK MILESTONE ASSESSMENT CARD -->
        ${mockBannerHTML}

      </div>
    `;
  };

  // -----------------------------------------------------------------------
  // 3. RENDER MODULE 6 CHAPTER VIEW
  // -----------------------------------------------------------------------
  window.renderNEETM6ChapterView = function(state, chSeq = 1) {
    const seq = parseInt(chSeq, 10) || 1;
    const chapters = window.NEET_M6_CHAPTERS;
    const chMeta = chapters.find(c => c.num === seq) || chapters[0];

    // Clean up any ongoing animations from previous chapters
    if (typeof window.cancelNEETM6Anims === "function") {
      window.cancelNEETM6Anims();
    }

    let html = "";
    if (seq === 1 && typeof window.renderNEETM6Chapter1 === "function") {
      html = window.renderNEETM6Chapter1();
    } else if (seq === 2 && typeof window.renderNEETM6Chapter2 === "function") {
      html = window.renderNEETM6Chapter2();
    } else if (seq === 3 && typeof window.renderNEETM6Chapter3 === "function") {
      html = window.renderNEETM6Chapter3();
    } else if (seq === 4 && typeof window.renderNEETM6Chapter4 === "function") {
      html = window.renderNEETM6Chapter4();
    } else if (seq === 5 && typeof window.renderNEETM6Chapter5 === "function") {
      html = window.renderNEETM6Chapter5();
    } else if (seq === 6 && typeof window.renderNEETM6Chapter6 === "function") {
      html = window.renderNEETM6Chapter6();
    } else if (seq === 7 && typeof window.renderNEETM6Chapter7 === "function") {
      html = window.renderNEETM6Chapter7();
    } else {
      html = `<div style="padding:40px; text-align:center; color:#64748B;">Chapter ${seq} is being prepared.</div>`;
    }

    // Initialize the chapter visualizer once rendered into DOM
    setTimeout(() => {
      if (typeof window.initNEETM6Visualizer === "function") {
        window.initNEETM6Visualizer(seq);
      }
    }, 60);

    return html;
  };

  // -----------------------------------------------------------------------
  // 4. RENDER MODULE 6 BIG MOCK EXAM VIEW (30 Questions, 40-minute timer)
  // -----------------------------------------------------------------------
  window.renderNEETM6MockExamHTML = function(state, modSeq = 6) {
    if (!state) state = window.AppState || {};
    const mock = state.activeNEETMock || (window.AppState && window.AppState.activeNEETMock);
    if (!mock || !mock.questions || mock.questions.length === 0) {
      return `
        <div style="padding:60px 20px; text-align:center; max-width:600px; margin:0 auto;">
          <div class="spinner color-primary" style="margin:0 auto 16px;"></div>
          <h3 style="font-size:18px; font-weight:800; color:#12355B;">Loading Module 6 Big Mock...</h3>
          <p style="color:#64748B; font-size:14px;">Preparing 30 foundational questions on Medical Science, Health & The Human Body Integration and server timer.</p>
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

    // Module 6 Exact 7 Chapter Names
    const chNames = [
      "Health, Disease & The Human Body — Systems Integration",
      "Microorganisms — The Invisible World & Pathogenic Biology",
      "The Immune System — Innate, Adaptive & Memory Defense",
      "Infectious Diseases & Public Health Epidemiology",
      "Diagnostic Thinking — Clinical Logic, Tests & Imaging",
      "Lifestyle, Non-Communicable Diseases & Organ Pathology",
      "Frontiers of Modern Medicine — Genomics, AI & Ethics"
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
              ${window.getNEETIcon("award", 28, 2, "#0F766E")}
            </div>
            <h3 style="font-size:20px; font-weight:900; color:#12355B; margin:0 0 10px;">
              Submit Module 6 Big Mock?
            </h3>
            <p style="font-size:14px; color:#475569; margin:0 0 20px; line-height:1.6;">
              You have answered <strong style="color:#0F766E;">${answeredCount} out of ${totalQ}</strong> questions.<br/>
              ${unansweredCount > 0 
                ? `<span style="display:inline-block; margin-top:10px; color:#B45309; font-weight:750; background:#FEF3C7; border:1px solid #FDE68A; padding:6px 14px; border-radius:8px; font-size:13px;">You have ${unansweredCount} unanswered question${unansweredCount > 1 ? 's' : ''}.</span>` 
                : '<span style="display:inline-block; margin-top:10px; color:#166534; font-weight:750; background:#DCFCE7; border:1px solid #BBF7D0; padding:6px 14px; border-radius:8px; font-size:13px;">All 30 questions answered!</span>'}
            </p>

            <div style="display:flex; gap:12px; justify-content:center; align-items:center;">
              <button id="btn-cancel-neet-mock-submit" class="neet-btn-cancel-submit" style="padding:10px 18px; font-weight:750; font-size:13.5px; border-radius:10px; cursor:pointer; border:1.5px solid #CBD5E1; background:#ffffff; color:#475569;">
                Cancel & Continue Test
              </button>
              <button id="btn-confirm-neet-mock-submit" class="neet-btn-confirm-submit" style="padding:10px 22px; background:#0F766E; border:1.5px solid #0F766E; color:#ffffff; font-weight:850; font-size:13.5px; border-radius:10px; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
                Submit Final Mock &rarr;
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
              MEDICAL SCIENCE & INTEGRATION • MODULE 6 BIG MOCK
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
                    Clear Selection
                  </button>
                  <button id="btn-neet-mock-next" style="padding:10px 22px; font-size:13.5px; font-weight:850; border-radius:8px; border:none; background:#0F766E; color:#ffffff; cursor:pointer; box-shadow:0 4px 12px rgba(15,118,110,0.25);">
                    ${qIndex === totalQ - 1 ? 'Review & Submit &rarr;' : 'Next Question &rarr;'}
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
  // 5. RENDER MODULE 6 BIG MOCK RESULT DASHBOARD
  // -----------------------------------------------------------------------
  window.renderNEETM6MockResultHTML = function(state, modSeq = 6) {
    if (!state) state = window.AppState || {};
    const res = state.neetMockResult || (window.AppState && window.AppState.neetMockResult);
    if (!res) {
      return `
        <div style="padding:60px 20px; text-align:center; max-width:600px; margin:0 auto;">
          <p style="color:#64748B;">No mock test result found for Module 6.</p>
          <button id="btn-back-to-module6-from-result" class="neet-btn-back-module" data-mod="6" style="background:#0F766E; color:#ffffff; border:none; padding:10px 20px; border-radius:8px; font-weight:800; cursor:pointer;">
            ← Return to Module 6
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
            ${isUser && !isRight ? `<span style="font-size:11px; font-weight:850; color:#991B1B; background:#FEE2E2; padding:2px 8px; border-radius:4px;">Your Choice</span>` : ''}
          </div>
        `;
      }).join("");

      return `
        <div class="neet-review-card" style="background:#ffffff; border:1.5px solid ${isCorrect ? '#86EFAC' : (isUnanswered ? '#CBD5E1' : '#FECACA')}; border-radius:16px; padding:24px; margin-bottom:20px; box-shadow:0 4px 14px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
            <div style="display:flex; align-items:center; gap:10px;">
              <span style="background:${isCorrect ? '#DCFCE7' : (isUnanswered ? '#F1F5F9' : '#FEE2E2')}; color:${isCorrect ? '#166534' : (isUnanswered ? '#475569' : '#991B1B')}; font-weight:850; font-size:12px; padding:4px 10px; border-radius:6px;">
                Q${qNum} • ${isCorrect ? 'Correct ✓' : (isUnanswered ? 'Unanswered' : 'Incorrect ✗')}
              </span>
              <span style="font-size:12px; font-weight:750; color:#64748B;">Chapter 0${r.chapter_order}</span>
            </div>
            <span style="font-size:11px; font-weight:750; color:#64748B; background:#F8FAFC; border:1px solid #E2E8F0; padding:3px 8px; border-radius:6px;">
              ${diff}
            </span>
          </div>

          <div style="font-size:15px; font-weight:750; color:#0F172A; line-height:1.6; margin-bottom:18px;">
            ${r.question_text.replace(/\n/g, "<br/>")}
          </div>

          <!-- Options Breakdown -->
          <div style="margin-bottom:16px;">
            ${optReviewHTML}
          </div>

          <!-- Medical / Scientific Rationale Explanation -->
          <div style="background:#F0FDFA; border-left:4px solid #0F766E; border-radius:0 10px 10px 0; padding:14px 18px; margin-top:14px;">
            <div style="font-size:12px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
              Scientific Rationale & Pedagogical Breakdown:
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
          <button id="btn-back-to-module6-from-result" style="background:none; border:none; padding:0; color:#0F766E; cursor:pointer; font-weight:800; display:inline-flex; align-items:center; gap:4px;">
            ${window.getNEETIcon("arrow-left", 14, 2, "#0F766E")}
            <span>Back to Module 6 Overview</span>
          </button>
        </div>

        <!-- HERO SCORE CARD -->
        <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 50%, #12355B 100%); border-radius:24px; padding:36px 40px; color:#ffffff; box-shadow:0 12px 36px rgba(15,118,110,0.22); margin-bottom:32px;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:24px;">
            <div>
              <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.16); padding:4px 12px; border-radius:999px; font-size:11.5px; font-weight:850; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:12px;">
                ${window.getNEETIcon("award", 13, 2, "#ffffff")}
                <span>Module 6 Milestone Result</span>
              </div>
              <h1 style="font-size:32px; font-weight:900; margin:0 0 6px; line-height:1.2;">
                ${isPass ? "Congratulations! Milestone Passed" : "Assessment Complete • Keep Practicing"}
              </h1>
              <div style="font-size:15px; color:#E6F4F1; max-width:650px; line-height:1.6;">
                ${isPass 
                  ? "You have demonstrated strong foundational mastery across Medical Science, Health & The Human Body Integration. Excellent preparation for clinical medicine and NEET reasoning!"
                  : "You achieved a commendable score, but did not meet the 70% threshold (21/30). Review the detailed rationale below and retake when ready."}
              </div>
            </div>

            <!-- Score Circular Badge -->
            <div style="background:rgba(255,255,255,0.12); border:2px solid rgba(255,255,255,0.25); border-radius:20px; padding:20px 32px; text-align:center; min-width:180px;">
              <div style="font-size:11px; font-weight:850; text-transform:uppercase; letter-spacing:0.5px; opacity:0.85; margin-bottom:4px;">Final Score</div>
              <div style="font-size:48px; font-weight:900; line-height:1; margin-bottom:4px;">
                ${score}<span style="font-size:24px; opacity:0.75;">/30</span>
              </div>
              <div style="font-size:14px; font-weight:800; color:${isPass ? '#86EFAC' : '#FCA5A5'};">
                ${pct}% • ${isPass ? 'PASSED' : 'NEEDS RETRY'}
              </div>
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
              <div style="font-size:11px; opacity:0.8;">Time Invested</div>
              <div style="font-size:18px; font-weight:850;">${Math.floor(timeUsedSec/60)}m ${timeUsedSec%60}s</div>
            </div>
            <div>
              <div style="font-size:11px; opacity:0.8;">Passing Standard</div>
              <div style="font-size:18px; font-weight:850;">70% (21/30)</div>
            </div>
          </div>
        </div>

        <!-- ACTION BUTTONS -->
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px; margin-bottom:32px;">
          <div style="display:flex; gap:12px;">
            <button id="btn-scroll-to-reviews" style="background:#0F766E; color:#ffffff; border:none; border-radius:10px; padding:12px 22px; font-size:14px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 12px rgba(15,118,110,0.25);">
              <span>Review All 30 Solutions</span>
              ${window.getNEETIcon("arrow-down", 14, 2, "#ffffff")}
            </button>
            <button id="btn-result-retry-neet-mock" style="background:#ffffff; color:#0F766E; border:1.5px solid #0F766E; border-radius:10px; padding:12px 22px; font-size:14px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px;">
              <span>Retake Big Mock</span>
              ${window.getNEETIcon("activity", 14, 2, "#0F766E")}
            </button>
          </div>

          <button id="btn-back-to-module6-from-result-bottom" style="background:transparent; color:#64748B; border:1px solid #CBD5E1; border-radius:10px; padding:12px 18px; font-size:13px; font-weight:750; cursor:pointer;">
            Return to Module 6
          </button>
        </div>

        <!-- TWO COLUMN ANALYTICS: CHAPTER BREAKDOWN + RECOMMENDATIONS -->
        <div style="display:grid; grid-template-columns: 1.2fr 1fr; gap:24px; margin-bottom:36px;">
          <!-- Chapter Performance -->
          <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:24px 28px; box-shadow:0 4px 14px rgba(18,53,91,0.04);">
            <h3 style="font-size:17px; font-weight:850; color:#12355B; margin:0 0 16px;">
              Performance by Chapter (Module 6)
            </h3>
            ${chRowsHTML}
          </div>

          <!-- Difficulty & Personalized Study Insights -->
          <div style="display:flex; flex-direction:column; gap:20px;">
            <!-- Difficulty Pills -->
            <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:20px; box-shadow:0 4px 14px rgba(18,53,91,0.04);">
              <h4 style="font-size:14.5px; font-weight:850; color:#12355B; margin:0 0 12px;">
                Performance by Question Difficulty
              </h4>
              <div style="display:flex; gap:10px;">
                ${diffPillsHTML}
              </div>
            </div>

            <!-- Recommendations Card -->
            <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:18px; padding:22px; flex:1;">
              <div style="display:inline-flex; align-items:center; gap:6px; font-size:12px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:12px;">
                ${window.getNEETIcon("compass", 14, 2, "#0F766E")}
                <span>Targeted Medical Study Plan</span>
              </div>
              <div style="display:flex; flex-direction:column;">
                ${recsHTML}
              </div>
            </div>
          </div>
        </div>

        <!-- DETAILED QUESTION-BY-QUESTION REVIEW -->
        <div id="neet-mock-reviews-anchor" style="padding-top:10px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px; margin-bottom:20px;">
            <div>
              <h2 style="font-size:22px; font-weight:900; color:#12355B; margin:0 0 4px;">
                Comprehensive Question Explanations
              </h2>
              <p style="font-size:13.5px; color:#64748B; margin:0;">
                Showing ${filteredReviews.length} of 30 questions. Review the clinical explanations and correct any conceptual misunderstandings.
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
  // 6. GLOBAL EVENT DELEGATION
  // -----------------------------------------------------------------------
  document.addEventListener("click", handleNEETM6GlobalClick);
  document.addEventListener("keydown", handleNEETM6GlobalKeydown);

  function handleNEETM6GlobalKeydown(e) {
    if (e.key === "Enter" || e.key === " ") {
      const optCard = document.activeElement && document.activeElement.closest(".neet-mock-opt-card");
      if (optCard) {
        e.preventDefault();
        optCard.click();
      }
    }
  }

  function handleNEETM6GlobalClick(e) {
    const t = e.target;

    // A. Start / Resume / Retry Module 6 Mock Test
    {
      const startM6MockBtn = t.closest("#btn-start-neet-m6-mock, .neet-btn-start-mock[data-mod='6']");
      if (startM6MockBtn) {
        e.preventDefault();
        e.stopPropagation();
        const mockStatus = (window.AppState && window.AppState.neetM6MockStatus);
        const isRetry = mockStatus && (mockStatus.hasPassed || (mockStatus.attemptsCount > 0 && !mockStatus.hasActiveAttempt));
        if (typeof window.startNEETModuleMock === "function") {
          window.startNEETModuleMock(6, Boolean(isRetry));
        }
        return;
      }
    }

    // B. View Latest / Past Attempt Result
    {
      const viewPastBtn = t.closest("#btn-view-neet-m6-latest-result, .neet-btn-view-result[data-mod='6']");
      if (viewPastBtn) {
        e.preventDefault();
        e.stopPropagation();
        const attId = parseInt(viewPastBtn.getAttribute("data-att-id"), 10);
        if (attId && typeof window.loadNEETMockAttemptReview === "function") {
          window.loadNEETMockAttemptReview(attId, 6);
        }
        return;
      }
    }

    // C. Click Option Card in Active Module 6 Mock
    {
      const mockOptCard = t.closest(".neet-mock-opt-card");
      if (mockOptCard) {
        const activeMock = (window.AppState && window.AppState.activeNEETMock);
        const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || (activeMock && activeMock.moduleId);
        if (curMod === 6 && activeMock) {
          e.preventDefault();
          e.stopPropagation();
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
    }

    // D. Mock Previous Button
    {
      const prevMockBtn = t.closest("#btn-neet-mock-prev");
      if (prevMockBtn) {
        const activeMock = (window.AppState && window.AppState.activeNEETMock);
        const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || (activeMock && activeMock.moduleId);
        if (curMod === 6 && activeMock && activeMock.currentQIndex > 0) {
          e.preventDefault();
          e.stopPropagation();
          activeMock.currentQIndex--;
          safeRefreshM6();
        }
        return;
      }
    }

    // E. Mock Next Button
    {
      const nextMockBtn = t.closest("#btn-neet-mock-next");
      if (nextMockBtn) {
        const activeMock = (window.AppState && window.AppState.activeNEETMock);
        const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || (activeMock && activeMock.moduleId);
        if (curMod === 6 && activeMock) {
          e.preventDefault();
          e.stopPropagation();
          if (activeMock.currentQIndex < activeMock.questions.length - 1) {
            activeMock.currentQIndex++;
            safeRefreshM6();
          } else {
            activeMock.showSubmitConfirm = true;
            if (window.AppState) window.AppState.showNEETMockSubmitModal = true;
            safeRefreshM6();
          }
        }
        return;
      }
    }

    // F. Clear Selection Button
    {
      const clearMockBtn = t.closest("#btn-neet-mock-clear");
      if (clearMockBtn) {
        const activeMock = (window.AppState && window.AppState.activeNEETMock);
        const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || (activeMock && activeMock.moduleId);
        if (curMod === 6 && activeMock) {
          e.preventDefault();
          e.stopPropagation();
          const qIndex = activeMock.currentQIndex || 0;
          const qNum = activeMock.questions[qIndex].question_order;
          if (activeMock.answers) delete activeMock.answers[qNum];
          if (typeof window.saveNEETMockAnswer === "function") {
            window.saveNEETMockAnswer(qNum, "");
          }
          safeRefreshM6();
        }
        return;
      }
    }

    // G. Palette Jump Buttons
    {
      const palBtn = t.closest(".neet-mock-pal-btn[data-goto-q]");
      if (palBtn) {
        const activeMock = (window.AppState && window.AppState.activeNEETMock);
        const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || (activeMock && activeMock.moduleId);
        if (curMod === 6 && activeMock) {
          e.preventDefault();
          e.stopPropagation();
          const targetIdx = parseInt(palBtn.getAttribute("data-goto-q"), 10);
          if (!isNaN(targetIdx) && targetIdx >= 0 && targetIdx < activeMock.questions.length) {
            activeMock.currentQIndex = targetIdx;
            safeRefreshM6();
          }
        }
        return;
      }
    }

    // H. Trigger Submit Modal Buttons
    {
      const triggerSubmitBtn = t.closest("#btn-trigger-neet-mock-submit, #btn-palette-neet-submit");
      if (triggerSubmitBtn) {
        const activeMock = (window.AppState && window.AppState.activeNEETMock);
        const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || (activeMock && activeMock.moduleId);
        if (curMod === 6 && activeMock) {
          e.preventDefault();
          e.stopPropagation();
          activeMock.showSubmitConfirm = true;
          if (window.AppState) window.AppState.showNEETMockSubmitModal = true;
          safeRefreshM6();
        }
        return;
      }
    }

    // I. Cancel Submit Modal
    {
      const cancelSubmitBtn = t.closest("#btn-cancel-neet-mock-submit, .neet-btn-cancel-submit");
      if (cancelSubmitBtn) {
        const activeMock = (window.AppState && window.AppState.activeNEETMock);
        const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || (activeMock && activeMock.moduleId);
        if (curMod === 6 && activeMock) {
          e.preventDefault();
          e.stopPropagation();
          activeMock.showSubmitConfirm = false;
          if (window.AppState) window.AppState.showNEETMockSubmitModal = false;
          safeRefreshM6();
        }
        return;
      }
    }

    // J. Confirm Final Submit
    {
      const confirmSubmitBtn = t.closest("#btn-confirm-neet-mock-submit, .neet-btn-confirm-submit");
      if (confirmSubmitBtn) {
        const activeMock = (window.AppState && window.AppState.activeNEETMock);
        const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || (activeMock && activeMock.moduleId);
        if (curMod === 6 && activeMock) {
          e.preventDefault();
          e.stopPropagation();
          if (typeof window.submitNEETModuleMock === "function") {
            window.submitNEETModuleMock(6);
          }
        }
        return;
      }
    }

    // K. Retake Mock from Result Screen
    {
      const retryFromResBtn = t.closest("#btn-result-retry-neet-mock");
      if (retryFromResBtn) {
        e.preventDefault();
        e.stopPropagation();
        if (typeof window.startNEETModuleMock === "function") {
          window.startNEETModuleMock(6, true);
        }
        return;
      }
    }

    // L. Return to Module 6 from Result Screen
    {
      const backToM6FromRes = t.closest("#btn-back-to-module6-from-result, #btn-back-to-module6-from-result-bottom");
      if (backToM6FromRes) {
        e.preventDefault();
        e.stopPropagation();
        if (window.AppState) {
          window.AppState.neetViewMode = "module_detail";
          window.AppState.neetActiveModuleSeq = 6;
        }
        safeRefreshM6();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }

    // M. Filter Buttons in Review Dashboard
    {
      const filterBtn = t.closest(".neet-review-filter-btn");
      if (filterBtn) {
        e.preventDefault();
        e.stopPropagation();
        const f = filterBtn.getAttribute("data-review-filter") || "all";
        if (window.AppState) {
          window.AppState.neetMockReviewFilter = f;
        }
        safeRefreshM6();
        return;
      }
    }

    // N. Scroll to Reviews Anchor
    {
      const scrollRevBtn = t.closest("#btn-scroll-to-reviews");
      if (scrollRevBtn) {
        e.preventDefault();
        e.stopPropagation();
        const el = document.getElementById("neet-mock-reviews-anchor");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }

    // ---------------------------------------------------------------------
    // CHAPTER TEXTBOOK LISTENERS: NAVIGATION, HINTS, CHALLENGES & MCQS
    // ---------------------------------------------------------------------

    // 1. Navigation - Open Chapter
    {
      const openChBtn = t.closest(".neet-btn-open-chapter[data-mod='6']");
      if (openChBtn) {
        const seq = parseInt(openChBtn.getAttribute("data-seq"), 10);
        if (window.AppState) {
          window.AppState.neetViewMode = "chapter";
          window.AppState.neetActiveModuleSeq = 6;
          window.AppState.neetActiveChapterSeq = seq;
          window.AppState.neetActiveChapterNum = seq;
        }
        safeRefreshM6();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }

    // 2. Navigation - Back to Modules
    {
      if (t.closest(".neet-btn-back-to-modules")) {
        if (window.AppState) {
          window.AppState.neetViewMode = "catalog";
        }
        safeRefreshM6();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }

    // 3. Navigation - Back to Module 6 Detail from Chapter
    {
      if (t.closest(".neet-btn-back-to-m6-detail")) {
        if (window.AppState) {
          window.AppState.neetViewMode = "module_detail";
          window.AppState.neetActiveModuleSeq = 6;
        }
        safeRefreshM6();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }

    // 4. Chapter Completion Button
    {
      const completeBtn = t.closest(".btn-complete-neet-m6-ch");
      if (completeBtn) {
        const chSeq = parseInt(completeBtn.getAttribute("data-ch"), 10);
        const studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 1;
        const chapterId = parseInt(completeBtn.getAttribute("data-id"), 10) || (145 + chSeq);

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
                safeRefreshM6();
                window.scrollTo({ top: 0, behavior: "smooth" });
              } else {
                if (window.AppState) {
                  window.AppState.neetViewMode = "module_detail";
                  window.AppState.neetActiveModuleSeq = 6;
                }
                safeRefreshM6();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }, 800);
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

    // 5. MCQ Option Card Selection
    {
      const chOptCard = t.closest(".m6-opt-card");
      if (chOptCard) {
        const parentGroup = chOptCard.closest(".m6-opt-group") || chOptCard.parentElement;
        const radio = chOptCard.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;

        if (parentGroup) {
          parentGroup.querySelectorAll(".m6-opt-card").forEach(c => {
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

    // 6. Submit Chapter Knowledge Check Assessment (.btn-submit-m6-quiz)
    {
      const quizSubmitBtn = t.closest(".btn-submit-m6-quiz");
      if (quizSubmitBtn) {
        e.preventDefault();
        const chSeq = parseInt(quizSubmitBtn.getAttribute("data-ch"), 10) || 1;
        const qData = window.NEET_M6_QUIZ_DATA && window.NEET_M6_QUIZ_DATA[chSeq];
        if (!qData) {
          console.warn("No quiz data for chapter", chSeq);
          return;
        }

        let score = 0;
        let allAnswered = true;

        for (let qNum = 1; qNum <= 4; qNum++) {
          const qKey = "q" + qNum;
          const radios = document.querySelectorAll(`input[name="m6_ch${chSeq}_q${qNum}"]`);
          let selectedVal = "";
          radios.forEach(r => { if (r.checked) selectedVal = r.value; });

          const fb = document.getElementById(`m6-ch${chSeq}_q${qNum}-fb`) || document.getElementById(`m6-ch${chSeq}-q${qNum}-fb`);
          const target = qData[qKey];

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

        const badge = document.getElementById(`m6-ch${chSeq}-quiz-score-badge`);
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
        }
        return;
      }
    }

    // 7. Progressive Hint Buttons (.m6-hint-btn)
    {
      const hintBtn = t.closest(".m6-hint-btn");
      if (hintBtn) {
        e.preventDefault();
        const id = hintBtn.id || "";
        const m = id.match(/btn-m6-ch(\d+)-hint(?:(\d+)|-sol)/);
        if (m) {
          const chSeq = parseInt(m[1], 10);
          const hintType = m[2] ? ("h" + m[2]) : "sol";
          const panel = document.getElementById(`m6-ch${chSeq}-hint-panel`);
          const hData = window.NEET_M6_HINT_DATA && window.NEET_M6_HINT_DATA[chSeq];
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

    // 8. Interactive Challenge Buttons across Chapters 1-7
    {
      const chBtn = t.closest('button[class*="-c1-btn"], button[class*="-c2-btn"]');
      if (chBtn) {
        e.preventDefault();
        const cls = chBtn.className;
        const m = cls.match(/m6-ch(\d+)-(c\d+)-btn/);
        if (m) {
          const chSeq = parseInt(m[1], 10);
          const cNum = m[2];
          const fb = document.getElementById(`m6-ch${chSeq}-${cNum}-fb`);
          const ansKey = chBtn.getAttribute("data-type") || chBtn.getAttribute("data-ans");
          const cData = window.NEET_M6_CHALLENGE_DATA && window.NEET_M6_CHALLENGE_DATA[chSeq] && window.NEET_M6_CHALLENGE_DATA[chSeq][cNum];
          if (cData && cData[ansKey]) {
            const res = cData[ansKey];
            const parent = chBtn.parentElement;
            if (parent) {
              parent.querySelectorAll(`button[class*="m6-ch${chSeq}-${cNum}-btn"]`).forEach(b => {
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
        }
        return;
      }
    }
  }

  // Helper for safe re-rendering
  function safeRefreshM6() {
    if (typeof window.refreshNEETView === "function") {
      window.refreshNEETView();
    } else if (typeof window.switchView === "function") {
      window.switchView("neet");
    }
  }

  // -----------------------------------------------------------------------
  // KNOWLEDGE CHECK DATA, HINTS DATA & CHALLENGE DATA
  // -----------------------------------------------------------------------
  window.NEET_M6_QUIZ_DATA = {
    1: {
      q1: { correct: 'B', exp: "Scientifically, health is an active, dynamic state of complete physical, mental, and social well-being (homeostasis), not merely the absence of disease." },
      q2: { correct: 'C', exp: "A sign is an objective, verifiable finding measurable by an external observer (e.g. 38.6°C fever), while a symptom is a subjective sensation felt and verbalized by the patient (e.g. headache)." },
      q3: { correct: 'A', exp: "Muscular ATP consumption generates metabolic CO2 and H+, activating autonomic sympathetic drive to synchronize cardiac output and pulmonary gas exchange." },
      q4: { correct: 'D', exp: "A risk factor statistically elevates the probability of disease across populations, but does not singularly dictate or guarantee the pathology (unlike deterministic causes)." }
    },
    2: {
      q1: { correct: 'C', exp: "All true bacteria are unicellular prokaryotes with circular nucleoid DNA, 70S ribosomes, peptidoglycan cell walls, and no membrane-bound organelles or nucleus." },
      q2: { correct: 'B', exp: "Viruses are acellular infectious virions lacking cytoplasm, ribosomes, and independent metabolic machinery; they are obligate intracellular parasites." },
      q3: { correct: 'A', exp: "Commensal gut microbiota synthesize vital micronutrients including Vitamin K and short-chain fatty acids (SCFAs), while outcompeting pathogenic colonizers." },
      q4: { correct: 'D', exp: "Antibiotics specifically target bacterial structures (e.g. peptidoglycan synthesis, 70S ribosomes) that viruses completely lack, rendering antibiotics completely ineffective against viral infections." }
    },
    3: {
      q1: { correct: 'A', exp: "Intact stratified squamous keratinized skin, epithelial tight junctions, and acidic secretions (pH 5.5) form the body's primary mechanical and chemical first-line defense." },
      q2: { correct: 'A', exp: "Neutrophils and macrophages recognize PAMPs, extend pseudopodia to engulf microbes into phagosomes, and fuse with lysosomes containing reactive oxygen species and degradative enzymes." },
      q3: { correct: 'C', exp: "An antigen is any foreign molecular structure that elicits an immune response; an antibody is a specific Y-shaped immunoglobulin produced by plasma B cells to bind that antigen." },
      q4: { correct: 'D', exp: "Vaccines safely expose the immune system to harmless antigens or mRNA blueprints, inducing primary clonal selection to create long-lived memory B and T lymphocytes." }
    },
    4: {
      q1: { correct: 'C', exp: "Infectious disease transmission requires an unbroken six-stage chain of infection; disrupting any single link terminates pathogen transmission." },
      q2: { correct: 'A', exp: "Large respiratory droplets (>5-10 µm) settle rapidly by gravity within 1-2 meters, whereas aerosol nuclei (<5 µm) stay suspended in air currents for hours." },
      q3: { correct: 'B', exp: "Cleaning and disinfecting medical instruments and surfaces interrupts indirect vehicle/fomite transmission, removing microbial loads before host contact." },
      q4: { correct: 'D', exp: "When a critical fraction of the community is immune, transmission chains are repeatedly broken because pathogens rarely encounter susceptible hosts." }
    },
    5: {
      q1: { correct: 'A', exp: "Diagnostic sensitivity is the true positive rate: the statistical probability that a test correctly identifies a patient who truly has the condition [TP / (TP + FN)]." },
      q2: { correct: 'C', exp: "Diagnostic specificity is the true negative rate: the statistical probability that a test correctly identifies a healthy individual who does not have the condition [TN / (TN + FP)]." },
      q3: { correct: 'B', exp: "Screening tests are applied broadly to asymptomatic populations to identify potential disease early; diagnostic tests are applied to symptomatic patients to definitively confirm or rule out a diagnosis." },
      q4: { correct: 'D', exp: "By Bayes' theorem, when disease prevalence is very low, the sheer number of healthy individuals tested means even a small false-positive percentage can outnumber true positives." }
    },
    6: {
      q1: { correct: 'B', exp: "MRI uses powerful static magnetic fields to align hydrogen nuclear protons, radiofrequency pulses to excite them, and receiver coils to detect relaxation energy without ionizing radiation." },
      q2: { correct: 'A', exp: "Dense calcium in cortical bone has a high atomic number, strongly attenuating (absorbing) X-ray photons, casting a radiopaque white shadow on the detector." },
      q3: { correct: 'C', exp: "The P wave represents atrial depolarization, the QRS complex represents rapid ventricular depolarization, and the T wave represents ventricular repolarization." },
      q4: { correct: 'D', exp: "Pulse oximeters emit red (660 nm) and infrared (940 nm) wavelengths through pulsating arterial capillary beds, exploiting the differential light absorption of oxyhemoglobin vs deoxyhemoglobin." }
    },
    7: {
      q1: { correct: 'A', exp: "Precision medicine customizes medical care, diagnostics, and therapeutics to individual genomic variations, biomarker profiles, and environmental factors." },
      q2: { correct: 'B', exp: "Convolutional neural network algorithms scan millions of imaging pixels to detect subtle density patterns, triaging urgent cases and assisting clinical radiologists." },
      q3: { correct: 'C', exp: "Algorithmic bias occurs when training datasets disproportionately represent specific populations, causing AI models to perform poorly or inequitably across underrepresented groups." },
      q4: { correct: 'D', exp: "Correlation only indicates statistical co-occurrence. Confounding variables, reverse causality, and selection bias prevent establishing direct etiology without randomized controlled trials." }
    }
  };

  window.NEET_M6_HINT_DATA = {
    1: {
      h1: "<strong>Hint 1 (Immediate Trigger):</strong> Atmospheric PaO2 falls with barometric pressure at high altitude. Peripheral carotid chemoreceptors detect arterial hypoxemia and stimulate medullary respiratory centers to immediately increase minute ventilation.",
      h2: "<strong>Hint 2 (Renal Response):</strong> Reduced arterial O2 delivery to the kidneys induces Hypoxia-Inducible Factor 1α (HIF-1α) stabilization in renal peritubular fibroblasts, stimulating erythropoietin (EPO) gene transcription and secretion.",
      sol: "<strong>Complete Physiological Solution:</strong><br>1. <em>Initial Phase:</em> Hypobaric hypoxia activates peripheral chemoreceptors -> hyperventilation raises alveolar PO2 within minutes.<br>2. <em>Endocrine Phase:</em> Renal hypoxia stabilizes HIF-1α -> triggers erythropoietin (EPO) release within 24-48 hours.<br>3. <em>Hematologic Adaptation:</em> Circulating EPO acts on red bone marrow erythrocyte progenitors -> stimulates reticulocyte release -> expands total red blood cell mass by 15-20% over 2-3 weeks, restoring total oxygen carrying capacity."
    },
    2: {
      h1: "<strong>Hint 1 (Cellular Organization):</strong> Fungi are true eukaryotes with membrane-bound nuclei, linear chromosomes, and organelles, whereas bacteria are prokaryotes with circular nucleoid DNA.",
      h2: "<strong>Hint 2 (Cell Wall Biochemistry):</strong> Fungal cell walls are composed of chitin, glucans, and mannoproteins; bacterial cell walls are composed of peptidoglycan polymers.",
      sol: "<strong>Complete Biological Solution:</strong><br>1. Fungi are eukaryotic microorganisms possessing a nuclear membrane, mitochondria, and eukaryotic 80S ribosomes.<br>2. Their cell wall contains chitin (polymer of N-acetylglucosamine), whereas bacterial cell walls contain peptidoglycan cross-linked by transpeptidases.<br>3. Consequently, beta-lactam antibiotics (penicillins) that inhibit peptidoglycan synthesis have zero efficacy against fungal pathogens."
    },
    3: {
      h1: "<strong>Hint 1 (Innate Recognition):</strong> Tissue macrophages and dendritic cells recognize conserved Pathogen-Associated Molecular Patterns (PAMPs) via Toll-Like Receptors (TLRs).",
      h2: "<strong>Hint 2 (Adaptive Activation):</strong> Dendritic cells migrate through afferent lymphatic vessels to regional lymph nodes, presenting processed peptide antigens on MHC Class II molecules to naive CD4+ Helper T cells.",
      sol: "<strong>Complete Immunological Solution:</strong><br>1. <em>Recognition & Engulfment:</em> Local macrophages engulf invading bacteria via phagocytosis and secrete inflammatory cytokines (IL-1, TNF-alpha).<br>2. <em>Antigen Presentation:</em> Dendritic APCs process bacterial proteins and display linear epitopes on surface MHC-II complexes.<br>3. <em>Clonal Expansion:</em> CD4+ Th cells bind MHC-II/peptide complexes via TCR and activate antigen-specific B lymphocytes.<br>4. <em>Humoral Defense:</em> Clonal B cells differentiate into plasma cells secreting high-affinity antibodies (IgG/IgM) that neutralize toxins and opsonize bacteria."
    },
    4: {
      h1: "<strong>Hint 1 (Aerosol Dynamics):</strong> Fine respiratory aerosol nuclei (<5 µm) remain suspended in indoor air currents for hours and travel beyond 2 meters, unlike ballistic droplet spray.",
      h2: "<strong>Hint 2 (Transmission Interruption):</strong> Interventions targeting aerosols include high-efficiency particulate air (HEPA) filtration, upper-room germicidal UV-C, and well-fitted N95/FFP2 respirators.",
      sol: "<strong>Complete Epidemiological Solution:</strong><br>1. <em>Aerosol Physics:</em> Evaporation reduces respiratory droplets to droplet nuclei that stay buoyant and drift throughout room air.<br>2. <em>Link Disruption:</em> Standard 6-foot physical distancing is insufficient for airborne pathogens; engineering controls (ventilation, air exchanges per hour) and particulate respirators break the transmission route.<br>3. <em>Outbreak Control:</em> Reducing indoor viral concentrations lowers the effective reproduction number (Rt) below 1.0, terminating epidemic spread."
    },
    5: {
      h1: "<strong>Hint 1 (2x2 Contingency Table):</strong> Set up a 10,000-person cohort with 1% disease prevalence = 100 diseased, 9,900 disease-free.",
      h2: "<strong>Hint 2 (Sensitivity & Specificity):</strong> With 95% sensitivity, True Positives = 100 × 0.95 = 95. With 95% specificity, False Positives = 9,900 × 0.05 = 495.",
      sol: "<strong>Complete Diagnostic Solution:</strong><br>1. <em>Prevalence Breakdown:</em> In 10,000 individuals with 1% prevalence, 100 have disease and 9,900 are healthy.<br>2. <em>Test Results:</em> 95% sensitivity identifies 95 True Positives (5 False Negatives). 95% specificity generates 495 False Positives (9,405 True Negatives).<br>3. <em>Positive Predictive Value:</em> PPV = TP / (TP + FP) = 95 / (95 + 495) = 95 / 590 ≈ 16.1%.<br>4. <em>Clinical Takeaway:</em> Over 83% of positive test results in this screening scenario are false alarms, demonstrating why confirmatory diagnostic testing is mandatory before initiating invasive therapies."
    },
    6: {
      h1: "<strong>Hint 1 (Waveform Correlation):</strong> The P wave represents atrial electrical depolarization; the QRS complex represents rapid ventricular depolarization; the ST segment and T wave represent ventricular repolarization.",
      h2: "<strong>Hint 2 (Ischemic Signatures):</strong> Acute transmural myocardial infarction (STEMI) prevents complete epicardial repolarization, causing persistent ST-segment elevation (>1 mm) in contiguous leads.",
      sol: "<strong>Complete Electrophysiological Solution:</strong><br>1. <em>Normal Conduction:</em> SA node -> Atrial myocardium (P wave) -> AV node delay -> Bundle of His & Purkinje fibers -> Ventricular depolarization (QRS complex) -> Ventricular repolarization (T wave).<br>2. <em>Pathological Identification:</em> In acute STEMI, ischemic myocardial injury generates an injury current, displacing the ST segment upward above the isoelectric line.<br>3. <em>Clinical Decision:</em> ST-segment elevation in Leads II, III, and aVF signifies acute inferior wall myocardial infarction requiring emergent percutaneous coronary intervention (PCI)."
    },
    7: {
      h1: "<strong>Hint 1 (Training Data Bias):</strong> Machine learning algorithms learn exclusively from pattern correlations in training datasets; if a cohort predominantly features one skin tone or demographic, accuracy drops on underrepresented groups.",
      h2: "<strong>Hint 2 (Confounding Variables):</strong> Observational studies frequently contain unmeasured confounders (e.g., socioeconomic status, dietary differences) that correlate with both exposure and outcome.",
      sol: "<strong>Complete Biomedical AI Solution:</strong><br>1. <em>Algorithmic Bias:</em> If a dermatology classifier is trained on 90% fair-skinned dermatoscopic images, its sensitivity for malignant melanoma in deeply pigmented skin drops significantly.<br>2. <em>Causation vs Correlation:</em> Observing that patients taking Drug X have fewer heart attacks could simply mean wealthier patients with healthier diets take Drug X (confounding by indication).<br>3. <em>Clinical Standard:</em> AI systems require diverse, multi-center validation cohorts, and treatments require randomized prospective clinical trials before clinical adoption."
    }
  };

  window.NEET_M6_CHALLENGE_DATA = {
    1: {
      c1: {
        sign: { correct: true, text: "Tympanic temperature is an objective biophysical metric recorded with an instrument by an examiner." },
        symptom: { correct: false, text: "Sensation of fever or feeling hot is a symptom, but an instrument-measured 38.6°C reading is an objective sign." }
      },
      c2: {
        adh: { correct: true, text: "Hypothalamic osmoreceptors stimulate posterior pituitary Antidiuretic Hormone (ADH/Vasopressin) release, promoting renal water reabsorption in collecting ducts." },
        insulin: { correct: false, text: "Insulin regulates carbohydrate and lipid metabolism (lowering blood glucose), not direct fluid volume or osmolality." }
      }
    },
    2: {
      c1: {
        bacteria: { correct: false, text: "While bacteria have cell walls, they are prokaryotic with circular nucleoid DNA and 70S ribosomes." },
        fungi: { correct: true, text: "Yeasts are unicellular eukaryotic fungi with chitin cell walls and membrane-bound nuclei." },
        virus: { correct: false, text: "Viruses are acellular and do not have cell walls or organelles." },
        protozoa: { correct: false, text: "Protozoa are unicellular eukaryotes, but they lack a rigid chitin cell wall." }
      },
      c2: {
        peptidoglycan: { correct: true, text: "Peptidoglycan transpeptidation is unique to bacteria and absent in human cells, providing high selective toxicity." },
        membrane: { correct: false, text: "Both bacteria and human host cells possess phospholipid bilayer membranes, causing severe host toxicity." }
      }
    },
    3: {
      c1: {
        apc: { correct: true, text: "Antigens must first be captured, processed, and presented on MHC-II by dendritic APCs to initiate Helper T-cell activation." },
        memory: { correct: false, text: "Memory B and T cells develop after primary clonal expansion, not at the inception of the immune cascade." }
      },
      c2: {
        fab: { correct: true, text: "The Fab (Fragment antigen-binding) variable region contains the hypervariable complementarity-determining regions (CDRs) that specifically bind epitopes." },
        fc: { correct: false, text: "The Fc (Fragment crystallizable) constant region mediates effector functions like complement activation and macrophage Fc-receptor binding." }
      }
    },
    4: {
      c1: {
        mask: { correct: true, text: "Well-fitted masks act as source control at the Portal of Exit and PPE at the Portal of Entry, interrupting respiratory transmission." },
        water: { correct: false, text: "Treating municipal water breaks enteric waterborne transmission, not direct respiratory droplet/aerosol spread." }
      },
      c2: {
        50: { correct: false, text: "At R0 = 10, 50% immunity leaves the reproduction number at 5.0, resulting in explosive transmission." },
        75: { correct: false, text: "75% is below the herd immunity threshold for a pathogen with R0 = 10." },
        90: { correct: true, text: "Herd Immunity Threshold = 1 - (1 / R0) = 1 - (1 / 10) = 0.90 (90.0%)." },
        99: { correct: false, text: "99% would be required for an extraordinarily contagious pathogen with R0 = 100." }
      }
    },
    5: {
      c1: {
        sens: { correct: true, text: "A test with high sensitivity when negative rules OUT disease (SnNOut) because false negatives are exceedingly rare." },
        spec: { correct: false, text: "High specificity rules IN disease (SpPIn) when positive, but does not reliably rule out disease due to potential false negatives." },
        sensitivity: { correct: true, text: "A test with high sensitivity when negative rules OUT disease (SnNOut) because false negatives are exceedingly rare." },
        specificity: { correct: false, text: "High specificity rules IN disease (SpPIn) when positive, but does not reliably rule out disease due to potential false negatives." }
      },
      c2: {
        80: { correct: false, text: "Sensitivity = TP / (TP + FN) = 90 / (90 + 10) = 90 / 100 = 90.0%." },
        90: { correct: true, text: "Sensitivity = TP / (TP + FN) = 90 / (90 + 10) = 90 / 100 = 90.0%." },
        95: { correct: false, text: "Sensitivity is 90 / 100 = 90.0%." },
        99: { correct: false, text: "Sensitivity is 90 / 100 = 90.0%." },
        calc: { correct: true, text: "Sensitivity = TP / (TP + FN) = 90 / (90 + 10) = 90.0%." }
      }
    },
    6: {
      c1: {
        us: { correct: true, text: "Diagnostic ultrasound utilizes acoustic sound waves (2–15 MHz) with zero ionizing radiation, making it completely safe for repeated fetal evaluation." },
        ct: { correct: false, text: "Computed Tomography uses ionizing X-ray radiation, which poses potential fetal radiation hazards and is avoided in routine pregnancy." },
        mri: { correct: true, text: "Ultrasound and MRI carry zero ionizing radiation risk." }
      },
      c2: {
        p: { correct: false, text: "The P wave represents atrial myocardial depolarization." },
        qrs: { correct: true, text: "The QRS complex corresponds to rapid ventricular depolarization via the specialized His-Purkinje conduction system." },
        t: { correct: false, text: "The T wave represents ventricular repolarization." },
        u: { correct: false, text: "The U wave is an uncommon late deflection representing Purkinje repolarization or papillary muscles." },
        pwave: { correct: false, text: "The P wave corresponds to atrial depolarization." },
        twave: { correct: false, text: "The T wave represents ventricular repolarization." }
      }
    },
    7: {
      c1: {
        rct: { correct: true, text: "Double-Blind Randomized Controlled Trials (RCTs) eliminate confounding variables and placebo effects to definitively prove causality." },
        survey: { correct: false, text: "Observational surveys only show statistical correlations and suffer from significant recall, reporting, and selection biases." },
        balanced: { correct: true, text: "Multi-center balanced datasets representing diverse patient demographics prevent algorithmic disparities in healthcare AI." },
        biased: { correct: false, text: "Training solely on homogeneous cohorts causes algorithmic bias and diagnostic inaccuracy in underrepresented groups." }
      },
      c2: {
        cyp: { correct: true, text: "Genetic polymorphisms in hepatic Cytochrome P450 enzymes (e.g. CYP2D6, CYP2C19) dictate metabolic activation and clearance rates, producing distinct patient outcomes." },
        color: { correct: false, text: "Clothing color has zero biological or pharmacological interaction with circulating drug molecules." },
        cyp450: { correct: true, text: "Genetic polymorphisms in cytochrome P450 enzymes (e.g. CYP2D6, CYP2C19) alter hepatic drug metabolism rates between individuals." },
        universal: { correct: false, text: "Drug metabolic rates vary widely due to inherited pharmacogenomic variants." }
      }
    }
  };

  // -----------------------------------------------------------------------
  // 7. DISPATCHER HOOK WRAPPERS
  // -----------------------------------------------------------------------
  const origRenderDetail = window.renderNEETModuleDetail;
  window.renderNEETModuleDetail = function(state, modSeq = 1) {
    const curMod = (state && state.neetActiveModuleSeq) || (window.AppState && window.AppState.neetActiveModuleSeq) || modSeq;
    if (curMod === 6) {
      return window.renderNEETM6ModuleDetail(state);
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
    if (curMod === 6) {
      return window.renderNEETM6ChapterView(state, curCh);
    }
    if (typeof origRenderChapter === "function") {
      return origRenderChapter(state, modSeq, chSeq);
    }
    return "";
  };

  const origRenderExam = window.renderNEETMockExamHTML;
  window.renderNEETMockExamHTML = function(state, modSeq = 1) {
    const curMod = (state && state.neetActiveModuleSeq) || (window.AppState && window.AppState.neetActiveModuleSeq) || (state && state.activeNEETMock && state.activeNEETMock.moduleId) || modSeq;
    if (curMod === 6) {
      return window.renderNEETM6MockExamHTML(state, 6);
    }
    return origRenderExam ? origRenderExam(state, modSeq) : "";
  };

  const origRenderResult = window.renderNEETMockResultHTML;
  window.renderNEETMockResultHTML = function(state, modSeq = 1) {
    const curMod = (state && state.neetActiveModuleSeq) || (window.AppState && window.AppState.neetActiveModuleSeq) || (state && state.neetMockResult && state.neetMockResult.moduleId) || modSeq;
    if (curMod === 6) {
      return window.renderNEETM6MockResultHTML(state, 6);
    }
    return origRenderResult ? origRenderResult(state, modSeq) : "";
  };

  console.log("NEET Module 6: Medical Science, Health & The Human Body Integration core engine & Big Mock successfully loaded.");
})();

