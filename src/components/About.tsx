import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLanguage } from '../i18n'

const fast = { duration: 0.35, ease: 'easeOut' as const }

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const { t } = useLanguage()

  return (
    <section id="about" className="relative py-24 md:py-36 section-padding bg-warm-50 overflow-hidden">
      <div className="relative max-w-7xl mx-auto" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={fast}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[2px] bg-ribbon" />
            <span className="text-sm text-ribbon tracking-[0.2em] uppercase font-medium">{t('about.label')}</span>
          </div>
        </motion.div>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mt-8 items-center">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ ...fast, delay: 0.06 }}
            className="relative">
            <div className="relative mx-auto lg:mx-0 max-w-md">
              <div className="relative rounded-2xl overflow-hidden border-2 border-warm-200 shadow-xl">
                <img src="/kodel-portrait.jpg" alt="Kodel Bahram" className="w-full aspect-[3/4] object-cover object-top brightness-[1.05]" />
                <div className="absolute inset-0 bg-gradient-to-t from-onahau/20 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-4 -right-4 md:right-auto md:-left-4 px-5 py-3 rounded-xl bg-white shadow-lg border border-warm-200">
                <p className="text-xs text-warm-400 font-medium tracking-wide uppercase">Lucerne, Switzerland</p>
                <p className="text-sm text-warm-800 font-semibold mt-0.5">{t('hero.role')}</p>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ ...fast, delay: 0.12 }}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-warm-900 leading-[1.1]">
              {t('about.h1')}<span className="text-warm-300 block mt-2">{t('about.h2')}</span>
            </h2>
            <p className="text-lg md:text-xl text-warm-600 leading-relaxed font-light mt-8">{t('about.p1')}</p>
            <p className="text-base md:text-lg text-warm-400 leading-relaxed mt-6 font-light">{t('about.p2')}</p>
            <a href="#innovation" className="inline-block mt-10 px-7 py-3.5 bg-ribbon text-white text-sm font-medium rounded-full hover:bg-ribbon/90 transition-colors shadow-lg shadow-ribbon/15">{t('about.cta')}</a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
