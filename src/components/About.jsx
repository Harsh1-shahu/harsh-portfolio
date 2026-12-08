
import { ArrowUpRight } from 'lucide-react'
import { profile } from '../data/profile'

export default function About() {
  return (
    <section id="about" className="about-section paper-section">

      <div className="about-photo">

        <img
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85"
          alt="Workspace with a laptop"
          loading="lazy"
          decoding="async"
        />

        <span>ALWAYS BUILDING. ALWAYS LEARNING.</span>

      </div>

      <div className="about-copy">

        <p className="eyebrow reveal">
          <span className="red-line" />
          THE PERSON BEHIND THE CODE
        </p>

        <h2 className="reveal">
          BEHIND
          <br />
          THE CODE<span>.</span>
        </h2>

        <p className="about-lead reveal">
          I enjoy turning business requirements into
          useful web applications — from the first
          interface to the final API request.
        </p>

        <p className="about-body reveal">
          My professional journey began with frontend
          development at {profile.company}. As a junior
          developer, I expanded into backend logic,
          authentication and database integration.
        </p>

        <p className="about-body reveal">
          My independent project Aquascapes brings
          these skills together through a public
          product catalogue, administration dashboard
          and AI-powered 3D model generation workflow.
        </p>

        <p className="about-body reveal">
          I value readable code, responsive design,
          practical problem-solving and continuous
          learning. I'm open to full-stack and MERN
          development opportunities where I can
          contribute and grow with a team.
        </p>

        <div className="about-facts reveal">

          <div>
            <strong>{profile.experience.split(' ')[0]}</strong>
            <small>YEARS OF EXPERIENCE</small>
          </div>

          <div>
            <strong>MERN</strong>
            <small>PRIMARY STACK</small>
          </div>

          <div>
            <strong>AI / 3D</strong>
            <small>PROJECT INTEGRATION</small>
          </div>

        </div>

        <a
          className="text-link reveal"
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          LET'S CONNECT
          <ArrowUpRight size={16} />
        </a>

      </div>

    </section>
  )
}
