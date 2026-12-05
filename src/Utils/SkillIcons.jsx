
import { useLayoutEffect, useRef } from 'react'

import {
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaReact,
    FaBootstrap,
    FaNodeJs,
} from 'react-icons/fa'

import {
    SiTailwindcss,
    SiExpress,
    SiMongodb,
    SiNextdotjs,
} from 'react-icons/si'


import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Technology icons configuration
const technologies = [
    {
        name: 'HTML5',
        icon: FaHtml5,
        color: '#E34F26',
    },
    {
        name: 'CSS3',
        icon: FaCss3Alt,
        color: '#1572B6',
    },
    {
        name: 'JavaScript',
        icon: FaJs,
        color: '#F7DF1E',
    },
    {
        name: 'React.js',
        icon: FaReact,
        color: '#61DAFB',
    },
    {
        name: 'Tailwind CSS',
        icon: SiTailwindcss,
        color: '#38BDF8',
    },
    {
        name: 'Bootstrap',
        icon: FaBootstrap,
        color: '#7952B3',
    },
    {
        name: 'Node.js',
        icon: FaNodeJs,
        color: '#83CD29',
    },
    {
        name: 'Express.js',
        icon: SiExpress,
        color: '#F0EEE6',
    },
    {
        name: 'MongoDB',
        icon: SiMongodb,
        color: '#47A248',
    },
    {
        name: 'Next.js',
        icon: SiNextdotjs,
        color: '#FFFFFF',
    },
]

export default function SkillIcons() {
    const containerRef = useRef(null)

    useLayoutEffect(() => {
        const mm = gsap.matchMedia()

        mm.add(
            '(prefers-reduced-motion: no-preference)',
            () => {
                const cards =
                    containerRef.current.querySelectorAll(
                        '.technology-card'
                    )

                // Animate section heading
                gsap.from('.technology-heading', {
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power3.out',

                    scrollTrigger: {
                        trigger: '.technology-heading',
                        start: 'top 90%',
                        once: true,
                    },
                })

                // Animate individual technology cards
                cards.forEach((card, index) => {
                    gsap.fromTo(
                        card,
                        {
                            y: 65,
                            opacity: 0,
                            scale: 0.75,
                            rotation: index % 2 === 0 ? -8 : 8,
                        },
                        {
                            y: 0,
                            opacity: 1,
                            scale: 1,
                            rotation: 0,

                            duration: 1,
                            delay: index * 0.08,

                            ease: 'back.out(1.5)',

                            scrollTrigger: {
                                trigger: card,
                                start: 'top 92%',
                                once: true,
                            },
                        }
                    )
                })
            },
            containerRef
        )

        return () => mm.revert()
    }, [])

    return (
        <div
            ref={containerRef}
            className="technology-section"
        >

            {/* Technology Heading */}
            <div className="technology-heading">

                <p className="eyebrow">
                    <span className="red-line" />
                    CORE TECHNOLOGIES
                </p>

                <h3>
                    Tools I <span>build with.</span>
                </h3>

                <p className="technology-description">
                    The core technologies behind my
                    modern, responsive and interactive
                    web experiences.
                </p>

            </div>

            {/* Technology Icons */}
            <div className="technology-grid">

                {technologies.map((technology, index) => {
                    const Icon = technology.icon

                    return (
                        <div
                            key={technology.name}
                            className="technology-card"
                            style={{
                                '--tech-color': technology.color,
                            }}
                        >

                            <div className="technology-card-inner">

                                <span className="technology-number">
                                    {String(index + 1).padStart(2, '0')}
                                </span>

                                <div
                                    className={`technology-icon ${technology.name === 'React.js'
                                        ? 'react-icon'
                                        : ''
                                        }`}
                                    aria-hidden="true"
                                >
                                    <Icon />
                                </div>

                                <h4 className="technology-name">
                                    {technology.name}
                                </h4>

                                <span className="technology-line" />

                            </div>

                        </div>
                    )
                })}

            </div>

        </div>
    )
}
