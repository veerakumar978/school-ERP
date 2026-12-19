/**
 * "Interactive Educational Universe" Background Canvas Engine (Version 1.1)
 * Renders a rich floating ecosystem of 48+ highly detailed procedural line-art vector symbols.
 * Decoupled into Math, Physics, Chemistry, Tech, Geography, Infrastructure, Arts, and Sports.
 */
export const LoginCanvas = {
  canvas: null,
  ctx: null,
  animationFrameId: null,
  isActive: false,

  // Interactive settings
  mouse: { x: -1000, y: -1000, targetX: -1000, targetY: -1000 },
  time: 0,
  objectPool: [],
  maxObjects: 160,

  // Coordinates of the central login card
  cardBounds: { x1: 0, y1: 0, x2: 0, y2: 0 },

  // Registration of all target shapes to be spawned in the ecosystem
  shapes: [
    // Mathematics
    'protractor', 'ruler', 'compass', 'set-square',
    'circle', 'ellipse', 'triangle', 'hexagon', 'star',
    'cube', 'cone', 'cylinder', 'pyramid',
    'sym-pi', 'sym-sum', 'sym-inf', 'sym-integral', 'sym-delta', 'sym-theta', 'sym-lambda', 'sym-mu',
    // Physics & Chemistry
    'cradle', 'pendulum', 'gear', 'spring', 'magnet', 'bulb', 'lens', 'prism',
    'atom', 'dna', 'beaker', 'test-tube', 'flask',
    // Computer Science
    'monitor', 'chip', 'database', 'cloud', 'wifi', 'robot',
    // General School & Geography
    'book', 'pencil', 'bell', 'globe', 'hat', 'trophy', 'building', 'bus',
    // Arts & Sports
    'brush', 'palette', 'music', 'football', 'racket', 'chess',
    // Future Space
    'rocket', 'planet', 'satellite'
  ],

  /**
   * Initialize canvas
   */
  init(canvasElement) {
    if (!canvasElement) return;
    this.destroy(); // Clear any existing loops, pools, or event bindings to prevent concurrent leaks
    this.canvas = canvasElement;
    this.ctx = this.canvas.getContext('2d');
    this.isActive = true;

    this.resizeCanvas();
    this.updateCardObstacleBounds();
    this.initObjectPool();
    this.registerEvents();
    this.animate();
  },

  /**
   * Adjust sizing parameters
   */
  resizeCanvas() {
    if (!this.canvas) return;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    
    const isMobile = this.canvas.width < 768;
    this.maxObjects = isMobile ? 80 : 160;
    
    if (this.objectPool.length > this.maxObjects) {
      this.objectPool.length = this.maxObjects;
    } else if (this.objectPool.length < this.maxObjects && this.isActive) {
      this.initObjectPool();
    }
  },

  /**
   * Calculate card avoidance bounds
   */
  updateCardObstacleBounds() {
    const w = this.canvas.width;
    const h = this.canvas.height;
    const cx = w / 2;
    const cy = h / 2;

    const isMobile = w < 768;
    if (isMobile) {
      // On mobile viewports, symbols float freely across the full background
      this.cardBounds = { x1: -9999, y1: -9999, x2: -9998, y2: -9998 };
      return;
    }

    const cardW = 480;
    const cardH = 610;
    const padding = 20;

    this.cardBounds = {
      x1: cx - (cardW / 2) - padding,
      y1: cy - (cardH / 2) - padding,
      x2: cx + (cardW / 2) + padding,
      y2: cy + (cardH / 2) + padding
    };
  },

  /**
   * Pre-allocates objects in pool
   */
  initObjectPool() {
    const w = this.canvas.width;
    const h = this.canvas.height;

    while (this.objectPool.length < this.maxObjects) {
      const depth = Math.floor(Math.random() * 3);
      this.objectPool.push(this.createObject(w, h, depth, true));
    }
  },

  /**
   * Creates an educational floating entity
   */
  createObject(w, h, depth, initRandom = false) {
    const shapeType = this.shapes[Math.floor(Math.random() * this.shapes.length)];
    
    let scaleFactor = 1.0;
    let baseOpacity = 0.35;
    let baseSpeed = 0.25;
    let blurPx = 0;

    if (depth === 0) { // Far layer
      scaleFactor = Math.random() * 0.3 + 0.35;
      baseOpacity = Math.random() * 0.15 + 0.38;
      baseSpeed = Math.random() * 0.15 + 0.1;
      blurPx = 1.0;
    } else if (depth === 1) { // Middle layer
      scaleFactor = Math.random() * 0.2 + 0.7;
      baseOpacity = Math.random() * 0.2 + 0.58;
      baseSpeed = Math.random() * 0.25 + 0.25;
      blurPx = 0;
    } else { // Front layer
      scaleFactor = Math.random() * 0.3 + 1.0;
      baseOpacity = Math.random() * 0.15 + 0.8;
      baseSpeed = Math.random() * 0.4 + 0.45;
      blurPx = 0;
    }

    const angle = Math.random() * Math.PI * 2;
    const vx = Math.cos(angle) * baseSpeed;
    const vy = Math.sin(angle) * baseSpeed;

    let startX = 0;
    let startY = 0;

    if (initRandom) {
      let tries = 0;
      do {
        startX = Math.random() * w;
        startY = Math.random() * h;
        tries++;
      } while (this.isInsideCard(startX, startY) && tries < 20);
    } else {
      const edge = Math.floor(Math.random() * 4);
      if (edge === 0) { // Left
        startX = -40;
        startY = Math.random() * h;
      } else if (edge === 1) { // Right
        startX = w + 40;
        startY = Math.random() * h;
      } else if (edge === 2) { // Top
        startX = Math.random() * w;
        startY = -40;
      } else { // Bottom
        startX = Math.random() * w;
        startY = h + 40;
      }
    }

    return {
      x: startX,
      y: startY,
      vx: vx,
      vy: vy,
      baseVx: vx,
      baseVy: vy,
      depth: depth,
      scale: scaleFactor,
      baseOpacity: baseOpacity,
      opacity: baseOpacity,
      blur: blurPx,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.005,
      type: shapeType,
      size: Math.random() * 15 + 20,
      isFalling: false,
      fallRotationSpeed: 0,
      forceX: 0,
      forceY: 0
    };
  },

  isInsideCard(x, y) {
    return x >= this.cardBounds.x1 &&
           x <= this.cardBounds.x2 &&
           y >= this.cardBounds.y1 &&
           y <= this.cardBounds.y2;
  },

  /**
   * Dynamic event bindings
   */
  registerEvents() {
    const handleMouseMove = (e) => {
      this.mouse.targetX = e.clientX;
      this.mouse.targetY = e.clientY;
    };

    const handleMouseLeave = () => {
      this.mouse.targetX = -1000;
      this.mouse.targetY = -1000;
    };

    const handleTouchStart = (e) => {
      if (e.touches.length > 0) {
        const touchX = e.touches[0].clientX;
        const touchY = e.touches[0].clientY;
        this.mouse.targetX = touchX;
        this.mouse.targetY = touchY;
        this.triggerFallCheck(touchX, touchY);
      }
    };

    const handleMouseDown = (e) => {
      this.triggerFallCheck(e.clientX, e.clientY);
    };

    const handleResize = () => {
      this.resizeCanvas();
      this.updateCardObstacleBounds();
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        this.pause();
      } else {
        this.resume();
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    this._cleanupEvents = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  },

  /**
   * Mobile tap drop
   */
  triggerFallCheck(clickX, clickY) {
    for (let i = 0; i < this.objectPool.length; i++) {
      const obj = this.objectPool[i];
      if (obj.isFalling) continue;

      const dx = obj.x - clickX;
      const dy = obj.y - clickY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      const hitRadius = obj.size * obj.scale * 1.5;
      if (dist < hitRadius) {
        obj.isFalling = true;
        obj.vy = -Math.abs(obj.vy) * 2 - 3;
        obj.vx = (Math.random() - 0.5) * 4;
        obj.fallRotationSpeed = (Math.random() - 0.5) * 0.18;
        break;
      }
    }
  },

  /**
   * Execution loop frame
   */
  animate() {
    if (!this.isActive || !this.canvas || !this.ctx) return;

    this.time += 0.2;

    if (this.mouse.targetX !== -1000) {
      this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.1;
      this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.1;
    } else {
      this.mouse.x = -1000;
      this.mouse.y = -1000;
    }

    const w = this.canvas.width;
    const h = this.canvas.height;

    this.ctx.clearRect(0, 0, w, h);
    this.drawBlueprintGrid(w, h);
    this.drawAmbientLighting(w, h);
    this.updateAndDrawObjects(w, h);

    this.animationFrameId = requestAnimationFrame(() => this.animate());
  },

  drawBlueprintGrid(w, h) {
    const spacing = 80;
    this.ctx.lineWidth = 0.5;
    this.ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';

    for (let x = 0; x < w; x += spacing) {
      this.ctx.beginPath();
      this.ctx.moveTo(x, 0);
      this.ctx.lineTo(x, h);
      this.ctx.stroke();
    }
    for (let y = 0; y < h; y += spacing) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, y);
      this.ctx.lineTo(w, y);
      this.ctx.stroke();
    }
  },

  drawAmbientLighting(w, h) {
    const grad = this.ctx.createRadialGradient(0, 0, 50, 0, 0, Math.max(w, h) * 0.7);
    grad.addColorStop(0, 'rgba(56, 189, 248, 0.14)');
    grad.addColorStop(0.6, 'rgba(37, 99, 235, 0.03)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

    this.ctx.fillStyle = grad;
    this.ctx.beginPath();
    this.ctx.rect(0, 0, w, h);
    this.ctx.fill();
  },

  /**
   * Position updates and avoidance triggers
   */
  updateAndDrawObjects(w, h) {
    for (let i = 0; i < this.objectPool.length; i++) {
      let obj = this.objectPool[i];

      if (obj.isFalling) {
        obj.vy += 0.45;
        obj.x += obj.vx;
        obj.y += obj.vy;
        obj.rotation += obj.fallRotationSpeed;

        const bottomEdge = h - 20;
        if (obj.y >= bottomEdge) {
          obj.y = bottomEdge;
          obj.vy = -obj.vy * 0.4;
          obj.vx *= 0.7;
          obj.fallRotationSpeed *= 0.6;
        }

        obj.opacity -= 0.012;
        if (obj.opacity <= 0) {
          this.objectPool[i] = this.createObject(w, h, obj.depth, false);
          continue;
        }
      } else {
        obj.rotation += obj.rotationSpeed;

        if (this.mouse.x !== -1000) {
          const dx = obj.x - this.mouse.x;
          const dy = obj.y - this.mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            const force = (150 - dist) / 150;
            const angle = Math.atan2(dy, dx);
            const pushFactor = (obj.depth + 1) * 3;
            obj.forceX += Math.cos(angle) * force * pushFactor;
            obj.forceY += Math.sin(angle) * force * pushFactor;
            obj.rotation += Math.cos(angle) * force * 0.02;
          }
        }

        obj.forceX *= 0.9;
        obj.forceY *= 0.9;

        obj.x += obj.vx + obj.forceX;
        obj.y += obj.vy + obj.forceY;

        this.resolveCardCollision(obj);

        if (obj.x < -100 || obj.x > w + 100 || obj.y < -100 || obj.y > h + 100) {
          this.objectPool[i] = this.createObject(w, h, obj.depth, false);
          continue;
        }
      }

      this.drawObjectVector(obj);
    }
  },

  resolveCardCollision(obj) {
    if (this.isInsideCard(obj.x, obj.y)) {
      const b = this.cardBounds;
      const distLeft = Math.abs(obj.x - b.x1);
      const distRight = Math.abs(obj.x - b.x2);
      const distTop = Math.abs(obj.y - b.y1);
      const distBottom = Math.abs(obj.y - b.y2);
      const minDist = Math.min(distLeft, distRight, distTop, distBottom);

      if (minDist === distLeft) {
        obj.x = b.x1;
        obj.vx = -Math.abs(obj.vx);
      } else if (minDist === distRight) {
        obj.x = b.x2;
        obj.vx = Math.abs(obj.vx);
      } else if (minDist === distTop) {
        obj.y = b.y1;
        obj.vy = -Math.abs(obj.vy);
      } else {
        obj.y = b.y2;
        obj.vy = Math.abs(obj.vy);
      }
    }
  },

  /**
   * Direct drawing execution selector mapping shapes to procedural drawing calls
   */
  drawObjectVector(obj) {
    this.ctx.save();
    
    this.ctx.globalAlpha = obj.opacity;
    this.ctx.strokeStyle = obj.depth === 2 
      ? 'rgba(29, 78, 216, 0.88)' 
      : obj.depth === 1
      ? 'rgba(14, 165, 233, 0.7)' 
      : 'rgba(100, 116, 139, 0.45)'; 

    this.ctx.lineWidth = obj.depth === 2 ? 1.6 : obj.depth === 1 ? 1.15 : 0.75;

    this.ctx.translate(obj.x, obj.y);
    this.ctx.rotate(obj.rotation);
    
    const s = obj.size * obj.scale;

    // Direct routing cases
    switch (obj.type) {
      // Mathematics & 2D Shapes
      case 'protractor':
        this.renderProtractor(s);
        break;
      case 'ruler':
        this.renderRuler(s);
        break;
      case 'compass':
        this.renderCompass(s);
        break;
      case 'set-square':
        this.renderSetSquare(s);
        break;
      case 'circle':
        this.ctx.beginPath();
        this.ctx.arc(0, 0, s * 0.45, 0, Math.PI * 2);
        this.ctx.stroke();
        break;
      case 'ellipse':
        this.ctx.beginPath();
        this.ctx.ellipse(0, 0, s * 0.25, s * 0.5, 0, 0, Math.PI * 2);
        this.ctx.stroke();
        break;
      case 'triangle':
        this.renderTriangle(s);
        break;
      case 'hexagon':
        this.renderPolygon(s, 6);
        break;
      case 'star':
        this.renderStar(s);
        break;
      case 'cube':
        this.renderCube(s);
        break;
      case 'cone':
        this.renderCone(s);
        break;
      case 'cylinder':
        this.renderCylinder(s);
        break;
      case 'pyramid':
        this.renderPyramid(s);
        break;
      case 'sym-pi':
        this.renderTextSymbol("π", s);
        break;
      case 'sym-sum':
        this.renderTextSymbol("Σ", s);
        break;
      case 'sym-inf':
        this.renderTextSymbol("∞", s);
        break;
      case 'sym-integral':
        this.renderTextSymbol("∫", s);
        break;
      case 'sym-delta':
        this.renderTextSymbol("Δ", s);
        break;
      case 'sym-theta':
        this.renderTextSymbol("θ", s);
        break;
      case 'sym-lambda':
        this.renderTextSymbol("λ", s);
        break;
      case 'sym-mu':
        this.renderTextSymbol("μ", s);
        break;
      // Physics & Chemistry
      case 'cradle':
        this.renderNewtonCradle(s);
        break;
      case 'pendulum':
        this.renderPendulum(s);
        break;
      case 'gear':
        this.renderGear(s);
        break;
      case 'spring':
        this.renderSpring(s);
        break;
      case 'magnet':
        this.renderMagnet(s);
        break;
      case 'bulb':
        this.renderLightBulb(s);
        break;
      case 'lens':
        this.renderLens(s);
        break;
      case 'prism':
        this.renderPrism(s);
        break;
      case 'atom':
        this.renderAtom(s);
        break;
      case 'dna':
        this.renderDNA(s);
        break;
      case 'beaker':
        this.renderBeaker(s);
        break;
      case 'test-tube':
        this.renderTestTube(s);
        break;
      case 'flask':
        this.renderFlask(s);
        break;
      // Computer Science
      case 'monitor':
        this.renderMonitor(s);
        break;
      case 'chip':
        this.renderChip(s);
        break;
      case 'database':
        this.renderDatabase(s);
        break;
      case 'cloud':
        this.renderCloud(s);
        break;
      case 'wifi':
        this.renderWifi(s);
        break;
      case 'robot':
        this.renderRobot(s);
        break;
      // General School & Geography
      case 'book':
        this.renderBook(s);
        break;
      case 'pencil':
        this.renderPencil(s);
        break;
      case 'bell':
        this.renderBell(s);
        break;
      case 'globe':
        this.renderGlobe(s);
        break;
      case 'hat':
        this.renderGradHat(s);
        break;
      case 'trophy':
        this.renderTrophy(s);
        break;
      case 'building':
        this.renderBuilding(s);
        break;
      case 'bus':
        this.renderBus(s);
        break;
      // Arts & Sports
      case 'brush':
        this.renderBrush(s);
        break;
      case 'palette':
        this.renderPalette(s);
        break;
      case 'music':
        this.renderMusicNote(s);
        break;
      case 'football':
        this.renderFootball(s);
        break;
      case 'racket':
        this.renderRacket(s);
        break;
      case 'chess':
        this.renderChess(s);
        break;
      // Space
      case 'rocket':
        this.renderRocket(s);
        break;
      case 'planet':
        this.renderPlanet(s);
        break;
      case 'satellite':
        this.renderSatellite(s);
        break;
    }

    this.ctx.restore();
  },

  /* =========================================================================
     MATHEMATICS VECTOR SHAPES
     ========================================================================= */

  renderProtractor(s) {
    this.ctx.beginPath();
    this.ctx.arc(0, s * 0.15, s * 0.45, Math.PI, 0, false);
    this.ctx.lineTo(-s * 0.45, s * 0.15);
    this.ctx.stroke();

    this.ctx.beginPath();
    // Core baseline and internal diameter line
    this.ctx.moveTo(-s * 0.35, s * 0.15);
    this.ctx.lineTo(s * 0.35, s * 0.15);
    this.ctx.stroke();
  },

  renderRuler(s) {
    const w = s * 1.1;
    const h = s * 0.3;
    this.ctx.beginPath();
    this.ctx.rect(-w/2, -h/2, w, h);
    this.ctx.stroke();

    // Ruler measurement markings
    this.ctx.beginPath();
    const ticks = 10;
    const step = w / ticks;
    for (let i = 0; i <= ticks; i++) {
      const x = -w/2 + i * step;
      this.ctx.moveTo(x, -h/2);
      this.ctx.lineTo(x, -h/2 + (i % 5 === 0 ? 8 : 4));
    }
    this.ctx.stroke();
  },

  renderCompass(s) {
    const len = s * 0.8;
    this.ctx.beginPath();
    this.ctx.arc(0, -len/2, 2, 0, Math.PI * 2);
    this.ctx.fillStyle = this.ctx.strokeStyle;
    this.ctx.fill();

    this.ctx.beginPath();
    this.ctx.moveTo(0, -len/2);
    this.ctx.lineTo(-s * 0.25, len/2);
    this.ctx.moveTo(0, -len/2);
    this.ctx.lineTo(s * 0.25, len/2);
    this.ctx.moveTo(-s * 0.15, len * 0.1);
    this.ctx.lineTo(s * 0.15, len * 0.1);
    this.ctx.stroke();
  },

  renderSetSquare(s) {
    this.ctx.beginPath();
    this.ctx.moveTo(-s * 0.4, s * 0.4);
    this.ctx.lineTo(s * 0.5, s * 0.4);
    this.ctx.lineTo(-s * 0.4, -s * 0.4);
    this.ctx.closePath();
    this.ctx.stroke();

    // Internal triangle cutout
    this.ctx.beginPath();
    this.ctx.moveTo(-s * 0.26, s * 0.26);
    this.ctx.lineTo(s * 0.2, s * 0.26);
    this.ctx.lineTo(-s * 0.26, -s * 0.15);
    this.ctx.closePath();
    this.ctx.stroke();
  },

  renderTriangle(s) {
    this.ctx.beginPath();
    this.ctx.moveTo(-s * 0.4, s * 0.35);
    this.ctx.lineTo(s * 0.4, s * 0.35);
    this.ctx.lineTo(0, -s * 0.4);
    this.ctx.closePath();
    this.ctx.stroke();
  },

  renderPolygon(s, sides) {
    const r = s * 0.45;
    this.ctx.beginPath();
    for (let i = 0; i < sides; i++) {
      const angle = (i / sides) * Math.PI * 2;
      const x = Math.cos(angle) * r;
      const y = Math.sin(angle) * r;
      if (i === 0) this.ctx.moveTo(x, y);
      else this.ctx.lineTo(x, y);
    }
    this.ctx.closePath();
    this.ctx.stroke();
  },

  renderStar(s) {
    const points = 5;
    const rOuter = s * 0.5;
    const rInner = s * 0.22;
    this.ctx.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const angle = (i / (points * 2)) * Math.PI * 2;
      const r = i % 2 === 0 ? rOuter : rInner;
      const x = Math.cos(angle) * r;
      const y = Math.sin(angle) * r;
      if (i === 0) this.ctx.moveTo(x, y);
      else this.ctx.lineTo(x, y);
    }
    this.ctx.closePath();
    this.ctx.stroke();
  },

  renderCube(s) {
    const size = s * 0.55;
    const offset = size * 0.28;
    this.ctx.beginPath();
    this.ctx.rect(-size/2 + offset, -size/2 - offset, size, size);
    this.ctx.rect(-size/2 - offset, -size/2 + offset, size, size);
    this.ctx.stroke();

    this.ctx.beginPath();
    this.ctx.moveTo(-size/2 + offset, -size/2 - offset);
    this.ctx.lineTo(-size/2 - offset, -size/2 + offset);
    this.ctx.moveTo(size/2 + offset, -size/2 - offset);
    this.ctx.lineTo(size/2 - offset, -size/2 + offset);
    this.ctx.moveTo(-size/2 + offset, size/2 - offset);
    this.ctx.lineTo(-size/2 - offset, size/2 + offset);
    this.ctx.moveTo(size/2 + offset, size/2 - offset);
    this.ctx.lineTo(size/2 - offset, size/2 + offset);
    this.ctx.stroke();
  },

  renderCone(s) {
    const r = s * 0.45;
    const h = s * 0.8;
    this.ctx.beginPath();
    this.ctx.ellipse(0, h/2 - 5, r, r * 0.25, 0, 0, Math.PI * 2);
    this.ctx.stroke();

    this.ctx.beginPath();
    this.ctx.moveTo(-r, h/2 - 5);
    this.ctx.lineTo(0, -h/2);
    this.ctx.lineTo(r, h/2 - 5);
    this.ctx.stroke();
  },

  renderCylinder(s) {
    const r = s * 0.38;
    const h = s * 0.8;
    this.ctx.beginPath();
    // Top face
    this.ctx.ellipse(0, -h/2 + 5, r, r * 0.25, 0, 0, Math.PI * 2);
    this.ctx.stroke();

    // Bottom face
    this.ctx.beginPath();
    this.ctx.ellipse(0, h/2 - 5, r, r * 0.25, 0, 0, Math.PI * 2);
    this.ctx.stroke();

    // Sides
    this.ctx.beginPath();
    this.ctx.moveTo(-r, -h/2 + 5);
    this.ctx.lineTo(-r, h/2 - 5);
    this.ctx.moveTo(r, -h/2 + 5);
    this.ctx.lineTo(r, h/2 - 5);
    this.ctx.stroke();
  },

  renderPyramid(s) {
    const w = s * 0.8;
    const h = s * 0.85;
    this.ctx.beginPath();
    // Base lines
    this.ctx.moveTo(-w/2, h/2 - 10);
    this.ctx.lineTo(w/2 - 10, h/2);
    this.ctx.lineTo(w/2, h/2 - 20);
    this.ctx.stroke();

    // Apex coordinates
    this.ctx.beginPath();
    this.ctx.moveTo(0, -h/2);
    this.ctx.lineTo(-w/2, h/2 - 10);
    this.ctx.moveTo(0, -h/2);
    this.ctx.lineTo(w/2 - 10, h/2);
    this.ctx.moveTo(0, -h/2);
    this.ctx.lineTo(w/2, h/2 - 20);
    this.ctx.stroke();
  },

  renderTextSymbol(sym, s) {
    this.ctx.font = `bold ${Math.round(s * 1.15)}px sans-serif`;
    this.ctx.fillStyle = this.ctx.strokeStyle;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillText(sym, 0, 0);
  },

  /* =========================================================================
     PHYSICS & CHEMISTRY VECTOR SHAPES
     ========================================================================= */

  renderNewtonCradle(s) {
    const w = s * 0.9;
    const h = s * 0.6;
    
    // Top bar
    this.ctx.beginPath();
    this.ctx.moveTo(-w/2, -h/2);
    this.ctx.lineTo(w/2, -h/2);
    this.ctx.stroke();

    // 4 Hanging balls
    const r = w / 10;
    for (let i = -2; i <= 1; i++) {
      const x = i * r * 2.2 + r * 1.1;
      this.ctx.beginPath();
      this.ctx.moveTo(x, -h/2);
      this.ctx.lineTo(x, h/2 - r);
      this.ctx.stroke();

      this.ctx.beginPath();
      this.ctx.arc(x, h/2 - r, r, 0, Math.PI * 2);
      this.ctx.stroke();
    }
  },

  renderPendulum(s) {
    const h = s * 0.8;
    this.ctx.beginPath();
    this.ctx.moveTo(-10, -h/2);
    this.ctx.lineTo(10, -h/2);
    this.ctx.stroke();

    this.ctx.save();
    this.ctx.rotate(0.35); // Static angle rotation
    this.ctx.beginPath();
    this.ctx.moveTo(0, -h/2);
    this.ctx.lineTo(0, h/2 - 8);
    this.ctx.stroke();

    this.ctx.beginPath();
    this.ctx.arc(0, h/2 - 8, 8, 0, Math.PI * 2);
    this.ctx.stroke();
    this.ctx.restore();
  },

  renderGear(s) {
    const rOuter = s * 0.5;
    const rInner = s * 0.35;
    const teeth = 8;

    this.ctx.beginPath();
    for (let i = 0; i < teeth; i++) {
      const angle = (i / teeth) * Math.PI * 2;
      const nextAngle = ((i + 0.5) / teeth) * Math.PI * 2;

      const x1 = Math.cos(angle) * rInner;
      const y1 = Math.sin(angle) * rInner;
      const x2 = Math.cos(angle) * rOuter;
      const y2 = Math.sin(angle) * rOuter;
      const x3 = Math.cos(nextAngle) * rOuter;
      const y3 = Math.sin(nextAngle) * rOuter;
      const x4 = Math.cos(nextAngle) * rInner;
      const y4 = Math.sin(nextAngle) * rInner;

      if (i === 0) this.ctx.moveTo(x1, y1);
      this.ctx.lineTo(x2, y2);
      this.ctx.lineTo(x3, y3);
      this.ctx.lineTo(x4, y4);
    }
    this.ctx.closePath();
    this.ctx.stroke();

    this.ctx.beginPath();
    this.ctx.arc(0, 0, rInner * 0.4, 0, Math.PI * 2);
    this.ctx.stroke();
  },

  renderSpring(s) {
    const h = s * 0.8;
    const w = s * 0.28;
    const loops = 8;
    const step = h / loops;

    this.ctx.beginPath();
    this.ctx.moveTo(0, -h/2);
    for (let i = 0; i < loops; i++) {
      const y = -h/2 + i * step + step/2;
      this.ctx.lineTo(w, y);
      this.ctx.lineTo(-w, y + step/2);
    }
    this.ctx.lineTo(0, h/2);
    this.ctx.stroke();
  },

  renderMagnet(s) {
    const w = s * 0.45;
    const h = s * 0.75;
    const r = w;

    this.ctx.beginPath();
    this.ctx.moveTo(-w, -h/2);
    this.ctx.lineTo(-w, 0);
    this.ctx.arc(0, 0, r, Math.PI, 0, true);
    this.ctx.lineTo(w, -h/2);
    this.ctx.lineTo(w * 0.5, -h/2);
    this.ctx.lineTo(w * 0.5, 0);
    this.ctx.arc(0, 0, r * 0.5, 0, Math.PI, false);
    this.ctx.lineTo(-w * 0.5, -h/2);
    this.ctx.closePath();
    this.ctx.stroke();

    this.ctx.beginPath();
    this.ctx.moveTo(-w, -h/4);
    this.ctx.lineTo(-w * 0.5, -h/4);
    this.ctx.moveTo(w, -h/4);
    this.ctx.lineTo(w * 0.5, -h/4);
    this.ctx.stroke();
  },

  renderLightBulb(s) {
    const r = s * 0.35;
    this.ctx.beginPath();
    this.ctx.arc(0, -s * 0.1, r, Math.PI * 0.75, Math.PI * 0.25, false);
    this.ctx.lineTo(r * 0.5, s * 0.3);
    this.ctx.lineTo(-r * 0.5, s * 0.3);
    this.ctx.closePath();
    this.ctx.stroke();

    // Screw base outline
    this.ctx.beginPath();
    this.ctx.rect(-r * 0.4, s * 0.3, r * 0.8, 10);
    this.ctx.stroke();

    // Filament lines
    this.ctx.beginPath();
    this.ctx.moveTo(-r * 0.25, s * 0.1);
    this.ctx.lineTo(-r * 0.1, -s * 0.1);
    this.ctx.lineTo(r * 0.1, -s * 0.1);
    this.ctx.lineTo(r * 0.25, s * 0.1);
    this.ctx.stroke();
  },

  renderLens(s) {
    const w = s * 0.3;
    const h = s * 0.85;
    this.ctx.beginPath();
    this.ctx.ellipse(0, 0, w, h/2, 0, 0, Math.PI * 2);
    this.ctx.stroke();
  },

  renderPrism(s) {
    const side = s * 0.8;
    this.ctx.beginPath();
    this.ctx.moveTo(-side/2, side/2);
    this.ctx.lineTo(side/2, side/2);
    this.ctx.lineTo(0, -side/2);
    this.ctx.closePath();
    this.ctx.stroke();

    // Incident light ray
    this.ctx.beginPath();
    this.ctx.moveTo(-side, side/4);
    this.ctx.lineTo(-side * 0.2, 0);
    // Refracted path
    this.ctx.lineTo(side * 0.2, side * 0.2);
    // Emerging split spectrum
    this.ctx.lineTo(side, side * 0.1);
    this.ctx.moveTo(side * 0.2, side * 0.2);
    this.ctx.lineTo(side, side * 0.3);
    this.ctx.stroke();
  },

  renderAtom(s) {
    this.ctx.beginPath();
    this.ctx.arc(0, 0, s * 0.15, 0, Math.PI * 2);
    this.ctx.fillStyle = this.ctx.strokeStyle;
    this.ctx.fill();

    this.ctx.beginPath();
    this.ctx.ellipse(0, 0, s * 0.25, s * 0.6, Math.PI / 4, 0, Math.PI * 2);
    this.ctx.ellipse(0, 0, s * 0.25, s * 0.6, -Math.PI / 4, 0, Math.PI * 2);
    this.ctx.ellipse(0, 0, s * 0.25, s * 0.6, Math.PI / 2, 0, Math.PI * 2);
    this.ctx.stroke();
  },

  renderDNA(s) {
    const w = s * 0.45;
    const h = s * 0.9;
    const steps = 6;

    this.ctx.beginPath();
    for (let y = -h/2; y <= h/2; y += 2) {
      const x = Math.sin((y / h) * Math.PI * 2) * w;
      if (y === -h/2) this.ctx.moveTo(x, y);
      else this.ctx.lineTo(x, y);
    }
    this.ctx.stroke();

    this.ctx.beginPath();
    for (let y = -h/2; y <= h/2; y += 2) {
      const x = -Math.sin((y / h) * Math.PI * 2) * w;
      if (y === -h/2) this.ctx.moveTo(x, y);
      else this.ctx.lineTo(x, y);
    }
    this.ctx.stroke();

    this.ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const y = -h/2 + (h / steps) * i;
      const x1 = Math.sin((y / h) * Math.PI * 2) * w;
      const x2 = -x1;
      this.ctx.moveTo(x1, y);
      this.ctx.lineTo(x2, y);
    }
    this.ctx.stroke();
  },

  renderBeaker(s) {
    const w = s * 0.65;
    const h = s * 0.8;

    this.ctx.beginPath();
    this.ctx.moveTo(-w * 0.6, -h * 0.5);
    this.ctx.lineTo(-w * 0.5, -h * 0.5);
    this.ctx.lineTo(-w * 0.5, h * 0.45);
    this.ctx.lineTo(w * 0.5, h * 0.45);
    this.ctx.lineTo(w * 0.5, -h * 0.5);
    this.ctx.lineTo(w * 0.6, -h * 0.5);
    this.ctx.stroke();

    this.ctx.beginPath();
    this.ctx.moveTo(-w * 0.5, h * 0.1);
    this.ctx.lineTo(w * 0.5, h * 0.1);
    this.ctx.stroke();

    this.ctx.beginPath();
    this.ctx.moveTo(w * 0.5, h * 0.3);
    this.ctx.lineTo(w * 0.32, h * 0.3);
    this.ctx.moveTo(w * 0.5, h * 0.1);
    this.ctx.lineTo(w * 0.32, h * 0.1);
    this.ctx.stroke();
  },

  renderTestTube(s) {
    const w = s * 0.32;
    const h = s * 0.85;

    this.ctx.beginPath();
    this.ctx.moveTo(-w/2, -h/2);
    this.ctx.lineTo(w/2, -h/2);
    this.ctx.moveTo(-w * 0.4, -h/2);
    this.ctx.lineTo(-w * 0.4, h/2 - w/2);
    this.ctx.arc(0, h/2 - w/2, w * 0.4, Math.PI, 0, true);
    this.ctx.lineTo(w * 0.4, -h/2);
    this.ctx.stroke();

    // Internal fluid line
    this.ctx.beginPath();
    this.ctx.moveTo(-w * 0.4, h * 0.1);
    this.ctx.lineTo(w * 0.4, h * 0.1);
    this.ctx.stroke();
  },

  renderFlask(s) {
    const w = s * 0.6;
    const h = s * 0.85;

    this.ctx.beginPath();
    this.ctx.moveTo(-w * 0.25, -h * 0.5);
    this.ctx.lineTo(w * 0.25, -h * 0.5);
    this.ctx.moveTo(-w * 0.2, -h * 0.5);
    this.ctx.lineTo(-w * 0.2, -h * 0.1);
    this.ctx.moveTo(w * 0.2, -h * 0.5);
    this.ctx.lineTo(w * 0.2, -h * 0.1);
    this.ctx.lineTo(w * 0.5, h * 0.4);
    this.ctx.lineTo(-w * 0.5, h * 0.4);
    this.ctx.closePath();
    this.ctx.stroke();

    this.ctx.beginPath();
    this.ctx.moveTo(-w * 0.38, h * 0.15);
    this.ctx.lineTo(w * 0.38, h * 0.15);
    this.ctx.stroke();
  },

  /* =========================================================================
     COMPUTER SCIENCE VECTOR SHAPES
     ========================================================================= */

  renderMonitor(s) {
    const w = s * 0.85;
    const h = s * 0.58;
    this.ctx.beginPath();
    this.ctx.rect(-w/2, -h/2, w, h);
    
    // Stand coordinates
    this.ctx.moveTo(-w * 0.12, h/2);
    this.ctx.lineTo(-w * 0.18, h/2 + 8);
    this.ctx.lineTo(w * 0.18, h/2 + 8);
    this.ctx.lineTo(w * 0.12, h/2);
    this.ctx.stroke();
  },

  renderChip(s) {
    const size = s * 0.7;
    this.ctx.beginPath();
    this.ctx.rect(-size/2, -size/2, size, size);
    this.ctx.rect(-size/3, -size/3, size * 0.66, size * 0.66);

    const step = size / 3;
    for (let i = -1; i <= 1; i++) {
      const pinOffset = i * step;
      this.ctx.moveTo(pinOffset, -size/2);
      this.ctx.lineTo(pinOffset, -size/2 - 4);
      this.ctx.moveTo(pinOffset, size/2);
      this.ctx.lineTo(pinOffset, size/2 + 4);
      this.ctx.moveTo(-size/2, pinOffset);
      this.ctx.lineTo(-size/2 - 4, pinOffset);
      this.ctx.moveTo(size/2, pinOffset);
      this.ctx.lineTo(size/2 + 4, pinOffset);
    }
    this.ctx.stroke();
  },

  renderDatabase(s) {
    const w = s * 0.6;
    const h = s * 0.8;
    const step = h / 3;

    this.ctx.beginPath();
    for (let i = 0; i < 3; i++) {
      const y = -h/2 + i * step + step/2;
      this.ctx.ellipse(0, y, w/2, step * 0.35, 0, 0, Math.PI * 2);
      
      this.ctx.moveTo(-w/2, y);
      this.ctx.lineTo(-w/2, y + step * 0.5);
      this.ctx.moveTo(w/2, y);
      this.ctx.lineTo(w/2, y + step * 0.5);
    }
    this.ctx.stroke();
  },

  renderCloud(s) {
    const r = s * 0.22;
    this.ctx.beginPath();
    this.ctx.arc(-r, r * 0.3, r * 0.8, Math.PI * 0.5, Math.PI * 1.5);
    this.ctx.arc(0, -r * 0.3, r, Math.PI * 1.0, Math.PI * 2.0);
    this.ctx.arc(r, r * 0.3, r * 0.8, Math.PI * 1.5, Math.PI * 0.5);
    this.ctx.closePath();
    this.ctx.stroke();
  },

  renderWifi(s) {
    const r = s * 0.55;
    this.ctx.beginPath();
    // Core dot node
    this.ctx.arc(0, r * 0.6, 2, 0, Math.PI * 2);
    this.ctx.fillStyle = this.ctx.strokeStyle;
    this.ctx.fill();

    // concentric broadcasting arcs
    this.ctx.beginPath();
    this.ctx.arc(0, r * 0.6, r * 0.4, Math.PI * 1.2, Math.PI * 1.8);
    this.ctx.stroke();
    
    this.ctx.beginPath();
    this.ctx.arc(0, r * 0.6, r * 0.8, Math.PI * 1.2, Math.PI * 1.8);
    this.ctx.stroke();
  },

  renderRobot(s) {
    const w = s * 0.65;
    const h = s * 0.5;

    this.ctx.beginPath();
    // Head shape
    this.ctx.arc(0, 0, w/2, Math.PI, 0, false);
    this.ctx.lineTo(w/2, h/2);
    this.ctx.lineTo(-w/2, h/2);
    this.ctx.closePath();

    // Antenna lines
    this.ctx.moveTo(-w * 0.2, -w * 0.38);
    this.ctx.lineTo(-w * 0.35, -w * 0.38 - 8);
    this.ctx.moveTo(w * 0.2, -w * 0.38);
    this.ctx.lineTo(w * 0.35, -w * 0.38 - 8);

    // Eyes
    this.ctx.stroke();
    this.ctx.beginPath();
    this.ctx.arc(-w * 0.2, h * 0.1, 3, 0, Math.PI * 2);
    this.ctx.arc(w * 0.2, h * 0.1, 3, 0, Math.PI * 2);
    this.ctx.stroke();
  },

  /* =========================================================================
     GENERAL EDUCATION & GEOGRAPHY
     ========================================================================= */

  renderBook(s) {
    const w = s * 1.1;
    const h = s * 0.7;
    this.ctx.beginPath();
    this.ctx.moveTo(0, -h/2);
    this.ctx.lineTo(0, h/2);
    this.ctx.bezierCurveTo(-w/4, h/2 - 4, -w/2, h/2 + 2, -w, h/2);
    this.ctx.lineTo(-w, -h/2);
    this.ctx.bezierCurveTo(-w/2, -h/2 + 2, -w/4, -h/2 - 4, 0, -h/2);
    this.ctx.bezierCurveTo(w/4, -h/2 - 4, w/2, -h/2 + 2, w, -h/2);
    this.ctx.lineTo(w, h/2);
    this.ctx.bezierCurveTo(w/2, h/2 + 2, w/4, h/2 - 4, 0, h/2);
    this.ctx.stroke();
  },

  renderPencil(s) {
    const w = s * 0.25;
    const len = s * 0.85;

    this.ctx.beginPath();
    this.ctx.rect(-w/2, -len/2, w, len * 0.7);
    this.ctx.moveTo(-w/2, len * 0.2);
    this.ctx.lineTo(0, len/2);
    this.ctx.lineTo(w/2, len * 0.2);
    this.ctx.stroke();

    // Lead tip shaded
    this.ctx.beginPath();
    this.ctx.moveTo(-w * 0.2, len * 0.35);
    this.ctx.lineTo(0, len/2);
    this.ctx.lineTo(w * 0.2, len * 0.35);
    this.ctx.closePath();
    this.ctx.fillStyle = this.ctx.strokeStyle;
    this.ctx.fill();
  },

  renderBell(s) {
    const w = s * 0.65;
    const h = s * 0.75;

    this.ctx.beginPath();
    this.ctx.arc(0, -h * 0.1, w * 0.45, Math.PI, 0, false);
    this.ctx.lineTo(w * 0.45, h * 0.28);
    this.ctx.quadraticCurveTo(0, h * 0.38, -w * 0.45, h * 0.28);
    this.ctx.closePath();
    this.ctx.stroke();

    // Clapper circle
    this.ctx.beginPath();
    this.ctx.arc(0, h * 0.38, 4, 0, Math.PI * 2);
    this.ctx.stroke();
  },

  renderGlobe(s) {
    const r = s * 0.55;
    this.ctx.beginPath();
    this.ctx.arc(0, 0, r, 0, Math.PI * 2);
    this.ctx.moveTo(-r, 0);
    this.ctx.lineTo(r, 0);
    this.ctx.stroke();
    
    this.ctx.beginPath();
    this.ctx.ellipse(0, 0, r * 0.5, r, 0, 0, Math.PI * 2);
    this.ctx.stroke();

    // Globe stand
    this.ctx.beginPath();
    this.ctx.arc(0, 0, r * 1.25, Math.PI * 0.7, Math.PI * 1.2);
    this.ctx.stroke();
  },

  renderGradHat(s) {
    const w = s * 1.1;
    const h = s * 0.55;

    this.ctx.beginPath();
    this.ctx.moveTo(0, -h/2);
    this.ctx.lineTo(w/2, 0);
    this.ctx.lineTo(0, h/2);
    this.ctx.lineTo(-w/2, 0);
    this.ctx.closePath();

    this.ctx.moveTo(-w * 0.22, h * 0.12);
    this.ctx.lineTo(-w * 0.22, h * 0.4);
    this.ctx.quadraticCurveTo(0, h * 0.6, w * 0.22, h * 0.4);
    this.ctx.lineTo(w * 0.22, h * 0.12);

    this.ctx.moveTo(0, 0);
    this.ctx.lineTo(-w * 0.35, h * 0.2);
    this.ctx.lineTo(-w * 0.35, h * 0.5);
    this.ctx.stroke();
  },

  renderTrophy(s) {
    const w = s * 0.75;
    const h = s * 0.85;

    this.ctx.beginPath();
    // Main bowl rim
    this.ctx.rect(-w * 0.38, -h * 0.45, w * 0.76, 8);
    // Bowl outline
    this.ctx.moveTo(-w * 0.38, -h * 0.4);
    this.ctx.lineTo(-w * 0.38, -h * 0.1);
    this.ctx.quadraticCurveTo(0, h * 0.25, w * 0.38, -h * 0.1);
    this.ctx.lineTo(w * 0.38, -h * 0.4);
    
    // Stem pedestal
    this.ctx.moveTo(0, h * 0.18);
    this.ctx.lineTo(0, h * 0.38);
    this.ctx.moveTo(-w * 0.25, h * 0.38);
    this.ctx.lineTo(w * 0.25, h * 0.38);

    // Side handles
    this.ctx.moveTo(-w * 0.38, -h * 0.3);
    this.ctx.lineTo(-w * 0.52, -h * 0.3);
    this.ctx.lineTo(-w * 0.52, -h * 0.1);
    this.ctx.lineTo(-w * 0.38, -h * 0.1);
    
    this.ctx.moveTo(w * 0.38, -h * 0.3);
    this.ctx.lineTo(w * 0.52, -h * 0.3);
    this.ctx.lineTo(w * 0.52, -h * 0.1);
    this.ctx.lineTo(w * 0.38, -h * 0.1);
    this.ctx.stroke();
  },

  renderBuilding(s) {
    const w = s * 0.95;
    const h = s * 0.75;

    this.ctx.beginPath();
    // Foundation
    this.ctx.rect(-w/2, h/2 - 6, w, 6);
    // Main portico block
    this.ctx.rect(-w * 0.42, -h/2 + 10, w * 0.84, h * 0.75);
    // Triangular roof pediment
    this.ctx.moveTo(-w/2, -h/2 + 10);
    this.ctx.lineTo(0, -h/2 - 12);
    this.ctx.lineTo(w/2, -h/2 + 10);
    
    // Columns
    for (let i = -1.5; i <= 1.5; i += 1.0) {
      const cx = i * w * 0.22;
      this.ctx.rect(cx - 3, -h/2 + 10, 6, h * 0.75);
    }
    this.ctx.stroke();
  },

  renderBus(s) {
    const w = s * 1.1;
    const h = s * 0.6;

    this.ctx.beginPath();
    // Main carriage
    this.ctx.roundRect(-w/2, -h/2, w, h * 0.8, 6);
    
    // Windows
    const winW = w * 0.15;
    const winH = h * 0.28;
    for (let i = 0; i < 3; i++) {
      const wx = -w/2 + 12 + i * (winW + 8);
      this.ctx.rect(wx, -h/2 + 8, winW, winH);
    }

    this.ctx.stroke();

    // Wheels
    this.ctx.beginPath();
    this.ctx.arc(-w * 0.25, h * 0.3, 8, 0, Math.PI * 2);
    this.ctx.arc(w * 0.25, h * 0.3, 8, 0, Math.PI * 2);
    this.ctx.stroke();
  },

  /* =========================================================================
     ARTS, SPORTS & INNOVATION
     ========================================================================= */

  renderBrush(s) {
    const len = s * 0.95;
    const w = s * 0.15;

    this.ctx.beginPath();
    // Handle rod
    this.ctx.rect(-w/4, -len/2, w/2, len * 0.75);
    // Ferrule collar
    this.ctx.rect(-w/2, len * 0.25 - 6, w, 6);
    // Bristles tip
    this.ctx.moveTo(-w/2, len * 0.25);
    this.ctx.quadraticCurveTo(0, len/2 + 4, w/2, len * 0.25);
    this.ctx.closePath();
    this.ctx.stroke();
  },

  renderPalette(s) {
    const w = s * 0.95;
    const h = s * 0.7;

    this.ctx.beginPath();
    // Kidney curve palette body
    this.ctx.ellipse(0, 0, w/2, h/2, 0.25, 0, Math.PI * 2);
    this.ctx.stroke();

    // Thumbhole and paint blobs
    this.ctx.beginPath();
    this.ctx.arc(-w * 0.2, 0, 4, 0, Math.PI * 2);
    this.ctx.stroke();

    this.ctx.beginPath();
    this.ctx.arc(w * 0.15, -h * 0.15, 3, 0, Math.PI * 2);
    this.ctx.arc(w * 0.25, h * 0.05, 3, 0, Math.PI * 2);
    this.ctx.arc(w * 0.1, h * 0.2, 3, 0, Math.PI * 2);
    this.ctx.stroke();
  },

  renderMusicNote(s) {
    const w = s * 0.7;
    const h = s * 0.75;

    this.ctx.beginPath();
    // Stem vertical bars
    this.ctx.rect(-w/2, -h/2, 4, h * 0.85);
    this.ctx.rect(w/2, -h/2, 4, h * 0.85);
    
    // Connected top cross bar
    this.ctx.moveTo(-w/2, -h/2);
    this.ctx.lineTo(w/2, -h/2 + 4);
    this.ctx.lineTo(w/2, -h/2 - 4);
    this.ctx.lineTo(-w/2, -h/2 - 8);
    this.ctx.closePath();

    this.ctx.stroke();

    // Oval base heads
    this.ctx.beginPath();
    this.ctx.ellipse(-w/2 - 4, h * 0.35, 8, 5, -0.25, 0, Math.PI * 2);
    this.ctx.ellipse(w/2 - 4, h * 0.35, 8, 5, -0.25, 0, Math.PI * 2);
    this.ctx.fillStyle = this.ctx.strokeStyle;
    this.ctx.fill();
    this.ctx.stroke();
  },

  renderFootball(s) {
    const r = s * 0.45;
    this.ctx.beginPath();
    this.ctx.arc(0, 0, r, 0, Math.PI * 2);
    this.ctx.stroke();

    // Pentagonal facets markings
    this.ctx.beginPath();
    this.ctx.moveTo(0, -r * 0.35);
    this.ctx.lineTo(-r * 0.3, -r * 0.1);
    this.ctx.lineTo(-r * 0.2, r * 0.25);
    this.ctx.lineTo(r * 0.2, r * 0.25);
    this.ctx.lineTo(r * 0.3, -r * 0.1);
    this.ctx.closePath();

    // Radial spokes radiating out
    this.ctx.moveTo(0, -r * 0.35);
    this.ctx.lineTo(0, -r);
    this.ctx.moveTo(-r * 0.3, -r * 0.1);
    this.ctx.lineTo(-r * 0.8, -r * 0.3);
    this.ctx.moveTo(-r * 0.2, r * 0.25);
    this.ctx.lineTo(-r * 0.6, r * 0.7);
    this.ctx.moveTo(r * 0.2, r * 0.25);
    this.ctx.lineTo(r * 0.6, r * 0.7);
    this.ctx.moveTo(r * 0.3, -r * 0.1);
    this.ctx.lineTo(r * 0.8, -r * 0.3);
    this.ctx.stroke();
  },

  renderRacket(s) {
    const len = s * 0.95;
    const r = s * 0.25;

    this.ctx.beginPath();
    // Head hoop
    this.ctx.ellipse(0, -len * 0.2, r * 0.9, r, 0, 0, Math.PI * 2);
    
    // Shaft Handle rod
    this.ctx.moveTo(0, -len * 0.2 + r);
    this.ctx.lineTo(0, len/2);
    this.ctx.moveTo(-4, len/2);
    this.ctx.lineTo(4, len/2);
    this.ctx.stroke();
  },

  renderChess(s) {
    const w = s * 0.55;
    const h = s * 0.8;

    this.ctx.beginPath();
    // Pedestal base
    this.ctx.moveTo(-w * 0.8, h/2);
    this.ctx.lineTo(w * 0.8, h/2);
    // Shaft columns
    this.ctx.lineTo(w * 0.5, h/2 - 6);
    this.ctx.lineTo(w * 0.35, -h/2 + 10);
    // Castle crenellations top
    this.ctx.lineTo(w * 0.6, -h/2 + 10);
    this.ctx.lineTo(w * 0.6, -h/2);
    this.ctx.lineTo(w * 0.2, -h/2);
    this.ctx.lineTo(w * 0.2, -h/2 + 6);
    this.ctx.lineTo(-w * 0.2, -h/2 + 6);
    this.ctx.lineTo(-w * 0.2, -h/2);
    this.ctx.lineTo(-w * 0.6, -h/2);
    this.ctx.lineTo(-w * 0.6, -h/2 + 10);
    this.ctx.lineTo(-w * 0.35, -h/2 + 10);
    this.ctx.lineTo(-w * 0.5, h/2 - 6);
    this.ctx.closePath();
    this.ctx.stroke();
  },

  renderRocket(s) {
    const w = s * 0.4;
    const h = s * 0.95;

    this.ctx.beginPath();
    // Nose cone curve
    this.ctx.moveTo(-w/2, h * 0.15);
    this.ctx.quadraticCurveTo(0, -h/2, w/2, h * 0.15);
    // Fuselage cylinder
    this.ctx.lineTo(w/2, h * 0.4);
    this.ctx.lineTo(-w/2, h * 0.4);
    this.ctx.closePath();

    // Booster fins
    this.ctx.moveTo(-w/2, h * 0.25);
    this.ctx.lineTo(-w * 0.8, h * 0.45);
    this.ctx.lineTo(-w/2, h * 0.45);
    
    this.ctx.moveTo(w/2, h * 0.25);
    this.ctx.lineTo(w * 0.8, h * 0.45);
    this.ctx.lineTo(w/2, h * 0.45);
    this.ctx.stroke();
  },

  renderPlanet(s) {
    const r = s * 0.32;
    // Satellitic planet ring
    this.ctx.beginPath();
    this.ctx.ellipse(0, 0, r * 1.6, r * 0.32, -Math.PI / 8, 0, Math.PI * 2);
    this.ctx.stroke();

    // Core sphere body
    this.ctx.beginPath();
    this.ctx.arc(0, 0, r, 0, Math.PI * 2);
    this.ctx.stroke();
  },

  renderSatellite(s) {
    const w = s * 0.75;
    this.ctx.beginPath();
    // central dome body
    this.ctx.arc(0, 0, w * 0.18, 0, Math.PI * 2);
    this.ctx.stroke();

    // Left solar panel wing
    this.ctx.beginPath();
    this.ctx.moveTo(-w * 0.18, 0);
    this.ctx.lineTo(-w * 0.5, 0);
    this.ctx.rect(-w * 0.48, -w * 0.12, w * 0.3, w * 0.24);
    
    // Right solar panel wing
    this.ctx.moveTo(w * 0.18, 0);
    this.ctx.lineTo(w * 0.5, 0);
    this.ctx.rect(w * 0.18, -w * 0.12, w * 0.3, w * 0.24);
    this.ctx.stroke();
  },

  renderBrackets(s) {
    const h = s * 0.8;
    this.ctx.font = `lighter ${Math.round(h)}px sans-serif`;
    this.ctx.fillStyle = this.ctx.strokeStyle;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillText("{ }", 0, 0);
  },

  renderSineWave(s) {
    const w = s * 0.9;
    const h = s * 0.6;
    
    this.ctx.beginPath();
    this.ctx.moveTo(-w/2, 0);
    this.ctx.lineTo(w/2, 0);
    this.ctx.moveTo(0, -h/2);
    this.ctx.lineTo(0, h/2);
    this.ctx.stroke();

    this.ctx.beginPath();
    for (let x = -w/2; x <= w/2; x += 2) {
      const radians = (x / w) * Math.PI * 4;
      const y = Math.sin(radians) * (h * 0.35);
      if (x === -w/2) this.ctx.moveTo(x, y);
      else this.ctx.lineTo(x, y);
    }
    this.ctx.stroke();
  },

  renderMatrix(s) {
    const w = s * 0.7;
    const h = s * 0.7;

    this.ctx.beginPath();
    this.ctx.moveTo(-w/2 + 5, -h/2);
    this.ctx.lineTo(-w/2, -h/2);
    this.ctx.lineTo(-w/2, h/2);
    this.ctx.lineTo(-w/2 + 5, h/2);

    this.ctx.moveTo(w/2 - 5, -h/2);
    this.ctx.lineTo(w/2, -h/2);
    this.ctx.lineTo(w/2, h/2);
    this.ctx.lineTo(w/2 - 5, h/2);
    this.ctx.stroke();

    this.ctx.fillStyle = this.ctx.strokeStyle;
    const offsets = [-h * 0.25, h * 0.25];
    offsets.forEach(dx => {
      offsets.forEach(dy => {
        this.ctx.beginPath();
        this.ctx.arc(dx, dy, 2, 0, Math.PI * 2);
        this.ctx.fill();
      });
    });
  },

  /**
   * Stop rendering frames
   */
  destroy() {
    this.pause();
    this.isActive = false;
    if (this._cleanupEvents) {
      this._cleanupEvents();
      this._cleanupEvents = null;
    }
    this.objectPool = [];
  },

  /**
   * Pause frame loop
   */
  pause() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  },

  /**
   * Resume frame loop
   */
  resume() {
    if (this.isActive && !this.animationFrameId) {
      this.animate();
    }
  }
};
