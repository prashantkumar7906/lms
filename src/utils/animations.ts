import anime from '../lib/anime';

/**
 * Animate a numeric value counter smoothly from start to target.
 */
export function animateCounter(
  targetEl: HTMLElement | null,
  start: number,
  end: number,
  duration = 2000,
  prefix = '',
  suffix = '',
  decimals = 0
) {
  if (!targetEl) return null;
  const obj = { val: start };
  return anime({
    targets: obj,
    val: end,
    round: decimals === 0 ? 1 : Math.pow(10, decimals),
    easing: 'easeOutExpo',
    duration,
    update: () => {
      const formatted = decimals === 0
        ? Math.round(obj.val).toLocaleString()
        : obj.val.toFixed(decimals);
      targetEl.textContent = `${prefix}${formatted}${suffix}`;
    },
  });
}

/**
 * Stagger fade-in animation for lists, grid cards, and badges.
 */
export function animateStaggerFadeIn(
  targets: string | HTMLElement[] | NodeList,
  options?: { delay?: number; translateY?: number; duration?: number; staggerMs?: number }
) {
  const { delay = 100, translateY = 16, duration = 700, staggerMs = 60 } = options || {};
  return anime({
    targets,
    opacity: [0, 1],
    translateY: [translateY, 0],
    easing: 'easeOutCubic',
    duration,
    delay: anime.stagger(staggerMs, { start: delay }),
  });
}

/**
 * Natural floating physics for hero badges, cards, or ambient elements.
 */
export function animateFloatingPhysics(
  target: HTMLElement | string,
  options?: { distance?: number; duration?: number; rotateDeg?: number; delay?: number }
) {
  const { distance = 8, duration = 4500, rotateDeg = 1.5, delay = 0 } = options || {};
  return anime({
    targets: target,
    translateY: [-distance / 2, distance / 2],
    rotateZ: [-rotateDeg, rotateDeg],
    direction: 'alternate',
    loop: true,
    easing: 'easeInOutSine',
    duration,
    delay,
  });
}

/**
 * Pulse glow effect for SLA indicator, live beacon, or CTA highlight.
 */
export function animatePulseGlow(target: HTMLElement | string) {
  return anime({
    targets: target,
    scale: [1, 1.04, 1],
    easing: 'easeInOutSine',
    duration: 2600,
    direction: 'alternate',
    loop: true,
  });
}

/**
 * Soothing fluid harmonic sine wave on canvas.
 * Creates an ultra-smooth, peaceful ribbon wave that breathes in the background.
 */
export function initFluidHarmonics(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const handleResize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };
  window.addEventListener('resize', handleResize);

  let step = 0;
  let animId: number;

  const lines = [
    { freq: 0.0012, amp: 65, speed: 0.007, color: 'rgba(57, 168, 65, 0.12)', offset: 0, lineWidth: 2 },
    { freq: 0.0018, amp: 85, speed: 0.005, color: 'rgba(59, 130, 246, 0.10)', offset: 2.5, lineWidth: 1.5 },
    { freq: 0.0009, amp: 110, speed: 0.004, color: 'rgba(123, 97, 255, 0.08)', offset: 4.8, lineWidth: 1.5 },
    { freq: 0.0015, amp: 50, speed: 0.009, color: 'rgba(57, 168, 65, 0.07)', offset: 1.2, lineWidth: 1 },
  ];

  const render = () => {
    ctx.clearRect(0, 0, width, height);
    step += 1;

    const centerY = height * 0.48;

    lines.forEach(line => {
      ctx.beginPath();
      ctx.lineWidth = line.lineWidth;
      ctx.strokeStyle = line.color;

      for (let x = 0; x <= width; x += 6) {
        const y = centerY + Math.sin(x * line.freq + step * line.speed + line.offset) * line.amp
          + Math.cos(x * (line.freq * 0.7) + step * (line.speed * 0.6)) * (line.amp * 0.4);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });

    animId = requestAnimationFrame(render);
  };

  render();

  return () => {
    window.removeEventListener('resize', handleResize);
    cancelAnimationFrame(animId);
  };
}

