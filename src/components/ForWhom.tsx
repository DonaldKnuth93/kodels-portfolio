import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Building2, TrendingUp, Handshake } from 'lucide-react'
import { useLanguage } from '../i18n'

const items = [
  { icon: Building2, color: 'text-ribbon', bg: 'bg-ribbon/[0.06] border-ribbon/[0.1]', hover: 'group-hover:bg-ribbon group-hover:border-ribbon', border: 'border-l-ribbon' },
  { icon: TrendingUp, color: 'text-malibu', bg: 'bg-malibu/[0.08] border-malibu/[0.12]', hover: 'group-hover:bg-malibu group-hover:border-malibu', border: 'border-l-malibu' },
  { icon: Handshake, color: 'text-emerald', bg: 'bg-emerald/[0.06] border-emerald/[0.1]', hover: 'group-hover:bg-emerald group-hover:border-emerald', border: 'border-l-emerald' },
]

const fast = { duration: 0.3, ease: 'easeOut' as const }

export default function ForWhom() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const { t } = useLanguage()

  const audiences = Array.from({ length: 3 }, (_, i) => ({
    ...items[i],
    title: t(`forwhom.a${i + 1}`),
    description: t(`forwhom.a${i + 1}d`),
  }))

  return (
    <section id="forwhom" className="py-24 md:py-36 section-padding bg-gradient-to-br from-white via-onahau/15 to-white">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={fast}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[2px] bg-gold" />
            <span className="text-sm text-gold tracking-[0.2em] uppercase font-medium">{t('forwhom.label')}</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-warm-900">{t('forwhom.h1')}<br /><span className="text-warm-300">{t('forwhom.h2')}</span></h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-5 mt-12 md:mt-16">
          {audiences.map((a, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ ...fast, delay: 0.04 + i * 0.05 }}
              className={`group card p-8 hover:shadow-md transition-shadow border-l-[3px] ${a.border}`}>
              <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-5 ${a.bg} ${a.hover} transition-colors`}>
                <a.icon className={`w-6 h-6 ${a.color} group-hover:text-white transition-colors`} />
              </div>
              <h3 className="text-lg font-semibold tracking-tight mb-3 text-warm-900">{a.title}</h3>
              <p className="text-sm text-warm-400 leading-relaxed font-light">{a.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
