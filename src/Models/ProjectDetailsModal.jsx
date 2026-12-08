import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ImageOff, X, LockKeyhole } from 'lucide-react'
import gsap from 'gsap'
import '../ProjectDetailsModal.css'

const pad = (n) => String(n).padStart(2, '0')

function GalleryImage({ src, label }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div className="pd-empty"><ImageOff size={36} /><p>Preview unavailable</p><small>{label}</small></div>
  return <img src={src} alt={label} onError={() => setFailed(true)} draggable={false} />
}

export default function ProjectDetailsModal({ project, onClose }) {
  const dialogRef = useRef(null)
  const backdropRef = useRef(null)
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const animationRef = useRef(null)
  const closingRef = useRef(false)
  const touchRef = useRef(null)
  const [index, setIndex] = useState(0)

  const screenshots = (project.screenshots || [])
    .map((item, i) => typeof item === 'string' ? { src: item, label: `Screenshot ${i + 1}` } : item)
    .filter((item) => item?.src)
  const slides = screenshots.length ? screenshots : project.image
    ? [{ src: project.image, label: 'Project cover image' }] : []
  const total = slides.length
  const professional = project.category === 'professional'
  const hasLink = typeof project.url === 'string' && /^https?:\/\//i.test(project.url)
  const tech = (project.stack || '').split('/').map((item) => item.trim()).filter(Boolean)

  // ==========================================
  // AUTO IMAGE SLIDER - EVERY 3 SECONDS
  // ==========================================

  useEffect(() => {
    if (total <= 1 || closingRef.current) return

    // Respect reduced-motion preferences
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return

    const timer = setTimeout(() => {
      if (!closingRef.current) {
        setIndex((current) => (current + 1) % total)
      }
    }, 3000)

    return () => clearTimeout(timer)

  }, [index, total])

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    const previousFocus = document.activeElement
    const html = document.documentElement
    const previousOverflow = html.style.overflow
    const previousBodyOverflow = document.body.style.overflow
    dialog.showModal()
    html.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    window.dispatchEvent(new Event('portfolio:modal-open'))
    closeRef.current?.focus({ preventScroll: true })
    closingRef.current = false
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (!reduced) {
        animationRef.current = gsap.timeline()
          .fromTo(backdropRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.38, ease: 'power2.out' }, 0)
          .fromTo(panelRef.current, { y: 45, scale: 0.965, opacity: 0, clipPath: 'inset(7% 0 0 0 round 18px)' },
            { y: 0, scale: 1, opacity: 1, clipPath: 'inset(0% 0 0 0 round 18px)', duration: 0.55, ease: 'power3.out' }, 0.04)
      }
    }, dialog)
    return () => {
      ctx.revert()
      animationRef.current = null
      if (dialog.open) dialog.close()
      html.style.overflow = previousOverflow
      document.body.style.overflow = previousBodyOverflow
      window.dispatchEvent(new Event('portfolio:modal-close'))
      previousFocus?.focus?.({ preventScroll: true })
    }
  }, [])

  function requestClose() {
    if (closingRef.current) return
    closingRef.current = true
    const animation = animationRef.current
    if (animation && animation.progress() > 0) {
      animation.eventCallback('onReverseComplete', onClose)
      animation.reverse()
    } else onClose()
  }

  function move(direction) {
    if (closingRef.current || total < 2) return

    setIndex((current) =>
      (current + direction + total) % total
    )
  }

  function handleKeys(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      move(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }

  return createPortal(
    <dialog ref={dialogRef} className="pd-dialog" aria-labelledby="pd-title" data-lenis-prevent
      onCancel={(event) => { event.preventDefault(); requestClose() }} onKeyDown={handleKeys}>
      <div ref={backdropRef} className="pd-backdrop" onClick={requestClose} aria-hidden="true" />
      <div ref={panelRef} className="pd-panel">
        <button ref={closeRef} className="pd-close" type="button" onClick={requestClose} aria-label="Close project details"><X size={23} /></button>
        <div className="pd-gallery" aria-label="Project image gallery">
          <div className="pd-gallery-header"><span><i /> PROJECT / {project.number}</span><span>{total ? `${pad(index + 1)} / ${pad(total)}` : 'NO PREVIEWS'}</span></div>
          <div className="pd-viewport" onTouchStart={(e) => { const t = e.touches[0]; touchRef.current = { x: t.clientX, y: t.clientY } }}
            onTouchCancel={() => { touchRef.current = null }}
            onTouchEnd={(e) => { const start = touchRef.current; touchRef.current = null; if (!start) return; const t = e.changedTouches[0]; const dx = t.clientX - start.x; const dy = t.clientY - start.y; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) move(dx < 0 ? 1 : -1) }}>
            {total ? <div className="pd-track" style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}>
              {slides.map((slide, i) => <div className={`pd-slide ${index === i ? 'is-active' : ''}`} key={`${slide.src}-${i}`} aria-hidden={index !== i}>
                <GalleryImage src={slide.src} label={slide.label || `Screenshot ${i + 1}`} />
              </div>)}
            </div> : <div className="pd-empty"><ImageOff size={42} strokeWidth={1.2} /><p>{project.name}</p><small>No project screenshots supplied</small></div>}
          </div>
          <div className="pd-gallery-footer">
            <div className="pd-caption" aria-live="polite">{total ? slides[index].label || `Screenshot ${index + 1}` : 'Project preview unavailable'}</div>
            {total > 1 && <div className="pd-controls">
              <button type="button" onClick={() => move(-1)} disabled={index === 0} aria-label="Previous image"><ArrowLeft size={21} /></button>
              <button type="button" onClick={() => move(1)} disabled={index === total - 1} aria-label="Next image"><ArrowRight size={21} /></button>
            </div>}
          </div>
          {total > 1 && <div className="pd-thumbnails" aria-label="Choose screenshot">
            {slides.map((slide, i) => <button type="button" key={`${slide.src}-${i}`} onClick={() => setIndex(i)} aria-label={`Show ${slide.label || `screenshot ${i + 1}`}`} aria-current={i === index ? 'true' : undefined}><GalleryImage src={slide.src} label="" /></button>)}
          </div>}
        </div>
        <div className="pd-details" data-lenis-prevent>
          <p className="pd-eyebrow"><i /> {professional ? 'PROFESSIONAL CONTRIBUTION' : 'INDEPENDENT PROJECT'}</p>
          <h2 id="pd-title">{project.name}<span>.</span></h2>
          <p className="pd-type">{project.type}</p>
          <div className="pd-role"><div><small>MY ROLE</small><strong>{project.role || 'Developer'}</strong></div>{project.company && <div><small>COMPANY</small><strong>{project.company}</strong></div>}</div>
          <h3>Project overview</h3>
          <p className="pd-description">{project.description}</p>
          {project.contribution && <><h3>My contribution</h3><p className="pd-description">{project.contribution}</p></>}
          {!!project.features?.length && <><h3>{professional ? 'Contribution highlights' : 'Key features'}</h3><ul className="pd-features">{project.features.map((feature) => <li key={feature}><Check size={17} />{feature}</li>)}</ul></>}

          {/* Detailed Project Case Study */}
          {project.caseStudy?.map((section) => (

            <section
              className="pd-case-section"
              key={section.title}
            >

              <h3>{section.title}</h3>

              <p className="pd-description">
                {section.text}
              </p>

            </section>

          ))}

          <h3>Technology stack</h3>
          <div className="pd-tech">{tech.map((item) => <span key={item}>{item}</span>)}</div>
          {professional && <p className="pd-ownership"><LockKeyhole size={16} /> Project ownership remains with the respective owners. Proprietary source code is not shared.</p>}
          {hasLink && <a className="pd-live" href={project.url} target="_blank" rel="noopener noreferrer">Visit live website <ArrowUpRight size={20} /></a>}
        </div>
      </div>
    </dialog>, document.body
  )
}
