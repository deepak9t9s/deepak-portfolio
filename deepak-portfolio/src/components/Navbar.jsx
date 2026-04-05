import { useState, useEffect } from 'react';
import { navLinks, personal } from '../data.js';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen]  = useState(false);
  const [active, setActive]      = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      // Active section highlight
      const sections = navLinks.map(l => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <a href="#hero" className={styles.logo} onClick={e => handleNav(e, '#hero')}>
        DS<span className={styles.dot}>.</span>
      </a>

      {/* Desktop links */}
      <ul className={styles.links}>
        {navLinks.map(link => (
          <li key={link.href}>
            <a
              href={link.href}
              className={`${styles.link} ${active === link.href.slice(1) ? styles.active : ''}`}
              onClick={e => handleNav(e, link.href)}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a href={`mailto:${personal.email}`} className={styles.cta}>
        Hire Me
      </a>

      {/* Hamburger */}
      <button
        className={`${styles.burger} ${menuOpen ? styles.open : ''}`}
        onClick={() => setMenuOpen(v => !v)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>

      {/* Mobile drawer */}
      <div className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ''}`}>
        <ul className={styles.drawerLinks}>
          {navLinks.map((link, i) => (
            <li key={link.href} style={{ animationDelay: `${i * 0.06}s` }}>
              <a
                href={link.href}
                className={styles.drawerLink}
                onClick={e => handleNav(e, link.href)}
              >
                <span className={styles.drawerNum}>0{i + 1}</span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a href={`mailto:${personal.email}`} className={styles.drawerCta}>
          {personal.email}
        </a>
      </div>
    </nav>
  );
}
