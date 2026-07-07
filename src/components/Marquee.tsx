import { useLanguage } from '../i18n'

const keys = ['md', 'ps', 'ol', 'og', 'sc', 'inn', 'ai', 'rg', 'cb', 'tl']

export default function Marquee() {
  const { t } = useLanguage()
  const words = keys.map(k => t(`marquee.${k}`))

  return (
    <div className="py-6 bg-warm-100 overflow-hidden relative border-y border-warm-200/50">
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-warm-100 to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-warm-100 to-transparent z-10" />
      <div className="flex whitespace-nowrap animate-marquee">
        {[...words, ...words].map((word, i) => (
          <span key={i} className="inline-flex items-center mx-6 md:mx-10">
            <span className="w-2 h-2 rounded-full bg-ribbon/40 mr-6 md:mr-10" />
            <span className="text-sm md:text-base font-medium text-warm-400 tracking-widest uppercase">{word}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
