import { skills } from '../data.js';
import SectionHeader from './SectionHeader.jsx';
import styles from './Skills.module.css';

export default function Skills() {
  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.container}>
        <SectionHeader num="02" title="Skills" />
        <div className={styles.grid}>
          {skills.map((group, i) => (
            <div
              key={group.category}
              className={`reveal reveal-delay-${(i % 3) + 1} ${styles.group}`}
            >
              <div className={`${styles.groupTitle} ${styles[group.color]}`}>
                {group.category}
              </div>
              <div className={styles.tags}>
                {group.items.map(item => (
                  <span key={item} className={`${styles.tag} ${styles[`tag_${group.color}`]}`}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
