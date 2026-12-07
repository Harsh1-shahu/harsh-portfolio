
import { useState } from 'react'
import { Pause, Play } from 'lucide-react'

const marqueeItems = [
  'FULL-STACK DEVELOPMENT',
  'MERN STACK',
  'CREATIVE DEVELOPMENT',
  'RESPONSIVE DESIGN',
  'INTERACTIVE EXPERIENCES',
  'API INTEGRATION',
  'AI INTEGRATION',
  'MODERN WEB TECHNOLOGIES',
  'PROBLEM SOLVING',
]

export default function IntroMarquee() {
  const [isPaused, setIsPaused] = useState(false)

  return (
    <div className="intro-marquee-wrapper">

      <div className="intro-marquee-band">

        <div
          className={`intro-marquee-track ${
            isPaused ? 'marquee-paused' : ''
          }`}
        >

          {/* Original and duplicate groups
              for seamless infinite scrolling */}

          {[0, 1].map((group) => (
            <div
              className="intro-marquee-group"
              key={group}
              aria-hidden={group === 1}
            >

              {marqueeItems.map((item) => (
                <div
                  className="intro-marquee-item"
                  key={item}
                >

                  <span>{item}</span>

                  <span
                    className="intro-marquee-star"
                    aria-hidden="true"
                  >
                    ✦
                  </span>

                </div>
              ))}

            </div>
          ))}

        </div>

      </div>

      {/* Animation Control */}

      {/* <button
        type="button"
        className="intro-marquee-control"
        onClick={() => setIsPaused((prev) => !prev)}
        aria-label="Pause marquee animation"
        aria-pressed={isPaused}
      >
        {isPaused ? (
          <Play size={13} />
        ) : (
          <Pause size={13} />
        )}

        {isPaused ? 'RESUME' : 'PAUSE'}
      </button> */}

    </div>
  )
}
