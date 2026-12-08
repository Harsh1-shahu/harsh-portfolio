import { ArrowUpRight } from 'lucide-react'

export default function ProjectCard({ project, onOpen }) {
  return (
    <article className={`project-card ${project.className || ''}`}>
      <button type="button" onClick={onOpen} className="project-image project-modal-trigger" aria-label={`View ${project.name} project details`} aria-haspopup="dialog">
        <img src={project.image} alt={`${project.name} project visual`} loading="lazy" />
        <span className="project-arrow"><ArrowUpRight /></span>
        <span className="project-number">{project.number}</span>
      </button>
      <div className="project-meta">
        <div>
          <h3><button type="button" className="project-title-trigger" onClick={onOpen} aria-haspopup="dialog">{project.name}</button></h3>
          <p>{project.type}</p>
        </div>
        <span className="project-stack-text">
          <span className="stack-highlight">{project.stack}</span>
        </span>
      </div>
      <p className="project-description">{project.description}</p>
      <button type="button" className="project-detail-link" onClick={onOpen} aria-haspopup="dialog">
        {project.caseStudy?.length
          ? 'VIEW CASE STUDY'
          : 'VIEW PROJECT DETAILS'
        }

        <ArrowUpRight size={15} />
      </button>
    </article>
  )
}
