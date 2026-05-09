'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

// ---- useMediaQuery ----
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(query);
    setMatches(media.matches);
    const handler = (e) => setMatches(e.matches);
    media.addEventListener('change', handler);
    return () => media.removeEventListener('change', handler);
  }, [query]);
  return matches;
}

// ---- useInView (Intersection Observer) ----
export function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (options.triggerOnce) {
            observer.unobserve(el);
          }
        } else if (!options.triggerOnce) {
          setInView(false);
        }
      },
      { threshold: options.threshold || 0.15, rootMargin: options.rootMargin || '0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [options.threshold, options.rootMargin, options.triggerOnce]);

  return [ref, inView];
}

// ---- useCountUp ----
export function useCountUp(end, inView, duration = 2000) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;

    const startTime = performance.now();
    const startVal = 0;

    function animate(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = startVal + (end - startVal) * eased;

      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }

    requestAnimationFrame(animate);
  }, [inView, end, duration]);

  return count;
}

// ---- useScrollProgress ----
export function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return progress;
}

// ---- useThemeTransition (scroll-driven) ----
// Text transitions FASTER than background to maintain readability
export function useThemeTransition() {
  useEffect(() => {
    const LIGHT = {
      bgPrimary: '#FAFAF5', bgSecondary: '#F0F0E8', bgCard: '#FFFFFF',
      textPrimary: '#1A1A1A', textSecondary: '#4A4A4A', textMuted: '#7A7A7A',
      border: 'rgba(0, 0, 0, 0.08)',
      particle1: 'rgba(6, 78, 59, 0.3)', particle2: 'rgba(5, 150, 105, 0.2)',
    };
    const DARK = {
      bgPrimary: '#0F172A', bgSecondary: '#1E293B', bgCard: '#1E293B',
      textPrimary: '#F1F5F9', textSecondary: '#CBD5E1', textMuted: '#94A3B8',
      border: 'rgba(255, 255, 255, 0.08)',
      particle1: 'rgba(107, 114, 128, 0.3)', particle2: 'rgba(156, 163, 175, 0.2)',
    };

    function applyTheme(root, from, to, rawT) {
      const bgT = Math.max(0, Math.min(rawT, 1));
      // Text changes 2x faster so it's always readable against the shifting bg
      const textT = Math.max(0, Math.min(rawT * 2, 1));

      root.style.setProperty('--bg-primary', lerpColor(from.bgPrimary, to.bgPrimary, bgT));
      root.style.setProperty('--bg-secondary', lerpColor(from.bgSecondary, to.bgSecondary, bgT));
      root.style.setProperty('--bg-card', lerpColor(from.bgCard, to.bgCard, bgT));
      root.style.setProperty('--text-primary', lerpColor(from.textPrimary, to.textPrimary, textT));
      root.style.setProperty('--text-secondary', lerpColor(from.textSecondary, to.textSecondary, textT));
      root.style.setProperty('--text-muted', lerpColor(from.textMuted, to.textMuted, textT));

      // Border lerps from black-alpha to white-alpha
      const borderR = Math.round(lerp(0, 255, bgT));
      root.style.setProperty('--border', `rgba(${borderR}, ${borderR}, ${borderR}, 0.08)`);

      // Particles follow bg speed
      root.style.setProperty('--particle-color-1', `rgba(${lerp(6, 107, bgT)}, ${lerp(78, 114, bgT)}, ${lerp(59, 128, bgT)}, 0.3)`);
    }

    function setStatic(root, theme) {
      root.style.setProperty('--bg-primary', theme.bgPrimary);
      root.style.setProperty('--bg-secondary', theme.bgSecondary);
      root.style.setProperty('--bg-card', theme.bgCard);
      root.style.setProperty('--text-primary', theme.textPrimary);
      root.style.setProperty('--text-secondary', theme.textSecondary);
      root.style.setProperty('--text-muted', theme.textMuted);
      root.style.setProperty('--border', theme.border);
      root.style.setProperty('--particle-color-1', theme.particle1);
      root.style.setProperty('--particle-color-2', theme.particle2);
    }

    let rafId = null;
    function handleScroll() {
      if (rafId) return; // throttle to 1 per frame
      rafId = requestAnimationFrame(() => {
        rafId = null;
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight;
        const viewportH = window.innerHeight;
        const scrollPercent = scrollY / (docHeight - viewportH);
        const root = document.documentElement;

        if (scrollPercent < 0.22) {
          setStatic(root, LIGHT);
        } else if (scrollPercent < 0.42) {
          // Wider transition zone (20% of scroll)
          const rawT = (scrollPercent - 0.22) / 0.20;
          applyTheme(root, LIGHT, DARK, rawT);
        } else if (scrollPercent < 0.72) {
          setStatic(root, DARK);
        } else if (scrollPercent < 0.92) {
          // Wider transition back (20% of scroll)
          const rawT = (scrollPercent - 0.72) / 0.20;
          applyTheme(root, DARK, LIGHT, rawT);
        } else {
          setStatic(root, LIGHT);
        }
      });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // set initial state
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);
}

// ---- Color Helpers ----
function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return [r, g, b];
}

function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function lerpColor(hex1, hex2, t) {
  const [r1, g1, b1] = hexToRgb(hex1);
  const [r2, g2, b2] = hexToRgb(hex2);
  return rgbToHex(lerp(r1, r2, t), lerp(g1, g2, t), lerp(b1, b2, t));
}
