import styles from './SectionHeader.module.css';

export default function SectionHeader({ num, title, className = '' }) {
  return (
    <div className={`${styles.header} ${className} reveal`}>
      <span className={styles.num}>{num} /</span>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.line} aria-hidden="true" />
    </div>
  );
}
