'use client';

import { useInView, useCountUp } from '../lib/hooks';
import { deforestationData } from '../data/environmentData';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { TreePine, AlertTriangle } from 'lucide-react';
import Image from 'next/image';
import styles from './DataSection.module.css';

function SourceBadge({ source, year }) {
  return <span className="source-badge">Sumber: {source}, {year}</span>;
}

export default function DeforestationSection() {
  const [ref, inView] = useInView({ threshold: 0.05 });
  const hectareCount = useCountUp(20512, inView, 2500);

  return (
    <section ref={ref} className={`section ${styles.section}`} id="deforestasi">
      <div className="container">
        {/* Header */}
        <div className={`reveal ${inView ? 'active' : ''}`}>
          <span className="section-label">
            <TreePine size={16} />
            Isu #3: Deforestasi
          </span>
          <h2 className="section-title">
            Sumut kehilangan <span style={{ color: '#DC2626' }}>99 hektar</span> hutan setiap hari
          </h2>
          <p className="section-desc">
            Selama 34 tahun terakhir, wilayah Aceh, Sumut, dan Sumbar kehilangan 
            1,2 juta hektar hutan. Setara dua kali luas Pulau Bali.
          </p>
        </div>

        {/* Big Numbers */}
        <div className={`${styles.bigNumbers} reveal reveal-delay-1 ${inView ? 'active' : ''}`}>
          <div className={styles.bigNumberCard}>
            <span className="stat-number" style={{ color: '#DC2626', WebkitTextFillColor: '#DC2626', background: 'none' }}>
              {Math.round(hectareCount).toLocaleString('id-ID')}
            </span>
            <span className="stat-unit">hektar deforestasi Sumut (2025)</span>
            <span className="stat-label">Naik 281% dari tahun sebelumnya. Lonjakan tertinggi dalam satu dekade.</span>
            <SourceBadge source="Auriga / Mongabay" year={2025} />
          </div>
          <div className={styles.bigNumberCard}>
            <span className="stat-number" style={{ color: '#DC2626', WebkitTextFillColor: '#DC2626', background: 'none' }}>97<span style={{ fontSize: '0.6em' }}>%</span></span>
            <span className="stat-unit">terjadi di zona konsesi legal</span>
            <span className="stat-label">Hampir seluruh deforestasi terjadi di area yang memiliki izin resmi, bukan penebangan liar.</span>
            <SourceBadge source="Global Forest Watch" year={2024} />
          </div>
        </div>

        {/* Trend Chart */}
        <div className={`${styles.trendContainer} reveal reveal-delay-2 ${inView ? 'active' : ''}`}>
          <h3 className={styles.chartTitle}>Tren Deforestasi Sumatera Utara (2020-2025)</h3>
          <p className={styles.chartDesc}>Data menunjukkan lonjakan drastis pada 2025. *Data 2025 berdasarkan riset Auriga.</p>
          <div className={styles.chartWrapper}>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={deforestationData.trendData} margin={{ top: 10, right: 30, left: 10, bottom: 10 }}>
                <defs>
                  <linearGradient id="colorSumut" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#DC2626" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#DC2626" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="year" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }} />
                <YAxis tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }} />
                <Tooltip
                  formatter={(v) => [`${v.toLocaleString('id-ID')} ha`, 'Deforestasi']}
                  contentStyle={{ borderRadius: 12, border: '1px solid var(--border)', boxShadow: '0 4px 20px rgba(0,0,0,0.15)', fontFamily: 'var(--font-mono)', background: 'var(--bg-card)', color: 'var(--text-primary)' }}
                  labelStyle={{ color: 'var(--text-primary)' }}
                  itemStyle={{ color: 'var(--text-secondary)' }}
                />
                <Area
                  type="monotone"
                  dataKey="sumut"
                  stroke="#DC2626"
                  strokeWidth={3}
                  fill="url(#colorSumut)"
                  animationBegin={500}
                  animationDuration={2000}
                  dot={{ r: 5, fill: '#DC2626' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <SourceBadge source="Kemenhut, Auriga, FWI" year="2020-2025" />
        </div>

        {/* Wildlife Impact */}
        <div className={`reveal ${inView ? 'active' : ''}`}>
          <h3 className={styles.chartTitle} style={{ marginTop: 48 }}>Satwa Terdampak Deforestasi</h3>
          <p className={styles.chartDesc}>Kehilangan habitat langsung mengancam kelangsungan spesies endemik Sumatera.</p>
          <div className={styles.wildlifeGrid}>
            {deforestationData.wildlife.map((animal) => (
              <div key={animal.species} className={styles.wildlifeCard}>
                <div className={styles.wildlifeImageWrap}>
                  <Image
                    src={animal.image}
                    alt={animal.species}
                    width={200}
                    height={140}
                    loading="lazy"
                    className={styles.wildlifeImage}
                    style={{ objectFit: 'cover', borderRadius: 8 }}
                  />
                  <span className={styles.wildlifeCredit}>{animal.credit}</span>
                </div>
                <div className={styles.wildlifeName}>{animal.species}</div>
                <div className={styles.wildlifeStat}>{animal.habitatLost.toLocaleString('id-ID')}</div>
                <div className={styles.wildlifeUnit}>hektar habitat hilang</div>
              </div>
            ))}
          </div>
          <SourceBadge source="Auriga STADI 2025" year={2025} />
        </div>

        {/* National Context */}
        <div className={`${styles.contextCard} reveal ${inView ? 'active' : ''}`}>
          <div className={styles.contextIcon}>
            <AlertTriangle size={24} />
          </div>
          <div>
            <h4 className={styles.contextTitle}>Konteks Nasional</h4>
            <p className={styles.contextText}>
              Deforestasi nasional 2025 mencapai <strong>433.751 hektar</strong>, naik 66% dari tahun sebelumnya. 
              Banjir bandang November 2025 di Sumatera yang merenggut ratusan nyawa 
              adalah dampak langsung dari hilangnya hutan di daerah aliran sungai.
            </p>
            <SourceBadge source="Auriga STADI 2025 & Kompas.id" year={2025} />
          </div>
        </div>
      </div>
    </section>
  );
}
