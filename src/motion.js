// Scroll polish picked from the reels analysis (R18, R23, R08):
// Lenis smooth scrolling, word-by-word heading reveals, a scroll progress line
// and one wavy divider that draws itself. Skipped entirely for reduced motion.
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function startMotion() {
  const progress = document.querySelector('.progress span');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const lenis = new Lenis({ lerp: 0.11, anchors: { offset: -72 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  window.lenis = lenis;

  // Stop page scrolling while a case study is open.
  const dialog = document.getElementById('case');
  new MutationObserver(() => (dialog.open ? lenis.stop() : lenis.start())).observe(dialog, { attributes: true, attributeFilter: ['open'] });

  // Progress line under the top bar.
  if (progress) {
    gsap.to(progress, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });
  }

  // Section headings: split into words, slide each up from behind a mask.
  document.querySelectorAll('main > section:not(.stage):not(.hero) h2').forEach((h) => {
    const text = h.textContent;
    h.setAttribute('aria-label', text);
    h.innerHTML = text
      .split(' ')
      .map((w) => `<span class="w" aria-hidden="true"><span>${w.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span></span>`)
      .join(' ');
    gsap.from(h.querySelectorAll('.w > span'), {
      yPercent: 110,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.06,
      scrollTrigger: { trigger: h, start: 'top 85%', once: true },
    });
  });

  // The wavy divider draws itself as it scrolls into view.
  const wave = document.querySelector('.wave path');
  if (wave) {
    const len = wave.getTotalLength();
    gsap.fromTo(wave, { strokeDasharray: len, strokeDashoffset: len }, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: { trigger: '.wave', start: 'top 95%', end: 'top 40%', scrub: true },
    });
  }

  // Re-measure once the orbit stage (if any) has been added.
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
