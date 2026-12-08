
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Instagram,
  Mail,
} from 'lucide-react'

import { profile } from '../data/profile'
import ContactAnimation from '../Models/ContactAnimation'

export default function Contact() {
  return (
    <section className="contact-section dark-section" id="contact">

      <div className="contact-top reveal">

        <p className="eyebrow">
          <span className="red-line" />
          AVAILABLE FOR SELECT PROJECTS & OPPORTUNITIES
        </p>

        <span>LET'S MAKE SOMETHING GOOD.</span>

      </div>

      <h2 className="contact-title reveal">
        HAVE A GOOD<br />
        IDEA? <em>LET'S TALK.</em>
      </h2>

      {/* Email Address & Animated Envelope */}

      <div className="contact-email-layout">

        <a
          className="contact-email reveal"
          href={`mailto:${profile.email}`}
        >
          {profile.email}
          <ArrowUpRight />
        </a>

        <ContactAnimation />

      </div>

      <div className="contact-bottom">


        <div className="social-links">

          {/* GitHub */}
          <a
            className="social-link social-github"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="social-icon">
              <Github size={20} />
            </span>

            <span>GITHUB</span>

            <ArrowUpRight className="social-arrow" size={13} />
          </a>

          {/* LinkedIn */}
          <a
            className="social-link social-linkedin"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="social-icon">
              <Linkedin size={20} />
            </span>

            <span>LINKEDIN</span>

            <ArrowUpRight className="social-arrow" size={13} />
          </a>

          {/* Instagram */}
          <a
            className="social-link social-instagram"
            href={profile.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="social-icon">
              <Instagram size={20} />
            </span>

            <span>INSTAGRAM</span>

            <ArrowUpRight className="social-arrow" size={13} />
          </a>

          {/* Email */}
          <a
            className="social-link social-email"
            href={`mailto:${profile.email}`}
          >
            <span className="social-icon">
              <Mail size={20} />
            </span>

            <span>EMAIL</span>

            <ArrowUpRight className="social-arrow" size={13} />
          </a>

        </div>


        <span>
          BASED IN NAGPUR, INDIA · {profile.phone}
        </span>

      </div>

    </section>
  )
}
