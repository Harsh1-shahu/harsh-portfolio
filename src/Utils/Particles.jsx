
import { useEffect, useRef } from 'react'

export default function Particles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    if (!ctx) return

    const hero = canvas.parentElement

    let width = 0
    let height = 0
    let particles = []
    let animationId = null
    let lastTime = 0

    const motionPreference = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    const pointer = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
    }

    // =====================================
    // CREATE PARTICLES
    // =====================================

    const createParticles = () => {
      const isMobile = width <= 640

      const particleCount = Math.min(
        isMobile ? 180 : 550,
        Math.max(
          60,
          Math.floor((width * height) / 2800)
        )
      )

      particles = Array.from(
        { length: particleCount },
        () => ({
          x: Math.random() * width,
          y: Math.random() * height,

          radius: Math.random() * 0.9 + 0.4,

          speedX: (Math.random() - 0.5) * 0.35,
          speedY: (Math.random() - 0.5) * 0.35,

          opacity: Math.random() * 0.5 + 0.2,

          phase: Math.random() * Math.PI * 2,

          twinkleSpeed: Math.random() * 0.025 + 0.008,

          depth: Math.random() * 0.8 + 0.2,

          color:
            Math.random() > 0.88
              ? '239, 73, 61'
              : '240, 238, 230',
        })
      )
    }

    // =====================================
    // RESPONSIVE CANVAS SIZE
    // =====================================

    const resize = () => {
      width = hero.clientWidth
      height = hero.clientHeight

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        1.5
      )

      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      createParticles()

      if (motionPreference.matches) {
        draw(0)
      }
    }

    // =====================================
    // MOUSE PARALLAX EFFECT
    // =====================================

    const handlePointerMove = (event) => {
      const rect = hero.getBoundingClientRect()

      pointer.targetX =
        ((event.clientX - rect.left) / width - 0.5) * 35

      pointer.targetY =
        ((event.clientY - rect.top) / height - 0.5) * 35
    }

    const resetPointer = () => {
      pointer.targetX = 0
      pointer.targetY = 0
    }

    // =====================================
    // DRAW PARTICLES
    // =====================================

    const draw = (delta) => {
      ctx.clearRect(0, 0, width, height)

      pointer.x +=
        (pointer.targetX - pointer.x) * 0.035

      pointer.y +=
        (pointer.targetY - pointer.y) * 0.035

      particles.forEach((particle) => {

        // Slow floating movement
        particle.x += particle.speedX * delta
        particle.y += particle.speedY * delta

        particle.phase +=
          particle.twinkleSpeed * delta

        // Reappear from opposite edge
        if (particle.x > width + 30) {
          particle.x = -30
        }

        if (particle.x < -30) {
          particle.x = width + 30
        }

        if (particle.y > height + 30) {
          particle.y = -30
        }

        if (particle.y < -30) {
          particle.y = height + 30
        }

        // Subtle twinkling
        const alpha =
          particle.opacity *
          (0.75 + Math.sin(particle.phase) * 0.25)

        // Depth-based pointer movement
        const x =
          particle.x + pointer.x * particle.depth

        const y =
          particle.y + pointer.y * particle.depth

        ctx.beginPath()

        ctx.arc(
          x,
          y,
          particle.radius,
          0,
          Math.PI * 2
        )

        ctx.fillStyle =
          `rgba(${particle.color}, ${alpha})`

        ctx.fill()
      })
    }

    // =====================================
    // ANIMATION LOOP
    // =====================================

    const animate = (time) => {
      const delta = lastTime
        ? Math.min((time - lastTime) / 16.67, 2)
        : 1

      lastTime = time

      draw(delta)

      animationId = requestAnimationFrame(animate)
    }

    const stopAnimation = () => {
      if (animationId !== null) {
        cancelAnimationFrame(animationId)
        animationId = null
      }

      lastTime = 0
    }

    const startAnimation = () => {
      if (
        animationId !== null ||
        motionPreference.matches
      ) {
        return
      }

      animationId = requestAnimationFrame(animate)
    }

    // =====================================
    // INITIALIZE
    // =====================================

    resize()
    draw(0)

    const resizeObserver = new ResizeObserver(resize)

    resizeObserver.observe(hero)

    // Pause animation outside hero viewport
    const intersectionObserver =
      new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          startAnimation()
        } else {
          stopAnimation()
        }
      })

    intersectionObserver.observe(hero)

    const handleMotionChange = () => {
      if (motionPreference.matches) {
        stopAnimation()
        draw(0)
      } else if (
        hero.getBoundingClientRect().bottom > 0 &&
        hero.getBoundingClientRect().top <
          window.innerHeight
      ) {
        startAnimation()
      }
    }

    motionPreference.addEventListener(
      'change',
      handleMotionChange
    )

    hero.addEventListener(
      'pointermove',
      handlePointerMove
    )

    hero.addEventListener(
      'pointerleave',
      resetPointer
    )

    // =====================================
    // CLEANUP
    // =====================================

    return () => {
      stopAnimation()

      resizeObserver.disconnect()
      intersectionObserver.disconnect()

      hero.removeEventListener(
        'pointermove',
        handlePointerMove
      )

      hero.removeEventListener(
        'pointerleave',
        resetPointer
      )

      motionPreference.removeEventListener(
        'change',
        handleMotionChange
      )

      particles = []
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="hero-particles"
      aria-hidden="true"
    />
  )
}
