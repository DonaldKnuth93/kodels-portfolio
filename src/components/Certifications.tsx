import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Award } from 'lucide-react'
import { useLanguage } from '../i18n'

const fast = { duration: 0.3, ease: 'easeOut' as const }

export default function Certifications() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const { t } = useLanguage()

  const certs = [
    { title: t('certs.c1'), desc: t('certs.c1d'), detail: t('certs.c1detail') },
    { title: t('certs.c2'), desc: t('certs.c2d'), detail: t('certs.c2detail') },
  ]

  return (
    <section className="py-24 md:py-36 section-padding bg-gradient-to-br from-warm-50 via-onahau/15 to-warm-50">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={fast}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[2px] bg-gold" />
            <span className="text-sm text-gold tracking-[0.2em] uppercase font-medium">{t('certs.label')}</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-warm-900">{t('certs.h1')}<br /><span className="text-warm-300">{t('certs.h2')}</span></h2>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-6 mt-12 md:mt-16">
          {certs.map((cert, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ ...fast, delay: 0.04 + i * 0.06 }}
              className="card p-8 group hover:shadow-md hover:border-gold/15 transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold/[0.06] border border-gold/[0.1] flex items-center justify-center flex-shrink-0 group-hover:bg-gold group-hover:border-gold transition-colors">
                  <Award className="w-6 h-6 text-gold group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold tracking-tight text-warm-900">{cert.title}</h3>
                  <p className="text-sm text-ribbon mt-1 font-medium">{cert.desc}</p>
                  <p className="text-sm text-warm-400 mt-3 font-light leading-relaxed">{cert.detail}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
