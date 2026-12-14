
import { useState } from 'react'

import {
    CodeXml,
    Network,
} from 'lucide-react'

import {
    SiReact,
    SiNodedotjs,
    SiExpress,
    SiMongodb,
    SiJavascript,
    SiGreensock,
    SiThreedotjs,
} from 'react-icons/si'

import Scene from './Scene'

import './HeroSkillOrbit.css'

const skills = [
    {
        id: 'react',
        name: 'React.js',
        icon: SiReact,
        color: '#61dafb',
        x: 17,
        y: 25,
        category: 'FRONTEND DEVELOPMENT',
        description:
            'Responsive interfaces, reusable components and enterprise HRM & CRM applications.',
    },
    {
        id: 'node',
        name: 'Node.js',
        icon: SiNodedotjs,
        color: '#83cd29',
        x: 50,
        y: 7,
        category: 'BACKEND DEVELOPMENT',
        description:
            'Server-side application logic, authentication and database-driven services.',
    },
    {
        id: 'express',
        name: 'Express.js',
        icon: SiExpress,
        color: '#f0eee6',
        x: 83,
        y: 25,
        category: 'SERVER ARCHITECTURE',
        description:
            'REST API development, routes, controllers, middleware and data validation.',
    },
    {
        id: 'mongodb',
        name: 'MongoDB',
        icon: SiMongodb,
        color: '#47a248',
        x: 86,
        y: 50,
        category: 'DATABASE MANAGEMENT',
        description:
            'Mongoose schemas, database integration, CRUD operations and MongoDB Atlas.',
    },
    {
        id: 'api',
        name: 'REST APIs',
        icon: Network,
        color: '#f0eee6',
        x: 83,
        y: 75,
        category: 'SYSTEM INTEGRATION',
        description:
            'Frontend–backend integration, third-party APIs, AI services and authentication.',
    },
    {
        id: 'three',
        name: 'Three.js',
        icon: SiThreedotjs,
        color: '#f0eee6',
        x: 50,
        y: 93,
        category: 'CREATIVE DEVELOPMENT',
        description:
            'Interactive 3D experiences, WebGL rendering and animated visualizations.',
    },
    {
        id: 'gsap',
        name: 'GSAP',
        icon: SiGreensock,
        color: '#88ce02',
        x: 17,
        y: 75,
        category: 'MOTION & INTERACTION',
        description:
            'Scroll-triggered animations, smooth transitions and interactive web experiences.',
    },
    {
        id: 'javascript',
        name: 'JavaScript',
        icon: SiJavascript,
        color: '#F7DF1E',
        x: 14,
        y: 50,
        category: 'CORE WEB DEVELOPMENT',
        description:
            'Modern ES6+ JavaScript, asynchronous programming, dynamic interfaces, API integration and application logic.',
    },
]

export default function HeroSkillOrbit() {
    const [selected, setSelected] = useState('react')
    const [hovered, setHovered] = useState(null)

    const activeId = hovered || selected


    return (
        <div className="skill-orbit-shell">


            {/* Interactive Network */}
            <div className="skill-orbit-stage">

                {/* Decorative Orbital System */}
                <div className="skill-orbit-art" aria-hidden="true">

                    <svg
                        className="skill-orbit-connections"
                        viewBox="0 0 600 500"
                        fill="none"
                    >

                        {/* Orbital Rings */}
                        <circle
                            cx="300"
                            cy="250"
                            r="176"
                            className="skill-ring-outer"
                        />

                        <circle
                            cx="300"
                            cy="250"
                            r="145"
                            className="skill-ring-middle"
                        />

                        <circle
                            cx="300"
                            cy="250"
                            r="112"
                            className="skill-ring-inner"
                        />

                        {/* Animated Ring Segments */}
                        <circle
                            cx="300"
                            cy="250"
                            r="145"
                            className="skill-ring-progress"
                        />

                        {/* Technology Connection Lines */}
                        {skills.map((skill) => (
                            <g key={skill.id}>

                                <line
                                    x1="300"
                                    y1="250"
                                    x2={skill.x * 6}
                                    y2={skill.y * 5}
                                    className={
                                        `skill-connection ${activeId === skill.id
                                            ? 'is-active'
                                            : ''
                                        }`
                                    }
                                />

                                <circle
                                    cx={300 + (skill.x * 6 - 300) * 0.72}
                                    cy={250 + (skill.y * 5 - 250) * 0.72}
                                    r="3"
                                    className={
                                        `skill-connection-dot ${activeId === skill.id
                                            ? 'is-active'
                                            : ''
                                        }`
                                    }
                                />

                            </g>
                        ))}

                        {/* Tilted Orbital Path */}
                        <ellipse
                            cx="300"
                            cy="250"
                            rx="175"
                            ry="48"
                            transform="rotate(-24 300 250)"
                            className="skill-orbit-ellipse"
                        />

                    </svg>

                    {/* Central Three.js Object */}
                    <div className="skill-orbit-core">

                        <div className="skill-orbit-core-glow" />

                        <Scene />

                    </div>

                    {/* Central Developer Label */}
                    <div className="skill-orbit-core-label">

                        <CodeXml size={17} />

                        <span>FULL-STACK</span>

                    </div>

                </div>

                {/* Interactive Technology Buttons */}
                <div
                    className="skill-orbit-nodes"
                    aria-label="Explore my technical skills"
                >

                    {skills.map((skill) => {
                        const Icon = skill.icon

                        const isActive = activeId === skill.id

                        return (
                            <button
                                key={skill.id}
                                type="button"
                                className={
                                    `skill-orbit-node ${isActive ? 'is-active' : ''
                                    }`
                                }
                                style={{
                                    '--node-x': `${skill.x}%`,
                                    '--node-y': `${skill.y}%`,
                                    '--skill-color': skill.color,
                                }}
                                onPointerEnter={(event) => {
                                    if (event.pointerType === 'mouse') {
                                        setHovered(skill.id)
                                    }
                                }}
                                onPointerLeave={() => setHovered(null)}
                                onFocus={() => setHovered(skill.id)}
                                onBlur={() => setHovered(null)}
                                onClick={() => setSelected(skill.id)}
                                aria-pressed={selected === skill.id}
                            >

                                <Icon
                                    className="skill-orbit-icon"
                                    aria-hidden="true"
                                />

                                <span>{skill.name}</span>

                            </button>
                        )
                    })}

                </div>

            </div>


        </div>
    )
}
