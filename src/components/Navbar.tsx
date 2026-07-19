import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion } from 'framer-motion'
import LangSwitcher from './LangSwitcher'

export default function Navbar() {
  const { t } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    const el = document.querySelector(id)
    const lenis = (window as any).__lenis
    if (el && lenis) lenis.scrollTo(el as HTMLElement, { offset: -40 })
    else if (el) (el as HTMLElement).scrollIntoView({ behavior: 'smooth' })
  }

  const links = [
    { href: '#about', label: t('nav.summary') },
    { href: '#experience', label: t('nav.experience') },
    { href: '#skills', label: t('nav.skills') },
    { href: '#education', label: t('nav.education') },
    { href: '#contact', label: t('nav.contact') }
  ]

  return (
    <div className={`fixed top-0 left-0 right-0 z-50 transition-shadow duration-500 ${scrolled ? 'shadow-[0_1px_0_0_rgba(10,10,10,0.06)]' : ''}`}>
      <nav className="glass-nav w-full">
        <div className="mx-auto max-w-[1200px] flex items-center justify-between py-2.5 px-6 md:px-10">
          {/* left: logo */}
          <a href="#top" onClick={scrollTo('#top')} className="meta-dark flex items-center gap-2 group flex-shrink-0">
            <span className="font-serif text-xl text-ink not-italic">
              Gonzalo<span className="text-accent">.</span>
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray1 group-hover:text-accent transition-colors hidden sm:inline">
              cv
            </span>
          </a>

          {/* center: links (absolutely centered overlay) */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 gap-7">
            {links.map((l) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={scrollTo(l.href)}
                initial="rest"
                animate="rest"
                whileHover="hover"
                className="relative flex flex-col items-center justify-center py-2"
                data-cursor="menu"
              >
                <span className="font-sans text-sm text-gray1 transition-colors duration-200">
                  {l.label}
                </span>
                <motion.span
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-accent"
                  variants={{
                    rest: { opacity: 0, scale: 0, width: '100%', height: '1px', borderRadius: '4px' },
                    hover: { opacity: 1, scale: 1, width: '6px', height: '6px', borderRadius: '999px' }
                  }}
                  initial="rest"
                  animate="rest"
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                />
              </motion.a>
            ))}
          </div>

          {/* right: availability pill + lang + hamburger (mobile) */}
          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
            <div className="hidden sm:flex items-center gap-2 rounded-full border border-ink/15 px-3 py-1.5 meta-dark">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500/60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-500" />
              </span>
              {t('hero.available')}
            </div>
            <LangSwitcher />
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden flex items-center justify-center h-9 w-9 rounded-full border border-ink/15"
              aria-label="menu"
            >
              <span className="relative block h-3 w-4">
                <span className={`absolute left-0 top-0 h-px w-full bg-ink transition-transform duration-300 ${mobileOpen ? 'translate-y-1.5 rotate-45' : ''}`} />
                <span className={`absolute left-0 top-1.5 h-px w-full bg-ink transition-opacity duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
                <span className={`absolute left-0 top-3 h-px w-full bg-ink transition-transform duration-300 ${mobileOpen ? '-translate-y-1.5 -rotate-45' : ''}`} />
              </span>
            </button>
          </div>
        </div>

        {/* mobile dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
              className="md:hidden overflow-hidden glass-nav border-t border-ink/10"
            >
              <div className="flex flex-col px-6 py-4">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={(e) => { scrollTo(l.href)(e); setMobileOpen(false) }}
                    className="py-3 font-serif text-2xl text-ink border-b border-ink/5 last:border-0"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </div>
  )
}