/**
 * Smooth accordion expand / collapse for FAQs.
 */
export function animateAccordion(
  element: HTMLElement,
  isOpen: boolean,
  onComplete?: () => void
) {
  if (isOpen) {
    element.style.display = 'block';
    element.style.height = '0px';
    element.style.opacity = '0';
    element.style.overflow = 'hidden';
    const targetHeight = element.scrollHeight;
    
    anime({
      targets: element,
      height: [0, targetHeight],
      opacity: [0, 1],
      duration: 300,
      easing: 'easeOutQuart',
      complete: () => {
        element.style.height = 'auto';
        element.style.overflow = 'visible';
        onComplete?.();
      },
    });
  } else {
    element.style.overflow = 'hidden';
    anime({
      targets: element,
      height: [element.scrollHeight, 0],
      opacity: [1, 0],
      duration: 250,
      easing: 'easeInQuart',
      complete: () => {
        element.style.display = 'none';
        onComplete?.();
      },
    });
  }
}

/**
 * Trigger confetti burst particle animation using pure HTML5 canvas and anime.js.
 */
export function triggerConfettiBurst(canvasEl: HTMLCanvasElement) {
  const ctx = canvasEl.getContext('2d');
  if (!ctx) return;

  const width = (canvasEl.width = canvasEl.offsetWidth || window.innerWidth);
  const height = (canvasEl.height = canvasEl.offsetHeight || window.innerHeight);

  const colors = ['#39a841', '#3b82f6', '#7b61ff', '#f5824e', '#fbbf24', '#ec4899', '#06b6d4'];
  const particleCount = 80;
  const particles: Array<{
    x: number;
    y: number;
    size: number;
    color: string;
    vx: number;
    vy: number;
    rotation: number;
    rotationSpeed: number;
    opacity: number;
    shape: 'rect' | 'circle';
  }> = [];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: width / 2 + (Math.random() - 0.5) * 60,
      y: height / 2 + (Math.random() - 0.5) * 50,
      size: Math.random() * 8 + 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 14,
      vy: (Math.random() - 0.85) * 16 - 3,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 10,
      opacity: 1,
      shape: Math.random() > 0.5 ? 'rect' : 'circle',
    });
  }

  const animObj = { progress: 0 };

  anime({
    targets: animObj,
    progress: 1,
    duration: 2400,
    easing: 'easeOutQuad',
    update: () => {
      ctx.clearRect(0, 0, width, height);
      const gravity = 0.35;

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += gravity;
        p.vx *= 0.985;
        p.rotation += p.rotationSpeed;
        p.opacity = Math.max(0, 1 - animObj.progress * 1.1);

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;

        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });
    },
    complete: () => {
      ctx.clearRect(0, 0, width, height);
    },
  });
}

/**
 * 404 Orbiting Particle & Ring Animation
 */
export function animate404Scene(
  orbEl: HTMLElement | null,
  ringEl: HTMLElement | null,
  starsEl: HTMLElement | null
) {
  if (orbEl) {
    anime({
      targets: orbEl,
      translateY: [-10, 10],
      direction: 'alternate',
      loop: true,
      easing: 'easeInOutSine',
      duration: 3600,
    });
  }

  if (ringEl) {
    anime({
      targets: ringEl,
      rotateZ: [0, 360],
      loop: true,
      easing: 'linear',
      duration: 20000,
    });
  }

  if (starsEl) {
    anime({
      targets: starsEl.querySelectorAll('.star-dot'),
      opacity: [
        { value: [0.3, 0.9], duration: 1600, easing: 'easeInOutQuad' },
        { value: [0.9, 0.3], duration: 1600, easing: 'easeInOutQuad' },
      ],
      delay: anime.stagger(250, { from: 'center' }),
      loop: true,
    });
  }
}
