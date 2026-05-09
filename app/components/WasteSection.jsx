'use client';

import { useInView, useCountUp } from '../lib/hooks';
import { wasteData } from '../data/environmentData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Trash2, AlertTriangle } from 'lucide-react';
import styles from './DataSection.module.css';

function SourceBadge({ source, year }) {
  return (
    <span className="source-badge">Sumber: {source}, {year}</span>
  );
}

export default function WasteSection() {
  const [ref, inView] = useInView({ threshold: 0.05 });
  const dailyCount = useCountUp(2000, inView, 2000);
  const unmanagedCount = useCountUp(1200, inView, 2500);

  return (
    <section ref={ref} className={`section ${styles.section}`} id="sampah">
      <div className="container">
        {/* Header */}
        <div className={`reveal ${inView ? 'active' : ''}`}>
          <span className="section-label">
            <Trash2 size={16} />
            Isu #1: Sampah
          </span>
          <h2 className="section-title">
            Medan menghasilkan <span className="text-warm">{Math.round(dailyCount).toLocaleString('id-ID')} ton</span> sampah setiap hari
          </h2>
          <p className="section-desc">
            Bayangkan 400 gajah dewasa. Seberat itulah sampah yang dihasilkan Kota Medan setiap harinya. 
            Lebih dari separuhnya tidak terkelola dengan baik.
          </p>
        </div>

        {/* Big Numbers */}
        <div className={`${styles.bigNumbers} reveal reveal-delay-1 ${inView ? 'active' : ''}`}>
          <div className={styles.bigNumberCard}>
            <AlertTriangle size={24} className={styles.alertIcon} />
            <span className="stat-number" style={{ color: '#EF4444' }}>
              {Math.round(unmanagedCount).toLocaleString('id-ID')}
            </span>
            <span className="stat-unit">ton/hari tidak terkelola</span>
            <span className="stat-label">Sampah ini berakhir di sungai, lahan kosong, atau dibakar terbuka</span>
            <SourceBadge source="Kompas.id" year={2023} />
          </div>
          <div className={styles.bigNumberCard}>
            <span className="stat-number">13<span style={{ fontSize: '0.6em' }}>%</span></span>
            <span className="stat-unit">sampah terpilah</span>
            <span className="stat-label">Dari 2.000 ton per hari, baru segini yang dipilah dan dikelola sejak dari rumah</span>
            <SourceBadge source="Bank Sampah New Normal" year={2023} />
          </div>
        </div>

        {/* Chart — Top 10 Cities */}
        <div className={`${styles.chartContainer} reveal reveal-delay-2 ${inView ? 'active' : ''}`}>
          <h3 className={styles.chartTitle}>10 Kota Penghasil Sampah Terbanyak di Indonesia (2023)</h3>
          <p className={styles.chartDesc}>Medan satu-satunya kota di luar Jawa yang masuk daftar ini.</p>
          <div className={styles.chartWrapper}>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={wasteData.chartData} layout="vertical" margin={{ left: 20, right: 30, top: 10, bottom: 10 }}>
                <XAxis type="number" tickFormatter={(v) => `${v}K ton`} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }} />
                <YAxis type="category" dataKey="city" width={100} style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem' }} />
                <Tooltip
                  formatter={(v) => [`${v.toLocaleString('id-ID')} ribu ton`, 'Timbulan']}
                  contentStyle={{ borderRadius: 12, border: '1px solid var(--border)', boxShadow: '0 4px 20px rgba(0,0,0,0.15)', fontFamily: 'var(--font-mono)', background: 'var(--bg-card)', color: 'var(--text-primary)' }}
                  labelStyle={{ color: 'var(--text-primary)' }}
                  itemStyle={{ color: 'var(--text-secondary)' }}
                />
                <Bar dataKey="value" radius={[0, 6, 6, 0]} animationBegin={500} animationDuration={1500}>
                  {wasteData.chartData.map((entry, i) => (
                    <Cell key={i} fill={entry.highlight ? '#F59E0B' : '#64748B'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <SourceBadge source="SIPSN Kemenlhk / GoodStats" year={2023} />
        </div>

        {/* Composition Pie */}
        <div className={`${styles.chartContainer} reveal reveal-delay-3 ${inView ? 'active' : ''}`}>
          <h3 className={styles.chartTitle}>Dari mana sampah itu berasal?</h3>
          <p className={styles.chartDesc}>Sumber terbesar adalah rumah tangga — artinya, perubahan bisa dimulai dari rumahmu.</p>
          <div className={styles.pieGrid}>
            <div className={styles.pieWrapper}>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={wasteData.compositionData}
                    cx="50%"
                    cy="50%"
                    outerRadius={110}
                    innerRadius={60}
                    dataKey="value"
                    animationBegin={800}
                    animationDuration={1500}
                    label={({ name, value }) => `${value}%`}
                    labelLine={false}
                  >
                    {wasteData.compositionData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(v) => [`${v}%`, 'Proporsi']}
                    contentStyle={{ borderRadius: 12, border: '1px solid var(--border)', boxShadow: '0 4px 20px rgba(0,0,0,0.15)', background: 'var(--bg-card)', color: 'var(--text-primary)' }}
                    labelStyle={{ color: 'var(--text-primary)' }}
                    itemStyle={{ color: 'var(--text-secondary)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className={styles.pieLegend}>
              {wasteData.compositionData.map((item) => (
                <div key={item.name} className={styles.legendItem}>
                  <span className={styles.legendDot} style={{ background: item.color }} />
                  <span className={styles.legendName}>{item.name}</span>
                  <span className={styles.legendValue}>{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
          <SourceBadge source="SIPSN Kemenlhk" year={2024} />
        </div>

        {/* National Context */}
        <div className={`${styles.contextCard} reveal ${inView ? 'active' : ''}`}>
          <div className={styles.contextIcon}>
            <AlertTriangle size={24} />
          </div>
          <div>
            <h4 className={styles.contextTitle}>Konteks Nasional</h4>
            <p className={styles.contextText}>
              Total timbulan sampah Indonesia pada 2025 mencapai <strong>20,25 juta ton</strong>. 
              Pengelolaan sampah yang tidak efisien menjadi prioritas #1 masalah lingkungan 
              menurut 42% masyarakat Indonesia.
            </p>
            <SourceBadge source="Databoks/KLH & Survei PP17" year={2025} />
          </div>
        </div>
      </div>
    </section>
  );
}
