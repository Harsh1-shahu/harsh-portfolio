import { useRef } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Intro from './components/Intro'
import Work from './components/Work'
import Skills from './components/Skills'
import About from './components/About'
import Experience from './components/Experience'
import Footer from './components/Footer'
import usePortfolioAnimations from './hooks/usePortfolioAnimations'
import Resume from './components/Resume'

export default function App() {
  const root = useRef(null)
  usePortfolioAnimations(root)

  return (
    <div ref={root} className="portfolio-layout">
      <Header />
      <main id="top">
        <Hero />
        <Intro />
        <Work />
        <Skills />
        <About />
        <Resume />
        <Experience />
      </main>
      <Footer />
    </div>
  )
}
