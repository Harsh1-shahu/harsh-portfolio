import { useState, useCallback } from 'react'

import {
  ArrowUpRight,
  CodeXml,
  BriefcaseBusiness,
  LockKeyhole,
} from 'lucide-react'

import { profile } from '../data/profile'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import ProfessionalProjectCard from './ProfessionalProjectCard'
import ProjectDetailsModal from '../Models/ProjectDetailsModal'

export default function Work() {
  const [selectedProject, setSelectedProject] = useState(null)
  const closeProject = useCallback(() => setSelectedProject(null), [])

  // Separate personal and professional projects
  const personalProjects = projects.filter(
    (project) => project.category === 'personal'
  )

  const professionalProjects = projects.filter(
    (project) => project.category === 'professional'
  )

  return (
    <section id="work" className="work-section paper-section">

      <div className="section-reveal-content">

        {/* Main Section Heading */}
        <div className="section-heading reveal">

          <div>
            <p className="eyebrow">
              <span className="red-line" />
              SELECTED PROJECTS
            </p>

            <h2>
              WORK
              <span>
                {' / '}
                {String(projects.length).padStart(2, '0')}
              </span>
            </h2>
          </div>

          <p>
            A selection of independent projects and professional
            contributions where I bring together clean interfaces,
            thoughtful functionality and modern web technologies.
          </p>

        </div>

        {/* ======================================
          PERSONAL PROJECTS
      ====================================== */}

        {personalProjects.length > 0 && (
          <div className="work-category">

            {/* Personal Projects Heading */}
            <div className="work-category-heading reveal">

              <div className="work-category-title">

                <CodeXml />

                <h3>
                  Personal <span>Projects.</span>
                </h3>

                <small>
                  {String(personalProjects.length).padStart(2, '0')}
                </small>

              </div>

              <p>
                Independently developed projects showcasing my
                creativity, technical skills and problem-solving
                abilities.
              </p>

            </div>

            {/* Existing Personal Project UI */}
            <div className="projects-grid">

              {personalProjects.map((project) => (
                <ProjectCard
                  key={project.number}
                  project={project}
                  onOpen={() => setSelectedProject(project)}
                />
              ))}

            </div>

          </div>
        )}

        {/* ======================================
          PROFESSIONAL PROJECTS
      ====================================== */}

        {professionalProjects.length > 0 && (
          <div className="work-category professional-work">

            {/* Professional Projects Heading */}
            <div className="work-category-heading reveal">

              <div className="work-category-title">

                <BriefcaseBusiness />

                <h3>
                  Professional <span>Projects.</span>
                </h3>

                <small>
                  {String(professionalProjects.length).padStart(2, '0')}
                </small>

              </div>

              <p>
                Selected projects I contributed to during my
                professional experience at NJ Softtech, showcasing
                my practical development skills and individual
                contributions.
              </p>

            </div>

            {/* Animated Asymmetric Project Gallery */}
            <div className="professional-showcase-grid">

              {professionalProjects.map((project) => (
                <ProfessionalProjectCard
                  key={project.number}
                  project={project}
                  onOpen={() => setSelectedProject(project)}
                />
              ))}

            </div>

            {/* Project Ownership Disclaimer */}
            <p className="work-disclaimer reveal">

              <LockKeyhole size={17} />

              <span>
                Professional projects are showcased to demonstrate
                my individual development contributions. All
                intellectual property and ownership rights remain
                with their respective owners. Proprietary source
                code and confidential information are not shared.
              </span>

            </p>

          </div>
        )}

        {/* GitHub Link */}
        <p className="work-note">

          MORE BUILDS, EXPERIMENTS & LEARNING —{' '}

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            EXPLORE GITHUB <ArrowUpRight size={13} />
          </a>

        </p>

        {selectedProject && (
          <ProjectDetailsModal
            key={selectedProject.number}
            project={selectedProject}
            onClose={closeProject}
          />
        )}
      </div>
    </section>
  )
}
