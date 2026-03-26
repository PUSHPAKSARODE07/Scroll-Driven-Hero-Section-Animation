/* ============================================================
   ITZFIZZ — Scroll Hero  |  main.js
   GSAP-powered intro + ScrollTrigger scroll animations
   ============================================================ */

gsap.registerPlugin(ScrollTrigger);

/* ────────────────────────────────────────────────────────── */
/*  0.  Utility                                               */
/* ────────────────────────────────────────────────────────── */
const $ = sel => document.querySelector(sel);
const $$ = sel => [...document.querySelectorAll(sel)];

/* ────────────────────────────────────────────────────────── */
/*  1.  Custom Cursor                                         */
/* ────────────────────────────────────────────────────────── */
const cursorDot  = $('#cursor-dot');
const cursorRing = $('#cursor-ring');

let mouseX = 0, mouseY = 0;
let ringX  = 0, ringY  = 0;

window.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  gsap.set(cursorDot, { x: mouseX, y: mouseY });
});

/* Lerp the ring for buttery trail */
function lerpCursor() {
  ringX = gsap.utils.interpolate(ringX, mouseX, 0.12);
  ringY = gsap.utils.interpolate(ringY, mouseY, 0.12);
  gsap.set(cursorRing, { x: ringX, y: ringY });
  requestAnimationFrame(lerpCursor);
}
lerpCursor();

/* ────────────────────────────────────────────────────────── */
/*  2.  Build headline letters                                */
/* ────────────────────────────────────────────────────────── */
const HEADLINE = 'WELCOME ITZFIZZ';
const headlineWrapper = $('#headline-wrapper');

function buildHeadline() {
  HEADLINE.split('').forEach(char => {
    const el = document.createElement('span');
    if (char === ' ') {
      el.classList.add('headline-letter', 'space');
      el.setAttribute('aria-hidden', 'true');
    } else {
      el.classList.add('headline-letter', 'animate-gpu');
      el.textContent = char;
      el.setAttribute('data-char', char);
    }
    headlineWrapper.appendChild(el);
  });
}
buildHeadline();

/* ────────────────────────────────────────────────────────── */
/*  3.  Loading gate — small splash before reveal            */
/* ────────────────────────────────────────────────────────── */
function startIntro() {
  const letters  = $$('.headline-letter:not(.space)');
  const statItems = $$('.stat-item');
  const carImg   = $('#car-img');

  /* Master intro timeline */
  const tl = gsap.timeline({
    defaults: { ease: 'expo.out', duration: 1 },
    onComplete: () => {
      /* trigger stat bar fill after intro */
      $$('.stat-bar-fill').forEach(bar => {
        bar.style.width = bar.style.getPropertyValue('--w') ||
          getComputedStyle(bar).getPropertyValue('--w');
      });
    }
  });

  /* — Nav — */
  tl.to('#nav-logo',   { opacity: 1, y: 0, duration: 0.8 }, 0.2)
    .to('#nav-links',  { opacity: 1, y: 0, duration: 0.8 }, 0.3)
    .to('#nav-cta',    { opacity: 1, y: 0, duration: 0.8 }, 0.4);

  /* — Letters stagger left → right — */
  tl.to(letters, {
    opacity: 1,
    x: 0,
    stagger: { each: 0.055, ease: 'power2.inOut' },
    duration: 0.7,
    ease: 'expo.out',
  }, 0.5);

  /* — Car entrance — */
  tl.to(carImg, {
    opacity: 1,
    scale: 1,
    y: 0,
    duration: 1.4,
    ease: 'expo.out',
  }, 0.7);

  /* — Stats stagger — */
  tl.to(statItems, {
    opacity: 1,
    x: 0,
    stagger: 0.12,
    duration: 0.9,
    ease: 'expo.out',
    onStart() {
      statItems.forEach(s => s.classList.add('revealed'));
    }
  }, 1.0);

  /* — Scroll CTA — */
  tl.to('#scroll-cta', { opacity: 1, y: 0, duration: 0.8 }, 1.5);
}

/* Kick off after fonts / image likely loaded */
document.fonts.ready.then(() => {
  /* tiny delay so GPU layers are painted */
  setTimeout(startIntro, 120);
});

