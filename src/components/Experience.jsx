
import {
  BriefcaseBusiness,
  Download,
  GraduationCap,
} from 'lucide-react'

import { profile } from '../data/profile'
import resumePDF from "../../public/Harsh_Rajesh_Shahu_Resume.pdf"
import ExperienceAnimation from '../Models/ExperienceAnimation'

const careerStages = [
  {
    number: '01',

    period: '3-MONTH INTERNSHIP',

    role: 'Web Development Intern',

    description:
      'Built a strong foundation in responsive web development using HTML, CSS and JavaScript, while learning API integration and dynamic data handling.',

    contributions: [
      'Responsive layouts and interactive frontend components',
      'HTML, CSS and JavaScript development',
      'API integration and dynamic data rendering',
    ],
  },

  {
    number: '02',

    period: 'PROMOTED AFTER INTERNSHIP',

    role: 'Junior Developer',

    description:
      'Expanded from frontend development into backend systems and contributed to complete web application flows.',

    contributions: [
      'React interfaces and reusable components for company projects',
      'REST API development using Node.js and Express.js',
      'MongoDB and Mongoose database schemas',
      'Backend routes, controllers and middleware',
      'Authentication, validation and frontend–backend integration',
    ],
  },
]

export default function Experience() {
  return (
    <section
      id="experience"
      className="experience-section paper-section"
      aria-labelledby="experience-title"
    >

      <div className="section-reveal-content">

        {/* Section Heading */}
        <div className="section-heading reveal">

          <div>

            <p className="eyebrow">
              <span className="red-line" />
              THE JOURNEY SO FAR
            </p>

            <h2 id="experience-title">
              EXPERIENCE<span> / 01</span>
            </h2>

          </div>

          <p>
            From frontend development to full-stack
            engineering — my professional growth,
            responsibilities and technical experience.
          </p>

        </div>

        {/* Company Information */}
        <div className="career-company reveal">

          <div className="career-company-main">

            <span className="career-company-icon">
              <BriefcaseBusiness
                size={25}
                strokeWidth={1.7}
              />
            </span>

            <div>

              <p className="career-kicker">
                PROFESSIONAL EXPERIENCE
              </p>

              <h3>{profile.company}</h3>

              <p className="career-company-meta">
                {profile.experience} · {profile.location}
              </p>

            </div>

          </div>

          {/* Download CV Button */}
          <a
            className="career-download"
            href="/Harsh_Rajesh_Shahu_Resume.pdf"
            download="Harsh_Rajesh_Shahu_Resume.pdf"
            aria-label="Download my professional resume as PDF"
          >
            <Download
              size={19}
              className="career-download-icon"
              aria-hidden="true"
            />

            <span>DOWNLOAD CV</span>
          </a>

        </div>


        {/* Professional Career Timeline & Animation */}

        <div className="career-timeline-layout">

          <ol className="career-timeline">

            {careerStages.map((stage) => (

              <li
                className="career-stage reveal"
                key={stage.number}
              >

                <div
                  className="career-stage-marker"
                  aria-hidden="true"
                >
                  {stage.number}
                </div>

                <div className="career-stage-body">

                  <p className="career-kicker">
                    {stage.period}
                  </p>

                  <h3>{stage.role}</h3>

                  <p className="career-description">
                    {stage.description}
                  </p>

                  <ul className="career-contributions">

                    {stage.contributions.map((contribution) => (

                      <li key={contribution}>
                        {contribution}
                      </li>

                    ))}

                  </ul>

                </div>

              </li>

            ))}

          </ol>

          {/* Animated CV Illustration */}
          <div className="career-animation-side">

            <ExperienceAnimation />

          </div>

        </div>


        {/* Education */}
        <div className="career-education reveal">

          <GraduationCap size={26} strokeWidth={1.7} />

          <div>

            <p className="career-kicker">
              EDUCATION
            </p>

            <h3>{profile.education.degree}</h3>

            <p>{profile.education.college}</p>

          </div>

        </div>
      </div>
    </section>
  )
}
