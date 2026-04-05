import { personal, education } from '../data.js';
import SectionHeader from './SectionHeader.jsx';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <SectionHeader num="01" title="About" />

        <div className={styles.grid}>
          {/* Left: bio */}
          <div className={styles.bio}>
            <p className={`reveal ${styles.bioPara}`}>{personal.bio1}</p>
            <p className={`reveal ${styles.bioPara}`}>{personal.bio2}</p>
            <blockquote className={`reveal ${styles.quote}`}>
              {personal.quote}
            </blockquote>
            <p className={`reveal ${styles.bioPara}`}>{personal.bio3}</p>

            <div className={`reveal ${styles.locationRow}`}>
              <span className={styles.locationIcon}>📍</span>
              <span className={styles.locationText}>{personal.location}</span>
              {personal.available && (
                <span className={styles.availBadge}>Open to Work</span>
              )}
            </div>
          </div>

          {/* Right: education */}
          <div className={styles.eduCol}>
            <p className={`reveal ${styles.eduHeading}`}>Education</p>
            <div className={styles.eduList}>
              {education.map((ed, i) => (
                <div key={i} className={`reveal reveal-delay-${i + 1} ${styles.eduCard}`}>
                  <div className={styles.eduIcon}>{ed.icon}</div>
                  <div className={styles.eduBody}>
                    <div className={styles.eduDegree}>{ed.degree}</div>
                    <div className={styles.eduSchool}>{ed.school}</div>
                    {ed.affiliation && (
                      <div className={styles.eduAff}>{ed.affiliation}</div>
                    )}
                    <div className={styles.eduMeta}>
                      <span className={styles.eduGrade}>{ed.grade}</span>
                      <span className={styles.eduYear}>{ed.year}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
