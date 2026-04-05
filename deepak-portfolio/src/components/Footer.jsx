import { personal } from '../data.js';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.left}>
          <span className={styles.logo}>DS<span className={styles.dot}>.</span></span>
          <span className={styles.copy}>© {year} Deepak Sharma. All rights reserved.</span>
        </div>

        <span className={styles.mid}>Designed &amp; Built with ♥</span>

        <div className={styles.right}>
          <a href={`mailto:${personal.email}`} className={styles.link}>
            {personal.email}
          </a>
          <button className={styles.backTop} onClick={scrollTop} aria-label="Back to top">
            ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
