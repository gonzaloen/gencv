import { useEffect, useRef } from 'react'

export default function Cursor() {
  const blobRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number>(0)
  const mouse = useRef({ x: 0, y: 0, tx: 0, ty: 0 })

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return
    const blob = blobRef.current!

    const onMove = (e: PointerEvent) => {
      mouse.current.tx = e.clientX
      mouse.current.ty = e.clientY
    }

    // Fluid blob morph - animate border-radius values over time
    let t = 0
    const animate = () => {
      // Lerp position towards target (very fast, near-instant)
      mouse.current.x += (mouse.current.tx - mouse.current.x) * 0.4
      mouse.current.y += (mouse.current.ty - mouse.current.y) * 0.4

      // Organic morphing using sine waves
      t += 0.012
      const r1 = 42 + Math.sin(t * 1.3) * 8
      const r2 = 58 + Math.cos(t * 0.9) * 8
      const r3 = 70 + Math.sin(t * 1.1 + 1) * 8
      const r4 = 30 + Math.cos(t * 1.5 + 2) * 8
      const r5 = 45 + Math.sin(t * 0.7) * 6
      const r6 = 55 + Math.cos(t * 1.2) * 6
      const r7 = 55 + Math.sin(t * 1.4 + 3) * 6
      const r8 = 45 + Math.cos(t * 0.8 + 1) * 6

      blob.style.transform = `translate3d(${mouse.current.x}px, ${mouse.current.y}px, 0) translate(-50%, -50%)`
      blob.style.borderRadius = `${r1}% ${r2}% ${r3}% ${r4}% / ${r5}% ${r6}% ${r7}% ${r8}%`

      rafRef.current = requestAnimationFrame(animate)
    }

    const onOver = (e: Event) => {
      const target = e.target as HTMLElement
      if (target.closest('a, button, [data-cursor], input, textarea, [role="button"], label, select, option')) {
        // Make translucent on interactive elements so text shows through
        blob.style.opacity = '0.35'
        blob.style.width = '56px'
        blob.style.height = '56px'
      }
    }

    const onOut = (e: Event) => {
      const target = e.target as HTMLElement
      if (target.closest('a, button, [data-cursor], input, textarea, [role="button"], label, select, option')) {
        blob.style.opacity = '0.75'
        blob.style.width = '36px'
        blob.style.height = '36px'
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, true)
    document.addEventListener('pointerout', onOut, true)
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver, true)
      document.removeEventListener('pointerout', onOut, true)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <div
      ref={blobRef}
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block"
      style={{
        width: '36px',
        height: '36px',
        background: '#A3E635',
        opacity: 0.75,
        transform: 'translate3d(0,0,0) translate(-50%,-50%)',
        borderRadius: '50%',
        willChange: 'transform, border-radius, opacity',
        transition: 'width 0.3s ease, height 0.3s ease, opacity 0.3s ease',
        top: 0,
        left: 0
      }}
    />
  )
}