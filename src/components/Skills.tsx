import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import Section from './Section'
import { SKILL_GROUPS } from '../data/cv'

const GROUP_ICON: Record<string, string> = {
  techops: '⚙',
  ai: '✦',
  pm: '◆',
  web: '⌘',
  marketing: '◎',
  languages: '✶'
}

const GROUP_COLOR: Record<string, string> = {
  techops: '#1A1A1A',
  ai: '#FF0099',
  pm: '#0056FF',
  web: '#FF4F04',
  marketing: '#FFA600',
  languages: '#1A1A1A'
}

export default function Skills() {
  const { t } = useTranslation()
  const [activeGroup, setActiveGroup] = useState<string | null>('techops')

  // Build all chips
  const allChips: Array<{ label: string; icon: string; color: string; group: string }> = []
  SKILL_GROUPS.forEach((g) => {
    const list = t(`skills-list.${g}`, { returnObjects: true }) as string[]
    list.forEach((s) =>
      allChips.push({ label: s, icon: GROUP_ICON[g], color: GROUP_COLOR[g], group: g })
    )
  })

  const filteredChips = activeGroup
    ? allChips.filter((c) => c.group === activeGroup)
    : allChips

  return (
    <Section id="skills" num="03" eyebrow={t('skills.eyebrow')} title={t('skills.title')}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
        className="rounded-2xl border border-ink/15 bg-paper2 p-2"
      >
        <div className="flex flex-col md:flex-row gap-2">
          {/* LEFT: label + heading + clickable group index */}
          <div className="md:w-[42%] md:max-w-md p-6 md:p-8 relative">
            <div className="meta text-gray1 mb-5">
              <span className="text-accent">//</span> Skills
            </div>
            <h3 className="font-sans text-xl md:text-2xl font-medium leading-snug text-gray1 mb-8">
              {t('summary.lead').split('.')[0]}.
              <span className="block mt-2 font-semibold text-ink">
                {t('summary.body').split('.')[0]}.
              </span>
            </h3>

            <ul className="space-y-2" role="tablist" aria-label="Skill groups">
              {SKILL_GROUPS.map((g, i) => (
                <li
                  key={g}
                  role="tab"
                  aria-selected={activeGroup === g || (!activeGroup && i === 0)}
                  onClick={() => setActiveGroup(activeGroup === g ? null : g)}
                  className={`flex items-center gap-3 meta text-ink/70 cursor-pointer transition-colors ${
                    activeGroup === g || (!activeGroup && i === 0) ? 'text-ink font-medium' : 'hover:text-ink'
                  }`}
                >
                  <span className="text-accent tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <span
                    className="h-1.5 w-1.5 rounded-full flex-shrink-0"
                    style={{ background: GROUP_COLOR[g] }}
                  />
                  {t(`skills.groups.${g}`)}
                </li>
              ))}
            </ul>

            {/* Clear filter hint */}
            {activeGroup && (
              <button
                onClick={() => setActiveGroup(null)}
                className="mt-6 inline-flex items-center gap-1.5 meta text-accent hover:text-ink transition-colors"
                aria-label="Show all skills"
              >
                <span className="text-[10px]">×</span> {t('skills.groups.techops').split(' ')[0]} all
              </button>
            )}
          </div>

          {/* RIGHT: chips row */}
          <div className="flex-1 flex flex-wrap gap-2.5 content-center justify-center p-6 md:p-8 border-t md:border-t-0 md:border-l border-ink/10">
            {filteredChips.map((chip, i) => (
              <motion.div
                key={`${chip.group}-${chip.label}`}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.03, ease: 'easeOut' }}
                whileHover={{ y: -4, boxShadow: '0 8px 24px rgba(10,10,10,0.08)' }}
                className="cursor-default bg-paper2 border border-ink/10 rounded-xl px-4 py-5 flex items-center gap-3 transition-colors duration-200 hover:border-ink/30"
              >
                <span
                  className="grid h-7 w-7 place-items-center rounded-md text-sm"
                  style={{ background: `${chip.color}12`, color: chip.color }}
                >
                  {chip.icon}
                </span>
                <span className="font-sans font-semibold text-ink text-sm md:text-base">
                  {chip.label}
                </span>
              </motion.div>
            ))}
            {filteredChips.length === 0 && (
              <span className="col-span-full meta text-gray1 text-center py-4">No skills in this group</span>
            )}
          </div>
        </div>
      </motion.div>

      {/* publications */}
      <div className="mt-12 grid grid-cols-12 gap-8 border-t border-ink/10 pt-8">
        <div className="col-span-12 md:col-span-3 meta text-gray1">Publicación · CIDUI</div>
        <p className="col-span-12 md:col-span-9 font-serif italic text-xl md:text-2xl text-ink leading-snug max-w-2xl">
          {t('publications')}
        </p>
      </div>
    </Section>
  )
}