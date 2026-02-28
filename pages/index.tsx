import { Navigation } from '../components/Portfolio/Navigation'
import { Hero } from '../components/Portfolio/Hero'
import { About } from '../components/Portfolio/About'
import { Projects } from '../components/Portfolio/Projects'
import { Skills } from '../components/Portfolio/Skills'
import { Contact } from '../components/Portfolio/Contact'
import { Footer } from '../components/Portfolio/Footer'
import { SEO } from '../components/SEO/SEO'

const Home = () => {
  return (
    <>
      <SEO
        title="Portfolio | Full Stack Developer"
        description="Full Stack Developer portfolio showcasing modern web experiences built with clean code and creative design."
        image="/thumbnails/three.js journey.png"
      />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default Home
