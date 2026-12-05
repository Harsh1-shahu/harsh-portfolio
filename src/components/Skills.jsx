
import { ArrowUpRight } from 'lucide-react'
import { skillGroups } from '../data/skillGroups'
import SkillIcons from '../Utils/SkillIcons'

export default function Skills() {
  return (
    <section
      id="skills"
      className="skills-section dark-section"
    >

      {/* Skills Section Heading */}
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
          From the first component to the final API
          request, I enjoy working across the stack
          and learning the tools that make the web
          better.
        </p>

      </div>

      {/* Existing Skills Content */}
      <div className="skills-list">

        {skillGroups.map((group, i) => (
          <div
            className="skill-row"
            key={group.title}
          >
            <span className="skill-index">
              0{i + 1}
            </span>

            <h3>{group.title}</h3>

            <p>{group.skills}</p>

            <ArrowUpRight className="skill-arrow" />
          </div>
        ))}

      </div>

      {/* New Animated Technology Icons */}
      <SkillIcons />

    </section>
  )
}
