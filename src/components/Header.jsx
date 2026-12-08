
import { useEffect, useRef, useState } from 'react'

import {
  Menu,
  X,
  BriefcaseBusiness,
  UserRound,
  CodeXml,
  Mail,
  ArrowUpRight,
  ArrowDownRight,
  FileText,
} from 'lucide-react'

// Navigation configuration
const menus = [
  {
    label: 'Work',
    id: 'work',
    icon: BriefcaseBusiness,
    description: 'Selected projects',
  },
  {
    label: 'Skills',
    id: 'skills',
    icon: CodeXml,
    description: 'Technologies & expertise',
  },
  {
    label: 'About',
    id: 'about',
    icon: UserRound,
    description: 'Get to know me',
  },
  {
    label: 'Experience',
    id: 'experience',
    icon: BriefcaseBusiness,
    description: 'Professional journey & education',
  },
  {
    label: 'Contact',
    id: 'contact',
    icon: Mail,
    description: "Let's connect",
  },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  const [activeMenu, setActiveMenu] = useState('')

  // Header background based on scroll position
  const [isScrolled, setIsScrolled] = useState(
    () => window.scrollY >= 60
  )

  const menuButtonRef = useRef(null)

  // Close mobile menu on navigation
  const handleMenuClick = () => {
    setOpen(false)
  }



  // ==========================================
  // SCROLL BASED ACTIVE NAVIGATION (SCROLLSPY)
  // ==========================================

  useEffect(() => {
    const sections = menus
      .map((menu) => document.getElementById(menu.id))
      .filter(Boolean)

    let animationFrame = null

    const updateActiveSection = () => {

      // Switch header theme after scrolling 60px
      const scrolled = window.scrollY >= 60

      setIsScrolled((previous) =>
        previous === scrolled ? previous : scrolled
      )

      const header = document.querySelector('.site-header')

      const headerHeight = header?.offsetHeight || 76
      const viewportHeight = window.innerHeight

      // Detection point below the fixed header
      const scrollPosition =
        headerHeight +
        (viewportHeight - headerHeight) * 0.25

      let currentSection = ''

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect()

        if (
          rect.top <= scrollPosition &&
          rect.bottom > scrollPosition
        ) {
          currentSection = section.id
        }
      })

      // Correctly highlight Contact at the bottom
      const page = document.scrollingElement
      const contact = document.getElementById('contact')

      if (page && contact) {
        const contactRect = contact.getBoundingClientRect()

        const isBottom =
          page.scrollTop + page.clientHeight >=
          page.scrollHeight - 5

        if (
          isBottom &&
          contactRect.top < viewportHeight &&
          contactRect.bottom > headerHeight
        ) {
          currentSection = 'contact'
        }
      }

      setActiveMenu((previous) =>
        previous === currentSection
          ? previous
          : currentSection
      )
    }

    // Optimize scroll event performance
    const handleScroll = () => {
      if (animationFrame !== null) return

      animationFrame = requestAnimationFrame(() => {
        updateActiveSection()
        animationFrame = null
      })
    }

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    window.addEventListener('resize', handleScroll)

    const resizeObserver = new ResizeObserver(handleScroll)
    const main = document.querySelector('main')

    if (main) {
      resizeObserver.observe(main)
    }

    // Detect initial section
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)

      resizeObserver.disconnect()

      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [])



  // Close menu using Escape key
  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  // Reset mobile menu when switching to desktop
  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 641px)')

    const handleResize = (event) => {
      if (event.matches) {
        setOpen(false)
      }
    }

    mediaQuery.addEventListener('change', handleResize)

    return () => {
      mediaQuery.removeEventListener('change', handleResize)
    }
  }, [])

  return (
    <header
      className={`site-header ${isScrolled ? 'header-light' : 'header-dark'
        }`}
    >

      {/* Brand Logo */}
      <a
        href="#top"
        className="brand"
        onClick={() => handleMenuClick('top')}
      >
        HS<span>.</span>
      </a>

      {/* Background Overlay */}
      <div
        className={`mobile-nav-overlay ${open ? 'overlay-active' : ''
          }`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
        data-lenis-prevent
      />

      {/* Navigation */}
      <nav
        id="primary-navigation"
        aria-label="Main navigation"
        className={`nav-links ${open ? 'nav-open' : ''
          }`}
        data-lenis-prevent
      >

        {/* Mobile Menu Heading */}
        <div className="mobile-nav-heading">
          <span>EXPLORE PORTFOLIO</span>
          <span>01 — {String(menus.length).padStart(2, '0')}</span>
        </div>

        {/* Navigation Items */}
        {menus.map((menu, index) => {
          const Icon = menu.icon
          const isActive = activeMenu === menu.id

          return (
            <a
              key={menu.id}
              href={`#${menu.id}`}
              className={`nav-item ${isActive ? 'active' : ''
                }`}
              style={{ '--menu-index': index }}
              onClick={() => handleMenuClick(menu.id)}
              aria-current={isActive ? 'location' : undefined}
            >

              {/* Menu Icon */}
              <span className="nav-icon">
                <Icon size={22} strokeWidth={1.8} />
              </span>

              {/* Menu Content */}
              <span className="nav-content">
                <span className="nav-label">
                  {menu.label}
                </span>

                <span className="nav-description">
                  {menu.description}
                </span>
              </span>

              {/* Menu Arrow */}
              <ArrowUpRight
                size={21}
                className="nav-arrow"
              />

            </a>
          )
        })}

        {/* Mobile Menu Footer */}
        <div className="mobile-nav-footer">
          <span>PORTFOLIO © {new Date().getFullYear()}</span>
          <ArrowDownRight size={17} />
        </div>

      </nav>

      {/* Available for Work */}
      <a
        className="header-availability"
        href="#contact"
        onClick={() => handleMenuClick('contact')}
      >
        <span className="status-dot" />
        AVAILABLE FOR WORK
      </a>

      {/* Mobile Menu Toggle Button */}
      <button
        ref={menuButtonRef}
        type="button"
        className={`mobile-menu ${open ? 'menu-active' : ''
          }`}
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="primary-navigation"
      >
        {open ? (
          <X key="close" size={24} />
        ) : (
          <Menu key="menu" size={24} />
        )}
      </button>

    </header>
  )
}
