import { profile } from '../data/portfolio'

export function Contact() {
  return (
    <section className="contact reveal" id="contact">
      <p className="eyebrow">Ready for collaboration</p>
      <h2>Let&apos;s build a polished web experience together.</h2>
      <div className="contact-actions">
        <a className="button primary" href={`mailto:${profile.email}`}>
          Email Me
        </a>
        <a className="button ghost" href={profile.github} target="_blank">
          GitHub
        </a>
        <a className="button ghost" href={profile.linkedin} target="_blank">
          LinkedIn
        </a>
      </div>
    </section>
  )
}
