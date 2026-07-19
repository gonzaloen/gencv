import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Section from './Section'
import RainbowText from './RainbowText'
import { PERSON } from '../data/cv'

type Row = { key: string; label: string; value: string; href: string; copy?: string }

export default function Contact() {
  const { t } = useTranslation()
  const [copied, setCopied] = useState<string | null>(null)

  const rows: Row[] = [
    { key: 'email', label: t('contact.email'), value: PERSON.email, href: `mailto:${PERSON.email}`, copy: PERSON.email },
    { key: 'phone', label: t('contact.phone'), value: PERSON.phone, href: `tel:${PERSON.phone}`, copy: PERSON.phone },
    { key: 'linkedin', label: t('contact.linkedin'), value: PERSON.linkedinHandle, href: PERSON.linkedin },
    { key: 'blog', label: t('contact.blog'), value: PERSON.blogHandle, href: PERSON.blog }
  ]

  const copy = (e: React.MouseEvent, txt: string, key: string) => {
    e.preventDefault()
    navigator.clipboard?.writeText(txt)
    setCopied(key)
    setTimeout(() => setCopied(null), 1400)
  }

  return (
    <Section id="contact" num="05" eyebrow={t('contact.eyebrow')} title={t('contact.title')} align="center">
      <p className="font-serif italic text-2xl md:text-3xl text-ink/70 leading-snug -mt-8 md:-mt-14 mb-16 max-w-2xl mx-auto">
        {t('contact.lead')}
      </p>

      {/* giant mailto CTA */}
      <a
        href={`mailto:${PERSON.email}`}
        className="link block font-serif text-[clamp(2.4rem,8vw,7rem)] leading-[0.95] tracking-[-0.02em] text-ink text-center mb-20"
        data-cursor="email"
      >
        <RainbowText trigger="inview" delay={150} className="!whitespace-normal [&>.rainbow]:!whitespace-normal">
          {PERSON.email}
        </RainbowText>
        <span className="text-accent">_</span>
      </a>

      <ul className="border-t border-ink/10 divide-y divide-ink/10">
        {rows.map((r) => (
          <li key={r.key} className="grid grid-cols-12 gap-4 py-5 items-center">
            <div className="col-span-12 md:col-span-3 meta">{r.label}</div>
            <a
              href={r.href}
              target={r.key === 'email' || r.key === 'phone' ? undefined : '_blank'}
              rel="noreferrer"
              className="col-span-12 md:col-span-7 link text-ink md:text-lg"
              data-cursor={r.key}
            >
              {r.value}
            </a>
            <div className="col-span-12 md:col-span-2 md:text-right">
              {r.copy ? (
                <button
                  onClick={(e) => copy(e, r.copy!, r.key)}
                  className="link meta text-gray1"
                  data-cursor="copy"
                >
                  {copied === r.key ? <span className="text-accent">copied ✓</span> : t('contact.copy')}
                </button>
              ) : (
                <a href={r.href} target="_blank" rel="noreferrer" className="link meta text-gray1" data-cursor={r.key}>
                  ↗ open
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}