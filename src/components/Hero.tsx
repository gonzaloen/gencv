import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { PERSON } from '../data/cv'
import RainbowText from './RainbowText'

export default function Hero() {
  const { t } = useTranslation()

  return (
    <section id="top" className="relative min-h-[100svh] w-full pt-32 md:pt-0 flex flex-col justify-end md:justify-center">
      <div className="container-px mx-auto max-w-7xl w-full">
        {/* Top meta */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-10 md:mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div className="meta">
            <span className="relative flex h-2 w-2 inline-flex mr-2 align-middle">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            {t('hero.available')}
          </div>
          <div className="meta max-w-xs">
            {t('hero.location')}
            <br />
            <span className="text-ink/80">{PERSON.email}</span>
          </div>
        </motion.div>

        {/* Giant name */}
        <h1 className="relative">
          <motion.span
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.2, 0.7, 0.2, 1], delay: 0.1 }}
            className="block overflow-hidden"
          >
            <span className="block font-serif text-[clamp(3.5rem,12vw,8rem)] leading-[0.86] tracking-[-0.02em] text-ink">
              Gonzalo
            </span>
          </motion.span>
          <motion.span
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.2, 0.7, 0.2, 1], delay: 0.28 }}
            className="block overflow-hidden -mt-1 md:-mt-3"
          >
            <span className="block font-serif italic text-[clamp(3.5rem,12vw,8rem)] leading-[0.86] tracking-[-0.02em] text-ink">
              <RainbowText delay={900} className="italic">
                Esteban
              </RainbowText>
              <span className="text-accent not-italic">.</span>
            </span>
          </motion.span>
        </h1>

        {/* Bottom row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-y-6 md:gap-x-10 hairline pt-6"
        >
          <div className="meta md:col-span-1">
            <span className="text-gray1">Role</span>
          </div>
          <div className="md:col-span-2 font-sans text-base md:text-lg text-ink leading-snug">
            <span className="rainbow-hover">{t('hero.role1')}</span> <span className="text-gray2">/</span> <span className="rainbow-hover">{t('hero.role2')}</span> <span className="text-gray2">/</span>{' '}
            <RainbowText delay={1400} className="font-medium rainbow-hover">{t('hero.role3')}</RainbowText>
          </div>

          <div className="meta md:col-span-1">
            <span className="text-gray1">Focus</span>
          </div>
          <div className="md:col-span-2 text-base md:text-lg text-ink/85 leading-snug max-w-xl">
            {t('summary.lead')}
          </div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="container-px mx-auto max-w-7xl w-full flex justify-between items-end pb-10 pt-14"
      >
        <a href="#about" className="link meta-dark flex items-center gap-3" data-cursor="scroll">
          <span className="text-accent">↓</span> {t('hero.scroll')}
        </a>
        <div className="meta hidden md:flex items-center gap-3">
          <span className="text-gray1">{new Date().getFullYear()}</span>
          <span className="h-px w-12 bg-ink/30" />
          <span>CV v.02</span>
        </div>
      </motion.div>
    </section>
  )
}