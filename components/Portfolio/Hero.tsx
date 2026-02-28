import dynamic from 'next/dynamic'
import styles from './Hero.module.css'

const Scene = dynamic(() => import('./Scene'), {
  ssr: false,
})

export function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.sceneWrapper}>
        <Scene />
      </div>
      <div className={styles.content}>
        <p className={styles.greeting}>Hello, I&apos;m</p>
        <h1 className={styles.name}>Your Name</h1>
        <h2 className={styles.title}>Full Stack Developer</h2>
        <p className={styles.tagline}>
          I build modern web experiences with clean code and creative design.
        </p>
        <div className={styles.actions}>
          <a href="#projects" className={styles.primaryButton}>
            View My Work
          </a>
          <a href="#contact" className={styles.secondaryButton}>
            Get In Touch
          </a>
        </div>
      </div>
      <div className={styles.scrollIndicator}>
        <div className={styles.scrollMouse}>
          <div className={styles.scrollWheel} />
        </div>
      </div>
    </section>
  )
}
