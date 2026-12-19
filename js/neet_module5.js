// =========================================================================
// NEET FOUNDATION MODULE 5: GENETICS, HEALTH & SCIENTIFIC THINKING
// Full Production Implementation — Authoritative 6-Chapter Educational Experience
// (C) Mount Carmel Portal - Advanced Learning Engine
// Version: 20260915_neet_m5_v1
// =========================================================================


// --- SECTION 1: SIMULATION ENGINES & VISUALIZERS ---

// =========================================================================
// NEET FOUNDATION MODULE 5: VISUALIZATIONS & SIMULATION ENGINES
// GENETICS, HEALTH & SCIENTIFIC THINKING
// =========================================================================

(function() {
  window.NEET_M5_VISUALS = window.NEET_M5_VISUALS || {};

  // Active animation frame references for clean unmounting
  const animFrames = {};

  function cancelAnim(key) {
    if (animFrames[key]) {
      cancelAnimationFrame(animFrames[key]);
      delete animFrames[key];
    }
  }

  window.cancelNEETM5Anims = function() {
    Object.keys(animFrames).forEach(k => cancelAnim(k));
  };

  // -----------------------------------------------------------------------
  // 1. CHAPTER 1: 3D DNA DOUBLE-HELIX EXPLORER & COMPLEMENTARY PAIRING
  // -----------------------------------------------------------------------
  window.initNEETM5DnaExplorer = function(canvasId, infoPanelId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    cancelAnim('dna_helix');

    let angle = 0;
    let isPaused = false;
    let zoom = 1.0;
    let selectedPart = 'dna';

    const baseColors = {
      A: '#EF4444', // Red - Adenine
      T: '#3B82F6', // Blue - Thymine
      G: '#10B981', // Green - Guanine
      C: '#F59E0B'  // Amber - Cytosine
    };

    const basePairs = [
      { top: 'A', bot: 'T' },
      { top: 'G', bot: 'C' },
      { top: 'T', bot: 'A' },
      { top: 'C', bot: 'G' },
      { top: 'A', bot: 'T' },
      { top: 'A', bot: 'T' },
      { top: 'G', bot: 'C' },
      { top: 'C', bot: 'G' },
      { top: 'T', bot: 'A' },
      { top: 'G', bot: 'C' },
      { top: 'C', bot: 'G' },
      { top: 'A', bot: 'T' },
      { top: 'T', bot: 'A' },
      { top: 'G', bot: 'C' }
    ];

    function resize() {
      const rect = canvas.parentElement ? canvas.parentElement.getBoundingClientRect() : { width: 500, height: 360 };
      const dpr = window.devicePixelRatio || 1;
      canvas.width = (rect.width || 500) * dpr;
      canvas.height = 360 * dpr;
      canvas.style.width = '100%';
      canvas.style.height = '360px';
      ctx.scale(dpr, dpr);
    }
    resize();

    function render() {
      const w = canvas.width / (window.devicePixelRatio || 1);
      const h = canvas.height / (window.devicePixelRatio || 1);

      ctx.clearRect(0, 0, w, h);

      // Deep scientific gradient backdrop
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#0F172A');
      grad.addColorStop(1, '#042F2E');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Grid watermark
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 30) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 30) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      const cx = w / 2;
      const cy = h / 2;
      const totalPairs = basePairs.length;
      const stepY = (h * 0.78) / totalPairs;
      const radius = 90 * zoom;

      // Draw Double Helix rungs with 3D projection
      for (let i = 0; i < totalPairs; i++) {
        const y = cy - (totalPairs / 2 - i) * stepY;
        const theta = angle + i * 0.45;
        const x1 = cx + Math.cos(theta) * radius;
        const x2 = cx - Math.cos(theta) * radius;
        const z1 = Math.sin(theta); // depth factor
        const z2 = -Math.sin(theta);

        const pair = basePairs[i];

        // Draw connecting hydrogen bond bar
        const barAlpha = 0.4 + 0.5 * ((z1 + 1) / 2);
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.strokeStyle = `rgba(255, 255, 255, ${barAlpha})`;
        ctx.lineWidth = 2.5 * zoom;
        ctx.setLineDash([3, 3]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Base 1 (Left/Front)
        const size1 = (9 + 4 * z1) * zoom;
        ctx.beginPath();
        ctx.arc(x1, y, size1, 0, Math.PI * 2);
        ctx.fillStyle = baseColors[pair.top];
        ctx.shadowColor = baseColors[pair.top];
        ctx.shadowBlur = 8 * zoom;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Base label
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.max(10, Math.floor(10 * zoom))}px Inter, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pair.top, x1, y);

        // Base 2 (Right/Back)
        const size2 = (9 + 4 * z2) * zoom;
        ctx.beginPath();
        ctx.arc(x2, y, size2, 0, Math.PI * 2);
        ctx.fillStyle = baseColors[pair.bot];
        ctx.shadowColor = baseColors[pair.bot];
        ctx.shadowBlur = 8 * zoom;
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(pair.bot, x2, y);

        // Sugar-Phosphate backbone ribbons
        if (i < totalPairs - 1) {
          const nextY = cy - (totalPairs / 2 - (i + 1)) * stepY;
          const nextTheta = angle + (i + 1) * 0.45;
          const nextX1 = cx + Math.cos(nextTheta) * radius;
          const nextX2 = cx - Math.cos(nextTheta) * radius;

          // Strand 1
          ctx.beginPath();
          ctx.moveTo(x1, y);
          ctx.lineTo(nextX1, nextY);
          ctx.strokeStyle = '#14B8A6';
          ctx.lineWidth = 3.5 * zoom;
          ctx.stroke();

          // Strand 2
          ctx.beginPath();
          ctx.moveTo(x2, y);
          ctx.lineTo(nextX2, nextY);
          ctx.strokeStyle = '#A78BFA';
          ctx.lineWidth = 3.5 * zoom;
          ctx.stroke();
        }
      }

      // Educational overlays & metadata tags
      ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.font = '11.5px Inter, sans-serif';
      ctx.fillText('5\' End (Antiparallel)', 20, 28);
      ctx.fillText('3\' End', w - 70, 28);

      // Model caption badge
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.fillRect(16, h - 34, 210, 24);
      ctx.strokeStyle = 'rgba(15, 118, 110, 0.5)';
      ctx.strokeRect(16, h - 34, 210, 24);
      ctx.fillStyle = '#CCFBF1';
      ctx.font = '10.5px Inter, sans-serif';
      ctx.fillText('Simplified educational 3D model', 24, h - 18);

      if (!isPaused) {
        angle += 0.015;
      }
      animFrames['dna_helix'] = requestAnimationFrame(render);
    }
    render();

    // Attach external controls if available
    window.setNEETM5DnaPlay = function() { isPaused = false; };
    window.setNEETM5DnaPause = function() { isPaused = true; };
    window.setNEETM5DnaReset = function() {
      angle = 0;
      zoom = 1.0;
      isPaused = false;
    };
    window.setNEETM5DnaZoom = function(delta) {
      zoom = Math.max(0.6, Math.min(1.6, zoom + delta));
    };

    window.selectNEETM5DnaComponent = function(partKey) {
      selectedPart = partKey;
      const infoEl = document.getElementById(infoPanelId);
      if (!infoEl) return;

      const details = {
        dna: {
          title: 'DNA (Deoxyribonucleic Acid)',
          desc: 'A long polymer formed by two antiparallel polynucleotide chains coiled around a central axis in a right-handed double helix. Discovered by Watson, Crick, and Franklin.',
          facts: ['Antiparallel strands: 5\' to 3\' opposite 3\' to 5\'', 'Diameter: ~2.0 nanometers', '10.5 base pairs per helical turn in B-DNA']
        },
        nucleotide: {
          title: 'Nucleotide Building Block',
          desc: 'The fundamental monomer of nucleic acids, consisting of three covalently bonded components: a deoxyribose pentose sugar, a phosphate group, and a nitrogenous base.',
          facts: ['Sugar: Deoxyribose (lacks 2\' -OH group)', 'Backbone: Phosphodiester bonds link 3\' carbon to 5\' phosphate', 'Charge: Strongly negative due to phosphate groups']
        },
        basepair: {
          title: 'Complementary Base Pairing (A-T & G-C)',
          desc: 'Specific hydrogen bonding between purine and pyrimidine nitrogenous bases guarantees fidelity during replication and RNA transcription.',
          facts: ['Adenine (purine) pairs with Thymine (pyrimidine) via 2 H-bonds', 'Guanine (purine) pairs with Cytosine (pyrimidine) via 3 H-bonds (higher thermal stability)', 'Chargaff\'s Rule: %A = %T and %G = %C']
        },
        gene: {
          title: 'Gene (Functional Genomic Unit)',
          desc: 'A discrete sequence of DNA nucleotides containing transcriptional promoter, coding sequence, and regulatory signals necessary to synthesize a functional polypeptide or RNA.',
          facts: ['Humans have approximately 20,000 to 25,000 protein-coding genes', 'Most genes represent <2% of the total human genome', 'Traits are rarely governed by a single gene alone (polygenic)']
        },
        chromosome: {
          title: 'Chromosome (High-Order Packaging)',
          desc: 'A thread-like nuclear nucleoprotein structure consisting of a continuous DNA molecule tightly coiled around octamers of histone proteins (nucleosomes).',
          facts: ['Human somatic cells carry 46 chromosomes (23 pairs)', 'Uncoiled DNA in one human cell measures ~2 meters in length', 'Compacts DNA by over 10,000-fold to fit in a 5-micrometer nucleus']
        }
      };

      const d = details[partKey] || details.dna;
      infoEl.innerHTML = `
        <div style="background:#042F2E; color:#FFFFFF; border:1px solid #0F766E; border-radius:12px; padding:18px; box-shadow:0 8px 24px rgba(15,118,110,0.15);">
          <div style="font-size:11px; font-weight:800; text-transform:uppercase; letter-spacing:0.8px; color:#99F6E4; margin-bottom:4px;">Component Architecture</div>
          <h4 style="font-size:17px; font-weight:850; margin:0 0 8px; color:#FFFFFF;">${d.title}</h4>
          <p style="font-size:13.5px; line-height:1.6; color:#E6F4F1; margin:0 0 12px;">${d.desc}</p>
          <div style="background:rgba(255,255,255,0.06); padding:10px 14px; border-radius:8px; border-left:3px solid #0F766E;">
            <div style="font-size:11.5px; font-weight:750; color:#CCFBF1; margin-bottom:6px;">Key Scientific Principles:</div>
            <ul style="margin:0; padding-left:18px; font-size:12.5px; color:#E6F4F1; line-height:1.5;">
              ${d.facts.map(f => `<li>${f}</li>`).join('')}
            </ul>
          </div>
        </div>
      `;
    };
  };

  // -----------------------------------------------------------------------
  // 1B. BASE PAIRING INTERACTIVE BUILDER
  // -----------------------------------------------------------------------
  window.initNEETM5BasePairingBuilder = function(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const templateSequence = ['A', 'T', 'G', 'C', 'C', 'A', 'T', 'G'];
    const userComplements = new Array(templateSequence.length).fill(null);

    function renderBuilder() {
      container.innerHTML = `
        <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:20px; box-shadow:0 4px 16px rgba(0,0,0,0.04);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
            <div>
              <span style="font-size:11px; font-weight:800; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Interactive Challenge</span>
              <h4 style="font-size:16px; font-weight:850; color:#0F172A; margin:6px 0 2px;">Synthesize the Complementary Strand (5\' $\\to$ 3\')</h4>
              <p style="font-size:13px; color:#64748B; margin:0;">Follow Chargaff\'s pairing rules: Adenine (A) $\\leftrightarrow$ Thymine (T), Guanine (G) $\\leftrightarrow$ Cytosine (C).</p>
            </div>
            <button id="btn-reset-basepair-lab" style="padding:6px 14px; font-size:12.5px; font-weight:750; border-radius:8px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">Reset Strand</button>
          </div>

          <!-- Template Strand (5' -> 3') -->
          <div style="margin-bottom:12px;">
            <div style="font-size:11.5px; font-weight:750; color:#475569; margin-bottom:6px;">Template Strand (3\' $\\to$ 5\'):</div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              ${templateSequence.map((base, idx) => `
                <div style="width:44px; height:48px; border-radius:8px; display:flex; flex-direction:column; align-items:center; justify-content:center; background:${base === 'A' ? '#FEE2E2' : base === 'T' ? '#DBEAFE' : base === 'G' ? '#D1FAE5' : '#FEF3C7'}; border:1.5px solid ${base === 'A' ? '#EF4444' : base === 'T' ? '#3B82F6' : base === 'G' ? '#10B981' : '#F59E0B'};">
                  <span style="font-size:10px; font-weight:700; color:#64748B;">Pos ${idx + 1}</span>
                  <span style="font-size:16px; font-weight:900; color:#0F172A;">${base}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Hydrogen Bond Bridges -->
          <div style="display:flex; gap:8px; margin:4px 0 8px 14px;">
            ${templateSequence.map(base => `
              <div style="width:44px; text-align:center; font-size:13px; color:#94A3B8; font-weight:800;">
                ${(base === 'A' || base === 'T') ? '‖' : '⦀'}
              </div>
            `).join('')}
          </div>

          <!-- User Complementary Strand (5' -> 3') -->
          <div style="margin-bottom:18px;">
            <div style="font-size:11.5px; font-weight:750; color:#475569; margin-bottom:6px;">Complementary Strand (5\' $\\to$ 3\'):</div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              ${userComplements.map((base, idx) => {
                const correct = (templateSequence[idx] === 'A' && base === 'T') ||
                                (templateSequence[idx] === 'T' && base === 'A') ||
                                (templateSequence[idx] === 'G' && base === 'C') ||
                                (templateSequence[idx] === 'C' && base === 'G');
                const isSet = base !== null;
                return `
                  <div class="base-slot" data-slot-idx="${idx}" style="width:44px; height:48px; border-radius:8px; display:flex; flex-direction:column; align-items:center; justify-content:center; background:${!isSet ? '#F8FAFC' : (correct ? '#F0FDF4' : '#FEF2F2')}; border:2px dashed ${!isSet ? '#CBD5E1' : (correct ? '#22C55E' : '#EF4444')};">
                    <span style="font-size:10px; font-weight:700; color:#94A3B8;">5\'-${idx + 1}</span>
                    <span style="font-size:16px; font-weight:900; color:${!isSet ? '#CBD5E1' : (correct ? '#15803D' : '#B91C1C')};">${base || '?'}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Nucleotide Selector Bank -->
          <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap; padding-top:12px; border-top:1px solid #E2E8F0;">
            <span style="font-size:12.5px; font-weight:750; color:#334155;">Select Next Base:</span>
            ${['A', 'T', 'G', 'C'].map(b => `
              <button class="btn-select-base" data-base="${b}" style="padding:8px 18px; font-size:14px; font-weight:850; border-radius:8px; border:1px solid #CBD5E1; background:#FFFFFF; color:#0F172A; cursor:pointer; box-shadow:0 2px 4px rgba(0,0,0,0.05); transition:transform 0.1s;">
                ${b} (${b === 'A' ? 'Adenine' : b === 'T' ? 'Thymine' : b === 'G' ? 'Guanine' : 'Cytosine'})
              </button>
            `).join('')}
          </div>

          <div id="basepair-feedback-msg" style="margin-top:14px; font-size:13px; font-weight:700;"></div>
        </div>
      `;

      // Event listeners for base selection
      container.querySelectorAll('.btn-select-base').forEach(btn => {
        btn.addEventListener('click', () => {
          const base = btn.getAttribute('data-base');
          const nextEmptyIdx = userComplements.indexOf(null);
          if (nextEmptyIdx !== -1) {
            userComplements[nextEmptyIdx] = base;
            renderBuilder();
            checkCompletion();
          }
        });
      });

      const resetBtn = container.querySelector('#btn-reset-basepair-lab');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          for (let i = 0; i < userComplements.length; i++) userComplements[i] = null;
          renderBuilder();
        });
      }
    }

    function checkCompletion() {
      const msgEl = container.querySelector('#basepair-feedback-msg');
      if (!msgEl) return;

      const isComplete = !userComplements.includes(null);
      if (!isComplete) {
        const remaining = userComplements.filter(x => x === null).length;
        msgEl.style.color = '#64748B';
        msgEl.textContent = `${remaining} bases remaining. Continue pairing each nucleotide.`;
        return;
      }

      let allCorrect = true;
      for (let i = 0; i < templateSequence.length; i++) {
        const t = templateSequence[i];
        const u = userComplements[i];
        if (!((t === 'A' && u === 'T') || (t === 'T' && u === 'A') || (t === 'G' && u === 'C') || (t === 'C' && u === 'G'))) {
          allCorrect = false;
          break;
        }
      }

      if (allCorrect) {
        msgEl.style.color = '#15803D';
        msgEl.innerHTML = `✓ Perfect Pairing! The complementary strand <strong>5\'-${userComplements.join('')}-3\'</strong> is correctly synthesized with antiparallel orientation.`;
      } else {
        msgEl.style.color = '#B91C1C';
        msgEl.innerHTML = `⚠️ One or more pairings violate Chargaff's rules (A must pair with T, G with C). Click "Reset Strand" to re-try.`;
      }
    }

    renderBuilder();
  };

  // -----------------------------------------------------------------------
  // 2. CHAPTER 2: GENETIC INFORMATION FLOW & MUTATION VISUALIZER
  // -----------------------------------------------------------------------
  window.initNEETM5InfoFlowVisualizer = function(canvasId, stepInfoId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    cancelAnim('info_flow');

    let currentStep = 1; // 1: DNA Template, 2: mRNA Transcription, 3: Ribosome Binding, 4: Polypeptide Translation

    function resize() {
      const rect = canvas.parentElement ? canvas.parentElement.getBoundingClientRect() : { width: 500, height: 320 };
      const dpr = window.devicePixelRatio || 1;
      canvas.width = (rect.width || 500) * dpr;
      canvas.height = 320 * dpr;
      canvas.style.width = '100%';
      canvas.style.height = '320px';
      ctx.scale(dpr, dpr);
    }
    resize();

    function render() {
      const w = canvas.width / (window.devicePixelRatio || 1);
      const h = canvas.height / (window.devicePixelRatio || 1);

      ctx.clearRect(0, 0, w, h);

      // Background
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(0, 0, w, h);

      // Border frame
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(0, 0, w, h);

      // Step 1: Nuclear DNA Template
      const dnaY = 60;
      ctx.fillStyle = '#115E59';
      ctx.font = 'bold 12.5px Inter, sans-serif';
      ctx.fillText('1. Nucleus: DNA Template Sequence', 24, dnaY - 14);

      const dnaCodons = ['TAC', 'TTC', 'AAA', 'CCG', 'ACT'];
      dnaCodons.forEach((c, idx) => {
        const x = 30 + idx * 75;
        ctx.fillStyle = '#E8F7F3';
        ctx.strokeStyle = '#0F766E';
        ctx.lineWidth = 1.5;
        ctx.fillRect(x, dnaY, 65, 32);
        ctx.strokeRect(x, dnaY, 65, 32);

        ctx.fillStyle = '#042F2E';
        ctx.font = 'bold 13px Courier New, monospace';
        ctx.fillText(c, x + 16, dnaY + 20);
      });

      // Step 2: mRNA Transcription (Only if step >= 2)
      if (currentStep >= 2) {
        const rnaY = 130;
        ctx.fillStyle = '#0E7490';
        ctx.font = 'bold 12.5px Inter, sans-serif';
        ctx.fillText('2. Transcription: mRNA Transcript (Uracil replaces Thymine)', 24, rnaY - 12);

        const rnaCodons = ['AUG', 'AAG', 'UUU', 'GGC', 'UGA'];
        rnaCodons.forEach((c, idx) => {
          const x = 30 + idx * 75;
          ctx.fillStyle = '#ECFEFF';
          ctx.strokeStyle = '#06B6D4';
          ctx.lineWidth = 1.5;
          ctx.fillRect(x, rnaY, 65, 30);
          ctx.strokeRect(x, rnaY, 65, 30);

          ctx.fillStyle = '#083344';
          ctx.font = 'bold 13px Courier New, monospace';
          ctx.fillText(c, x + 16, rnaY + 19);
        });

        // Direction arrow
        ctx.strokeStyle = '#0891B2';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(w / 2, dnaY + 36);
        ctx.lineTo(w / 2, rnaY - 4);
        ctx.stroke();
      }

      // Step 3 & 4: Cytoplasmic Ribosome & Polypeptide Chain
      if (currentStep >= 3) {
        const riboY = 210;
        ctx.fillStyle = '#831843';
        ctx.font = 'bold 12.5px Inter, sans-serif';
        ctx.fillText('3. Translation: Ribosome Assembly & Polypeptide Elongation', 24, riboY - 12);

        // Ribosome visual dome
        ctx.fillStyle = 'rgba(244, 114, 182, 0.15)';
        ctx.strokeStyle = '#DB2777';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(w / 2, riboY + 40, w * 0.42, 45, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#9D174D';
        ctx.font = 'italic 11px Inter, sans-serif';
        ctx.fillText('Ribosomal Subunits (Catalytic Peptidyl Transferase Site)', w / 2 - 130, riboY + 18);
      }

      if (currentStep >= 4) {
        const polyY = 250;
        const peptides = [
          { name: 'Met', color: '#10B981' },
          { name: 'Lys', color: '#3B82F6' },
          { name: 'Phe', color: '#F59E0B' },
          { name: 'Gly', color: '#8B5CF6' },
          { name: 'STOP', color: '#EF4444' }
        ];

        peptides.forEach((p, idx) => {
          const x = 50 + idx * 72;
          ctx.beginPath();
          ctx.arc(x + 20, polyY, 18, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 11px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(p.name, x + 20, polyY);

          // Peptide bond link
          if (idx < peptides.length - 1) {
            ctx.beginPath();
            ctx.moveTo(x + 38, polyY);
            ctx.lineTo(x + 52, polyY);
            ctx.strokeStyle = '#475569';
            ctx.lineWidth = 3;
            ctx.stroke();
          }
        });
        ctx.textAlign = 'left';
        ctx.textBaseline = 'alphabetic';
      }
    }

    render();

    window.setNEETM5InfoFlowStep = function(stepNum) {
      currentStep = Math.max(1, Math.min(4, stepNum));
      render();

      const stepEl = document.getElementById(stepInfoId);
      if (!stepEl) return;

      const explanations = {
        1: {
          title: 'Step 1: Genomic Archive Storage (Nuclear DNA)',
          text: 'Double-stranded DNA securely stores information within the nucleus. The triplet sequence TAC-TTC-AAA-CCG-ACT forms the template strand for transcription.'
        },
        2: {
          title: 'Step 2: Transcription (Nuclear mRNA Synthesis)',
          text: 'RNA Polymerase reads the template DNA strand and synthesizes a complementary, single-stranded messenger RNA (mRNA). Uracil (U) replaces Thymine (T) opposite Adenine.'
        },
        3: {
          title: 'Step 3: Ribosomal Docking & Codon Recognition',
          text: 'The mRNA exits the nucleus through nuclear pores into the cytoplasm, where small and large ribosomal subunits clamp onto the transcript at the AUG start codon.'
        },
        4: {
          title: 'Step 4: Translation (Amino Acid Chain Condensation)',
          text: 'tRNA molecules deliver matching amino acids (Met-Lys-Phe-Gly). Peptide bonds link them sequentially until a termination STOP codon (UGA) releases the nascent protein for folding.'
        }
      };

      const exp = explanations[currentStep];
      stepEl.innerHTML = `
        <div style="background:#F1F5F9; border-left:4px solid #3B82F6; padding:14px; border-radius:8px;">
          <div style="font-size:14px; font-weight:800; color:#1E293B; margin-bottom:4px;">${exp.title}</div>
          <div style="font-size:13px; color:#475569; line-height:1.5;">${exp.text}</div>
        </div>
      `;
    };
  };

  // -----------------------------------------------------------------------
  // 3. CHAPTER 3: LIVE PUNNETT SQUARE SIMULATOR
  // -----------------------------------------------------------------------
  window.initNEETM5PunnettSquare = function(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let p1Allele1 = 'A';
    let p1Allele2 = 'a';
    let p2Allele1 = 'A';
    let p2Allele2 = 'a';

    function calculateRatios() {
      const square = [
        p1Allele1 + p2Allele1,
        p1Allele1 + p2Allele2,
        p1Allele2 + p2Allele1,
        p1Allele2 + p2Allele2
      ].map(g => {
        // Standardize sorting: capital letter first
        const chars = g.split('');
        if (chars[0] === 'a' && chars[1] === 'A') return 'Aa';
        return g;
      });

      const counts = { AA: 0, Aa: 0, aa: 0 };
      square.forEach(g => {
        if (counts[g] !== undefined) counts[g]++;
      });

      const dominantPheno = counts.AA + counts.Aa;
      const recessivePheno = counts.aa;

      return {
        square,
        counts,
        probAA: (counts.AA / 4) * 100,
        probAa: (counts.Aa / 4) * 100,
        probaa: (counts.aa / 4) * 100,
        domPct: (dominantPheno / 4) * 100,
        recPct: (recessivePheno / 4) * 100
      };
    }

    function render() {
      const stats = calculateRatios();

      container.innerHTML = `
        <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:22px; box-shadow:0 4px 16px rgba(0,0,0,0.04);">
          
          <!-- Header -->
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
            <div>
              <span style="font-size:11px; font-weight:800; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Simulation Model</span>
              <h4 style="font-size:17px; font-weight:850; color:#0F172A; margin:6px 0 2px;">Monohybrid Punnett Square Simulator</h4>
              <p style="font-size:13px; color:#64748B; margin:0;">Select parental genotypes to calculate theoretical Mendelian inheritance probabilities.</p>
            </div>
            <div style="background:#FEF3C7; border:1px solid #FCD34D; color:#92400E; padding:6px 12px; border-radius:8px; font-size:11.5px; font-weight:750;">
              Simplified educational model • Probabilistic, not guaranteed
            </div>
          </div>

          <!-- Parent Selectors -->
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:16px; margin-bottom:20px;">
            <div style="background:#F8FAFC; border:1px solid #CBD5E1; padding:14px; border-radius:10px;">
              <div style="font-size:12.5px; font-weight:800; color:#1E293B; margin-bottom:8px;">Parent 1 (Maternal Alleles):</div>
              <div style="display:flex; gap:10px;">
                <select id="p1-select" style="padding:8px 12px; font-size:13.5px; font-weight:750; border-radius:6px; border:1px solid #CBD5E1; background:#FFFFFF; color:#0F172A; cursor:pointer;">
                  <option value="AA" ${p1Allele1 === 'A' && p1Allele2 === 'A' ? 'selected' : ''}>Homozygous Dominant (AA)</option>
                  <option value="Aa" ${p1Allele1 === 'A' && p1Allele2 === 'a' ? 'selected' : ''}>Heterozygous Carrier (Aa)</option>
                  <option value="aa" ${p1Allele1 === 'a' && p1Allele2 === 'a' ? 'selected' : ''}>Homozygous Recessive (aa)</option>
                </select>
              </div>
            </div>

            <div style="background:#F8FAFC; border:1px solid #CBD5E1; padding:14px; border-radius:10px;">
              <div style="font-size:12.5px; font-weight:800; color:#1E293B; margin-bottom:8px;">Parent 2 (Paternal Alleles):</div>
              <div style="display:flex; gap:10px;">
                <select id="p2-select" style="padding:8px 12px; font-size:13.5px; font-weight:750; border-radius:6px; border:1px solid #CBD5E1; background:#FFFFFF; color:#0F172A; cursor:pointer;">
                  <option value="AA" ${p2Allele1 === 'A' && p2Allele2 === 'A' ? 'selected' : ''}>Homozygous Dominant (AA)</option>
                  <option value="Aa" ${p2Allele1 === 'A' && p2Allele2 === 'a' ? 'selected' : ''}>Heterozygous Carrier (Aa)</option>
                  <option value="aa" ${p2Allele1 === 'a' && p2Allele2 === 'a' ? 'selected' : ''}>Homozygous Recessive (aa)</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Punnett Grid & Statistical Outcome -->
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:20px; align-items:center;">
            <!-- The 2x2 Grid -->
            <div style="display:flex; justify-content:center;">
              <table style="border-collapse:collapse; text-align:center;">
                <tr>
                  <td style="padding:10px;"></td>
                  <td style="padding:10px; font-size:18px; font-weight:900; color:#0F766E;">${p2Allele1}</td>
                  <td style="padding:10px; font-size:18px; font-weight:900; color:#0F766E;">${p2Allele2}</td>
                </tr>
                <tr>
                  <td style="padding:10px; font-size:18px; font-weight:900; color:#0D9488;">${p1Allele1}</td>
                  <td style="width:70px; height:70px; border:2px solid #CBD5E1; background:${stats.square[0] === 'AA' ? '#E8F7F3' : (stats.square[0] === 'Aa' ? '#F0FDFA' : '#FEF2F2')}; font-size:20px; font-weight:900; color:#0F172A;">${stats.square[0]}</td>
                  <td style="width:70px; height:70px; border:2px solid #CBD5E1; background:${stats.square[1] === 'AA' ? '#E8F7F3' : (stats.square[1] === 'Aa' ? '#F0FDFA' : '#FEF2F2')}; font-size:20px; font-weight:900; color:#0F172A;">${stats.square[1]}</td>
                </tr>
                <tr>
                  <td style="padding:10px; font-size:18px; font-weight:900; color:#0D9488;">${p1Allele2}</td>
                  <td style="width:70px; height:70px; border:2px solid #CBD5E1; background:${stats.square[2] === 'AA' ? '#E8F7F3' : (stats.square[2] === 'Aa' ? '#F0FDFA' : '#FEF2F2')}; font-size:20px; font-weight:900; color:#0F172A;">${stats.square[2]}</td>
                  <td style="width:70px; height:70px; border:2px solid #CBD5E1; background:${stats.square[3] === 'AA' ? '#E8F7F3' : (stats.square[3] === 'Aa' ? '#F0FDFA' : '#FEF2F2')}; font-size:20px; font-weight:900; color:#0F172A;">${stats.square[3]}</td>
                </tr>
              </table>
            </div>

            <!-- Probability Statistics -->
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:16px;">
              <div style="font-size:12px; font-weight:800; text-transform:uppercase; color:#475569; margin-bottom:10px;">Theoretical Probability Breakdown:</div>
              
              <!-- Genotype distribution -->
              <div style="margin-bottom:12px;">
                <div style="font-size:12px; font-weight:750; color:#1E293B; margin-bottom:4px;">Genotypes:</div>
                <div style="font-size:13.5px; color:#334155; line-height:1.6;">
                  • <strong>AA (Homozygous Dominant):</strong> ${stats.probAA}% (${stats.counts.AA}/4)<br>
                  • <strong>Aa (Heterozygous Carrier):</strong> ${stats.probAa}% (${stats.counts.Aa}/4)<br>
                  • <strong>aa (Homozygous Recessive):</strong> ${stats.probaa}% (${stats.counts.aa}/4)
                </div>
              </div>

              <!-- Phenotype distribution -->
              <div style="border-top:1px solid #E2E8F0; padding-top:10px;">
                <div style="font-size:12px; font-weight:750; color:#1E293B; margin-bottom:4px;">Phenotypes (Simplified Model):</div>
                <div style="font-size:13.5px; color:#334155; line-height:1.6;">
                  • <span style="color:#047857; font-weight:800;">Dominant Trait Expressed:</span> ${stats.domPct}%<br>
                  • <span style="color:#B91C1C; font-weight:800;">Recessive Trait Expressed:</span> ${stats.recPct}%
                </div>
              </div>
            </div>
          </div>

          <!-- Crucial Educational Caveat -->
          <div style="margin-top:16px; background:#EFF6FF; border:1px solid #BFDBFE; border-radius:8px; padding:12px; font-size:12.5px; color:#1E3A8A; line-height:1.5;">
            <strong>Important Medical Reasoning:</strong> Each child inherits alleles independently like rolling dice. A 25% probability of homozygous recessive (aa) does <em>not</em> mean in a family of 4 children, exactly 1 will have the trait and 3 will not. Every pregnancy carries the identical 25% risk.
          </div>
        </div>
      `;

      // Wire selectors
      const sel1 = container.querySelector('#p1-select');
      const sel2 = container.querySelector('#p2-select');
      if (sel1) {
        sel1.addEventListener('change', (e) => {
          const val = e.target.value;
          p1Allele1 = val[0];
          p1Allele2 = val[1];
          render();
        });
      }
      if (sel2) {
        sel2.addEventListener('change', (e) => {
          const val = e.target.value;
          p2Allele1 = val[0];
          p2Allele2 = val[1];
          render();
        });
      }
    }

    render();
  };

  // -----------------------------------------------------------------------
  // 4. CHAPTER 4: MITOSIS STEP ANIMATOR & CELL CYCLE
  // -----------------------------------------------------------------------
  window.initNEETM5MitosisVisualizer = function(canvasId, stepLabelId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    cancelAnim('mitosis_sim');

    let stage = 1; // 1: Interphase, 2: Prophase, 3: Metaphase, 4: Anaphase, 5: Telophase & Cytokinesis

    function resize() {
      const rect = canvas.parentElement ? canvas.parentElement.getBoundingClientRect() : { width: 500, height: 320 };
      const dpr = window.devicePixelRatio || 1;
      canvas.width = (rect.width || 500) * dpr;
      canvas.height = 320 * dpr;
      canvas.style.width = '100%';
      canvas.style.height = '320px';
      ctx.scale(dpr, dpr);
    }
    resize();

    function render() {
      const w = canvas.width / (window.devicePixelRatio || 1);
      const h = canvas.height / (window.devicePixelRatio || 1);

      ctx.clearRect(0, 0, w, h);

      // Gradient background
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#0F172A');
      bg.addColorStop(1, '#1E293B');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;

      if (stage === 1) {
        // Interphase: Single spherical cell, intact nuclear envelope, chromatin uncoiled
        ctx.beginPath();
        ctx.arc(cx, cy, 95, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.1)';
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 3;
        ctx.fill();
        ctx.stroke();

        // Nuclear envelope
        ctx.beginPath();
        ctx.arc(cx, cy, 55, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(99, 102, 241, 0.2)';
        ctx.strokeStyle = '#14B8A6';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.fill();
        ctx.stroke();
        ctx.setLineDash([]);

        // Chromatin threads
        ctx.strokeStyle = '#F43F5E';
        ctx.lineWidth = 1.5;
        for (let i = 0; i < 5; i++) {
          ctx.beginPath();
          ctx.arc(cx - 15 + i * 8, cy - 10 + (i % 2) * 14, 15, 0, Math.PI);
          ctx.stroke();
        }
      } else if (stage === 2) {
        // Prophase: Chromosomes condense into visible X-shapes, envelope breaks down
        ctx.beginPath();
        ctx.arc(cx, cy, 95, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.1)';
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 3;
        ctx.fill();
        ctx.stroke();

        // Disintegrating nuclear envelope
        ctx.beginPath();
        ctx.arc(cx, cy, 55, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(129, 140, 248, 0.4)';
        ctx.lineWidth = 2;
        ctx.setLineDash([2, 8]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Condensed X-chromosomes
        drawXChromosome(ctx, cx - 24, cy - 18, '#F43F5E');
        drawXChromosome(ctx, cx + 24, cy - 18, '#3B82F6');
        drawXChromosome(ctx, cx - 18, cy + 22, '#10B981');
        drawXChromosome(ctx, cx + 20, cy + 20, '#F59E0B');
      } else if (stage === 3) {
        // Metaphase: Chromosomes line up along equatorial plate, spindle fibers attach
        ctx.beginPath();
        ctx.arc(cx, cy, 105, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.1)';
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 3;
        ctx.fill();
        ctx.stroke();

        // Centrosomes at poles
        ctx.fillStyle = '#FBBF24';
        ctx.fillRect(cx - 85, cy - 6, 12, 12);
        ctx.fillRect(cx + 73, cy - 6, 12, 12);

        // Spindle fibers
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.4)';
        ctx.lineWidth = 1;
        [-30, -10, 10, 30].forEach(yOff => {
          ctx.beginPath();
          ctx.moveTo(cx - 80, cy);
          ctx.lineTo(cx, cy + yOff);
          ctx.lineTo(cx + 80, cy);
          ctx.stroke();
        });

        // Chromosomes along equatorial plate
        drawXChromosome(ctx, cx, cy - 35, '#F43F5E');
        drawXChromosome(ctx, cx, cy - 12, '#3B82F6');
        drawXChromosome(ctx, cx, cy + 12, '#10B981');
        drawXChromosome(ctx, cx, cy + 35, '#F59E0B');
      } else if (stage === 4) {
        // Anaphase: Sister chromatids pulled apart to opposite poles
        ctx.beginPath();
        ctx.ellipse(cx, cy, 125, 80, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.1)';
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 3;
        ctx.fill();
        ctx.stroke();

        // Spindle fibers pulling
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx - 110, cy); ctx.lineTo(cx - 45, cy - 25);
        ctx.moveTo(cx - 110, cy); ctx.lineTo(cx - 45, cy + 25);
        ctx.moveTo(cx + 110, cy); ctx.lineTo(cx + 45, cy - 25);
        ctx.moveTo(cx + 110, cy); ctx.lineTo(cx + 45, cy + 25);
        ctx.stroke();

        // Separating chromatid V-shapes
        drawVChromatid(ctx, cx - 45, cy - 25, true, '#F43F5E');
        drawVChromatid(ctx, cx - 45, cy + 25, true, '#3B82F6');
        drawVChromatid(ctx, cx + 45, cy - 25, false, '#F43F5E');
        drawVChromatid(ctx, cx + 45, cy + 25, false, '#3B82F6');
      } else if (stage === 5) {
        // Telophase & Cytokinesis: Cleavage furrow dividing cell into two daughter cells
        // Left cell
        ctx.beginPath();
        ctx.arc(cx - 60, cy, 65, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.12)';
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 3;
        ctx.fill();
        ctx.stroke();

        // Right cell
        ctx.beginPath();
        ctx.arc(cx + 60, cy, 65, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.12)';
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 3;
        ctx.fill();
        ctx.stroke();

        // New nuclear membranes
        ctx.beginPath();
        ctx.arc(cx - 60, cy, 32, 0, Math.PI * 2);
        ctx.arc(cx + 60, cy, 32, 0, Math.PI * 2);
        ctx.strokeStyle = '#14B8A6';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([3, 3]);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 11px Inter, sans-serif';
        ctx.fillText('2n (Diploid)', cx - 88, cy + 4);
        ctx.fillText('2n (Diploid)', cx + 32, cy + 4);
      }

      // Stage label footer
      ctx.fillStyle = '#CCFBF1';
      ctx.font = 'bold 12px Inter, sans-serif';
      ctx.fillText(`Stage ${stage} of 5: Simplified educational model`, 18, h - 14);
    }

    function drawXChromosome(ctx, x, y, color) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x - 8, y - 8); ctx.lineTo(x + 8, y + 8);
      ctx.moveTo(x + 8, y - 8); ctx.lineTo(x - 8, y + 8);
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(x, y, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawVChromatid(ctx, x, y, pointingLeft, color) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (pointingLeft) {
        ctx.moveTo(x + 6, y - 8); ctx.lineTo(x - 6, y); ctx.lineTo(x + 6, y + 8);
      } else {
        ctx.moveTo(x - 6, y - 8); ctx.lineTo(x + 6, y); ctx.lineTo(x - 6, y + 8);
      }
      ctx.stroke();
    }

    render();

    window.setNEETM5MitosisStage = function(s) {
      stage = Math.max(1, Math.min(5, s));
      render();

      const infoEl = document.getElementById(stepLabelId);
      if (!infoEl) return;

      const descriptions = {
        1: {
          title: 'Stage 1: Interphase (G1, S, G2 Preparatory Period)',
          desc: 'The cell replicates its genomic DNA during S-phase. The nuclear envelope remains intact, and chromosomes exist as loosely organized chromatin fibers.'
        },
        2: {
          title: 'Stage 2: Prophase (Condensation & Spindle Initiation)',
          desc: 'Chromatin tightly coils into visible sister-chromatid pairs joined at the centromere. The nuclear envelope begins breaking down as centrosomes migrate to poles.'
        },
        3: {
          title: 'Stage 3: Metaphase (Equatorial Alignment)',
          desc: 'Kinetochore microtubules pull chromosomes into dynamic equilibrium along the metaphase plate (cell equator). Essential checkpoint verifies spindle attachment.'
        },
        4: {
          title: 'Stage 4: Anaphase (Chromatid Disjunction & Poleward Migration)',
          desc: 'Enzymatic cleavage of cohesin proteins separates sister chromatids into individual daughter chromosomes, which are rapidly drawn toward opposite cellular poles.'
        },
        5: {
          title: 'Stage 5: Telophase & Cytokinesis (Nuclear Reformation & Division)',
          desc: 'Nuclear membranes reassemble around each set of 46 chromosomes. An actin contractile ring pinches the cytoplasm (cleavage furrow), yielding two genetically identical diploid cells.'
        }
      };

      const d = descriptions[stage];
      infoEl.innerHTML = `
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-left:4px solid #0F766E; border-radius:8px; padding:14px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:4px;">${d.title}</div>
          <div style="font-size:13px; color:#475569; line-height:1.55;">${d.desc}</div>
        </div>
      `;
    };
  };

  // -----------------------------------------------------------------------
  // 5. CHAPTER 5: MULTIFACTORIAL HEALTH & GENE-PROTEIN-FUNCTION MODEL
  // -----------------------------------------------------------------------
  window.initNEETM5HealthModel = function(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let geneWeight = 30; // %
    let envWeight = 35;  // %
    let lifestyleWeight = 35; // %

    function render() {
      // Risk calculation (conceptual educational score)
      const overallRiskScore = Math.round((geneWeight * 0.35) + (envWeight * 0.30) + (lifestyleWeight * 0.35));
      const riskLevel = overallRiskScore < 40 ? 'Low Probabilistic Risk' : (overallRiskScore < 70 ? 'Moderate Multifactorial Risk' : 'Elevated Multifactorial Risk');
      const riskColor = overallRiskScore < 40 ? '#15803D' : (overallRiskScore < 70 ? '#D97706' : '#B91C1C');

      container.innerHTML = `
        <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:22px; box-shadow:0 4px 16px rgba(0,0,0,0.04);">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
            <div>
              <span style="font-size:11px; font-weight:800; background:#ECFDF5; color:#059669; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Conceptual Interactive</span>
              <h4 style="font-size:17px; font-weight:850; color:#0F172A; margin:6px 0 2px;">Multifactorial Health Explorer: Non-Deterministic Model</h4>
              <p style="font-size:13px; color:#64748B; margin:0;">Observe how complex human traits emerge from polygenic background interacting with environment and lifestyle.</p>
            </div>
            <div style="background:#F1F5F9; border:1px solid #CBD5E1; padding:6px 12px; border-radius:8px; font-size:11.5px; font-weight:750; color:#475569;">
              Educational simulation only • No medical diagnosis
            </div>
          </div>

          <!-- Interactive Sliders -->
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:16px; margin-bottom:20px;">
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; padding:14px; border-radius:10px;">
              <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
                <span style="font-size:12.5px; font-weight:800; color:#1E293B;">Polygenic Variants:</span>
                <span style="font-size:12.5px; font-weight:900; color:#0F766E;">${geneWeight}%</span>
              </div>
              <input type="range" id="slider-gene" min="10" max="90" value="${geneWeight}" style="width:100%; cursor:pointer;">
              <div style="font-size:11px; color:#64748B; margin-top:4px;">Cumulative susceptibility alleles</div>
            </div>

            <div style="background:#F8FAFC; border:1px solid #E2E8F0; padding:14px; border-radius:10px;">
              <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
                <span style="font-size:12.5px; font-weight:800; color:#1E293B;">Environmental Exposures:</span>
                <span style="font-size:12.5px; font-weight:900; color:#0D9488;">${envWeight}%</span>
              </div>
              <input type="range" id="slider-env" min="10" max="90" value="${envWeight}" style="width:100%; cursor:pointer;">
              <div style="font-size:11px; color:#64748B; margin-top:4px;">Air quality, climate, pollutants, stress</div>
            </div>

            <div style="background:#F8FAFC; border:1px solid #E2E8F0; padding:14px; border-radius:10px;">
              <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
                <span style="font-size:12.5px; font-weight:800; color:#1E293B;">Lifestyle & Nutrition:</span>
                <span style="font-size:12.5px; font-weight:900; color:#D97706;">${lifestyleWeight}%</span>
              </div>
              <input type="range" id="slider-life" min="10" max="90" value="${lifestyleWeight}" style="width:100%; cursor:pointer;">
              <div style="font-size:11px; color:#64748B; margin-top:4px;">Physical activity, diet, sleep hygiene</div>
            </div>
          </div>

          <!-- Conceptual Outcome Dashboard -->
          <div style="background:#F1F5F9; border:1px solid #CBD5E1; border-radius:10px; padding:18px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
            <div>
              <div style="font-size:11.5px; font-weight:800; text-transform:uppercase; color:#64748B;">Conceptual Biological Outcome:</div>
              <div style="font-size:20px; font-weight:900; color:${riskColor};">${riskLevel} (${overallRiskScore} / 100)</div>
              <div style="font-size:12.5px; color:#475569; margin-top:2px;">
                Demonstrates that genetics is not destiny: high genetic predisposition can be substantially modulated by protective lifestyle and environmental interventions.
              </div>
            </div>
            <div style="text-align:right;">
              <button id="btn-reset-health-model" style="padding:8px 16px; font-size:12.5px; font-weight:750; border-radius:6px; border:1px solid #CBD5E1; background:#FFFFFF; color:#0F172A; cursor:pointer;">Reset Defaults</button>
            </div>
          </div>
        </div>
      `;

      // Slider listeners
      const sGene = container.querySelector('#slider-gene');
      const sEnv = container.querySelector('#slider-env');
      const sLife = container.querySelector('#slider-life');
      const rBtn = container.querySelector('#btn-reset-health-model');

      if (sGene) sGene.addEventListener('input', (e) => { geneWeight = parseInt(e.target.value, 10); render(); });
      if (sEnv) sEnv.addEventListener('input', (e) => { envWeight = parseInt(e.target.value, 10); render(); });
      if (sLife) sLife.addEventListener('input', (e) => { lifestyleWeight = parseInt(e.target.value, 10); render(); });
      if (rBtn) rBtn.addEventListener('click', () => { geneWeight = 30; envWeight = 35; lifestyleWeight = 35; render(); });
    }

    render();
  };

  // -----------------------------------------------------------------------
  // 6. CHAPTER 6: PROBABILITY & LAW OF LARGE NUMBERS SIMULATOR
  // -----------------------------------------------------------------------
  window.initNEETM5ProbabilitySimulator = function(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let trialCount = 0;
    let headsCount = 0;
    let tailsCount = 0;
    let history = []; // stores percentage over time

    function runTrials(num) {
      for (let i = 0; i < num; i++) {
        const isHead = Math.random() < 0.5;
        if (isHead) headsCount++;
        else tailsCount++;
        trialCount++;
        if (trialCount % Math.max(1, Math.floor(num / 20)) === 0 || i === num - 1) {
          history.push({ trial: trialCount, pctHeads: (headsCount / trialCount) * 100 });
        }
      }
      render();
    }

    function reset() {
      trialCount = 0;
      headsCount = 0;
      tailsCount = 0;
      history = [];
      render();
    }

    function render() {
      const currentPct = trialCount > 0 ? ((headsCount / trialCount) * 100).toFixed(1) : '50.0';

      container.innerHTML = `
        <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:22px; box-shadow:0 4px 16px rgba(0,0,0,0.04);">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
            <div>
              <span style="font-size:11px; font-weight:800; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Scientific Method Simulator</span>
              <h4 style="font-size:17px; font-weight:850; color:#0F172A; margin:6px 0 2px;">Probability & The Law of Large Numbers</h4>
              <p style="font-size:13px; color:#64748B; margin:0;">Test how small sample sizes produce high variance, while large samples converge to theoretical probability (50%).</p>
            </div>
            <div style="display:flex; gap:8px;">
              <button id="btn-run-10" style="padding:6px 14px; font-size:12.5px; font-weight:800; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#0F172A; cursor:pointer;">+10 Trials</button>
              <button id="btn-run-100" style="padding:6px 14px; font-size:12.5px; font-weight:800; border-radius:6px; border:none; background:#0F766E; color:#FFFFFF; cursor:pointer;">+100 Trials</button>
              <button id="btn-run-1000" style="padding:6px 14px; font-size:12.5px; font-weight:800; border-radius:6px; border:none; background:#0D9488; color:#FFFFFF; cursor:pointer;">+1,000 Trials</button>
              <button id="btn-reset-prob" style="padding:6px 14px; font-size:12.5px; font-weight:750; border-radius:6px; border:1px solid #CBD5E1; background:#FFFFFF; color:#64748B; cursor:pointer;">Reset</button>
            </div>
          </div>

          <!-- Metrics bar -->
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(140px, 1fr)); gap:12px; margin-bottom:18px;">
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; padding:12px; border-radius:8px; text-align:center;">
              <div style="font-size:11px; font-weight:750; color:#64748B;">Total Trials (N)</div>
              <div style="font-size:22px; font-weight:900; color:#0F172A;">${trialCount.toLocaleString()}</div>
            </div>
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; padding:12px; border-radius:8px; text-align:center;">
              <div style="font-size:11px; font-weight:750; color:#64748B;">Allele / Event A (Heads)</div>
              <div style="font-size:22px; font-weight:900; color:#0F766E;">${headsCount}</div>
            </div>
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; padding:12px; border-radius:8px; text-align:center;">
              <div style="font-size:11px; font-weight:750; color:#64748B;">Allele / Event B (Tails)</div>
              <div style="font-size:22px; font-weight:900; color:#0D9488;">${tailsCount}</div>
            </div>
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; padding:12px; border-radius:8px; text-align:center;">
              <div style="font-size:11px; font-weight:750; color:#64748B;">Observed Frequency</div>
              <div style="font-size:22px; font-weight:900; color:${Math.abs(currentPct - 50) < 2 ? '#15803D' : '#D97706'};">${currentPct}%</div>
            </div>
          </div>

          <!-- Convergence Explanation -->
          <div style="background:#F1F5F9; border-left:4px solid #0F766E; border-radius:8px; padding:14px; font-size:12.5px; color:#334155; line-height:1.55;">
            <strong>Scientific Law Demonstrated:</strong> In 10 trials, you might observe 80% or 20% by chance (high variance). As sample size increases to 1,000+, random fluctuations balance out, and the observed frequency converges tightly to the 50.0% theoretical probability. This is why medical clinical trials require large cohorts.
          </div>
        </div>
      `;

      // Event listeners
      container.querySelector('#btn-run-10')?.addEventListener('click', () => runTrials(10));
      container.querySelector('#btn-run-100')?.addEventListener('click', () => runTrials(100));
      container.querySelector('#btn-run-1000')?.addEventListener('click', () => runTrials(1000));
      container.querySelector('#btn-reset-prob')?.addEventListener('click', reset);
    }

    render();
  };

})();


// --- SECTION 2: CHAPTER 1 VIEW ---

// =========================================================================
// CHAPTER 1: THE BLUEPRINT OF LIFE — DNA, GENES & CHROMOSOMES
// Full Medical Green & Deep Teal Theme • Zero Emojis • Embedded Visual Diagrams
// =========================================================================

window.renderNEETM5Chapter1 = function(state, chMeta, isCompleted, isUnlocked) {
  const modId = 5;
  const chSeq = 1;

  return `
    <div class="neet-chapter-container animate-fade-in" id="neet-m5-ch1-view" style="max-width:1100px; margin:0 auto; padding:24px 16px;">
      
      <!-- 1. Chapter Header Banner: Unified Medical Green & Deep Teal -->
      <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 50%, #12355B 100%); border-radius:20px; padding:32px 30px; color:#FFFFFF; box-shadow:0 10px 30px rgba(15,118,110,0.22); margin-bottom:28px;">
        <div style="display:inline-flex; align-items:center; gap:8px; padding:5px 14px; background:rgba(255,255,255,0.16); border-radius:999px; font-size:12px; font-weight:850; text-transform:uppercase; letter-spacing:0.8px; margin-bottom:12px;">
          ${window.getNEETIcon("activity", 13, 2, "#A7F3D0")}
          <span>NEET FOUNDATION • MODULE 05 • CHAPTER 01</span>
        </div>
        <h1 style="font-size:30px; font-weight:900; color:#FFFFFF !important; margin:0 0 10px; line-height:1.2; letter-spacing:-0.5px;">
          The Blueprint of Life — DNA, Genes & Chromosomes
        </h1>
        <p style="font-size:15px; line-height:1.65; max-width:850px; color:#E6F4F1; margin:0 0 18px;">
          Explore the chemical architecture of nucleic acids, master Chargaff's complementary base-pairing rules, discover how functional genes reside along continuous DNA molecules, and calculate how meters of genomic material are packaged into compact chromosomes inside the microscopic cell nucleus.
        </p>
        <div style="display:flex; flex-wrap:wrap; gap:16px; font-size:13px;">
          <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.2); padding:6px 14px; border-radius:8px; display:flex; align-items:center; gap:6px;">
            <strong>Estimated Duration:</strong> 45 minutes
          </div>
          <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.2); padding:6px 14px; border-radius:8px; display:flex; align-items:center; gap:6px;">
            <strong>Core Focus:</strong> Molecular Genetics & Chromatin Architecture
          </div>
          <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.2); padding:6px 14px; border-radius:8px; display:flex; align-items:center; gap:6px;">
            <strong>Status:</strong> ${isCompleted ? '<span style="color:#86EFAC; font-weight:800;">Completed ✓</span>' : '<span style="color:#FEF08A; font-weight:800;">In Progress</span>'}
          </div>
        </div>
      </div>

      <!-- 2. Learning Objectives -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:16px; padding:24px; margin-bottom:28px; box-shadow:0 4px 14px rgba(18,53,91,0.04);">
        <h3 style="font-size:15px; font-weight:850; color:#12355B; margin:0 0 14px; text-transform:uppercase; letter-spacing:0.5px;">
          What You Will Master in This Chapter
        </h3>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px;">
          <div style="background:#F8FAFC; border-left:3.5px solid #0F766E; padding:14px; border-radius:8px; font-size:13.5px; color:#334155; line-height:1.55;">
            <strong style="color:#0F766E; display:block; margin-bottom:3px;">Nucleotide Monomers:</strong>
            Understand the 3 components of nucleotides: deoxyribose pentose sugar, phosphate group, and nitrogenous base.
          </div>
          <div style="background:#F8FAFC; border-left:3.5px solid #115E59; padding:14px; border-radius:8px; font-size:13.5px; color:#334155; line-height:1.55;">
            <strong style="color:#115E59; display:block; margin-bottom:3px;">Base Pairing Fidelity:</strong>
            Master Chargaff's rules: Adenine pairs with Thymine (A-T via 2 H-bonds) and Guanine with Cytosine (G-C via 3 H-bonds).
          </div>
          <div style="background:#F8FAFC; border-left:3.5px solid #0D9488; padding:14px; border-radius:8px; font-size:13.5px; color:#334155; line-height:1.55;">
            <strong style="color:#0D9488; display:block; margin-bottom:3px;">Biological Hierarchy:</strong>
            Differentiate with precision: single nucleotide, double-stranded DNA polymer, functional gene, nucleosome, and chromosome.
          </div>
          <div style="background:#F8FAFC; border-left:3.5px solid #16A34A; padding:14px; border-radius:8px; font-size:13.5px; color:#334155; line-height:1.55;">
            <strong style="color:#16A34A; display:block; margin-bottom:3px;">Scientific Nuance:</strong>
            Recognize why simplistic genetic determinism ("one gene = one trait") is scientifically invalid for complex human health.
          </div>
        </div>
      </div>

      <!-- 3. Core Conceptual Sections 1.1 to 1.7 -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:16px; padding:28px; margin-bottom:28px; box-shadow:0 4px 14px rgba(18,53,91,0.03);">
        
        <!-- Section 1.1 -->
        <div style="margin-bottom:28px;">
          <span style="font-size:11px; font-weight:850; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Section 1.1</span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:8px 0 10px;">What Is Genetic Information?</h2>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 12px;">
            Every living organism begins as a single cell capable of manufacturing thousands of distinct functional proteins, orchestrating complex metabolic pathways, and replicating itself with astonishing precision. To execute these coordinated biological processes, living cells require a reliable, durable, and transmissible set of molecular instructions. This encoded set of biological specifications is termed <strong>genetic information</strong>.
          </p>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0;">
            In contrast to computer code that uses binary electrical bits (0s and 1s), cellular genetic information is chemical: it is encoded in the precise linear sequence of four nitrogen-containing chemical subunits organized within long macromolecular polymer chains.
          </p>
        </div>

        <!-- Section 1.2 & 1.3 -->
        <div style="margin-bottom:28px; padding-top:20px; border-top:1px solid #E2E8F0;">
          <span style="font-size:11px; font-weight:850; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Section 1.2 & 1.3</span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:8px 0 10px;">DNA — The Molecule That Stores Genetic Information & Its Structure</h2>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 12px;">
            In all cellular organisms (including humans, animals, plants, fungi, and bacteria), the definitive molecule of heredity is <strong>deoxyribonucleic acid (DNA)</strong>. Structurally, DNA is a double-stranded biopolymer consisting of two elongated polynucleotide chains coiled around a central longitudinal axis to form a right-handed <strong>double helix</strong>.
          </p>
          <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:10px; padding:16px; margin-top:12px;">
            <div style="font-size:13px; font-weight:800; color:#0F766E; margin-bottom:6px;">Three Key Structural Dimensions of B-DNA:</div>
            <ul style="margin:0; padding-left:20px; font-size:13.5px; color:#334155; line-height:1.65;">
              <li><strong>Antiparallel Strands:</strong> One strand runs in the 5' &rarr; 3' direction, while its partner runs antiparallel in the 3' &rarr; 5' direction.</li>
              <li><strong>Sugar-Phosphate Backbone:</strong> Alternating deoxyribose sugars and phosphate groups form the rigid, negatively charged outer scaffolding facing the aqueous cellular environment.</li>
              <li><strong>Internal Nitrogenous Rungs:</strong> Hydrophobic nitrogenous bases stack internally perpendicular to the helical axis, shielded from solvent water molecules.</li>
            </ul>
          </div>
        </div>

        <!-- Section 1.4 – 1.7 -->
        <div style="padding-top:20px; border-top:1px solid #E2E8F0;">
          <span style="font-size:11px; font-weight:850; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Section 1.4 – 1.7</span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:8px 0 10px;">Nucleotides, The 4 Bases & Complementary Pairing</h2>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 14px;">
            DNA is built from repeating monomeric units called <strong>nucleotides</strong>. Every nucleotide consists of three covalently bonded components:
          </p>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px; margin-bottom:16px;">
            <div style="background:#F8FAFC; padding:14px; border-radius:8px; border-top:3.5px solid #0F766E;">
              <strong style="color:#0F766E; display:block; font-size:14px; margin-bottom:4px;">1. Deoxyribose Sugar</strong>
              <span style="font-size:13px; color:#475569;">A 5-carbon pentose sugar lacking an oxygen atom at the 2' position (hence "deoxy").</span>
            </div>
            <div style="background:#F8FAFC; padding:14px; border-radius:8px; border-top:3.5px solid #115E59;">
              <strong style="color:#115E59; display:block; font-size:14px; margin-bottom:4px;">2. Phosphate Group</strong>
              <span style="font-size:13px; color:#475569;">A negatively charged PO₄³⁻ group attached to the 5' carbon of deoxyribose.</span>
            </div>
            <div style="background:#F8FAFC; padding:14px; border-radius:8px; border-top:3.5px solid #D97706;">
              <strong style="color:#B45309; display:block; font-size:14px; margin-bottom:4px;">3. Nitrogenous Base</strong>
              <span style="font-size:13px; color:#475569;">Purines (Adenine, Guanine: 2 rings) and Pyrimidines (Thymine, Cytosine: 1 ring).</span>
            </div>
          </div>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0;">
            The two strands of the helix are held together by <strong>hydrogen bonds</strong> between complementary base pairs. Adenine (A) forms two hydrogen bonds exclusively with Thymine (T), while Guanine (G) forms three hydrogen bonds with Cytosine (C). Because of this stereochemical requirement, known as <strong>Chargaff's Rules</strong>, knowing the sequence of one strand allows immediate, infallible deduction of the opposing strand.
          </p>
        </div>

      </div>

      <!-- 4. MAJOR INTERACTIVE 1: 3D DNA DOUBLE-HELIX EXPLORER -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:16px; padding:24px; margin-bottom:32px; box-shadow:0 6px 20px rgba(18,53,91,0.04);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
          <div>
            <span style="font-size:11px; font-weight:850; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Interactive Laboratory 1.1</span>
            <h3 style="font-size:20px; font-weight:850; color:#12355B; margin:6px 0 2px;">3D DNA Double-Helix Explorer & Component Analyzer</h3>
            <p style="font-size:13.5px; color:#64748B; margin:0;">Rotate, zoom, pause, and inspect the antiparallel polynucleotide strands and hydrogen-bonded base rungs.</p>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button id="btn-dna-play" style="padding:7px 14px; font-size:12.5px; font-weight:850; border-radius:6px; border:none; background:#0F766E; color:#FFFFFF; cursor:pointer;">Play</button>
            <button id="btn-dna-pause" style="padding:7px 14px; font-size:12.5px; font-weight:850; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">Pause</button>
            <button id="btn-dna-zoom-in" style="padding:7px 14px; font-size:12.5px; font-weight:850; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">Zoom +</button>
            <button id="btn-dna-zoom-out" style="padding:7px 14px; font-size:12.5px; font-weight:850; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">Zoom -</button>
            <button id="btn-dna-reset" style="padding:7px 14px; font-size:12.5px; font-weight:850; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">Reset</button>
          </div>
        </div>

        <!-- Canvas and Component Details Grid -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:20px; margin-bottom:20px;">
          <div>
            <canvas id="canvas-dna-helix-3d" style="width:100%; height:360px; border-radius:12px; display:block;"></canvas>
            <!-- Interactive Component Selectors -->
            <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:10px;">
              <button class="btn-dna-part" data-part="dna" style="padding:6px 12px; font-size:12px; font-weight:800; border-radius:6px; border:1.5px solid #0F766E; background:#0F766E; color:#FFFFFF; cursor:pointer;">DNA Molecule</button>
              <button class="btn-dna-part" data-part="nucleotide" style="padding:6px 12px; font-size:12px; font-weight:800; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#12355B; cursor:pointer;">Nucleotide</button>
              <button class="btn-dna-part" data-part="basepair" style="padding:6px 12px; font-size:12px; font-weight:800; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#12355B; cursor:pointer;">Base Pair</button>
              <button class="btn-dna-part" data-part="gene" style="padding:6px 12px; font-size:12px; font-weight:800; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#12355B; cursor:pointer;">Gene Segment</button>
              <button class="btn-dna-part" data-part="chromosome" style="padding:6px 12px; font-size:12px; font-weight:800; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#12355B; cursor:pointer;">Chromosome</button>
            </div>
          </div>

          <!-- Dynamic Component Inspector Panel -->
          <div id="dna-component-info-panel" style="display:flex; flex-direction:column; justify-content:center;">
            <div style="background:#042F2E; color:#FFFFFF; border:1.5px solid #0F766E; border-radius:14px; padding:20px; box-shadow:0 8px 24px rgba(15,118,110,0.15);">
              <div style="font-size:11px; font-weight:850; text-transform:uppercase; letter-spacing:0.8px; color:#99F6E4; margin-bottom:4px;">Component Architecture</div>
              <h4 style="font-size:18px; font-weight:900; margin:0 0 8px; color:#FFFFFF;">DNA (Deoxyribonucleic Acid)</h4>
              <p style="font-size:13.5px; line-height:1.6; color:#E6F4F1; margin:0 0 14px;">
                A long polymer formed by two antiparallel polynucleotide chains coiled around a central axis in a right-handed double helix. Discovered by Watson, Crick, and Franklin.
              </p>
              <div style="background:rgba(255,255,255,0.08); padding:12px 14px; border-radius:8px; border-left:3.5px solid #14B8A6;">
                <div style="font-size:11.5px; font-weight:850; color:#99F6E4; margin-bottom:6px;">Key Scientific Principles:</div>
                <ul style="margin:0; padding-left:18px; font-size:12.5px; color:#F0FDFA; line-height:1.55;">
                  <li>Antiparallel strands: 5' &rarr; 3' opposing 3' &rarr; 5'</li>
                  <li>Diameter: ~2.0 nanometers across the helical cylinder</li>
                  <li>10.5 base pairs per helical turn in physiological B-DNA</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- Real-World Medical Application Card -->
        <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:12px; padding:16px 20px;">
          <div style="font-size:12px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            Real-World Clinical Connection: Chemotherapy & DNA Crosslinking
          </div>
          <p style="font-size:13.5px; color:#134E4A; line-height:1.6; margin:0;">
            Platinum chemotherapeutic agents such as cisplatin covalently crosslink adjacent guanine bases inside cancer cell DNA. This bulky crosslink distorts helical geometry, physically halting replication forks and transcription machinery, triggering programmed cell death (apoptosis) in rapidly dividing tumor cells.
          </p>
        </div>
      </div>

      <!-- 5. INTERACTIVE CHALLENGE: BASE PAIRING LAB -->
      <div id="neet-m5-ch1-basepair-lab" style="margin-bottom:32px;"></div>

      <!-- 6. Concept Sections 1.8 to 1.14: Genes, Chromosomes, Packaging & Medicine -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:16px; padding:28px; margin-bottom:28px; box-shadow:0 4px 14px rgba(18,53,91,0.03);">
        
        <!-- Section 1.8 & 1.9 -->
        <div style="margin-bottom:28px;">
          <span style="font-size:11px; font-weight:850; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Section 1.8 & 1.9</span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:8px 0 10px;">Genes & Chromosomal Architecture</h2>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 12px;">
            A <strong>gene</strong> is not an independent physical particle floating inside the nucleus. Rather, a gene is a localized functional segment of a continuous DNA molecule. It contains specific transcriptional promoter sequences, coding exons, non-coding introns, and termination motifs that together direct the synthesis of a specific RNA transcript or functional protein.
          </p>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 12px;">
            If the DNA from a single microscopic human cell nucleus were extracted and uncoiled end-to-end, it would span approximately <strong>two meters in total length</strong>. To fit this immense macromolecule within a spherical nucleus only 5 to 10 micrometers in diameter, cells wind DNA around cylindrical octamers of alkaline proteins called <strong>histones</strong>, forming "beads-on-a-string" structures termed <strong>nucleosomes</strong>. Nucleosomes coil into 30-nanometer solenoid fibers, which loop into scaffold-attached domains, forming <strong>chromatin</strong> and culminating in condensed <strong>chromosomes</strong> during cell division.
          </p>
        </div>

        <!-- Section 1.10 & 1.11 -->
        <div style="margin-bottom:28px; padding-top:20px; border-top:1px solid #E2E8F0;">
          <span style="font-size:11px; font-weight:850; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Section 1.10 & 1.11</span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:8px 0 10px;">The DNA &rarr; Gene &rarr; Chromosome Relationship & The Genome</h2>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:14px;">
            <div style="font-size:14px; font-weight:850; color:#12355B; margin-bottom:8px;">The Definitive Organizational Hierarchy:</div>
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; font-size:13.5px; font-weight:800;">
              <span style="background:#E8F7F3; color:#0F766E; padding:6px 12px; border-radius:6px;">Nucleotide</span>
              <span style="color:#94A3B8;">&rarr;</span>
              <span style="background:#ECFEFF; color:#0E7490; padding:6px 12px; border-radius:6px;">DNA Double Helix</span>
              <span style="color:#94A3B8;">&rarr;</span>
              <span style="background:#FEF3C7; color:#B45309; padding:6px 12px; border-radius:6px;">Gene Region</span>
              <span style="color:#94A3B8;">&rarr;</span>
              <span style="background:#FCE7F3; color:#BE185D; padding:6px 12px; border-radius:6px;">Chromatin Fiber</span>
              <span style="color:#94A3B8;">&rarr;</span>
              <span style="background:#DCFCE7; color:#15803D; padding:6px 12px; border-radius:6px;">Chromosome</span>
            </div>
          </div>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0;">
            The complete complement of genetic material carried within an organism's cells is called its <strong>genome</strong>. In humans, the nuclear genome contains approximately 3.1 billion base pairs distributed across 23 pairs of chromosomes (22 pairs of autosomes and 1 pair of allosomes/sex chromosomes), containing an estimated 20,000 to 25,000 protein-coding genes.
          </p>
        </div>

        <!-- Section 1.12 – 1.14 -->
        <div style="padding-top:20px; border-top:1px solid #E2E8F0;">
          <span style="font-size:11px; font-weight:850; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Section 1.12 – 1.14</span>
          <h2 style="font-size:22px; font-weight:850; color:#12355B; margin:8px 0 10px;">Genetics in Biology & Medicine: Beyond Determinism</h2>
          <div style="background:#EFF6FF; border-left:4px solid #3B82F6; padding:16px; border-radius:8px; margin-bottom:14px; font-size:13.5px; color:#1E3A8A; line-height:1.65;">
            <strong>Fundamental Scientific Principle:</strong> Early science textbooks frequently taught "one gene = one trait" as an absolute rule. In human medicine, this is rarely true. Aside from classic single-gene conditions, most physiological traits (such as height, blood pressure, insulin sensitivity, and cognitive resilience) are <strong>polygenic</strong> and <strong>multifactorial</strong>, governed by hundreds of genes operating in concert with environmental nutrition, lifestyle, and epigenetics.
          </div>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0;">
            Modern genomic medicine uses knowledge of DNA architecture for molecular diagnostics (such as PCR testing, karyotyping for trisomies, and next-generation sequencing), allowing targeted therapies that rectify or compensate for specific biochemical disruptions.
          </p>
        </div>

      </div>

      <!-- 7. THREE FULLY ARTICULATED WORKED EXAMPLES WITH EMBEDDED VISUAL DIAGRAMS -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:16px; padding:28px; margin-bottom:28px; box-shadow:0 4px 14px rgba(18,53,91,0.03);">
        <div style="border-bottom:2px solid #F1F5F9; padding-bottom:14px; margin-bottom:24px;">
          <span style="font-size:11px; font-weight:850; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Mastery Through Visual Analysis</span>
          <h3 style="font-size:22px; font-weight:850; color:#12355B; margin:6px 0 2px;">Fully Articulated Worked Medical Examples</h3>
          <p style="font-size:13.5px; color:#64748B; margin:0;">Follow systematic first-principles scientific reasoning with embedded structural schematics.</p>
        </div>

        <!-- WORKED EXAMPLE 1.1 -->
        <div class="neet-worked-example-card" style="background:#ffffff; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:28px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:8px;">
            <span style="background:#E8F7F3; color:#0F766E; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; letter-spacing:0.5px;">
              WORKED MEDICAL FOUNDATION EXAMPLE 1.1
            </span>
            <span style="font-size:12px; color:#0F766E; font-weight:800; background:#F0FDFA; padding:2px 8px; border-radius:4px;">
              Complementary Strand Synthesis & Antiparallel Reorientation
            </span>
          </div>

          <h4 style="font-size:17.5px; font-weight:850; color:#12355B; margin:0 0 14px; line-height:1.35;">
            Deducing the 5' &rarr; 3' Complementary Sequence for a Given Template
          </h4>

          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:14px 16px; margin-bottom:16px;">
            <strong style="color:#0F766E; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">Problem Statement:</strong>
            <div style="font-size:14px; color:#1E293B; line-height:1.6;">
              A single strand of DNA from an infectious pathogen has the sequence: <br/>
              <code style="font-size:15px; font-weight:800; color:#0F766E; background:#FFFFFF; padding:2px 8px; border-radius:4px; border:1px solid #CBD5E1;">5'-A-T-G-C-C-T-A-3'</code><br/>
              What is the exact sequence of the complementary DNA strand written in standard biological orientation (5' &rarr; 3')?
            </div>
          </div>

          <!-- EMBEDDED VISUAL SCHEMATIC 1.1 -->
          <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:12px; padding:18px; margin-bottom:18px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:12px;">
              Embedded Visual Model: Antiparallel Hydrogen-Bonded Pairing
            </div>
            
            <div style="display:flex; flex-direction:column; gap:6px; align-items:center; overflow-x:auto; padding-bottom:6px;">
              <!-- Template Strand -->
              <div style="display:flex; align-items:center; gap:8px;">
                <span style="font-size:12px; font-weight:900; color:#0F766E; width:45px; text-align:right;">5' End</span>
                <span style="background:#FEE2E2; border:1.5px solid #EF4444; color:#991B1B; font-weight:900; padding:6px 12px; border-radius:6px;">A</span>
                <span style="background:#DBEAFE; border:1.5px solid #3B82F6; color:#1E40AF; font-weight:900; padding:6px 12px; border-radius:6px;">T</span>
                <span style="background:#D1FAE5; border:1.5px solid #10B981; color:#065F46; font-weight:900; padding:6px 12px; border-radius:6px;">G</span>
                <span style="background:#FEF3C7; border:1.5px solid #F59E0B; color:#92400E; font-weight:900; padding:6px 12px; border-radius:6px;">C</span>
                <span style="background:#FEF3C7; border:1.5px solid #F59E0B; color:#92400E; font-weight:900; padding:6px 12px; border-radius:6px;">C</span>
                <span style="background:#DBEAFE; border:1.5px solid #3B82F6; color:#1E40AF; font-weight:900; padding:6px 12px; border-radius:6px;">T</span>
                <span style="background:#FEE2E2; border:1.5px solid #EF4444; color:#991B1B; font-weight:900; padding:6px 12px; border-radius:6px;">A</span>
                <span style="font-size:12px; font-weight:900; color:#0F766E; width:45px;">3' End</span>
              </div>

              <!-- Hydrogen Bond Bridges -->
              <div style="display:flex; align-items:center; gap:8px; margin:2px 0;">
                <span style="width:45px;"></span>
                <span style="width:34px; text-align:center; font-weight:900; color:#0F766E;">‖</span>
                <span style="width:34px; text-align:center; font-weight:900; color:#0F766E;">‖</span>
                <span style="width:34px; text-align:center; font-weight:900; color:#0F766E;">⦀</span>
                <span style="width:34px; text-align:center; font-weight:900; color:#0F766E;">⦀</span>
                <span style="width:34px; text-align:center; font-weight:900; color:#0F766E;">⦀</span>
                <span style="width:34px; text-align:center; font-weight:900; color:#0F766E;">‖</span>
                <span style="width:34px; text-align:center; font-weight:900; color:#0F766E;">‖</span>
                <span style="width:45px;"></span>
              </div>

              <!-- Complementary Strand (Antiparallel 3' to 5') -->
              <div style="display:flex; align-items:center; gap:8px;">
                <span style="font-size:12px; font-weight:900; color:#12355B; width:45px; text-align:right;">3' End</span>
                <span style="background:#DBEAFE; border:1.5px solid #3B82F6; color:#1E40AF; font-weight:900; padding:6px 12px; border-radius:6px;">T</span>
                <span style="background:#FEE2E2; border:1.5px solid #EF4444; color:#991B1B; font-weight:900; padding:6px 12px; border-radius:6px;">A</span>
                <span style="background:#FEF3C7; border:1.5px solid #F59E0B; color:#92400E; font-weight:900; padding:6px 12px; border-radius:6px;">C</span>
                <span style="background:#D1FAE5; border:1.5px solid #10B981; color:#065F46; font-weight:900; padding:6px 12px; border-radius:6px;">G</span>
                <span style="background:#D1FAE5; border:1.5px solid #10B981; color:#065F46; font-weight:900; padding:6px 12px; border-radius:6px;">G</span>
                <span style="background:#FEE2E2; border:1.5px solid #EF4444; color:#991B1B; font-weight:900; padding:6px 12px; border-radius:6px;">A</span>
                <span style="background:#DBEAFE; border:1.5px solid #3B82F6; color:#1E40AF; font-weight:900; padding:6px 12px; border-radius:6px;">T</span>
                <span style="font-size:12px; font-weight:900; color:#12355B; width:45px;">5' End</span>
              </div>
            </div>

            <!-- Reorientation Arrow -->
            <div style="margin-top:14px; text-align:center; padding-top:10px; border-top:1px dashed #99F6E4;">
              <span style="font-size:12px; color:#475569;">Invert to standard 5' &rarr; 3' notation:</span>
              <div style="font-size:15px; font-weight:900; color:#0F766E; margin-top:4px;">
                5' — T — A — G — G — C — A — T — 3'
              </div>
            </div>
          </div>

          <!-- Step-by-Step Breakdown -->
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:16px;">
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 14px;">
              <strong style="color:#12355B; font-size:12px; text-transform:uppercase; display:block; margin-bottom:4px;">1. Apply Chargaff's Pairing</strong>
              <span style="font-size:13.5px; color:#334155; line-height:1.55;">
                A pairs with T (2 H-bonds); T pairs with A (2 H-bonds); G pairs with C (3 H-bonds); C pairs with G (3 H-bonds).
              </span>
            </div>
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px 14px;">
              <strong style="color:#12355B; font-size:12px; text-transform:uppercase; display:block; margin-bottom:4px;">2. Respect Antiparallel Polarity</strong>
              <span style="font-size:13.5px; color:#334155; line-height:1.55;">
                Direct synthesis reads: <code>3'-T-A-C-G-G-A-T-5'</code>. Because DNA polymerase reads 3'&rarr;5' and synthesizes 5'&rarr;3', orientation is strictly reversed.
              </span>
            </div>
          </div>

          <!-- Conclusion & Sanity Check -->
          <div style="background:#F0FDF4; border:1px solid #BBF7D0; border-radius:8px; padding:12px 16px; margin-bottom:12px; font-size:13.5px; color:#14532D; line-height:1.6;">
            <strong>Final Infallible Answer:</strong> <code>5'-T-A-G-G-C-A-T-3'</code>.<br/>
            <strong>Common Student Error to Avoid:</strong> Writing <code>5'-T-A-C-G-G-A-T-3'</code> without reversing direction! In modern molecular medicine and NEET assessments, DNA sequences are universally assumed to run 5' &rarr; 3' unless expressly noted otherwise.
          </div>

          <div style="background:#F1F5F9; border-left:4px solid #12355B; border-radius:0 8px 8px 0; padding:10px 14px; font-size:13px; color:#334155;">
            <strong>Clinical Application:</strong> When designing PCR primers for diagnostic COVID-19 or genetic testing assays, reverse primers must be synthesized in the reverse-complement 5' &rarr; 3' orientation to anneal to the opposing template strand.
          </div>
        </div>

        <!-- WORKED EXAMPLE 1.2 -->
        <div class="neet-worked-example-card" style="background:#ffffff; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:14px; padding:24px; margin-bottom:28px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:8px;">
            <span style="background:#E8F7F3; color:#0F766E; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; letter-spacing:0.5px;">
              WORKED MEDICAL FOUNDATION EXAMPLE 1.2
            </span>
            <span style="font-size:12px; color:#0F766E; font-weight:800; background:#F0FDFA; padding:2px 8px; border-radius:4px;">
              Hierarchical Architecture of the Genome
            </span>
          </div>

          <h4 style="font-size:17.5px; font-weight:850; color:#12355B; margin:0 0 14px; line-height:1.35;">
            Dissecting the Physical Relationship: DNA vs Gene vs Chromatin vs Chromosome
          </h4>

          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:14px 16px; margin-bottom:16px;">
            <strong style="color:#0F766E; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">Problem Scenario:</strong>
            <div style="font-size:14px; color:#1E293B; line-height:1.6;">
              A medical student asks: "Are genes and DNA distinct chemical substances located in separate cellular compartments, and how does a chromosome fit into this organization?" Provide an exact first-principles structural breakdown.
            </div>
          </div>

          <!-- EMBEDDED VISUAL SCHEMATIC 1.2: HIERARCHY -->
          <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:12px; padding:18px; margin-bottom:18px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:14px;">
              Embedded Visual Model: 5-Tier Genomic Architectural Hierarchy
            </div>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:10px;">
              <div style="background:#ffffff; border:1.5px solid #0F766E; border-radius:10px; padding:12px; text-align:center;">
                <div style="font-size:10.5px; font-weight:850; color:#0F766E; text-transform:uppercase;">1. Monomer</div>
                <div style="font-size:15px; font-weight:900; color:#12355B; margin:4px 0;">Nucleotide</div>
                <div style="font-size:12px; color:#64748B;">Sugar + Base + PO₄³⁻ (~0.34 nm)</div>
              </div>

              <div style="background:#ffffff; border:1.5px solid #0F766E; border-radius:10px; padding:12px; text-align:center;">
                <div style="font-size:10.5px; font-weight:850; color:#0F766E; text-transform:uppercase;">2. Polymer</div>
                <div style="font-size:15px; font-weight:900; color:#12355B; margin:4px 0;">DNA Molecule</div>
                <div style="font-size:12px; color:#64748B;">Double Helix chain (2 nm diameter)</div>
              </div>

              <div style="background:#ffffff; border:1.5px solid #0F766E; border-radius:10px; padding:12px; text-align:center;">
                <div style="font-size:10.5px; font-weight:850; color:#0F766E; text-transform:uppercase;">3. Functional Unit</div>
                <div style="font-size:15px; font-weight:900; color:#12355B; margin:4px 0;">Gene</div>
                <div style="font-size:12px; color:#64748B;">Segment encoding 1 transcript (kb to Mb)</div>
              </div>

              <div style="background:#ffffff; border:1.5px solid #0F766E; border-radius:10px; padding:12px; text-align:center;">
                <div style="font-size:10.5px; font-weight:850; color:#0F766E; text-transform:uppercase;">4. Nucleoprotein Complex</div>
                <div style="font-size:15px; font-weight:900; color:#12355B; margin:4px 0;">Chromatin</div>
                <div style="font-size:12px; color:#64748B;">DNA coiled on histones (10–30 nm fiber)</div>
              </div>

              <div style="background:#ffffff; border:1.5px solid #0F766E; border-radius:10px; padding:12px; text-align:center;">
                <div style="font-size:10.5px; font-weight:850; color:#0F766E; text-transform:uppercase;">5. Highest Condensation</div>
                <div style="font-size:15px; font-weight:900; color:#12355B; margin:4px 0;">Chromosome</div>
                <div style="font-size:12px; color:#64748B;">Metaphase structure (1400 nm width)</div>
              </div>
            </div>
          </div>

          <div style="font-size:14px; color:#334155; line-height:1.65; margin-bottom:14px;">
            <p style="margin:0 0 8px;"><strong>Step 1 (Chemical Identity):</strong> DNA is the chemical molecule (deoxyribonucleic acid polymer). There is no separate chemical material called "gene matter". Both genes and chromosomes are made of DNA molecules.</p>
            <p style="margin:0 0 8px;"><strong>Step 2 (Functional Boundary):</strong> A gene is a specific functional coordinate or locus along that DNA chain containing promoter, exons, introns, and regulatory sequences.</p>
            <p style="margin:0;"><strong>Step 3 (The Highway Analogy):</strong> Think of an interstate highway as the continuous DNA molecule; a specific town between Mile Marker 12 and 15 is a gene. The town is built of the exact same concrete, but defines a functional destination.</p>
          </div>

          <div style="background:#F0FDF4; border:1px solid #BBF7D0; border-radius:8px; padding:12px 16px; font-size:13.5px; color:#14532D; line-height:1.6;">
            <strong>Essential Scientific Takeaway:</strong> Genes do not float independently. A chromosome is an entire packaging assembly of one immense, continuous DNA polymer wrapped around octamers of histone proteins.
          </div>
        </div>

        <!-- WORKED EXAMPLE 1.3 -->
        <div class="neet-worked-example-card" style="background:#ffffff; border:1.5px solid #0F766E; border-left:6px solid #0F766E; border-radius:14px; padding:24px; box-shadow:0 6px 20px rgba(15,118,110,0.08);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:8px;">
            <span style="background:#E8F7F3; color:#0F766E; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; letter-spacing:0.5px;">
              WORKED MEDICAL FOUNDATION EXAMPLE 1.3
            </span>
            <span style="font-size:12px; color:#0F766E; font-weight:800; background:#F0FDFA; padding:2px 8px; border-radius:4px;">
              Mathematical Packaging & Scale Physics
            </span>
          </div>

          <h4 style="font-size:17.5px; font-weight:850; color:#12355B; margin:0 0 14px; line-height:1.35;">
            Quantifying DNA Compaction: 2 Meters into a 6-Micrometer Nucleus
          </h4>

          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:14px 16px; margin-bottom:16px;">
            <strong style="color:#0F766E; font-size:12.5px; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:4px;">Problem Statement:</strong>
            <div style="font-size:14px; color:#1E293B; line-height:1.6;">
              A human diploid cell contains approximately $6.0 \times 10^9$ base pairs of DNA. The vertical rise between successive base pairs along the double helix axis is 0.34 nanometers ($0.34 \times 10^{-9}\text{ m}$). Calculate the total linear length of uncoiled DNA in one human cell nucleus, and compute the minimum compaction ratio required to fit this DNA within a spherical nucleus of diameter 6 micrometers ($6 \times 10^{-6}\text{ m}$).
            </div>
          </div>

          <!-- EMBEDDED VISUAL SCHEMATIC 1.3: SCALE COMPACTION -->
          <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:12px; padding:18px; margin-bottom:18px;">
            <div style="font-size:11.5px; font-weight:850; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:12px;">
              Embedded Visual Model: Macroscopic Length vs Microscopic Nucleus
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px; background:#ffffff; border:1px solid #99F6E4; border-radius:10px; padding:16px;">
              <div style="flex:1; min-width:200px;">
                <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase;">Uncoiled DNA Polymer</div>
                <div style="font-size:26px; font-weight:900; color:#12355B;">2.04 Meters</div>
                <div style="height:6px; background:#0F766E; border-radius:999px; width:100%; margin-top:8px;"></div>
                <div style="font-size:11.5px; color:#64748B; margin-top:4px;">Span of adult human wingspan</div>
              </div>

              <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; padding:0 12px;">
                <span style="font-size:11px; font-weight:850; color:#0F766E; background:#E8F7F3; padding:4px 10px; border-radius:999px;">
                  340,000&times; Compaction
                </span>
                <span style="font-size:20px; color:#0F766E;">&rarr;</span>
                <span style="font-size:10.5px; color:#64748B;">Histone Spooling</span>
              </div>

              <div style="flex:1; min-width:200px;">
                <div style="font-size:11px; font-weight:850; color:#0F766E; text-transform:uppercase;">Cell Nucleus Diameter</div>
                <div style="font-size:26px; font-weight:900; color:#12355B;">6.0 &mu;m</div>
                <div style="width:18px; height:18px; border-radius:50%; background:#16A34A; margin-top:4px;"></div>
                <div style="font-size:11.5px; color:#64748B; margin-top:4px;">Microscopic sphere ($6 \times 10^{-6}\text{ m}$)</div>
              </div>
            </div>
          </div>

          <div style="font-size:14px; color:#334155; line-height:1.65; margin-bottom:14px;">
            <p style="margin:0 0 6px;"><strong>Step 1 (Length Calculation):</strong><br/>
              $\text{Length } L = (\text{Total Base Pairs}) \times (\text{Rise per Base Pair})$<br/>
              $L = (6.0 \times 10^9) \times (0.34 \times 10^{-9}\text{ m}) = 6.0 \times 0.34 = \mathbf{2.04\text{ meters}}$.
            </p>
            <p style="margin:0 0 6px;"><strong>Step 2 (Compaction Factor):</strong><br/>
              $\text{Linear Compaction Ratio} = \frac{2.04\text{ m}}{6.0 \times 10^{-6}\text{ m}} = \mathbf{340,000 : 1}$.
            </p>
          </div>

          <div style="background:#F0FDF4; border:1px solid #BBF7D0; border-radius:8px; padding:12px 16px; font-size:13.5px; color:#14532D; line-height:1.6;">
            <strong>Medical Consequence:</strong> Because genomic DNA is condensed over 340,000-fold, cells cannot express genes while chromosomes remain permanently condensed. Enzymes such as histone acetyltransferases (HATs) must chemically loosen specific chromatin domains (euchromatin) so RNA polymerase can access target genes.
          </div>
        </div>

      </div>

      <!-- 8. GUIDED PRACTICE WITH PROGRESSIVE HINTS -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:16px; padding:24px; margin-bottom:28px; box-shadow:0 4px 14px rgba(18,53,91,0.03);">
        <span style="font-size:11px; font-weight:850; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Guided Medical Inquiry</span>
        <h3 style="font-size:18px; font-weight:850; color:#12355B; margin:6px 0 10px;">Practice Exercise: Calculating Base Pair Composition (Chargaff's Law)</h3>
        <p style="font-size:14px; color:#334155; line-height:1.6; margin:0 0 14px;">
          A biochemical analysis of double-stranded genomic DNA extracted from human liver cells demonstrates that <strong>28%</strong> of the total nitrogenous bases are <strong>Adenine (A)</strong>. What percentage of the bases in this DNA sample are <strong>Cytosine (C)</strong>?
        </p>

        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:14px;">
          <button id="btn-m5-ch1-hint1" style="padding:8px 16px; font-size:12.5px; font-weight:800; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">Show Hint 1</button>
          <button id="btn-m5-ch1-hint2" style="padding:8px 16px; font-size:12.5px; font-weight:800; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">Show Hint 2</button>
          <button id="btn-m5-ch1-hint-sol" style="padding:8px 16px; font-size:12.5px; font-weight:850; border-radius:6px; border:none; background:#0F766E; color:#FFFFFF; cursor:pointer; box-shadow:0 2px 8px rgba(15,118,110,0.2);">Show Full Explanation</button>
        </div>

        <div id="m5-ch1-hint-panel" style="display:none; background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:8px; padding:14px; font-size:13.5px; line-height:1.6; color:#134E4A;"></div>
      </div>

      <!-- 9. MINI KNOWLEDGE CHECK (5 MCQs WITH SERVER VALIDATION) -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:16px; padding:28px; margin-bottom:28px; box-shadow:0 4px 14px rgba(18,53,91,0.03);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <div>
            <span style="font-size:11px; font-weight:850; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Assessment</span>
            <h3 style="font-size:20px; font-weight:850; color:#12355B; margin:6px 0 2px;">Chapter 1 Knowledge Check</h3>
            <p style="font-size:13.5px; color:#64748B; margin:0;">5 rigorous clinical and conceptual questions. Score 80%+ to unlock completion credit.</p>
          </div>
          <span style="font-size:12px; font-weight:850; color:#0F766E; background:#F0FDFA; padding:6px 14px; border-radius:8px; border:1px solid #99F6E4;">1 Mark per Question</span>
        </div>

        <!-- Question 1 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:14.5px; font-weight:850; color:#12355B; margin-bottom:10px;">
            Q1. Which statement best defines the chemical monomer of a DNA strand?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch1_q1" value="A"> A. An amino acid linked via peptide bonds to a ribose ring
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch1_q1" value="B"> B. A nucleotide consisting of a deoxyribose sugar, a phosphate group, and a nitrogenous base
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch1_q1" value="C"> C. A lipid bilayer embedded with integral nuclear proteins
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch1_q1" value="D"> D. A glucose polymer linked through alpha-1,4 glycosidic bonds
            </label>
          </div>
          <div id="m5_ch1_q1_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Question 2 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:14.5px; font-weight:850; color:#12355B; margin-bottom:10px;">
            Q2. According to Watson-Crick base-pairing geometry, which pair of nitrogenous bases is stabilized by exactly three hydrogen bonds?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch1_q2" value="A"> A. Adenine and Thymine
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch1_q2" value="B"> B. Uracil and Adenine
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch1_q2" value="C"> C. Guanine and Cytosine
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch1_q2" value="D"> D. Thymine and Cytosine
            </label>
          </div>
          <div id="m5_ch1_q2_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Question 3 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:14.5px; font-weight:850; color:#12355B; margin-bottom:10px;">
            Q3. At foundation level, how is a gene most accurately described in relation to DNA?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch1_q3" value="A"> A. A functional segment of DNA containing instructions for synthesizing a cellular product
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch1_q3" value="B"> B. A separate chemical protein floating independently outside the nucleus
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch1_q3" value="C"> C. An intact chromosome that exists only in bacterial cells
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch1_q3" value="D"> D. An enzyme that destroys excess nucleotides during translation
            </label>
          </div>
          <div id="m5_ch1_q3_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Question 4 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:14.5px; font-weight:850; color:#12355B; margin-bottom:10px;">
            Q4. Which of the following lists biological structures in correct order from smallest to largest?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch1_q4" value="A"> A. Chromosome &rarr; Gene &rarr; DNA strand &rarr; Nucleotide
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch1_q4" value="B"> B. Nucleotide &rarr; DNA strand &rarr; Gene region &rarr; Chromosome
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch1_q4" value="C"> C. Gene &rarr; Nucleotide &rarr; Chromosome &rarr; DNA strand
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch1_q4" value="D"> D. DNA strand &rarr; Chromosome &rarr; Nucleotide &rarr; Gene
            </label>
          </div>
          <div id="m5_ch1_q4_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Question 5 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:20px;">
          <div style="font-size:14.5px; font-weight:850; color:#12355B; margin-bottom:10px;">
            Q5. Why is the statement "one gene always strictly controls one human trait" considered scientifically misleading?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch1_q5" value="A"> A. Because humans do not have genes in their somatic cells
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch1_q5" value="B"> B. Because DNA changes into protein without using genes
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch1_q5" value="C"> C. Because every gene is identical across all human individuals
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch1_q5" value="D"> D. Because most complex traits involve multiple genes (polygenic) interacting with environmental and lifestyle influences
            </label>
          </div>
          <div id="m5_ch1_q5_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Submit Button -->
        <button id="btn-submit-m5-ch1-quiz" class="btn-submit-m5-quiz" data-ch="1" style="padding:12px 28px; font-size:14.5px; font-weight:850; border-radius:8px; border:none; background:#0F766E; color:#FFFFFF; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
          Submit Chapter 1 Answers
        </button>
      </div>

      <!-- 10. Summary & Completion Footer -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:16px; padding:24px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px; box-shadow:0 4px 14px rgba(18,53,91,0.03);">
        <div>
          <h4 style="font-size:16px; font-weight:850; color:#12355B; margin:0 0 4px;">Chapter 1 Mastery Complete?</h4>
          <p style="font-size:13px; color:#64748B; margin:0;">Confirm completion to log your progress on the Module 5 dashboard and proceed to Chapter 2.</p>
        </div>
        <div style="display:flex; gap:10px;">
          <button class="neet-btn-back-to-module" data-mod="5" style="padding:10px 20px; font-size:13.5px; font-weight:750; border-radius:8px; border:1px solid #CBD5E1; background:#FFFFFF; color:#334155; cursor:pointer;">
            Back to Module 5
          </button>
          <button id="btn-complete-neet-m5-ch1" class="btn-complete-neet-m5-ch" data-ch="1" data-id="141" style="padding:10px 24px; font-size:13.5px; font-weight:850; border-radius:8px; border:none; background:#16A34A; color:#FFFFFF; cursor:pointer; box-shadow:0 4px 12px rgba(22,163,74,0.25);">
            Mark Chapter 1 Complete & Next &rarr;
          </button>
        </div>
      </div>

    </div>
  `;
};


// --- SECTION 3: CHAPTER 2 VIEW ---

// =========================================================================
// CHAPTER 2: HOW CELLS USE INFORMATION — DNA, RNA & PROTEINS
// =========================================================================

window.renderNEETM5Chapter2 = function(state, chMeta, isCompleted, isUnlocked) {
  const modId = 5;
  const chSeq = 2;

  return `
    <div class="neet-chapter-container animate-fade-in" id="neet-m5-ch2-view" style="max-width:1100px; margin:0 auto; padding:24px 16px;">
      
      <!-- 1. Chapter Header Banner -->
      <div style="background:linear-gradient(135deg, #064E3B 0%, #0F766E 50%, #115E59 100%); border-radius:18px; padding:32px 28px; color:#FFFFFF; box-shadow:0 10px 30px rgba(15,118,110,0.22); margin-bottom:28px;">
        <div style="display:inline-flex; align-items:center; gap:8px; padding:5px 14px; background:rgba(255,255,255,0.14); border-radius:999px; font-size:12px; font-weight:800; text-transform:uppercase; letter-spacing:0.8px; margin-bottom:12px;">
          NEET Foundation • Module 05 • Chapter 02
        </div>
        <h1 style="font-size:30px; font-weight:900; color:#FFFFFF !important; margin:0 0 10px; line-height:1.2; letter-spacing:-0.5px;">
          How Cells Use Information — DNA, RNA &amp; Proteins
        </h1>
        <p style="font-size:15px; line-height:1.6; max-width:850px; opacity:0.92; margin:0 0 18px;">
          Bridge molecular genetics with cell biology: trace the directional flow of genetic instructions (Central Dogma), compare DNA and RNA chemistry, decode triplet codons into amino acids, explore protein folding hierarchies, and understand why mutations produce diverse biological consequences.
        </p>
        <div style="display:flex; flex-wrap:wrap; gap:16px; font-size:13px;">
          <div style="background:rgba(255,255,255,0.12); padding:6px 14px; border-radius:8px; display:flex; align-items:center; gap:6px;">
            <strong>Estimated Duration:</strong> 50 minutes
          </div>
          <div style="background:rgba(255,255,255,0.12); padding:6px 14px; border-radius:8px; display:flex; align-items:center; gap:6px;">
            <strong>Core Focus:</strong> Transcription, Translation &amp; Gene Expression
          </div>
          <div style="background:rgba(255,255,255,0.12); padding:6px 14px; border-radius:8px; display:flex; align-items:center; gap:6px;">
            <strong>Status:</strong> ${isCompleted ? '<span style="color:#86EFAC; font-weight:800;">Completed</span>' : '<span style="color:#FEF08A; font-weight:800;">In Progress</span>'}
          </div>
        </div>
      </div>

      <!-- 2. Learning Objectives -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:22px; margin-bottom:28px; box-shadow:0 4px 12px rgba(0,0,0,0.03);">
        <h3 style="font-size:16px; font-weight:850; color:#0F172A; margin:0 0 14px; text-transform:uppercase; letter-spacing:0.5px;">
          What You Will Master in This Chapter
        </h3>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px;">
          <div style="background:#F8FAFC; border-left:3.5px solid #0F766E; padding:12px 14px; border-radius:6px; font-size:13.5px; color:#334155; line-height:1.5;">
            <strong>DNA vs RNA Chemistry:</strong> Contrast ribose vs deoxyribose, uracil vs thymine, and single-stranded vs double-stranded architecture.
          </div>
          <div style="background:#F8FAFC; border-left:3.5px solid #115E59; padding:12px 14px; border-radius:6px; font-size:13.5px; color:#334155; line-height:1.5;">
            <strong>The Central Dogma:</strong> Trace nuclear transcription of mRNA through ribosomal translation into functional polypeptide enzymes.
          </div>
          <div style="background:#F8FAFC; border-left:3.5px solid #D97706; padding:12px 14px; border-radius:6px; font-size:13.5px; color:#334155; line-height:1.5;">
            <strong>Triplet Codon Code:</strong> Understand how three linear nucleotides designate one specific amino acid residue.
          </div>
          <div style="background:#F8FAFC; border-left:3.5px solid #059669; padding:12px 14px; border-radius:6px; font-size:13.5px; color:#334155; line-height:1.5;">
            <strong>Mutation Nuance:</strong> Recognize that sequence variations can be neutral (silent), advantageous, or deleterious depending on context.
          </div>
        </div>
      </div>

      <!-- 3. Concept Sections: Central Dogma, DNA vs RNA -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:28px; margin-bottom:28px;">
        
        <!-- Section 1 & 2 -->
        <div style="margin-bottom:28px;">
          <span style="font-size:11px; font-weight:800; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Section 2.1 &amp; 2.2</span>
          <h2 style="font-size:22px; font-weight:850; color:#0F172A; margin:8px 0 10px;">Why Cells Need Instructions &amp; DNA as the Permanent Archive</h2>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 12px;">
            Living cells are dynamic chemical factories. At any single second, an erythrocyte carries oxygen with hemoglobin, a pancreatic beta cell produces insulin, and a cardiomyocyte hydrolyzes ATP to generate contractile tension. However, the physical workhorses executing these physiological functions are <strong>proteins</strong>, not DNA itself.
          </p>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0;">
            DNA acts as a permanent, non-expendable archival master copy preserved securely within the protected nuclear compartment. It does not travel directly to the cytoplasm to assemble amino acids. Instead, cells employ a mobile intermediate molecule: <strong>ribonucleic acid (RNA)</strong>.
          </p>
        </div>

        <!-- Section 3 & 4: DNA vs RNA Table -->
        <div style="margin-bottom:28px; padding-top:20px; border-top:1px solid #E2E8F0;">
          <span style="font-size:11px; font-weight:800; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Section 2.3 &amp; 2.4</span>
          <h2 style="font-size:22px; font-weight:850; color:#0F172A; margin:8px 0 10px;">DNA vs RNA: Fundamental Chemical Differences</h2>
          
          <div style="overflow-x:auto; margin-top:12px;">
            <table style="width:100%; border-collapse:collapse; font-size:13.5px; text-align:left;">
              <thead>
                <tr style="background:#F1F5F9; border-bottom:2px solid #CBD5E1;">
                  <th style="padding:12px 14px; font-weight:800; color:#1E293B;">Structural Feature</th>
                  <th style="padding:12px 14px; font-weight:800; color:#115E59;">DNA (Deoxyribonucleic Acid)</th>
                  <th style="padding:12px 14px; font-weight:800; color:#0F766E;">RNA (Ribonucleic Acid)</th>
                </tr>
              </thead>
              <tbody>
                <tr style="border-bottom:1px solid #E2E8F0;">
                  <td style="padding:12px 14px; font-weight:750; color:#334155;">Pentose Sugar</td>
                  <td style="padding:12px 14px; color:#115E59;">2\'-Deoxyribose (lacks -OH at 2\' position)</td>
                  <td style="padding:12px 14px; color:#0F766E;">Ribose (contains active 2\' -OH group)</td>
                </tr>
                <tr style="border-bottom:1px solid #E2E8F0; background:#F8FAFC;">
                  <td style="padding:12px 14px; font-weight:750; color:#334155;">Nitrogenous Bases</td>
                  <td style="padding:12px 14px; color:#115E59;">Adenine, <strong>Thymine</strong>, Guanine, Cytosine</td>
                  <td style="padding:12px 14px; color:#0F766E;">Adenine, <strong>Uracil</strong>, Guanine, Cytosine</td>
                </tr>
                <tr style="border-bottom:1px solid #E2E8F0;">
                  <td style="padding:12px 14px; font-weight:750; color:#334155;">Strandedness</td>
                  <td style="padding:12px 14px; color:#115E59;">Double-stranded antiparallel helix</td>
                  <td style="padding:12px 14px; color:#0F766E;">Generally single-stranded; folds into complex secondary loops</td>
                </tr>
                <tr style="border-bottom:1px solid #E2E8F0; background:#F8FAFC;">
                  <td style="padding:12px 14px; font-weight:750; color:#334155;">Chemical Stability</td>
                  <td style="padding:12px 14px; color:#115E59;">Highly stable; survives millennia under favorable fossilization</td>
                  <td style="padding:12px 14px; color:#0F766E;">Transient; rapidly degraded by cellular ribonucleases (RNases)</td>
                </tr>
                <tr>
                  <td style="padding:12px 14px; font-weight:750; color:#334155;">Primary Role</td>
                  <td style="padding:12px 14px; color:#115E59;">Permanent genetic archival master</td>
                  <td style="padding:12px 14px; color:#0F766E;">Working messenger, adaptor, and enzymatic catalyst (ribozyme)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Section 5 & 6: Central Dogma -->
        <div style="margin-bottom:28px; padding-top:20px; border-top:1px solid #E2E8F0;">
          <span style="font-size:11px; font-weight:800; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Section 2.5 &amp; 2.6</span>
          <h2 style="font-size:22px; font-weight:850; color:#0F172A; margin:8px 0 10px;">The Central Dogma: Transcription &amp; Translation</h2>
          <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:12px; padding:18px; margin-bottom:14px;">
            <div style="font-size:13.5px; font-weight:800; color:#0F766E; margin-bottom:10px;">Directional Flow of Genetic Information:</div>
            <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap; font-size:14.5px; font-weight:850;">
              <div style="background:#E6FFFA; border:1px solid #B2F5EA; color:#0F766E; padding:8px 16px; border-radius:8px;">DNA (Archival Gene)</div>
              <span style="color:#0F766E; font-weight:900;">&rarr; Transcription &rarr;</span>
              <div style="background:#E0F2FE; border:1px solid #BAE6FD; color:#0369A1; padding:8px 16px; border-radius:8px;">mRNA (Mobile Transcript)</div>
              <span style="color:#0F766E; font-weight:900;">&rarr; Translation &rarr;</span>
              <div style="background:#DCFCE7; border:1px solid #BBF7D0; color:#15803D; padding:8px 16px; border-radius:8px;">Polypeptide Protein</div>
            </div>
          </div>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 12px;">
            <strong>Transcription:</strong> Inside the nucleus, RNA Polymerase temporarily unwinds the DNA double helix and synthesizes a complementary pre-mRNA copy using ribonucleotides (pairing A with U, and C with G).
          </p>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0;">
            <strong>Translation:</strong> The processed mRNA transcript enters the cytoplasm and docks onto a <strong>ribosome</strong>. Transfer RNA (tRNA) molecules matching consecutive 3-nucleotide <strong>codons</strong> deliver amino acids, which are linked together through peptide bonds into a growing polypeptide chain.
          </p>
        </div>

      </div>

      <!-- 4. MAJOR INTERACTIVE: INFORMATION FLOW VISUALIZER -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:16px; padding:24px; margin-bottom:32px; box-shadow:0 6px 20px rgba(0,0,0,0.04);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
          <div>
            <span style="font-size:11px; font-weight:800; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Interactive Laboratory 2.1</span>
            <h3 style="font-size:20px; font-weight:850; color:#0F172A; margin:6px 0 2px;">Molecular Gene Expression Sequence Simulator</h3>
            <p style="font-size:13.5px; color:#64748B; margin:0;">Advance through the 4 stages of information transfer from nuclear DNA to functional polypeptide.</p>
          </div>
          <div style="display:flex; gap:8px;">
            <button id="btn-flow-step-1" style="padding:6px 14px; font-size:12.5px; font-weight:800; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">1. DNA</button>
            <button id="btn-flow-step-2" style="padding:6px 14px; font-size:12.5px; font-weight:800; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">2. mRNA</button>
            <button id="btn-flow-step-3" style="padding:6px 14px; font-size:12.5px; font-weight:800; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">3. Ribosome</button>
            <button id="btn-flow-step-4" style="padding:6px 14px; font-size:12.5px; font-weight:800; border-radius:6px; border:none; background:#0F766E; color:#FFFFFF; cursor:pointer;">4. Protein</button>
          </div>
        </div>

        <canvas id="canvas-info-flow" style="width:100%; height:320px; border-radius:12px; display:block; margin-bottom:16px;"></canvas>
        <div id="info-flow-step-panel" style="margin-bottom:16px;"></div>

        <!-- Educational Model Standard -->
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px;">
          <div style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Educational Model Clarification</div>
          <p style="font-size:13px; color:#475569; line-height:1.55; margin:0;">
            <em>Note on biological fidelity:</em> This is a simplified educational model of gene expression. Actual cellular translation involves initiation factors, tRNA aminoacylation by aminoacyl-tRNA synthetases, GTP hydrolysis at each elongation cycle, chaperone proteins guiding 3D tertiary folding, and post-translational modifications (such as phosphorylation and glycosylation).
          </p>
        </div>
      </div>

      <!-- 5. Concept Sections: Proteins, Mutations & Medical Impact -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:28px; margin-bottom:28px;">
        
        <!-- Section 7, 8, 9: Proteins -->
        <div style="margin-bottom:28px;">
          <span style="font-size:11px; font-weight:800; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Section 2.7 &ndash; 2.9</span>
          <h2 style="font-size:22px; font-weight:850; color:#0F172A; margin:8px 0 10px;">Amino Acids, Protein Hierarchies &amp; Cellular Jobs</h2>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 12px;">
            Proteins are polymers composed of 20 distinct standard <strong>amino acids</strong>. The specific linear order of amino acids dictated by mRNA constitutes the <strong>primary structure</strong>. Local hydrogen bonding forms alpha-helices and beta-pleated sheets (<strong>secondary structure</strong>), which fold into compact, 3D globular or fibrous conformations (<strong>tertiary structure</strong>) stabilized by disulfide bridges, hydrophobic interactions, and ionic salt bridges.
          </p>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:16px;">
            <div style="font-size:13px; font-weight:800; color:#1E293B; margin-bottom:6px;">Vital Physiological Classes of Proteins:</div>
            <ul style="margin:0; padding-left:20px; font-size:13.5px; color:#475569; line-height:1.6;">
              <li><strong>Enzymatic Catalysts:</strong> Amylase, DNA polymerase, and carbonic anhydrase speeding up biochemical reactions by orders of magnitude.</li>
              <li><strong>Transport Machinery:</strong> Hemoglobin delivering oxygen; sodium-potassium ATPase regulating resting membrane potentials.</li>
              <li><strong>Immune Defense:</strong> Immunoglobulins (antibodies) recognizing specific microbial antigens.</li>
              <li><strong>Structural Scaffolding:</strong> Collagen in bone and connective tissue; actin and myosin in skeletal muscle fibers.</li>
            </ul>
          </div>
        </div>

        <!-- Section 11 & 12: Mutations & Nuance -->
        <div style="padding-top:20px; border-top:1px solid #E2E8F0;">
          <span style="font-size:11px; font-weight:800; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Section 2.11 &amp; 2.12</span>
          <h2 style="font-size:22px; font-weight:850; color:#0F172A; margin:8px 0 10px;">Mutations: Sequence Variations &amp; Diverse Biological Outcomes</h2>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 12px;">
            A <strong>mutation</strong> is defined simply as any change in the nucleotide sequence of an organism\'s genomic DNA. Mutations arise from DNA replication errors, oxidative metabolism, ultraviolet radiation, or chemical mutagens.
          </p>
          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:14px; border-radius:8px; margin-bottom:14px; font-size:13.5px; color:#991B1B; line-height:1.6;">
            <strong>Crucial Scientific Misconception to Avoid:</strong> Pop culture frequently portrays all mutations as catastrophic, disease-causing defects. In actual biology, mutations are the primary source of all genetic variation and evolutionary adaptability. Their phenotypic outcomes span a broad spectrum:
          </div>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px;">
            <div style="background:#F8FAFC; border:1px solid #CBD5E1; padding:14px; border-radius:8px;">
              <strong style="color:#15803D; font-size:13.5px; display:block; margin-bottom:4px;">1. Silent / Neutral</strong>
              <span style="font-size:12.5px; color:#475569;">Due to genetic code redundancy (wobble), changing GAA to GAG still encodes Glutamate, producing zero change in protein structure.</span>
            </div>
            <div style="background:#F8FAFC; border:1px solid #CBD5E1; padding:14px; border-radius:8px;">
              <strong style="color:#D97706; font-size:13.5px; display:block; margin-bottom:4px;">2. Altered / Contextual</strong>
              <span style="font-size:12.5px; color:#475569;">A missense substitution alters one amino acid. The protein may function normally or alter affinity depending on location.</span>
            </div>
            <div style="background:#F8FAFC; border:1px solid #CBD5E1; padding:14px; border-radius:8px;">
              <strong style="color:#B91C1C; font-size:13.5px; display:block; margin-bottom:4px;">3. Loss of Function / Deleterious</strong>
              <span style="font-size:12.5px; color:#475569;">A nonsense mutation generates a premature STOP codon, yielding a truncated, inactive polypeptide that causes disease.</span>
            </div>
          </div>
        </div>

      </div>

      <!-- 6. THREE DETAILED WORKED EXAMPLES WITH VISUAL DIAGRAMS -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:28px; margin-bottom:28px;">
        <div style="border-bottom:2px solid #F1F5F9; padding-bottom:12px; margin-bottom:22px;">
          <span style="font-size:11px; font-weight:800; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Step-by-Step Mastery</span>
          <h3 style="font-size:20px; font-weight:850; color:#0F172A; margin:6px 0 2px;">Chapter 2 Worked Examples</h3>
          <p style="font-size:13.5px; color:#64748B; margin:0;">Applied problems analyzing transcription, translation, and mutational consequences with integrated visual schematics.</p>
        </div>

        <!-- Example 2.1 with Visual Schematic -->
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:20px; margin-bottom:24px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase;">Worked Example 2.1</span>
            <span style="font-size:11.5px; background:#DCFCE7; color:#166534; padding:2px 8px; border-radius:4px; font-weight:750;">Transcription Deduction</span>
          </div>
          <h4 style="font-size:16px; font-weight:800; color:#0F172A; margin:0 0 10px;">
            Problem: A DNA template strand reads 3\'-T-A-C-G-G-A-T-T-C-A-C-T-5\'. Deduce the exact sequence of the transcribed mRNA molecule and count the number of amino acids encoded.
          </h4>

          <!-- Embedded Visual Schematic: Central Dogma Flow -->
          <div style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:10px; padding:18px; margin:16px 0; box-shadow:0 2px 8px rgba(15,118,110,0.06);">
            <div style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:12px; text-align:center;">
              Transcription &amp; Translation Decoding Schematic
            </div>
            
            <div style="overflow-x:auto;">
              <table style="width:100%; border-collapse:collapse; font-family:monospace; font-size:13px; text-align:center;">
                <tr style="background:#F1F5F9;">
                  <td style="padding:8px; font-weight:bold; color:#475569; text-align:left; font-family:sans-serif; width:140px;">DNA Template:</td>
                  <td style="padding:8px; color:#64748B;">3\'</td>
                  <td style="padding:8px; background:#FEE2E2; color:#991B1B; font-weight:bold; border-radius:4px;">T</td>
                  <td style="padding:8px; background:#FEF3C7; color:#92400E; font-weight:bold; border-radius:4px;">A</td>
                  <td style="padding:8px; background:#E0F2FE; color:#0369A1; font-weight:bold; border-radius:4px;">C</td>
                  <td style="padding:8px; color:#CBD5E1;">&bull;</td>
                  <td style="padding:8px; background:#DCFCE7; color:#166534; font-weight:bold; border-radius:4px;">G</td>
                  <td style="padding:8px; background:#DCFCE7; color:#166534; font-weight:bold; border-radius:4px;">G</td>
                  <td style="padding:8px; background:#FEF3C7; color:#92400E; font-weight:bold; border-radius:4px;">A</td>
                  <td style="padding:8px; color:#CBD5E1;">&bull;</td>
                  <td style="padding:8px; background:#FEE2E2; color:#991B1B; font-weight:bold; border-radius:4px;">T</td>
                  <td style="padding:8px; background:#FEE2E2; color:#991B1B; font-weight:bold; border-radius:4px;">T</td>
                  <td style="padding:8px; background:#E0F2FE; color:#0369A1; font-weight:bold; border-radius:4px;">C</td>
                  <td style="padding:8px; color:#CBD5E1;">&bull;</td>
                  <td style="padding:8px; background:#FEF3C7; color:#92400E; font-weight:bold; border-radius:4px;">A</td>
                  <td style="padding:8px; background:#E0F2FE; color:#0369A1; font-weight:bold; border-radius:4px;">C</td>
                  <td style="padding:8px; background:#FEE2E2; color:#991B1B; font-weight:bold; border-radius:4px;">T</td>
                  <td style="padding:8px; color:#64748B;">5\'</td>
                </tr>
                <tr>
                  <td style="padding:4px; font-weight:bold; color:#0F766E; text-align:left; font-family:sans-serif;">Transcription:</td>
                  <td></td>
                  <td style="color:#0F766E;">&darr;</td>
                  <td style="color:#0F766E;">&darr;</td>
                  <td style="color:#0F766E;">&darr;</td>
                  <td></td>
                  <td style="color:#0F766E;">&darr;</td>
                  <td style="color:#0F766E;">&darr;</td>
                  <td style="color:#0F766E;">&darr;</td>
                  <td></td>
                  <td style="color:#0F766E;">&darr;</td>
                  <td style="color:#0F766E;">&darr;</td>
                  <td style="color:#0F766E;">&darr;</td>
                  <td></td>
                  <td style="color:#0F766E;">&darr;</td>
                  <td style="color:#0F766E;">&darr;</td>
                  <td style="color:#0F766E;">&darr;</td>
                  <td></td>
                </tr>
                <tr style="background:#E6FFFA;">
                  <td style="padding:8px; font-weight:bold; color:#065F46; text-align:left; font-family:sans-serif;">mRNA Transcript:</td>
                  <td style="padding:8px; color:#065F46;">5\'</td>
                  <td style="padding:8px; background:#FEF3C7; color:#92400E; font-weight:bold; border-radius:4px;">A</td>
                  <td style="padding:8px; background:#F3E8FF; color:#6B21A8; font-weight:bold; border-radius:4px;">U</td>
                  <td style="padding:8px; background:#DCFCE7; color:#166534; font-weight:bold; border-radius:4px;">G</td>
                  <td style="padding:8px; color:#CBD5E1;">&bull;</td>
                  <td style="padding:8px; background:#E0F2FE; color:#0369A1; font-weight:bold; border-radius:4px;">C</td>
                  <td style="padding:8px; background:#E0F2FE; color:#0369A1; font-weight:bold; border-radius:4px;">C</td>
                  <td style="padding:8px; background:#F3E8FF; color:#6B21A8; font-weight:bold; border-radius:4px;">U</td>
                  <td style="padding:8px; color:#CBD5E1;">&bull;</td>
                  <td style="padding:8px; background:#FEF3C7; color:#92400E; font-weight:bold; border-radius:4px;">A</td>
                  <td style="padding:8px; background:#FEF3C7; color:#92400E; font-weight:bold; border-radius:4px;">A</td>
                  <td style="padding:8px; background:#DCFCE7; color:#166534; font-weight:bold; border-radius:4px;">G</td>
                  <td style="padding:8px; color:#CBD5E1;">&bull;</td>
                  <td style="padding:8px; background:#F3E8FF; color:#6B21A8; font-weight:bold; border-radius:4px;">U</td>
                  <td style="padding:8px; background:#DCFCE7; color:#166534; font-weight:bold; border-radius:4px;">G</td>
                  <td style="padding:8px; background:#FEF3C7; color:#92400E; font-weight:bold; border-radius:4px;">A</td>
                  <td style="padding:8px; color:#065F46;">3\'</td>
                </tr>
                <tr>
                  <td style="padding:4px; font-weight:bold; color:#15803D; text-align:left; font-family:sans-serif;">Ribosome Decode:</td>
                  <td></td>
                  <td colspan="3" style="border-bottom:2px solid #15803D; color:#15803D; font-weight:bold;">Codon 1</td>
                  <td></td>
                  <td colspan="3" style="border-bottom:2px solid #15803D; color:#15803D; font-weight:bold;">Codon 2</td>
                  <td></td>
                  <td colspan="3" style="border-bottom:2px solid #15803D; color:#15803D; font-weight:bold;">Codon 3</td>
                  <td></td>
                  <td colspan="3" style="border-bottom:2px solid #EF4444; color:#EF4444; font-weight:bold;">Codon 4</td>
                  <td></td>
                </tr>
                <tr style="background:#F8FAFC;">
                  <td style="padding:8px; font-weight:bold; color:#1E293B; text-align:left; font-family:sans-serif;">Amino Acid:</td>
                  <td></td>
                  <td colspan="3" style="padding:8px; font-weight:bold; color:#15803D; background:#DCFCE7; border-radius:6px;">Methionine (START)</td>
                  <td style="color:#94A3B8;">&mdash;</td>
                  <td colspan="3" style="padding:8px; font-weight:bold; color:#15803D; background:#DCFCE7; border-radius:6px;">Proline</td>
                  <td style="color:#94A3B8;">&mdash;</td>
                  <td colspan="3" style="padding:8px; font-weight:bold; color:#15803D; background:#DCFCE7; border-radius:6px;">Lysine</td>
                  <td style="color:#CBD5E1;">&bull;</td>
                  <td colspan="3" style="padding:8px; font-weight:bold; color:#B91C1C; background:#FEE2E2; border-radius:6px;">STOP (Terminates)</td>
                  <td></td>
                </tr>
              </table>
            </div>
            <div style="font-size:11.5px; color:#64748B; text-align:center; margin-top:8px;">
              Notice: RNA uses Uracil (U) instead of Thymine (T). The 4th codon (UGA) is a release factor binding signal; it does not add an amino acid.
            </div>
          </div>

          <div style="font-size:13.5px; line-height:1.6; color:#334155;">
            <p><strong>Step 1 (Base pairing with Uracil):</strong><br>
            Opposite 3\'-T is 5\'-A | Opposite 3\'-A is 5\'-U (mRNA utilizes Uracil!) | Opposite 3\'-C is 5\'-G | Opposite 3\'-G is 5\'-C.<br>
            Iterating along the 12 nucleotides yields the complete transcript: <strong>5\'-AUG-CCU-AAG-UGA-3\'</strong>.
            </p>
            <p><strong>Step 2 (Group into triplet reading frames):</strong><br>
            Codon 1: <code>5\'-AUG-3\'</code> &rarr; Methionine (the initiation codon)<br>
            Codon 2: <code>5\'-CCU-3\'</code> &rarr; Proline<br>
            Codon 3: <code>5\'-AAG-3\'</code> &rarr; Lysine<br>
            Codon 4: <code>5\'-UGA-3\'</code> &rarr; Non-coding termination codon (STOP)
            </p>
            <div style="background:#FFFFFF; border-left:3.5px solid #0F766E; padding:10px 14px; border-radius:6px; margin-top:10px;">
              <strong>Final Answer:</strong> Transcribed mRNA sequence is <strong>5\'-AUGCCUAAGUGA-3\'</strong>. Exactly <strong>3 amino acids</strong> (Met-Pro-Lys) are synthesized, because the termination codon signals translation release rather than inserting a residue.
            </div>
          </div>
        </div>

        <!-- Example 2.2 with Visual Schematic -->
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:20px; margin-bottom:24px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase;">Worked Example 2.2</span>
            <span style="font-size:11.5px; background:#DCFCE7; color:#166534; padding:2px 8px; border-radius:4px; font-weight:750;">RNA vs DNA Identification</span>
          </div>
          <h4 style="font-size:16px; font-weight:800; color:#0F172A; margin:0 0 10px;">
            Problem: A biochemical sample yields a nucleic acid with 24% Adenine, 26% Uracil, 25% Guanine, and 25% Cytosine. Identify whether this sample is double-stranded DNA, single-stranded DNA, or RNA.
          </h4>

          <!-- Embedded Visual Schematic: Decision Matrix -->
          <div style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:10px; padding:18px; margin:16px 0; box-shadow:0 2px 8px rgba(15,118,110,0.06);">
            <div style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:12px; text-align:center;">
              Biochemical Nucleic Acid Identification Matrix
            </div>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:12px;">
              <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px; text-align:center;">
                <div style="font-size:11px; font-weight:800; color:#64748B; text-transform:uppercase;">Base Composition</div>
                <div style="font-size:14px; font-weight:bold; color:#0F172A; margin:6px 0;">A=24%, U=26%, G=25%, C=25%</div>
                <div style="font-size:11.5px; color:#475569;">Uracil present; Thymine absent (0%)</div>
              </div>
              <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px; text-align:center;">
                <div style="font-size:11px; font-weight:800; color:#64748B; text-transform:uppercase;">Diagnostic Filter 1</div>
                <div style="font-size:14px; font-weight:bold; color:#B91C1C; margin:6px 0;">DNA Ruled Out</div>
                <div style="font-size:11.5px; color:#475569;">DNA cannot contain Uracil in its physiological genome</div>
              </div>
              <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:8px; padding:12px; text-align:center;">
                <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase;">Diagnostic Filter 2</div>
                <div style="font-size:14px; font-weight:bold; color:#0F766E; margin:6px 0;">Definitive RNA</div>
                <div style="font-size:11.5px; color:#065F46;">A &ne; U (24% vs 26%) confirms single-stranded RNA</div>
              </div>
            </div>
          </div>

          <div style="font-size:13.5px; line-height:1.6; color:#334155;">
            <p><strong>Step 1 (Examine base inventory):</strong> The detection of 26% <strong>Uracil (U)</strong> immediately eliminates DNA as a candidate, because DNA incorporates Thymine as its pyrimidine partner for Adenine.</p>
            <p><strong>Step 2 (Evaluate Chargaff parity):</strong> In double-stranded nucleic acids, complementary base pairing strictly requires %A = %U (or %T) and %G = %C. Here, %A (24%) &ne; %U (26%), confirming the molecule is single-stranded.</p>
            <div style="background:#FFFFFF; border-left:3.5px solid #0F766E; padding:10px 14px; border-radius:6px; margin-top:10px;">
              <strong>Final Answer:</strong> The sample is definitively <strong>RNA</strong> (specifically single-stranded RNA). The primary hallmark is the presence of Uracil.
            </div>
          </div>
        </div>

        <!-- Example 2.3 with Visual Schematic -->
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:20px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase;">Worked Example 2.3</span>
            <span style="font-size:11.5px; background:#DCFCE7; color:#166534; padding:2px 8px; border-radius:4px; font-weight:750;">Silent vs Missense Mutation Analysis</span>
          </div>
          <h4 style="font-size:16px; font-weight:800; color:#0F172A; margin:0 0 10px;">
            Scenario: An mRNA codon GAG (encoding Glutamate) undergoes a point mutation changing it to GAA. A second mutation changes GAG to GUG (encoding Valine). Contrast the biochemical and physiological consequences of both mutations.
          </h4>

          <!-- Embedded Visual Schematic: Point Mutation Comparison -->
          <div style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:10px; padding:18px; margin:16px 0; box-shadow:0 2px 8px rgba(15,118,110,0.06);">
            <div style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:14px; text-align:center;">
              Biochemical Mutation Comparison: Silent vs Pathological Missense
            </div>
            
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:14px;">
              <!-- Wildtype & Silent -->
              <div style="border:1.5px solid #BBF7D0; border-radius:8px; padding:14px; background:#F0FDF4;">
                <span style="font-size:11px; font-weight:800; background:#DCFCE7; color:#15803D; padding:2px 8px; border-radius:4px; text-transform:uppercase;">Mutation 1: Silent</span>
                <div style="font-size:15px; font-weight:bold; color:#14532D; margin:8px 0 4px;">GAG &rarr; GAA</div>
                <div style="font-size:13px; color:#166534; line-height:1.5;">
                  <strong>Encoded Amino Acid:</strong> Glutamate &rarr; Glutamate<br>
                  <strong>Chemical Character:</strong> Negatively charged hydrophilic<br>
                  <strong>Protein Tertiary Structure:</strong> Identical<br>
                  <strong>Physiological Effect:</strong> 100% normal cellular function
                </div>
              </div>

              <!-- Missense / Sickle Cell -->
              <div style="border:1.5px solid #FECACA; border-radius:8px; padding:14px; background:#FEF2F2;">
                <span style="font-size:11px; font-weight:800; background:#FEE2E2; color:#B91C1C; padding:2px 8px; border-radius:4px; text-transform:uppercase;">Mutation 2: Missense (HbS)</span>
                <div style="font-size:15px; font-weight:bold; color:#7F1D1D; margin:8px 0 4px;">GAG &rarr; GUG</div>
                <div style="font-size:13px; color:#991B1B; line-height:1.5;">
                  <strong>Encoded Amino Acid:</strong> Glutamate &rarr; <strong>Valine</strong><br>
                  <strong>Chemical Character:</strong> Non-polar hydrophobic sidechain<br>
                  <strong>Protein Tertiary Structure:</strong> Sticky hydrophobic patch<br>
                  <strong>Physiological Effect:</strong> Deoxy-HbS polymerization &rarr; Sickled RBCs
                </div>
              </div>
            </div>
          </div>

          <div style="font-size:13.5px; line-height:1.6; color:#334155;">
            <p><strong>Step 1 (Analyze GAG &rarr; GAA):</strong> Both GAG and GAA code for the acidic amino acid Glutamate due to third-base codon redundancy. Because the primary sequence is unaltered, the enzyme/protein folds identically. This is a <strong>silent mutation</strong> with no pathological effect.</p>
            <p><strong>Step 2 (Analyze GAG &rarr; GUG):</strong> GUG translates to Valine, a neutral non-polar hydrophobic residue. In the human beta-globin polypeptide at position 6, this substitution creates a hydrophobic surface patch, causing deoxy-hemoglobin molecules to polymerize into rigid fibrillar polymers, precipitating <strong>sickle cell disease</strong>.</p>
            <div style="background:#FFFFFF; border-left:3.5px solid #0F766E; padding:10px 14px; border-radius:6px; margin-top:10px;">
              <strong>Clinical Takeaway:</strong> Not all mutations cause disease. A silent mutation has no effect, while a missense mutation\'s outcome depends critically on the chemical properties of the replaced amino acid residue.
            </div>
          </div>
        </div>

      </div>

      <!-- 7. GUIDED PRACTICE -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:24px; margin-bottom:28px;">
        <span style="font-size:11px; font-weight:800; background:#FEF3C7; color:#92400E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Guided Practice</span>
        <h3 style="font-size:18px; font-weight:850; color:#0F172A; margin:6px 0 10px;">Practice Exercise: Triplet Codon Capacity</h3>
        <p style="font-size:14px; color:#334155; line-height:1.6; margin:0 0 14px;">
          An mRNA transcript contains an open reading frame of exactly <strong>450 nucleotides</strong> (from the start codon AUG through the stop codon UGA inclusive). How many amino acids will compose the finalized functional polypeptide?
        </p>

        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:14px;">
          <button id="btn-m5-ch2-hint1" style="padding:6px 14px; font-size:12.5px; font-weight:750; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">Show Hint 1</button>
          <button id="btn-m5-ch2-hint2" style="padding:6px 14px; font-size:12.5px; font-weight:750; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">Show Hint 2</button>
          <button id="btn-m5-ch2-hint-sol" style="padding:6px 14px; font-size:12.5px; font-weight:750; border-radius:6px; border:none; background:#0F766E; color:#FFFFFF; cursor:pointer;">Show Full Explanation</button>
        </div>

        <div id="m5-ch2-hint-panel" style="display:none; background:#F8FAFC; border:1px solid #CBD5E1; border-radius:8px; padding:14px; font-size:13.5px; line-height:1.55; color:#1E293B;"></div>
      </div>

      <!-- 8. MINI KNOWLEDGE CHECK (5 MCQs WITH SERVER VALIDATION) -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:28px; margin-bottom:28px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <div>
            <span style="font-size:11px; font-weight:800; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Assessment</span>
            <h3 style="font-size:20px; font-weight:850; color:#0F172A; margin:6px 0 2px;">Chapter 2 Knowledge Check</h3>
            <p style="font-size:13.5px; color:#64748B; margin:0;">5 MCQs on the Central Dogma, RNA transcription, codons, and mutations.</p>
          </div>
          <span style="font-size:12px; font-weight:800; color:#0F766E; background:#F0FDFA; padding:6px 14px; border-radius:8px; border:1px solid #99F6E4;">1 Mark per Question</span>
        </div>

        <!-- Question 1 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q1. Which of the following highlights a definitive chemical difference between RNA and DNA?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch2_q1" value="A"> A. RNA contains ribose sugar and uses Uracil instead of Thymine
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch2_q1" value="B"> B. RNA is formed exclusively from amino acid polymers
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch2_q1" value="C"> C. DNA contains Uracil while RNA contains Thymine
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch2_q1" value="D"> D. RNA lacks a phosphate group in its nucleotide backbone
            </label>
          </div>
          <div id="m5_ch2_q1_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Question 2 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q2. In the Central Dogma of molecular biology, what is the primary directional sequence of genetic information flow?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch2_q2" value="A"> A. Protein &rarr; RNA &rarr; DNA
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch2_q2" value="B"> B. DNA &rarr; RNA &rarr; Protein
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch2_q2" value="C"> C. RNA &rarr; Protein &rarr; DNA
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch2_q2" value="D"> D. Amino Acid &rarr; DNA &rarr; RNA
            </label>
          </div>
          <div id="m5_ch2_q2_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Question 3 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q3. What is a codon in molecular genetics?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch2_q3" value="A"> A. An organelle that synthesizes cellular ATP
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch2_q3" value="B"> B. A sequence of 100 adjacent amino acids in an enzyme
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch2_q3" value="C"> C. A sequence of three consecutive nucleotides specifying an amino acid
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch2_q3" value="D"> D. A phospholipid molecule in the nuclear membrane
            </label>
          </div>
          <div id="m5_ch2_q3_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Question 4 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q4. What is the direct role of cytoplasmic ribosomes in gene expression?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch2_q4" value="A"> A. Reading mRNA codons sequentially and linking amino acids into polypeptide chains
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch2_q4" value="B"> B. Packaging double-stranded DNA into nucleosomes
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch2_q4" value="C"> C. Pumping sodium and potassium across the plasma membrane
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch2_q4" value="D"> D. Replicating chromosomes during S-phase of the cell cycle
            </label>
          </div>
          <div id="m5_ch2_q4_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Question 5 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:20px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q5. Which statement about mutations is scientifically accurate?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch2_q5" value="A"> A. Every single mutation inevitably leads to an immediate fatal medical pathology
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch2_q5" value="B"> B. Mutations can only occur in RNA, never in DNA molecules
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch2_q5" value="C"> C. Mutations are sequence changes that may have neutral, altered, or disadvantageous effects depending on cellular context
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch2_q5" value="D"> D. Mutations always improve an organism\'s physical fitness in any environment
            </label>
          </div>
          <div id="m5_ch2_q5_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Submit Button -->
        <button id="btn-submit-m5-ch2-quiz" class="btn-submit-m5-quiz" style="padding:12px 28px; font-size:14.5px; font-weight:850; border-radius:8px; border:none; background:#0F766E; color:#FFFFFF; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
          Submit Chapter 2 Answers
        </button>
      </div>

      <!-- 9. Summary & Completion Footer -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:24px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
        <div>
          <h4 style="font-size:16px; font-weight:850; color:#0F172A; margin:0 0 4px;">Chapter 2 Mastery Complete?</h4>
          <p style="font-size:13px; color:#64748B; margin:0;">Save progress and proceed to Chapter 3: Inheritance — Traits, Alleles &amp; Family Patterns.</p>
        </div>
        <div style="display:flex; gap:10px;">
          <button class="neet-btn-back-to-module" data-mod="5" style="padding:10px 20px; font-size:13.5px; font-weight:750; border-radius:8px; border:1px solid #CBD5E1; background:#FFFFFF; color:#334155; cursor:pointer;">
            Back to Module 5
          </button>
          <button id="btn-complete-neet-m5-ch2" class="btn-complete-neet-m5-ch" style="padding:10px 24px; font-size:13.5px; font-weight:850; border-radius:8px; border:none; background:#16A34A; color:#FFFFFF; cursor:pointer; box-shadow:0 4px 12px rgba(22,163,74,0.25);">
            Mark Chapter 2 Complete &amp; Next &rarr;
          </button>
        </div>
      </div>

    </div>
  `;
};


// --- SECTION 4: CHAPTER 3 VIEW ---

// =========================================================================
// CHAPTER 3: INHERITANCE — TRAITS, ALLELES & FAMILY PATTERNS
// =========================================================================

window.renderNEETM5Chapter3 = function(state, chMeta, isCompleted, isUnlocked) {
  const modId = 5;
  const chSeq = 3;

  return `
    <div class="neet-chapter-container animate-fade-in" id="neet-m5-ch3-view" style="max-width:1100px; margin:0 auto; padding:24px 16px;">
      
      <!-- 1. Chapter Header Banner -->
      <div style="background:linear-gradient(135deg, #064E3B 0%, #0F766E 50%, #115E59 100%); border-radius:18px; padding:32px 28px; color:#FFFFFF; box-shadow:0 10px 30px rgba(15,118,110,0.22); margin-bottom:28px;">
        <div style="display:inline-flex; align-items:center; gap:8px; padding:5px 14px; background:rgba(255,255,255,0.14); border-radius:999px; font-size:12px; font-weight:800; text-transform:uppercase; letter-spacing:0.8px; margin-bottom:12px;">
          NEET Foundation • Module 05 • Chapter 03
        </div>
        <h1 style="font-size:30px; font-weight:900; color:#FFFFFF !important; margin:0 0 10px; line-height:1.2; letter-spacing:-0.5px;">
          Inheritance — Traits, Alleles &amp; Family Patterns
        </h1>
        <p style="font-size:15px; line-height:1.6; max-width:850px; opacity:0.92; margin:0 0 18px;">
          Master the foundational principles of heredity: distinguish alleles, genotypes, and phenotypes; construct and interpret monohybrid Punnett squares; understand genetic probability; and appreciate why real-world human traits transcend simplistic Mendelian rules.
        </p>
        <div style="display:flex; flex-wrap:wrap; gap:16px; font-size:13px;">
          <div style="background:rgba(255,255,255,0.12); padding:6px 14px; border-radius:8px; display:flex; align-items:center; gap:6px;">
            <strong>Estimated Duration:</strong> 50 minutes
          </div>
          <div style="background:rgba(255,255,255,0.12); padding:6px 14px; border-radius:8px; display:flex; align-items:center; gap:6px;">
            <strong>Core Focus:</strong> Mendelian Genetics &amp; Probability Calculations
          </div>
          <div style="background:rgba(255,255,255,0.12); padding:6px 14px; border-radius:8px; display:flex; align-items:center; gap:6px;">
            <strong>Status:</strong> ${isCompleted ? '<span style="color:#86EFAC; font-weight:800;">Completed</span>' : '<span style="color:#FEF08A; font-weight:800;">In Progress</span>'}
          </div>
        </div>
      </div>

      <!-- 2. Learning Objectives -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:22px; margin-bottom:28px; box-shadow:0 4px 12px rgba(0,0,0,0.03);">
        <h3 style="font-size:16px; font-weight:850; color:#0F172A; margin:0 0 14px; text-transform:uppercase; letter-spacing:0.5px;">
          What You Will Master in This Chapter
        </h3>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px;">
          <div style="background:#F8FAFC; border-left:3.5px solid #0F766E; padding:12px 14px; border-radius:6px; font-size:13.5px; color:#334155; line-height:1.5;">
            <strong>Genotype vs Phenotype:</strong> Distinguish underlying allelic combinations from observable physical, physiological, or biochemical traits.
          </div>
          <div style="background:#F8FAFC; border-left:3.5px solid #115E59; padding:12px 14px; border-radius:6px; font-size:13.5px; color:#334155; line-height:1.5;">
            <strong>Punnett Squares:</strong> Model monohybrid genetic crosses and calculate theoretical genotypic and phenotypic ratios.
          </div>
          <div style="background:#F8FAFC; border-left:3.5px solid #D97706; padding:12px 14px; border-radius:6px; font-size:13.5px; color:#334155; line-height:1.5;">
            <strong>Statistical Independence:</strong> Understand why Punnett square percentages represent probabilistic risks, not guaranteed family counts.
          </div>
          <div style="background:#F8FAFC; border-left:3.5px solid #059669; padding:12px 14px; border-radius:6px; font-size:13.5px; color:#334155; line-height:1.5;">
            <strong>Human Complexity:</strong> Analyze how polygenic inheritance and environmental factors shape continuous human characteristics.
          </div>
        </div>
      </div>

      <!-- 3. Concept Sections: Heredity, Traits, Alleles, Genotype & Phenotype -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:28px; margin-bottom:28px;">
        
        <!-- Section 1 to 4 -->
        <div style="margin-bottom:28px;">
          <span style="font-size:11px; font-weight:800; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Section 3.1 &ndash; 3.4</span>
          <h2 style="font-size:22px; font-weight:850; color:#0F172A; margin:8px 0 10px;">Heredity, Traits, Genes &amp; Alleles</h2>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 12px;">
            <strong>Heredity</strong> is the biological transmission of traits from parents to offspring. A <strong>trait</strong> is any detectable characteristic of an organism, such as blood group, hair texture, rhodopsin sensitivity, or enzymatic clearance rate.
          </p>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 12px;">
            While humans all carry the same set of genes (e.g., everyone has genes encoding hemoglobin chains), individual gene sequences vary slightly across the population. Alternate forms or sequence variants of a specific gene residing at the same locus on homologous chromosomes are termed <strong>alleles</strong>.
          </p>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:16px;">
            <div style="font-size:13px; font-weight:800; color:#1E293B; margin-bottom:6px;">Homologous Chromosome Pairing:</div>
            <p style="font-size:13.5px; color:#475569; line-height:1.6; margin:0;">
              Because human somatic cells are diploid ($2n = 46$), an individual carries exactly <strong>two alleles</strong> for every autosomal gene — one inherited maternally and one paternally.
            </p>
          </div>
        </div>

        <!-- Section 5 to 8: Dominant, Recessive, Genotype & Phenotype -->
        <div style="margin-bottom:28px; padding-top:20px; border-top:1px solid #E2E8F0;">
          <span style="font-size:11px; font-weight:800; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Section 3.5 &ndash; 3.8</span>
          <h2 style="font-size:22px; font-weight:850; color:#0F172A; margin:8px 0 10px;">Dominant vs Recessive, Genotype vs Phenotype</h2>
          
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:16px; margin-bottom:16px;">
            <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:10px; padding:18px;">
              <div style="font-size:12px; font-weight:800; text-transform:uppercase; color:#0F766E; margin-bottom:4px;">Underlying Genetic Code</div>
              <h4 style="font-size:18px; font-weight:900; color:#115E59; margin:0 0 8px;">Genotype</h4>
              <p style="font-size:13.5px; color:#0F766E; line-height:1.5; margin:0 0 10px;">The specific allelic combination an individual carries inside their genome (e.g., <strong>AA</strong>, <strong>Aa</strong>, or <strong>aa</strong>).</p>
              <ul style="margin:0; padding-left:18px; font-size:12.5px; color:#115E59;">
                <li><strong>Homozygous:</strong> Two identical alleles (AA or aa)</li>
                <li><strong>Heterozygous:</strong> Two different alleles (Aa)</li>
              </ul>
            </div>

            <div style="background:#ECFEFF; border:1.5px solid #A5F3FC; border-radius:10px; padding:18px;">
              <div style="font-size:12px; font-weight:800; text-transform:uppercase; color:#0E7490; margin-bottom:4px;">Observable Trait</div>
              <h4 style="font-size:18px; font-weight:900; color:#083344; margin:0 0 8px;">Phenotype</h4>
              <p style="font-size:13.5px; color:#155E75; line-height:1.5; margin:0 0 10px;">The observable physical, anatomical, biochemical, or clinical manifestation produced by the genotype interacting with the cellular environment.</p>
              <div style="font-size:12.5px; color:#0E7490; font-style:italic;">Example: Blood Group A, normal enzymatic activity, or tall stature.</div>
            </div>
          </div>

          <!-- Misconception alert -->
          <div style="background:#FEF2F2; border-left:4px solid #EF4444; padding:14px; border-radius:8px; font-size:13.5px; color:#991B1B; line-height:1.6;">
            <strong>Crucial Scientific Rule:</strong> "Dominant" does <em>not</em> mean stronger, more common, or superior! A dominant allele is simply one whose phenotypic effect is discernible even when only one copy is present ($Aa$). A "recessive" allele requires two copies ($aa$) to manifest its phenotype. In many human traits, recessive alleles are healthy, normal, and common.
          </div>
        </div>

      </div>

      <!-- 4. MAJOR INTERACTIVE: LIVE PUNNETT SQUARE SIMULATOR -->
      <div id="neet-m5-ch3-punnett-lab" style="margin-bottom:32px;"></div>

      <!-- 5. Concept Sections: Probability & Real Human Complexity -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:28px; margin-bottom:28px;">
        
        <!-- Section 9 to 12 -->
        <div style="margin-bottom:28px;">
          <span style="font-size:11px; font-weight:800; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Section 3.9 &ndash; 3.12</span>
          <h2 style="font-size:22px; font-weight:850; color:#0F172A; margin:8px 0 10px;">Probability in Heredity &amp; Pedigree Family Patterns</h2>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 12px;">
            Gregor Mendel deduced the fundamental laws of particulate inheritance through garden pea crosses:
          </p>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:16px; margin-bottom:14px;">
            <ul style="margin:0; padding-left:20px; font-size:13.5px; color:#334155; line-height:1.6;">
              <li><strong>Law of Segregation:</strong> The two alleles for a gene separate during gamete formation (meiosis) so that each sperm or egg carries only one allele.</li>
              <li><strong>Law of Independent Assortment:</strong> Genes on different non-homologous chromosomes assort independently into gametes without mutual interference.</li>
            </ul>
          </div>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0;">
            In clinical genetics, physicians use family pedigree trees to track inheritance patterns (Autosomal Dominant, Autosomal Recessive, and X-linked Recessive), calculating statistical recurrence risks for future generations.
          </p>
        </div>

        <!-- Section 13 & 14: Beyond Simple Mendel -->
        <div style="padding-top:20px; border-top:1px solid #E2E8F0;">
          <span style="font-size:11px; font-weight:800; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Section 3.13 &amp; 3.14</span>
          <h2 style="font-size:22px; font-weight:850; color:#0F172A; margin:8px 0 10px;">Why Real Human Traits Are Far More Complex</h2>
          <div style="background:#FFFBEB; border-left:4px solid #F59E0B; padding:16px; border-radius:8px; margin-bottom:14px; font-size:13.5px; color:#92400E; line-height:1.6;">
            <strong>Beyond the Pea Garden:</strong> Mendel worked with discrete qualitative traits (smooth vs wrinkled, green vs yellow). In human biology, the overwhelming majority of traits show <strong>continuous quantitative variation</strong>. Human adult height, for instance, is influenced by more than 700 distinct genetic loci, as well as childhood caloric intake, growth hormone secretion, and illness history.
          </div>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px;">
            <div style="background:#F8FAFC; border:1px solid #CBD5E1; padding:14px; border-radius:8px;">
              <strong style="color:#0F766E; font-size:13.5px; display:block; margin-bottom:4px;">Polygenic Inheritance</strong>
              <span style="font-size:12.5px; color:#475569;">Multiple independent genes contribute additively to a single phenotype (e.g., skin pigmentation, blood pressure).</span>
            </div>
            <div style="background:#F8FAFC; border:1px solid #CBD5E1; padding:14px; border-radius:8px;">
              <strong style="color:#0F766E; font-size:13.5px; display:block; margin-bottom:4px;">Codominance &amp; Incomplete</strong>
              <span style="font-size:12.5px; color:#475569;">Both alleles expressed simultaneously (e.g., ABO blood type where $I^A$ and $I^B$ produce type AB blood).</span>
            </div>
            <div style="background:#F8FAFC; border:1px solid #CBD5E1; padding:14px; border-radius:8px;">
              <strong style="color:#0F766E; font-size:13.5px; display:block; margin-bottom:4px;">Gene &times; Environment</strong>
              <span style="font-size:12.5px; color:#475569;">Environmental exposures alter phenotype without changing DNA sequence (e.g., sunlight stimulating melanin synthesis).</span>
            </div>
          </div>
        </div>

      </div>

      <!-- 6. THREE DETAILED WORKED EXAMPLES WITH VISUAL SCHEMATICS -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:28px; margin-bottom:28px;">
        <div style="border-bottom:2px solid #F1F5F9; padding-bottom:12px; margin-bottom:22px;">
          <span style="font-size:11px; font-weight:800; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Step-by-Step Mastery</span>
          <h3 style="font-size:20px; font-weight:850; color:#0F172A; margin:6px 0 2px;">Chapter 3 Worked Examples</h3>
          <p style="font-size:13.5px; color:#64748B; margin:0;">Calculate inheritance probabilities and distinguish probabilistic models from actual family outcomes with visual diagrams.</p>
        </div>

        <!-- Example 3.1 with Visual Schematic: Punnett Grid -->
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:20px; margin-bottom:24px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase;">Worked Example 3.1</span>
            <span style="font-size:11.5px; background:#DCFCE7; color:#166534; padding:2px 8px; border-radius:4px; font-weight:750;">Monohybrid Cross (Aa &times; Aa)</span>
          </div>
          <h4 style="font-size:16px; font-weight:800; color:#0F172A; margin:0 0 10px;">
            Problem: Construct a complete Punnett square for a cross between two heterozygous parents (Aa &times; Aa). Deduce the exact genotypic and phenotypic ratios.
          </h4>

          <!-- Embedded Visual Schematic: 2x2 Punnett Matrix -->
          <div style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:10px; padding:18px; margin:16px 0; box-shadow:0 2px 8px rgba(15,118,110,0.06);">
            <div style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:14px; text-align:center;">
              Monohybrid Punnett Matrix: Aa &times; Aa Cross
            </div>

            <div style="display:flex; justify-content:center; align-items:center; gap:24px; flex-wrap:wrap;">
              <!-- The 2x2 Table -->
              <table style="border-collapse:separate; border-spacing:8px; font-family:sans-serif; text-align:center;">
                <tr>
                  <td></td>
                  <td colspan="2" style="font-size:12px; font-weight:bold; color:#0F766E; padding:4px;">Maternal Gametes &rarr;</td>
                </tr>
                <tr>
                  <td style="font-size:12px; font-weight:bold; color:#0F766E; vertical-align:middle; padding:4px;">Paternal &darr;</td>
                  <td style="background:#F1F5F9; border:1.5px solid #CBD5E1; border-radius:6px; padding:10px 20px; font-weight:900; font-size:16px; color:#1E293B;">A (50%)</td>
                  <td style="background:#F1F5F9; border:1.5px solid #CBD5E1; border-radius:6px; padding:10px 20px; font-weight:900; font-size:16px; color:#1E293B;">a (50%)</td>
                </tr>
                <tr>
                  <td style="background:#F1F5F9; border:1.5px solid #CBD5E1; border-radius:6px; padding:10px 16px; font-weight:900; font-size:16px; color:#1E293B;">A (50%)</td>
                  <td style="background:#DCFCE7; border:2px solid #86EFAC; border-radius:8px; padding:16px; min-width:110px;">
                    <div style="font-size:18px; font-weight:900; color:#14532D;">AA</div>
                    <div style="font-size:11px; font-weight:bold; color:#15803D; margin-top:2px;">Dominant (25%)</div>
                  </td>
                  <td style="background:#CCFBF1; border:2px solid #5EEAD4; border-radius:8px; padding:16px; min-width:110px;">
                    <div style="font-size:18px; font-weight:900; color:#0F766E;">Aa</div>
                    <div style="font-size:11px; font-weight:bold; color:#115E59; margin-top:2px;">Dominant Carrier (25%)</div>
                  </td>
                </tr>
                <tr>
                  <td style="background:#F1F5F9; border:1.5px solid #CBD5E1; border-radius:6px; padding:10px 16px; font-weight:900; font-size:16px; color:#1E293B;">a (50%)</td>
                  <td style="background:#CCFBF1; border:2px solid #5EEAD4; border-radius:8px; padding:16px; min-width:110px;">
                    <div style="font-size:18px; font-weight:900; color:#0F766E;">Aa</div>
                    <div style="font-size:11px; font-weight:bold; color:#115E59; margin-top:2px;">Dominant Carrier (25%)</div>
                  </td>
                  <td style="background:#FEE2E2; border:2px solid #FCA5A5; border-radius:8px; padding:16px; min-width:110px;">
                    <div style="font-size:18px; font-weight:900; color:#991B1B;">aa</div>
                    <div style="font-size:11px; font-weight:bold; color:#B91C1C; margin-top:2px;">Recessive Trait (25%)</div>
                  </td>
                </tr>
              </table>

              <!-- Ratio Breakdown Summary Card -->
              <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:16px; min-width:240px; font-size:13px;">
                <div style="font-weight:850; color:#0F766E; margin-bottom:8px; text-transform:uppercase; font-size:12px;">Theoretical Ratios:</div>
                <div style="margin-bottom:10px;">
                  <strong>Genotypic Ratio:</strong><br>
                  <span style="font-family:monospace; color:#0F766E; font-size:14px; font-weight:bold;">1 AA : 2 Aa : 1 aa</span><br>
                  <span style="color:#64748B; font-size:12px;">(25% AA, 50% Aa, 25% aa)</span>
                </div>
                <div>
                  <strong>Phenotypic Ratio:</strong><br>
                  <span style="font-family:monospace; color:#15803D; font-size:14px; font-weight:bold;">3 Dominant : 1 Recessive</span><br>
                  <span style="color:#64748B; font-size:12px;">(75% Dominant trait, 25% Recessive trait)</span>
                </div>
              </div>
            </div>
          </div>

          <div style="font-size:13.5px; line-height:1.6; color:#334155;">
            <p><strong>Step 1 (Segregation of Alleles):</strong> Both heterozygous parents form two classes of gametes with equal probability: 50% carry allele <em>A</em>, and 50% carry allele <em>a</em>.</p>
            <p><strong>Step 2 (Fertilization Combinations):</strong> Combining gametes yields 4 equally likely quadrants: 1/4 <em>AA</em>, 2/4 <em>Aa</em>, and 1/4 <em>aa</em>.</p>
            <div style="background:#FFFFFF; border-left:3.5px solid #0F766E; padding:10px 14px; border-radius:6px; margin-top:10px;">
              <strong>Final Answer:</strong> Genotypic ratio is <strong>1 AA : 2 Aa : 1 aa</strong> (1:2:1). Phenotypic ratio is <strong>3 Dominant : 1 Recessive</strong> (3:1).
            </div>
          </div>
        </div>

        <!-- Example 3.2 with Visual Schematic: Carrier Cross Probability Tree -->
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:20px; margin-bottom:24px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase;">Worked Example 3.2</span>
            <span style="font-size:11.5px; background:#DCFCE7; color:#166534; padding:2px 8px; border-radius:4px; font-weight:750;">Carrier Cross (Ff &times; Ff)</span>
          </div>
          <h4 style="font-size:16px; font-weight:800; color:#0F172A; margin:0 0 10px;">
            Problem: Cystic fibrosis is an autosomal recessive disorder ($f$). Two healthy carrier parents ($Ff \times Ff$) plan a pregnancy. Calculate the exact probability that their child will be clinically affected.
          </h4>

          <!-- Embedded Visual Schematic: Probability Tree -->
          <div style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:10px; padding:18px; margin:16px 0; box-shadow:0 2px 8px rgba(15,118,110,0.06);">
            <div style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:14px; text-align:center;">
              Autosomal Recessive Inheritance Branching Tree
            </div>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:12px; text-align:center;">
              <div style="background:#F0FDF4; border:1px solid #BBF7D0; border-radius:8px; padding:12px;">
                <div style="font-size:11px; font-weight:800; color:#15803D; text-transform:uppercase;">Father\'s Sperm</div>
                <div style="font-size:16px; font-weight:bold; color:#14532D; margin:4px 0;">50% F | 50% f</div>
                <div style="font-size:12px; color:#166534;">Independent meiotic assortment</div>
              </div>
              <div style="background:#F0FDF4; border:1px solid #BBF7D0; border-radius:8px; padding:12px;">
                <div style="font-size:11px; font-weight:800; color:#15803D; text-transform:uppercase;">Mother\'s Ovum</div>
                <div style="font-size:16px; font-weight:bold; color:#14532D; margin:4px 0;">50% F | 50% f</div>
                <div style="font-size:12px; color:#166534;">Independent meiotic assortment</div>
              </div>
              <div style="background:#FEF2F2; border:1.5px solid #FCA5A5; border-radius:8px; padding:12px;">
                <div style="font-size:11px; font-weight:800; color:#B91C1C; text-transform:uppercase;">Recurrence Risk ($ff$)</div>
                <div style="font-size:18px; font-weight:900; color:#991B1B; margin:4px 0;">1/2 &times; 1/2 = 25%</div>
                <div style="font-size:12px; color:#B91C1C;">Clinically affected child</div>
              </div>
            </div>
          </div>

          <div style="font-size:13.5px; line-height:1.6; color:#334155;">
            <p><strong>Step 1 (Identify target genotype):</strong> Clinical expression of autosomal recessive cystic fibrosis requires inheriting two defective alleles: <strong>ff</strong>.</p>
            <p><strong>Step 2 (Apply Multiplication Law):</strong> The probability of the mother contributing allele <em>f</em> is 1/2. The probability of the father contributing allele <em>f</em> is 1/2. Because gametogenesis in both parents occurs independently:</p>
            <p style="font-family:monospace; background:#F1F5F9; padding:8px 12px; border-radius:6px; color:#0F766E; font-weight:bold;">
              P(ff) = P(maternal f) &times; P(paternal f) = (1/2) &times; (1/2) = 1/4 = 25%
            </p>
            <div style="background:#FFFFFF; border-left:3.5px solid #0F766E; padding:10px 14px; border-radius:6px; margin-top:10px;">
              <strong>Final Answer:</strong> Exactly <strong>25% (1 in 4)</strong> for each pregnancy. The child also has a 50% probability of being a healthy carrier (Ff) and a 25% probability of being a homozygous non-carrier (FF).
            </div>
          </div>
        </div>

        <!-- Example 3.3 with Visual Schematic: Statistical Independence in Pedigree -->
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:20px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase;">Worked Example 3.3</span>
            <span style="font-size:11.5px; background:#DCFCE7; color:#166534; padding:2px 8px; border-radius:4px; font-weight:750;">Statistical Independence in Counseling</span>
          </div>
          <h4 style="font-size:16px; font-weight:800; color:#0F172A; margin:0 0 10px;">
            Scenario: The carrier parents ($Ff \times Ff$) have already had one child with cystic fibrosis ($ff$). The father concludes that because the recurrence risk is 1 in 4, their next three children are guaranteed to be healthy. How should a clinical geneticist advise them?
          </h4>

          <!-- Embedded Visual Schematic: Memoryless Fertilization -->
          <div style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:10px; padding:18px; margin:16px 0; box-shadow:0 2px 8px rgba(15,118,110,0.06);">
            <div style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:14px; text-align:center;">
              Clinical Pedigree: Independence Across Pregnancies
            </div>

            <div style="display:flex; justify-content:center; align-items:center; gap:20px; flex-wrap:wrap;">
              <!-- Pregnancy 1 -->
              <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:10px; padding:14px 18px; text-align:center; min-width:180px;">
                <div style="font-size:11px; font-weight:bold; color:#64748B; text-transform:uppercase;">Pregnancy #1 (Observed)</div>
                <div style="font-size:20px; font-weight:900; color:#B91C1C; margin:6px 0;">Affected ($ff$)</div>
                <div style="font-size:11.5px; color:#475569;">Event occurred (25% outcome)</div>
              </div>

              <div style="font-size:24px; font-weight:bold; color:#0F766E;">&rarr;</div>

              <!-- Pregnancy 2 -->
              <div style="background:#F0FDFA; border:2px solid #0F766E; border-radius:10px; padding:14px 18px; text-align:center; min-width:200px;">
                <div style="font-size:11px; font-weight:bold; color:#0F766E; text-transform:uppercase;">Pregnancy #2 (Next Child)</div>
                <div style="font-size:20px; font-weight:900; color:#0F766E; margin:6px 0;">Risk: Still 25%</div>
                <div style="font-size:11.5px; color:#115E59; font-weight:600;">Independent fertilizing event!</div>
              </div>
            </div>

            <div style="text-align:center; margin-top:12px; font-size:12px; color:#475569;">
              <strong>Biological Fact:</strong> Gametogenesis and fertilization possess zero memory of prior outcomes. Prior births do not adjust future probabilities.
            </div>
          </div>

          <div style="font-size:13.5px; line-height:1.6; color:#334155;">
            <p><strong>Step 1 (Address the Gambler\'s Fallacy):</strong> Gamete fusion is a memoryless physical process. The maternal ovary and paternal testicle do not remember previous fertilizations.</p>
            <p><strong>Step 2 (Recalculate subsequent probability):</strong> For pregnancy #2, the identical Mendelian odds apply:<br>
            &bull; 25% risk of affected child ($ff$)<br>
            &bull; 50% probability of asymptomatic carrier ($Ff$)<br>
            &bull; 25% probability of homozygous unaffected ($FF$)
            </p>
            <div style="background:#FFFFFF; border-left:3.5px solid #0F766E; padding:10px 14px; border-radius:6px; margin-top:10px;">
              <strong>Clinical Conclusion:</strong> The father\'s assumption is erroneous and dangerous. The risk of cystic fibrosis in pregnancy #2 is exactly <strong>25%</strong>, identical to pregnancy #1. Probabilities govern likelihood per event, not guaranteed individual quotas.
            </div>
          </div>
        </div>

      </div>

      <!-- 7. GUIDED PRACTICE -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:24px; margin-bottom:28px;">
        <span style="font-size:11px; font-weight:800; background:#FEF3C7; color:#92400E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Guided Practice</span>
        <h3 style="font-size:18px; font-weight:850; color:#0F172A; margin:6px 0 10px;">Practice Exercise: Deducing Parental Genotypes</h3>
        <p style="font-size:14px; color:#334155; line-height:1.6; margin:0 0 14px;">
          In a simplified genetic model, brown eye color (B) is dominant over blue eye color (b). Two brown-eyed parents have a blue-eyed child. What are the definitive genotypes of both parents?
        </p>

        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:14px;">
          <button id="btn-m5-ch3-hint1" style="padding:6px 14px; font-size:12.5px; font-weight:750; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">Show Hint 1</button>
          <button id="btn-m5-ch3-hint2" style="padding:6px 14px; font-size:12.5px; font-weight:750; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">Show Hint 2</button>
          <button id="btn-m5-ch3-hint-sol" style="padding:6px 14px; font-size:12.5px; font-weight:750; border-radius:6px; border:none; background:#0F766E; color:#FFFFFF; cursor:pointer;">Show Full Explanation</button>
        </div>

        <div id="m5-ch3-hint-panel" style="display:none; background:#F8FAFC; border:1px solid #CBD5E1; border-radius:8px; padding:14px; font-size:13.5px; line-height:1.55; color:#1E293B;"></div>
      </div>

      <!-- 8. MINI KNOWLEDGE CHECK (5 MCQs WITH SERVER VALIDATION) -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:28px; margin-bottom:28px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <div>
            <span style="font-size:11px; font-weight:800; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Assessment</span>
            <h3 style="font-size:20px; font-weight:850; color:#0F172A; margin:6px 0 2px;">Chapter 3 Knowledge Check</h3>
            <p style="font-size:13.5px; color:#64748B; margin:0;">5 rigorous questions on Mendelian crosses, probability, and genotype-phenotype dynamics.</p>
          </div>
          <span style="font-size:12px; font-weight:800; color:#0F766E; background:#F0FDFA; padding:6px 14px; border-radius:8px; border:1px solid #99F6E4;">1 Mark per Question</span>
        </div>

        <!-- Question 1 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q1. Which statement correctly distinguishes genotype from phenotype?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch3_q1" value="A"> A. Genotype is the physical appearance, while phenotype is the DNA sequence
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch3_q1" value="B"> B. Genotype describes the specific combination of alleles inherited, whereas phenotype describes observable characteristics
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch3_q1" value="C"> C. Genotypes exist only in plants, while phenotypes exist only in animals
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch3_q1" value="D"> D. Phenotypes never change throughout an organism\'s lifespan
            </label>
          </div>
          <div id="m5_ch3_q1_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Question 2 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q2. In a monohybrid cross between two heterozygous parents (Aa &times; Aa), what is the theoretical probability of producing a homozygous recessive (aa) offspring?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch3_q2" value="A"> A. 0%
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch3_q2" value="B"> B. 50%
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch3_q2" value="C"> C. 25%
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch3_q2" value="D"> D. 75%
            </label>
          </div>
          <div id="m5_ch3_q2_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Question 3 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q3. In a simplified Mendelian model, what is the precise biological definition of a dominant allele?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch3_q3" value="A"> A. The allele whose phenotypic trait is expressed in a heterozygous individual (Aa)
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch3_q3" value="B"> B. The allele that destroys all other alleles in the nucleus
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch3_q3" value="C"> C. An allele that is always more common in the general human population
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch3_q3" value="D"> D. An allele that cannot undergo replication during S-phase
            </label>
          </div>
          <div id="m5_ch3_q3_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Question 4 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q4. Two parents with genotype Aa have a child. What is the probability that this child will also be heterozygous (Aa)?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch3_q4" value="A"> A. 25% (1 in 4)
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch3_q4" value="B"> B. 100% (4 in 4)
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch3_q4" value="C"> C. 0%
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch3_q4" value="D"> D. 50% (2 in 4)
            </label>
          </div>
          <div id="m5_ch3_q4_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Question 5 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:20px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q5. Why does a 25% Punnett square calculation not guarantee that in a family with 4 children, exactly 1 will have the recessive trait?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch3_q5" value="A"> A. Because Punnett squares are entirely unscientific and false
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch3_q5" value="B"> B. Because each fertilization is an independent statistical event governed by probability
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch3_q5" value="C"> C. Because human eggs always destroy recessive sperm cells
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch3_q5" value="D"> D. Because recessive genes can only be passed from fathers, never mothers
            </label>
          </div>
          <div id="m5_ch3_q5_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Submit Button -->
        <button id="btn-submit-m5-ch3-quiz" class="btn-submit-m5-quiz" style="padding:12px 28px; font-size:14.5px; font-weight:850; border-radius:8px; border:none; background:#0F766E; color:#FFFFFF; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
          Submit Chapter 3 Answers
        </button>
      </div>

      <!-- 9. Summary & Completion Footer -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:24px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
        <div>
          <h4 style="font-size:16px; font-weight:850; color:#0F172A; margin:0 0 4px;">Chapter 3 Mastery Complete?</h4>
          <p style="font-size:13px; color:#64748B; margin:0;">Save progress and proceed to Chapter 4: Cell Division, Variation &amp; Genetic Diversity.</p>
        </div>
        <div style="display:flex; gap:10px;">
          <button class="neet-btn-back-to-module" data-mod="5" style="padding:10px 20px; font-size:13.5px; font-weight:750; border-radius:8px; border:1px solid #CBD5E1; background:#FFFFFF; color:#334155; cursor:pointer;">
            Back to Module 5
          </button>
          <button id="btn-complete-neet-m5-ch3" class="btn-complete-neet-m5-ch" style="padding:10px 24px; font-size:13.5px; font-weight:850; border-radius:8px; border:none; background:#16A34A; color:#FFFFFF; cursor:pointer; box-shadow:0 4px 12px rgba(22,163,74,0.25);">
            Mark Chapter 3 Complete &amp; Next &rarr;
          </button>
        </div>
      </div>

    </div>
  `;
};


// --- SECTION 5: CHAPTER 4 VIEW ---

// =========================================================================
// CHAPTER 4: CELL DIVISION, VARIATION & GENETIC DIVERSITY
// =========================================================================

window.renderNEETM5Chapter4 = function(state, chMeta, isCompleted, isUnlocked) {
  const modId = 5;
  const chSeq = 4;

  return `
    <div class="neet-chapter-container animate-fade-in" id="neet-m5-ch4-view" style="max-width:1100px; margin:0 auto; padding:24px 16px;">
      
      <!-- 1. Chapter Header Banner -->
      <div style="background:linear-gradient(135deg, #064E3B 0%, #0F766E 50%, #115E59 100%); border-radius:18px; padding:32px 28px; color:#FFFFFF; box-shadow:0 10px 30px rgba(15,118,110,0.22); margin-bottom:28px;">
        <div style="display:inline-flex; align-items:center; gap:8px; padding:5px 14px; background:rgba(255,255,255,0.14); border-radius:999px; font-size:12px; font-weight:800; text-transform:uppercase; letter-spacing:0.8px; margin-bottom:12px;">
          NEET Foundation • Module 05 • Chapter 04
        </div>
        <h1 style="font-size:30px; font-weight:900; color:#FFFFFF !important; margin:0 0 10px; line-height:1.2; letter-spacing:-0.5px;">
          Cell Division, Variation &amp; Genetic Diversity
        </h1>
        <p style="font-size:15px; line-height:1.6; max-width:850px; opacity:0.92; margin:0 0 18px;">
          Investigate the two grand mechanisms of nuclear division: mitosis for somatic growth and tissue regeneration, and meiosis for chromosome reduction in gametogenesis. Discover how independent assortment and crossing-over generate vast combinatorial genetic diversity among siblings.
        </p>
        <div style="display:flex; flex-wrap:wrap; gap:16px; font-size:13px;">
          <div style="background:rgba(255,255,255,0.12); padding:6px 14px; border-radius:8px; display:flex; align-items:center; gap:6px;">
            <strong>Estimated Duration:</strong> 50 minutes
          </div>
          <div style="background:rgba(255,255,255,0.12); padding:6px 14px; border-radius:8px; display:flex; align-items:center; gap:6px;">
            <strong>Core Focus:</strong> Mitosis, Meiosis &amp; Combinatorial Diversity
          </div>
          <div style="background:rgba(255,255,255,0.12); padding:6px 14px; border-radius:8px; display:flex; align-items:center; gap:6px;">
            <strong>Status:</strong> ${isCompleted ? '<span style="color:#86EFAC; font-weight:800;">Completed</span>' : '<span style="color:#FEF08A; font-weight:800;">In Progress</span>'}
          </div>
        </div>
      </div>

      <!-- 2. Learning Objectives -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:22px; margin-bottom:28px; box-shadow:0 4px 12px rgba(0,0,0,0.03);">
        <h3 style="font-size:16px; font-weight:850; color:#0F172A; margin:0 0 14px; text-transform:uppercase; letter-spacing:0.5px;">
          What You Will Master in This Chapter
        </h3>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px;">
          <div style="background:#F8FAFC; border-left:3.5px solid #0F766E; padding:12px 14px; border-radius:6px; font-size:13.5px; color:#334155; line-height:1.5;">
            <strong>Mitotic Continuity:</strong> Trace the stages of mitosis maintaining exact diploid ($2n$) chromosome numbers across somatic daughter cells.
          </div>
          <div style="background:#F8FAFC; border-left:3.5px solid #115E59; padding:12px 14px; border-radius:6px; font-size:13.5px; color:#334155; line-height:1.5;">
            <strong>Meiotic Reduction:</strong> Explain how two successive divisions yield 4 genetically distinct haploid ($n$) gametes.
          </div>
          <div style="background:#F8FAFC; border-left:3.5px solid #059669; padding:12px 14px; border-radius:6px; font-size:13.5px; color:#334155; line-height:1.5;">
            <strong>Combinatorial Diversity:</strong> Calculate how independent assortment generates $>8.3$ million unique gametic chromosome combinations in humans.
          </div>
          <div style="background:#F8FAFC; border-left:3.5px solid #D97706; padding:12px 14px; border-radius:6px; font-size:13.5px; color:#334155; line-height:1.5;">
            <strong>Clinical Checkpoints:</strong> Understand how spindle checkpoint failures lead to aneuploidy and oncogenesis.
          </div>
        </div>
      </div>

      <!-- 3. Concept Sections: Why Cells Divide & Mitosis -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:28px; margin-bottom:28px;">
        
        <!-- Section 1 to 3 -->
        <div style="margin-bottom:28px;">
          <span style="font-size:11px; font-weight:800; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Section 4.1 &ndash; 4.3</span>
          <h2 style="font-size:22px; font-weight:850; color:#0F172A; margin:8px 0 10px;">Why Cells Divide: Growth, Tissue Repair &amp; The Cell Cycle</h2>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 12px;">
            A human adult is composed of approximately 37 trillion cells, all originating from a single fertilized zygote. To construct, maintain, and repair this organism, cells must divide. Cell division fulfills three fundamental biological mandates:
          </p>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px; margin-bottom:16px;">
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; padding:14px; border-radius:8px;">
              <strong style="color:#0F766E; font-size:13.5px; display:block; margin-bottom:4px;">1. Somatic Growth</strong>
              <span style="font-size:12.5px; color:#475569;">Multiplying cell count from embryogenesis through childhood to adult stature.</span>
            </div>
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; padding:14px; border-radius:8px;">
              <strong style="color:#0F766E; font-size:13.5px; display:block; margin-bottom:4px;">2. Continuous Tissue Repair</strong>
              <span style="font-size:12.5px; color:#475569;">Replacing billions of exfoliated epidermal cells and intestinal enterocytes every 48 hours.</span>
            </div>
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; padding:14px; border-radius:8px;">
              <strong style="color:#0F766E; font-size:13.5px; display:block; margin-bottom:4px;">3. Gametogenesis</strong>
              <span style="font-size:12.5px; color:#475569;">Producing specialized haploid sex cells (sperm and oocytes) for sexual reproduction.</span>
            </div>
          </div>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0;">
            The <strong>cell cycle</strong> consists of Interphase ($G_1$ growth, $S$ DNA synthesis where 46 chromosomes replicate into sister chromatids, and $G_2$ checkpoint proofreading) followed by the $M$-phase (Mitosis and Cytokinesis).
          </p>
        </div>

        <!-- Section 4 & 5: Mitosis Stages -->
        <div style="padding-top:20px; border-top:1px solid #E2E8F0;">
          <span style="font-size:11px; font-weight:800; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Section 4.4 &amp; 4.5</span>
          <h2 style="font-size:22px; font-weight:850; color:#0F172A; margin:8px 0 10px;">Mitosis: The Engine of Genetic Continuity</h2>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 14px;">
            Mitosis is equational nuclear division. One diploid somatic progenitor ($2n$) yields two genetically identical diploid daughter cells ($2n$), preserving identical karyotype and chromosomal integrity.
          </p>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:10px; font-size:13px;">
            <div style="background:#F8FAFC; border:1px solid #CBD5E1; padding:10px; border-radius:6px;">
              <strong style="color:#0F766E; display:block;">Prophase</strong> Chromatin condenses; centrosomes migrate; envelope fragments.
            </div>
            <div style="background:#F8FAFC; border:1px solid #CBD5E1; padding:10px; border-radius:6px;">
              <strong style="color:#115E59; display:block;">Metaphase</strong> Microtubules align chromosomes along the equatorial plate.
            </div>
            <div style="background:#F8FAFC; border:1px solid #CBD5E1; padding:10px; border-radius:6px;">
              <strong style="color:#D97706; display:block;">Anaphase</strong> Cohesin cleaves; sister chromatids disjoin to opposite poles.
            </div>
            <div style="background:#F8FAFC; border:1px solid #CBD5E1; padding:10px; border-radius:6px;">
              <strong style="color:#15803D; display:block;">Telophase</strong> Nuclear envelopes reform; contractile ring initiates cleavage furrow.
            </div>
          </div>
        </div>

      </div>

      <!-- 4. MAJOR INTERACTIVE: MITOSIS STEP-BY-STEP ANIMATOR -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:16px; padding:24px; margin-bottom:32px; box-shadow:0 6px 20px rgba(0,0,0,0.04);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
          <div>
            <span style="font-size:11px; font-weight:800; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Interactive Laboratory 4.1</span>
            <h3 style="font-size:20px; font-weight:850; color:#0F172A; margin:6px 0 2px;">Mitosis 5-Stage Cellular Dissection</h3>
            <p style="font-size:13.5px; color:#64748B; margin:0;">Step through nuclear division to observe spindle mechanics, chromosomal disjunction, and cytokinesis.</p>
          </div>
          <div style="display:flex; gap:8px;">
            <button id="btn-mit-step-1" style="padding:6px 12px; font-size:12px; font-weight:800; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">1. Interphase</button>
            <button id="btn-mit-step-2" style="padding:6px 12px; font-size:12px; font-weight:800; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">2. Prophase</button>
            <button id="btn-mit-step-3" style="padding:6px 12px; font-size:12px; font-weight:800; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">3. Metaphase</button>
            <button id="btn-mit-step-4" style="padding:6px 12px; font-size:12px; font-weight:800; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">4. Anaphase</button>
            <button id="btn-mit-step-5" style="padding:6px 12px; font-size:12px; font-weight:800; border-radius:6px; border:none; background:#0F766E; color:#FFFFFF; cursor:pointer;">5. Telophase</button>
          </div>
        </div>

        <canvas id="canvas-mitosis-3d" style="width:100%; height:320px; border-radius:12px; display:block; margin-bottom:16px;"></canvas>
        <div id="mitosis-stage-label-panel" style="margin-bottom:16px;"></div>

        <!-- Scientific Standard Box -->
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:18px;">
          <div style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:4px;">Biological Significance &amp; Control</div>
          <p style="font-size:13px; color:#475569; line-height:1.55; margin:0;">
            <em>Clinical Checkpoint Insight:</em> During metaphase, the spindle assembly checkpoint (SAC) blocks anaphase until every single kinetochore is stably bound to opposing spindle fibers. Failure of this checkpoint leads to premature chromosome separation, creating aneuploidy (abnormal chromosome numbers) — a hallmark of malignant cancer progression.
          </p>
        </div>
      </div>

      <!-- 5. Concept Sections: Meiosis, Variation, Recombination & Sibling Differences -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:28px; margin-bottom:28px;">
        
        <!-- Section 6 to 10: Meiosis & Recombination -->
        <div style="margin-bottom:28px;">
          <span style="font-size:11px; font-weight:800; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Section 4.6 &ndash; 4.10</span>
          <h2 style="font-size:22px; font-weight:850; color:#0F172A; margin:8px 0 10px;">Meiosis: Reduction Division &amp; Genetic Recombination</h2>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 12px;">
            If gametes (sperm and egg) were produced by mitosis, each would contain 46 chromosomes. When combined during fertilization, the resulting zygote would carry 92 chromosomes, doubling with each generation — an unsustainable biological disaster.
          </p>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 14px;">
            To maintain a stable chromosome number of 46, organisms employ <strong>meiosis</strong>: two rounds of nuclear division (Meiosis I and Meiosis II) following a single round of DNA replication, reducing chromosome number from <strong>diploid ($2n = 46$)</strong> to <strong>haploid ($n = 23$)</strong>.
          </p>

          <!-- Mitosis vs Meiosis Comparison Table -->
          <div style="overflow-x:auto; margin-top:14px;">
            <table style="width:100%; border-collapse:collapse; font-size:13px; text-align:left;">
              <thead>
                <tr style="background:#F1F5F9; border-bottom:2px solid #CBD5E1;">
                  <th style="padding:10px 12px; font-weight:800; color:#1E293B;">Feature</th>
                  <th style="padding:10px 12px; font-weight:800; color:#0F766E;">Mitosis</th>
                  <th style="padding:10px 12px; font-weight:800; color:#115E59;">Meiosis</th>
                </tr>
              </thead>
              <tbody>
                <tr style="border-bottom:1px solid #E2E8F0;">
                  <td style="padding:10px 12px; font-weight:750;">Primary Purpose</td>
                  <td style="padding:10px 12px; color:#0F766E;">Somatic growth, tissue repair</td>
                  <td style="padding:10px 12px; color:#115E59;">Production of haploid gametes (sperm/egg)</td>
                </tr>
                <tr style="border-bottom:1px solid #E2E8F0; background:#F8FAFC;">
                  <td style="padding:10px 12px; font-weight:750;">Nuclear Divisions</td>
                  <td style="padding:10px 12px; color:#0F766E;">One division</td>
                  <td style="padding:10px 12px; color:#115E59;">Two divisions (Meiosis I &amp; Meiosis II)</td>
                </tr>
                <tr style="border-bottom:1px solid #E2E8F0;">
                  <td style="padding:10px 12px; font-weight:750;">Daughter Cells</td>
                  <td style="padding:10px 12px; color:#0F766E;">Two diploid ($2n$) cells</td>
                  <td style="padding:10px 12px; color:#115E59;">Four haploid ($n$) gametes</td>
                </tr>
                <tr style="border-bottom:1px solid #E2E8F0; background:#F8FAFC;">
                  <td style="padding:10px 12px; font-weight:750;">Genetic Continuity</td>
                  <td style="padding:10px 12px; color:#0F766E;">Genetically identical clones</td>
                  <td style="padding:10px 12px; color:#115E59;">Genetically diverse due to assortment &amp; crossing-over</td>
                </tr>
                <tr>
                  <td style="padding:10px 12px; font-weight:750;">Synapsis &amp; Crossing Over</td>
                  <td style="padding:10px 12px; color:#0F766E;">Absent</td>
                  <td style="padding:10px 12px; color:#115E59;">Present in Prophase I (chiasmata formation)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Section 11 to 14: Sibling Variation -->
        <div style="padding-top:20px; border-top:1px solid #E2E8F0;">
          <span style="font-size:11px; font-weight:800; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Section 4.11 &ndash; 4.14</span>
          <h2 style="font-size:22px; font-weight:850; color:#0F172A; margin:8px 0 10px;">Why Siblings Can Differ: Combinatorial Mathematics</h2>
          <p style="font-size:14.5px; line-height:1.7; color:#334155; margin:0 0 12px;">
            Why do brothers and sisters born to the exact same parents display different facial features, eye colors, heights, and immunological responses? The answer lies in three stochastic mechanisms during sexual reproduction:
          </p>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:16px;">
            <div style="font-size:13.5px; color:#334155; line-height:1.6;">
              1. <strong>Independent Assortment:</strong> In humans ($n = 23$), maternal and paternal chromosomes orient randomly along the metaphase plate. The number of possible gametic chromosome combinations is $2^{23} = \mathbf{8,388,608}$ unique combinations from one parent alone!<br>
              2. <strong>Crossing Over (Recombination):</strong> Homologous non-sister chromatids physically swap genomic segments during Prophase I, creating entirely novel chimeric chromosomes.<br>
              3. <strong>Random Fertilization:</strong> When any one of 8.4 million sperm fertilizes any one of 8.4 million oocytes, the potential zygotic combinations exceed $(2^{23}) \times (2^{23}) \approx \mathbf{70\text{ trillion}}$ combinations, without even factoring in crossing over!
            </div>
          </div>
        </div>

      </div>

      <!-- 6. THREE DETAILED WORKED EXAMPLES WITH VISUAL SCHEMATICS -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:28px; margin-bottom:28px;">
        <div style="border-bottom:2px solid #F1F5F9; padding-bottom:12px; margin-bottom:22px;">
          <span style="font-size:11px; font-weight:800; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Step-by-Step Mastery</span>
          <h3 style="font-size:20px; font-weight:850; color:#0F172A; margin:6px 0 2px;">Chapter 4 Worked Examples</h3>
          <p style="font-size:13.5px; color:#64748B; margin:0;">Master the quantitative and biological differences between mitotic and meiotic cellular processes with visual schematics.</p>
        </div>

        <!-- Example 4.1 with Visual Schematic: Mitotic Wound Repair -->
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:20px; margin-bottom:24px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase;">Worked Example 4.1</span>
            <span style="font-size:11.5px; background:#DCFCE7; color:#166534; padding:2px 8px; border-radius:4px; font-weight:750;">Mitosis in Wound Healing</span>
          </div>
          <h4 style="font-size:16px; font-weight:800; color:#0F172A; margin:0 0 10px;">
            Clinical Scenario: A surgeon creates a clean incision in an epidermal skin layer. Within 72 hours, basal epithelial cells proliferate to bridge the wound margin. Which type of cell division operates, and what is the chromosome count of the newly formed cells?
          </h4>

          <!-- Embedded Visual Schematic: Equational Division Flowchart -->
          <div style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:10px; padding:18px; margin:16px 0; box-shadow:0 2px 8px rgba(15,118,110,0.06);">
            <div style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:14px; text-align:center;">
              Mitotic Proliferation: Equational Diploid Continuity
            </div>

            <div style="display:flex; justify-content:center; align-items:center; gap:16px; flex-wrap:wrap;">
              <!-- Basal Progenitor -->
              <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:8px; padding:12px 16px; text-align:center; min-width:160px;">
                <div style="font-size:11px; font-weight:bold; color:#0F766E; text-transform:uppercase;">Basal Keratinocyte</div>
                <div style="font-size:18px; font-weight:900; color:#115E59; margin:4px 0;">2n = 46</div>
                <div style="font-size:11.5px; color:#64748B;">46 Chromosomes (G1)</div>
              </div>

              <div style="font-size:20px; font-weight:bold; color:#0F766E;">&rarr; S-Phase &rarr;</div>

              <!-- Replicated Cell -->
              <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:8px; padding:12px 16px; text-align:center; min-width:160px;">
                <div style="font-size:11px; font-weight:bold; color:#0F766E; text-transform:uppercase;">Replicated Genome</div>
                <div style="font-size:18px; font-weight:900; color:#115E59; margin:4px 0;">46 Chr / 92 Chr\'tid</div>
                <div style="font-size:11.5px; color:#64748B;">Sister chromatids joined</div>
              </div>

              <div style="font-size:20px; font-weight:bold; color:#0F766E;">&rarr; Mitosis &rarr;</div>

              <!-- Two Daughter Cells -->
              <div style="display:flex; flex-direction:column; gap:6px;">
                <div style="background:#DCFCE7; border:1.5px solid #86EFAC; border-radius:6px; padding:8px 14px; text-align:center;">
                  <span style="font-weight:bold; color:#14532D; font-size:13px;">Daughter 1: 2n = 46</span>
                </div>
                <div style="background:#DCFCE7; border:1.5px solid #86EFAC; border-radius:6px; padding:8px 14px; text-align:center;">
                  <span style="font-weight:bold; color:#14532D; font-size:13px;">Daughter 2: 2n = 46</span>
                </div>
              </div>
            </div>
            <div style="text-align:center; margin-top:10px; font-size:11.5px; color:#64748B;">
              Key Principle: Mitosis is equational. Genomic content is duplicated once, then partitioned equally, producing identical 2n = 46 clones.
            </div>
          </div>

          <div style="font-size:13.5px; line-height:1.6; color:#334155;">
            <p><strong>Step 1 (Identify biological context):</strong> Wound healing requires the replacement and rapid expansion of somatic structural cells (keratinocytes and dermal fibroblasts).</p>
            <p><strong>Step 2 (Select division pathway):</strong> Somatic tissue regeneration operates exclusively through <strong>mitosis</strong> (equational division).</p>
            <p><strong>Step 3 (Determine chromosome number):</strong> Basal epidermal cells are diploid ($2n = 46$). Because mitosis duplicates DNA once in S-phase and cleaves once in cytokinesis, each daughter cell inherits the complete set of 46 chromosomes.</p>
            <div style="background:#FFFFFF; border-left:3.5px solid #0F766E; padding:10px 14px; border-radius:6px; margin-top:10px;">
              <strong>Final Answer:</strong> <strong>Mitosis</strong>. Each newly formed epithelial cell contains exactly <strong>46 chromosomes (23 homologous pairs)</strong>, identical to the uninjured tissue.
            </div>
          </div>
        </div>

        <!-- Example 4.2 with Visual Schematic: Chromosome vs Chromatid Tracking -->
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:20px; margin-bottom:24px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase;">Worked Example 4.2</span>
            <span style="font-size:11.5px; background:#DCFCE7; color:#166534; padding:2px 8px; border-radius:4px; font-weight:750;">Chromosome &amp; Chromatid Counting</span>
          </div>
          <h4 style="font-size:16px; font-weight:800; color:#0F172A; margin:0 0 10px;">
            Problem: A human cell enters metaphase of mitosis. State precisely: (a) the number of chromosomes present, (b) the number of sister chromatids present, and (c) the number of chromosomes in each daughter cell following cytokinesis.
          </h4>

          <!-- Embedded Visual Schematic: Centromere Counting Rule -->
          <div style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:10px; padding:18px; margin:16px 0; box-shadow:0 2px 8px rgba(15,118,110,0.06);">
            <div style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:14px; text-align:center;">
              Chromosomal Unit Accounting Rule (1 Centromere = 1 Chromosome)
            </div>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:12px;">
              <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px; text-align:center;">
                <div style="font-size:11px; font-weight:bold; color:#64748B; text-transform:uppercase;">Interphase G1</div>
                <div style="font-size:15px; font-weight:bold; color:#0F172A; margin:4px 0;">46 Chr | 46 Chr\'tids</div>
                <div style="font-size:11.5px; color:#64748B;">Unreplicated linear DNA</div>
              </div>
              <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:8px; padding:12px; text-align:center;">
                <div style="font-size:11px; font-weight:bold; color:#0F766E; text-transform:uppercase;">Metaphase (Target)</div>
                <div style="font-size:15px; font-weight:bold; color:#115E59; margin:4px 0;">46 Chr | 92 Chr\'tids</div>
                <div style="font-size:11.5px; color:#0F766E;">46 centromeres, 2 chromatids each</div>
              </div>
              <div style="background:#DCFCE7; border:1px solid #86EFAC; border-radius:8px; padding:12px; text-align:center;">
                <div style="font-size:11px; font-weight:bold; color:#15803D; text-transform:uppercase;">Post-Cytokinesis</div>
                <div style="font-size:15px; font-weight:bold; color:#14532D; margin:4px 0;">46 Chr per daughter</div>
                <div style="font-size:11.5px; color:#15803D;">Each chromatid is now a chromosome</div>
              </div>
            </div>
          </div>

          <div style="font-size:13.5px; line-height:1.6; color:#334155;">
            <p><strong>Step 1 (The Centromere Rule):</strong> In cytogenetics, chromosome number is determined strictly by counting functional <strong>centromeres</strong>. In human somatic cells, there are 46 centromeres.</p>
            <p><strong>Step 2 (Counting Sister Chromatids):</strong> Following DNA replication in S-phase, each of the 46 chromosomes contains two identical sister chromatids held together by cohesin: $46 \times 2 = \mathbf{92\text{ chromatids}}$.</p>
            <p><strong>Step 3 (Post-Cytokinesis Resolution):</strong> In anaphase, sister chromatids are pulled to opposite poles. Upon separation, each chromatid is formally designated as an independent daughter chromosome: <strong>46 chromosomes per daughter cell</strong>.</p>
            <div style="background:#FFFFFF; border-left:3.5px solid #0F766E; padding:10px 14px; border-radius:6px; margin-top:10px;">
              <strong>Final Answer:</strong> (a) <strong>46 chromosomes</strong>, (b) <strong>92 sister chromatids</strong>, (c) <strong>46 chromosomes</strong> in each daughter cell.
            </div>
          </div>
        </div>

        <!-- Example 4.3 with Visual Schematic: Sibling Combinatorics -->
        <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:20px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase;">Worked Example 4.3</span>
            <span style="font-size:11.5px; background:#DCFCE7; color:#166534; padding:2px 8px; border-radius:4px; font-weight:750;">Combinatorial Diversity in Siblings</span>
          </div>
          <h4 style="font-size:16px; font-weight:800; color:#0F172A; margin:0 0 10px;">
            Scenario: Explain quantitatively why biological siblings born to the identical parents share 50% of their alleles on average, yet are virtually never genetically identical.
          </h4>

          <!-- Embedded Visual Schematic: Sibling Combinatorics Matrix -->
          <div style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:10px; padding:18px; margin:16px 0; box-shadow:0 2px 8px rgba(15,118,110,0.06);">
            <div style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:14px; text-align:center;">
              Combinatorial Generation of Human Genetic Uniqueness
            </div>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:12px;">
              <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:8px; padding:12px; text-align:center;">
                <div style="font-size:11px; font-weight:bold; color:#0F766E; text-transform:uppercase;">Independent Assortment</div>
                <div style="font-size:16px; font-weight:900; color:#115E59; margin:4px 0;">2<sup>23</sup> &approx; 8.4 Million</div>
                <div style="font-size:11.5px; color:#64748B;">Possible gametes per parent</div>
              </div>
              <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:8px; padding:12px; text-align:center;">
                <div style="font-size:11px; font-weight:bold; color:#0F766E; text-transform:uppercase;">Random Fertilization</div>
                <div style="font-size:16px; font-weight:900; color:#115E59; margin:4px 0;">8.4M &times; 8.4M &approx; 70 Trillion</div>
                <div style="font-size:11.5px; color:#64748B;">Unique zygotic diploid karyotypes</div>
              </div>
              <div style="background:#DCFCE7; border:1px solid #86EFAC; border-radius:8px; padding:12px; text-align:center;">
                <div style="font-size:11px; font-weight:bold; color:#15803D; text-transform:uppercase;">Crossing Over (Chiasmata)</div>
                <div style="font-size:16px; font-weight:900; color:#14532D; margin:4px 0;">&infin; Near-Infinite</div>
                <div style="font-size:11.5px; color:#15803D;">Homologous segment swapping</div>
              </div>
            </div>
          </div>

          <div style="font-size:13.5px; line-height:1.6; color:#334155;">
            <p><strong>Step 1 (Parental Allocation):</strong> Each sibling inherits a random 50% haploid sample from the mother and 50% from the father.</p>
            <p><strong>Step 2 (Independent Assortment Math):</strong> With 23 chromosome pairs, the chance that two siblings inherit the exact same maternal and paternal chromosomes without recombination is $(1/2)^{23} \times (1/2)^{23} \approx 1 \text{ in } 70\text{ trillion}$.</p>
            <p><strong>Step 3 (Recombination):</strong> Because crossing-over shuffles maternal and paternal DNA fragments along every chromatid arm during Prophase I, no two gametes in human reproductive history are identical.</p>
            <div style="background:#FFFFFF; border-left:3.5px solid #0F766E; padding:10px 14px; border-radius:6px; margin-top:10px;">
              <strong>Scientific Conclusion:</strong> Independent assortment combined with meiotic crossing-over ensures that every human conception (excluding monozygotic twins) creates a completely unique genetic blueprint.
            </div>
          </div>
        </div>

      </div>

      <!-- 7. GUIDED PRACTICE -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:24px; margin-bottom:28px;">
        <span style="font-size:11px; font-weight:800; background:#FEF3C7; color:#92400E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Guided Practice</span>
        <h3 style="font-size:18px; font-weight:850; color:#0F172A; margin:6px 0 10px;">Practice Exercise: Meiotic Division Outcome</h3>
        <p style="font-size:14px; color:#334155; line-height:1.6; margin:0 0 14px;">
          A mammalian primary spermatocyte carrying <strong>36 chromosomes</strong> ($2n = 36$) completes Meiosis I and Meiosis II. How many spermatozoa are formed, and how many chromosomes reside inside each mature sperm cell?
        </p>

        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:14px;">
          <button id="btn-m5-ch4-hint1" style="padding:6px 14px; font-size:12.5px; font-weight:750; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">Show Hint 1</button>
          <button id="btn-m5-ch4-hint2" style="padding:6px 14px; font-size:12.5px; font-weight:750; border-radius:6px; border:1px solid #CBD5E1; background:#F8FAFC; color:#334155; cursor:pointer;">Show Hint 2</button>
          <button id="btn-m5-ch4-hint-sol" style="padding:6px 14px; font-size:12.5px; font-weight:750; border-radius:6px; border:none; background:#0F766E; color:#FFFFFF; cursor:pointer;">Show Full Explanation</button>
        </div>

        <div id="m5-ch4-hint-panel" style="display:none; background:#F8FAFC; border:1px solid #CBD5E1; border-radius:8px; padding:14px; font-size:13.5px; line-height:1.55; color:#1E293B;"></div>
      </div>

      <!-- 8. MINI KNOWLEDGE CHECK (5 MCQs WITH SERVER VALIDATION) -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:28px; margin-bottom:28px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <div>
            <span style="font-size:11px; font-weight:800; background:#E8F7F3; color:#0F766E; padding:3px 10px; border-radius:999px; text-transform:uppercase;">Assessment</span>
            <h3 style="font-size:20px; font-weight:850; color:#0F172A; margin:6px 0 2px;">Chapter 4 Knowledge Check</h3>
            <p style="font-size:13.5px; color:#64748B; margin:0;">5 questions testing mitosis, meiosis, chromosome numbers, and genetic variation.</p>
          </div>
          <span style="font-size:12px; font-weight:800; color:#0F766E; background:#F0FDFA; padding:6px 14px; border-radius:8px; border:1px solid #99F6E4;">1 Mark per Question</span>
        </div>

        <!-- Question 1 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q1. What is the primary biological purpose of mitosis in human multicellular physiology?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch4_q1" value="A"> A. Growth, tissue repair, and asexual replacement of worn-out somatic cells
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch4_q1" value="B"> B. Halving the chromosome count for fertilization
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch4_q1" value="C"> C. Synthesizing blood antigens directly from ribose sugars
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch4_q1" value="D"> D. Recombining non-homologous autosomes in the stomach
            </label>
          </div>
          <div id="m5_ch4_q1_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Question 2 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q2. How does meiosis differ fundamentally from mitosis with respect to chromosome number?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch4_q2" value="A"> A. Meiosis doubles the chromosome count to 92 in all cells
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch4_q2" value="B"> B. Meiosis maintains exact diploid numbers without change
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch4_q2" value="C"> C. Meiosis reduces the chromosome count from diploid (2n) to haploid (n) in gametes
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch4_q2" value="D"> D. Meiosis eliminates all nuclear DNA from the daughter cells
            </label>
          </div>
          <div id="m5_ch4_q2_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Question 3 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q3. Which cellular event during meiosis is a major driver of genetic diversity among human offspring?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch4_q3" value="A"> A. Complete degradation of nuclear histones
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch4_q3" value="B"> B. Independent assortment of maternal and paternal chromosomes and recombination (crossing over)
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch4_q3" value="C"> C. Elimination of the plasma membrane in cytokinesis
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch4_q3" value="D"> D. Active transport of glucose into erythrocytes
            </label>
          </div>
          <div id="m5_ch4_q3_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Question 4 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q4. If a normal human somatic cell carries 46 chromosomes, how many chromosomes are found in a healthy mature sperm or oocyte?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch4_q4" value="A"> A. 46
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch4_q4" value="B"> B. 92
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch4_q4" value="C"> C. 12
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch4_q4" value="D"> D. 23
            </label>
          </div>
          <div id="m5_ch4_q4_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Question 5 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:20px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q5. Why do non-identical siblings share parents yet display distinct genetic variant profiles?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch4_q5" value="A"> A. Because children inherit genetic material from only one parent at a time
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch4_q5" value="B"> B. Because DNA is completely destroyed and rebuilt randomly after birth
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch4_q5" value="C"> C. Because they inherit unique combinations of alleles produced by meiotic assortment and independent fertilization
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch4_q5" value="D"> D. Because mutations completely alter all 23 chromosomes in every child
            </label>
          </div>
          <div id="m5_ch4_q5_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Submit Button -->
        <button id="btn-submit-m5-ch4-quiz" class="btn-submit-m5-quiz" style="padding:12px 28px; font-size:14.5px; font-weight:850; border-radius:8px; border:none; background:#0F766E; color:#FFFFFF; cursor:pointer; box-shadow:0 4px 14px rgba(15,118,110,0.25);">
          Submit Chapter 4 Answers
        </button>
      </div>

      <!-- 9. Summary & Completion Footer -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:24px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
        <div>
          <h4 style="font-size:16px; font-weight:850; color:#0F172A; margin:0 0 4px;">Chapter 4 Mastery Complete?</h4>
          <p style="font-size:13px; color:#64748B; margin:0;">Save progress and proceed to Chapter 5: Genetics &amp; Human Health.</p>
        </div>
        <div style="display:flex; gap:10px;">
          <button class="neet-btn-back-to-module" data-mod="5" style="padding:10px 20px; font-size:13.5px; font-weight:750; border-radius:8px; border:1px solid #CBD5E1; background:#FFFFFF; color:#334155; cursor:pointer;">
            Back to Module 5
          </button>
          <button id="btn-complete-neet-m5-ch4" class="btn-complete-neet-m5-ch" style="padding:10px 24px; font-size:13.5px; font-weight:850; border-radius:8px; border:none; background:#16A34A; color:#FFFFFF; cursor:pointer; box-shadow:0 4px 12px rgba(22,163,74,0.25);">
            Mark Chapter 4 Complete &amp; Next &rarr;
          </button>
        </div>
      </div>

    </div>
  `;
};


// --- SECTION 6: CHAPTER 5 VIEW ---

// =========================================================================
// CHAPTER 5: GENETICS & HUMAN HEALTH — FROM MOLECULES TO CONDITIONS
// =========================================================================

window.renderNEETM5Chapter5 = function(state, chMeta, isCompleted, isUnlocked) {
  const modId = 5;
  const chSeq = 5;

  return `
    <div class="neet-chapter-container animate-fade-in" id="neet-m5-ch5-view" style="max-width:1100px; margin:0 auto; padding:24px 16px;">
      
      <!-- 1. Chapter Header Banner -->
      <div style="background:linear-gradient(135deg, #064E3B 0%, #0F766E 50%, #115E59 100%); border-radius:18px; padding:32px 28px; color:#FFFFFF; box-shadow:0 10px 30px rgba(15,118,110,0.22); margin-bottom:28px;">
        <div style="display:inline-flex; align-items:center; gap:8px; padding:5px 14px; background:rgba(255,255,255,0.14); border-radius:999px; font-size:12px; font-weight:800; text-transform:uppercase; letter-spacing:0.8px; margin-bottom:12px;">
          NEET FOUNDATION • MODULE 05 • CHAPTER 05
        </div>
        <h1 style="font-size:30px; font-weight:900; color:#FFFFFF !important; margin:0 0 10px; line-height:1.2; letter-spacing:-0.5px;">
          Genetics & Human Health — From Molecules to Conditions
        </h1>
        <p style="font-size:15px; line-height:1.6; max-width:850px; opacity:0.92; margin:0 0 18px;">
          Bridge the fundamental gap between molecular DNA changes and human physiology. Understand how alterations in genetic code affect protein structure and function, distinguish monogenic disorders from complex multifactorial diseases, evaluate the role of epigenetics and environment, and explore the principles of modern medical genetics and non-directive genetic counseling.
        </p>
        <div style="display:flex; flex-wrap:wrap; gap:16px; font-size:13px;">
          <div style="background:rgba(255,255,255,0.1); padding:6px 14px; border-radius:8px; display:flex; align-items:center; gap:6px;">
            <strong>Estimated Duration:</strong> 55 minutes
          </div>
          <div style="background:rgba(255,255,255,0.1); padding:6px 14px; border-radius:8px; display:flex; align-items:center; gap:6px;">
            <strong>Core Focus:</strong> Molecular Pathology, Multifactorial Health & Medical Genetics
          </div>
          <div style="background:rgba(255,255,255,0.1); padding:6px 14px; border-radius:8px; display:flex; align-items:center; gap:6px;">
            <strong>Status:</strong> ${isCompleted ? '<span style="color:#86EFAC; font-weight:800;">Completed</span>' : '<span style="color:#FEF08A; font-weight:800;">In Progress</span>'}
          </div>
        </div>
      </div>

      <!-- 2. Learning Objectives -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:22px; margin-bottom:28px; box-shadow:0 4px 12px rgba(0,0,0,0.03);">
        <h3 style="font-size:16px; font-weight:850; color:#0F172A; margin:0 0 14px; text-transform:uppercase; letter-spacing:0.5px;">
          What You Will Master in This Chapter
        </h3>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px;">
          <div style="background:#F8FAFC; border-left:3.5px solid #047857; padding:12px 14px; border-radius:6px; font-size:13.5px; color:#334155; line-height:1.5;">
            <strong>Molecular Pathology:</strong> Trace how a single nucleotide substitution alters codon identity, amino acid chemical properties, 3D protein conformation, and organ-level physiology (e.g., Sickle Cell Anemia).
          </div>
          <div style="background:#F8FAFC; border-left:3.5px solid #0284C7; padding:12px 14px; border-radius:6px; font-size:13.5px; color:#334155; line-height:1.5;">
            <strong>Monogenic vs Polygenic:</strong> Contrast rare single-gene Mendelian conditions with common complex multifactorial health conditions (Type 2 Diabetes, Hypertension).
          </div>
          <div style="background:#F8FAFC; border-left:3.5px solid #7C3AED; padding:12px 14px; border-radius:6px; font-size:13.5px; color:#334155; line-height:1.5;">
            <strong>Variants vs Pathogenicity:</strong> Dispel common misconceptions by understanding that millions of benign genetic variants exist naturally without causing disease.
          </div>
          <div style="background:#F8FAFC; border-left:3.5px solid #D97706; padding:12px 14px; border-radius:6px; font-size:13.5px; color:#334155; line-height:1.5;">
            <strong>Medical Genetics & Ethics:</strong> Understand the non-deterministic nature of genetic risk, the principles of non-directive genetic counseling, and the role of modern molecular screening.
          </div>
        </div>
      </div>

      <!-- 3. Concept Sections: Comprehensive Text & Tables -->
      <div style="display:flex; flex-direction:column; gap:26px; margin-bottom:36px;">

        <!-- Section 1 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            1. Introduction to Medical Genetics & Molecular Pathology
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            In clinical medicine, genetics is not merely an abstract mathematical puzzle of pea plants. It is the molecular science that explains how human cells maintain physiological homeostasis, how cellular components are assembled, and how biochemical pathways can become compromised. Molecular pathology investigates how variations in DNA sequence propagate through RNA synthesis and polypeptide folding to manifest as clinical symptoms.
          </p>
          <div style="background:#ECFDF5; border-left:4px solid #059669; padding:14px 18px; border-radius:8px; font-size:13.5px; color:#065F46; line-height:1.6;">
            <strong>Central Premise of Medical Genetics:</strong> Genes code for polypeptides (enzymes, structural proteins, membrane channels, signaling receptors). When a genetic alteration impairs polypeptide function, the cellular machinery struggles or fails. However, human organisms are remarkably robust: redundant biochemical pathways, alternative gene isoforms, and environmental buffers constantly modulate the phenotypic outcome.
          </div>
        </div>

        <!-- Section 2 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            2. What Is a Genetic Condition? Demystifying Determinism
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            A genetic condition is any health state influenced by alterations in an individual’s genome. It is vital to establish a clear distinction between:
          </p>
          <ul style="margin:0 0 14px 20px; font-size:14.5px; color:#334155; line-height:1.7;">
            <li><strong>Monogenic (Single-Gene) Disorders:</strong> Caused primarily by high-impact mutations in a single specific gene (e.g., Sickle Cell Anemia, Cystic Fibrosis, Huntington Disease). In these rare disorders, inheriting the mutated genotype carries a high probability (high penetrance) of developing the clinical condition.</li>
            <li><strong>Multifactorial / Complex Conditions:</strong> Caused by the subtle combined effects of hundreds or thousands of common genetic variants (each contributing a minuscule effect) interacting dynamically with nutrition, physical activity, environmental toxins, and gut microbiota (e.g., Type 2 Diabetes, Essential Hypertension, Atherosclerosis).</li>
          </ul>
          <div style="background:#FFFBEB; border-left:4px solid #D97706; padding:14px 18px; border-radius:8px; font-size:13.5px; color:#92400E; line-height:1.6;">
            <strong>Crucial Foundation Concept — Genetic Predisposition vs Inevitable Destiny:</strong> Having genetic risk variants for a complex condition does NOT mean an individual will inevitably develop the disease. A genetic predisposition represents an altered baseline vulnerability, which can often be counteracted through proactive lifestyle, dietary interventions, and early clinical monitoring.
          </div>
        </div>

        <!-- Section 3 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            3. The Gene-to-Protein Disruption Cascade
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            To understand how a molecular change leads to disease, medical students follow the <strong>Molecular Cascade of Pathology</strong>:
          </p>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:12px; margin-bottom:16px;">
            <div style="background:#F1F5F9; border-radius:8px; padding:14px; text-align:center;">
              <div style="font-size:12px; font-weight:800; color:#64748B; text-transform:uppercase;">Level 1: Genome</div>
              <div style="font-size:15px; font-weight:850; color:#0F172A; margin:6px 0;">DNA Sequence</div>
              <div style="font-size:12.5px; color:#475569;">Point substitution, deletion, or insertion alters nucleotide triplet</div>
            </div>
            <div style="background:#F1F5F9; border-radius:8px; padding:14px; text-align:center;">
              <div style="font-size:12px; font-weight:800; color:#64748B; text-transform:uppercase;">Level 2: Transcriptome</div>
              <div style="font-size:15px; font-weight:850; color:#0F172A; margin:6px 0;">mRNA Codon</div>
              <div style="font-size:12.5px; color:#475569;">Transcribed mRNA carries altered triplet codon or premature stop</div>
            </div>
            <div style="background:#F1F5F9; border-radius:8px; padding:14px; text-align:center;">
              <div style="font-size:12px; font-weight:800; color:#64748B; text-transform:uppercase;">Level 3: Proteome</div>
              <div style="font-size:15px; font-weight:850; color:#0F172A; margin:6px 0;">Polypeptide Chain</div>
              <div style="font-size:12.5px; color:#475569;">Altered amino acid disrupts hydrophobic/ionic bonds during folding</div>
            </div>
            <div style="background:#F1F5F9; border-radius:8px; padding:14px; text-align:center;">
              <div style="font-size:12px; font-weight:800; color:#64748B; text-transform:uppercase;">Level 4: Phenotype</div>
              <div style="font-size:15px; font-weight:850; color:#0F172A; margin:6px 0;">Cellular Dysfunction</div>
              <div style="font-size:12.5px; color:#475569;">Misfolded protein aggregates, degrades, or loses enzymatic activity</div>
            </div>
          </div>
        </div>

        <!-- Section 4 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            4. Clinical Benchmark: Sickle Cell Anemia vs Sickle Cell Trait
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            Sickle Cell Anemia is the classic example in medical genetics demonstrating how a single base substitution transforms human physiology:
          </p>
          <div style="overflow-x:auto; margin-bottom:16px;">
            <table style="width:100%; border-collapse:collapse; font-size:13.5px; text-align:left;">
              <thead>
                <tr style="background:#064E3B; color:#FFFFFF;">
                  <th style="padding:10px 14px; border:1px solid #064E3B;">Parameter</th>
                  <th style="padding:10px 14px; border:1px solid #064E3B;">Normal Hemoglobin (HbA)</th>
                  <th style="padding:10px 14px; border:1px solid #064E3B;">Sickle Cell Hemoglobin (HbS)</th>
                </tr>
              </thead>
              <tbody>
                <tr style="background:#F8FAFC;">
                  <td style="padding:10px 14px; border:1px solid #CBD5E1; font-weight:700;">HBB Gene DNA Codon 6</td>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1; font-family:monospace; font-weight:800;">GAG (Coding strand)</td>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1; font-family:monospace; font-weight:800; color:#DC2626;">GTG (Missense substitution A $\to$ T)</td>
                </tr>
                <tr>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1; font-weight:700;">mRNA Codon</td>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1; font-family:monospace;">GAG</td>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1; font-family:monospace; color:#DC2626;">GUG</td>
                </tr>
                <tr style="background:#F8FAFC;">
                  <td style="padding:10px 14px; border:1px solid #CBD5E1; font-weight:700;">Amino Acid at Position 6</td>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1;">Glutamic Acid (Hydrophilic, negatively charged)</td>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1; color:#DC2626;">Valine (Hydrophobic, nonpolar)</td>
                </tr>
                <tr>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1; font-weight:700;">Protein Behavior at Low O2</td>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1;">Remains soluble tetrameric complex in cytosol</td>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1;">Hydrophobic valine binds adjacent pocket, polymerizing into rigid crystalline fibers</td>
                </tr>
                <tr style="background:#F8FAFC;">
                  <td style="padding:10px 14px; border:1px solid #CBD5E1; font-weight:700;">RBC Morphology & Life Span</td>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1;">Flexible biconcave disc; ~120 day lifespan</td>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1;">Distorted crescent/sickle shape; fragile, ~10-20 day lifespan (hemolytic anemia)</td>
                </tr>
                <tr>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1; font-weight:700;">Clinical Consequences</td>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1;">Normal tissue oxygen perfusion</td>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1;">Vaso-occlusive crises (microvascular blockage), ischemia, organ infarcts</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:12px 16px; border-radius:6px; font-size:13px; color:#166534; line-height:1.5;">
            <strong>The Heterozygote Advantage (Balanced Polymorphism):</strong> Individuals heterozygous for the allele ($HbA/HbS$, Sickle Cell Trait) possess approximately 60% normal HbA and 40% HbS. Under normal atmospheric conditions, their RBCs do not sickle. Crucially, red blood cells infected with the malaria parasite <em>Plasmodium falciparum</em> experience localized hypoxia, causing premature sickling and destruction by splenic macrophages. Thus, heterozygotes possess significant protection against fatal malaria, explaining why the allele persists at high frequencies in malaria-endemic regions!
          </div>
        </div>

        <!-- Section 5 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            5. Cystic Fibrosis: Epithelial Ion Transport & Protein Misfolding
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            Cystic Fibrosis (CF) is the most common severe autosomal recessive condition among populations of European ancestry. It highlights how protein localization within the cell membrane dictates systemic organ function:
          </p>
          <ul style="margin:0 0 14px 20px; font-size:14.5px; color:#334155; line-height:1.7;">
            <li><strong>The Gene:</strong> <em>CFTR</em> (Cystic Fibrosis Transmembrane Conductance Regulator) located on chromosome 7 encodes an ATP-binding cassette (ABC) transporter that pumps chloride ($Cl^-$) and bicarbonate ($HCO_3^-$) ions across apical epithelial cell membranes.</li>
            <li><strong>The Common Mutation ($\Delta F508$):</strong> A 3-base-pair deletion ($CTT$) results in the loss of a single phenylalanine residue at position 508. The resulting polypeptide chain misfolds inside the endoplasmic reticulum (ER). ER quality control recognizes the abnormal conformation and directs it to the proteasome for degradation, preventing the channel from ever reaching the apical cell membrane.</li>
            <li><strong>Pathophysiological Mechanism:</strong> Without functional chloride channels on airway and pancreatic duct surfaces, water is not drawn out by osmosis. Mucus secretions become viscous, dehydrated, and thick. Thick mucus plugs small airways (predisposing to chronic bacterial infections like <em>Pseudomonas aeruginosa</em>) and blocks pancreatic ducts (causing exocrine pancreatic insufficiency and malabsorption).</li>
          </ul>
        </div>

        <!-- Section 6 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            6. Autosomal Dominant Conditions: Toxic Gain of Function & Haploinsufficiency
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            In autosomal dominant disorders, a single mutated allele is sufficient to produce clinical manifestations:
          </p>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:16px;">
              <h4 style="font-size:15px; font-weight:850; color:#0F172A; margin:0 0 8px;">Huntington Disease (Trinucleotide Repeat Expansion)</h4>
              <p style="font-size:13px; color:#475569; line-height:1.6; margin:0 0 8px;">
                The <em>HTT</em> gene contains a repeat tract of $CAG$ (coding for glutamine). Normal individuals have 10-35 CAG repeats. In Huntington Disease, unstable replication expands this tract beyond 36-40+ repeats.
              </p>
              <div style="font-size:12.5px; color:#334155; line-height:1.5;">
                <strong>Mechanism:</strong> The expanded polyglutamine tract confers a toxic gain-of-function on mutant huntingtin protein, causing intracellular aggregation, transcriptional dysregulation, and progressive striatal neurodegeneration in adulthood (chorea, cognitive decline).
              </div>
            </div>
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:16px;">
              <h4 style="font-size:15px; font-weight:850; color:#0F172A; margin:0 0 8px;">Achondroplasia (Receptor Overactivation)</h4>
              <p style="font-size:13px; color:#475569; line-height:1.6; margin:0 0 8px;">
                Caused by a specific recurrent missense mutation (G380R) in the <em>FGFR3</em> gene (Fibroblast Growth Factor Receptor 3).
              </p>
              <div style="font-size:12.5px; color:#334155; line-height:1.5;">
                <strong>Mechanism:</strong> The mutation locks FGFR3 into a constitutively active state. Since FGFR3 is a negative regulator of endochondral ossification, overactive signaling prematurely inhibits chondrocyte proliferation at epiphyseal growth plates, resulting in disproportionate short stature.
              </div>
            </div>
          </div>
        </div>

        <!-- Section 7 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            7. Autosomal Recessive Inheritance & Newborn Screening
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            In autosomal recessive conditions, both maternal and paternal alleles must carry loss-of-function variants for clinical symptoms to manifest. Heterozygous carriers typically maintain at least 50% functional enzyme activity, which is generally sufficient for normal metabolic physiology.
          </p>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:16px; margin-bottom:14px;">
            <h4 style="font-size:15px; font-weight:850; color:#0F172A; margin:0 0 6px;">Case in Point: Phenylketonuria (PKU)</h4>
            <p style="font-size:13.5px; color:#475569; line-height:1.6; margin:0;">
              Deficiency of the hepatic enzyme phenylalanine hydroxylase (<em>PAH</em>) prevents the conversion of essential amino acid phenylalanine to tyrosine. Phenylalanine and neurotoxic metabolites (phenylpyruvate) accumulate in blood and cerebrospinal fluid, disrupting brain myelination and neurotransmitter synthesis. Newborn heel-prick screening allows immediate dietary restriction of phenylalanine, enabling completely normal neurocognitive development!
            </p>
          </div>
        </div>

        <!-- Section 8 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            8. X-Linked Recessive Conditions & Hemizygosity
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            Human males possess one X chromosome and one Y chromosome ($46,XY$). Because the Y chromosome carries few genes homologous to the X, males are <strong>hemizygous</strong> for X-chromosome loci:
          </p>
          <ul style="margin:0 0 14px 20px; font-size:14.5px; color:#334155; line-height:1.7;">
            <li><strong>Hemophilia A:</strong> Deficiency of clotting Factor VIII (<em>F8</em> gene on Xq28). A single defective X chromosome in a male results in severe coagulopathy (spontaneous joint hemarthroses, life-threatening hemorrhage). A female carrier ($X^F X^f$) produces adequate Factor VIII because half her hepatocytes express the wildtype allele due to Lyonization (random X-inactivation).</li>
            <li><strong>Red-Green Color Vision Deficiency:</strong> Mutations in opsin pigment genes (<em>OPN1LW</em>, <em>OPN1MW</em>) on the X chromosome impair photoreceptor spectral sensitivity in males (~8% of Caucasian males vs ~0.5% of females).</li>
          </ul>
        </div>

        <!-- Section 9 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            9. Polygenic & Multifactorial Health Conditions: The Quantitative Perspective
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            The vast majority of common adult chronic illnesses — including Type 2 Diabetes, Essential Hypertension, Atherosclerotic Coronary Artery Disease, and Major Depressive Disorder — are <strong>polygenic and multifactorial</strong>:
          </p>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:16px;">
              <div style="font-size:14px; font-weight:850; color:#0F172A; margin-bottom:8px;">Polygenic Architecture</div>
              <p style="font-size:13px; color:#475569; line-height:1.6; margin:0;">
                Genome-Wide Association Studies (GWAS) reveal that hundreds of distinct loci contribute to disease susceptibility. Each individual risk allele typically alters disease odds by an infinitesimal margin (e.g., odds ratio 1.05 to 1.15). Susceptibility is modeled as a normal distribution bell curve across the population.
              </p>
            </div>
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:16px;">
              <div style="font-size:14px; font-weight:850; color:#0F172A; margin-bottom:8px;">The Liability Threshold Model</div>
              <p style="font-size:13px; color:#475569; line-height:1.6; margin:0;">
                An individual possesses a continuous "liability" score comprised of genetic susceptibility plus cumulative environmental exposures (dietary glycemic load, physical inactivity, chronic stress, tobacco exposure). Clinical disease manifests only when total liability crosses a critical physiological threshold.
              </p>
            </div>
          </div>
        </div>

        <!-- Section 10 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            10. Epigenetics: Modulating Gene Expression Without Altering DNA Sequence
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            Epigenetics refers to heritable or acquired modifications in chromatin structure that alter gene transcriptional activity <em>without changing the underlying nucleotide sequence</em>:
          </p>
          <ul style="margin:0 0 14px 20px; font-size:14.5px; color:#334155; line-height:1.7;">
            <li><strong>DNA Methylation:</strong> Addition of a methyl group ($-CH_3$) to the 5th carbon of cytosine within CpG dinucleotides, especially in gene promoter regions. Dense promoter hypermethylation typically represses transcription by recruiting methyl-CpG-binding proteins and repressor complexes.</li>
            <li><strong>Histone Acetylation:</strong> Histone acetyltransferases (HATs) add acetyl groups to basic lysine residues on histone amino-terminal tails. This neutralizes the positive charge, relaxing the electrostatic interaction with negatively charged DNA phosphate backbones, unwinding chromatin into open, transcriptionally accessible euchromatin.</li>
            <li><strong>Environmental Plasticity:</strong> Physical exercise, nutritional folate availability, sleep quality, and environmental pollutants directly modulate epigenetic enzymes, establishing a dynamic molecular interface between human lifestyle and genomic readout.</li>
          </ul>
        </div>

        <!-- Section 11 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            11. Diagnostic Technologies in Modern Medical Genetics
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            Modern medicine employs a spectrum of molecular techniques tailored to the structural scale of the suspected genetic change:
          </p>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(230px, 1fr)); gap:12px; margin-bottom:14px;">
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:14px;">
              <div style="font-size:13.5px; font-weight:850; color:#0F172A; margin-bottom:4px;">Karyotyping (G-Banding)</div>
              <div style="font-size:12.5px; color:#475569; line-height:1.5;">Detects gross chromosomal aneuploidies (Trisomy 21) and large translocations ($>5$ megabases).</div>
            </div>
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:14px;">
              <div style="font-size:13.5px; font-weight:850; color:#0F172A; margin-bottom:4px;">Sanger Sequencing</div>
              <div style="font-size:12.5px; color:#475569; line-height:1.5;">The gold standard for single targeted exons or verifying specific known point mutations.</div>
            </div>
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:14px;">
              <div style="font-size:13.5px; font-weight:850; color:#0F172A; margin-bottom:4px;">Next-Generation Sequencing (NGS)</div>
              <div style="font-size:12.5px; color:#475569; line-height:1.5;">Massively parallel sequencing of entire gene panels, whole exomes (WES), or whole genomes (WGS).</div>
            </div>
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:14px;">
              <div style="font-size:13.5px; font-weight:850; color:#0F172A; margin-bottom:4px;">Non-Invasive Prenatal Testing (NIPT)</div>
              <div style="font-size:12.5px; color:#475569; line-height:1.5;">Sequences cell-free fetal DNA (cfDNA) circulating in maternal plasma to screen for fetal trisomies.</div>
            </div>
          </div>
          <div style="background:#EFF6FF; border-left:4px solid #2563EB; padding:12px 16px; border-radius:6px; font-size:13px; color:#1E40AF; line-height:1.5;">
            <strong>Educational Context Note:</strong> All clinical genetic testing requires medical oversight, pre- and post-test counseling, and careful interpretation within certified clinical genetics laboratories. Screening tests assess statistical likelihood, whereas diagnostic tests confirm diagnostic certainty.
          </div>
        </div>

        <!-- Section 12 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            12. Genetic Counseling & Clinical Bioethics
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            Genetic counseling is an indispensable communication process in medical practice:
          </p>
          <ul style="margin:0 0 14px 20px; font-size:14.5px; color:#334155; line-height:1.7;">
            <li><strong>Non-Directive Counseling:</strong> Counselors provide comprehensive, objective scientific information regarding recurrence risks, clinical implications, and available options, empowering families to make autonomous decisions aligned with their personal cultural and moral values.</li>
            <li><strong>Informed Consent & Autonomy:</strong> Patients have the ethical right to decide whether to undergo testing and whether to know specific incidental findings.</li>
            <li><strong>Confidentiality & Non-Discrimination:</strong> Genetic information is intensely personal. Legislation such as the Genetic Information Nondiscrimination Act (GINA) protects individuals against discrimination in health insurance and employment based on genetic test results.</li>
          </ul>
        </div>

        <!-- Section 13 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            13. Gene Therapy & Emerging Frontiers: Precision Medicine
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            The medical frontier has transitioned from merely diagnosing genetic conditions to directly editing or supplementing defective genetic programs:
          </p>
          <ul style="margin:0 0 14px 20px; font-size:14.5px; color:#334155; line-height:1.7;">
            <li><strong>Adeno-Associated Virus (AAV) Vectors:</strong> Engineered non-pathogenic viral capsids deliver functional wildtype cDNA copies into somatic target cells (e.g., voretigene neparvovec for <em>RPE65</em>-mediated retinal dystrophy).</li>
            <li><strong>CRISPR-Cas9 Precise Gene Editing:</strong> Bacterial defense enzymes directed by guide RNAs induce targeted double-strand breaks. In 2023, exagamglogene autotemcel (exa-cel) was approved for Sickle Cell Disease: it edits the <em>BCL11A</em> erythroid enhancer, reactivating fetal hemoglobin ($HbF, \alpha_2\gamma_2$), which effectively prevents sickling!</li>
            <li><strong>Somatic vs Germline Boundary:</strong> Somatic cell therapies edit patient tissues (bone marrow, liver, retina) to treat the individual without passing edits to offspring. Germline editing (embryos, gametes) introduces heritable changes across generations and is strictly prohibited in clinical practice worldwide due to grave ethical and safety concerns.</li>
          </ul>
        </div>

        <!-- Section 14 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            14. Chapter 5 Summary & High-Yield NEET Insights
          </h2>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px;">
            <div style="background:#ECFDF5; border:1px solid #A7F3D0; border-radius:8px; padding:14px; font-size:13px; color:#065F46; line-height:1.5;">
              <strong>Molecular Causality:</strong> A single point mutation ($GAG \to GTG$) transforms hydrophilic glutamate to hydrophobic valine in $\beta$-globin, causing HbS polymerization.
            </div>
            <div style="background:#ECFDF5; border:1px solid #A7F3D0; border-radius:8px; padding:14px; font-size:13px; color:#065F46; line-height:1.5;">
              <strong>CFTR Pathology:</strong> $\Delta F508$ causes CFTR misfolding and proteasomal degradation, halting epithelial chloride/water secretion into respiratory and pancreatic lumina.
            </div>
            <div style="background:#ECFDF5; border:1px solid #A7F3D0; border-radius:8px; padding:14px; font-size:13px; color:#065F46; line-height:1.5;">
              <strong>Multifactorial Reality:</strong> Common chronic diseases follow polygenic liability models where cumulative risk alleles interact with lifestyle and environmental triggers.
            </div>
            <div style="background:#ECFDF5; border:1px solid #A7F3D0; border-radius:8px; padding:14px; font-size:13px; color:#065F46; line-height:1.5;">
              <strong>Ethical Clarity:</strong> Genetic variants do not equal disease; counselors prioritize non-directive guidance, patient autonomy, and non-discrimination.
            </div>
          </div>
        </div>

      </div>

      <!-- 4. Major Visual Simulation: Multifactorial Health Model -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:24px; margin-bottom:32px; box-shadow:0 4px 14px rgba(0,0,0,0.04);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
          <div>
            <h3 style="font-size:18px; font-weight:850; color:#064E3B; margin:0 0 4px;">
              Interactive Simulation: Multifactorial Health & Disease Liability Model
            </h3>
            <p style="font-size:13.5px; color:#64748B; margin:0;">
              Adjust polygenic susceptibility, nutrition, physical activity, and environmental stress to observe how total physiological liability interacts with the clinical threshold.
            </p>
          </div>
          <span style="font-size:12px; background:#DCFCE7; color:#166534; font-weight:800; padding:4px 10px; border-radius:999px;">
            Dynamic Liability Engine
          </span>
        </div>

        <div id="m5-multifactorial-sim-container">
          <!-- Instantiated via window.initM5MultifactorialSim -->
        </div>
      </div>

      <!-- 5. Worked Examples (3 Fully Articulated Step-by-Step Cases) -->
      <div style="margin-bottom:36px;">
        <h3 style="font-size:20px; font-weight:850; color:#0F172A; margin:0 0 16px;">
          Clinical Worked Examples — Step-by-Step Problem Solving
        </h3>

        <!-- Worked Example 1 -->
        <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:24px; margin-bottom:20px; box-shadow:0 4px 12px rgba(0,0,0,0.03);">
          <div style="display:inline-block; background:#064E3B; color:#FFFFFF; font-size:12px; font-weight:800; padding:3px 10px; border-radius:6px; margin-bottom:10px;">
            WORKED EXAMPLE 1: MOLECULAR GENETICS
          </div>
          <h4 style="font-size:17px; font-weight:850; color:#0F172A; margin:0 0 12px;">
            Evaluating Pathogenicity: Benign Single Nucleotide Polymorphism vs Deleterious Missense Mutation
          </h4>
          
          <div style="background:#F8FAFC; border-left:4px solid #047857; padding:12px 16px; border-radius:6px; font-size:13.5px; color:#334155; margin-bottom:14px; line-height:1.6;">
            <strong>Clinical Scenario:</strong> Next-generation sequencing of an asymptomatic 22-year-old athlete reveals two distinct nucleotide variants: Variant 1 in Gene X changes codon $GCA$ to $GCC$. Variant 2 in the catalytic domain of an essential metabolic enzyme changes codon $GAA$ (glutamate) to $AAA$ (lysine). Classify each variant and predict its physiological consequence.
          </div>

          <!-- Embedded Visual Schematic: Active-Site Electrostatic Impact -->
          <div style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:10px; padding:18px; margin:16px 0; box-shadow:0 2px 8px rgba(15,118,110,0.06);">
            <div style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:14px; text-align:center;">
              Comparative Molecular Consequence: Silent Polymorphism vs Charge-Inverting Missense
            </div>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:14px;">
              <!-- Variant 1 -->
              <div style="border:1.5px solid #BBF7D0; border-radius:8px; padding:14px; background:#F0FDF4;">
                <span style="font-size:11px; font-weight:800; background:#DCFCE7; color:#15803D; padding:2px 8px; border-radius:4px; text-transform:uppercase;">Variant 1: Silent / Synonymous</span>
                <div style="font-size:15px; font-weight:bold; color:#14532D; margin:8px 0 4px;">GCA &rarr; GCC</div>
                <div style="font-size:12.5px; color:#166534; line-height:1.5;">
                  <strong>Translation:</strong> Alanine &rarr; Alanine (Identical residue)<br>
                  <strong>Active Site Conformation:</strong> Preserved 100%<br>
                  <strong>Catalytic Transition State:</strong> Unchanged<br>
                  <strong>Classification:</strong> Benign Natural Polymorphism
                </div>
              </div>

              <!-- Variant 2 -->
              <div style="border:1.5px solid #FECACA; border-radius:8px; padding:14px; background:#FEF2F2;">
                <span style="font-size:11px; font-weight:800; background:#FEE2E2; color:#B91C1C; padding:2px 8px; border-radius:4px; text-transform:uppercase;">Variant 2: Non-Conservative Missense</span>
                <div style="font-size:15px; font-weight:bold; color:#7F1D1D; margin:8px 0 4px;">GAA &rarr; AAA</div>
                <div style="font-size:12.5px; color:#991B1B; line-height:1.5;">
                  <strong>Translation:</strong> Glutamate (&minus;1) &rarr; Lysine (+1)<br>
                  <strong>Active Site Conformation:</strong> Severe charge inversion<br>
                  <strong>Catalytic Transition State:</strong> Electrostatic repulsion of substrate<br>
                  <strong>Classification:</strong> Pathogenic Missense Mutation
                </div>
              </div>
            </div>
          </div>

          <div style="font-size:13.5px; color:#475569; line-height:1.7; margin-bottom:14px;">
            <p style="margin:0 0 8px;"><strong>1. Identify Given Data & Knowns:</strong></p>
            <ul style="margin:0 0 10px 20px;">
              <li>Variant 1: $GCA \to GCC$ in Gene X.</li>
              <li>Variant 2: $GAA \to AAA$ in catalytic active site.</li>
              <li>Patient Status: Asymptomatic young adult.</li>
            </ul>

            <p style="margin:0 0 8px;"><strong>2. Apply Governing Molecular Concepts:</strong></p>
            <p style="margin:0 0 10px;">
              Use the genetic code dictionary and amino acid biochemical classifications (polar, charged, nonpolar). Evaluate the structural impact of amino acid substitution on catalytic enzyme function.
            </p>

            <p style="margin:0 0 8px;"><strong>3. Step-by-Step Execution:</strong></p>
            <ul style="margin:0 0 12px 20px;">
              <li><strong>Step 1 (Analyze Variant 1):</strong> Both $GCA$ and $GCC$ translate to Alanine due to genetic code degeneracy (wobble position). Because the amino acid sequence is completely unaltered, Variant 1 is a <strong>silent (synonymous) variant</strong>. It has no impact on protein folding and is completely benign.</li>
              <li><strong>Step 2 (Analyze Variant 2 Codons):</strong> Codon $GAA$ encodes Glutamic Acid (an acidic amino acid with a negatively charged carboxylate side chain at physiological pH 7.4). Codon $AAA$ encodes Lysine (a basic amino acid with a positively charged amino side chain).</li>
              <li><strong>Step 3 (Assess Catalytic Site Conformation):</strong> Inverting the electric charge from negative ($-1$) to positive ($+1$) within an enzyme's active site severely disrupts electrostatic substrate binding and destabilizes tertiary active-site architecture. Variant 2 is a <strong>non-conservative missense mutation</strong> with high probability of causing catalytic impairment.</li>
            </ul>

            <p style="margin:0 0 8px;"><strong>4. Conclusion:</strong></p>
            <p style="margin:0 0 10px; color:#064E3B; font-weight:800;">
              Variant 1 is a benign synonymous polymorphism. Variant 2 is a deleterious non-conservative missense mutation with significant loss of catalytic function.
            </p>

            <div style="background:#ECFDF5; padding:10px 14px; border-radius:6px; font-size:13px; color:#065F46; margin-bottom:8px;">
              <strong>WHY This Works:</strong> Protein catalytic domains depend on exact electrostatic and spatial complementarity with substrates; charge-inverting substitutions in active sites invariably disrupt enzymatic transition state stabilization.
            </div>
            <div style="background:#FEF2F2; padding:10px 14px; border-radius:6px; font-size:13px; color:#991B1B; margin-bottom:8px;">
              <strong>Common Student Mistake:</strong> Assuming all DNA sequence changes cause disease. Over 99.9% of human sequence variants are neutral polymorphisms that do not impair health.
            </div>
            <div style="background:#EFF6FF; padding:10px 14px; border-radius:6px; font-size:13px; color:#1E40AF;">
              <strong>Clinical Connection:</strong> In diagnostic genomics, ACMG (American College of Medical Genetics) guidelines strictly require biochemical, computational, and population frequency evidence before classifying any variant as "pathogenic."
            </div>
          </div>
        </div>

        <!-- Worked Example 2 -->
        <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:24px; margin-bottom:20px; box-shadow:0 4px 12px rgba(0,0,0,0.03);">
          <div style="display:inline-block; background:#064E3B; color:#FFFFFF; font-size:12px; font-weight:800; padding:3px 10px; border-radius:6px; margin-bottom:10px;">
            WORKED EXAMPLE 2: POPULATION HEALTH
          </div>
          <h4 style="font-size:17px; font-weight:850; color:#0F172A; margin:0 0 12px;">
            Monogenic vs Multifactorial Risk: Familial Hypercholesterolemia vs Essential Hypertension
          </h4>
          
          <div style="background:#F8FAFC; border-left:4px solid #047857; padding:12px 16px; border-radius:6px; font-size:13.5px; color:#334155; margin-bottom:14px; line-height:1.6;">
            <strong>Clinical Scenario:</strong> Patient A inherits a single pathogenic loss-of-function mutation in the <em>LDLR</em> (LDL receptor) gene. Patient B inherits 45 minor polygenic risk alleles associated with Essential Hypertension. Explain how their disease risk profiles differ in terms of penetrance, predictability, and clinical management.
          </div>

          <!-- Embedded Visual Schematic: Monogenic vs Multifactorial -->
          <div style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:10px; padding:18px; margin:16px 0; box-shadow:0 2px 8px rgba(15,118,110,0.06);">
            <div style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:14px; text-align:center;">
              Architectural Contrast: Monogenic Rate-Limiting Bottleneck vs Polygenic Liability
            </div>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:14px;">
              <!-- Patient A -->
              <div style="border:1.5px solid #CBD5E1; border-radius:8px; padding:14px; background:#F8FAFC;">
                <span style="font-size:11px; font-weight:800; background:#E0F2FE; color:#0369A1; padding:2px 8px; border-radius:4px; text-transform:uppercase;">Patient A: Monogenic (LDLR)</span>
                <div style="font-size:14px; font-weight:bold; color:#0F172A; margin:8px 0 4px;">High Penetrance (>90%)</div>
                <div style="font-size:12.5px; color:#475569; line-height:1.5;">
                  <strong>Mechanism:</strong> Single rate-limiting bottleneck impaired<br>
                  <strong>Lifestyle Resistance:</strong> Diet alone cannot restore absent receptors<br>
                  <strong>Inheritance:</strong> 50% Mendelian transmission per birth<br>
                  <strong>Treatment:</strong> Statins &amp; PCSK9 inhibitors required
                </div>
              </div>

              <!-- Patient B -->
              <div style="border:1.5px solid #CBD5E1; border-radius:8px; padding:14px; background:#F8FAFC;">
                <span style="font-size:11px; font-weight:800; background:#FEF3C7; color:#92400E; padding:2px 8px; border-radius:4px; text-transform:uppercase;">Patient B: Multifactorial (HTN)</span>
                <div style="font-size:14px; font-weight:bold; color:#0F172A; margin:8px 0 4px;">Low Single-Variant Penetrance</div>
                <div style="font-size:12.5px; color:#475569; line-height:1.5;">
                  <strong>Mechanism:</strong> 45 polygenic loci shifting baseline liability<br>
                  <strong>Lifestyle Impact:</strong> DASH diet &amp; aerobic exercise suppress liability<br>
                  <strong>Inheritance:</strong> Non-Mendelian continuous bell curve<br>
                  <strong>Treatment:</strong> Proactive behavioral modification prevents onset
                </div>
              </div>
            </div>
          </div>

          <div style="font-size:13.5px; color:#475569; line-height:1.7; margin-bottom:14px;">
            <p style="margin:0 0 8px;"><strong>1. Step-by-Step Dissection:</strong></p>
            <ul style="margin:0 0 12px 20px;">
              <li><strong>Step 1 (Patient A — Monogenic Familial Hypercholesterolemia):</strong> Autosomal dominant condition with high penetrance ($>90\%$). Loss of 50% of functional cell-surface LDL receptors directly impairs hepatic clearance of circulating LDL cholesterol, causing severe hypercholesterolemia ($LDL > 190\text{ mg/dL}$) from birth regardless of diet. Highly predictable Mendelian inheritance (50% transmission risk to each child).</li>
              <li><strong>Step 2 (Patient B — Multifactorial Hypertension):</strong> Polygenic liability model. Each of the 45 risk alleles has an infinitesimal odds ratio ($~1.02-1.05$). The genetic score shifts baseline blood pressure distribution slightly upward, but clinical hypertension only develops if compounded by chronic high dietary sodium, obesity, lack of exercise, or chronic stress. Low single-gene penetrance, non-Mendelian transmission.</li>
              <li><strong>Step 3 (Clinical Actionability Comparison):</strong> Patient A requires targeted pharmacotherapy (high-intensity statins, PCSK9 inhibitors) early in life because dietary modification alone cannot overcome absent LDL receptors. Patient B can dramatically lower or completely prevent clinical hypertension through lifestyle modifications (DASH diet, weight management, aerobic exercise).</li>
            </ul>

            <p style="margin:0 0 8px;"><strong>2. Conclusion:</strong></p>
            <p style="margin:0 0 10px; color:#064E3B; font-weight:800;">
              Monogenic diseases show high penetrance and direct biochemical causality, whereas multifactorial conditions represent probabilistic predispositions modulated by environmental interventions.
            </p>

            <div style="background:#ECFDF5; padding:10px 14px; border-radius:6px; font-size:13px; color:#065F46; margin-bottom:8px;">
              <strong>WHY This Works:</strong> Monogenic mutations disable a bottleneck rate-limiting step in metabolism, whereas polygenic traits distribute control across redundant physiologic feedback loops.
            </div>
            <div style="background:#FEF2F2; padding:10px 14px; border-radius:6px; font-size:13px; color:#991B1B; margin-bottom:8px;">
              <strong>Common Student Mistake:</strong> Believing that genetic risk for diabetes or hypertension means prevention is futile. Environmental and lifestyle interventions routinely override polygenic liability.
            </div>
            <div style="background:#EFF6FF; padding:10px 14px; border-radius:6px; font-size:13px; color:#1E40AF;">
              <strong>Clinical Connection:</strong> Modern cardiology utilizes Polygenic Risk Scores (PRS) to identify asymptomatic patients who benefit most aggressively from early lifestyle counseling.
            </div>
          </div>
        </div>

        <!-- Worked Example 3 -->
        <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:24px; margin-bottom:20px; box-shadow:0 4px 12px rgba(0,0,0,0.03);">
          <div style="display:inline-block; background:#064E3B; color:#FFFFFF; font-size:12px; font-weight:800; padding:3px 10px; border-radius:6px; margin-bottom:10px;">
            WORKED EXAMPLE 3: CLINICAL PROBABILITY & PEDIGREE
          </div>
          <h4 style="font-size:17px; font-weight:850; color:#0F172A; margin:0 0 12px;">
            Carrier Risk Calculation in an Autosomal Recessive Pedigree (Cystic Fibrosis)
          </h4>
          
          <div style="background:#F8FAFC; border-left:4px solid #047857; padding:12px 16px; border-radius:6px; font-size:13.5px; color:#334155; margin-bottom:14px; line-height:1.6;">
            <strong>Clinical Scenario:</strong> A married couple has a child diagnosed with Cystic Fibrosis ($CF$). They are currently expecting a second child. Furthermore, the unaffected brother of the father plans to start a family and asks about his probability of being a carrier. Calculate: (a) Probability that the unborn fetus will have CF, and (b) Probability that the father's unaffected brother is a carrier ($CFTR^{+}/CFTR^{-}$).
          </div>

          <!-- Embedded Visual Schematic: Conditional Pedigree Probability -->
          <div style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:10px; padding:18px; margin:16px 0; box-shadow:0 2px 8px rgba(15,118,110,0.06);">
            <div style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:14px; text-align:center;">
              Conditional Pedigree Carrier Analysis (Unaffected Brother 2/3 Rule)
            </div>

            <div style="display:flex; justify-content:center; align-items:center; gap:20px; flex-wrap:wrap;">
              <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:10px; padding:14px 18px; text-align:center; min-width:180px;">
                <div style="font-size:11px; font-weight:bold; color:#64748B; text-transform:uppercase;">Carrier Cross</div>
                <div style="font-size:16px; font-weight:900; color:#0F172A; margin:4px 0;">Ff &times; Ff</div>
                <div style="font-size:11.5px; color:#475569;">1 FF : 2 Ff : 1 ff</div>
              </div>

              <div style="font-size:22px; font-weight:bold; color:#0F766E;">&rarr;</div>

              <div style="background:#FEF2F2; border:1.5px solid #FCA5A5; border-radius:10px; padding:14px 18px; text-align:center; min-width:160px;">
                <div style="font-size:11px; font-weight:bold; color:#B91C1C; text-transform:uppercase;">Condition: Unaffected</div>
                <div style="font-size:16px; font-weight:900; color:#991B1B; margin:4px 0;">Rule Out "ff"</div>
                <div style="font-size:11.5px; color:#B91C1C;">Sample space = 3</div>
              </div>

              <div style="font-size:22px; font-weight:bold; color:#0F766E;">&rarr;</div>

              <div style="background:#F0FDFA; border:2px solid #0F766E; border-radius:10px; padding:14px 18px; text-align:center; min-width:180px;">
                <div style="font-size:11px; font-weight:bold; color:#0F766E; text-transform:uppercase;">Carrier Probability</div>
                <div style="font-size:20px; font-weight:900; color:#0F766E; margin:4px 0;">2 / 3 (66.7%)</div>
                <div style="font-size:11.5px; color:#115E59;">Ff among FF + Ff</div>
              </div>
            </div>
            <div style="text-align:center; margin-top:10px; font-size:11.5px; color:#64748B;">
              Key Insight: When an individual is clinically known to be healthy, the homozygous recessive fraction (ff = 1/4) is eliminated from the denominator.
            </div>
          </div>

          <div style="font-size:13.5px; color:#475569; line-height:1.7; margin-bottom:14px;">
            <p style="margin:0 0 8px;"><strong>1. Deduce Parental Genotypes:</strong></p>
            <p style="margin:0 0 10px;">
              Because the first child has CF ($ff$), both parents must each possess at least one mutant allele ($f$). Neither parent has CF, so both parents are obligate heterozygous carriers ($Ff$).
            </p>

            <p style="margin:0 0 8px;"><strong>2. Calculate Part (a) — Fetal CF Probability:</strong></p>
            <p style="margin:0 0 10px;">
              For an $Ff \times Ff$ mating, the probability of inheriting the $ff$ genotype is:
              $$\Pr(\text{CF child}) = \frac{1}{2} \times \frac{1}{2} = \frac{1}{4} = 25\%$$
            </p>

            <p style="margin:0 0 8px;"><strong>3. Calculate Part (b) — Conditional Carrier Probability for Unaffected Brother:</strong></p>
            <ul style="margin:0 0 12px 20px;">
              <li>The father's parents must also be carriers ($Ff \times Ff$) because they produced a carrier child (the father).</li>
              <li>A cross of $Ff \times Ff$ yields 4 outcomes: $1\text{ }FF$, $2\text{ }Ff$, $1\text{ }ff$.</li>
              <li>CRITICAL STEP: We are explicitly told that the brother is <strong>unaffected</strong>. Therefore, the possibility of being $ff$ is ruled out!</li>
              <li>The remaining sample space consists of 3 possible genotypes: $1\text{ }FF$ and $2\text{ }Ff$.</li>
              <li>Therefore, the conditional probability that he is a carrier ($Ff$) is:
              $$\Pr(\text{Carrier} \mid \text{Unaffected}) = \frac{2}{3} \approx 66.7\%$$
              </li>
            </ul>

            <p style="margin:0 0 8px;"><strong>4. Conclusion:</strong></p>
            <p style="margin:0 0 10px; color:#064E3B; font-weight:800;">
              The recurrence risk for the fetus is 25% (1/4). The carrier probability for the unaffected brother is 66.7% (2/3).
            </p>

            <div style="background:#ECFDF5; padding:10px 14px; border-radius:6px; font-size:13px; color:#065F46; margin-bottom:8px;">
              <strong>WHY This Works:</strong> In conditional probability, when clinical phenotype excludes one genotype from the sample space (the homozygous recessive condition), the denominator shrinks from 4 to 3.
            </div>
            <div style="background:#FEF2F2; padding:10px 14px; border-radius:6px; font-size:13px; color:#991B1B; margin-bottom:8px;">
              <strong>Common Student Mistake:</strong> Stating the brother's carrier risk is 1/2 (50%). Students forget that the brother is proven healthy, so he cannot be $ff$, making his carrier risk 2/3, not 2/4!
            </div>
            <div style="background:#EFF6FF; padding:10px 14px; border-radius:6px; font-size:13px; color:#1E40AF;">
              <strong>Clinical Connection:</strong> This 2/3 carrier calculation is tested frequently on medical entrance exams and forms the baseline risk assessment in clinical genetic counseling pedigree reviews.
            </div>
          </div>
        </div>

      </div>

      <!-- 6. Interactive Challenges (2 Challenges) -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:24px; margin-bottom:32px; box-shadow:0 4px 12px rgba(0,0,0,0.03);">
        <h3 style="font-size:18px; font-weight:850; color:#0F172A; margin:0 0 14px;">
          Interactive Clinical Challenges
        </h3>

        <!-- Challenge 1 -->
        <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:18px; margin-bottom:20px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size:12px; font-weight:800; background:#064E3B; color:#FFFFFF; padding:3px 10px; border-radius:4px;">CHALLENGE 1</span>
            <span style="font-size:12px; font-weight:800; color:#64748B;">Molecular Pathology Matcher</span>
          </div>
          <div style="font-size:14px; font-weight:750; color:#0F172A; margin-bottom:8px;">
            Match each clinical condition to its primary molecular mechanism:
          </div>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:10px; margin-bottom:14px;">
            <button class="m5-ch5-chal1-btn" data-cond="scd" style="padding:10px; border:1px solid #CBD5E1; background:#FFFFFF; border-radius:8px; font-size:13px; font-weight:700; cursor:pointer; text-align:left;">
              1. Sickle Cell Disease
            </button>
            <button class="m5-ch5-chal1-btn" data-cond="cf" style="padding:10px; border:1px solid #CBD5E1; background:#FFFFFF; border-radius:8px; font-size:13px; font-weight:700; cursor:pointer; text-align:left;">
              2. Cystic Fibrosis
            </button>
            <button class="m5-ch5-chal1-btn" data-cond="hd" style="padding:10px; border:1px solid #CBD5E1; background:#FFFFFF; border-radius:8px; font-size:13px; font-weight:700; cursor:pointer; text-align:left;">
              3. Huntington Disease
            </button>
          </div>
          <div id="m5-ch5-chal1-display" style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:14px; font-size:13px; color:#334155; line-height:1.6; min-height:60px;">
            <em>Click a condition above to inspect its exact gene mutation, protein alteration, and cellular pathology.</em>
          </div>
        </div>

        <!-- Challenge 2 -->
        <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:18px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size:12px; font-weight:800; background:#064E3B; color:#FFFFFF; padding:3px 10px; border-radius:4px;">CHALLENGE 2</span>
            <span style="font-size:12px; font-weight:800; color:#64748B;">Clinical Risk Fact-Checker</span>
          </div>
          <div style="font-size:14px; font-weight:750; color:#0F172A; margin-bottom:8px;">
            Evaluate this statement: <em>"If a commercial genetic test reveals a student has 8 risk alleles for Type 2 Diabetes, they will definitely develop diabetes before age 40."</em>
          </div>
          <div style="display:flex; gap:10px; margin-bottom:12px;">
            <button id="btn-m5-c5-fact-true" style="padding:8px 16px; border:1px solid #CBD5E1; background:#FFFFFF; border-radius:6px; font-size:13px; font-weight:750; cursor:pointer;">
              Scientifically Accurate
            </button>
            <button id="btn-m5-c5-fact-false" style="padding:8px 16px; border:1px solid #CBD5E1; background:#FFFFFF; border-radius:6px; font-size:13px; font-weight:750; cursor:pointer;">
              Scientifically Inaccurate
            </button>
          </div>
          <div id="m5-c5-fact-feedback" style="display:none; font-size:13px; padding:10px 14px; border-radius:6px; line-height:1.5;"></div>
        </div>

      </div>

      <!-- 7. Guided Practice with Progressive Hints -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:24px; margin-bottom:32px; box-shadow:0 4px 12px rgba(0,0,0,0.03);">
        <h3 style="font-size:18px; font-weight:850; color:#0F172A; margin:0 0 12px;">
          Guided Practice: Autosomal Recessive Carrier Risk Analysis
        </h3>
        <p style="font-size:14px; color:#334155; line-height:1.6; margin:0 0 14px;">
          <strong>Clinical Problem:</strong> In a specific population, the carrier frequency for an autosomal recessive metabolic disorder is $1 \text{ in } 25$ ($4\%$). A woman who is a known carrier ($Aa$) marries a man with no family history of the condition from this population. What is the probability that their first child will be affected with the disorder ($aa$)?
        </p>

        <div style="display:flex; gap:8px; margin-bottom:16px;">
          <button id="btn-m5-c5-hint-1" style="padding:7px 14px; font-size:12.5px; font-weight:750; border:1px solid #CBD5E1; background:#F8FAFC; border-radius:6px; cursor:pointer;">
            Reveal Hint 1 (Paternal Risk)
          </button>
          <button id="btn-m5-c5-hint-2" style="padding:7px 14px; font-size:12.5px; font-weight:750; border:1px solid #CBD5E1; background:#F8FAFC; border-radius:6px; cursor:pointer;">
            Reveal Hint 2 (Mendelian Transmission)
          </button>
          <button id="btn-m5-c5-hint-3" style="padding:7px 14px; font-size:12.5px; font-weight:750; border:1px solid #CBD5E1; background:#F8FAFC; border-radius:6px; cursor:pointer;">
            Reveal Complete Solution
          </button>
        </div>

        <div id="m5-c5-hint-display" style="background:#F8FAFC; border-left:4px solid #064E3B; padding:14px; border-radius:6px; font-size:13.5px; color:#334155; line-height:1.6; display:none;"></div>
      </div>

      <!-- 8. Mini Knowledge Check: 5 Authoritative MCQs -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:24px; margin-bottom:32px; box-shadow:0 4px 14px rgba(0,0,0,0.04);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:18px;">
          <div>
            <h3 style="font-size:18px; font-weight:850; color:#064E3B; margin:0 0 4px;">
              Chapter 5 Knowledge Check: Medical Genetics & Health
            </h3>
            <p style="font-size:13px; color:#64748B; margin:0;">
              5 authoritative questions testing molecular pathology, multifactorial disease models, and clinical reasoning. Server-validated.
            </p>
          </div>
          <span style="font-size:12px; background:#DCFCE7; color:#166534; font-weight:800; padding:4px 10px; border-radius:999px;">
            Scored Assessment • 0 Points
          </span>
        </div>

        <!-- Question 1 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q1. How does a single nucleotide missense substitution in a gene lead to cellular and physiological dysfunction?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch5_q1" value="A"> A. It immediately dissolves the nuclear envelope, releasing chromosomes into the cytoplasm
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch5_q1" value="B"> B. It can change an amino acid codon, potentially disrupting the polypeptide's 3D folding and biological activity
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch5_q1" value="C"> C. It turns all cellular RNA molecules into double-stranded DNA polymers
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch5_q1" value="D"> D. It prevents mitosis from ever occurring in any tissue of the organism
            </label>
          </div>
          <div id="m5_ch5_q1_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Question 2 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q2. Which description accurately defines a multifactorial health condition like Type 2 Diabetes or Hypertension?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch5_q2" value="A"> A. It results from the cumulative influence of multiple genetic variants interacting with environmental and lifestyle exposures
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch5_q2" value="B"> B. It is caused by a single dominant mutation that guarantees disease onset regardless of diet or activity
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch5_q2" value="C"> C. It is caused exclusively by infectious viruses without any genetic influence
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch5_q2" value="D"> D. It is inherited exclusively from the maternal mitochondrial genome
            </label>
          </div>
          <div id="m5_ch5_q2_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Question 3 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q3. Why is it scientifically incorrect to equate the term "genetic variant" with "disease"?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch5_q3" value="A"> A. Because humans do not possess genetic variants in coding regions
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch5_q3" value="B"> B. Because variants only occur in plants and laboratory animals
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch5_q3" value="C"> C. A variant is simply an alternate sequence, and the vast majority are benign natural variations that do not cause disease
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch5_q3" value="D"> D. Because variants always improve athletic performance and disease immunity
            </label>
          </div>
          <div id="m5_ch5_q3_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Question 4 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q4. What is the fundamental ethical role of a genetic counselor in healthcare?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch5_q4" value="A"> A. To legally mandate which individuals are permitted to have biological children
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch5_q4" value="B"> B. To alter patients' germline DNA sequences using CRISPR technology
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch5_q4" value="C"> C. To prescribe antibiotics for viral upper respiratory tract infections
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch5_q4" value="D"> D. To provide objective scientific information on inheritance risks and testing options to empower informed family decisions
            </label>
          </div>
          <div id="m5_ch5_q4_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Question 5 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:20px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q5. Why is genetic determinism considered an unscientific framework for understanding human health?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch5_q5" value="A"> A. Because DNA sequences change randomly every time a person exercises
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch5_q5" value="B"> B. Complex traits involve hundreds of interacting genetic loci, epigenetics, and environment, preventing simplistic deterministic prediction
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch5_q5" value="C"> C. Because human traits are determined solely by astrological birth month
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch5_q5" value="D"> D. Because ribosomes can rewrite the nuclear genome whenever nutrients are scarce
            </label>
          </div>
          <div id="m5_ch5_q5_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Submit Button -->
        <button id="btn-submit-m5-ch5-quiz" class="btn-submit-m5-quiz" style="padding:12px 28px; font-size:14.5px; font-weight:850; border-radius:8px; border:none; background:#064E3B; color:#FFFFFF; cursor:pointer; box-shadow:0 4px 14px rgba(6,78,59,0.25);">
          Submit Chapter 5 Answers
        </button>
      </div>

      <!-- 9. Summary & Completion Footer -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:24px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
        <div>
          <h4 style="font-size:16px; font-weight:850; color:#0F172A; margin:0 0 4px;">Chapter 5 Mastery Complete?</h4>
          <p style="font-size:13px; color:#64748B; margin:0;">Confirm completion to log your progress on the Module 5 dashboard and proceed to Chapter 6.</p>
        </div>
        <div style="display:flex; gap:10px;">
          <button class="neet-btn-back-to-module" data-mod="5" style="padding:10px 20px; font-size:13.5px; font-weight:750; border-radius:8px; border:1px solid #CBD5E1; background:#FFFFFF; color:#334155; cursor:pointer;">
            Back to Module 5
          </button>
          <button id="btn-complete-neet-m5-ch5" class="btn-complete-neet-m5-ch" style="padding:10px 24px; font-size:13.5px; font-weight:850; border-radius:8px; border:none; background:#16A34A; color:#FFFFFF; cursor:pointer; box-shadow:0 4px 12px rgba(22,163,74,0.25);">
            Mark Chapter 5 Complete & Next &rarr;
          </button>
        </div>
      </div>

    </div>
  `;
};


// --- SECTION 7: CHAPTER 6 VIEW ---

// =========================================================================
// CHAPTER 6: SCIENTIFIC THINKING — EVIDENCE, HEREDITY & THE FUTURE OF MEDICINE
// =========================================================================

window.renderNEETM5Chapter6 = function(state, chMeta, isCompleted, isUnlocked) {
  const modId = 5;
  const chSeq = 6;

  return `
    <div class="neet-chapter-container animate-fade-in" id="neet-m5-ch6-view" style="max-width:1100px; margin:0 auto; padding:24px 16px;">
      
      <!-- 1. Chapter Header Banner -->
      <div style="background:linear-gradient(135deg, #064E3B 0%, #0F766E 50%, #115E59 100%); border-radius:18px; padding:32px 28px; color:#FFFFFF; box-shadow:0 10px 30px rgba(15,118,110,0.22); margin-bottom:28px;">
        <div style="display:inline-flex; align-items:center; gap:8px; padding:5px 14px; background:rgba(255,255,255,0.14); border-radius:999px; font-size:12px; font-weight:800; text-transform:uppercase; letter-spacing:0.8px; margin-bottom:12px;">
          NEET FOUNDATION • MODULE 05 • CHAPTER 06
        </div>
        <h1 style="font-size:30px; font-weight:900; color:#FFFFFF !important; margin:0 0 10px; line-height:1.2; letter-spacing:-0.5px;">
          Scientific Thinking — Evidence, Heredity & the Future of Medicine
        </h1>
        <p style="font-size:15px; line-height:1.6; max-width:850px; opacity:0.92; margin:0 0 18px;">
          Cultivate the rigorous mindset required of future physicians and scientists. Master the core principles of the scientific method, design controlled experiments, dissect correlation versus causation, analyze the Law of Large Numbers in genetic probability, critically appraise medical literature, and explore pharmacogenomics and precision medicine.
        </p>
        <div style="display:flex; flex-wrap:wrap; gap:16px; font-size:13px;">
          <div style="background:rgba(255,255,255,0.1); padding:6px 14px; border-radius:8px; display:flex; align-items:center; gap:6px;">
            <strong>Estimated Duration:</strong> 55 minutes
          </div>
          <div style="background:rgba(255,255,255,0.1); padding:6px 14px; border-radius:8px; display:flex; align-items:center; gap:6px;">
            <strong>Core Focus:</strong> Scientific Epistemology, Experimental Design & Evidence-Based Medicine
          </div>
          <div style="background:rgba(255,255,255,0.1); padding:6px 14px; border-radius:8px; display:flex; align-items:center; gap:6px;">
            <strong>Status:</strong> ${isCompleted ? '<span style="color:#86EFAC; font-weight:800;">Completed</span>' : '<span style="color:#FEF08A; font-weight:800;">In Progress</span>'}
          </div>
        </div>
      </div>

      <!-- 2. Learning Objectives -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:22px; margin-bottom:28px; box-shadow:0 4px 12px rgba(0,0,0,0.03);">
        <h3 style="font-size:16px; font-weight:850; color:#0F172A; margin:0 0 14px; text-transform:uppercase; letter-spacing:0.5px;">
          What You Will Master in This Chapter
        </h3>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px;">
          <div style="background:#F8FAFC; border-left:3.5px solid #0F766E; padding:12px 14px; border-radius:6px; font-size:13.5px; color:#334155; line-height:1.5;">
            <strong>Hypothesis & Falsifiability:</strong> Differentiate clearly between an empirical observation, a testable hypothesis, a predictive model, and a scientific law.
          </div>
          <div style="background:#F8FAFC; border-left:3.5px solid #0D9488; padding:12px 14px; border-radius:6px; font-size:13.5px; color:#334155; line-height:1.5;">
            <strong>Rigorous Variable Control:</strong> Identify independent, dependent, and controlled variables, and design experiments with valid positive and negative control groups.
          </div>
          <div style="background:#F8FAFC; border-left:3.5px solid #DC2626; padding:12px 14px; border-radius:6px; font-size:13.5px; color:#334155; line-height:1.5;">
            <strong>Correlation vs Causation:</strong> Analyze why co-occurrence or statistical association does not prove causality, and identify confounding variables and selection biases.
          </div>
          <div style="background:#F8FAFC; border-left:3.5px solid #D97706; padding:12px 14px; border-radius:6px; font-size:13.5px; color:#334155; line-height:1.5;">
            <strong>Law of Large Numbers:</strong> Explain why small family sizes naturally deviate from theoretical Mendelian ratios while population-level datasets converge precisely.
          </div>
        </div>
      </div>

      <!-- 3. Concept Sections: Comprehensive Text & Tables -->
      <div style="display:flex; flex-direction:column; gap:26px; margin-bottom:36px;">

        <!-- Section 1 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            1. The Foundations of Scientific Thinking in Medicine
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            Medicine is applied biology guided by scientific epistemology. Every clinical decision made by a physician — whether diagnosing a rare metabolic disorder, interpreting a gene panel, or choosing a chemotherapy regimen — must rest on objective empirical evidence rather than tradition, intuition, or anecdotal claims. Scientific thinking is characterized by four pillars:
          </p>
          <ul style="margin:0 0 14px 20px; font-size:14.5px; color:#334155; line-height:1.7;">
            <li><strong>Empiricism:</strong> Hypotheses must be tested against verifiable, measurable sensory observations and experimental data.</li>
            <li><strong>Skeptical Inquiry:</strong> Extraordinary claims require extraordinary evidence. Every conclusion is subjected to rigorous challenge and scrutiny.</li>
            <li><strong>Falsifiability:</strong> A scientific claim must be framed in a manner that specifies what hypothetical evidence would prove it wrong (Karl Popper's criterion).</li>
            <li><strong>Peer Review & Reproducibility:</strong> A single laboratory finding is provisional until independently replicated by external researchers worldwide.</li>
          </ul>
        </div>

        <!-- Section 2 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            2. Hypotheses vs Observations vs Theories vs Laws
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            Medical aspirants frequently conflate key epistemological terms. The scientific community maintains strict operational definitions:
          </p>
          <div style="overflow-x:auto; margin-bottom:14px;">
            <table style="width:100%; border-collapse:collapse; font-size:13.5px; text-align:left;">
              <thead>
                <tr style="background:#064E3B; color:#FFFFFF;">
                  <th style="padding:10px 14px; border:1px solid #1E1B4B;">Concept</th>
                  <th style="padding:10px 14px; border:1px solid #1E1B4B;">Definition</th>
                  <th style="padding:10px 14px; border:1px solid #1E1B4B;">Genetics / Medical Example</th>
                </tr>
              </thead>
              <tbody>
                <tr style="background:#F8FAFC;">
                  <td style="padding:10px 14px; border:1px solid #CBD5E1; font-weight:700;">Observation</td>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1;">A direct recording of an empirical fact or measurement without explanation.</td>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1;">"Red blood cells from this patient deform into crescent shapes under hypoxic tension."</td>
                </tr>
                <tr>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1; font-weight:700;">Hypothesis</td>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1;">A proposed, testable, and falsifiable tentative explanation for an observation.</td>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1;">"A hydrophobic amino acid substitution on hemoglobin's surface causes deoxygenated polymerization."</td>
                </tr>
                <tr style="background:#F8FAFC;">
                  <td style="padding:10px 14px; border:1px solid #CBD5E1; font-weight:700;">Scientific Theory</td>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1;">A broad, deeply validated, comprehensive framework supported by vast empirical data.</td>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1;">The Chromosome Theory of Inheritance; The Germ Theory of Disease.</td>
                </tr>
                <tr>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1; font-weight:700;">Scientific Law</td>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1;">A mathematical or descriptive statement summarizing an invariable natural relationship.</td>
                  <td style="padding:10px 14px; border:1px solid #CBD5E1;">Mendel's Law of Segregation; Hardy-Weinberg Law of Genetic Equilibrium.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Section 3 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            3. Controlled Experimental Design: The Anatomy of a Valid Trial
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            An experiment tests a specific hypothesis by systematically manipulating one condition while keeping all other variables constant:
          </p>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px; margin-bottom:14px;">
            <div style="background:#F8FAFC; border-top:3.5px solid #0F766E; border-radius:8px; padding:14px;">
              <div style="font-size:14px; font-weight:850; color:#0F172A; margin-bottom:6px;">Independent Variable</div>
              <div style="font-size:13px; color:#475569; line-height:1.5;">The factor deliberately manipulated or varied by the researcher (e.g., drug concentration, siRNA dosage).</div>
            </div>
            <div style="background:#F8FAFC; border-top:3.5px solid #059669; border-radius:8px; padding:14px;">
              <div style="font-size:14px; font-weight:850; color:#0F172A; margin-bottom:6px;">Dependent Variable</div>
              <div style="font-size:13px; color:#475569; line-height:1.5;">The measurable biological response or outcome that changes in response (e.g., target mRNA expression, cell survival rate).</div>
            </div>
            <div style="background:#F8FAFC; border-top:3.5px solid #D97706; border-radius:8px; padding:14px;">
              <div style="font-size:14px; font-weight:850; color:#0F172A; margin-bottom:6px;">Controlled Variables</div>
              <div style="font-size:13px; color:#475569; line-height:1.5;">All secondary factors held strictly constant (temperature, cell culture medium, pH, incubation time, passage number).</div>
            </div>
            <div style="background:#F8FAFC; border-top:3.5px solid #DC2626; border-radius:8px; padding:14px;">
              <div style="font-size:14px; font-weight:850; color:#0F172A; margin-bottom:6px;">Control Groups</div>
              <div style="font-size:13px; color:#475569; line-height:1.5;"><strong>Negative Control:</strong> Placebo/vehicle with no active treatment.<br><strong>Positive Control:</strong> Established agent known to produce the expected effect.</div>
            </div>
          </div>
        </div>

        <!-- Section 4 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            4. Sample Size, Biological Replicates & Statistical Power
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            Why can a medical researcher never publish conclusions based on testing three mice? Living organisms possess inherent biological variability:
          </p>
          <ul style="margin:0 0 14px 20px; font-size:14.5px; color:#334155; line-height:1.7;">
            <li><strong>Biological Replicates:</strong> Parallel measurements made on distinct biological samples (different animal subjects, different human donor cells) to capture natural physiological variance.</li>
            <li><strong>Technical Replicates:</strong> Repeated measurements of the exact same biological sample to quantify pipette or equipment measurement noise.</li>
            <li><strong>Statistical Power:</strong> The probability of correctly rejecting a false null hypothesis. Studies with small sample sizes ($N$) lack power, risking false negatives (Type II error) or exaggerating effect sizes through random noise.</li>
          </ul>
        </div>

        <!-- Section 5 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            5. Correlation vs Causation: The Fundamental Rule of Medicine
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            One of the most dangerous fallacies in modern science is confusing a statistical correlation with direct physical causation:
          </p>
          <div style="background:#FEF2F2; border-left:4px solid #DC2626; padding:14px 18px; border-radius:8px; font-size:14px; color:#991B1B; line-height:1.6; margin-bottom:14px;">
            <strong>The Golden Epistemological Rule:</strong> <em>Correlation ($r \neq 0$) proves that two variables fluctuate together; it NEVER proves that Variable A causes Variable B.</em>
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:16px;">
              <div style="font-size:14px; font-weight:850; color:#0F172A; margin-bottom:6px;">Classic Spurious Correlation</div>
              <p style="font-size:13px; color:#475569; line-height:1.6; margin:0;">
                In coastal cities, monthly ice cream sales correlate strongly ($r = 0.92$) with cases of severe sunburn and drownings. Does eating ice cream cause sunburn? No! Both variables independently rise due to an unmeasured <strong>confounding variable</strong>: hot summer temperatures and increased beach outdoor activity!
              </p>
            </div>
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:16px;">
              <div style="font-size:14px; font-weight:850; color:#0F172A; margin-bottom:6px;">Medical Genetics Example</div>
              <p style="font-size:13px; color:#475569; line-height:1.6; margin:0;">
                A single nucleotide variant is found at higher frequencies among people with hypertension. Does the variant cause hypertension? Not necessarily! It could be in <strong>linkage disequilibrium</strong> with a completely different causal gene nearby, or it could reflect population stratification (ancestry differences in diet or environment).
              </p>
            </div>
          </div>
        </div>

        <!-- Section 6 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            6. Confounding Variables & Selection Bias
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            To establish true clinical causation, researchers must systematically eliminate biases:
          </p>
          <ul style="margin:0 0 14px 20px; font-size:14.5px; color:#334155; line-height:1.7;">
            <li><strong>Confounding Variable:</strong> An extraneous factor that is correlated with both the exposure and the outcome, creating a false illusion of causation.</li>
            <li><strong>Selection Bias:</strong> When study participants do not represent the general population (e.g., recruiting healthy young university students to study chronic cardiovascular disease).</li>
            <li><strong>Randomization:</strong> Randomly assigning patients to treatment vs placebo balances known AND unknown confounders across both arms of the trial.</li>
          </ul>
        </div>

        <!-- Section 7 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            7. Probability in Genetics: The Law of Large Numbers
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            Students often ask: <em>"If two heterozygous parents have a 25% chance of an affected child, why do some families have four children with zero affected, while another family has three affected out of four?"</em>
          </p>
          <div style="background:#F0FDF4; border-left:4px solid #16A34A; padding:14px 18px; border-radius:8px; font-size:13.5px; color:#166534; line-height:1.6; margin-bottom:14px;">
            <strong>The Law of Large Numbers:</strong> As the number of independent trials ($N$) increases, the observed empirical relative frequency converges asymptotically toward the theoretical mathematical probability. In small sample sizes ($N=4$), random stochastic fluctuations dominate!
          </div>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0;">
            Gregor Mendel succeeded where predecessors failed precisely because he counted <strong>28,000+ pea plants</strong> across multiple generations! Across thousands of offspring, random sampling noise canceled out, revealing the pristine $3:1$ monohybrid and $9:3:3:1$ dihybrid ratios.
          </p>
        </div>

        <!-- Section 8 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            8. Interpreting Quantitative Data: Error Bars & Statistical Significance
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            Modern medical literature presents data accompanied by statistical metrics:
          </p>
          <ul style="margin:0 0 14px 20px; font-size:14.5px; color:#334155; line-height:1.7;">
            <li><strong>Mean & Standard Deviation ($\text{SD}$):</strong> Quantifies the central tendency and the dispersion of data points around the mean in a biological population.</li>
            <li><strong>Standard Error of the Mean ($\text{SEM}$):</strong> Reflects the precision with which the sample mean estimates the true population mean ($\text{SEM} = \text{SD}/\sqrt{N}$).</li>
            <li><strong>P-Value ($p < 0.05$):</strong> The probability of observing an effect at least as extreme as the current data, assuming the null hypothesis (no real effect) is true. It is NOT the probability that the hypothesis is true!</li>
          </ul>
        </div>

        <!-- Section 9 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            9. The Hierarchy of Evidence in Modern Medicine
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            Evidence-Based Medicine (EBM) categorizes clinical studies into an authoritative hierarchy:
          </p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <div style="background:#064E3B; color:#FFFFFF; padding:10px 16px; border-radius:6px; font-size:13.5px; font-weight:800;">
              Level 1 (Highest Quality): Systematic Reviews & Meta-Analyses of Double-Blind Randomized Controlled Trials (RCTs)
            </div>
            <div style="background:#312E81; color:#FFFFFF; padding:10px 16px; border-radius:6px; font-size:13.5px; font-weight:750;">
              Level 2: Individual Randomized Controlled Trials (RCTs) with Blinding
            </div>
            <div style="background:#4338CA; color:#FFFFFF; padding:10px 16px; border-radius:6px; font-size:13.5px; font-weight:700;">
              Level 3: Prospective Cohort Studies (Observational Longitudinal Tracking)
            </div>
            <div style="background:#6366F1; color:#FFFFFF; padding:10px 16px; border-radius:6px; font-size:13.5px; font-weight:700;">
              Level 4: Retrospective Case-Control Studies
            </div>
            <div style="background:#94A3B8; color:#0F172A; padding:10px 16px; border-radius:6px; font-size:13.5px; font-weight:600;">
              Level 5 (Lowest Quality): Case Series, Individual Anecdotes & Unsubstantiated Expert Opinion
            </div>
          </div>
        </div>

        <!-- Section 10 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            10. Evaluating Health Claims & Media Headlines: Red Flags of Pseudoscience
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            Popular media routinely misrepresents preliminary genetics research. Future doctors must recognize telltale warning signs:
          </p>
          <ul style="margin:0 0 14px 20px; font-size:14.5px; color:#334155; line-height:1.7;">
            <li><strong>Sensationalized Single-Gene Reductionism:</strong> Headlines announcing "The Gene for Intelligence Discovered!" or "God Gene Found." Complex traits are universally polygenic and multifactorial.</li>
            <li><strong>Extrapolating In Vitro / Rodent Studies to Humans:</strong> A compound that kills cancer cells in a plastic petri dish or shrinks a tumor in a mouse frequently fails completely in human clinical trials due to pharmacokinetic toxicity or metabolism.</li>
            <li><strong>Conflating Relative Risk with Absolute Risk:</strong> A headline claiming "Drinking X increases colon cancer risk by 50%!" may actually represent an increase in absolute risk from $1 \text{ in } 10,000$ to $1.5 \text{ in } 10,000$ (an absolute increase of just $0.005\%$).</li>
          </ul>
        </div>

        <!-- Section 11 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            11. Quantitative Reasoning: Absolute Risk vs Relative Risk
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            Physicians must communicate risks clearly without causing unwarranted panic:
          </p>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:16px;">
            <div style="font-size:14px; font-weight:800; color:#0F172A; margin-bottom:8px;">Worked Comparison</div>
            <p style="font-size:13.5px; color:#334155; line-height:1.6; margin:0 0 8px;">
              Assume baseline population risk of a condition is $2 \text{ per } 1,000$ individuals ($0.2\%$). Exposure to chemical Z elevates risk to $3 \text{ per } 1,000$ individuals ($0.3\%$).
            </p>
            <ul style="margin:0 0 8px 20px; font-size:13px; color:#475569;">
              <li><strong>Relative Risk ($\text{RR}$):</strong> $\frac{0.3\%}{0.2\%} = 1.50$ (a $50\%$ relative increase).</li>
              <li><strong>Absolute Risk Increase ($\text{ARI}$):</strong> $0.3\% - 0.2\% = 0.1\%$ ($1 \text{ additional case per } 1,000$).</li>
              <li><strong>Number Needed to Harm ($\text{NNH}$):</strong> $1 / 0.001 = 1,000$ people must be exposed for 1 person to be harmed.</li>
            </ul>
            <div style="font-size:12.5px; color:#064E3B; font-weight:700;">
              Reporting only the 50% relative risk inflates public fear; providing the 0.1% absolute risk gives patients realistic medical context.
            </div>
          </div>
        </div>

        <!-- Section 12 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            12. Historical Case Study 1: How Mendel Disproved Blending Inheritance
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            In the 19th century, the prevailing scientific hypothesis was "blending inheritance" — the idea that parental fluids permanently mixed like blue and yellow paint to produce green. Gregor Mendel methodically dismantled this dogma:
          </p>
          <ul style="margin:0 0 14px 20px; font-size:14.5px; color:#334155; line-height:1.7;">
            <li>When true-breeding tall and dwarf pea plants were crossed, the $F_1$ generation was $100\%$ tall (no intermediate heights).</li>
            <li>When $F_1$ plants self-pollinated, the hidden dwarf trait <strong>re-emerged completely unchanged</strong> in the $F_2$ generation in a $3:1$ ratio.</li>
            <li>This proved traits are inherited as particulate, discrete units ("factors", now called alleles) that remain physically intact across generations rather than blending.</li>
          </ul>
        </div>

        <!-- Section 13 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            13. Historical Case Study 2: Tracing Hemophilia in Royal Pedigrees
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            Queen Victoria of Britain ($1819-1901$) was an asymptomatic carrier of an X-linked recessive bleeding disorder (Hemophilia B, Factor IX mutation). Her pedigree became one of the most famous clinical pedigrees in human history:
          </p>
          <ul style="margin:0 0 14px 20px; font-size:14.5px; color:#334155; line-height:1.7;">
            <li>Her son Prince Leopold suffered severe bleeding and died at age 30 from a brain hemorrhage after a minor fall.</li>
            <li>Her daughters passed the carrier allele into the royal dynasties of Spain, Germany, and Russia (Tsarevich Alexei).</li>
            <li>Modern PCR sequencing of skeletal remains in 2009 confirmed a point mutation in the splice acceptor site of the <em>F9</em> gene on the X chromosome, causing abnormal mRNA splicing and absent functional Factor IX enzyme.</li>
          </ul>
        </div>

        <!-- Section 14 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            14. Modern Frontiers: Pharmacogenomics & Precision Medicine
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            Every human body metabolizes pharmaceuticals differently due to genetic polymorphisms in hepatic Cytochrome P450 (CYP) enzymes:
          </p>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:16px;">
              <div style="font-size:14px; font-weight:850; color:#0F172A; margin-bottom:6px;">Poor Metabolizers</div>
              <p style="font-size:13px; color:#475569; line-height:1.6; margin:0;">
                Inherit loss-of-function variants in CYP enzymes (e.g., <em>CYP2D6</em>, <em>CYP2C19</em>). Standard drug doses accumulate in blood plasma to toxic levels, or prodrugs fail to convert into their active therapeutic forms.
              </p>
            </div>
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:16px;">
              <div style="font-size:14px; font-weight:850; color:#0F172A; margin-bottom:6px;">Ultrarapid Metabolizers</div>
              <p style="font-size:13px; color:#475569; line-height:1.6; margin:0;">
                Possess gene duplications of CYP loci. They clear drugs so rapidly that standard doses are clinically ineffective, requiring pharmacogenetic pre-screening to calibrate individualized dosing.
              </p>
            </div>
          </div>
        </div>

        <!-- Section 15 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            15. The Ethical Dimension of Scientific Progress
          </h2>
          <p style="font-size:14.5px; color:#334155; line-height:1.7; margin:0 0 14px;">
            Scientific capability must never outpace moral responsibility. With powerful technologies like CRISPR gene editing and synthetic biology, international medical societies uphold stringent ethical red lines:
          </p>
          <ul style="margin:0 0 14px 20px; font-size:14.5px; color:#334155; line-height:1.7;">
            <li><strong>Therapeutic vs Enhancement:</strong> Editing somatic bone marrow to cure excruciating sickle cell disease is a universal medical imperative; editing embryos for cosmetic or athletic traits is condemned worldwide.</li>
            <li><strong>Global Health Equity:</strong> Life-saving gene therapies costing millions of dollars must become accessible to underserved populations where diseases like sickle cell and malaria are most prevalent.</li>
          </ul>
        </div>

        <!-- Section 16 -->
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:24px;">
          <h2 style="font-size:20px; font-weight:850; color:#064E3B; margin:0 0 12px;">
            16. Chapter 6 Summary & High-Yield NEET Insights
          </h2>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px;">
            <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:8px; padding:14px; font-size:13px; color:#0F766E; line-height:1.5;">
              <strong>Scientific Rigor:</strong> Hypotheses must be falsifiable; experiments require isolated independent variables and both negative and positive controls.
            </div>
            <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:8px; padding:14px; font-size:13px; color:#0F766E; line-height:1.5;">
              <strong>Causation Guard:</strong> Correlation never equals causation; confounding variables like temperature or ancestry must be controlled through randomization.
            </div>
            <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:8px; padding:14px; font-size:13px; color:#0F766E; line-height:1.5;">
              <strong>Law of Large Numbers:</strong> Small samples exhibit random stochastic drift; theoretical Mendelian ratios emerge only across large statistical sample sizes.
            </div>
            <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:8px; padding:14px; font-size:13px; color:#0F766E; line-height:1.5;">
              <strong>Evidence Hierarchy:</strong> Systematic reviews of double-blind RCTs represent the gold standard; media headlines require rigorous fact-checking.
            </div>
          </div>
        </div>

      </div>

      <!-- 4. Major Visual Simulation: Probability & Law of Large Numbers Simulator -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:24px; margin-bottom:32px; box-shadow:0 4px 14px rgba(0,0,0,0.04);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
          <div>
            <h3 style="font-size:18px; font-weight:850; color:#064E3B; margin:0 0 4px;">
              Interactive Simulation: The Law of Large Numbers in Genetic Probability
            </h3>
            <p style="font-size:13.5px; color:#64748B; margin:0;">
              Simulate crosses between heterozygous parents (Aa x Aa) across sample sizes from 4 to 1,000 offspring. Watch random deviation vanish as sample size expands.
            </p>
          </div>
          <span style="font-size:12px; background:#F0FDFA; color:#0F766E; font-weight:800; padding:4px 10px; border-radius:999px;">
            Stochastic Probability Engine
          </span>
        </div>

        <div id="m5-prob-sim-container">
          <!-- Instantiated via window.initM5ProbabilitySim -->
        </div>
      </div>

      <!-- 5. Worked Examples (3 Fully Articulated Step-by-Step Cases) -->
      <div style="margin-bottom:36px;">
        <h3 style="font-size:20px; font-weight:850; color:#0F172A; margin:0 0 16px;">
          Scientific Thinking Worked Examples — Step-by-Step Problem Solving
        </h3>

        <!-- Worked Example 1 -->
        <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:24px; margin-bottom:20px; box-shadow:0 4px 12px rgba(0,0,0,0.03);">
          <div style="display:inline-block; background:#064E3B; color:#FFFFFF; font-size:12px; font-weight:800; padding:3px 10px; border-radius:6px; margin-bottom:10px;">
            WORKED EXAMPLE 1: EXPERIMENTAL DESIGN
          </div>
          <h4 style="font-size:17px; font-weight:850; color:#0F172A; margin:0 0 12px;">
            Identifying Controlled Variables in a Gene Expression Assay
          </h4>
          
          <div style="background:#F8FAFC; border-left:4px solid #0F766E; padding:12px 16px; border-radius:6px; font-size:13.5px; color:#334155; margin-bottom:14px; line-height:1.6;">
            <strong>Research Scenario:</strong> An oncology laboratory hypothesizes that Compound K suppresses the expression of oncogene <em>MYC</em> in human colorectal cancer cells. The researcher treats cultured cells with varying concentrations of Compound K ($0, 10, 50, 100\ \mu\text{M}$) dissolved in DMSO vehicle and measures <em>MYC</em> mRNA levels after 24 hours using quantitative RT-PCR. Identify the independent variable, dependent variable, negative control, and three critical controlled variables.
          </div>

          <!-- Embedded Visual Schematic: Experimental Assay Design Architecture -->
          <div style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:10px; padding:18px; margin:16px 0; box-shadow:0 2px 8px rgba(15,118,110,0.06);">
            <div style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:14px; text-align:center;">
              Controlled Dose-Response Experimental Architecture
            </div>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:12px; text-align:center;">
              <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px;">
                <div style="font-size:11px; font-weight:bold; color:#64748B; text-transform:uppercase;">Negative Control</div>
                <div style="font-size:14px; font-weight:bold; color:#0F172A; margin:4px 0;">0 &mu;M (Vehicle Only)</div>
                <div style="font-size:12px; color:#0F766E; font-weight:bold;">100% MYC Baseline</div>
                <div style="font-size:11px; color:#64748B;">Confirms solvent non-toxicity</div>
              </div>

              <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:8px; padding:12px;">
                <div style="font-size:11px; font-weight:bold; color:#0F766E; text-transform:uppercase;">Low Dose</div>
                <div style="font-size:14px; font-weight:bold; color:#115E59; margin:4px 0;">10 &mu;M Compound K</div>
                <div style="font-size:12px; color:#115E59; font-weight:bold;">82% MYC Expression</div>
                <div style="font-size:11px; color:#64748B;">Mild transcriptional repression</div>
              </div>

              <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:8px; padding:12px;">
                <div style="font-size:11px; font-weight:bold; color:#0F766E; text-transform:uppercase;">Medium Dose</div>
                <div style="font-size:14px; font-weight:bold; color:#115E59; margin:4px 0;">50 &mu;M Compound K</div>
                <div style="font-size:12px; color:#115E59; font-weight:bold;">41% MYC Expression</div>
                <div style="font-size:11px; color:#64748B;">Significant inhibition</div>
              </div>

              <div style="background:#DCFCE7; border:1.5px solid #86EFAC; border-radius:8px; padding:12px;">
                <div style="font-size:11px; font-weight:bold; color:#15803D; text-transform:uppercase;">High Dose</div>
                <div style="font-size:14px; font-weight:bold; color:#14532D; margin:4px 0;">100 &mu;M Compound K</div>
                <div style="font-size:12px; color:#15803D; font-weight:bold;">12% MYC Expression</div>
                <div style="font-size:11px; color:#166534;">Robust dose-dependent suppression</div>
              </div>
            </div>
            <div style="text-align:center; margin-top:10px; font-size:11.5px; color:#64748B;">
              Controlled Variables Held Invariable: Temperature 37&deg;C, 5% CO2, cell confluence, 24-hour incubation duration.
            </div>
          </div>

          <div style="font-size:13.5px; color:#475569; line-height:1.7; margin-bottom:14px;">
            <p style="margin:0 0 8px;"><strong>1. Step-by-Step Analysis:</strong></p>
            <ul style="margin:0 0 12px 20px;">
              <li><strong>Independent Variable:</strong> The factor directly manipulated by the investigator is the <strong>concentration of Compound K</strong> ($0, 10, 50, 100\ \mu\text{M}$).</li>
              <li><strong>Dependent Variable:</strong> The biological outcome measured in response is the <strong>relative expression level of <em>MYC</em> mRNA</strong>.</li>
              <li><strong>Negative Control:</strong> Cells treated with vehicle solvent alone (DMSO at equivalent percentage without Compound K, represented by the $0\ \mu\text{M}$ condition). This confirms that any reduction in <em>MYC</em> is due to Compound K and not solvent toxicity.</li>
              <li><strong>Critical Controlled Variables:</strong>
                <ol style="margin:4px 0 0 20px;">
                  <li>Incubation temperature and atmosphere ($37^\circ\text{C}$ with $5\%\ \text{CO}_2$).</li>
                  <li>Cell density and culture medium composition (glucose, serum concentration).</li>
                  <li>Duration of drug exposure (strictly fixed at exactly 24 hours for all wells).</li>
                </ol>
              </li>
            </ul>

            <p style="margin:0 0 8px;"><strong>2. Conclusion:</strong></p>
            <p style="margin:0 0 10px; color:#064E3B; font-weight:800;">
              The experiment cleanly isolates the biochemical impact of Compound K on <em>MYC</em> transcription while ruling out solvent effects and environmental fluctuations.
            </p>

            <div style="background:#F0FDFA; padding:10px 14px; border-radius:6px; font-size:13px; color:#0F766E; margin-bottom:8px;">
              <strong>WHY This Works:</strong> In molecular pharmacology, unless vehicle solvent controls are run in parallel, observed cytotoxic effects can be erroneously attributed to the drug candidate.
            </div>
            <div style="background:#FEF2F2; padding:10px 14px; border-radius:6px; font-size:13px; color:#991B1B; margin-bottom:8px;">
              <strong>Common Student Mistake:</strong> Listing RT-PCR as the dependent variable. RT-PCR is the measurement tool; the dependent variable is the biological quantity being measured (mRNA level).
            </div>
            <div style="background:#F0FDF4; padding:10px 14px; border-radius:6px; font-size:13px; color:#166534;">
              <strong>Clinical Connection:</strong> Every preclinical drug trial submitted to the US FDA or Central Drugs Standard Control Organisation (CDSCO) requires rigorous documentation of negative and positive controls.
            </div>
          </div>
        </div>

        <!-- Worked Example 2 -->
        <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:24px; margin-bottom:20px; box-shadow:0 4px 12px rgba(0,0,0,0.03);">
          <div style="display:inline-block; background:#064E3B; color:#FFFFFF; font-size:12px; font-weight:800; padding:3px 10px; border-radius:6px; margin-bottom:10px;">
            WORKED EXAMPLE 2: CRITICAL EPIDEMIOLOGY
          </div>
          <h4 style="font-size:17px; font-weight:850; color:#0F172A; margin:0 0 12px;">
            Dissecting Correlation vs Causation in an Observational Health Study
          </h4>
          
          <div style="background:#F8FAFC; border-left:4px solid #0F766E; padding:12px 16px; border-radius:6px; font-size:13.5px; color:#334155; margin-bottom:14px; line-height:1.6;">
            <strong>Research Scenario:</strong> An observational study of 10,000 adults observes that people who drink 4+ cups of coffee per day have higher rates of pancreatic cancer than non-coffee drinkers ($p < 0.01$). A newspaper publishes the headline: <em>"Coffee Causes Pancreatic Cancer, Scientists Warn!"</em> Identify the confounding variable that likely explains this correlation and critique the newspaper's conclusion.
          </div>

          <!-- Embedded Visual Schematic: Confounder Triangle -->
          <div style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:10px; padding:18px; margin:16px 0; box-shadow:0 2px 8px rgba(15,118,110,0.06);">
            <div style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:14px; text-align:center;">
              Epidemiological Confounder Triangle: Spurious Association vs True Causality
            </div>

            <div style="display:flex; flex-direction:column; align-items:center; gap:12px;">
              <!-- Top node: Confounder -->
              <div style="background:#FEE2E2; border:2px solid #FCA5A5; border-radius:10px; padding:10px 24px; text-align:center; max-width:280px;">
                <div style="font-size:11px; font-weight:800; color:#B91C1C; text-transform:uppercase;">Hidden Confounder</div>
                <div style="font-size:16px; font-weight:bold; color:#7F1D1D;">Cigarette Smoking</div>
                <div style="font-size:11px; color:#991B1B;">Carcinogenic nitrosamines (NNK, NNN)</div>
              </div>

              <!-- Connecting arrows -->
              <div style="display:flex; justify-content:space-around; width:100%; max-width:460px; font-size:13px; font-weight:bold;">
                <div style="color:#B91C1C; text-align:left;">&swarrow; Drives Habit</div>
                <div style="color:#B91C1C; text-align:right;">Direct Biological Cause &searrow;</div>
              </div>

              <!-- Bottom nodes -->
              <div style="display:flex; justify-content:space-between; width:100%; max-width:540px; gap:16px; flex-wrap:wrap;">
                <div style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-radius:8px; padding:12px 18px; flex:1; min-width:180px; text-align:center;">
                  <div style="font-size:11px; font-weight:bold; color:#64748B; text-transform:uppercase;">Observed Factor</div>
                  <div style="font-size:15px; font-weight:bold; color:#0F172A;">Heavy Coffee Intake</div>
                  <div style="font-size:11px; color:#64748B;">Clustered lifestyle behavior</div>
                </div>

                <div style="display:flex; align-items:center; justify-content:center; color:#EF4444; font-weight:bold; font-size:12px; text-align:center; padding:0 8px;">
                  &larr;&ndash; Spurious Correlation (r=0.92) &ndash;&rarr;<br>(Vanishes with smoking stratification)
                </div>

                <div style="background:#FEE2E2; border:1.5px solid #FCA5A5; border-radius:8px; padding:12px 18px; flex:1; min-width:180px; text-align:center;">
                  <div style="font-size:11px; font-weight:bold; color:#B91C1C; text-transform:uppercase;">Clinical Outcome</div>
                  <div style="font-size:15px; font-weight:bold; color:#991B1B;">Pancreatic Cancer</div>
                  <div style="font-size:11px; color:#991B1B;">Ductal adenocarcinoma</div>
                </div>
              </div>
            </div>
            <div style="text-align:center; margin-top:12px; font-size:11.5px; color:#64748B;">
              Core Takeaway: Observational co-occurrence never proves causation without controlling for confounding behaviors.
            </div>
          </div>

          <div style="font-size:13.5px; color:#475569; line-height:1.7; margin-bottom:14px;">
            <p style="margin:0 0 8px;"><strong>1. Step-by-Step Critical Appraisal:</strong></p>
            <ul style="margin:0 0 12px 20px;">
              <li><strong>Step 1 (Identify Potential Confounders):</strong> In observational cohorts, heavy coffee consumption frequently clusters with other lifestyle behaviors — most notably <strong>cigarette smoking</strong> and chronic occupational stress.</li>
              <li><strong>Step 2 (Examine Biological Causality of Confounder):</strong> Cigarette smoke contains potent carcinogenic nitrosamines ($NNK, NNN$) proven to cause pancreatic ductal adenocarcinoma. If heavy coffee drinkers in the study smoked cigarettes at higher rates than non-coffee drinkers, smoking is a classic <strong>confounding variable</strong>.</li>
              <li><strong>Step 3 (Re-analyze with Stratification / Multivariate Regression):</strong> When epidemiologists re-analyzed the cohort after strictly adjusting for smoking history (comparing non-smoking coffee drinkers vs non-smoking non-coffee drinkers), the correlation between coffee and pancreatic cancer completely disappeared!</li>
            </ul>

            <p style="margin:0 0 8px;"><strong>2. Conclusion:</strong></p>
            <p style="margin:0 0 10px; color:#064E3B; font-weight:800;">
              The newspaper headline is scientifically invalid. Coffee did not cause cancer; smoking was the hidden confounding variable driving both the heavy coffee drinking and the cancer risk.
            </p>

            <div style="background:#F0FDFA; padding:10px 14px; border-radius:6px; font-size:13px; color:#0F766E; margin-bottom:8px;">
              <strong>WHY This Works:</strong> Observational studies can establish statistical association, but cannot establish causality without rigorous statistical adjustment or randomized interventional trials.
            </div>
            <div style="background:#FEF2F2; padding:10px 14px; border-radius:6px; font-size:13px; color:#991B1B; margin-bottom:8px;">
              <strong>Common Student Mistake:</strong> Confusing a statistically significant p-value ($p < 0.01$) with clinical truth. A low p-value only indicates that the correlation is unlikely due to random chance; it does NOT distinguish between true causation and confounding!
            </div>
            <div style="background:#F0FDF4; padding:10px 14px; border-radius:6px; font-size:13px; color:#166534;">
              <strong>Clinical Connection:</strong> This exact case occurred historically in 1981 (the MacMahon study), which triggered worldwide panic before being decisively debunked when smoking was properly controlled.
            </div>
          </div>
        </div>

        <!-- Worked Example 3 -->
        <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:24px; margin-bottom:20px; box-shadow:0 4px 12px rgba(0,0,0,0.03);">
          <div style="display:inline-block; background:#064E3B; color:#FFFFFF; font-size:12px; font-weight:800; padding:3px 10px; border-radius:6px; margin-bottom:10px;">
            WORKED EXAMPLE 3: MATHEMATICAL GENETICS
          </div>
          <h4 style="font-size:17px; font-weight:850; color:#0F172A; margin:0 0 12px;">
            Law of Large Numbers: Explaining Why a 4-Child Family Deviates from a 3:1 Ratio
          </h4>
          
          <div style="background:#F8FAFC; border-left:4px solid #0F766E; padding:12px 16px; border-radius:6px; font-size:13.5px; color:#334155; margin-bottom:14px; line-height:1.6;">
            <strong>Scenario:</strong> Two parents heterozygous for albinism ($Aa \times Aa$) have 4 children. The Punnett square predicts a 75% probability of normal pigmentation ($A\_$) and 25% albinism ($aa$) — a $3:1$ ratio. What is the exact mathematical probability that this family will have <strong>zero</strong> affected children, and how does the Law of Large Numbers explain this outcome?
          </div>

          <!-- Embedded Visual Schematic: Law of Large Numbers Convergence -->
          <div style="background:#FFFFFF; border:1.5px solid #CCFBF1; border-radius:10px; padding:18px; margin:16px 0; box-shadow:0 2px 8px rgba(15,118,110,0.06);">
            <div style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:14px; text-align:center;">
              The Law of Large Numbers: Sample Size Scaling vs Ratio Precision
            </div>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px;">
              <div style="background:#FEF2F2; border:1.5px solid #FCA5A5; border-radius:8px; padding:14px; text-align:center;">
                <span style="font-size:11px; font-weight:800; background:#FEE2E2; color:#B91C1C; padding:2px 8px; border-radius:4px; text-transform:uppercase;">Small Sample: N = 4 Children</span>
                <div style="font-size:15px; font-weight:900; color:#7F1D1D; margin:8px 0 4px;">High Stochastic Scatter</div>
                <div style="font-size:12px; color:#991B1B; line-height:1.5;">
                  <strong>Probability 0 Affected:</strong> 31.6% (81/256)<br>
                  <strong>Probability 1 Affected:</strong> 42.2% (108/256)<br>
                  <strong>Deviation from 3:1:</strong> Routine &amp; Expected<br>
                  <em>Small families do not match theoretical ratios</em>
                </div>
              </div>

              <div style="background:#F0FDF4; border:1.5px solid #86EFAC; border-radius:8px; padding:14px; text-align:center;">
                <span style="font-size:11px; font-weight:800; background:#DCFCE7; color:#15803D; padding:2px 8px; border-radius:4px; text-transform:uppercase;">Large Sample: N = 10,000 Offspring</span>
                <div style="font-size:15px; font-weight:900; color:#14532D; margin:8px 0 4px;">Asymptotic Convergence</div>
                <div style="font-size:12px; color:#166534; line-height:1.5;">
                  <strong>Observed Dominant:</strong> ~75.0% (&plusmn;0.4%)<br>
                  <strong>Observed Recessive:</strong> ~25.0% (&plusmn;0.4%)<br>
                  <strong>Ratio:</strong> 2.99 : 1.01 (Pristine 3:1)<br>
                  <em>Mendel proved ratios across 28,000 pea plants!</em>
                </div>
              </div>
            </div>
            <div style="text-align:center; margin-top:10px; font-size:11.5px; color:#64748B;">
              Standard Error formula: SE = &radic;(p(1-p)/N). As N &rarr; &infin;, random sampling variance contracts asymptotically to 0.
            </div>
          </div>

          <div style="font-size:13.5px; color:#475569; line-height:1.7; margin-bottom:14px;">
            <p style="margin:0 0 8px;"><strong>1. Calculate Probability Using Independent Binomial Probability:</strong></p>
            <ul style="margin:0 0 12px 20px;">
              <li>For each pregnancy, the probability of an unaffected child is $P(\text{unaffected}) = \frac{3}{4} = 0.75$.</li>
              <li>Each fertilization event is an independent biological event (the sperm and egg have no memory of prior conceptions).</li>
              <li>Applying the multiplication rule for 4 consecutive unaffected children:
              $$P(\text{all 4 unaffected}) = \left(\frac{3}{4}\right)^4 = \frac{81}{256} \approx 0.3164 \text{ (or } 31.6\%)$$
              </li>
            </ul>

            <p style="margin:0 0 8px;"><strong>2. Analyze with the Law of Large Numbers:</strong></p>
            <p style="margin:0 0 10px;">
              Nearly one-third of all 4-child carrier families ($31.6\%$) will have <strong>zero</strong> affected children! This completely departs from the expected $3:1$ ratio (which would predict exactly 3 normal and 1 affected child). In a sample of $N=4$, random sampling error (stochastic variance) is very high ($\text{standard error} \propto 1/\sqrt{N}$). However, if we pool $10,000$ offspring from $2,500$ such carrier couples, the ratio converges tightly to $75.0\%\ : 25.0\%$.
            </p>

            <p style="margin:0 0 8px;"><strong>3. Conclusion:</strong></p>
            <p style="margin:0 0 10px; color:#064E3B; font-weight:800;">
              There is a 31.6% probability that all 4 children are unaffected. Punnett square ratios represent infinite-sample limits, not deterministic formulas for small families.
            </p>

            <div style="background:#F0FDFA; padding:10px 14px; border-radius:6px; font-size:13px; color:#0F766E; margin-bottom:8px;">
              <strong>WHY This Works:</strong> Probability calculates likelihood per trial; independent events do not compensate for past outcomes (gambler's fallacy).
            </div>
            <div style="background:#FEF2F2; padding:10px 14px; border-radius:6px; font-size:13px; color:#991B1B; margin-bottom:8px;">
              <strong>Common Student Mistake:</strong> Believing that if a carrier couple's first child is born with albinism, their next three children are guaranteed to be normal. The recurrence risk remains exactly 25% for every single pregnancy.
            </div>
            <div style="background:#F0FDF4; padding:10px 14px; border-radius:6px; font-size:13px; color:#166534;">
              <strong>Clinical Connection:</strong> Genetic counselors must repeatedly explain this principle to prospective parents to prevent misunderstandings regarding recurrence risk.
            </div>
          </div>
        </div>

      </div>

      <!-- 6. Interactive Challenges (2 Challenges) -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:24px; margin-bottom:32px; box-shadow:0 4px 12px rgba(0,0,0,0.03);">
        <h3 style="font-size:18px; font-weight:850; color:#0F172A; margin:0 0 14px;">
          Interactive Scientific Thinking Challenges
        </h3>

        <!-- Challenge 1 -->
        <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:18px; margin-bottom:20px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size:12px; font-weight:800; background:#064E3B; color:#FFFFFF; padding:3px 10px; border-radius:4px;">CHALLENGE 1</span>
            <span style="font-size:12px; font-weight:800; color:#64748B;">Experimental Variable Classifier</span>
          </div>
          <div style="font-size:14px; font-weight:750; color:#0F172A; margin-bottom:8px;">
            In a clinical trial testing a new monoclonal antibody for rheumatoid arthritis, identify the component:
          </div>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:10px; margin-bottom:14px;">
            <button class="m5-ch6-chal1-btn" data-type="indep" style="padding:10px; border:1px solid #CBD5E1; background:#FFFFFF; border-radius:8px; font-size:13px; font-weight:700; cursor:pointer; text-align:left;">
              Antibody Dosage Given
            </button>
            <button class="m5-ch6-chal1-btn" data-type="dep" style="padding:10px; border:1px solid #CBD5E1; background:#FFFFFF; border-radius:8px; font-size:13px; font-weight:700; cursor:pointer; text-align:left;">
              Serum CRP (Inflammation)
            </button>
            <button class="m5-ch6-chal1-btn" data-type="ctrl" style="padding:10px; border:1px solid #CBD5E1; background:#FFFFFF; border-radius:8px; font-size:13px; font-weight:700; cursor:pointer; text-align:left;">
              Saline Placebo Group
            </button>
          </div>
          <div id="m5-ch6-chal1-display" style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:14px; font-size:13px; color:#334155; line-height:1.6; min-height:55px;">
            <em>Click any experimental element above to inspect its scientific classification and design purpose.</em>
          </div>
        </div>

        <!-- Challenge 2 -->
        <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:18px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size:12px; font-weight:800; background:#064E3B; color:#FFFFFF; padding:3px 10px; border-radius:4px;">CHALLENGE 2</span>
            <span style="font-size:12px; font-weight:800; color:#64748B;">Media Claim Fact-Checker</span>
          </div>
          <div style="font-size:14px; font-weight:750; color:#0F172A; margin-bottom:8px;">
            Claim: <em>"A company advertises that drinking alkaline ionized water reverses DNA mutations and cures genetic diseases within 30 days."</em>
          </div>
          <div style="display:flex; gap:10px; margin-bottom:12px;">
            <button id="btn-m5-c6-claim-accept" style="padding:8px 16px; border:1px solid #CBD5E1; background:#FFFFFF; border-radius:6px; font-size:13px; font-weight:750; cursor:pointer;">
              Plausible Science
            </button>
            <button id="btn-m5-c6-claim-reject" style="padding:8px 16px; border:1px solid #CBD5E1; background:#FFFFFF; border-radius:6px; font-size:13px; font-weight:750; cursor:pointer;">
              Unsubstantiated Pseudoscience
            </button>
          </div>
          <div id="m5-c6-claim-feedback" style="display:none; font-size:13px; padding:10px 14px; border-radius:6px; line-height:1.5;"></div>
        </div>

      </div>

      <!-- 7. Guided Practice with Progressive Hints -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:24px; margin-bottom:32px; box-shadow:0 4px 12px rgba(0,0,0,0.03);">
        <h3 style="font-size:18px; font-weight:850; color:#0F172A; margin:0 0 12px;">
          Guided Practice: Appraising Clinical Trial Evidence
        </h3>
        <p style="font-size:14px; color:#334155; line-height:1.6; margin:0 0 14px;">
          <strong>Clinical Problem:</strong> A clinical trial tests a new drug for hypercholesterolemia on 200 patients. After 12 weeks, LDL cholesterol drops by 15%. However, the study lacked a placebo control group. Can the researchers validly conclude that the drug caused the 15% reduction?
        </p>

        <div style="display:flex; gap:8px; margin-bottom:16px;">
          <button id="btn-m5-c6-hint-1" style="padding:7px 14px; font-size:12.5px; font-weight:750; border:1px solid #CBD5E1; background:#F8FAFC; border-radius:6px; cursor:pointer;">
            Reveal Hint 1 (Placebo & Hawthorne Effects)
          </button>
          <button id="btn-m5-c6-hint-2" style="padding:7px 14px; font-size:12.5px; font-weight:750; border:1px solid #CBD5E1; background:#F8FAFC; border-radius:6px; cursor:pointer;">
            Reveal Hint 2 (Regression to the Mean)
          </button>
          <button id="btn-m5-c6-hint-3" style="padding:7px 14px; font-size:12.5px; font-weight:750; border:1px solid #CBD5E1; background:#F8FAFC; border-radius:6px; cursor:pointer;">
            Reveal Complete Scientific Verdict
          </button>
        </div>

        <div id="m5-c6-hint-display" style="background:#F8FAFC; border-left:4px solid #1E1B4B; padding:14px; border-radius:6px; font-size:13.5px; color:#334155; line-height:1.6; display:none;"></div>
      </div>

      <!-- 8. Mini Knowledge Check: 5 Authoritative MCQs -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:24px; margin-bottom:32px; box-shadow:0 4px 14px rgba(0,0,0,0.04);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:18px;">
          <div>
            <h3 style="font-size:18px; font-weight:850; color:#064E3B; margin:0 0 4px;">
              Chapter 6 Knowledge Check: Scientific Epistemology & Evidence
            </h3>
            <p style="font-size:13px; color:#64748B; margin:0;">
              5 authoritative questions testing the scientific method, variable control, probability, and evidence appraisal. Server-validated.
            </p>
          </div>
          <span style="font-size:12px; background:#F0FDFA; color:#0F766E; font-weight:800; padding:4px 10px; border-radius:999px;">
            Scored Assessment • 0 Points
          </span>
        </div>

        <!-- Question 1 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q1. What is the fundamental difference between an empirical observation and a scientific hypothesis?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch6_q1" value="A"> A. An observation records an empirical fact, while a hypothesis is a proposed, testable, and falsifiable explanation for that observation
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch6_q1" value="B"> B. A hypothesis is a proven universal law, while an observation is a guess
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch6_q1" value="C"> C. Observations are made only in physics, while hypotheses are used only in zoology
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch6_q1" value="D"> D. Observations are mathematical equations, while hypotheses are computer algorithms
            </label>
          </div>
          <div id="m5_ch6_q1_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Question 2 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q2. Why is an experimental control group indispensable when testing a new therapeutic compound?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch6_q2" value="A"> A. To increase the monetary cost of the clinical study
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch6_q2" value="B"> B. To ensure that every subject in the trial experiences adverse side effects
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch6_q2" value="C"> C. A control group provides a baseline that allows researchers to isolate the specific impact of the independent variable
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch6_q2" value="D"> D. To prove that all human diseases can be cured without medicine
            </label>
          </div>
          <div id="m5_ch6_q2_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Question 3 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q3. An epidemiological study observes that monthly ice cream sales strongly correlate with sunburn rates. What is the correct scientific deduction?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch6_q3" value="A"> A. Eating ice cream damages melanocytes, causing acute skin burns
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch6_q3" value="B"> B. Correlation does not prove causation; both ice cream sales and sunburn cases independently rise because of summer heat and sun exposure
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch6_q3" value="C"> C. Sunburns stimulate dopamine cravings for frozen dairy desserts
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch6_q3" value="D"> D. The correlation is a computer hallucination because statistics can never be calculated on weather
            </label>
          </div>
          <div id="m5_ch6_q3_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Question 4 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:16px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q4. What does the Law of Large Numbers demonstrate regarding genetic inheritance ratios?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch6_q4" value="A"> A. Every 4-child family must have exactly 3 dominant and 1 recessive child
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch6_q4" value="B"> B. Large chromosomes replicate faster than small chromosomes during mitosis
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch6_q4" value="C"> C. Mutations only happen when organisms live in large herds
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch6_q4" value="D"> D. The Law of Large Numbers dictates that as the number of experimental trials increases, the observed relative frequency approaches theoretical probability
            </label>
          </div>
          <div id="m5_ch6_q4_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Question 5 -->
        <div class="m5-quiz-card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:18px; margin-bottom:20px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
            Q5. How should future medical students evaluate sensationalized health claims reported in the media?
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch6_q5" value="A"> A. Accept them immediately if they appear on popular social media videos
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch6_q5" value="B"> B. Reject all scientific research entirely and rely exclusively on superstition
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch6_q5" value="C"> C. Scientific thinking demands that claims be evaluated critically against verifiable evidence, reproducibility, and rigorous methodology
            </label>
            <label class="m5-quiz-opt" style="padding:10px 14px; background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; cursor:pointer; font-size:13.5px; display:flex; align-items:center; gap:10px;">
              <input type="radio" name="m5_ch6_q5" value="D"> D. Assume that any product labeled "natural" is guaranteed to be 100% effective and side-effect free
            </label>
          </div>
          <div id="m5_ch6_q5_feedback" style="margin-top:8px; font-size:13px;"></div>
        </div>

        <!-- Submit Button -->
        <button id="btn-submit-m5-ch6-quiz" class="btn-submit-m5-quiz" style="padding:12px 28px; font-size:14.5px; font-weight:850; border-radius:8px; border:none; background:#064E3B; color:#FFFFFF; cursor:pointer; box-shadow:0 4px 14px rgba(30,27,75,0.25);">
          Submit Chapter 6 Answers
        </button>
      </div>

      <!-- 9. Summary & Completion Footer -->
      <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:14px; padding:24px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
        <div>
          <h4 style="font-size:16px; font-weight:850; color:#0F172A; margin:0 0 4px;">Module 5 Mastery Complete!</h4>
          <p style="font-size:13px; color:#64748B; margin:0;">Congratulations on completing all 6 chapters of NEET Foundation Module 5: Genetics, Health & Scientific Thinking.</p>
        </div>
        <div style="display:flex; gap:10px;">
          <button class="neet-btn-back-to-module" data-mod="5" style="padding:10px 20px; font-size:13.5px; font-weight:750; border-radius:8px; border:1px solid #CBD5E1; background:#FFFFFF; color:#334155; cursor:pointer;">
            Back to Module 5
          </button>
          <button id="btn-complete-neet-m5-ch6" class="btn-complete-neet-m5-ch" style="padding:10px 24px; font-size:13.5px; font-weight:850; border-radius:8px; border:none; background:#16A34A; color:#FFFFFF; cursor:pointer; box-shadow:0 4px 12px rgba(22,163,74,0.25);">
            Mark Chapter 6 Complete & View Module 5 Dashboard &rarr;
          </button>
        </div>
      </div>

    </div>
  `;
};


// --- SECTION 8: CORE CATALOG & ROUTING ENGINE ---

// =========================================================================
// NEET FOUNDATION MODULE 5: CORE ROUTING, BIG MODULE MOCK & EVENT DELEGATION
// GENETICS, HEALTH & SCIENTIFIC THINKING
// Full Medical Green & Deep Teal Color Palette
// =========================================================================

(function() {
  // -----------------------------------------------------------------------
  // 1. CHAPTER CATALOG METADATA (6 CHAPTERS)
  // -----------------------------------------------------------------------
  window.NEET_M5_CHAPTERS = [
    {
      id: 141,
      num: 1,
      title: "The Blueprint of Life — DNA, Genes & Chromosomes",
      estTime: "45 mins",
      summary: "DNA molecular architecture, nucleotide building blocks, complementary base pairing, genes as functional units, and chromosomal packaging.",
      objectives: [
        "Understand the molecular composition of nucleotides and how they form DNA strands",
        "Explain complementary base pairing (A-T and G-C) and the double-helix structure",
        "Differentiate between DNA molecules, genes, chromatin, and chromosomes",
        "Appreciate the genome as an organism's complete genetic blueprint without genetic determinism"
      ],
      takeaways: [
        "DNA is the information storage polymer made of A, T, G, C nucleotides",
        "Genes are functional regions of DNA encoding specific cellular instructions",
        "Chromosomes package meters of DNA with histone proteins inside the nucleus"
      ],
      examples: [
        "Constructing complementary DNA strands: A-T and G-C pairing rules",
        "Human karyotype: 46 chromosomes packaging the 3-billion-base-pair human genome"
      ]
    },
    {
      id: 142,
      num: 2,
      title: "How Cells Use Information — DNA, RNA & Proteins",
      estTime: "50 mins",
      summary: "The flow of genetic information: DNA transcription into mRNA, translation into amino acid sequences, and the biological consequences of sequence changes.",
      objectives: [
        "Compare the chemical and structural differences between DNA and RNA",
        "Trace the directional flow of genetic instructions from DNA to RNA to functional proteins",
        "Explain how triplet codons correspond to amino acid sequences during protein assembly",
        "Understand that mutations are sequence changes with varied biological consequences"
      ],
      takeaways: [
        "DNA holds the archive, RNA transcribes the message, and ribosomes translate it into proteins",
        "Triplet codons specify exact amino acid building blocks for protein folding",
        "Mutations are sequence changes whose biological consequences depend on cellular context"
      ],
      examples: [
        "Transcription of DNA template TAC-GGA into mRNA AUG-CCU",
        "Translation of mRNA codons into peptide sequences at the ribosome"
      ]
    },
    {
      id: 143,
      num: 3,
      title: "Inheritance — Traits, Alleles & Family Patterns",
      estTime: "50 mins",
      summary: "Principles of heredity, alleles, dominant and recessive relationships in simplified models, Punnett squares, and genetic probabilities.",
      objectives: [
        "Distinguish between genotype (allelic combination) and phenotype (observable characteristic)",
        "Construct and interpret monohybrid Punnett squares to calculate theoretical offspring probabilities",
        "Differentiate homozygous and heterozygous conditions in simplified Mendelian models",
        "Recognize that genetic probability describes statistical likelihood rather than an absolute guarantee"
      ],
      takeaways: [
        "Genotype represents genetic alleles while phenotype represents observable characteristics",
        "Punnett squares model theoretical probabilities across independent fertilizations",
        "Dominance describes expression in a heterozygote, not biological superiority or strength"
      ],
      examples: [
        "Monohybrid cross between heterozygous carriers (Aa x Aa) yielding 1:2:1 genotype ratio",
        "Probability calculation: 25% homozygous dominant, 50% heterozygous, 25% homozygous recessive"
      ]
    },
    {
      id: 144,
      num: 4,
      title: "Cell Division, Variation & Genetic Diversity",
      estTime: "50 mins",
      summary: "Mitosis for identical body cell replacement versus meiosis for haploid gametes, chromosomal reassortment, and the origins of genetic variation.",
      objectives: [
        "Contrast the biological purposes of mitosis (growth, repair) and meiosis (gamete formation)",
        "Understand chromosome duplication and division stages in simplified terms",
        "Explain how independent assortment and crossing over generate unique genetic combinations",
        "Appreciate the evolutionary and medical significance of human genetic diversity"
      ],
      takeaways: [
        "Mitosis produces two genetically identical diploid cells for tissue maintenance",
        "Meiosis produces four genetically diverse haploid gametes for sexual reproduction",
        "Independent assortment and homologous crossing over yield trillions of unique gamete combinations"
      ],
      examples: [
        "Mitotic chromosome duplication and separation ensuring genomic consistency across somatic tissues",
        "Meiotic crossing over in Prophase I generating novel recombinant alleles"
      ]
    },
    {
      id: 145,
      num: 5,
      title: "Genetics & Human Health — From Molecules to Conditions",
      estTime: "55 mins",
      summary: "Connecting molecular changes to clinical outcomes: single-gene conditions, polygenic health traits, multifactorial disease models, and modern medical genetics.",
      objectives: [
        "Trace the chain of causation from a DNA sequence change to an altered protein and clinical presentation",
        "Distinguish between rare single-gene conditions and common complex multifactorial health conditions",
        "Explain the interaction of genetic susceptibility with environmental and lifestyle factors",
        "Understand the principles of genetic testing, carrier screening, and non-directive counseling"
      ],
      takeaways: [
        "A single nucleotide mutation can alter protein folding, leading to clinical conditions such as Sickle Cell Anemia",
        "Most common human health traits follow multifactorial models rather than simplistic genetic determinism",
        "Genetic counseling provides non-directive probabilistic information to empower family healthcare decisions"
      ],
      examples: [
        "Sickle cell hemoglobin: Glu6Val point mutation causing polymerisation under low oxygen",
        "Multifactorial cardiovascular disease risk: polygenic background modulated by exercise and diet"
      ]
    },
    {
      id: 146,
      num: 6,
      title: "Scientific Thinking — Evidence, Heredity & the Future of Medicine",
      estTime: "55 mins",
      summary: "Empirical inquiry, hypothesis testing, randomized controlled experiments, probability and the Law of Large Numbers, and ethical genomic horizons.",
      objectives: [
        "Formulate testable scientific hypotheses and design controlled experiments with appropriate variables",
        "Distinguish between statistical correlation and biological causation, identifying confounding factors",
        "Apply the Law of Large Numbers to explain why small sample sizes deviate from Mendelian ratios",
        "Critically appraise health claims and understand precision genomic medicine and bioethics"
      ],
      takeaways: [
        "Valid scientific inquiry requires falsifiable hypotheses, isolated independent variables, and negative controls",
        "Correlation does not equal causation: confounding variables must be systematically controlled",
        "Emerging genomic technologies require stringent bioethical frameworks and evidence-based medicine"
      ],
      examples: [
        "Analyzing a controlled clinical trial: identifying independent variables, dependent variables, and controls",
        "Debunking sensationalized genetic claims using the hierarchy of scientific evidence"
      ]
    }
  ];

  // -----------------------------------------------------------------------
  // 2. RENDER MODULE 5 DETAIL OVERVIEW (With Big Module Mock Card)
  // -----------------------------------------------------------------------
  window.renderNEETM5ModuleDetail = function(state) {
    if (!state) state = window.AppState || {};
    const chapters = window.NEET_M5_CHAPTERS;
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
            <h3 style="font-size:17.5px; font-weight:850; color:#12355B; margin:0 0 10px; line-height:1.35;">
              ${ch.title}
            </h3>
            <p style="font-size:13.5px; line-height:1.6; color:#475569; margin:0 0 16px;">
              ${ch.summary}
            </p>
          </div>
          <div>
            <div style="display:flex; align-items:center; gap:8px; font-size:12px; color:#475569; margin-bottom:16px;">
              <span style="font-weight:700;">Duration:</span> ${ch.estTime}
              <span style="opacity:0.4;">•</span>
              <span style="font-weight:700;">Includes:</span> Visual Simulation & 5 MCQs
            </div>
            <button class="neet-btn-open-chapter" data-mod="5" data-seq="${ch.num}" style="width:100%; padding:10px 16px; font-size:13px; font-weight:850; border-radius:8px; border:1.5px solid #0F766E; background:${isDone ? '#F0FDFA' : '#0F766E'}; color:${isDone ? '#0F766E' : '#FFFFFF'}; cursor:pointer; box-shadow:0 4px 12px rgba(15,118,110,0.15); transition:background 0.2s ease;">
              ${isDone ? 'Review Chapter 0' + ch.num : 'Start Chapter 0' + ch.num} &rarr;
            </button>
          </div>
        </div>
      `;
    }).join("");

    // Module 5 Big Mock Milestone Assessment Card logic
    const studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 1;
    const mockStatus = (state && state.neetM5MockStatus) || (window.AppState && window.AppState.neetM5MockStatus);

    if (!mockStatus && !window._loadingNEETM5MockStatus) {
      window._loadingNEETM5MockStatus = true;
      fetch(`/api/neet/modules/5/mock/status?studentId=${studentId}`)
        .then(r => r.json())
        .then(d => {
          window._loadingNEETM5MockStatus = false;
          if (d && d.success) {
            if (state) state.neetM5MockStatus = d;
            if (window.AppState) window.AppState.neetM5MockStatus = d;
            if (typeof window.refreshNEETView === "function") window.refreshNEETView();
          }
        })
        .catch(() => { window._loadingNEETM5MockStatus = false; });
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
      statusBadgeHtml = `<span style="background:#DCFCE7; color:#166534; border:1px solid #BBF7D0; padding:4px 12px; border-radius:999px; font-size:11.5px; font-weight:850;">MODULE 5 MOCK PASSED ✓ (${bestScore}/30)</span>`;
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
      <div id="neet-m5-mock-banner-card" style="background: linear-gradient(135deg, #F0FDFA 0%, #E8F7F3 50%, #E0F2FE 100%); border: 2px solid #0F766E; border-radius: 20px; padding: 28px 32px; box-shadow: 0 10px 25px -5px rgba(15, 118, 110, 0.12); margin-top:36px;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:20px;">
          <div style="max-width:740px;">
            <div style="display:inline-flex; align-items:center; gap:8px; background:#0F766E; color:#ffffff; font-size:11.5px; font-weight:850; padding:4px 12px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:12px;">
              ${window.getNEETIcon("award", 13, 2, "#ffffff")}
              <span>NEET Foundation • Module 5 Milestone Assessment</span>
            </div>
            <h2 style="font-size:24px; font-weight:900; color:#12355B; margin:0 0 8px; line-height:1.3;">
              MODULE 5 BIG MODULE MOCK
            </h2>
            <div style="font-size:16px; font-weight:800; color:#0F766E; margin-bottom:10px;">
              Genetics, Health & Scientific Thinking
            </div>
            <p style="font-size:14px; line-height:1.6; color:#334155; margin:0 0 16px;">
              Comprehensive assessment evaluating your understanding of DNA, genes and chromosomes, the Central Dogma, Mendelian inheritance and Punnett probabilities, mitosis vs meiosis variation, genetic conditions and multifactorial health models, and empirical scientific reasoning across all 6 Module 5 chapters.
            </p>

            <!-- Topics Covered -->
            <div style="margin-bottom:16px;">
              <strong style="font-size:12.5px; color:#12355B; text-transform:uppercase; letter-spacing:0.5px; display:block; margin-bottom:8px;">Topics Assessed:</strong>
              <div style="display:flex; flex-wrap:wrap; gap:6px;">
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">DNA, Genes & Chromosomes</span>
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">DNA, RNA & Proteins</span>
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">Inheritance</span>
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">Cell Division & Variation</span>
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">Genetics & Health</span>
                <span style="background:#ffffff; border:1px solid #CBD5E1; color:#0F766E; font-size:11.5px; font-weight:750; padding:3px 10px; border-radius:6px;">Scientific Thinking</span>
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
              <span style="background:#ffffff; border:1px solid #CBD5E1; color:#16A34A; padding:5px 12px; border-radius:8px; display:inline-flex; align-items:center; gap:6px;">
                ${window.getNEETIcon("check-circle", 13, 2, "#16A34A")}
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
            <button id="btn-start-neet-m5-mock" class="neet-btn-start-mock" data-mod="5" style="background:#0F766E; color:#ffffff; border:none; border-radius:12px; padding:14px 28px; font-size:15px; font-weight:850; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 6px 18px rgba(15, 118, 110, 0.25); transition:all 0.2s ease;">
              <span>${btnText}</span>
              ${window.getNEETIcon("arrow-right", 16, 2.5, "#ffffff")}
            </button>
            ${attemptsCount > 0 && mockStatus && mockStatus.latestAttempt ? `
              <button id="btn-view-neet-m5-latest-result" class="neet-btn-view-result" data-att-id="${mockStatus.latestAttempt.id}" data-mod="5" style="background:transparent; color:#0F766E; border:1.5px solid #0F766E; border-radius:8px; padding:6px 14px; font-size:12px; font-weight:800; cursor:pointer;">
                View Latest Attempt (${mockStatus.latestAttempt.score}/30)
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    `;

    return `
      <div class="neet-module-detail animate-fade-in" id="neet-module-5-detail" style="max-width:1120px; margin:0 auto; padding:24px 16px 60px;">
        
        <!-- Navigation Header -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:12px;">
          <button class="neet-btn-back-to-modules" style="padding:8px 16px; font-size:13px; font-weight:750; border-radius:8px; border:1px solid #CBD5E1; background:#FFFFFF; color:#334155; cursor:pointer; display:flex; align-items:center; gap:6px;">
            ${window.getNEETIcon("arrow-left", 14, 2, "#0F766E")}
            <span>All NEET Foundation Modules</span>
          </button>
          <div style="display:flex; gap:10px; align-items:center;">
            <span style="font-size:12.5px; color:#64748B;">Module 5 of 8</span>
          </div>
        </div>

        <!-- Module Header Banner: Unified Medical Green & Deep Teal -->
        <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 50%, #12355B 100%); border-radius:24px; padding:36px 40px; color:#FFFFFF; box-shadow:0 12px 36px rgba(15,118,110,0.22); margin-bottom:32px;">
          <div style="display:inline-flex; align-items:center; gap:8px; padding:5px 14px; background:rgba(255,255,255,0.16); border-radius:999px; font-size:12px; font-weight:850; text-transform:uppercase; letter-spacing:0.8px; margin-bottom:14px;">
            ${window.getNEETIcon("activity", 14, 2, "#A7F3D0")}
            <span>NEET MEDICAL FOUNDATION • GRADE 9–10 PRE-MED • MODULE 05</span>
          </div>
          <h1 style="font-size:32px; font-weight:900; margin:0 0 12px; line-height:1.2; letter-spacing:-0.5px;">
            Genetics, Health & Scientific Thinking
          </h1>
          <p style="font-size:15.5px; line-height:1.65; max-width:850px; color:#E6F4F1; margin:0 0 24px;">
            Explore the molecular architecture of DNA, master the Central Dogma of molecular biology, dissect patterns of Mendelian inheritance, discover how variation arises during cell division, evaluate genetic conditions and multifactorial human health, and cultivate rigorous scientific epistemology for medical thinking.
          </p>

          <!-- Progress Bar & Metrics -->
          <div style="background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.2); border-radius:12px; padding:18px 20px; max-width:850px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; font-size:13.5px;">
              <span style="font-weight:750;">Module Completion Progress</span>
              <span style="font-weight:850;">${completedCount} of ${chapters.length} Chapters (${percent}%)</span>
            </div>
            <div style="background:rgba(255,255,255,0.2); height:10px; border-radius:999px; overflow:hidden;">
              <div style="background:#86EFAC; height:100%; width:${percent}%; border-radius:999px; transition:width 0.4s ease;"></div>
            </div>
          </div>
        </div>

        <!-- Section Title -->
        <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:20px;">
          <div>
            <span style="background:#E8F7F3; color:#0F766E; font-size:11px; font-weight:850; padding:3px 10px; border-radius:4px; text-transform:uppercase;">
              STRUCTURED CURRICULUM
            </span>
            <h2 style="font-size:24px; font-weight:850; color:#12355B; margin:4px 0 0;">
              Module 05 Chapters
            </h2>
          </div>
        </div>

        <!-- 6 Chapter Cards Grid -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:22px; margin-bottom:36px;">
          ${chapterCardsHTML}
        </div>

        <!-- MODULE 5 BIG MOCK MILESTONE ASSESSMENT CARD -->
        ${mockBannerHTML}

      </div>
    `;
  };

  // -----------------------------------------------------------------------
  // 3. RENDER MODULE 5 CHAPTER VIEW
  // -----------------------------------------------------------------------
  window.renderNEETM5ChapterView = function(state, chSeq = 1) {
    const seq = parseInt(chSeq, 10) || 1;
    const chapters = window.NEET_M5_CHAPTERS;
    const chMeta = chapters.find(c => c.num === seq) || chapters[0];

    const completedSet = new Set((state.neetCompletedChapters || []).map(id => Number(id)));
    const isCompleted = completedSet.has(chMeta.id) || (state.neetCompletedChapterNums && state.neetCompletedChapterNums.includes(seq));

    let html = "";
    if (seq === 1 && typeof window.renderNEETM5Chapter1 === "function") {
      html = window.renderNEETM5Chapter1(state, chMeta, isCompleted, true);
    } else if (seq === 2 && typeof window.renderNEETM5Chapter2 === "function") {
      html = window.renderNEETM5Chapter2(state, chMeta, isCompleted, true);
    } else if (seq === 3 && typeof window.renderNEETM5Chapter3 === "function") {
      html = window.renderNEETM5Chapter3(state, chMeta, isCompleted, true);
    } else if (seq === 4 && typeof window.renderNEETM5Chapter4 === "function") {
      html = window.renderNEETM5Chapter4(state, chMeta, isCompleted, true);
    } else if (seq === 5 && typeof window.renderNEETM5Chapter5 === "function") {
      html = window.renderNEETM5Chapter5(state, chMeta, isCompleted, true);
    } else if (seq === 6 && typeof window.renderNEETM5Chapter6 === "function") {
      html = window.renderNEETM5Chapter6(state, chMeta, isCompleted, true);
    } else {
      html = `<div style="padding:40px; text-align:center;">Chapter ${seq} not found.</div>`;
    }

    // Schedule visualizer and quiz state initialization after DOM render
    setTimeout(() => {
      initChapterVisuals(seq);
      loadM5QuizState(seq);
    }, 50);

    return `
      <div class="neet-m5-chapter-wrapper" style="min-height:100vh; background:#F8FAFC; padding-bottom:80px;">
        ${html}
      </div>
    `;
  };

  // -----------------------------------------------------------------------
  // 4. RENDER MODULE 5 BIG MOCK EXAM VIEW (30 Questions, 40-minute timer)
  // -----------------------------------------------------------------------
  window.renderNEETM5MockExamHTML = function(state, modSeq = 5) {
    if (!state) state = window.AppState || {};
    const mock = state.activeNEETMock || (window.AppState && window.AppState.activeNEETMock);
    if (!mock || !mock.questions || mock.questions.length === 0) {
      return `
        <div style="padding:60px 20px; text-align:center; max-width:600px; margin:0 auto;">
          <div class="spinner color-primary" style="margin:0 auto 16px;"></div>
          <h3 style="font-size:18px; font-weight:800; color:#12355B;">Loading Module 5 Big Mock...</h3>
          <p style="color:#64748B; font-size:14px;">Preparing 30 foundational questions on Genetics, Health & Scientific Thinking and server timer.</p>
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

    // Module 5 Exact 6 Chapter Names
    const chNames = [
      "The Blueprint of Life — DNA, Genes & Chromosomes",
      "How Cells Use Information — DNA, RNA & Proteins",
      "Inheritance — Traits, Alleles & Family Patterns",
      "Cell Division, Variation & Genetic Diversity",
      "Genetics & Human Health — From Molecules to Conditions",
      "Scientific Thinking — Evidence, Heredity & the Future of Medicine"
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
             data-qnum="${qNum}" 
             data-opt="${opt.key}"
             style="border:${cardBorder}; background:${cardBg}; border-radius:12px; padding:14px 18px; margin-bottom:10px; cursor:pointer; display:flex; align-items:center; gap:14px; transition:all 0.15s ease;">
          <div style="width:28px; height:28px; border-radius:50%; background:${badgeBg}; color:${badgeColor}; display:flex; align-items:center; justify-content:center; font-weight:850; font-size:13px; flex-shrink:0; pointer-events:none;">
            ${opt.key}
          </div>
          <div style="font-size:14.5px; color:#1E293B; line-height:1.55; flex:1; pointer-events:none;">
            ${opt.text}
          </div>
        </div>
      `;
    }).join("");

    // Submit confirmation modal
    let confirmModalHTML = "";
    if (mock.showSubmitConfirm) {
      confirmModalHTML = `
        <div class="neet-mock-modal-overlay" style="position:fixed; inset:0; background:rgba(18,53,91,0.6); backdrop-filter:blur(3px); z-index:99999; display:flex; align-items:center; justify-content:center; padding:20px;">
          <div class="neet-mock-modal-card animate-scale-up" style="background:#ffffff; border-radius:20px; max-width:480px; width:100%; padding:32px; box-shadow:0 20px 40px rgba(0,0,0,0.2); text-align:center;">
            <div style="width:54px; height:54px; border-radius:50%; background:#F0FDFA; color:#0F766E; display:flex; align-items:center; justify-content:center; margin:0 auto 16px;">
              ${window.getNEETIcon("award", 28, 2, "#0F766E")}
            </div>
            <h3 style="font-size:20px; font-weight:900; color:#12355B; margin:0 0 10px;">
              Submit Module 5 Big Mock?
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
              GENETICS, HEALTH & SCIENTIFIC THINKING • MODULE 5 BIG MOCK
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
  // 5. RENDER MODULE 5 BIG MOCK RESULT DASHBOARD
  // -----------------------------------------------------------------------
  window.renderNEETM5MockResultHTML = function(state, modSeq = 5) {
    if (!state) state = window.AppState || {};
    const res = state.neetMockResult || (window.AppState && window.AppState.neetMockResult);
    if (!res) {
      return `
        <div style="padding:60px 20px; text-align:center; max-width:600px; margin:0 auto;">
          <p style="color:#64748B;">No mock test result found for Module 5.</p>
          <button id="btn-back-to-module5-from-result" class="neet-btn-back-module" data-mod="5" style="background:#0F766E; color:#ffffff; border:none; padding:10px 20px; border-radius:8px; font-weight:800; cursor:pointer;">
            ← Return to Module 5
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
          <button id="btn-back-to-module5-from-result" style="background:none; border:none; padding:0; color:#0F766E; cursor:pointer; font-weight:800; display:inline-flex; align-items:center; gap:4px;">
            ${window.getNEETIcon("arrow-left", 14, 2, "#0F766E")}
            <span>Back to Module 5 Overview</span>
          </button>
        </div>

        <!-- HERO SCORE CARD -->
        <div style="background:linear-gradient(135deg, #0F766E 0%, #115E59 50%, #12355B 100%); border-radius:24px; padding:36px 40px; color:#ffffff; box-shadow:0 12px 36px rgba(15,118,110,0.22); margin-bottom:32px;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:24px;">
            <div>
              <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.16); padding:4px 12px; border-radius:999px; font-size:11.5px; font-weight:850; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:12px;">
                ${window.getNEETIcon("award", 13, 2, "#ffffff")}
                <span>Module 5 Milestone Result</span>
              </div>
              <h1 style="font-size:32px; font-weight:900; margin:0 0 6px; line-height:1.2;">
                ${isPass ? "Congratulations! Milestone Passed" : "Assessment Complete • Keep Practicing"}
              </h1>
              <div style="font-size:15px; color:#E6F4F1; max-width:650px; line-height:1.6;">
                ${isPass 
                  ? "You have demonstrated strong foundational mastery across Genetics, Health & Scientific Thinking. Excellent preparation for clinical genetics and NEET reasoning!"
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

          <button id="btn-back-to-module5-from-result-bottom" style="background:transparent; color:#64748B; border:1px solid #CBD5E1; border-radius:10px; padding:12px 18px; font-size:13px; font-weight:750; cursor:pointer;">
            Return to Module 5
          </button>
        </div>

        <!-- TWO COLUMN ANALYTICS: CHAPTER BREAKDOWN + RECOMMENDATIONS -->
        <div style="display:grid; grid-template-columns: 1.2fr 1fr; gap:24px; margin-bottom:36px;">
          <!-- Chapter Performance -->
          <div style="background:#ffffff; border:1.5px solid #CBD5E1; border-radius:18px; padding:24px 28px; box-shadow:0 4px 14px rgba(18,53,91,0.04);">
            <h3 style="font-size:17px; font-weight:850; color:#12355B; margin:0 0 16px;">
              Performance by Chapter (Module 5)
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
                Skipped (${unansweredCount})
              </button>
            </div>
          </div>

          <!-- Cards List -->
          <div>
            ${reviewCardsHTML}
          </div>
        </div>

      </div>
    `;
  };

  // -----------------------------------------------------------------------
  // 6. CHAPTER VISUALIZERS SCHEDULER
  // -----------------------------------------------------------------------
  function initChapterVisuals(seq) {
    if (typeof window.cancelNEETM5Anims === "function") {
      window.cancelNEETM5Anims();
    }

    if (seq === 1) {
      if (typeof window.initNEETM5DnaExplorer === "function") {
        window.initNEETM5DnaExplorer("canvas-dna-helix-3d", "dna-component-info-panel");
      }
      if (typeof window.initNEETM5BasePairingBuilder === "function") {
        window.initNEETM5BasePairingBuilder("neet-m5-ch1-basepair-lab");
      }
    } else if (seq === 2) {
      if (typeof window.initNEETM5InfoFlowVisualizer === "function") {
        window.initNEETM5InfoFlowVisualizer("canvas-info-flow", "info-flow-step-panel");
      }
    } else if (seq === 3) {
      if (typeof window.initNEETM5PunnettSquare === "function") {
        window.initNEETM5PunnettSquare("neet-m5-ch3-punnett-lab");
      }
    } else if (seq === 4) {
      if (typeof window.initNEETM5MitosisVisualizer === "function") {
        window.initNEETM5MitosisVisualizer("canvas-mitosis-3d", "mitosis-stage-label-panel");
      }
    } else if (seq === 5) {
      if (typeof window.initNEETM5HealthModel === "function") {
        window.initNEETM5HealthModel("m5-multifactorial-sim-container");
      }
    } else if (seq === 6) {
      if (typeof window.initNEETM5ProbabilitySimulator === "function") {
        window.initNEETM5ProbabilitySimulator("m5-prob-sim-container");
      }
    }
  }

  // -----------------------------------------------------------------------
  // 7. GLOBAL ROUTING & MOCK WRAPPERS
  // -----------------------------------------------------------------------
  const origRenderDetail = window.renderNEETModuleDetail;
  window.renderNEETModuleDetail = function(state, modSeq = 1) {
    const curMod = (state && state.neetActiveModuleSeq) || (window.AppState && window.AppState.neetActiveModuleSeq) || modSeq;
    if (curMod === 5) {
      return window.renderNEETM5ModuleDetail(state);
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
    if (curMod === 5) {
      return window.renderNEETM5ChapterView(state, curCh);
    }
    if (typeof origRenderChapter === "function") {
      return origRenderChapter(state, modSeq, chSeq);
    }
    return "";
  };

  const origRenderExam = window.renderNEETMockExamHTML;
  window.renderNEETMockExamHTML = function(state, modSeq = 1) {
    const curMod = (state && state.neetActiveModuleSeq) || (window.AppState && window.AppState.neetActiveModuleSeq) || (state && state.activeNEETMock && state.activeNEETMock.moduleId) || modSeq;
    if (curMod === 5) {
      return window.renderNEETM5MockExamHTML(state, 5);
    }
    return origRenderExam ? origRenderExam(state, modSeq) : "";
  };

  const origRenderResult = window.renderNEETMockResultHTML;
  window.renderNEETMockResultHTML = function(state, modSeq = 1) {
    const curMod = (state && state.neetActiveModuleSeq) || (window.AppState && window.AppState.neetActiveModuleSeq) || (state && state.neetMockResult && state.neetMockResult.moduleId) || modSeq;
    if (curMod === 5) {
      return window.renderNEETM5MockResultHTML(state, 5);
    }
    return origRenderResult ? origRenderResult(state, modSeq) : "";
  };

  // -----------------------------------------------------------------------
  // 8. QUIZ SUBMISSION & RETRIEVAL LOGIC (SERVER VALIDATED)
  // -----------------------------------------------------------------------
  function safeRefreshM5() {
    if (typeof window.refreshNEETView === "function") {
      window.refreshNEETView();
    } else if (typeof window.switchView === "function") {
      window.switchView("neet");
    } else if (typeof window.renderApp === "function") {
      window.renderApp();
    }
  }

  async function submitM5Quiz(chSeq) {
    const studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 1;
    const keyPrefix = `m5_ch${chSeq}_q`;
    const answers = {};

    for (let i = 1; i <= 5; i++) {
      const qid = `${keyPrefix}${i}`;
      const checked = document.querySelector(`input[name="${qid}"]:checked`);
      if (checked) {
        answers[qid] = checked.value;
      }
    }

    if (Object.keys(answers).length < 5) {
      alert("Please answer all 5 questions before submitting your Chapter " + chSeq + " quiz.");
      return;
    }

    try {
      const resp = await fetch(`/api/neet/modules/5/chapters/${chSeq}/quiz`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId, answers })
      });
      const data = await resp.json();
      if (data.success) {
        displayM5QuizResults(chSeq, data.results, data.score, data.status);
        if (data.status === 'COMPLETED' || data.score >= 20) {
          if (!window.AppState) window.AppState = {};
          if (!window.AppState.neetCompletedChapters) window.AppState.neetCompletedChapters = [];
          if (data.chapterId && !window.AppState.neetCompletedChapters.includes(data.chapterId)) {
            window.AppState.neetCompletedChapters.push(data.chapterId);
          }
          if (!window.AppState.neetCompletedChapterNums) window.AppState.neetCompletedChapterNums = [];
          if (!window.AppState.neetCompletedChapterNums.includes(chSeq)) {
            window.AppState.neetCompletedChapterNums.push(chSeq);
          }
        }
      } else {
        alert("Quiz evaluation error: " + (data.error || "Unknown"));
      }
    } catch (err) {
      console.error("Quiz submission error:", err);
      alert("Network error submitting quiz. Please check server connection.");
    }
  }

  function displayM5QuizResults(chSeq, results, score, status) {
    Object.keys(results).forEach(qid => {
      const res = results[qid];
      const fbBox = document.getElementById(`${qid}_feedback`);
      if (!fbBox) return;

      fbBox.style.display = "block";
      if (res.isCorrect) {
        fbBox.style.background = "#F0FDF4";
        fbBox.style.border = "1.5px solid #86EFAC";
        fbBox.style.borderRadius = "8px";
        fbBox.style.padding = "10px 14px";
        fbBox.style.color = "#15803D";
        fbBox.innerHTML = `<strong>Correct ✓:</strong> Option (${res.correct}) is correct. ${res.rationale}`;
      } else {
        fbBox.style.background = "#FEF2F2";
        fbBox.style.border = "1.5px solid #FECACA";
        fbBox.style.borderRadius = "8px";
        fbBox.style.padding = "10px 14px";
        fbBox.style.color = "#991B1B";
        fbBox.innerHTML = `<strong>Incorrect:</strong> Correct answer is (${res.correct}). ${res.rationale}`;
      }
    });

    const submitBtn = document.getElementById(`btn-submit-m5-ch${chSeq}-quiz`);
    if (submitBtn) {
      submitBtn.style.background = score >= 20 ? "#16A34A" : "#D97706";
      submitBtn.textContent = `Score: ${score} / 25 — ${score >= 20 ? 'Passed (Completed)' : 'Review & Try Again'}`;
    }
  }

  async function loadM5QuizState(chSeq) {
    const studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 1;
    try {
      const resp = await fetch(`/api/neet/modules/5/chapters/${chSeq}/quiz-state?studentId=${studentId}`);
      const data = await resp.json();
      if (data.success && data.hasAttempt && data.metadata && data.metadata.answers) {
        const answers = data.metadata.answers;
        Object.keys(answers).forEach(qid => {
          const val = answers[qid];
          const radio = document.querySelector(`input[name="${qid}"][value="${val}"]`);
          if (radio) {
            radio.checked = true;
            const optCard = radio.closest(".m5-quiz-opt");
            if (optCard) {
              optCard.style.background = "#F0FDFA";
              optCard.style.borderColor = "#0F766E";
            }
          }
        });
        if (data.metadata.results) {
          displayM5QuizResults(chSeq, data.metadata.results, data.score, data.status);
        }
      }
    } catch (e) {
      console.warn("Could not load saved quiz state:", e);
    }
  }

  // -----------------------------------------------------------------------
  // 9. EVENT DELEGATION FOR MODULE 5 & BIG MOCK
  // -----------------------------------------------------------------------
  document.addEventListener("click", function(e) {
    // A. Open Chapter Button Click
    const openChBtn = e.target.closest(".neet-btn-open-chapter");
    if (openChBtn) {
      const mod = openChBtn.getAttribute("data-mod");
      if (mod === "5") {
        e.preventDefault();
        e.stopImmediatePropagation();
        const seq = parseInt(openChBtn.getAttribute("data-seq"), 10) || 1;
        if (window.AppState) {
          window.AppState.activeView = "neet";
          window.AppState.neetView = "chapter";
          window.AppState.neetViewMode = "chapter";
          window.AppState.neetActiveModuleSeq = 5;
          window.AppState.neetActiveChapterSeq = seq;
          window.AppState.neetActiveChapterNum = seq;
        }
        safeRefreshM5();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }

    // B. Back to Module 5 Overview
    const backModBtn = e.target.closest('.neet-btn-back-module[data-mod="5"], .neet-btn-back-to-module[data-mod="5"]');
    if (backModBtn) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (typeof window.cancelNEETM5Anims === "function") {
        window.cancelNEETM5Anims();
      }
      if (window.AppState) {
        window.AppState.activeView = "neet";
        window.AppState.neetView = "module_detail";
        window.AppState.neetViewMode = "module_detail";
        window.AppState.neetActiveModuleSeq = 5;
      }
      safeRefreshM5();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // C. Back to All Modules from Module 5
    const backAllModulesBtn = e.target.closest(".neet-btn-back-to-modules");
    if (backAllModulesBtn) {
      const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || 5;
      if (curMod === 5) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (typeof window.cancelNEETM5Anims === "function") {
          window.cancelNEETM5Anims();
        }
        if (window.AppState) {
          window.AppState.activeView = "neet";
          window.AppState.neetView = "modules";
          window.AppState.neetViewMode = "modules";
        }
        safeRefreshM5();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }

    // D. Start or Resume Module 5 Big Mock
    const startM5MockBtn = e.target.closest("#btn-start-neet-m5-mock, .neet-btn-start-mock[data-mod='5']");
    if (startM5MockBtn) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      if (window.AppState) {
        window.AppState.neetActiveModuleSeq = 5;
      }
      if (typeof window.startNEETModuleMock === "function") {
        window.startNEETModuleMock(5);
      }
      return;
    }

    // E. View Module 5 Past Attempt Result
    const viewM5ResultBtn = e.target.closest("#btn-view-neet-m5-latest-result, .neet-btn-view-result[data-mod='5']");
    if (viewM5ResultBtn) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const attId = parseInt(viewM5ResultBtn.getAttribute("data-att-id"), 10);
      if (attId && typeof window.loadNEETMockAttemptReview === "function") {
        if (window.AppState) window.AppState.neetActiveModuleSeq = 5;
        window.loadNEETMockAttemptReview(attId, 5);
      }
      return;
    }

    // F. Back to Module 5 from Result Screen
    const backToM5ResultBtn = e.target.closest("#btn-back-to-module5-from-result, #btn-back-to-module5-from-result-bottom");
    if (backToM5ResultBtn) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      if (window.AppState) {
        window.AppState.neetViewMode = "module_detail";
        window.AppState.neetActiveModuleSeq = 5;
      }
      safeRefreshM5();
      return;
    }

    // G. Retry Big Mock Button (from Result Screen)
    const retryMockBtn = e.target.closest("#btn-result-retry-neet-mock");
    if (retryMockBtn) {
      const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || 5;
      if (curMod === 5) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (typeof window.startNEETModuleMock === "function") {
          window.startNEETModuleMock(5, true);
        }
        return;
      }
    }

    // H. Scroll to Reviews Button (from Result Screen)
    const scrollReviewsBtn = e.target.closest("#btn-scroll-to-reviews");
    if (scrollReviewsBtn) {
      e.preventDefault();
      e.stopImmediatePropagation();
      const el = document.getElementById("neet-mock-reviews-anchor");
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    // I. Review Filter Buttons (from Result Screen)
    const filterBtn = e.target.closest(".neet-review-filter-btn");
    if (filterBtn) {
      const curMod = (window.AppState && window.AppState.neetActiveModuleSeq) || 5;
      if (curMod === 5) {
        e.preventDefault();
        e.stopImmediatePropagation();
        const filterVal = filterBtn.getAttribute("data-review-filter") || "all";
        if (window.AppState) window.AppState.neetMockReviewFilter = filterVal;
        safeRefreshM5();
        return;
      }
    }

    // J. Interactive Radio Card Selection in Quiz
    const quizOptCard = e.target.closest(".m5-quiz-opt");
    if (quizOptCard) {
      const radio = quizOptCard.querySelector('input[type="radio"]');
      if (radio) {
        radio.checked = true;
        const name = radio.getAttribute("name");
        if (name) {
          document.querySelectorAll(`input[name="${name}"]`).forEach(r => {
            const card = r.closest(".m5-quiz-opt");
            if (card) {
              card.style.background = "#FFFFFF";
              card.style.borderColor = "#CBD5E1";
            }
          });
          quizOptCard.style.background = "#F0FDFA";
          quizOptCard.style.borderColor = "#0F766E";
        }
      }
    }

    // K. Submit Chapter Quiz Click (Handles class and id patterns across all chapters)
    const submitQuizBtn = e.target.closest(".btn-submit-m5-quiz, [id^='btn-submit-m5-ch']");
    if (submitQuizBtn) {
      e.preventDefault();
      e.stopImmediatePropagation();
      let chSeq = parseInt(submitQuizBtn.getAttribute("data-ch"), 10);
      if (!chSeq && submitQuizBtn.id) {
        const m = submitQuizBtn.id.match(/btn-submit-m5-ch(\d+)/);
        if (m) chSeq = parseInt(m[1], 10);
      }
      chSeq = chSeq || 1;
      submitM5Quiz(chSeq);
      return;
    }

    // L. Complete Chapter Button (Handles class and id patterns across all chapters)
    const completeBtn = e.target.closest(".btn-complete-neet-m5-ch, [id^='btn-complete-neet-m5-ch']");
    if (completeBtn) {
      e.preventDefault();
      e.stopImmediatePropagation();
      let chSeq = parseInt(completeBtn.getAttribute("data-ch"), 10);
      if (!chSeq && completeBtn.id) {
        const m = completeBtn.id.match(/btn-complete-neet-m5-ch(\d+)/);
        if (m) chSeq = parseInt(m[1], 10);
      }
      chSeq = chSeq || 1;
      const chapterId = parseInt(completeBtn.getAttribute("data-id"), 10) || (140 + chSeq);
      const studentId = (window.AppState && window.AppState.user && (window.AppState.user.id || window.AppState.user.rollNumber)) || 1;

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
          completeBtn.innerHTML = `✓ Chapter 0${chSeq} Verified & Completed!`;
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
          // If next chapter exists, route to next chapter after 800ms
          setTimeout(() => {
            if (chSeq < 6) {
              if (window.AppState) {
                window.AppState.neetActiveChapterSeq = chSeq + 1;
                window.AppState.neetActiveChapterNum = chSeq + 1;
              }
              safeRefreshM5();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              // Module complete! Route back to module 5 detail overview
              if (window.AppState) {
                window.AppState.neetViewMode = "module_detail";
                window.AppState.neetActiveModuleSeq = 5;
              }
              safeRefreshM5();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }, 800);
        } else {
          alert(res.error || "Could not complete chapter.");
        }
      })
      .catch(err => {
        console.error("Error completing chapter:", err);
      });
      return;
    }

    // M. Chapter 1: DNA Explorer Controls
    if (e.target && e.target.id === "btn-dna-play") {
      if (typeof window.setNEETM5DnaPlay === "function") window.setNEETM5DnaPlay();
      e.target.style.background = "#0F766E";
      const p = document.getElementById("btn-dna-pause");
      if (p) {
        p.style.background = "#F8FAFC";
        p.style.color = "#334155";
      }
    }
    if (e.target && e.target.id === "btn-dna-pause") {
      if (typeof window.setNEETM5DnaPause === "function") window.setNEETM5DnaPause();
      e.target.style.background = "#0F766E";
      e.target.style.color = "#FFFFFF";
      const pl = document.getElementById("btn-dna-play");
      if (pl) {
        pl.style.background = "#F8FAFC";
        pl.style.color = "#334155";
      }
    }
    if (e.target && e.target.id === "btn-dna-zoom-in") {
      if (typeof window.setNEETM5DnaZoom === "function") window.setNEETM5DnaZoom(0.15);
    }
    if (e.target && e.target.id === "btn-dna-zoom-out") {
      if (typeof window.setNEETM5DnaZoom === "function") window.setNEETM5DnaZoom(-0.15);
    }
    if (e.target && e.target.id === "btn-dna-reset") {
      if (typeof window.setNEETM5DnaReset === "function") window.setNEETM5DnaReset();
    }
    const dnaPartBtn = e.target.closest(".btn-dna-part");
    if (dnaPartBtn) {
      const part = dnaPartBtn.getAttribute("data-part");
      if (part && typeof window.selectNEETM5DnaComponent === "function") {
        window.selectNEETM5DnaComponent(part);
        document.querySelectorAll(".btn-dna-part").forEach(b => {
          b.style.background = "#F8FAFC";
          b.style.color = "#12355B";
          b.style.borderColor = "#CBD5E1";
        });
        dnaPartBtn.style.background = "#0F766E";
        dnaPartBtn.style.color = "#FFFFFF";
        dnaPartBtn.style.borderColor = "#0F766E";
      }
    }

    // N. Chapter 2: Information Flow Step Controls
    for (let s = 1; s <= 4; s++) {
      if (e.target && e.target.id === `btn-flow-step-${s}`) {
        if (typeof window.setNEETM5InfoFlowStep === "function") {
          window.setNEETM5InfoFlowStep(s);
          for (let k = 1; k <= 4; k++) {
            const b = document.getElementById(`btn-flow-step-${k}`);
            if (b) {
              if (k === s) {
                b.style.background = "#0F766E";
                b.style.color = "#FFFFFF";
                b.style.border = "none";
              } else {
                b.style.background = "#F8FAFC";
                b.style.color = "#334155";
                b.style.border = "1px solid #CBD5E1";
              }
            }
          }
        }
      }
    }

    // O. Chapter 4: Mitosis Stage Controls
    for (let st = 1; st <= 5; st++) {
      if (e.target && e.target.id === `btn-mit-step-${st}`) {
        if (typeof window.setNEETM5MitosisStage === "function") {
          window.setNEETM5MitosisStage(st);
          for (let k = 1; k <= 5; k++) {
            const b = document.getElementById(`btn-mit-step-${k}`);
            if (b) {
              if (k === st) {
                b.style.background = "#0F766E";
                b.style.color = "#FFFFFF";
                b.style.border = "none";
              } else {
                b.style.background = "#F8FAFC";
                b.style.color = "#334155";
                b.style.border = "1px solid #CBD5E1";
              }
            }
          }
        }
      }
    }

    // P. Progressive Hint Reveals Across All Chapters
    // Chapter 1 Hints
    if (e.target && e.target.id === "btn-m5-ch1-hint1") {
      const p = document.getElementById("m5-ch1-hint-panel");
      if (p) {
        p.style.display = "block";
        p.innerHTML = "<strong>Hint 1:</strong> Recall Chargaff's Law for double-stranded DNA: %A = %T and %G = %C. The sum of all four bases is always 100% (%A + %T + %G + %C = 100%).";
      }
    }
    if (e.target && e.target.id === "btn-m5-ch1-hint2") {
      const p = document.getElementById("m5-ch1-hint-panel");
      if (p) {
        p.style.display = "block";
        p.innerHTML = "<strong>Hint 2:</strong> Since Adenine (A) = 28%, then Thymine (T) must also equal 28%. Therefore, A + T = 56%. The remaining percentage (100% - 56% = 44%) must be shared equally between Guanine (G) and Cytosine (C).";
      }
    }
    if (e.target && e.target.id === "btn-m5-ch1-hint-sol") {
      const p = document.getElementById("m5-ch1-hint-panel");
      if (p) {
        p.style.display = "block";
        p.innerHTML = "<strong>Complete Solution:</strong> %G + %C = 100% - (28% + 28%) = 44%. Since %G = %C in double-stranded DNA, %C = 44% / 2 = <strong>22%</strong>. Exactly 22% of the nitrogenous bases in this liver cell DNA sample are Cytosine.";
      }
    }

    // Chapter 2 Hints
    if (e.target && e.target.id === "btn-m5-ch2-hint1") {
      const p = document.getElementById("m5-ch2-hint-panel");
      if (p) {
        p.style.display = "block";
        p.innerHTML = "<strong>Hint 1:</strong> Each amino acid is specified by a triplet codon consisting of 3 contiguous mRNA nucleotides. First divide total nucleotides by 3.";
      }
    }
    if (e.target && e.target.id === "btn-m5-ch2-hint2") {
      const p = document.getElementById("m5-ch2-hint-panel");
      if (p) {
        p.style.display = "block";
        p.innerHTML = "<strong>Hint 2:</strong> The problem specifies that the 450 nucleotides run from the start codon through the termination codon inclusive. Remember that stop codons (UAA, UAG, UGA) signal release factors and do NOT encode an amino acid.";
      }
    }
    if (e.target && e.target.id === "btn-m5-ch2-hint-sol") {
      const p = document.getElementById("m5-ch2-hint-panel");
      if (p) {
        p.style.display = "block";
        p.innerHTML = "<strong>Complete Solution:</strong> Total codons = 450 / 3 = 150 codons. The final codon is a stop codon that halts translation without adding an amino acid. Therefore, total amino acids = 150 - 1 = <strong>149 amino acids</strong> in the finished functional polypeptide.";
      }
    }

    // Chapter 3 Hints
    if (e.target && e.target.id === "btn-m5-ch3-hint1") {
      const p = document.getElementById("m5-ch3-hint-panel");
      if (p) {
        p.style.display = "block";
        p.innerHTML = "<strong>Hint 1:</strong> Blue eye color is recessive (bb). For the child to have blue eyes, the child must have inherited a recessive 'b' allele from BOTH biological parents.";
      }
    }
    if (e.target && e.target.id === "btn-m5-ch3-hint2") {
      const p = document.getElementById("m5-ch3-hint-panel");
      if (p) {
        p.style.display = "block";
        p.innerHTML = "<strong>Hint 2:</strong> Both parents display the dominant brown-eyed phenotype, meaning each must possess at least one dominant 'B' allele. However, each passed a 'b' allele to their blue-eyed offspring.";
      }
    }
    if (e.target && e.target.id === "btn-m5-ch3-hint-sol") {
      const p = document.getElementById("m5-ch3-hint-panel");
      if (p) {
        p.style.display = "block";
        p.innerHTML = "<strong>Complete Solution:</strong> Since the child is homozygous recessive (bb), both parents must be carriers of the recessive allele. Because both parents display brown eyes, both must possess a dominant B allele. Therefore, both parents must be heterozygous carriers: <strong>Bb and Bb</strong>.";
      }
    }

    // Chapter 4 Hints
    if (e.target && e.target.id === "btn-m5-ch4-hint1") {
      const p = document.getElementById("m5-ch4-hint-panel");
      if (p) {
        p.style.display = "block";
        p.innerHTML = "<strong>Hint 1:</strong> Meiosis comprises two successive nuclear divisions: Meiosis I (homologous chromosome reduction) and Meiosis II (sister chromatid disjunction), yielding 4 daughter cells from 1 precursor.";
      }
    }
    if (e.target && e.target.id === "btn-m5-ch4-hint2") {
      const p = document.getElementById("m5-ch4-hint-panel");
      if (p) {
        p.style.display = "block";
        p.innerHTML = "<strong>Hint 2:</strong> Meiosis is a reduction division that halves the chromosome number from diploid (2n) to haploid (n).";
      }
    }
    if (e.target && e.target.id === "btn-m5-ch4-hint-sol") {
      const p = document.getElementById("m5-ch4-hint-panel");
      if (p) {
        p.style.display = "block";
        p.innerHTML = "<strong>Complete Solution:</strong> One primary spermatocyte yields exactly <strong>4 spermatozoa</strong>. The diploid chromosome number 2n = 36 is halved to the haploid state n = 36 / 2 = <strong>18 chromosomes</strong> per mature sperm cell.";
      }
    }

    // Chapter 5 Hints
    if (e.target && (e.target.id === "btn-m5-c5-hint-1" || e.target.id === "btn-m5-ch5-hint1")) {
      const p = document.getElementById("m5-c5-hint-display") || document.getElementById("m5-ch5-hint-panel");
      if (p) {
        p.style.display = "block";
        p.innerHTML = "<strong>Hint 1 (Paternal Carrier Risk):</strong> The father is drawn from a population where 1 in 25 people are carriers. His probability of being an asymptomatic carrier (Aa) is therefore exactly 1/25 (4%).";
      }
    }
    if (e.target && (e.target.id === "btn-m5-c5-hint-2" || e.target.id === "btn-m5-ch5-hint2")) {
      const p = document.getElementById("m5-c5-hint-display") || document.getElementById("m5-ch5-hint-panel");
      if (p) {
        p.style.display = "block";
        p.innerHTML = "<strong>Hint 2 (Transmission Probability):</strong> If BOTH parents are carriers (Aa x Aa), the Mendelian probability of having an affected homozygous recessive (aa) child is 1/4 (25%).";
      }
    }
    if (e.target && (e.target.id === "btn-m5-c5-hint-3" || e.target.id === "btn-m5-ch5-hint-sol")) {
      const p = document.getElementById("m5-c5-hint-display") || document.getElementById("m5-ch5-hint-panel");
      if (p) {
        p.style.display = "block";
        p.innerHTML = "<strong>Complete Solution:</strong> Probability = P(Mother is carrier) x P(Father is carrier) x P(Both transmit recessive allele) = 1.0 x (1/25) x (1/4) = <strong>1/100 (1%)</strong>. There is a 1% chance the child will be affected with the disorder.";
      }
    }

    // Chapter 6 Hints
    if (e.target && (e.target.id === "btn-m5-c6-hint-1" || e.target.id === "btn-m5-ch6-hint1")) {
      const p = document.getElementById("m5-c6-hint-display") || document.getElementById("m5-ch6-hint-panel");
      if (p) {
        p.style.display = "block";
        p.innerHTML = "<strong>Hint 1:</strong> The Hawthorne effect occurs when patients improve merely because they know they are being monitored in a medical trial. Without an identical placebo control arm, this cannot be distinguished from drug action.";
      }
    }
    if (e.target && (e.target.id === "btn-m5-c6-hint-2" || e.target.id === "btn-m5-ch6-hint2")) {
      const p = document.getElementById("m5-c6-hint-display") || document.getElementById("m5-ch6-hint-panel");
      if (p) {
        p.style.display = "block";
        p.innerHTML = "<strong>Hint 2:</strong> 'Regression to the mean' is a known statistical phenomenon where extreme initial test values tend to naturally drift back toward baseline averages upon repeat testing over time.";
      }
    }
    if (e.target && (e.target.id === "btn-m5-c6-hint-3" || e.target.id === "btn-m5-ch6-hint-sol")) {
      const p = document.getElementById("m5-c6-hint-display") || document.getElementById("m5-ch6-hint-panel");
      if (p) {
        p.style.display = "block";
        p.innerHTML = "<strong>Scientific Verdict:</strong> The trial is critically uninformative without a randomized, double-blind placebo control group. The 15% reduction could stem entirely from the placebo response, dietary adherence, or natural disease fluctuation.";
      }
    }

    // Q. Chapter 5 Fact Check Buttons
    if (e.target && e.target.id === "btn-m5-c5-fact-true") {
      const fb = document.getElementById("m5-c5-fact-feedback");
      if (fb) {
        fb.style.display = "block";
        fb.style.background = "#FEF2F2";
        fb.style.color = "#991B1B";
        fb.style.border = "1.5px solid #FECACA";
        fb.style.borderRadius = "8px";
        fb.style.padding = "10px 14px";
        fb.innerHTML = "<strong>Incorrect:</strong> Type 2 Diabetes is a complex multifactorial condition, not a deterministic monogenic disease. Having susceptibility variants raises risk, but proactive lifestyle and nutrition prevent disease onset in the majority of individuals.";
      }
    }
    if (e.target && e.target.id === "btn-m5-c5-fact-false") {
      const fb = document.getElementById("m5-c5-fact-feedback");
      if (fb) {
        fb.style.display = "block";
        fb.style.background = "#F0FDF4";
        fb.style.color = "#15803D";
        fb.style.border = "1.5px solid #86EFAC";
        fb.style.borderRadius = "8px";
        fb.style.padding = "10px 14px";
        fb.innerHTML = "<strong>Correct!</strong> The statement is scientifically false. Multifactorial conditions follow liability threshold models where diet, physical activity, and environment modulate genetic predisposition. No test can deterministically guarantee diabetes.";
      }
    }

    // R. Chapter 6 Challenge 1 Classifier
    const ch6Chal1Btn = e.target.closest(".m5-ch6-chal1-btn");
    if (ch6Chal1Btn) {
      const t = ch6Chal1Btn.getAttribute("data-type");
      const disp = document.getElementById("m5-ch6-chal1-display");
      if (disp) {
        disp.style.display = "block";
        disp.style.background = "#F0FDFA";
        disp.style.border = "1.5px solid #99F6E4";
        disp.style.borderRadius = "8px";
        disp.style.padding = "12px 16px";
        disp.style.color = "#0F766E";
        if (t === "indep") {
          disp.innerHTML = `<strong>Independent Variable:</strong> The dosage of therapeutic antibody administered is directly manipulated by the investigator to test its pharmacological efficacy.`;
        } else if (t === "dep") {
          disp.innerHTML = `<strong>Dependent Variable:</strong> Serum C-Reactive Protein (CRP) concentration is the measured biological outcome variable reflecting systemic inflammation.`;
        } else if (t === "ctrl") {
          disp.innerHTML = `<strong>Negative Control Group:</strong> The randomized saline placebo group isolates the true pharmacological effect from the psychological placebo effect and natural symptom regression.`;
        }
      }
    }

    // S. Chapter 6 Challenge 2 Claim Checker
    if (e.target && e.target.id === "btn-m5-c6-claim-accept") {
      const fb = document.getElementById("m5-c6-claim-feedback");
      if (fb) {
        fb.style.display = "block";
        fb.style.background = "#FEF2F2";
        fb.style.color = "#991B1B";
        fb.style.border = "1.5px solid #FECACA";
        fb.style.borderRadius = "8px";
        fb.style.padding = "10px 14px";
        fb.innerHTML = "<strong>Incorrect:</strong> This claim is medical pseudoscience. Ingested water is instantly buffered by gastric hydrochloric acid (pH 1.5–2.0) in the stomach and cannot alter systemic blood pH or enter cell nuclei to rewrite mutated genomic DNA.";
      }
    }
    if (e.target && e.target.id === "btn-m5-c6-claim-reject") {
      const fb = document.getElementById("m5-c6-claim-feedback");
      if (fb) {
        fb.style.display = "block";
        fb.style.background = "#F0FDF4";
        fb.style.color = "#15803D";
        fb.style.border = "1.5px solid #86EFAC";
        fb.style.borderRadius = "8px";
        fb.style.padding = "10px 14px";
        fb.innerHTML = "<strong>Correct!</strong> The claim is unsubstantiated pseudoscience. Gastric acid neutralizes ingested alkaline substances, and water cannot edit nuclear DNA sequences. Medical claims lacking peer-reviewed RCT evidence must be rejected.";
      }
    }
  });

})();
