# ITZFIZZ — Scroll-Driven Hero Section Animation

> Premium scroll-based hero animation built with HTML · CSS · JavaScript · GSAP

---

## 🚀 Live Demo
Deploy `index.html` → works on **GitHub Pages** out-of-the-box (zero build step).

---

## ✨ Features

| Feature | Implementation |
|---|---|
| **Scroll-driven car animation** | GSAP `ScrollTrigger` — scrub-tied, not time-based |
| **Staggered intro animations** | GSAP timeline with `stagger`, `expo.out` easing |
| **Mouse parallax / tilt** | `requestAnimationFrame` lerp + `rotationX/Y` |
| **Stat counter roll-up** | GSAP numeric tween |
| **Custom cursor** | RAF lerp ring + dot |
| **Noise grain overlay** | SVG `feTurbulence` data URI |
| **Navbar scroll state** | `ScrollTrigger.create` class toggle |
| **Accessibility** | `prefers-reduced-motion` handled |

---

## 📁 Structure

```
itzfizz-hero/
├── index.html           ← Main page (Tailwind CDN, GSAP CDN)
├── assets/
│   ├── css/style.css    ← All custom styles & CSS variables
│   └── js/main.js       ← GSAP intro + scroll animations
└── README.md
```

---

## 🏗  Tech Stack

- **HTML5 / CSS3** — semantic markup, CSS custom properties
- **Tailwind CSS** (CDN) — utility classes for layout
- **GSAP 3 + ScrollTrigger** (CDN) — all animations
- **Google Fonts** — Bebas Neue (display) + Space Mono + DM Sans

---

## 🖥  GitHub Pages Deployment

1. Push the project to a GitHub repository.
2. Go to **Settings → Pages**.
3. Set source to `main` branch, `/ (root)`.
4. Your site will be live at `https://<username>.github.io/<repo>/`.

---

## ⚙️  Next.js / React Port (Optional)

To run as a Next.js project:

```bash
npx create-next-app@latest itzfizz-next --js --tailwind --no-app
cd itzfizz-next
npm install gsap
```

Copy `index.html` content into `pages/index.js` as a React component.  
Move `style.css` to `styles/globals.css`.  
Move animation logic to a `useEffect` hook in the page component.  
Reference example `pages/index.jsx` in the `nextjs/` folder.

---

## 🎨 Design Direction

Dark luxury automotive editorial. Key choices:
- **`#080808`** near-black background
- **`#e8ff47`** electric yellow-green accent (speed / electric / precision)
- **Bebas Neue** — industrial display for headline letters
- **Space Mono** — technical mono for stats and labels
- Grid overlay + noise grain for depth and tactility
- Scan-line animation to reinforce the tech-precision feel

---

## 📜 Animation Architecture

```
Page Load
└── GSAP master timeline (0.5s delay)
    ├── Nav items fade in              (0.2s – 0.4s)
    ├── Headline letters stagger in    (0.5s, 55ms between each)
    ├── Car scales + fades in          (0.7s)
    ├── Stats slide in from right      (1.0s, 120ms between each)
    └── Scroll CTA appears             (1.5s)

On Scroll (scrub: 1.4)
└── ScrollTrigger pin #hero (300vh scroll range)
    ├── Phase 1  (0–1):  Car drifts right +8° rotation
    ├── Phase 2  (1–2.8): Car swings left  –6° rotation
    └── Phase 3  (2.8–4.2): Car returns to center, scales up
    
Parallax
├── Letters drift vertically with scroll (±24px)
├── Stats fade out + translate right
└── Mouse tilt: rotationX/Y lerp at 0.07 per frame
```
