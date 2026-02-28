import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <a href="#hero" className={styles.logo}>
            Portfolio
          </a>
          <nav className={styles.links}>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
        <div className={styles.divider} />
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} Your Name. All rights reserved.
          </p>
          <p className={styles.built}>
            Built with Next.js & Three.js
          </p>
        </div>
      </div>
    </footer>
  )
}
