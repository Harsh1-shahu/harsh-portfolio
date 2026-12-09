
import { useRef, useState, useCallback } from 'react'

import Header from './components/Header'
import Hero from './components/Hero'
import Intro from './components/Intro'
import Work from './components/Work'
import Skills from './components/Skills'
import About from './components/About'
import Experience from './components/Experience'
import Footer from './components/Footer'
import WelcomeScreen from './Models/WelcomeScreen'

import usePortfolioAnimations from './hooks/usePortfolioAnimations'

export default function App() {
  const root = useRef(null)

  // Control initial welcome screen
  const [showWelcome, setShowWelcome] = useState(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    return !reducedMotion && !window.location.hash
  })

  // Keep Hero animation delay stable
  const welcomeDelay = useRef(showWelcome ? 1.65 : 0)

  // Initialize existing portfolio animations
  usePortfolioAnimations(root, welcomeDelay.current)

  // Remove welcome screen after animation
  const handleWelcomeComplete = useCallback(() => {
    setShowWelcome(false)
  }, [])

  return (
    <>

      {/* Initial Animated Welcome Screen */}
      {showWelcome && (
        <WelcomeScreen
          onFinish={handleWelcomeComplete}
        />
      )}

      {/* Main Portfolio */}
      <div
        ref={root}
        className="portfolio-layout"
        inert={showWelcome}
      >

        <Header />

        <main id="top">
          <Hero />
          <Intro />
          <Work />
          <Skills />
          <About />
          <Experience />
        </main>

        <Footer />

      </div>

    </>
  )
}
