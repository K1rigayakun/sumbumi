'use client';

import { Leaf, ExternalLink } from 'lucide-react';
import { michaelProfile, sources } from '../data/environmentData';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer} id="footer">
      <div className="container">
        {/* Top */}
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <Leaf size={22} />
              <span>SumBumi</span>
            </div>
            <p className={styles.brandDesc}>
              Platform visualisasi data lingkungan Sumatera Utara. 
              Open source, berbasis data resmi.
            </p>
          </div>

          {/* Sources */}
          <div className={styles.sourcesColumn}>
            <h4 className={styles.columnTitle}>Sumber Data</h4>
            <ul className={styles.sourceList}>
              {sources.slice(0, 8).map((src, i) => (
                <li key={i}>
                  <a href={src.url} target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>
                    {src.name}
                    <ExternalLink size={12} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div className={styles.navColumn}>
            <h4 className={styles.columnTitle}>Navigasi</h4>
            <ul className={styles.navList}>
              <li><a href="#tentang">Tentang</a></li>
              <li><a href="#sampah">Isu Sampah</a></li>
              <li><a href="#polusi">Polusi Udara</a></li>
              <li><a href="#deforestasi">Deforestasi</a></li>
              <li><a href="#aksi">Aksi Nyata</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className={styles.divider} />

        {/* Bottom */}
        <div className={styles.bottom}>
          <p className={styles.credit}>
            Dibuat oleh <strong>{michaelProfile.name}</strong>
          </p>
          <p className={styles.scholarship}>
            {michaelProfile.title}, {michaelProfile.institution}
          </p>
          <p className={styles.year}>&copy; 2025 SumBumi. Semua data bersumber dari lembaga resmi.</p>
        </div>
      </div>
    </footer>
  );
}
