import { profile } from '../data/portfolio'

export function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-copy reveal">
        <p className="eyebrow">
          {profile.role} - {profile.location}
        </p>
        <h1 className="hero-title">
          Building
          <br />
          <em>beautiful</em>
          <br />
          interfaces.
        </h1>
        <p className="hero-text">
          I&apos;m {profile.name}, an HND Software Engineering student turning product concepts into
          polished digital experiences through React, TypeScript, and thoughtful interaction design.
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#projects">
            Explore Projects <span aria-hidden="true">-&gt;</span>
          </a>
          <a className="button ghost" href={`mailto:${profile.email}`}>
            Contact Me
          </a>
        </div>
        <div className="hero-scroll">
          <span />
          Scroll
        </div>
      </div>
    </section>
  )
}
