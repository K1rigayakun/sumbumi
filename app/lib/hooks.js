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
          if (!options.triggerOnce === false) return;
          observer.unobserve(el);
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
export function useThemeTransition() {
  useEffect(() => {
    function handleScroll() {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const viewportH = window.innerHeight;
      const scrollPercent = scrollY / (docHeight - viewportH);

      const root = document.documentElement;

      // Phase 1: 0-30% -> Harapan (green)
      // Phase 2: 30-70% -> Krisis (dark)
      // Phase 3: 70-100% -> Kembali Harapan (green)
      if (scrollPercent < 0.25) {
        // Full green theme
        root.style.setProperty('--bg-primary', '#FAFAF5');
        root.style.setProperty('--bg-secondary', '#F0F0E8');
        root.style.setProperty('--bg-card', '#FFFFFF');
        root.style.setProperty('--text-primary', '#1A1A1A');
        root.style.setProperty('--text-secondary', '#4A4A4A');
        root.style.setProperty('--text-muted', '#7A7A7A');
        root.style.setProperty('--border', 'rgba(0, 0, 0, 0.08)');
        root.style.setProperty('--particle-color-1', 'rgba(6, 78, 59, 0.3)');
        root.style.setProperty('--particle-color-2', 'rgba(5, 150, 105, 0.2)');
      } else if (scrollPercent < 0.4) {
        // Transition to dark
        const t = (scrollPercent - 0.25) / 0.15;
        root.style.setProperty('--bg-primary', lerpColor('#FAFAF5', '#0F172A', t));
        root.style.setProperty('--bg-secondary', lerpColor('#F0F0E8', '#1E293B', t));
        root.style.setProperty('--bg-card', lerpColor('#FFFFFF', '#1E293B', t));
        root.style.setProperty('--text-primary', lerpColor('#1A1A1A', '#F1F5F9', t));
        root.style.setProperty('--text-secondary', lerpColor('#4A4A4A', '#CBD5E1', t));
        root.style.setProperty('--text-muted', lerpColor('#7A7A7A', '#94A3B8', t));
        root.style.setProperty('--border', `rgba(255, 255, 255, ${0.08 * t})`);
        root.style.setProperty('--particle-color-1', `rgba(${lerp(6, 107, t)}, ${lerp(78, 114, t)}, ${lerp(59, 128, t)}, 0.3)`);
      } else if (scrollPercent < 0.75) {
        // Dark/crisis theme
        root.style.setProperty('--bg-primary', '#0F172A');
        root.style.setProperty('--bg-secondary', '#1E293B');
        root.style.setProperty('--bg-card', '#1E293B');
        root.style.setProperty('--text-primary', '#F1F5F9');
        root.style.setProperty('--text-secondary', '#CBD5E1');
        root.style.setProperty('--text-muted', '#94A3B8');
        root.style.setProperty('--border', 'rgba(255, 255, 255, 0.08)');
        root.style.setProperty('--particle-color-1', 'rgba(107, 114, 128, 0.3)');
        root.style.setProperty('--particle-color-2', 'rgba(156, 163, 175, 0.2)');
      } else if (scrollPercent < 0.88) {
        // Transition back to green
        const t = (scrollPercent - 0.75) / 0.13;
        root.style.setProperty('--bg-primary', lerpColor('#0F172A', '#FAFAF5', t));
        root.style.setProperty('--bg-secondary', lerpColor('#1E293B', '#F0F0E8', t));
        root.style.setProperty('--bg-card', lerpColor('#1E293B', '#FFFFFF', t));
        root.style.setProperty('--text-primary', lerpColor('#F1F5F9', '#1A1A1A', t));
        root.style.setProperty('--text-secondary', lerpColor('#CBD5E1', '#4A4A4A', t));
        root.style.setProperty('--text-muted', lerpColor('#94A3B8', '#7A7A7A', t));
        root.style.setProperty('--border', `rgba(0, 0, 0, ${0.08 * t})`);
      } else {
        // Back to green
        root.style.setProperty('--bg-primary', '#FAFAF5');
        root.style.setProperty('--bg-secondary', '#F0F0E8');
        root.style.setProperty('--bg-card', '#FFFFFF');
        root.style.setProperty('--text-primary', '#1A1A1A');
        root.style.setProperty('--text-secondary', '#4A4A4A');
        root.style.setProperty('--text-muted', '#7A7A7A');
        root.style.setProperty('--border', 'rgba(0, 0, 0, 0.08)');
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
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
