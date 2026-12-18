import { ArrowUpRight } from 'lucide-react'
import { skillGroups } from '../data/skillGroups'
import SkillIcons from '../Utils/SkillIcons'

export default function Skills() {
  return (
    <section
      id="skills"
      className="skills-section dark-section"
    >
      {/* Section Heading */}
      <div className="section-heading reveal">
        <div>
          <p className="eyebrow">
            <span className="red-line" />
            THE TOOLKIT
          </p>

          <h2>
            WHAT I{' '}
            <em>BRING.</em>
          </h2>
        </div>

        <p>
          Combining full-stack development,
          creative technologies and AI-assisted
          workflows to build modern, efficient
          and thoughtfully crafted digital
          experiences.
        </p>
      </div>

      {/* Development and AI Skills */}
      <div className="skills-list">
        {skillGroups.map((group, i) => (
          <div
            className="skill-row"
            key={group.title}
          >
            <span className="skill-index">
              {String(i + 1).padStart(2, '0')}
            </span>

            <h3>{group.title}</h3>

            <p>{group.skills}</p>

            <ArrowUpRight className="skill-arrow" />
          </div>
        ))}
      </div>

      {/* Development Technologies and AI Tools */}
      <SkillIcons />
    </section>
  )
}