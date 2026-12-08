
import { useId } from 'react'
import '../contactAnimation.css'

export default function ContactAnimation() {
  const id = useId()

  const glowId = `${id}-glow`
  const envelopeId = `${id}-envelope`
  const clipId = `${id}-letter-clip`

  return (
    <div
      className="contact-animation"
      aria-hidden="true"
    >

      <svg
        className="contact-animation-svg"
        viewBox="0 0 360 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >

        {/* =====================================
            GRADIENTS AND CLIPPING MASK
        ====================================== */}

        <defs>

          <radialGradient id={glowId}>
            <stop
              offset="0%"
              stopColor="#ef493d"
              stopOpacity="0.18"
            />

            <stop
              offset="100%"
              stopColor="#ef493d"
              stopOpacity="0"
            />
          </radialGradient>

          <linearGradient
            id={envelopeId}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="#ef493d"
            />

            <stop
              offset="100%"
              stopColor="#a52a23"
            />
          </linearGradient>

          <clipPath id={clipId}>
            <rect
              x="86"
              y="10"
              width="188"
              height="220"
            />
          </clipPath>

        </defs>

        {/* =====================================
            BACKGROUND GLOW
        ====================================== */}

        <circle
          cx="180"
          cy="150"
          r="145"
          fill={`url(#${glowId})`}
          className="contact-mail-glow"
        />

        {/* =====================================
            ANIMATED ORBITAL RINGS
        ====================================== */}

        <circle
          className="contact-mail-ring"
          cx="180"
          cy="150"
          r="123"
          stroke="#ef493d"
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeDasharray="4 9"
        />

        <circle
          cx="180"
          cy="150"
          r="108"
          stroke="#f0eee6"
          strokeOpacity="0.10"
        />

        {/* =====================================
            FLOATING ENVELOPE
        ====================================== */}

        <g className="contact-mail-float">

          {/* Envelope Back */}
          <path
            d="
              M85 137
              L170 72
              Q180 64 190 72
              L275 137
              V233
              H85
              Z
            "
            fill="#712820"
            stroke="#ef493d"
            strokeWidth="1.3"
          />

          {/* =================================
              SLIDING LETTER
          ================================== */}

          <g clipPath={`url(#${clipId})`}>

            <g className="contact-mail-letter">

              {/* Letter Paper */}
              <rect
                x="104"
                y="95"
                width="152"
                height="138"
                rx="7"
                fill="#f0eee6"
              />

              {/* Red Heading Line */}
              <rect
                x="119"
                y="111"
                width="52"
                height="6"
                rx="3"
                fill="#bd3027"
              />

              {/* Letter Text Lines */}
              <rect
                x="119"
                y="130"
                width="120"
                height="5"
                rx="2.5"
                fill="#b7b2a8"
              />

              <rect
                x="119"
                y="144"
                width="95"
                height="5"
                rx="2.5"
                fill="#b7b2a8"
              />

              <rect
                x="119"
                y="158"
                width="110"
                height="5"
                rx="2.5"
                fill="#b7b2a8"
              />

              {/* Email Symbol */}
              <text
                x="218"
                y="193"
                fontSize="30"
                fontWeight="800"
                fontFamily="Manrope, sans-serif"
                fill="#bd3027"
              >
                @
              </text>

            </g>

          </g>

          {/* =================================
              FRONT OF ENVELOPE
          ================================== */}

          <path
            d="
              M85 137
              L180 193
              L275 137
              V230
              Q275 239 266 239
              H94
              Q85 239 85 230
              Z
            "
            fill={`url(#${envelopeId})`}
          />

          {/* Envelope Fold Lines */}
          <path
            d="
              M86 234 L157 179
              M274 234 L203 179
            "
            stroke="#83251e"
            strokeWidth="1.5"
          />

          {/* Envelope Edge Highlight */}
          <path
            d="M85 137 L180 193 L275 137"
            stroke="#ff8b80"
            strokeWidth="1.5"
          />

          {/* Decorative Seal */}
          <circle
            cx="180"
            cy="193"
            r="15"
            fill="#f0eee6"
          />

          <path
            d="M173 193 L178 198 L187 188"
            stroke="#bd3027"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

        </g>

        {/* =====================================
            PAPER PLANE MOTION TRAIL
        ====================================== */}

        <path
          className="contact-mail-trail"
          d="
            M269 103
            Q331 131 315 66
            Q305 35 268 40
          "
          stroke="#ef493d"
          strokeOpacity="0.5"
          strokeWidth="1.3"
          strokeDasharray="4 6"
          strokeLinecap="round"
        />

        {/* =====================================
            FLYING PAPER PLANE
        ====================================== */}

        <g className="contact-mail-plane">

          <path
            d="M265 60 L325 35 L305 94 L289 72 Z"
            fill="#f0eee6"
          />

          <path
            d="M289 72 L325 35 L297 81 L305 94 Z"
            fill="#a9a59d"
          />

          <path
            d="M289 72 L287 87 L297 81 Z"
            fill="#ef493d"
          />

        </g>

        {/* =====================================
            ANIMATED SPARKLES
        ====================================== */}

        <g
          className="contact-mail-sparkle sparkle-one"
          stroke="#ef493d"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M59 82 V96 M52 89 H66" />
        </g>

        <g
          className="contact-mail-sparkle sparkle-two"
          stroke="#ef493d"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M289 210 V222 M283 216 H295" />
        </g>

        <g
          className="contact-mail-sparkle sparkle-three"
          stroke="#f0eee6"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <path d="M125 32 V42 M120 37 H130" />
        </g>

        {/* =====================================
            FLOATING PARTICLES
        ====================================== */}

        <circle
          className="contact-mail-particle mail-particle-one"
          cx="48"
          cy="180"
          r="3"
          fill="#ef493d"
        />

        <circle
          className="contact-mail-particle mail-particle-two"
          cx="240"
          cy="38"
          r="2"
          fill="#f0eee6"
        />

        <circle
          className="contact-mail-particle mail-particle-three"
          cx="314"
          cy="169"
          r="3"
          fill="#ef493d"
        />

      </svg>

    </div>
  )
}
