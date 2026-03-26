// pages/index.jsx  — Next.js + Tailwind + GSAP
// npm install gsap  →  then drop this file in pages/

'use client';

import { useEffect, useRef } from 'react';
import Head from 'next/head';

const HEADLINE = 'WELCOME ITZFIZZ';

const STATS = [
  { num: 58, accent: true,  label: 'Increase in\npick up point use' },
  { num: 23, accent: false, label: 'Decreased in\ncustomer phone calls' },
  { num: 27, accent: true,  label: 'Increase in\npick up point use' },
  { num: 40, accent: false, label: 'Decreased in\ncustomer phone calls' },
];

export default function Home() {
  const heroRef       = useRef(null);
  const carWrapRef    = useRef(null);
  const carImgRef     = useRef(null);
  const lettersRef    = useRef([]);
  const statsRef      = useRef([]);
  const scrollCtaRef  = useRef(null);
  const navLogoRef    = useRef(null);
  const navLinksRef   = useRef(null);
  const navCtaRef     = useRef(null);
  const speedLinesRef = useRef(null);
  const cursorDotRef  = useRef(null);
  const cursorRingRef = useRef(null);

  useEffect(() => {
    /* Dynamic import so GSAP only runs client-side */
    let ctx;
    (async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {

        /* ── Cursor ── */
        let mx = 0, my = 0, rx = 0, ry = 0;
        window.addEventListener('mousemove', e => {
          mx = e.clientX; my = e.clientY;
          gsap.set(cursorDotRef.current, { x: mx, y: my });
        });
        const cursorLoop = () => {
          rx = gsap.utils.interpolate(rx, mx, 0.12);
          ry = gsap.utils.interpolate(ry, my, 0.12);
          gsap.set(cursorRingRef.current, { x: rx, y: ry });
          requestAnimationFrame(cursorLoop);
        };
        cursorLoop();

        /* ── Intro Timeline ── */
        const tl = gsap.timeline({ defaults: { ease: 'expo.out', duration: 1 } });

        tl.to(navLogoRef.current,  { opacity: 1, duration: 0.8 }, 0.2)
          .to(navLinksRef.current, { opacity: 1, duration: 0.8 }, 0.3)
          .to(navCtaRef.current,   { opacity: 1, duration: 0.8 }, 0.4)
          .to(lettersRef.current, {
            opacity: 1, x: 0,
            stagger: { each: 0.055, ease: 'power2.inOut' },
            duration: 0.7,
          }, 0.5)
          .to(carImgRef.current, {
            opacity: 1, scale: 1, y: 0, duration: 1.4,
          }, 0.7)
          .to(statsRef.current, {
            opacity: 1, x: 0, stagger: 0.12, duration: 0.9,
          }, 1.0)
          .to(scrollCtaRef.current, { opacity: 1, duration: 0.8 }, 1.5);

        /* ── Scroll: car drive ── */
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: '+=250%',
            scrub: 1.4,
            pin: true,
            pinSpacing: false,
            anticipatePin: 1,
          }
        });

        scrollTl
          .to(carWrapRef.current, { x: '28vw', rotation: 8,  scale: 1.08, ease: 'none', duration: 1 }, 0)
          .to(carWrapRef.current, { x: '-30vw', rotation: -6, scale: 0.96, ease: 'none', duration: 1.8 }, 1)
          .to(carWrapRef.current, { x: '0vw',  rotation: 0,  scale: 1.2,  ease: 'none', duration: 1.4 }, 2.8);

        /* ── Mouse tilt ── */
        let trx = 0, try_ = 0, crx = 0, cry = 0;
        heroRef.current.addEventListener('mousemove', e => {
          const r = heroRef.current.getBoundingClientRect();
          const nx = (e.clientX - r.left)  / r.width  - 0.5;
          const ny = (e.clientY - r.top)   / r.height - 0.5;
          trx = ny * -8; try_ = nx * 10;
        });
        heroRef.current.addEventListener('mouseleave', () => { trx = 0; try_ = 0; });
        const tiltLoop = () => {
          crx = gsap.utils.interpolate(crx, trx, 0.07);
          cry = gsap.utils.interpolate(cry, try_, 0.07);
          gsap.set(carWrapRef.current, { rotationX: crx, rotationY: cry, transformPerspective: 900 });
          requestAnimationFrame(tiltLoop);
        };
        tiltLoop();

        /* ── Stat bar fill ── */
        ScrollTrigger.create({
          trigger: '#stats-col',
          start: 'top 85%',
          once: true,
          onEnter() {
            document.querySelectorAll('.stat-bar-fill').forEach(bar => {
              const w = getComputedStyle(bar).getPropertyValue('--w').trim();
              gsap.to(bar, { width: w, duration: 1.6, ease: 'expo.out', delay: 0.2 });
            });
          }
        });

      });
    })();

    return () => ctx && ctx.revert();
  }, []);

  return (
    <>
      <Head>
        <title>ITZFIZZ — Scroll Hero</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />
      </Head>

      {/* Cursor */}
      <div ref={cursorDotRef}  className="cursor-dot"  />
      <div ref={cursorRingRef} className="cursor-ring" />

      {/* Noise */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Nav */}
      <nav className="fixed top-0 left-0 w-full z-50 px-8 md:px-16 py-6 flex items-center justify-between
                      bg-gradient-to-b from-black/90 to-transparent">
        <div ref={navLogoRef} className="font-['Bebas_Neue'] text-2xl tracking-[0.25em] opacity-0">
          ITZFIZZ
        </div>
        <ul ref={navLinksRef} className="hidden md:flex gap-10 text-xs tracking-[0.2em] uppercase
                                         text-white/50 font-['Space_Mono'] opacity-0">
          {['Services','Work','About','Contact'].map(l => (
            <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
          ))}
        </ul>
        <button ref={navCtaRef}
          className="opacity-0 hidden md:block border border-[#e8ff47]/60 text-[#e8ff47]
                     text-xs tracking-[0.2em] uppercase font-['Space_Mono'] px-5 py-2
                     hover:bg-[#e8ff47] hover:text-black transition-all">
          Get Started
        </button>
      </nav>

      {/* Hero */}
      <section ref={heroRef}
        className="relative w-full h-screen flex items-center overflow-hidden bg-[#080808]">

        {/* Glow */}
        <div className="absolute inset-0 pointer-events-none
          bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(232,255,71,.04),transparent_70%)]" />

        {/* Grid */}
        <div className="absolute inset-0 pointer-events-none grid-bg opacity-30" />

        {/* Headline */}
        <div className="absolute left-0 top-0 h-full flex flex-col justify-center pl-8 md:pl-16 z-20 pt-20">
          <div className="flex flex-col">
            {HEADLINE.split('').map((char, i) =>
              char === ' ' ? (
                <span key={i} className="block" style={{ height: 'clamp(1.2rem,2.2vw,2.6rem)' }} />
              ) : (
                <span
                  key={i}
                  ref={el => lettersRef.current[lettersRef.current.length] = el}
                  className="font-['Bebas_Neue'] text-[clamp(2.4rem,4.5vw,5.2rem)] leading-none
                             opacity-0 -translate-x-10 will-change-transform block py-[0.02em]"
                  style={{ letterSpacing: '0.05em' }}
                >
                  {char}
                </span>
              )
            )}
          </div>
        </div>

        {/* Car */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div ref={carWrapRef} className="relative will-change-transform"
               style={{ width: 'clamp(340px,58vw,860px)' }}>
            <img
              ref={carImgRef}
              src="https://paraschaturvedi.github.io/car-scroll-animation/McLaren%20720S%202022%20top%20view.png"
              alt="McLaren 720S top view"
              className="w-full opacity-0 scale-[0.85] translate-y-8 will-change-transform
                         drop-shadow-[0_40px_80px_rgba(0,0,0,.9)]"
              draggable={false}
            />
            <div ref={speedLinesRef} className="speed-lines absolute inset-0 pointer-events-none opacity-0" />
          </div>
        </div>

        {/* Stats */}
        <div id="stats-col"
          className="absolute right-0 top-0 h-full flex flex-col justify-center pr-8 md:pr-16 z-20 pt-20">
          <div className="flex flex-col gap-8">
            {STATS.map((s, i) => (
              <div
                key={i}
                ref={el => statsRef.current[i] = el}
                className="opacity-0 translate-x-8 will-change-transform"
              >
                <div className={`font-['Bebas_Neue'] text-5xl md:text-6xl leading-none ${s.accent ? 'text-[#e8ff47]' : 'text-white/90'}`}>
                  {s.num}<span className="text-3xl">{s.accent ? '%' : <span className="text-white/40">%</span>}</span>
                </div>
                <div className="text-xs tracking-[0.18em] uppercase text-white/40 font-['Space_Mono'] mt-2 max-w-[140px] whitespace-pre-line">
                  {s.label}
                </div>
                <div className="mt-3 h-px bg-white/[0.08] relative overflow-hidden">
                  <div
                    className={`stat-bar-fill absolute left-0 top-0 h-full w-0 ${s.accent ? 'bg-[#e8ff47]' : 'bg-white/30'}`}
                    style={{ '--w': `${s.num}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll CTA */}
        <div ref={scrollCtaRef}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 z-20">
          <span className="text-[10px] tracking-[0.3em] uppercase font-['Space_Mono'] text-white/30">Scroll</span>
          <div className="w-7 h-11 border border-white/15 rounded-full flex items-start justify-center pt-1.5 overflow-hidden">
            <div className="w-1 h-2 rounded-full bg-[#e8ff47] animate-bounce" />
          </div>
        </div>
      </section>

      {/* Scroll spacer */}
      <section className="relative w-full" style={{ height: '300vh' }} />

      {/* Section two */}
      <section className="relative min-h-screen w-full flex items-center justify-center px-8 md:px-24 bg-[#080808]">
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="section-tag font-['Space_Mono'] text-xs tracking-[0.3em] text-[#e8ff47] uppercase mb-6 opacity-0">
            — The Platform —
          </p>
          <h2 className="section-heading font-['Bebas_Neue'] text-[12vw] md:text-[9vw] tracking-[0.08em] leading-none opacity-0">
            REINVENT<br/>DELIVERY
          </h2>
          <p className="section-body mt-8 text-sm md:text-base text-white/40 max-w-lg mx-auto opacity-0 leading-relaxed">
            ITZFIZZ reimagines last-mile logistics — blending real-time intelligence with physical precision.
          </p>
        </div>
      </section>

      <style jsx global>{`
        body { cursor: none; background: #080808; overflow-x: hidden; }
        .cursor-dot {
          position: fixed; width: 6px; height: 6px; border-radius: 50%;
          background: #e8ff47; pointer-events: none; z-index: 9999;
          transform: translate(-50%,-50%); mix-blend-mode: difference;
        }
        .cursor-ring {
          position: fixed; width: 36px; height: 36px; border-radius: 50%;
          border: 1px solid rgba(232,255,71,.5); pointer-events: none; z-index: 9998;
          transform: translate(-50%,-50%);
        }
        .noise-overlay {
          position: fixed; inset: 0; z-index: 1; pointer-events: none; opacity: 0.04;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
          background-size: 180px;
        }
        .grid-bg {
          background-image: linear-gradient(rgba(255,255,255,.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.025) 1px, transparent 1px);
          background-size: 80px 80px;
        }
        .speed-lines::before, .speed-lines::after {
          content: ''; position: absolute; top: 50%; width: 120%; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(232,255,71,.15), transparent);
          animation: speedLine 1.4s linear infinite;
        }
        .speed-lines::after { top: 45%; animation-delay: 0.7s; }
        @keyframes speedLine {
          0% { transform: translateX(-100%) translateY(-50%); }
          100% { transform: translateX(100%) translateY(-50%); }
        }
        .stat-bar-fill { transition: width 1.4s cubic-bezier(0.16,1,0.3,1); }
      `}</style>
    </>
  );
}
