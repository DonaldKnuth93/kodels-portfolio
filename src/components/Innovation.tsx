import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Lightbulb, MapPin, Link2, Cpu, ArrowRight } from 'lucide-react'
import { useLanguage } from '../i18n'

const fast = { duration: 0.3, ease: 'easeOut' as const }

export default function Innovation() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const { t } = useLanguage()

  const innovations = [
    { icon: Lightbulb, highlight: t('innovation.i1.highlight'), title: t('innovation.i1.title'), description: t('innovation.i1.desc'), result: t('innovation.i1.result') },
    { icon: MapPin, highlight: t('innovation.i2.highlight'), title: t('innovation.i2.title'), description: t('innovation.i2.desc'), result: t('innovation.i2.result') },
    { icon: Link2, highlight: t('innovation.i3.highlight'), title: t('innovation.i3.title'), description: t('innovation.i3.desc'), result: t('innovation.i3.result') },
    { icon: Cpu, highlight: t('innovation.i4.highlight'), title: t('innovation.i4.title'), description: t('innovation.i4.desc'), result: t('innovation.i4.result') },
  ]

  return (
    <section id="innovation" className="py-24 md:py-36 section-padding bg-warm-100">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={fast} className="max-w-2xl">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[2px] bg-ribbon" />
            <span className="text-sm text-ribbon tracking-[0.2em] uppercase font-medium">{t('innovation.label')}</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-warm-900">{t('innovation.h1')}<br /><span className="text-warm-300">{t('innovation.h2')}</span></h2>
        </motion.div>
        <div className="relative mt-16 md:mt-20">
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-[2px] bg-gradient-to-b from-ribbon via-ribbon/40 to-transparent hidden md:block" />
          <div className="space-y-8 md:space-y-10">
            {innovations.map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ ...fast, delay: 0.04 + i * 0.06 }} className="md:pl-20 relative group">
                <div className="absolute left-4 md:left-6 top-6 w-4 h-4 rounded-full bg-white border-[3px] border-ribbon z-10 hidden md:block" />
                <div className="card p-6 md:p-8 lg:p-10 hover:shadow-md hover:border-ribbon/15 transition-shadow">
                  <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-ribbon/[0.06] border border-ribbon/[0.1] flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-6 h-6 text-ribbon" />
                      </div>
                      <span className="text-xs tracking-[0.15em] uppercase text-warm-400 font-medium md:hidden">{item.highlight}</span>
                    </div>
                    <div className="flex-1">
                      <span className="text-xs tracking-[0.15em] uppercase text-warm-400 font-medium hidden md:block mb-2">{item.highlight}</span>
                      <h3 className="text-xl md:text-2xl font-bold tracking-tight text-warm-900 leading-snug">{item.title}</h3>
                      <p className="text-sm md:text-base text-warm-500 leading-relaxed font-light mt-3">{item.description}</p>
                      <div className="flex items-center gap-2 mt-5 text-ribbon text-sm font-medium">
                        <ArrowRight className="w-4 h-4" /><span>{item.result}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
