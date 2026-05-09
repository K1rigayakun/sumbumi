'use client';

import { useState } from 'react';
import { useInView, useCountUp } from '../lib/hooks';
import { wasteData, pollutionData, deforestationData } from '../data/environmentData';
import { Trash2, Wind, TreePine, ArrowRight } from 'lucide-react';
import styles from './IssueCards.module.css';

const icons = { Trash2, Wind, TreePine };

const issues = [
  { ...wasteData, mainStat: 2000, mainUnit: 'ton/hari', mainLabel: 'sampah Medan per hari' },
  { ...pollutionData, mainStat: 184, mainUnit: 'AQI', mainLabel: 'rekor polusi Medan' },
  { ...deforestationData, mainStat: 99, mainUnit: 'ha/hari', mainLabel: 'hutan hilang per hari' },
];

function IssueCard({ issue, index, inView }) {
  const [flipped, setFlipped] = useState(false);
  const count = useCountUp(issue.mainStat, inView, 2500);
  const Icon = icons[issue.icon];

  return (
    <div
      className={`${styles.cardContainer} reveal ${inView ? 'active' : ''}`}
      style={{ transitionDelay: `${index * 0.15}s` }}
      onClick={() => setFlipped(!flipped)}
      onKeyDown={(e) => e.key === 'Enter' && setFlipped(!flipped)}
      tabIndex={0}
      role="button"
      aria-label={`Lihat detail ${issue.title}`}
    >
      <div className={`${styles.card} ${flipped ? styles.flipped : ''}`}>
        {/* Front */}
        <div className={styles.cardFront} style={{ '--card-color': issue.color }}>
          <div className={styles.cardIcon} style={{ background: `${issue.color}15`, color: issue.color }}>
            {Icon && <Icon size={28} />}
          </div>
          <h3 className={styles.cardTitle}>{issue.title}</h3>
          <div className={styles.cardStat}>
            <span className={styles.cardNumber} style={{ color: issue.color }}>
              {typeof count === 'number' ? Math.round(count).toLocaleString('id-ID') : count}
            </span>
            <span className={styles.cardUnit}>{issue.mainUnit}</span>
          </div>
          <p className={styles.cardLabel}>{issue.mainLabel}</p>
          <div className={styles.flipHint}>
            <span>Ketuk untuk detail</span>
            <ArrowRight size={14} />
          </div>
        </div>

        {/* Back */}
        <div className={styles.cardBack} style={{ '--card-color': issue.color }}>
          <h4 className={styles.backTitle}>{issue.title}</h4>
          <p className={styles.backSubline}>{issue.subline}</p>
          <div className={styles.backStats}>
            {issue.stats.slice(0, 3).map((stat, i) => (
              <div key={i} className={styles.backStatItem}>
                <span className={styles.backStatValue}>{typeof stat.value === 'number' ? stat.value.toLocaleString('id-ID') : stat.value}</span>
                <span className={styles.backStatUnit}>{stat.unit}</span>
                <span className={styles.backStatLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
          <div className={styles.flipHint}>
            <span>Ketuk untuk kembali</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function IssueCards() {
  const [ref, inView] = useInView({ threshold: 0.1 });

  return (
    <section ref={ref} className={`section ${styles.section}`} id="isu">
      <div className="container">
        <div className={`text-center reveal ${inView ? 'active' : ''}`}>
          <span className="section-label">Isu Utama</span>
          <h2 className="section-title">
            Tiga ancaman nyata bagi
            <br />
            <span style={{ color: 'var(--accent-danger)' }}>Sumatera Utara</span>
          </h2>
          <p className="section-desc" style={{ margin: '0 auto 48px' }}>
            Ini bukan angka kosong. Ini data yang terjadi setiap hari di sekitar kita. 
            Ketuk kartu untuk melihat detailnya.
          </p>
        </div>

        <div className={styles.cardGrid}>
          {issues.map((issue, index) => (
            <IssueCard key={issue.title} issue={issue} index={index} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
