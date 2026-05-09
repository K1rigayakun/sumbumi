'use client';

import { useEffect, useRef } from 'react';
import { useMediaQuery } from '../lib/hooks';

class Particle {
  constructor(canvas, isMobile) {
    this.canvas = canvas;
    this.reset(true);
    this.isMobile = isMobile;
  }

  reset(initial = false) {
    this.x = Math.random() * this.canvas.width;
    this.y = initial ? Math.random() * this.canvas.height : -20;
    this.size = Math.random() * 4 + 1;
    this.speedY = Math.random() * 0.8 + 0.2;
    this.speedX = Math.random() * 0.4 - 0.2;
    this.opacity = Math.random() * 0.4 + 0.1;
    this.rotation = Math.random() * 360;
    this.rotationSpeed = Math.random() * 2 - 1;
    // 0 = leaf, 1 = circle dot
    this.type = Math.random() > 0.3 ? 0 : 1;
    // Stable color offsets (set once, not every frame)
    this.colorOffset1 = Math.random() * 40;
    this.colorOffset2 = Math.random() * 80;
    this.colorOffset3 = Math.random() * 40;
    this.grayOffset = 100 + Math.random() * 80;
  }

  update(mouseX, mouseY, scrollPercent) {
    this.y += this.speedY;
    this.x += this.speedX + Math.sin(this.y * 0.01) * 0.3;
    this.rotation += this.rotationSpeed;

    // Mouse repulsion (desktop only)
    if (mouseX !== null && mouseY !== null && !this.isMobile) {
      const dx = this.x - mouseX;
      const dy = this.y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        const force = (120 - dist) / 120;
        this.x += (dx / dist) * force * 2;
        this.y += (dy / dist) * force * 2;
      }
    }

    if (this.y > this.canvas.height + 20 || this.x < -20 || this.x > this.canvas.width + 20) {
      this.reset();
    }
  }

  draw(ctx, scrollPercent) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate((this.rotation * Math.PI) / 180);

    // Color based on scroll — uses stable offsets from reset()
    let r, g, b;
    if (scrollPercent < 0.3) {
      r = 6 + this.colorOffset1;
      g = 78 + this.colorOffset2;
      b = 59 + this.colorOffset3;
    } else if (scrollPercent < 0.75) {
      r = this.grayOffset;
      g = this.grayOffset;
      b = this.grayOffset;
    } else {
      r = 6 + this.colorOffset1;
      g = 78 + this.colorOffset2;
      b = 59 + this.colorOffset3;
    }

    ctx.globalAlpha = this.opacity;

    if (this.type === 0) {
      // Leaf shape
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, this.size * 2, this.size, 0, 0, Math.PI * 2);
      ctx.fill();
      // Stem
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.5)`;
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(-this.size * 2, 0);
      ctx.lineTo(this.size * 2, 0);
      ctx.stroke();
    } else {
      // Circle dot
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      ctx.beginPath();
      ctx.arc(0, 0, this.size, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
}

export default function ParticleCanvas() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: null, y: null });
  const scrollRef = useRef(0);
  const isMobile = useMediaQuery('(max-width: 768px)');
  const animFrameRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();

    const particleCount = isMobile ? 15 : 50;
    const particles = Array.from({ length: particleCount }, () => new Particle(canvas, isMobile));

    function handleMouseMove(e) {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    }

    function handleScroll() {
      const scrollTop = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current = docH > 0 ? scrollTop / docH : 0;
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const sp = scrollRef.current;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      for (const p of particles) {
        p.update(mx, my, sp);
        p.draw(ctx, sp);
      }

      animFrameRef.current = requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resize);
    if (!isMobile) {
      window.addEventListener('mousemove', handleMouseMove);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });

    animate();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isMobile]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
      aria-hidden="true"
    />
  );
}
