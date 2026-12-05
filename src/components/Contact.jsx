import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/profile'

export default function Contact() {
  return (
    <section className="contact-section dark-section" id="contact">
      <div className="contact-top reveal"><p className="eyebrow"><span className="red-line" /> AVAILABLE FOR SELECT PROJECTS & OPPORTUNITIES</p><span>LET'S MAKE SOMETHING GOOD.</span></div>
      <h2 className="contact-title reveal">HAVE A GOOD<br />IDEA? <em>LET'S TALK.</em></h2>
      <a className="contact-email reveal" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight /></a>
      <div className="contact-bottom">
        <div className="social-links"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GITHUB <ArrowUpRight size={13} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LINKEDIN <ArrowUpRight size={13} /></a><a href={`mailto:${profile.email}`}><Mail size={16} /> EMAIL <ArrowUpRight size={13} /></a></div>
        <span>BASED IN NAGPUR, INDIA · {profile.phone}</span>
      </div>
    </section>
  )
}
