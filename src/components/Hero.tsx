import { motion } from 'framer-motion'
import { MapPin, Mail, Linkedin, ChevronDown } from 'lucide-react'
import { useLanguage } from '../i18n'

const fast = { duration: 0.35, ease: 'easeOut' as const }

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 lg:px-16 w-full text-center">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ ...fast }}>
          <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-warm-100 border border-warm-200 shadow-sm mb-10">
            <div className="w-2 h-2 rounded-full bg-salem animate-pulse" />
            <span className="text-sm text-warm-600 tracking-wide">{t('hero.badge')}</span>
          </div>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ ...fast, delay: 0.08 }}
          className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.9]">
          <span className="text-warm-900">Kodel</span><br /><span className="gradient-text">Bahram</span>
        </motion.h1>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ ...fast, delay: 0.16 }} className="mt-8">
          <p className="text-xl md:text-2xl lg:text-3xl text-warm-700 font-medium tracking-tight leading-snug">{t('hero.tagline')}</p>
          <p className="text-base md:text-lg text-warm-400 font-light mt-3">{t('hero.role')} · {t('hero.sub')}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ ...fast, delay: 0.24 }}
          className="flex flex-wrap items-center justify-center gap-5 md:gap-7 mt-10">
          <a href="mailto:contact@kodelbahram.ch" className="flex items-center gap-2 text-sm text-warm-400 hover:text-ribbon transition-colors">
            <Mail className="w-4 h-4" /><span>contact@kodelbahram.ch</span>
          </a>
          <a href="https://linkedin.com/in/kodel-bahram" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-warm-400 hover:text-ribbon transition-colors">
            <Linkedin className="w-4 h-4" /><span>LinkedIn</span>
          </a>
          <span className="flex items-center gap-2 text-sm text-warm-400">
            <MapPin className="w-4 h-4" /><span>Lucerne, Switzerland</span>
          </span>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ ...fast, delay: 0.32 }}
          className="flex items-center justify-center gap-4 mt-12">
          <a href="#about" className="px-9 py-4 bg-ribbon text-white text-sm font-medium rounded-full hover:bg-ribbon/90 transition-colors shadow-lg shadow-ribbon/20">{t('hero.cta1')}</a>
          <a href="#contact" className="px-9 py-4 border border-warm-300 text-warm-600 text-sm font-medium rounded-full hover:bg-warm-200/30 transition-colors">{t('hero.cta2')}</a>
        </motion.div>
      </div>

      <a href="#about" className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-warm-400 hover:text-warm-600 transition-colors cursor-pointer z-10">
        <span className="text-xs tracking-[0.2em] uppercase">{t('hero.scroll')}</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </a>

      {/* Decorative wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-[40px] md:h-[60px] block">
          <path d="M0,50 C240,80 480,20 720,50 C960,80 1200,20 1440,50 L1440,80 L0,80 Z" fill="#F5F7FA" />
        </svg>
      </div>
    </section>
  )
}
