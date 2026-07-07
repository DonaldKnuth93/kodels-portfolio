import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Building2, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../i18n'

function getExperiences(t: (key: string) => string) {
  return [
    {
      role: 'Managing Director', company: 'Connectly24', url: 'https://connectly24.com',
      period: '2023 · Present', location: 'Middle East & Europe',
      description: t('experience.c24.desc'),
      color: '#F16D34',
      points: [t('experience.c24.p1'), t('experience.c24.p2'), t('experience.c24.p3')],
      current: true,
    },
    {
      role: 'Strategy & Business Development', company: 'Holyland', url: 'https://holylandiraq.com',
      period: 'Prior to 2023', location: 'Switzerland & Middle East',
      description: t('experience.hl.desc'),
      color: '#4A7FB8',
      points: [t('experience.hl.p1'), t('experience.hl.p2')],
      current: false,
    },
  ]
}

const fast = { duration: 0.3, ease: 'easeOut' as const }

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const { t } = useLanguage()
  const experiences = getExperiences(t)

  return (
    <section id="experience" className="py-24 md:py-36 section-padding bg-warm-50">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={fast}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[2px] bg-ribbon" />
            <span className="text-sm text-ribbon tracking-[0.2em] uppercase font-medium">{t('experience.label')}</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-warm-900">{t('experience.h1')}<br /><span className="text-warm-300">{t('experience.h2')}</span></h2>
        </motion.div>

        <div className="relative mt-12 md:mt-16">
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-[2px] bg-gradient-to-b from-ribbon via-gold to-transparent hidden md:block" />
          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div key={exp.company} initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ ...fast, delay: 0.06 + i * 0.08 }}
                className="md:pl-20 relative group">
                <div className="absolute left-4 md:left-5 top-8 hidden md:flex flex-col items-center">
                  <div className="w-6 h-6 rounded-full border-[3px] bg-warm-50 z-10" style={{ borderColor: exp.color }} />
                </div>
                <div className="card p-6 md:p-10 hover:shadow-md transition-shadow relative overflow-hidden"
                  style={{ borderLeftColor: exp.color, borderLeftWidth: '3px' }}>
                  {exp.current && (
                    <div className="absolute top-6 right-6 md:top-10 md:right-10">
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-salem/5 border border-salem/15">
                        <div className="w-1.5 h-1.5 rounded-full bg-salem" /><span className="text-xs text-salem font-medium">{t('experience.current')}</span>
                      </div>
                    </div>
                  )}
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 border"
                      style={{ backgroundColor: `${exp.color}0A`, borderColor: `${exp.color}1A` }}>
                      <Building2 className="w-7 h-7" style={{ color: exp.color }} />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold tracking-tight text-warm-900">{exp.role}</h3>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5">
                        <a href={exp.url} target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity flex items-center gap-1 text-sm font-medium" style={{ color: exp.color }}>{exp.company}<ArrowUpRight className="w-3.5 h-3.5" /></a>
                        <span className="text-warm-300 text-sm">{exp.period}</span>
                        <span className="text-warm-300 text-sm">{exp.location}</span>
                      </div>
                      <p className="text-warm-400 text-sm mt-1 font-light">{exp.description}</p>
                    </div>
                  </div>
                  <div className="space-y-3 ml-0 md:ml-[4.5rem]">
                    {exp.points.map((point, j) => (
                      <div key={j} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full mt-2.5 flex-shrink-0" style={{ backgroundColor: `${exp.color}66` }} />
                        <p className="text-sm md:text-base text-warm-500 leading-relaxed font-light">{point}</p>
                      </div>
                    ))}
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
