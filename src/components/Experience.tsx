import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion } from 'framer-motion'
import Section from './Section'
import { JOBS, JOBS_FEATURED } from '../data/cv'

const NUM: Record<string, string> = {
  ramblamanagement: '01',
  'klever-seo': '02',
  neonized: '03',
  marfeel: '04',
  kleversoft: '05',
  'fundacion-once': '06',
  'bros-group': '07',
  'accion-laboral': '08',
  'diari-tarragona': '09',
  urv: '10'
}

export default function Experience() {
  const { t } = useTranslation()
  const [open, setOpen] = useState<string>('ramblamanagement')

  return (
    <Section id="experience" num="02" eyebrow={t('experience.eyebrow')} title={t('experience.title')}>
      <ol className="divide-y divide-ink/10 border-y border-ink/10">
        {JOBS.map((id) => {
          const job = t(`jobs.${id}`, { returnObjects: true }) as any
          const period = t(`periods.${id}`)
          const featured = JOBS_FEATURED.has(id)
          const isOpen = open === id
          const hasDetail = !!(job.points?.length || job.techPoints?.length || job.achievements?.length || job.stack)

          return (
            <li key={id} className="group">
              <button
                onClick={() => hasDetail && setOpen(isOpen ? '' : id)}
                className="w-full grid grid-cols-12 items-center gap-4 py-7 md:py-8 text-left"
                data-cursor={hasDetail ? 'expand' : undefined}
              >
                {/* index + accent dot */}
                <div className="col-span-2 md:col-span-1 meta flex items-center gap-2">
                  <span className={isOpen ? 'text-accent' : 'text-gray1'}>{NUM[id]}</span>
                  <span className={`h-1.5 w-1.5 rounded-full block transition-colors ${isOpen ? 'bg-accent' : featured ? 'bg-ink' : 'bg-gray3'}`} />
                </div>

                {/* company name — flex-grow */}
                <h3 className={`col-span-10 md:col-span-6 font-serif text-[clamp(1.8rem,4.5vw,3.6rem)] leading-[0.95] tracking-[-0.02em] rainbow-hover ${
                  isOpen ? 'text-accent' : 'text-ink'
                }`}>
                  {job.company}
                </h3>

                {/* role */}
                <div className="col-span-12 md:col-span-3 md:order-4 text-ink/75 text-sm md:text-base rainbow-hover">
                  {job.role}
                </div>

                {/* period */}
                <div className="col-span-12 md:col-span-2 md:order-5 meta text-right">
                  {period}
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && hasDetail && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-10 md:pl-[8.33%] grid grid-cols-12 gap-8">
                      <div className="col-span-12 md:col-span-7 space-y-5">
                        <p className="text-ink/80 leading-relaxed max-w-xl">{job.summary}</p>

                        {job.tech && (
                          <div>
                            <div className="meta mb-3">{job.tech}</div>
                            <ul className="space-y-2.5">
                              {job.techPoints?.map((p: string, i: number) => (
                                <li key={i} className="flex gap-3 text-sm text-ink/75 leading-relaxed">
                                  <span className="mt-2 h-1 w-1 flex-none rounded-full bg-accent" />
                                  <span>{p}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {job.business && (
                          <div>
                            <div className="meta mb-3">{job.business}</div>
                            <ul className="space-y-2.5">
                              {job.businessPoints?.map((p: string, i: number) => (
                                <li key={i} className="flex gap-3 text-sm text-ink/75 leading-relaxed">
                                  <span className="mt-2 h-1 w-1 flex-none rounded-full bg-ink" />
                                  <span>{p}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {job.points && (
                          <ul className="space-y-2.5">
                            {job.points.map((p: string, i: number) => (
                              <li key={i} className="flex gap-3 text-sm text-ink/75 leading-relaxed">
                                <span className="mt-2 h-1 w-1 flex-none rounded-full bg-accent" />
                                <span>{p}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div className="col-span-12 md:col-span-5 space-y-7">
                        {job.achievements?.length > 0 && (
                          <div>
                            <div className="meta mb-3">Key achievements</div>
                            <ul className="space-y-2">
                              {job.achievements.map((a: string, i: number) => (
                                <li key={i} className="border-l border-accent/40 pl-3 text-sm text-ink/75">
                                  {a}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {job.stack && (
                          <div>
                            <div className="meta mb-2">Core stack</div>
                            <p className="font-mono text-sm text-ink/85">{job.stack}</p>
                          </div>
                        )}
                        {job.projects && (
                          <div>
                            <div className="meta mb-2">Key projects</div>
                            <p className="font-mono text-sm text-ink/85">{job.projects}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          )
        })}
      </ol>

      <div className="mt-6 meta text-gray1 flex items-center gap-3">
        <span className="text-accent">●</span> {t('experience.readMore')} — {t('experience.readLess').toLowerCase()}
      </div>
    </Section>
  )
}