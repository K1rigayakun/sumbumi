'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from '../lib/hooks';

export default function TextReveal({ text, className = '', tag = 'span', delay = 0 }) {
  const [ref, inView] = useInView({ threshold: 0.5 });
  const containerRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current || !containerRef.current) return;
    hasAnimated.current = true;

    async function animate() {
      const anime = (await import('animejs')).default;

      // Split text into character spans
      const chars = containerRef.current.querySelectorAll('.char');
      
      anime({
        targets: chars,
        opacity: [0, 1],
        translateY: [40, 0],
        rotateX: [90, 0],
        duration: 800,
        delay: anime.stagger(30, { start: delay }),
        easing: 'easeOutExpo',
      });
    }

    animate();
  }, [inView, delay]);

  const Tag = tag;
  const chars = text.split('').map((char, i) => (
    <span
      key={i}
      className="char"
      style={{
        display: 'inline-block',
        opacity: 0,
        willChange: 'transform, opacity',
        whiteSpace: char === ' ' ? 'pre' : 'normal',
      }}
    >
      {char === ' ' ? '\u00A0' : char}
    </span>
  ));

  return (
    <Tag ref={(el) => { ref.current = el; containerRef.current = el; }} className={className} style={{ overflow: 'hidden', perspective: '600px' }}>
      {chars}
    </Tag>
  );
}
