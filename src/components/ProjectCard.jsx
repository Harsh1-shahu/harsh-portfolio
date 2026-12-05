import { ArrowUpRight } from 'lucide-react'

export default function ProjectCard({ project }) {
  return (
    <article className={`project-card ${project.className}`}>
      <a href={project.url} target={project.url.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="project-image">
        <img src={project.image} alt={`${project.name} project visual`} loading="lazy" />
        <span className="project-arrow"><ArrowUpRight /></span>
        <span className="project-number">{project.number}</span>
      </a>
      <div className="project-meta"><div><h3>{project.name}</h3><p>{project.type}</p>
      </div>
        <span className="project-stack-text">
          <span className="stack-highlight">
            {project.stack}
          </span>
        </span>
      </div>
      <p className="project-description">{project.description}</p>
    </article>
  )
}
