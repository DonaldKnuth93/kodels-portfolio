import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Mail, Linkedin, MapPin, ArrowUpRight, Send, CheckCircle } from 'lucide-react'
import { useLanguage } from '../i18n'

export default function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const { t } = useLanguage()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSending(true)
    const form = e.currentTarget
    const data = new FormData(form)

    try {
      await fetch('https://formsubmit.co/ajax/contact@kodelbahram.ch', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: data,
      })
      setSent(true)
      form.reset()
    } catch {
      window.location.href = `mailto:contact@kodelbahram.ch?subject=${encodeURIComponent(data.get('subject') as string || '')}&body=${encodeURIComponent(data.get('message') as string || '')}`
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="relative">
      <div className="py-24 md:py-36 section-padding bg-white border-t border-warm-200/50">
        <div className="max-w-7xl mx-auto" ref={ref}>
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-[2px] bg-ribbon" />
                <span className="text-sm text-ribbon tracking-[0.2em] uppercase font-medium">{t('contact.label')}</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-warm-900">
                {t('contact.title1')}<br /><span className="gradient-text">{t('contact.title2')}</span>
              </h2>
              <p className="text-warm-400 text-base md:text-lg font-light mt-6 leading-relaxed">
                {t('contact.description')}
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mt-10">
                <a href="mailto:contact@kodelbahram.ch" className="card p-5 hover:shadow-md hover:border-ribbon/15 transition-shadow group">
                  <Mail className="w-5 h-5 text-ribbon mb-3" />
                  <div className="text-sm font-medium text-warm-900 mb-0.5">Email</div>
                  <div className="text-xs text-warm-400 group-hover:text-warm-600 transition-colors">contact@kodelbahram.ch</div>
                </a>
                <a href="https://linkedin.com/in/kodel-bahram" target="_blank" rel="noopener noreferrer" className="card p-5 hover:shadow-md hover:border-ribbon/15 transition-shadow group">
                  <Linkedin className="w-5 h-5 text-ribbon mb-3" />
                  <div className="text-sm font-medium text-warm-900 mb-0.5 flex items-center gap-1">LinkedIn <ArrowUpRight className="w-3 h-3 text-warm-300" /></div>
                  <div className="text-xs text-warm-400 group-hover:text-warm-600 transition-colors">kodel-bahram</div>
                </a>
                <div className="card p-5 sm:col-span-2">
                  <MapPin className="w-5 h-5 text-ribbon mb-3" />
                  <div className="text-sm font-medium text-warm-900 mb-0.5">{t('contact.location')}</div>
                  <div className="text-xs text-warm-400">Lucerne, Switzerland</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              {sent ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-12">
                  <CheckCircle className="w-12 h-12 text-salem mb-4" />
                  <h3 className="text-xl font-bold text-warm-900 mb-2">{t('contact.sent')}</h3>
                  <p className="text-warm-400 text-sm">{t('contact.sentSub')}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_template" value="table" />

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm text-warm-500 mb-2">{t('contact.name')}</label>
                      <input
                        type="text" name="name" required
                        className="w-full px-4 py-3 rounded-xl bg-warm-100 border border-warm-200 text-warm-900 placeholder-warm-300 text-sm focus:outline-none focus:border-ribbon/40 transition-colors"
                        placeholder={t('contact.namePlaceholder')}
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-warm-500 mb-2">Email</label>
                      <input
                        type="email" name="email" required
                        className="w-full px-4 py-3 rounded-xl bg-warm-100 border border-warm-200 text-warm-900 placeholder-warm-300 text-sm focus:outline-none focus:border-ribbon/40 transition-colors"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-warm-500 mb-2">{t('contact.subject')}</label>
                    <input
                      type="text" name="subject" required
                      className="w-full px-4 py-3 rounded-xl bg-warm-100 border border-warm-200 text-warm-900 placeholder-warm-300 text-sm focus:outline-none focus:border-ribbon/40 transition-colors"
                      placeholder={t('contact.subjectPlaceholder')}
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-warm-500 mb-2">{t('contact.message')}</label>
                    <textarea
                      name="message" required rows={5}
                      className="w-full px-4 py-3 rounded-xl bg-warm-100 border border-warm-200 text-warm-900 placeholder-warm-300 text-sm focus:outline-none focus:border-ribbon/40 transition-colors resize-none"
                      placeholder={t('contact.messagePlaceholder')}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center gap-2 px-8 py-4 bg-ribbon text-white text-sm font-medium rounded-full hover:bg-ribbon/90 transition-colors duration-300 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    {sending ? t('contact.sending') : t('contact.send')}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      <div className="border-t border-warm-200/50 py-8 section-padding bg-warm-100">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-warm-400">&copy; {new Date().getFullYear()} Kodel Bahram</div>
          <div className="flex items-center gap-6">
            <a href="https://linkedin.com/in/kodel-bahram" target="_blank" rel="noopener noreferrer" className="text-warm-400 hover:text-ribbon transition-colors"><Linkedin className="w-4 h-4" /></a>
            <a href="mailto:contact@kodelbahram.ch" className="text-warm-400 hover:text-ribbon transition-colors"><Mail className="w-4 h-4" /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
