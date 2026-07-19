import { useTranslation } from 'react-i18next'
import { useState } from 'react'

const LANGS = [
  { code: 'es', label: 'ES' },
  { code: 'en', label: 'EN' },
  { code: 'ca', label: 'CA' }
]

export default function LangSwitcher() {
  const { i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const current = i18n.language?.slice(0, 2) || 'es'

  const set = (c: string) => {
    i18n.changeLanguage(c)
    localStorage.setItem('lang-min', c)
    document.documentElement.lang = c
    setOpen(false)
  }

  return (
    <div className="relative font-mono text-[11px] uppercase tracking-[0.22em]">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 py-1 text-ink hover:text-accent transition-colors"
        data-cursor="lang"
      >
        <span className={`h-1.5 w-1.5 rounded-full ${current === 'es' ? 'bg-accent' : 'bg-ink'}`} />
        {current.toUpperCase()}
      </button>
      {open && (
        <div className="absolute right-0 top-7 w-20 bg-paper2 border border-ink/10 py-1">
          {LANGS.map((l) => (
            <button
              key={l.code}
              onClick={() => set(l.code)}
              className={`flex w-full items-center justify-between px-3 py-2 text-left hover:text-accent ${
                current === l.code ? 'text-accent' : 'text-ink/70'
              }`}
            >
              <span>{l.label}</span>
              {current === l.code && <span className="h-1 w-1 rounded-full bg-accent" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}