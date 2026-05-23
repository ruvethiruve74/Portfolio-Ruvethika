import { skills } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

export function Skills() {
  return (
    <section className="section" id="skills">
      <SectionHeading
        eyebrow="02 / Toolkit"
        title="Technologies I use to build responsive digital products."
      />
      <div className="skills-grid">
        {skills.map((group, index) => (
          <article className="skill-card reveal" key={group.label} style={{ transitionDelay: `${index * 90}ms` }}>
            <div className="card-number">{group.label.slice(0, 2)}</div>
            <h3>{group.label}</h3>
            <div className="tags">
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
