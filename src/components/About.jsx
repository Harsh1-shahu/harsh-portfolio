import { ArrowUpRight } from 'lucide-react'
import { profile } from '../data/profile'

export default function About() {
  return (
    <section id="about" className="about-section paper-section">
      <div className="about-photo"><img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85" alt="Creative workspace with laptop" loading="lazy" /><span>ALWAYS BUILDING. ALWAYS LEARNING.</span></div>
      <div className="about-copy">
        <p className="eyebrow reveal"><span className="red-line" /> THE PERSON BEHIND THE CODE</p>
        <h2 className="reveal">HELLO,<br />I'M HARSH<span>.</span></h2>
        <p className="about-lead reveal">A developer with a frontend-first mindset and a growing passion for full-stack engineering.</p>
        <p className="about-body reveal">I started by creating responsive interfaces and gradually moved into backend development — building APIs, shaping data models, handling authentication and connecting everything into complete web applications. I care about the details users feel: clarity, speed, interaction and a smooth experience on every screen.</p>
        <div className="about-facts reveal"><div><strong>02<span>+</span></strong><small>YEARS BUILDING</small></div><div><strong>01</strong><small>FULL-STACK MINDSET</small></div><div><strong>∞</strong><small>THINGS TO LEARN</small></div></div>
        <a className="text-link reveal" href={profile.linkedin} target="_blank" rel="noreferrer">LET'S CONNECT <ArrowUpRight size={16} /></a>
      </div>
    </section>
  )
}
