import { useRef } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Intro from './components/Intro'
import Work from './components/Work'
import Skills from './components/Skills'
import About from './components/About'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import usePortfolioAnimations from './hooks/usePortfolioAnimations'

export default function App() {
  const root = useRef(null)
  usePortfolioAnimations(root)

  return (
    <div ref={root}>
      <Header />
      <main id="top">
        <Hero />
        <Intro />
        <Work />
        <Skills />
        <About />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
