import { ArrowDown } from 'lucide-react'
import IntroMarquee from './IntroMarquee'
import profileImage from '../Assets/Profile.png'
import { profile } from '../data/profile'

export default function Intro() {
  return (
    <section className="intro-section paper-section">

      {/* Section Heading */}
      <p className="eyebrow reveal">
        <span className="red-line" />
        A LITTLE ABOUT WHAT I DO
      </p>

      <div className="intro-layout">

        {/* Introduction Content */}
        <div className="intro-content">

          <h2 className="intro-statement reveal">
            I build interfaces that feel{' '}
            <span>effortless</span> and systems that
            work <span>beautifully</span> behind
            the scenes.
          </h2>

          <p className="intro-description reveal">
            I work across frontend and backend development,
            building responsive interfaces, REST APIs,
            authentication and database-driven features.
            My portfolio includes independent builds and
            professional contributions to company projects.
          </p>

          <div className="intro-availability reveal">
            <span className="status-dot" />
            AVAILABLE FOR WORK
          </div>

        </div>

        {/* Animated Profile Section */}
        <div className="intro-profile reveal">

          <div className="profile-visual">

            {/* Animated Background Grid */}
            <div className="profile-grid" />

            {/* Rotating Rings */}
            <div className="profile-ring ring-outer" />
            <div className="profile-ring ring-inner" />

            {/* Animated Background Particles */}
            <div className="profile-particle particle-1" />
            <div className="profile-particle particle-2" />
            <div className="profile-particle particle-3" />
            <div className="profile-particle particle-4" />

            {/* Decorative Frame */}
            <span className="profile-corner corner-tl" />
            <span className="profile-corner corner-tr" />
            <span className="profile-corner corner-bl" />
            <span className="profile-corner corner-br" />

            {/* Profile Image */}
            <div className="profile-image-wrapper">

              <img
                src={profileImage}
                alt={`${profile.name}, ${profile.role}`}
                className="profile-image"
                loading="lazy"
                decoding="async"
              />

            </div>

          </div>

          {/* Profile Information */}
          <div className="profile-caption">

            <h3>
              {profile.name}<span>.</span>
            </h3>

            <p>FULL-STACK / MERN DEVELOPER</p>

          </div>

        </div>

      </div>

      {/* Existing Section Footer */}
      <div className="intro-foot reveal">

        <span>DESIGN-MINDED DEVELOPMENT</span>

        <span>
          SCROLL TO EXPLORE
          <ArrowDown size={14} />
        </span>

      </div>

      {/* Infinite Running Information Slider */}
      <IntroMarquee />

    </section>
  )
}
