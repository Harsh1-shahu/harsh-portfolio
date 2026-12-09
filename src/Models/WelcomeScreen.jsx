
import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { profile } from '../data/profile'

export default function WelcomeScreen({ onFinish }) {
  useEffect(() => {

    const html = document.documentElement
    const previousOverflow = html.style.overflow

    // Prevent scrolling during the welcome animation
    html.style.overflow = 'hidden'

    // Fallback in case the animation end event fails
    const timer = window.setTimeout(onFinish, 2800)

    return () => {
      window.clearTimeout(timer)
      html.style.overflow = previousOverflow
    }

  }, [onFinish])

  return createPortal(

    <div
      className="welcome-screen"
      aria-hidden="true"
      data-lenis-prevent
      onAnimationEnd={(event) => {
        if (
          event.target === event.currentTarget &&
          event.animationName === 'hs-welcome-exit'
        ) {
          onFinish()
        }
      }}
    >

      {/* Background Grid */}
      <div className="welcome-grid" />

      {/* Decorative Glow */}
      <div className="welcome-glow" />

      {/* Top Label */}
      <div className="welcome-top-label">
        PORTFOLIO <span>/</span> 2026
      </div>

      {/* Main Welcome Content */}
      <div className="welcome-content">

        <p className="welcome-eyebrow">
          <span />
          WELCOME TO MY PORTFOLIO
          <span />
        </p>

        {/* Animated Personal Logo */}
        <div className="welcome-logo-wrapper">

          <div className="welcome-logo">
            HS<span>.</span>
          </div>

        </div>

        {/* Developer Name */}
        <h2 className="welcome-name">
          {profile.name}
        </h2>

        {/* Professional Designation */}
        <p className="welcome-role">
          FULL-STACK MERN DEVELOPER
        </p>

        {/* Animated Progress Line */}
        <div className="welcome-progress">
          <div className="welcome-progress-fill" />
        </div>

      </div>

      {/* Bottom Label */}
      <div className="welcome-bottom-label">
        DESIGNED WITH PURPOSE. BUILT WITH CURIOSITY.
      </div>

    </div>,

    document.body
  )
}
