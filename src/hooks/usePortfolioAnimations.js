import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export default function usePortfolioAnimations(
  root,
  welcomeDelay = 0
) {
  useEffect(() => {

    // ==========================================
    // LENIS SMOOTH SCROLLING
    // ==========================================

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.9,
    })

    lenis.on('scroll', ScrollTrigger.update)

    // ==========================================
    // PROJECT DETAILS MODAL SCROLL LOCK
    // ==========================================

    const stopForModal = () => {
      lenis.stop()
    }

    const resumeAfterModal = () => {
      lenis.start()
    }

    window.addEventListener(
      'portfolio:modal-open',
      stopForModal
    )

    window.addEventListener(
      'portfolio:modal-close',
      resumeAfterModal
    )

    // ==========================================
    // GSAP AND LENIS SYNCHRONIZATION
    // ==========================================

    const raf = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    const ctx = gsap.context(() => {

      // ========================================
      // HERO ENTRANCE ANIMATION
      // ========================================

      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches

      if (!reducedMotion) {
        gsap.from(
          '.hero-kicker, .hero-title, .hero-bottom',
          {
            y: 42,
            opacity: 0,
            duration: 1.05,
            stagger: 0.14,
            ease: 'power3.out',

            // Wait for welcome screen exit
            delay: welcomeDelay + 0.2,
          }
        )
      }

      // ========================================
      // HERO 3D ORBIT PARALLAX
      // ========================================

      gsap.to('.hero-orbit', {
        yPercent: -14,
        rotate: 12,
        ease: 'none',

        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })

      // ========================================
      // GLOBAL SCROLL REVEAL
      // ========================================

      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.fromTo(
          el,
          {
            y: 48,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',

            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        )
      })

      // ========================================
      // PROJECT CARD REVEAL ANIMATION
      // ========================================

      gsap.utils
        .toArray('.project-card')
        .forEach((el, i) => {
          gsap.fromTo(
            el,
            {
              y: 70,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              delay: i * 0.08,
              ease: 'power3.out',

              scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                once: true,
              },
            }
          )
        })

      // ========================================
      // ABOUT IMAGE PARALLAX
      // ========================================

      gsap.to('.about-photo img', {
        yPercent: 12,
        ease: 'none',

        scrollTrigger: {
          trigger: '.about-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })

      // ========================================
      // SKILLS ROW ANIMATION
      // ========================================

      gsap.from('.skill-row', {
        x: -36,
        opacity: 0,
        stagger: 0.12,
        duration: 0.75,
        ease: 'power2.out',

        scrollTrigger: {
          trigger: '.skills-list',
          start: 'top 78%',
          once: true,
        },
      })

    }, root)

    // ==========================================
    // CURVED PARALLAX FOOTER REVEAL
    // ==========================================

    const mm = gsap.matchMedia()


    // ==========================================
    // WORK & EXPERIENCE PARALLAX REVEAL
    // Straight section edges without curves
    // ==========================================

    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {

        const sections = root.current?.querySelectorAll(
          '.work-section, .experience-section'
        )

        sections?.forEach((section) => {

          const content = section.querySelector(
            '.section-reveal-content'
          )

          if (!content) return

          gsap.fromTo(
            content,
            {
              y: () =>
                -Math.min(
                  section.offsetHeight * 0.18,
                  window.innerHeight * 0.22,
                  window.innerWidth <= 640 ? 65 : 160
                ),
            },
            {
              y: 0,
              ease: 'none',

              scrollTrigger: {
                trigger: section,

                start: 'top bottom',

                end: () => {
                  const header = document.querySelector(
                    '.site-header'
                  )

                  return `top ${header?.offsetHeight || 76}px`
                },

                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          )

        })

      }
    )


    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {

        const experience = root.current?.querySelector(
          '.experience-section'
        )

        const footer = root.current?.querySelector(
          '.footer-reveal'
        )

        const content = footer?.querySelector(
          '.footer-reveal-content'
        )

        if (!experience || !footer || !content) return

        const timeline = gsap.timeline({
          defaults: {
            ease: 'none',
          },

          scrollTrigger: {
            trigger: footer,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: true,
            invalidateOnRefresh: true,
          },
        })

        // Reveal footer content from behind
        // the previous section.

        timeline.fromTo(
          content,
          {
            y: () =>
              -Math.min(
                content.offsetHeight * 0.25,
                window.innerHeight * 0.28,
                220
              ),
          },
          {
            y: 0,
            duration: 1,
          },
          0
        )

        // Gradually flatten the curved transition.

        timeline.fromTo(
          experience,
          {
            '--footer-curve-progress': 1,
          },
          {
            '--footer-curve-progress': 0,
            duration: 0.55,
          },
          0
        )
      }
    )

    // ==========================================
    // CLEANUP
    // ==========================================

    return () => {
      mm.revert()
      ctx.revert()

      gsap.ticker.remove(raf)

      window.removeEventListener(
        'portfolio:modal-open',
        stopForModal
      )

      window.removeEventListener(
        'portfolio:modal-close',
        resumeAfterModal
      )

      lenis.destroy()
    }

  }, [root, welcomeDelay])
}