import styles from './About.module.css'

export function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>About Me</h2>
        <div className={styles.grid}>
          <div className={styles.imageWrapper}>
            <div className={styles.imagePlaceholder}>
              <svg
                width="80"
                height="80"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(129, 140, 248, 0.5)"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span>Your Photo</span>
            </div>
          </div>
          <div className={styles.text}>
            <p>
              I&apos;m a passionate developer who loves building things for the web. With a
              strong foundation in both front-end and back-end technologies, I create
              seamless digital experiences that are both beautiful and functional.
            </p>
            <p>
              When I&apos;m not coding, you can find me exploring new technologies,
              contributing to open source projects, or learning about the latest trends
              in web development.
            </p>
            <div className={styles.stats}>
              <div className={styles.stat}>
                <span className={styles.statNumber}>3+</span>
                <span className={styles.statLabel}>Years Experience</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNumber}>20+</span>
                <span className={styles.statLabel}>Projects Completed</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNumber}>10+</span>
                <span className={styles.statLabel}>Happy Clients</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
