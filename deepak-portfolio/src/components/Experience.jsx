import { experience } from '../data.js';
import SectionHeader from './SectionHeader.jsx';
import styles from './Experience.module.css';

export default function Experience() {
  return (
    <section id="experience" className={styles.experience}>
      <div className={styles.container}>
        <SectionHeader num="04" title="Experience" />

        <div className={styles.timeline}>
          {experience.map((item, i) => (
            <div key={i} className={`reveal ${styles.item}`}>
              <div className={styles.itemLeft}>
                <span className={styles.type}>{item.type}</span>
                <span className={styles.duration}>{item.duration}</span>
              </div>

              <div className={styles.lineCol}>
                <div className={styles.dot} />
                <div className={styles.lineStem} />
              </div>

              <div className={styles.itemRight}>
                <h3 className={styles.role}>{item.role}</h3>
                <p className={styles.company}>{item.company}</p>

                <ul className={styles.points}>
                  {item.points.map((pt, j) => (
                    <li key={j} className={styles.point}>{pt}</li>
                  ))}
                </ul>

                <div className={styles.badge}>
                  <span className={styles.badgeDot} />
                  Internship Completed
                </div>
              </div>
            </div>
          ))}

          {/* Future placeholder */}
          <div className={`reveal ${styles.item} ${styles.future}`}>
            <div className={styles.itemLeft}>
              <span className={styles.type}>Next</span>
            </div>
            <div className={styles.lineCol}>
              <div className={`${styles.dot} ${styles.dotFuture}`} />
            </div>
            <div className={styles.itemRight}>
              <p className={styles.futureText}>Your company here? Let's talk →</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
