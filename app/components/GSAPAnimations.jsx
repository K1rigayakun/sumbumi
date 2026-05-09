'use client';

import { useEffect } from 'react';

export default function GSAPAnimations() {
  useEffect(() => {
    let gsapModule, ScrollTriggerModule;

    async function initGSAP() {
      gsapModule = (await import('gsap')).default;
      ScrollTriggerModule = (await import('gsap/ScrollTrigger')).default;
      gsapModule.registerPlugin(ScrollTriggerModule);

      // ---- Parallax hero content ----
      gsapModule.to('#hero .container', {
        y: 150,
        opacity: 0.3,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // ---- Section title slide-ins ----
      document.querySelectorAll('.section-title').forEach((el) => {
        gsapModule.fromTo(
          el,
          { y: 60, opacity: 0, filter: 'blur(8px)' },
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              end: 'top 50%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      // ---- Section labels ----
      document.querySelectorAll('.section-label').forEach((el) => {
        gsapModule.fromTo(
          el,
          { x: -30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      // ---- Cards scale-in ----
      document.querySelectorAll('.card').forEach((el, i) => {
        gsapModule.fromTo(
          el,
          { y: 50, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.7,
            delay: i * 0.08,
            ease: 'back.out(1.2)',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      // ---- Stat numbers scale-pop ----
      document.querySelectorAll('.stat-number').forEach((el) => {
        gsapModule.fromTo(
          el,
          { scale: 0.5, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: 'elastic.out(1, 0.5)',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      // ---- Horizontal scroll dividers ----
      document.querySelectorAll('.section').forEach((section) => {
        const dividers = section.querySelectorAll('hr, [class*="Divider"]');
        dividers.forEach((el) => {
          gsapModule.fromTo(
            el,
            { scaleX: 0, transformOrigin: 'left center' },
            {
              scaleX: 1,
              duration: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });
      });

      // ---- Source badges fade-in ----
      document.querySelectorAll('.source-badge').forEach((el) => {
        gsapModule.fromTo(
          el,
          { y: 15, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }

    initGSAP();

    return () => {
      if (ScrollTriggerModule) {
        ScrollTriggerModule.getAll().forEach((t) => t.kill());
      }
    };
  }, []);

  return null;
}
