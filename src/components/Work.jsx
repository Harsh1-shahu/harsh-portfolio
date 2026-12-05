import { ArrowUpRight } from 'lucide-react'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'

export default function Work() {
  return (
    <section id="work" className="work-section paper-section">
      <div className="section-heading reveal">
        <div><p className="eyebrow"><span className="red-line" /> SELECTED PROJECTS</p><h2>WORK<span> / {String(projects.length).padStart(2, '0')}</span></h2></div>
        <p>A selection of projects where I bring together clean interfaces, thoughtful functionality and modern web technologies.</p>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.number} project={project} />
        ))}
      </div>
      <p className="work-note">MORE BUILDS, EXPERIMENTS & LEARNING — <a href={profile.github} target="_blank" rel="noreferrer">EXPLORE GITHUB <ArrowUpRight size={13} /></a></p>
    </section>
  )
}
