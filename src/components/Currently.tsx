import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Rocket, Globe, Cpu } from 'lucide-react'
import { useLanguage } from '../i18n'

const items = [
  { icon: Rocket, color: 'text-ribbon', bg: 'bg-ribbon/[0.08] border-ribbon/15', hoverBg: 'group-hover:bg-ribbon group-hover:border-ribbon', ring: '#F16D34' },
  { icon: Globe, color: 'text-emerald', bg: 'bg-emerald/[0.08] border-emerald/15', hoverBg: 'group-hover:bg-emerald group-hover:border-emerald', ring: '#4A7FB8' },
  { icon: Cpu, color: 'text-warm-900', bg: 'bg-warm-900/[0.06] border-warm-900/15', hoverBg: 'group-hover:bg-warm-900 group-hover:border-warm-900', ring: '#161E54' },
]

const fast = { duration: 0.3, ease: 'easeOut' as const }

export default function Currently() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const { t } = useLanguage()

  const focuses = Array.from({ length: 3 }, (_, i) => ({
    ...items[i],
    title: t(`currently.f${i + 1}`),
    description: t(`currently.f${i + 1}d`),
  }))

  return (
    <section className="py-24 md:py-36 section-padding bg-gradient-to-b from-warm-100 to-warm-50">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={fast}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[2px] bg-terra" />
            <span className="text-sm text-terra tracking-[0.2em] uppercase font-medium">{t('currently.label')}</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-warm-900">{t('currently.h1')}<br /><span className="text-warm-300">{t('currently.h2')}</span></h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-5 mt-12 md:mt-16">
          {focuses.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ ...fast, delay: 0.04 + i * 0.05 }}
              className="card p-8 group cursor-default hover:shadow-md transition-shadow relative overflow-hidden">
              <div className="absolute top-6 right-6 flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: f.ring }} />
                <span className="text-[10px] uppercase tracking-wider font-medium text-warm-400">{t('currently.active')}</span>
              </div>
              <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-5 ${f.bg} ${f.hoverBg} transition-colors`}>
                <f.icon className={`w-6 h-6 ${f.color} group-hover:text-white transition-colors`} />
              </div>
              <h3 className="text-lg font-semibold tracking-tight mb-3 text-warm-800">{f.title}</h3>
              <p className="text-sm text-warm-400 leading-relaxed font-light">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
