const { compile } = require('@tailwindcss/node');
const fs = require('fs');

async function buildCss() {
  const compiler = await compile('@import "tailwindcss";', {
    base: __dirname,
    onDependency() {}
  });

  const pageContent = fs.readFileSync('./app/page.tsx', 'utf-8');
  const layoutContent = fs.readFileSync('./app/layout.tsx', 'utf-8');
  
  // Extract candidates
  const combined = pageContent + ' ' + layoutContent;
  const matches = combined.match(/[a-zA-Z0-9_\-\[\]#:\/%]+/g) || [];
  
  // Additional candidates for responsive & interactive states
  const extraCandidates = [
    'hover:-translate-y-1', 'active:translate-y-0.5', 'active:translate-x-0.5',
    'border-1.5', 'border-2', 'rounded-[28px]', 'rounded-[32px]', 'rounded-[40px]',
    'shadow-[4px_4px_0_#1A1A1A]', 'shadow-[3px_3px_0_#1A1A1A]', 'shadow-[2px_2px_0_#1A1A1A]',
    'shadow-[0_16px_0_#1A1A1A]', 'shadow-[0_12px_0_#1A1A1A]', 'shadow-[0_8px_0_#1A1A1A]',
    'bg-[#B6F23C]', 'text-[#B6F23C]', 'border-[#B6F23C]',
    'bg-[#1A1A1A]', 'text-[#1A1A1A]', 'border-[#1A1A1A]',
    'bg-[#F1F1F1]', 'bg-[#A9A9A9]', 'max-w-[1100px]', 'max-w-[1140px]',
    'text-[54px]', 'leading-[1.12]', 'opacity-60', 'opacity-80', 'opacity-90',
    'lg:col-span-7', 'lg:col-span-5', 'md:col-span-7', 'md:col-span-5',
    'divide-zinc-800', 'focus:ring-2', 'focus:ring-black',
    'group-hover:scale-[1.02]', 'hover:bg-white/70', 'bg-[#B6F23C]/25', 'bg-[#B6F23C]/30',
    'bg-[#1A1A1A]/90', 'bg-black/70', 'border-white/20', 'max-w-3xl', 'max-w-2xl',
    'max-h-[92vh]', 'overflow-y-auto', 'overflow-x-auto', 'cursor-zoom-in'
  ];

  const candidates = Array.from(new Set([...matches, ...extraCandidates]));
  const tailwindBuilt = compiler.build(candidates);

  const customStyles = `
/* =====================================================
   BACKGROUND CANVAS & TECHNICAL GRID (WizardZ Neo-Brutalist)
===================================================== */
:root {
  --lime: #B6F23C;
  --ink: #1A1A1A;
  --paper: #FFFFFF;
  --gray: #F1F1F1;
  --desk: #989898;
}

body {
  background-color: #989898;
  /* Multi-Layer Neo-Brutalist Blueprint Grid + Dot Matrix + Lime Ambient Spotlights */
  background-image: 
    /* Top Hero Lime Spotlight */
    radial-gradient(ellipse 950px 550px at 50% 180px, rgba(182, 242, 60, 0.18) 0%, rgba(152, 152, 152, 0) 70%),
    /* Bottom CTA Lime Spotlight */
    radial-gradient(ellipse 850px 450px at 50% 86%, rgba(182, 242, 60, 0.14) 0%, rgba(152, 152, 152, 0) 70%),
    /* Blueprint Major Grid Lines (64px) */
    linear-gradient(to right, rgba(26, 26, 26, 0.12) 1.5px, transparent 1.5px),
    linear-gradient(to bottom, rgba(26, 26, 26, 0.12) 1.5px, transparent 1.5px),
    /* Blueprint Minor Grid Lines (16px) */
    linear-gradient(to right, rgba(26, 26, 26, 0.04) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(26, 26, 26, 0.04) 1px, transparent 1px),
    /* Technical Intersection Dot Matrix (64px) */
    radial-gradient(circle, rgba(26, 26, 26, 0.22) 1.5px, transparent 1.5px);
  background-size: 
    100% 100%, 
    100% 100%, 
    64px 64px, 
    64px 64px, 
    16px 16px, 
    16px 16px, 
    64px 64px;
  background-position: 
    center top, 
    center bottom, 
    center top, 
    center top, 
    center top, 
    center top, 
    center top;
  background-attachment: fixed;
  color: #1A1A1A;
  font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  overflow-x: hidden;
}

.font-sans {
  font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
}

.font-mono {
  font-family: 'Space Mono', monospace, ui-monospace !important;
}

/* Neo-brutalist crisp solid shadows */
.brutal-shadow {
  box-shadow: 0 8px 0 #1A1A1A;
}

.brutal-shadow-sm {
  box-shadow: 0 4px 0 #1A1A1A;
}

.brutal-canvas-shadow {
  box-shadow: 0 16px 0 #1A1A1A, 0 24px 48px -12px rgba(0, 0, 0, 0.25);
}

.brutal-card-hover {
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.brutal-card-hover:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 0 #1A1A1A;
}

.brutal-btn-active:active {
  transform: translateY(2px);
  box-shadow: 0 2px 0 #1A1A1A;
}

/* Marquee Animation */
@keyframes marquee {
  0% { transform: translateX(0%); }
  100% { transform: translateX(-50%); }
}

.animate-marquee {
  display: flex;
  width: max-content;
  animation: marquee 25s linear infinite;
}

.animate-marquee:hover {
  animation-play-state: paused;
}

/* Slow Spin for Orbits */
@keyframes spin-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.animate-spin-slow {
  animation: spin-slow 22s linear infinite;
}

/* Subtle Floating Badge */
@keyframes float-subtle {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}

.animate-float {
  animation: float-subtle 4s ease-in-out infinite;
}

/* Subtle Pulse Glow for Header Accent */
@keyframes pulse-glow {
  0%, 100% { opacity: 0.8; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.05); }
}

.animate-glow {
  animation: pulse-glow 3s ease-in-out infinite;
}

/* Neo-Brutalist Outer Canvas Stickers */
.sticker-tilt-left {
  transform: rotate(-5deg);
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.sticker-tilt-left:hover {
  transform: rotate(0deg) scale(1.06);
  box-shadow: 0 6px 0 #1A1A1A;
}

.sticker-tilt-right {
  transform: rotate(4deg);
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.sticker-tilt-right:hover {
  transform: rotate(0deg) scale(1.06);
  box-shadow: 0 6px 0 #1A1A1A;
}

/* Accessible focus outline */
a:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible {
  outline: 2px solid #1A1A1A !important;
  outline-offset: 2px !important;
}

/* Prefers-reduced-motion compliance */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
`;

  const finalCss = tailwindBuilt + '\n' + customStyles;
  fs.writeFileSync('./app/globals.css', finalCss);
  console.log('Successfully written complete globals.css (' + finalCss.length + ' bytes)');
}

buildCss().catch(console.error);
