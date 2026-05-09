'use client';

import { useInView } from '../lib/hooks';
import { nationalIssues } from '../data/environmentData';
import { Droplets, Waves, Flame, Thermometer, CloudRain, Recycle } from 'lucide-react';
import styles from './NationalIssues.module.css';

const iconMap = { Droplets, Waves, Flame, Thermometer, CloudRain, Recycle };

export default function NationalIssues() {
  const [ref, inView] = useInView({ threshold: 0.05 });

  return (
    <section ref={ref} className={`section ${styles.section}`} id="nasional">
      <div className="container">
        <div className={`text-center reveal ${inView ? 'active' : ''}`}>
          <span className="section-label">Isu Terkait</span>
          <h2 className="section-title">
            Masalah yang lebih besar
            <br />dari Sumatera Utara
          </h2>
          <p className="section-desc" style={{ margin: '0 auto 48px' }}>
            Isu lingkungan tidak mengenal batas daerah. Ini beberapa krisis terbesar 
            yang sedang dihadapi Indonesia dan dunia saat ini.
          </p>
        </div>

        <div className={styles.grid}>
          {nationalIssues.map((issue, index) => {
            const Icon = iconMap[issue.icon];
            return (
              <div
                key={issue.title}
                className={`${styles.card} reveal ${inView ? 'active' : ''}`}
                style={{ transitionDelay: `${index * 0.08}s` }}
              >
                <div className={styles.cardIcon} style={{ background: `${issue.color}12`, color: issue.color }}>
                  {Icon && <Icon size={22} />}
                </div>
                <h3 className={styles.cardTitle}>{issue.title}</h3>
                <p className={styles.cardFact}>{issue.fact}</p>
                <span className="source-badge">Sumber: {issue.source}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
