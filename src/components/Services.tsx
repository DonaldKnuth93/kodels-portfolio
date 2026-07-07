import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Rocket, BarChart3, Cog, Globe2 } from 'lucide-react'
import { useLanguage } from '../i18n'

const cardColors = [
  { icon: 'text-ribbon', bg: 'bg-ribbon/[0.06] border-ribbon/[0.1]', hover: 'hover:border-ribbon/20', num: 'text-ribbon/[0.06]' },
  { icon: 'text-malibu', bg: 'bg-malibu/[0.08] border-malibu/[0.12]', hover: 'hover:border-malibu/25', num: 'text-malibu/[0.08]' },
  { icon: 'text-warm-900', bg: 'bg-warm-900/[0.05] border-warm-900/[0.08]', hover: 'hover:border-warm-900/15', num: 'text-warm-900/[0.04]' },
  { icon: 'text-emerald', bg: 'bg-emerald/[0.06] border-emerald/[0.1]', hover: 'hover:border-emerald/20', num: 'text-emerald/[0.06]' },
]

const fast = { duration: 0.3, ease: 'easeOut' as const }

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const { t } = useLanguage()

  const services = [
    { icon: Rocket, number: '01', title: t('services.s1.title'), description: t('services.s1.desc') },
    { icon: BarChart3, number: '02', title: t('services.s2.title'), description: t('services.s2.desc') },
    { icon: Cog, number: '03', title: t('services.s3.title'), description: t('services.s3.desc') },
    { icon: Globe2, number: '04', title: t('services.s4.title'), description: t('services.s4.desc') },
  ]

  return (
    <section className="py-24 md:py-32 section-padding bg-white">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={fast} className="max-w-2xl">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[2px] bg-ribbon" />
            <span className="text-sm text-ribbon tracking-[0.2em] uppercase font-medium">{t('services.label')}</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-warm-900">{t('services.h1')}<br /><span className="text-warm-300">{t('services.h2')}</span></h2>
          <p className="mt-6 text-base md:text-lg text-warm-400 font-light leading-relaxed">{t('services.desc')}</p>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-6 mt-14 md:mt-20">
          {services.map((service, i) => (
            <motion.div key={service.title} initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ ...fast, delay: 0.06 + i * 0.05 }}
              className={`group card p-6 md:p-8 hover:shadow-md ${cardColors[i].hover} transition-shadow`}>
              <div className="flex items-start justify-between mb-6">
                <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${cardColors[i].bg}`}>
                  <service.icon className={`w-6 h-6 ${cardColors[i].icon}`} />
                </div>
                <span className={`text-4xl font-bold ${cardColors[i].num}`}>{service.number}</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold tracking-tight mb-3 text-warm-900">{service.title}</h3>
              <p className="text-sm md:text-base text-warm-400 leading-relaxed font-light">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
