import { useTranslation } from 'react-i18next'
import Section from './Section'
import RainbowText from './RainbowText'

export default function Summary() {
  const { t } = useTranslation()

  const pills = [
    { key: 'techops', k: '01' },
    { key: 'ai', k: '02' },
    { key: 'pm', k: '03' },
    { key: 'web', k: '04' }
  ] as const

  const stats = [
    { v: '15+', l: 'years neonized', rainbow: false },
    { v: '50k', l: 'visits / month', rainbow: false },
    { v: '12', l: 'writers led', rainbow: false },
    { v: '∞', l: 'pipelines automated', rainbow: true }
  ]

  return (
    <Section id="about" num="01" eyebrow={t('summary.eyebrow')} title={t('summary.title')}>
      <div className="grid gap-14 lg:gap-20 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-8">
          <p className="font-serif text-[clamp(1.4rem,2.8vw,2.4rem)] leading-[1.18] tracking-[-0.01em] text-ink">
            {t('summary.lead')}
          </p>
          <p className="text-base md:text-lg text-ink/70 leading-relaxed max-w-xl">
            {t('summary.body')}
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-y-8 gap-x-6 self-start">
          {stats.map((s) => (
            <div key={s.l} className="border-l border-ink/15 pl-4">
              <div className="font-serif text-5xl md:text-6xl text-ink leading-none">
                {s.rainbow ? (
                  <RainbowText trigger="inview" delay={120}>{s.v}</RainbowText>
                ) : (
                  s.v
                )}
              </div>
              <div className="meta mt-2">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* pills index */}
      <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-y-6 border-t border-ink/10 pt-6">
        {pills.map((p) => (
          <div key={p.key} className="flex items-center gap-3">
            <span className="meta text-accent">{p.k}</span>
            <span className="text-ink/85 font-medium">{t(`summary.pills.${p.key}`)}</span>
          </div>
        ))}
      </div>
    </Section>
  )
}