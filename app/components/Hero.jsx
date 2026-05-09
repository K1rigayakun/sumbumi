'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from '../lib/hooks';
import styles from './Hero.module.css';
import { ChevronDown, Leaf } from 'lucide-react';

export default function Hero() {
  const [ref, inView] = useInView({ threshold: 0.1 });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section ref={ref} className={styles.hero} id="hero">
      {/* Gradient overlay */}
      <div className={styles.gradientBg} />

      {/* Content */}
      <div className={`container ${styles.content}`}>
        <div className={`${styles.badge} ${loaded ? styles.visible : ''}`}>
          <Leaf size={14} />
          <span>Platform Edukasi Lingkungan</span>
        </div>

        <h1 className={`${styles.title} ${loaded ? styles.visible : ''}`}>
          <span className={styles.titleLine}>Sum</span>
          <span className={styles.titleAccent}>Bumi</span>
        </h1>

        <p className={`${styles.tagline} ${loaded ? styles.visible : ''}`}>
          Data lingkungan Sumatera Utara yang perlu kamu tahu.
          <br />
          <span className={styles.taglineSub}>Berbasis data. Transparan. Open source.</span>
        </p>

        <div className={`${styles.stats} ${loaded ? styles.visible : ''}`}>
          <div className={styles.statItem}>
            <span className={styles.statNum}>2.000</span>
            <span className={styles.statLabel}>ton sampah/hari</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statNum}>184</span>
            <span className={styles.statLabel}>AQI terburuk</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statNum}>99</span>
            <span className={styles.statLabel}>ha hutan hilang/hari</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={`${styles.scrollHint} ${loaded ? styles.visible : ''}`}>
        <span>Scroll untuk mulai</span>
        <ChevronDown size={20} className={styles.scrollArrow} />
      </div>
    </section>
  );
}
