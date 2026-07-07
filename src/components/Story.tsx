import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Globe, Languages, Mountain } from 'lucide-react'
import { useLanguage } from '../i18n'

const fast = { duration: 0.3, ease: 'easeOut' as const }

export default function Story() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const { t } = useLanguage()

  const signals = [
    { icon: Languages, label: t('story.signal1'), color: 'text-ribbon', bg: 'bg-ribbon/[0.08] border-ribbon/20' },
    { icon: Globe, label: t('story.signal2'), color: 'text-emerald', bg: 'bg-emerald/[0.06] border-emerald/20' },
    { icon: Mountain, label: t('story.signal3'), color: 'text-warm-900', bg: 'bg-warm-900/[0.05] border-warm-900/10' },
  ]

  return (
    <section id="story" className="relative py-24 md:py-36 section-padding bg-gradient-to-br from-warm-50 via-onahau/20 to-warm-50 overflow-hidden">
      <div className="relative max-w-7xl mx-auto" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={fast}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[2px] bg-ribbon" />
            <span className="text-sm text-ribbon tracking-[0.2em] uppercase font-medium">{t('story.label')}</span>
          </div>
        </motion.div>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mt-8">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ ...fast, delay: 0.06 }}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-warm-900 leading-[1.1]">
              {t('story.h1')}<span className="text-ribbon/40 block mt-2">{t('story.h2')}</span>
            </h2>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ ...fast, delay: 0.12 }}>
            <p className="text-lg md:text-xl text-warm-600 leading-relaxed font-light">{t('story.p1')}</p>
            <p className="text-base md:text-lg text-warm-400 leading-relaxed mt-6 font-light">{t('story.p2')}</p>
            <div className="flex flex-wrap gap-4 mt-10">
              {signals.map((s, i) => (
                <div key={i} className={`flex items-center gap-2.5 px-4 py-2.5 rounded-full border shadow-sm ${s.bg}`}>
                  <s.icon className={`w-4 h-4 ${s.color}`} />
                  <span className="text-sm text-warm-600 font-medium">{s.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
