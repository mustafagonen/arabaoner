import Hero from '@/components/Hero';
import RecommendationForm from '@/components/RecommendationForm';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.section}>
        <Hero />
      </div>
      <div className={styles.section}>
        <RecommendationForm />
      </div>
    </main>
  );
}
