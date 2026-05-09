'use client';

import { useInView } from '../lib/hooks';
import { michaelProfile, sdgGoals } from '../data/environmentData';
import styles from './About.module.css';
import { GraduationCap, Globe, Code, BarChart3 } from 'lucide-react';

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.1 });

  return (
    <section ref={ref} className={`section ${styles.about}`} id="tentang">
      <div className="container">
        <div className={`${styles.grid} ${inView ? 'active' : ''}`}>
          {/* Left — Mission */}
          <div className={`reveal ${inView ? 'active' : ''}`}>
            <span className="section-label">Tentang SumBumi</span>
            <h2 className="section-title">
              Satu platform,
              <br />
              <span className={styles.highlight}>semua data lingkungan Sumut.</span>
            </h2>
            <p className="section-desc">
              SumBumi mengumpulkan data lingkungan Sumatera Utara yang sebelumnya 
              tersebar di puluhan sumber berbeda, lalu menyajikannya dalam satu tempat 
              yang bisa diakses siapa saja.
            </p>
            <p className="section-desc" style={{ marginTop: 12 }}>
              Semua angka di platform ini bersumber dari lembaga resmi dan media 
              terverifikasi. Tidak ada data yang dikarang.
            </p>

            {/* SDGs */}
            <div className={styles.sdgGrid}>
              {sdgGoals.map((sdg) => (
                <div key={sdg.number} className={styles.sdgBadge}>
                  <span className={styles.sdgNumber}>SDG {sdg.number}</span>
                  <span className={styles.sdgTitle}>{sdg.title}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Creator */}
          <div className={`reveal reveal-delay-2 ${inView ? 'active' : ''}`}>
            <div className={styles.profileCard}>
              <div className={styles.profileIcon}>
                <GraduationCap size={32} />
              </div>
              <h3 className={styles.profileName}>{michaelProfile.name}</h3>
              <p className={styles.profileTitle}>{michaelProfile.title}</p>
              <p className={styles.profileInstitution}>{michaelProfile.institution}</p>
              <p className={styles.profileSemester}>{michaelProfile.semester}</p>

              <div className={styles.profileDivider} />

              <div className={styles.esgGrid}>
                <div className={styles.esgItem}>
                  <BarChart3 size={18} className={styles.esgIconGreen} />
                  <span>Data</span>
                  <small>Visualisasi berbasis sumber resmi</small>
                </div>
                <div className={styles.esgItem}>
                  <Code size={18} className={styles.esgIconBlue} />
                  <span>Tech</span>
                  <small>Next.js, Three.js, GSAP</small>
                </div>
                <div className={styles.esgItem}>
                  <Globe size={18} className={styles.esgIconAmber} />
                  <span>Open</span>
                  <small>Akses publik, gratis</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