/* ────────────────────────────────────────────────────────── */
/*  4.  Scroll-driven car animation                           */
/* ────────────────────────────────────────────────────────── */
function initScrollAnimations() {
  const carWrapper  = $('#car-wrapper');
  const carImg      = $('#car-img');
  const speedLines  = $('#speed-lines');
  const outroReveal = $('#outro-reveal');
  const outroText   = $('#outro-text');

  /* ── 4a.  Hero pin + car drive-through ─── */
  const scrollTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: '+=250%',           /* 2.5× viewport of scroll */
      scrub: 1.4,              /* lag for natural feel */
      pin: true,
      pinSpacing: false,
      anticipatePin: 1,
    }
  });

  /* Phase 1: car drifts right + scales up slightly (entering bend) */
  scrollTl
    .to(carWrapper, {
      x: '28vw',
      rotation: 8,
      scale: 1.08,
      ease: 'none',
      duration: 1,
    }, 0)
    /* Subtle brightness bump */
    .to(carImg, {
      filter: 'drop-shadow(0 40px 80px rgba(0,0,0,.9)) drop-shadow(0 0 60px rgba(232,255,71,.22)) brightness(1.08)',
      ease: 'none',
      duration: 1,
    }, 0)

  /* Phase 2: car swings back left + pushes forward */
    .to(carWrapper, {
      x: '-30vw',
      rotation: -6,
      scale: 0.96,
      ease: 'none',
      duration: 1.8,
    }, 1)

  /* Phase 3: settle back to center, grow into screen */
    .to(carWrapper, {
      x: '0vw',
      rotation: 0,
      scale: 1.2,
      ease: 'none',
      duration: 1.4,
    }, 2.8)
    .to(carImg, {
      filter: 'drop-shadow(0 60px 120px rgba(0,0,0,.95)) drop-shadow(0 0 80px rgba(232,255,71,.35)) brightness(1.15)',
      ease: 'none',
      duration: 1,
    }, 2.8);

  /* Speed lines appear when moving fast */
  ScrollTrigger.create({
    trigger: '#scroll-spacer',
    start: 'top 80%',
    end: 'top 20%',
    scrub: true,
    onEnter()  { gsap.to(speedLines, { opacity: 1, duration: 0.3 }); },
    onLeave()  { gsap.to(speedLines, { opacity: 0, duration: 0.5 }); },
    onEnterBack() { gsap.to(speedLines, { opacity: 1, duration: 0.3 }); },
    onLeaveBack() { gsap.to(speedLines, { opacity: 0, duration: 0.5 }); },
  });

  /* ── 4b.  Letters parallax ─── */
  const letters = $$('.headline-letter:not(.space)');
  ScrollTrigger.create({
    trigger: '#hero',
    start: 'top top',
    end: '+=150%',
    scrub: 1.8,
    onUpdate(self) {
      const p = self.progress;
      letters.forEach((l, i) => {
        const offset = (i % 2 === 0 ? -1 : 1) * p * 24;
        gsap.set(l, { y: offset, opacity: 1 - p * 0.6 });
      });
    }
  });

  /* ── 4c.  Stats fade out on scroll ─── */
  const stats = $$('.stat-item');
  ScrollTrigger.create({
    trigger: '#hero',
    start: 'top top',
    end: '+=80%',
    scrub: 1.2,
    onUpdate(self) {
      const p = self.progress;
      stats.forEach((s, i) => {
        const delay = i * 0.05;
        const op = Math.max(0, 1 - (p - delay) * 3);
        const tx = p * 40;
        gsap.set(s, { opacity: op, x: tx });
      });
    }
  });

  /* ── 4d.  Outro text reveal ─── */
  ScrollTrigger.create({
    trigger: '#scroll-spacer',
    start: '60% center',
    end: '90% center',
    scrub: 1,
    onUpdate(self) {
      const p = self.progress;
      gsap.set(outroReveal, {
        opacity: p,
        pointerEvents: p > 0.1 ? 'auto' : 'none',
      });
      gsap.set(outroText, {
        color: `rgba(255,255,255,${p * 0.8})`,
        letterSpacing: `${0.15 + p * 0.3}em`,
      });
    }
  });

  /* ── 4e.  Section Two reveal ─── */
  gsap.fromTo('.section-tag', { opacity: 0, y: 30 }, {
    opacity: 1, y: 0, duration: 1,
    scrollTrigger: { trigger: '#section-two', start: 'top 75%', toggleActions: 'play none none reverse' }
  });

  gsap.fromTo('.section-heading', { opacity: 0, y: 60 }, {
    opacity: 1, y: 0, duration: 1.2, ease: 'expo.out',
    scrollTrigger: { trigger: '#section-two', start: 'top 70%', toggleActions: 'play none none reverse' }
  });

  gsap.fromTo('.section-body', { opacity: 0, y: 30 }, {
    opacity: 1, y: 0, duration: 1,
    scrollTrigger: { trigger: '#section-two', start: 'top 65%', toggleActions: 'play none none reverse' }
  });

  gsap.fromTo('.section-ctas', { opacity: 0, y: 20 }, {
    opacity: 1, y: 0, duration: 0.8, delay: 0.15,
    scrollTrigger: { trigger: '#section-two', start: 'top 62%', toggleActions: 'play none none reverse' }
  });
}

