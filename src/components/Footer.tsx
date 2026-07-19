import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="border-t border-ink/10 py-10">
      <div className="container-px mx-auto max-w-7xl flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div className="font-serif text-2xl md:text-3xl text-ink">
          Gonzalo Esteban<span className="text-accent">.</span>
        </div>
        <div className="meta text-gray1">{t('footer.made')}</div>
      </div>
      <div className="container-px mx-auto max-w-7xl mt-8 meta text-gray1 flex justify-between">
        <span>© {new Date().getFullYear()} · {t('footer.rights')}</span>
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
          v.02 minimal
        </span>
      </div>
    </footer>
  )
}