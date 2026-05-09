'use client';

import { useState } from 'react';
import { useInView } from '../lib/hooks';
import { actionSteps } from '../data/environmentData';
import { Trash2, ShoppingBag, TreePine, Bike, Share2, CheckCircle, ArrowRight } from 'lucide-react';
import styles from './ActionSection.module.css';

const iconMap = { Trash2, ShoppingBag, TreePine, Bike, Share2 };

export default function ActionSection() {
  const [ref, inView] = useInView({ threshold: 0.05 });
  const [toast, setToast] = useState(false);

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'SumBumi — Platform Edukasi Lingkungan Sumatera Utara',
          text: 'Tahukah kamu? Medan menghasilkan 2.000 ton sampah per hari. Lihat data selengkapnya di SumBumi.',
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setToast(true);
        setTimeout(() => setToast(false), 2500);
      }
    } catch {
      // User cancelled share dialog — do nothing
    }
  };

  return (
    <section ref={ref} className={`section ${styles.section}`} id="aksi">
      <div className="container">
        <div className={`text-center reveal ${inView ? 'active' : ''}`}>
          <span className="section-label">
            <CheckCircle size={16} />
            Langkah Konkret
          </span>
          <h2 className="section-title">
            Lalu, apa yang <span className={styles.highlight}>bisa kita lakukan?</span>
          </h2>
          <p className="section-desc" style={{ margin: '0 auto 48px' }}>
            Tidak perlu jadi aktivis. Lima hal ini bisa kamu mulai hari ini.
          </p>
        </div>

        <div className={styles.steps}>
          {actionSteps.map((step, index) => {
            const Icon = iconMap[step.icon];
            return (
              <div
                key={step.number}
                className={`${styles.stepCard} reveal ${inView ? 'active' : ''}`}
                style={{ transitionDelay: `${index * 0.12}s` }}
              >
                <div className={styles.stepNumber}>{step.number}</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepHeader}>
                    <div className={styles.stepIcon}>
                      {Icon && <Icon size={20} />}
                    </div>
                    <h3 className={styles.stepTitle}>{step.title}</h3>
                  </div>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
                <div className={styles.stepArrow}>
                  <ArrowRight size={16} />
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className={`${styles.cta} reveal ${inView ? 'active' : ''}`} style={{ transitionDelay: '0.6s' }}>
          <div className={styles.ctaInner}>
            <h3 className={styles.ctaTitle}>Share halaman ini.</h3>
            <p className={styles.ctaDesc}>
              Semakin banyak yang tahu, semakin besar peluang perubahan. 
              Bagikan ke orang-orang di sekitarmu.
            </p>
            <button className={styles.ctaButton} onClick={handleShare}>
              <Share2 size={18} />
              Bagikan SumBumi
            </button>
            {toast && (
              <div className={styles.toast}>
                <CheckCircle size={16} />
                Link berhasil disalin!
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
