
import { useLayoutEffect, useRef, useState } from 'react'

import {
  ArrowUpRight,
  BriefcaseBusiness,
  LockKeyhole,
  Monitor,
} from 'lucide-react'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ProfessionalProjectCard({ project, onOpen }) {
  const cardRef = useRef(null)

  const [failedImage, setFailedImage] = useState(null)

  const hasImage =
    Boolean(project.image) && failedImage !== project.image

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
      className="professional-showcase-item"
    >

      {/* ====================================
          PROJECT VISUAL
      ==================================== */}

      <button
        type="button"
        className="professional-visual project-modal-trigger"
        onClick={onOpen}
        aria-label={`View ${project.name} project details`}
        aria-haspopup="dialog"
      >

        {/* Project Screenshot */}
        {hasImage ? (
          <img
            src={project.image}
            alt={`${project.name} project preview`}
            className="professional-image"
            loading="lazy"
            decoding="async"
            onError={() => setFailedImage(project.image)}
          />
        ) : (

          /* Placeholder when image is unavailable */

          <div className="professional-placeholder">

            <div className="professional-visual-grid" />

            <div className="professional-visual-ring" />

            <div className="professional-placeholder-content">

              <Monitor size={48} strokeWidth={1.2} />

              <span>{project.type}</span>

              <h4>{project.name}</h4>

              <small>ILLUSTRATIVE PROJECT VISUAL</small>

            </div>

          </div>
        )}

        {/* Dark Gradient Overlay */}
        <div className="professional-visual-overlay" />

        {/* Project Number */}
        <span className="professional-visual-number">
          {project.number}
        </span>

        {/* Project Category */}
        <span className="professional-visual-label">
          <BriefcaseBusiness size={13} />
          PROFESSIONAL PROJECT
        </span>

        {/* Project details arrow */}
        <span className="professional-visual-arrow">
          <ArrowUpRight size={23} />
        </span>

        {/* Bottom Image Label */}
        <span className="professional-visual-caption">
          SELECTED WORK — {project.number}
        </span>

      </button>

      {/* ====================================
          PROJECT INFORMATION
      ==================================== */}

      <div className="professional-info">

        <div className="professional-company-line">
          <span className="red-line" />
          {project.company} · {project.role}
        </div>

        <div className="professional-title-row">

          <div>
            <h3><button type="button" className="project-title-trigger" onClick={onOpen} aria-haspopup="dialog">{project.name}</button></h3>
            <p>{project.type}</p>
          </div>

          <button
            type="button"
            className="professional-live-link project-modal-trigger"
            onClick={onOpen}
            aria-haspopup="dialog"
            aria-label={`View ${project.name} project details`}
          >
            <ArrowUpRight size={22} />
          </button>

        </div>

        <p className="professional-summary">
          {project.description}
        </p>

        {/* My Individual Contribution */}

        <div className="professional-role-info">

          <h4>MY CONTRIBUTION</h4>

          <p>{project.contribution}</p>

        </div>

        {/* Technology Stack */}

        <div className="professional-tech-stack">

          <span className="stack-highlight">
            {project.stack}
          </span>

        </div>

        {/* Company Ownership */}

        <div className="professional-ownership">

          <LockKeyhole size={14} />

          <span>
            Professional contribution · Source code not shared
          </span>

        </div>

      </div>

    </article>
  )
}
