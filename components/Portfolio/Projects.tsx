import styles from './Projects.module.css'

type Project = {
  title: string
  description: string
  tags: string[]
  link: string
  github?: string
}

const projects: Project[] = [
  {
    title: 'E-Commerce Platform',
    description:
      'A full-featured e-commerce application with product management, cart functionality, payment processing, and order tracking.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    link: '#',
    github: '#',
  },
  {
    title: 'Task Management App',
    description:
      'A collaborative project management tool with real-time updates, drag-and-drop boards, and team communication features.',
    tags: ['Next.js', 'TypeScript', 'MongoDB', 'WebSocket'],
    link: '#',
    github: '#',
  },
  {
    title: 'Weather Dashboard',
    description:
      'An interactive weather application with location-based forecasts, interactive maps, and historical weather data visualization.',
    tags: ['React', 'D3.js', 'OpenWeather API', 'CSS Modules'],
    link: '#',
    github: '#',
  },
  {
    title: '3D Portfolio Scene',
    description:
      'An immersive 3D web experience built with Three.js featuring interactive animations, particle effects, and custom shaders.',
    tags: ['Three.js', 'React Three Fiber', 'GLSL', 'Next.js'],
    link: '#',
    github: '#',
  },
  {
    title: 'Social Media Dashboard',
    description:
      'Analytics dashboard for social media management with data visualization, scheduling tools, and engagement tracking.',
    tags: ['Vue.js', 'Python', 'FastAPI', 'Chart.js'],
    link: '#',
  },
  {
    title: 'AI Chat Application',
    description:
      'An intelligent chat application powered by machine learning with natural language processing and smart response generation.',
    tags: ['React', 'Python', 'TensorFlow', 'WebSocket'],
    link: '#',
    github: '#',
  },
]

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className={styles.card}>
      <div className={styles.cardTop}>
        <div className={styles.cardIcons}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
          </svg>
          <div className={styles.cardLinks}>
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </a>
            )}
            <a href={project.link} target="_blank" rel="noreferrer" aria-label="Live demo">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <h3 className={styles.cardTitle}>{project.title}</h3>
      <p className={styles.cardDescription}>{project.description}</p>
      <div className={styles.cardTags}>
        {project.tags.map((tag) => (
          <span key={tag} className={styles.tag}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}

export function Projects() {
  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Featured Projects</h2>
        <div className={styles.grid}>
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
