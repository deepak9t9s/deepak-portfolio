import { useEffect, useRef } from 'react';
import { personal, stats } from '../data.js';
import styles from './Hero.module.css';

export default function Hero() {
  const gridRef = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      if (!gridRef.current) return;
      const x = (e.clientX / window.innerWidth  - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      gridRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className={styles.hero}>
      {/* Background */}
      <div className={styles.gridBg} ref={gridRef} aria-hidden="true" />
      <div className={styles.glowA} aria-hidden="true" />
      <div className={styles.glowB} aria-hidden="true" />

      {/* Floating ring decoration */}
      <div className={styles.ring1} aria-hidden="true" />
      <div className={styles.ring2} aria-hidden="true" />

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Available for opportunities
        </div>

        <h1 className={styles.name}>
          <span className={styles.nameMain}>Deepak</span>
          <span className={styles.nameOutlined}>Sharma</span>
        </h1>

        <p className={styles.subtitle}>
          Full Stack <em>Developer</em> &amp; Problem Solver
        </p>

        <p className={styles.desc}>
          Motivated CS diploma graduate building modern web experiences with
          React, PHP, MySQL and more. Passionate about clean code,
          real-world problem solving, and crafting things that matter.
        </p>

        <div className={styles.ctas}>
          <button className={styles.btnPrimary} onClick={() => scrollTo('projects')}>
            View Projects <span>→</span>
          </button>
          <a href={`mailto:${personal.email}`} className={styles.btnSecondary}>
            Get in Touch
          </a>
        </div>

        {/* Tech stack pills */}
        <div className={styles.techRow}>
          {['React', 'PHP', 'MySQL', 'Firebase', 'JavaScript'].map(t => (
            <span key={t} className={styles.techPill}>{t}</span>
          ))}
        </div>
      </div>

      {/* Stats sidebar */}
      <div className={styles.stats}>
        {stats.map(s => (
          <div key={s.label} className={styles.stat}>
            <div className={styles.statNum}>
              {s.num}<span>{s.suffix}</span>
            </div>
            <div className={styles.statLabel}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator} aria-hidden="true">
        <div className={styles.scrollLine} />
        <span>scroll</span>
      </div>
    </section>
  );
}
