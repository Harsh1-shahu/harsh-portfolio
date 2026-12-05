
import { ArrowDown } from 'lucide-react'
import { profile } from '../data/profile'

import Scene from './Scene'
import Particles from '../Utils/Particles'

export default function Hero() {
  return (
    <section className="hero dark-section">

      {/* Background Grid */}
      <div className="hero-grid" />

      {/* Full Width Animated Particles */}
      <Particles />

      {/* Three.js Animated Object */}
      <div className="hero-orbit">
        <Scene />

        <span className="orbit-label">
          CREATIVE
          <br />
          DEVELOPMENT / 2026
        </span>
      </div>

      {/* Hero Content */}
      <div className="hero-content">

        <p className="eyebrow hero-kicker">
          <span className="red-line" />
          NAGPUR, INDIA · OPEN TO OPPORTUNITIES
        </p>

        <h1 className="hero-title">
          BUILDING
          <br />
          DIGITAL <em>THINGS</em>
          <br />
          THAT <span>MATTER.</span>
        </h1>

        <div className="hero-bottom">

          <p>
            I'm {profile.name.split(' ')[0]}, a
            full-stack developer turning ideas into
            useful, engaging and thoughtfully crafted
            web experiences.
          </p>

          <a
            className="round-link"
            href="#work"
            aria-label="Explore work"
          >
            <ArrowDown />
          </a>

        </div>
      </div>

      {/* Portfolio Label */}
      <div className="hero-index">
        PORTFOLIO <span>—</span> 2026
      </div>

    </section>
  )
}
