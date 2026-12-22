import { useRef } from 'react'
import HomeBall, { type BallState } from './HomeBall'
import HomeWaves from './HomeWaves'
import { hero, links } from '../content'

export default function Home() {
  // Shared, mutated in place by HomeBall each frame and read by HomeWaves, so
  // the ball can splash into the water without either owning the other.
  const ball = useRef<BallState>({ x: 0, y: 0, r: 0, vx: 0, vy: 0, ready: false })

  return (
    <section id="home" className="home home--full">
      <HomeWaves ballRef={ball} />
      <HomeBall stateRef={ball} />

      <div className="home__content wrap">
        <div className="hero reveal">
          <span className="hero__eyebrow">{hero.eyebrow}</span>
          <h1 className="hero__headline">{hero.headline}</h1>
          <p className="hero__sub">{hero.tagline}</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#projects">{hero.cta.projects}</a>
            <a className="btn" href={links.resume} target="_blank" rel="noreferrer">
              <svg className="btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
              {hero.cta.resume}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
