import { useTranslation } from 'react-i18next'
import Section from './Section'

export default function Education() {
  const { t } = useTranslation()
  const list = t('education-list', { returnObjects: true }) as Array<{ title: string; place: string; period: string }>

  return (
    <Section id="education" num="04" eyebrow={t('education.eyebrow')} title={t('education.title')}>
      <ul className="border-y border-ink/10 divide-y divide-ink/10">
        {list.map((e, i) => (
          <li key={e.title} className="grid grid-cols-12 gap-4 py-7 md:py-9 items-baseline">
            <div className="col-span-12 md:col-span-1 meta text-accent">
              {String(i + 1).padStart(2, '0')}
            </div>
            <div className="col-span-12 md:col-span-7">
              <h3 className="font-serif text-2xl md:text-3xl text-ink leading-tight">{e.title}</h3>
              <p className="text-ink/60 mt-1">{e.place}</p>
            </div>
            <div className="col-span-12 md:col-span-4 meta md:text-right">{e.period}</div>
          </li>
        ))}
      </ul>
    </Section>
  )
}