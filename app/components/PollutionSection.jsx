'use client';

import { useInView, useCountUp } from '../lib/hooks';
import { pollutionData } from '../data/environmentData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Wind, Users } from 'lucide-react';
import styles from './DataSection.module.css';

function SourceBadge({ source, year }) {
  return <span className="source-badge">Sumber: {source}, {year}</span>;
}

function AQIGauge({ value, inView }) {
  const count = useCountUp(value, inView, 2000);

  return (
    <div className={styles.gaugeContainer}>
      <div className={styles.gauge}>
        <svg viewBox="0 0 220 220" width="220" height="220">
          {/* Background arc */}
          <circle cx="110" cy="110" r="95" fill="none" stroke="rgba(0,0,0,0.05)" strokeWidth="16" />
          {/* Colored arc */}
          <circle
            cx="110" cy="110" r="95"
            fill="none"
            stroke="url(#aqiGradient)"
            strokeWidth="16"
            strokeDasharray={`${(count / 300) * 597} 597`}
            strokeLinecap="round"
            transform="rotate(-90 110 110)"
            style={{ transition: 'stroke-dasharray 0.5s ease' }}
          />
          <defs>
            <linearGradient id="aqiGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22C55E" />
              <stop offset="33%" stopColor="#F59E0B" />
              <stop offset="66%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
        </svg>
        <div className={styles.gaugeCenter}>
          <div className={styles.gaugeValue}>{Math.round(count)}</div>
          <div className={styles.gaugeLabel}>AQI Index</div>
        </div>
      </div>
    </div>
  );
}

export default function PollutionSection() {
  const [ref, inView] = useInView({ threshold: 0.05 });

  const getAqiColor = (aqi) => {
    if (aqi <= 50) return '#22C55E';
    if (aqi <= 100) return '#F59E0B';
    if (aqi <= 150) return '#F97316';
    if (aqi <= 200) return '#EF4444';
    return '#7C3AED';
  };

  return (
    <section ref={ref} className={`section ${styles.section}`} id="polusi">
      <div className="container">
        {/* Header */}
        <div className={`reveal ${inView ? 'active' : ''}`}>
          <span className="section-label">
            <Wind size={16} />
            Isu #2: Polusi Udara
          </span>
          <h2 className="section-title">
            Udara Medan pernah <span style={{ color: '#EF4444' }}>sangat tidak sehat</span>
          </h2>
          <p className="section-desc">
            Februari 2025, AQI Medan menembus angka 184, kategori "Sangat Tidak Sehat". 
            Medan bahkan pernah tercatat sebagai kota dengan polusi udara terburuk di Indonesia.
          </p>
        </div>

        {/* AQI Gauge */}
        <div className={`reveal reveal-delay-1 ${inView ? 'active' : ''}`}>
          <AQIGauge value={184} inView={inView} />
        </div>

        {/* AQI Levels */}
        <div className={`reveal reveal-delay-1 ${inView ? 'active' : ''}`}>
          <h3 className={styles.chartTitle}>Memahami Indeks Kualitas Udara (AQI)</h3>
          <p className={styles.chartDesc}>Semakin tinggi angkanya, semakin berbahaya bagi kesehatan.</p>
          <div className={styles.aqiGrid}>
            {pollutionData.aqiLevels.map((level) => (
              <div key={level.range} className={styles.aqiLevel}>
                <span className={styles.aqiDot} style={{ background: level.color }} />
                <div>
                  <div className={styles.aqiRange}>{level.range}</div>
                  <div className={styles.aqiName}>{level.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* City Comparison */}
        <div className={`${styles.chartContainer} reveal reveal-delay-2 ${inView ? 'active' : ''}`}>
          <h3 className={styles.chartTitle}>Perbandingan AQI Kota-Kota di Indonesia</h3>
          <p className={styles.chartDesc}>Angka AQI tertinggi yang pernah tercatat di masing-masing kota.</p>
          <div className={styles.cityGrid}>
            {pollutionData.cityComparison.map((city) => (
              <div key={city.city} className={city.city === 'Medan' ? styles.cityCardHighlight : styles.cityCard}>
                <div className={styles.cityName}>{city.city}</div>
                <div className={styles.cityAqi} style={{ color: getAqiColor(city.aqi) }}>
                  {city.aqi}
                </div>
                <div className={styles.cityStatus}>{city.status}</div>
              </div>
            ))}
          </div>
          <SourceBadge source="IQAir & Kompas" year="2024-2025" />
        </div>

        {/* Youth Priority */}
        <div className={`${styles.contextCard} reveal ${inView ? 'active' : ''}`}>
          <div className={styles.contextIcon}>
            <Users size={24} />
          </div>
          <div>
            <h4 className={styles.contextTitle}>Suara Anak Muda</h4>
            <p className={styles.contextText}>
              Survei Populix menunjukkan <strong>{pollutionData.youthPriority.value}% anak muda Indonesia</strong> menganggap 
              polusi udara adalah isu lingkungan paling mendesak yang harus segera ditangani.
            </p>
            <SourceBadge source={pollutionData.youthPriority.source} year={pollutionData.youthPriority.year} />
          </div>
        </div>
      </div>
    </section>
  );
}
