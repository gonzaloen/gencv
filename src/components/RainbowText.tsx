import { useEffect, useRef, type ReactNode } from 'react'

type Props = {
  children: ReactNode
  /** whether to run the sweep animation on mount (default) or on scroll-into-view */
  trigger?: 'mount' | 'inview'
  className?: string
  as?: React.ElementType
  delay?: number
}

// Replicates the Framer "rainbow sweep + deblur" entry effect.
// Two stacked <span>s: invisible measurement copy + visible gradient copy.
export default function RainbowText({ children, trigger = 'mount', className = '', as, delay = 0 }: Props) {
  const Tag = (as || 'span') as React.ElementType
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || trigger !== 'inview') return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const target = e.target.querySelector('.rainbow') as HTMLElement
            if (target) {
              window.setTimeout(() => target.classList.add('is-in'), delay)
              io.unobserve(e.target)
            }
          }
        })
      },
      { threshold: 0.4, rootMargin: '0px 0px -10% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [trigger, delay])

  const measurement = (
    <span aria-hidden className="opacity-0 pointer-events-none select-none">{children}</span>
  )
  const rainbow = (
    <span
      className={`rainbow ${trigger === 'inview' ? 'is-pending' : ''} ${className}`}
      style={trigger === 'mount' ? ({ animationDelay: `${delay}ms` } as React.CSSProperties) : undefined}
      aria-hidden
    >
      {children}
    </span>
  )

  return (
    <Tag
      ref={ref}
      className="relative inline-block whitespace-nowrap"
      style={{ position: 'relative' }}
    >
      {measurement}
      <span
        className="pointer-events-none absolute left-0 right-0 top-0 bottom-0 flex items-center"
        aria-hidden
      >
        {rainbow}
      </span>
    </Tag>
  )
}