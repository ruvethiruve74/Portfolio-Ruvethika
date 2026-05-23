import { projects } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

export function Projects() {
  return (
    <section className="section" id="projects">
      <SectionHeading
        eyebrow="03 / Selected Work"
        title="Projects shaped around real workflows and clear user journeys."
      />
      <div className="project-grid">
        {projects.map((project, index) => (
          <article
            className="project-card reveal"
            key={project.title}
            style={{ transitionDelay: `${index * 90}ms` }}
          >
            <div className="project-meta">
              <span>{project.period}</span>
              <span>{project.type}</span>
            </div>
            <h3>
              <span>0{index + 1}</span>
              {project.title}
            </h3>
            <p>{project.copy}</p>
            <div className="stack">
              {project.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
