import { useTranslation } from 'react-i18next'

// Single horizontal marquee strip with skill keywords separated by accent dots.
// Pure CSS animation, paused on hover.
export default function Marquee() {
  const { t } = useTranslation()
  const groups = ['techops', 'web', 'ai', 'marketing', 'pm', 'languages'] as const
  const items: string[] = []
  groups.forEach((g) => {
    const list = t(`skills-list.${g}`, { returnObjects: true }) as string[]
    list.forEach((s) => items.push(s))
  })
  // duplicate for seamless loop
  const doubled = [...items, ...items]

  return (
    <div className="relative border-y border-ink/10 bg-paper2 overflow-hidden py-5 group">
      <div className="flex whitespace-nowrap will-change-transform animate-marquee group-hover:[animation-play-state:paused]">
        {doubled.map((s, i) => (
          <span key={i} className="flex items-center font-mono text-sm uppercase tracking-[0.15em] text-ink/85">
            <span className="px-6 md:px-10">{s}</span>
            <span className={`text-[8px] ${i % 3 === 0 ? 'text-accent' : 'text-gray3'}`}>●</span>
          </span>
        ))}
      </div>
    </div>
  )
}