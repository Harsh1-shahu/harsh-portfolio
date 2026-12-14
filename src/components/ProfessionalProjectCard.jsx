
import { useLayoutEffect, useRef } from 'react'
import './ProfessionalProject.css'

import {
  BriefcaseBusiness,
  Check,
  CodeXml,
  LockKeyhole,
} from 'lucide-react'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ProfessionalProjectCard({ project }) {
  const cardRef = useRef(null)

  const technologies = (project.stack || '')
    .split('/')
    .map((tech) => tech.trim())
    .filter(Boolean)

  // ==========================================
  // SCROLL BASED ENTRANCE ANIMATION
  // ==========================================

  useLayoutEffect(() => {
    const card = cardRef.current

    if (!card) return

    const mm = gsap.matchMedia()

    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        gsap.fromTo(
          card,
          {
            y: 55,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            ease: 'power3.out',

            clearProps: 'transform,opacity,visibility',

            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              once: true,
            },
          }
        )
      }
    )

    return () => mm.revert()
  }, [])

  return (
    <article
      ref={cardRef}
      className="professional-text-card"
    >

      {/* Project Header */}

      <div className="professional-text-header">

        <span className="professional-text-number">
          {project.number}
        </span>

        <span className="professional-text-company">

          <BriefcaseBusiness
            size={15}
            aria-hidden="true"
          />

          {project.company}

        </span>

      </div>

      {/* Project Title & Overview */}

      <div className="professional-text-heading">

        <p className="professional-text-category">
          {project.type}
        </p>

        <h3>
          {project.name}<span>.</span>
        </h3>

        <p className="professional-text-description">
          {project.description}
        </p>

      </div>

      {/* Professional Role */}

      <div className="professional-text-role">

        <p className="professional-text-label">
          MY ROLE
        </p>

        <h4>{project.role}</h4>

      </div>

      {/* Individual Development Contributions */}

      <div className="professional-text-contributions">

        <p className="professional-text-label">
          KEY CONTRIBUTIONS
        </p>

        {project.features?.length > 0 ? (

          <ul>

            {project.features.map((feature) => (

              <li key={feature}>

                <Check
                  size={16}
                  strokeWidth={2}
                  aria-hidden="true"
                />

                <span>{feature}</span>

              </li>

            ))}

          </ul>

        ) : (

          <p className="professional-text-description">
            {project.contribution}
          </p>

        )}

      </div>

      {/* Technology Stack */}

      <div className="professional-text-technologies">

        <p className="professional-text-label">

          <CodeXml
            size={16}
            aria-hidden="true"
          />

          TECHNOLOGIES USED

        </p>

        <div className="professional-text-tags">

          {technologies.map((tech) => (

            <span key={tech}>
              {tech}
            </span>

          ))}

        </div>

      </div>

      {/* Professional Ownership Information */}

      <div className="professional-text-ownership">

        <LockKeyhole
          size={14}
          strokeWidth={1.8}
          aria-hidden="true"
        />

        <span>
          Professional contribution · Proprietary assets not shared
        </span>

      </div>

    </article>
  )
}