/* Init scroll after small delay to not fight intro */
setTimeout(initScrollAnimations, 200);

/* ────────────────────────────────────────────────────────── */
/*  5.  Navbar scroll state                                   */
/* ────────────────────────────────────────────────────────── */
ScrollTrigger.create({
  start: 'top -80px',
  onEnter()    { $('#navbar').classList.add('scrolled'); },
  onLeaveBack(){ $('#navbar').classList.remove('scrolled'); },
});

/* ────────────────────────────────────────────────────────── */
/*  6.  Parallax mouse tilt on car                            */
/* ────────────────────────────────────────────────────────── */
(function initMouseTilt() {
  const hero = $('#hero');
  const car  = $('#car-wrapper');

  let targetRX = 0, targetRY = 0;
  let currentRX = 0, currentRY = 0;

  hero.addEventListener('mousemove', e => {
    const rect = hero.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width  - 0.5;   /* -0.5 → 0.5 */
    const ny = (e.clientY - rect.top)  / rect.height - 0.5;
    targetRX = ny * -8;    /* tilt up/down */
    targetRY = nx *  10;   /* tilt left/right */
  });

  hero.addEventListener('mouseleave', () => {
    targetRX = 0;
    targetRY = 0;
  });

  function tiltLoop() {
    currentRX = gsap.utils.interpolate(currentRX, targetRX, 0.07);
    currentRY = gsap.utils.interpolate(currentRY, targetRY, 0.07);
    gsap.set(car, {
      rotationX: currentRX,
      rotationY: currentRY,
      transformPerspective: 900,
    });
    requestAnimationFrame(tiltLoop);
  }
  tiltLoop();
})();

/* ────────────────────────────────────────────────────────── */
/*  7.  Stat counter roll-up animation                        */
/* ────────────────────────────────────────────────────────── */
function rollUp(el, target, duration = 1.6) {
  const obj = { val: 0 };
  gsap.to(obj, {
    val: target,
    duration,
    ease: 'power3.out',
    onUpdate() {
      el.textContent = Math.round(obj.val);
    }
  });
}

/* Trigger on scroll into view */
ScrollTrigger.create({
  trigger: '#stats-column',
  start: 'top 80%',
  once: true,
  onEnter() {
    const targets = [
      { el: document.querySelectorAll('.stat-number')[0].firstChild, val: 58 },
      { el: document.querySelectorAll('.stat-number')[1].firstChild, val: 23 },
      { el: document.querySelectorAll('.stat-number')[2].firstChild, val: 27 },
      { el: document.querySelectorAll('.stat-number')[3].firstChild, val: 40 },
    ];
    targets.forEach(({ el, val }) => {
      if (el && el.nodeType === Node.TEXT_NODE) {
        /* wrap in span for targeting */
        const span = document.createElement('span');
        span.textContent = '0';
        el.parentNode.insertBefore(span, el);
        el.parentNode.removeChild(el);
        rollUp(span, val, 1.8);
      }
    });
  }
});

/* ────────────────────────────────────────────────────────── */
/*  8.  Stat bar fill trigger                                  */
/* ────────────────────────────────────────────────────────── */
ScrollTrigger.create({
  trigger: '#stats-column',
  start: 'top 85%',
  once: true,
  onEnter() {
    $$('.stat-bar-fill').forEach(bar => {
      const w = getComputedStyle(bar).getPropertyValue('--w').trim();
      gsap.to(bar, { width: w, duration: 1.6, ease: 'expo.out', delay: 0.2 });
    });
  }
});

/* ────────────────────────────────────────────────────────── */
/*  9.  Reduce motion support                                  */
/* ────────────────────────────────────────────────────────── */
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.globalTimeline.timeScale(3);
}
