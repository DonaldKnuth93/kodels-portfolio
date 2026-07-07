import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLanguage } from '../i18n'

const accents = ['bg-ribbon', 'bg-malibu', 'bg-warm-900']
const fast = { duration: 0.3, ease: 'easeOut' as const }

export default function Philosophy() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const { t } = useLanguage()

  const principles = [
    { title: t('philosophy.p1'), desc: t('philosophy.p1d') },
    { title: t('philosophy.p2'), desc: t('philosophy.p2d') },
    { title: t('philosophy.p3'), desc: t('philosophy.p3d') },
  ]

  return (
    <section className="py-24 md:py-36 section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={fast}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[2px] bg-gold" />
            <span className="text-sm text-gold tracking-[0.2em] uppercase font-medium">{t('philosophy.label')}</span>
          </div>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8 md:gap-12 mt-12 md:mt-16">
          {principles.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ ...fast, delay: 0.04 + i * 0.06 }}
              className="relative p-8 rounded-2xl bg-warm-100 border border-warm-200/60 hover:shadow-md transition-shadow">
              <div className={`w-1 h-12 ${accents[i]} rounded-full absolute left-0 top-8`} />
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight pl-5 text-warm-900">{p.title}</h3>
              <p className="text-base text-warm-400 leading-relaxed font-light mt-4 pl-5">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
