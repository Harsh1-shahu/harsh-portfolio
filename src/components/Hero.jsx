
import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react'
import { profile } from '../data/profile'

import Scene from './Scene'
import Particles from '../Utils/Particles'

export default function Hero() {
  return (
    <section
      className="hero dark-section recruiter-hero"
      aria-labelledby="hero-title"
    >

      {/* Background Grid */}
      <div className="hero-grid" aria-hidden="true" />

      {/* Animated Particles */}
      <Particles />

      {/* Three.js Animated Object */}
      <div className="hero-orbit" aria-hidden="true">

        <Scene />

        <span className="orbit-label">
          CREATIVE
          <br />
          DEVELOPMENT / 2026
        </span>

      </div>

      {/* Hero Content */}
      <div className="hero-content">

        <div className="hero-kicker">

          <p className="eyebrow">
            <span className="red-line" />
            NAGPUR, INDIA · OPEN TO OPPORTUNITIES
          </p>

          <p className="hero-name">
            Hello, I'm{' '}
            <strong>
              {profile.name}<span>.</span>
            </strong>
          </p>

        </div>

        {/* Professional Designation */}
        <h1 className="hero-title" id="hero-title">
          FULL-STACK
          <br />
          <em>MERN</em>{' '}
          <span className="hero-role-word">
            DEVELOPER.
          </span>
        </h1>

        <div className="hero-bottom">

          {/* Professional Summary */}
          <p className="hero-summary">
            I have {profile.experience} of professional
            development experience at {profile.company},
            building responsive React interfaces, REST APIs
            and database-driven applications. I also build
            independent full-stack projects.
          </p>

          {/* Primary Technologies */}
          <p className="hero-stack">
            React.js <span>·</span>{' '}
            Node.js <span>·</span>{' '}
            Express.js <span>·</span>{' '}
            MongoDB
          </p>

          {/* Navigation Buttons */}
          <div className="hero-actions">

            <a
              className="hero-action hero-action-primary"
              href="#work"
            >
              EXPLORE MY WORK
              <ArrowDown size={18} />
            </a>

            <a
              className="hero-action hero-action-secondary"
              href="#experience"
            >
              MY EXPERIENCE
              <ArrowUpRight size={18} />
            </a>

            {/* View Professional Resume */}
            <a
              className="hero-action hero-action-resume"
              href="/Harsh_Shahu_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View my professional resume as PDF"
            >
              <FileText size={18} />
              VIEW CV
              <ArrowUpRight size={15} />
            </a>

          </div>

        </div>

      </div>

      {/* Portfolio Label */}
      <div className="hero-index">
        PORTFOLIO <span>—</span> 2026
      </div>

    </section>
  )
}
