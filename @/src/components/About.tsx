import { profile } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section className="section about-section" id="about">
      <SectionHeading
        eyebrow="01 / Profile"
        title="Design-minded developer with a practical engineering core."
      />
      <div className="about-layout">
        <div className="about-copy reveal">
          <p>
            I&apos;m <strong>{profile.name}</strong>, an HND Software Engineering student at{' '}
            <strong>{profile.campus}</strong> with a passion for crafting clean, intuitive frontend
            experiences.
          </p>
          <p>
            I love turning design ideas into living interfaces, paying close attention to layout,
            typography, micro-interactions, and performance.
          </p>
          <p>
            I&apos;m currently seeking an <strong>internship opportunity</strong> to grow alongside
            experienced engineers and contribute to production-grade products.
          </p>
        </div>
        <div className="facts reveal reveal-delay">
          <div>
            <span>Education</span>
            <strong>{profile.education} - {profile.campus}</strong>
          </div>
          <div>
            <span>Location</span>
            <strong>{profile.location}</strong>
          </div>
          <div>
            <span>Status</span>
            <strong>Open to internship opportunities</strong>
          </div>
          <div>
            <span>Phone</span>
            <strong>{profile.phone}</strong>
          </div>
          <div>
            <span>Email</span>
            <strong>{profile.email}</strong>
          </div>
        </div>
      </div>
    </section>
  )
}
