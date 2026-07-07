import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { useLanguage } from '../i18n'

function ProgressRing({ progress, color, size = 120, strokeWidth = 4 }: { progress: number; color: string; size?: number; strokeWidth?: number }) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (progress / 100) * circumference

  return (
    <svg width={size} height={size} className="absolute inset-0 -rotate-90">
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="currentColor" strokeWidth={strokeWidth} className="text-warm-200/50" />
      <motion.circle
        cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={strokeWidth}
        strokeLinecap="round" strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      />
    </svg>
  )
}

function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 800
    const step = (timestamp: number) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      setCount(Math.round(progress * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [isInView, target])

  return <span ref={ref}>{count}{suffix}</span>
}

const ringColors = ['#F16D34', '#FF986A', '#161E54', '#4A7FB8']
const ringProgress = [80, 100, 60, 100]

export default function Metrics() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const { t } = useLanguage()

  const metrics = [
    { value: 20, suffix: '+', label: t('metrics.team'), sublabel: t('metrics.teamSub') },
    { value: 3, suffix: '', label: t('metrics.languages'), sublabel: t('metrics.languagesSub') },
    { value: 3, suffix: '+', label: t('metrics.years'), sublabel: t('metrics.yearsSub') },
    { value: 2, suffix: '', label: t('metrics.continents'), sublabel: t('metrics.continentsSub') },
  ]

  return (
    <section className="relative py-20 md:py-28 section-padding bg-warm-50 overflow-hidden">
      {/* Decorative growth curves */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 800 200" preserveAspectRatio="none">
        <path d="M0,180 C100,170 200,155 300,130 C400,100 500,70 600,50 C700,30 750,25 800,20" fill="none" stroke="#F16D34" strokeWidth="2" opacity="0.06" />
        <path d="M0,190 C100,185 200,175 300,155 C400,130 500,100 600,80 C700,60 750,55 800,50" fill="none" stroke="#FF986A" strokeWidth="1.5" opacity="0.04" />
        <path d="M0,195 C150,190 250,180 400,160 C500,145 600,120 700,100 C750,90 800,85 800,80" fill="none" stroke="#161E54" strokeWidth="1" opacity="0.04" />
      </svg>
      <div className="relative max-w-7xl mx-auto" ref={ref}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {metrics.map((metric, i) => (
            <motion.div key={metric.label} initial={{ opacity: 0, y: 12 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.3, ease: 'easeOut', delay: i * 0.05 }}
              className="flex flex-col items-center text-center">
              <div className="relative w-[120px] h-[120px] flex items-center justify-center">
                {isInView && <ProgressRing progress={ringProgress[i]} color={ringColors[i]} />}
                <div className="text-3xl md:text-4xl font-bold text-warm-900 tracking-tight">
                  <Counter target={metric.value} suffix={metric.suffix} />
                </div>
              </div>
              <div className="mt-4 text-sm md:text-base font-medium text-warm-700">{metric.label}</div>
              <div className="mt-1 text-xs text-warm-400 font-light">{metric.sublabel}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
