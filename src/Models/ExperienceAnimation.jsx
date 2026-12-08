import '../experienceAnimation.css'

export default function ExperienceAnimation() {
  return (
    <div
      className="experience-animation"
      aria-hidden="true"
    >
      <svg
        className="experience-animation-svg"
        viewBox="0 0 300 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >

        {/* Background Circle */}
        <circle
          cx="150"
          cy="150"
          r="124"
          fill="#bd3027"
          opacity="0.035"
        />

        {/* Animated Outer Ring */}
        <circle
          className="experience-animation-ring"
          cx="150"
          cy="150"
          r="119"
          stroke="#bd3027"
          strokeOpacity="0.35"
          strokeDasharray="4 8"
        />

        {/* Inner Ring */}
        <circle
          cx="150"
          cy="150"
          r="101"
          stroke="#bd3027"
          strokeOpacity="0.12"
        />

        {/* Floating CV Document */}
        <g className="experience-document">

          {/* Document Shadow */}
          <rect
            x="91"
            y="57"
            width="132"
            height="186"
            rx="8"
            fill="#bd3027"
            opacity="0.14"
          />

          {/* Main Document */}
          <path
            d="
              M79 50
              H179
              L215 86
              V226
              Q215 235 206 235
              H88
              Q79 235 79 226
              Z
            "
            fill="#f8f5ed"
            stroke="#bd3027"
            strokeWidth="1.6"
          />

          {/* Folded Paper Corner */}
          <path
            d="M179 50 V86 H215 Z"
            fill="#e1c6bd"
            stroke="#bd3027"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />

          {/* Profile Avatar */}
          <circle
            cx="111"
            cy="93"
            r="17"
            fill="#bd3027"
          />

          <circle
            cx="111"
            cy="88"
            r="5"
            fill="#f8f5ed"
          />

          <path
            d="M100 103 Q111 88 122 103"
            fill="#f8f5ed"
          />

          {/* Name */}
          <rect
            x="138"
            y="84"
            width="43"
            height="6"
            rx="3"
            fill="#171715"
          />

          {/* Designation */}
          <rect
            x="138"
            y="96"
            width="34"
            height="4"
            rx="2"
            fill="#bd3027"
          />

          {/* Section Dividers */}
          <path
            d="M96 124 H196 M96 161 H196"
            stroke="#bd3027"
            strokeOpacity="0.3"
          />

          {/* Animated Resume Text */}
          <g className="experience-document-lines">

            <rect
              x="96"
              y="135"
              width="85"
              height="5"
              rx="2.5"
              fill="#8f8a81"
            />

            <rect
              x="96"
              y="146"
              width="65"
              height="4"
              rx="2"
              fill="#b8b3a8"
            />

            <rect
              x="96"
              y="173"
              width="80"
              height="5"
              rx="2.5"
              fill="#8f8a81"
            />

            <rect
              x="96"
              y="184"
              width="61"
              height="4"
              rx="2"
              fill="#b8b3a8"
            />

          </g>

          {/* Resume Label */}
          <rect
            x="96"
            y="204"
            width="66"
            height="16"
            rx="3"
            fill="#bd3027"
            fillOpacity="0.12"
          />

          <text
            x="129"
            y="215"
            textAnchor="middle"
            fontFamily="DM Mono, monospace"
            fontSize="9"
            fontWeight="700"
            fill="#bd3027"
          >
            RESUME
          </text>

        </g>

        {/* Animated Download Badge */}
        <g className="experience-download-badge">

          <rect
            x="190"
            y="183"
            width="69"
            height="69"
            rx="15"
            fill="#bd3027"
          />

          {/* Download Tray */}
          <path
            d="M207 221 V235 H242 V221"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Moving Download Arrow */}
          <g
            className="experience-download-arrow"
            stroke="#ffffff"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M224.5 197 V220" />

            <path
              d="
                M216 211.5
                L224.5 220
                L233 211.5
              "
            />
          </g>

        </g>

        {/* Decorative Sparkles */}
        <g
          className="experience-animation-sparkles"
          stroke="#bd3027"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M42 94 V108 M35 101 H49" />

          <path d="M249 78 V90 M243 84 H255" />

          <path d="M61 213 V223 M56 218 H66" />
        </g>

        {/* Floating Particles */}
        <circle
          className="experience-animation-particle"
          cx="49"
          cy="155"
          r="3"
          fill="#bd3027"
        />

        <circle
          className="experience-animation-particle"
          cx="246"
          cy="137"
          r="2"
          fill="#bd3027"
        />

        <circle
          className="experience-animation-particle"
          cx="137"
          cy="273"
          r="2"
          fill="#bd3027"
        />

      </svg>
    </div>
  )
}
