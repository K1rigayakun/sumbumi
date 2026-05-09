'use client';

import { useEffect, useRef, useState } from 'react';
import { useScrollProgress } from '../lib/hooks';
import { Leaf, Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

const navLinks = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#isu', label: 'Isu' },
  { href: '#sampah', label: 'Sampah' },
  { href: '#polusi', label: 'Polusi' },
  { href: '#deforestasi', label: 'Deforestasi' },
  { href: '#aksi', label: 'Aksi' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const progress = useScrollProgress();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <div className={`container ${styles.inner}`}>
          <a href="#hero" className={styles.logo} onClick={(e) => handleClick(e, '#hero')}>
            <Leaf size={22} />
            <span className={styles.logoText}>SumBumi</span>
          </a>

          {/* Desktop links */}
          <div className={styles.links}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className={styles.link} onClick={(e) => handleClick(e, link.href)}>
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile toggle */}
          <button className={styles.mobileToggle} onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        <div className={`${styles.mobileMenu} ${mobileOpen ? styles.mobileOpen : ''}`}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className={styles.mobileLink} onClick={(e) => handleClick(e, link.href)}>
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}
