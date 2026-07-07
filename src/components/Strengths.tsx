import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Lightbulb, Target, Settings, Cpu, Users } from 'lucide-react'
import { useLanguage } from '../i18n'

const icons = [Lightbulb, Target, Settings, Cpu, Users]
const fast = { duration: 0.3, ease: 'easeOut' as const }

export default function Strengths() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const { t } = useLanguage()

  const strengths = Array.from({ length: 5 }, (_, i) => ({
    icon: icons[i],
    title: t(`strengths.s${i + 1}`),
    description: t(`strengths.s${i + 1}d`),
  }))

  return (
    <section id="strengths" className="py-24 md:py-36 section-padding bg-warm-50">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={fast}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[2px] bg-ribbon" />
            <span className="text-sm text-ribbon tracking-[0.2em] uppercase font-medium">{t('strengths.label')}</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-warm-900">{t('strengths.h1')}<br /><span className="text-warm-300">{t('strengths.h2')}</span></h2>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mt-12 md:mt-16">
          {strengths.map((strength, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ ...fast, delay: i * 0.03 }}
              className="card p-6 group cursor-default hover:shadow-md hover:border-ribbon/15 transition-shadow">
              <div className="w-11 h-11 rounded-xl bg-ribbon/[0.06] border border-ribbon/[0.1] flex items-center justify-center mb-4 group-hover:bg-ribbon group-hover:border-ribbon transition-colors">
                <strength.icon className="w-5 h-5 text-ribbon group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-sm font-semibold tracking-tight mb-2 leading-snug text-warm-800">{strength.title}</h3>
              <p className="text-xs text-warm-400 leading-relaxed font-light">{strength.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
