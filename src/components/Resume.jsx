import { useEffect, useState } from 'react'
import {
    FileText,
    Download,
    ArrowUpRight,
    BriefcaseBusiness,
    GraduationCap,
    MapPin,
    CodeXml,
    Eye,
    X,
} from 'lucide-react'

import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile } from '../data/profile'
import '../Resume.css'
import resumePDF from "../Assets/Harsh's Resume.pdf"

const resumeURL = resumePDF

const resumeDetails = [
    {
        icon: BriefcaseBusiness,
        label: 'EXPERIENCE',
        value: '2 Years',
        description: 'NJ Softtech',
    },
    {
        icon: GraduationCap,
        label: 'EDUCATION',
        value: 'Bachelor of Commerce',
        description: 'City Premier College',
    },
    {
        icon: MapPin,
        label: 'LOCATION',
        value: 'Nagpur, India',
        description: 'Open to opportunities',
    },
    {
        icon: CodeXml,
        label: 'SPECIALIZATION',
        value: 'MERN Stack',
        description: 'Full-Stack Web Development',
    },
]

const technologies = [
    'HTML',
    'CSS',
    'JavaScript',
    'TypeScript',
    'React.js',
    'Next.js',
    'Tailwind CSS',
    'Node.js',
    'Express.js',
    'MongoDB',
    'REST APIs',
    'GSAP',
]

export default function Resume() {
    const [showPreview, setShowPreview] = useState(false)

    // Refresh scroll animations when PDF preview expands
    useEffect(() => {
        const frame = requestAnimationFrame(() => {
            ScrollTrigger.refresh()
        })

        return () => cancelAnimationFrame(frame)
    }, [showPreview])

    return (
        <section
            id="resume"
            className="resume-section paper-section"
        >

            {/* Section Heading */}
            <div className="resume-heading reveal">
                <div>
                    <p className="eyebrow">
                        <span className="red-line" />
                        MY PROFESSIONAL PROFILE
                    </p>

                    <h2>
                        RESUME<span>.</span>
                    </h2>
                </div>

                <p className="resume-heading-description">
                    A closer look at my professional experience,
                    technical expertise, education and journey
                    as a developer.
                </p>
            </div>

            {/* Resume Layout */}
            <div className="resume-layout">

                {/* Left Side - Professional Details */}
                <div className="resume-information reveal">

                    <p className="resume-index">
                        <span />
                        01 / CURRICULUM VITAE
                    </p>

                    <h3>{profile.name}</h3>

                    <p className="resume-role">
                        Full-Stack MERN Developer
                    </p>

                    <p className="resume-summary">
                        A passionate Full-Stack Developer with
                        hands-on experience in building responsive,
                        interactive and scalable web applications.
                        Skilled in frontend development, backend
                        architecture, REST API integration,
                        database management and authentication.
                    </p>

                    {/* Professional Information */}
                    <div className="resume-details-grid">
                        {resumeDetails.map((item) => {
                            const Icon = item.icon

                            return (
                                <div
                                    key={item.label}
                                    className="resume-detail-item"
                                >
                                    <div className="resume-detail-icon">
                                        <Icon size={21} strokeWidth={1.7} />
                                    </div>

                                    <div>
                                        <small>{item.label}</small>

                                        <strong>{item.value}</strong>

                                        <p>{item.description}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>

                    {/* Technology Stack */}
                    <div className="resume-technologies">
                        <p>TECHNICAL EXPERTISE</p>

                        <div className="resume-tech-list">
                            {technologies.map((technology) => (
                                <span key={technology}>
                                    {technology}
                                </span>
                            ))}
                        </div>
                    </div>

                </div>

                {/* Right Side - Resume Document */}
                <div className="resume-document reveal">

                    <div className="resume-document-top">
                        <span>PROFESSIONAL DOCUMENT</span>
                        <span>PDF / CV</span>
                    </div>

                    <div className="resume-document-visual">

                        <div className="resume-orbit orbit-one" />
                        <div className="resume-orbit orbit-two" />
                        <div className="resume-orbit orbit-three" />

                        <div className="resume-file-icon">
                            <FileText size={85} strokeWidth={1.1} />
                            <span>PDF</span>
                        </div>

                    </div>

                    <div className="resume-document-info">
                        <h3>My Curriculum Vitae</h3>

                        <p>
                            Explore my complete professional profile,
                            work experience, projects, education and
                            technical qualifications.
                        </p>
                    </div>

                    {/* Resume Actions */}
                    <div className="resume-actions">

                        <button
                            type="button"
                            className="resume-view-btn"
                            onClick={() => setShowPreview(
                                (previous) => !previous
                            )}
                            aria-expanded={showPreview}
                            aria-controls="resume-preview"
                        >
                            {showPreview ? (
                                <X size={20} />
                            ) : (
                                <Eye size={20} />
                            )}

                            {showPreview
                                ? 'Close Preview'
                                : 'View Resume'}

                            <ArrowUpRight
                                size={18}
                                className="resume-action-arrow"
                            />
                        </button>

                        <a
                            href={resumeURL}
                            download="Harsh-Rajesh-Shahu-Resume.pdf"
                            className="resume-download-btn"
                        >
                            <Download size={20} />

                            Download Resume

                            <ArrowUpRight
                                size={18}
                                className="resume-action-arrow"
                            />
                        </a>

                    </div>

                    <a
                        href={resumeURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="resume-external-link"
                    >
                        Open PDF in new tab
                        <ArrowUpRight size={15} />
                    </a>

                </div>
            </div>

            {/* Expandable PDF Preview */}
            {showPreview && (
                <div
                    id="resume-preview"
                    className="resume-preview"
                >

                    <div className="resume-preview-header">
                        <div>
                            <FileText size={23} />

                            <span>
                                Harsh Rajesh Shahu — Resume
                            </span>
                        </div>

                        <button
                            type="button"
                            onClick={() => setShowPreview(false)}
                            aria-label="Close resume preview"
                        >
                            <X size={23} />
                        </button>
                    </div>

                    <iframe
                        src={resumeURL}
                        title="Harsh Rajesh Shahu Resume PDF"
                        className="resume-pdf-frame"
                        data-lenis-prevent
                    />

                    <div className="resume-preview-footer">
                        <span>
                            Unable to view the PDF?
                        </span>

                        <a
                            href={resumeURL}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Open in new tab
                            <ArrowUpRight size={16} />
                        </a>
                    </div>

                </div>
            )}

        </section>
    )
}