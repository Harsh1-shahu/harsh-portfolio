import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function Scene() {
  const mountRef = useRef(null)

  useEffect(() => {
    const host = mountRef.current
    if (!host) return
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
    camera.position.z = 8

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8))
    renderer.setSize(host.clientWidth, host.clientHeight)
    renderer.setClearColor(0x000000, 0)
    host.appendChild(renderer.domElement)

    const group = new THREE.Group()

    group.scale.setScalar(0.85)

    scene.add(group)

    const geometry = new THREE.IcosahedronGeometry(2.15, 2)
    const wire = new THREE.Mesh(
      geometry,
      new THREE.MeshBasicMaterial({ color: 0xf04436, wireframe: true, transparent: true, opacity: 0.48 })
    )
    group.add(wire)

    const inner = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.18, 0.012, 180, 8, 2, 5),
      new THREE.MeshBasicMaterial({ color: 0xf2eee5, transparent: true, opacity: 0.62 })
    )
    group.add(inner)

    const points = new THREE.BufferGeometry()
    const positions = []
    for (let i = 0; i < 120; i++) {
      positions.push((Math.random() - 0.5) * 12, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 5)
    }
    points.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    const stars = new THREE.Points(points, new THREE.PointsMaterial({ color: 0xf2eee5, size: 0.018, transparent: true, opacity: 0.55 }))
    scene.add(stars)

    const resize = () => {
      const w = host.clientWidth || window.innerWidth
      const h = host.clientHeight || window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    const pointer = { x: 0, y: 0 }
    const onMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 0.45
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 0.35
    }
    let raf
    const tick = () => {
      wire.rotation.x += 0.0018
      wire.rotation.y += 0.0024
      inner.rotation.x -= 0.0013
      inner.rotation.z += 0.0018
      group.rotation.y += (pointer.x - group.rotation.y) * 0.018
      group.rotation.x += (-pointer.y - group.rotation.x) * 0.018
      stars.rotation.y += 0.00015
      renderer.render(scene, camera)
      raf = requestAnimationFrame(tick)
    }
    resize()
    tick()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      geometry.dispose()
      renderer.dispose()
      host.removeChild(renderer.domElement)
    }
  }, [])

  return <div className="three-scene" ref={mountRef} aria-hidden="true" />
}