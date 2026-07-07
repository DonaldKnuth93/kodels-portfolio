import { useState, useEffect } from 'react'
import { Menu, X, Globe } from 'lucide-react'
import { useLanguage } from '../i18n'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { lang, setLang, t } = useLanguage()

  const navLinks = [
    { label: t('nav.about'), href: '#about' },
    { label: t('nav.impact'), href: '#innovation' },
    { label: t('nav.experience'), href: '#experience' },
    { label: t('nav.strengths'), href: '#strengths' },
    { label: t('nav.contact'), href: '#contact' },
  ]

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-warm-50/90 backdrop-blur-md border-b border-warm-200/50 shadow-sm' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          <div className="flex items-center justify-between h-16 md:h-20">
            <a href="#" className="flex items-center">
              <span className="text-xl md:text-2xl font-semibold tracking-tight text-warm-800">kodel</span>
              <span className="text-xl md:text-2xl font-semibold text-ribbon">.</span>
            </a>
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="text-sm text-warm-500 hover:text-warm-900 transition-colors tracking-wide relative group">
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-ribbon group-hover:w-full transition-all duration-300" />
                </a>
              ))}
              <button
                onClick={() => setLang(lang === 'de' ? 'en' : 'de')}
                className="flex items-center gap-1.5 text-sm text-warm-400 hover:text-ribbon transition-colors ml-2 px-3 py-1.5 rounded-full border border-warm-200 hover:border-ribbon/30"
              >
                <Globe className="w-3.5 h-3.5" />
                <span className="font-medium">{lang === 'de' ? 'EN' : 'DE'}</span>
              </button>
            </div>
            <div className="flex items-center gap-3 md:hidden">
              <button
                onClick={() => setLang(lang === 'de' ? 'en' : 'de')}
                className="text-sm text-warm-400 px-2.5 py-1 rounded-full border border-warm-200 font-medium"
              >
                {lang === 'de' ? 'EN' : 'DE'}
              </button>
              <button onClick={() => setMobileOpen(!mobileOpen)} className="relative z-50 w-10 h-10 flex items-center justify-center" aria-label="Toggle menu">
                {mobileOpen ? <X className="w-5 h-5 text-warm-900" /> : <Menu className="w-5 h-5 text-warm-900" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-white md:hidden">
          <div className="flex flex-col items-center justify-center h-full gap-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="text-3xl font-light text-warm-400 hover:text-warm-900 transition-colors">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
