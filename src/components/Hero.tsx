'use client';

import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
  const scrollToForm = () => {
    document.getElementById('recommendation-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.hero}>
      <div className="container">
        <h1 className={styles.title}>
          Hayalindeki Arabayı <span className={styles.highlight}>Keşfet</span>
        </h1>
        <p className={styles.subtitle}>
          Bütçene ve ihtiyaçlarına en uygun aracı saniyeler içinde bul.
          Yapay zeka destekli öneri sistemimizle tanış.
        </p>
        <Link href="#recommendation-form" className="btn-primary">
          Hemen Başla
        </Link>
      </div>

      <div className={styles.scrollIndicator} onClick={scrollToForm}>
        <span>Kaydır</span>
        <div className={styles.arrow}></div>
      </div>
    </section>
  );
}
