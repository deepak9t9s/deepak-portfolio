import { personal } from '../data.js';
import SectionHeader from './SectionHeader.jsx';
import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <SectionHeader num="05" title="Contact" />

        <div className={styles.inner}>
          <div className={styles.left}>
            <h2 className={`reveal ${styles.bigText}`}>
              Let's<br />
              <em>build</em><br />
              together.
            </h2>
            <p className={`reveal ${styles.sub}`}>
              Open to entry-level roles, internships, freelance projects, and
              interesting collaborations. Whether it's a web app, dashboard, or
              anything in between — let's talk.
            </p>
          </div>

          <div className={styles.right}>
            <div className={`reveal ${styles.contactCard}`}>
              <div className={styles.contactRow}>
                <span className={styles.contactLabel}>Email</span>
                <a href={`mailto:${personal.email}`} className={styles.contactValue}>
                  {personal.email}
                </a>
              </div>
              <div className={styles.contactRow}>
                <span className={styles.contactLabel}>Phone</span>
                <a href={`tel:${personal.phone}`} className={styles.contactValue}>
                  {personal.phone}
                </a>
              </div>
              <div className={styles.contactRow}>
                <span className={styles.contactLabel}>Location</span>
                <span className={styles.contactValue}>{personal.location}</span>
              </div>
              <div className={styles.contactRow}>
                <span className={styles.contactLabel}>Status</span>
                <span className={`${styles.contactValue} ${styles.available}`}>
                  <span className={styles.availDot} />
                  Available for Work
                </span>
              </div>
            </div>

            <div className={`reveal ${styles.socialRow}`}>
              <a
                href={`mailto:${personal.email}`}
                className={styles.socialBtn}
              >
                <EmailIcon /> Email Me
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
              >
                <LinkedInIcon /> LinkedIn
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
              >
                <GithubIcon /> GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function EmailIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="4" width="20" height="16" rx="2"/>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>
  );
}
function LinkedInIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}
function GithubIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
    </svg>
  );
}
