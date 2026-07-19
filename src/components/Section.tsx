import { useEffect, useRef, type ReactNode } from 'react'

type Props = {
  id?: string
  num: string
  eyebrow: string
  title: string
  children: ReactNode
  align?: 'left' | 'center'
}

export default function Section({ id, num, eyebrow, title, children, align = 'left' }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section id={id} className="section-pad relative">
      <div ref={ref} className="reveal container-px mx-auto max-w-7xl">
        <div className="hairline pt-6 mb-16 md:mb-24 grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-4 meta flex items-center gap-3">
            <span className="text-accent">{num}</span>
            <span>{eyebrow}</span>
          </div>
          <h2 className={`md:col-span-8 font-serif text-[clamp(2.2rem,6vw,5rem)] leading-[0.96] tracking-[-0.02em] text-ink ${
            align === 'center' ? 'md:text-center mx-auto' : ''
          }`}>
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  )
}