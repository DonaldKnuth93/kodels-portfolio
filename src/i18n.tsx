import { createContext, useContext, useState, ReactNode } from 'react'

type Lang = 'de' | 'en'

const translations: Record<Lang, Record<string, string>> = {
  de: {
    // Navbar
    'nav.about': 'Über mich',
    'nav.impact': 'Wirkung',
    'nav.experience': 'Erfahrung',
    'nav.strengths': 'Stärken',
    'nav.contact': 'Kontakt',

    // Hero
    'hero.badge': 'Offen für neue Möglichkeiten',
    'hero.tagline': 'Ich baue Umsatz, wo andere Grenzen sehen.',
    'hero.role': 'Geschäftsführer',
    'hero.sub': 'Innovation & Produktstrategie',
    'hero.cta1': 'Mehr erfahren',
    'hero.cta2': 'Kontakt aufnehmen',
    'hero.scroll': 'Scrollen',

    // About
    'about.label': 'Über mich',
    'about.h1': 'Ich rede nicht über Wachstum.',
    'about.h2': 'Ich liefere es.',
    'about.p1': 'Volle Verantwortung für ein Unternehmen — nicht nur eine Abteilung. Strategie, Team, Umsatz, Betrieb. Wenn ich einsteige, wird gebaut.',
    'about.p2': 'Drei Sprachen. Zwei Kontinente. Eine Denkweise: Ergebnisse zählen.',
    'about.cta': 'Meine Wirkung sehen',

    // Metrics
    'metrics.team': 'Teammitglieder geführt',
    'metrics.teamSub': 'Naher Osten & Europa',
    'metrics.languages': 'Sprachen gesprochen',
    'metrics.languagesSub': 'Deutsch, Englisch, Kurdisch',
    'metrics.years': 'Jahre als Geschäftsführer',
    'metrics.yearsSub': 'Volle P&L-Verantwortung',
    'metrics.continents': 'Kontinente verbunden',
    'metrics.continentsSub': 'Europa & Naher Osten',

    // Philosophy
    'philosophy.label': 'Philosophie',
    'philosophy.p1': 'Verantwortung, nicht Beratung',
    'philosophy.p1d': 'Ergebnis, Team, Betrieb — volle Verantwortung.',
    'philosophy.p2': 'Erst aufbauen, dann optimieren',
    'philosophy.p2d': 'Erst laufen lassen, dann besser machen.',
    'philosophy.p3': 'Technologie muss ihren Platz verdienen',
    'philosophy.p3d': 'Nur wo sie messbaren Wert schafft.',

    // Services
    'services.label': 'Was ich tue',
    'services.h1': 'Was sich ändert,',
    'services.h2': 'wenn ich einsteige',
    'services.desc': 'Nicht was ich kann. Was sich ändert.',
    'services.s1.title': 'Ungenutzten Umsatz finden',
    'services.s1.desc': 'Produkte, Märkte, Margen — ich finde, was übersehen wird, und bringe es zum Laufen.',
    'services.s2.title': 'Führen, als gehört es mir',
    'services.s2.desc': 'Volle Verantwortung. Team, P&L, Kunden. Ergebnisse, keine Berichte.',
    'services.s3.title': 'Zahlen besser machen',
    'services.s3.desc': 'Gleicher Umsatz, bessere Margen. Oder mehr Umsatz, gleiche Kosten.',
    'services.s4.title': 'Türen öffnen, die verschlossen bleiben',
    'services.s4.desc': 'Drei Sprachen, zwei Kontinente. Ich kenne die Leute auf der anderen Seite.',

    // Innovation
    'innovation.label': 'Wirkung',
    'innovation.h1': 'Ergebnisse,',
    'innovation.h2': 'keine Versprechen',
    'innovation.i1.highlight': 'Neue Produktlinie',
    'innovation.i1.title': 'Neue Einnahmequelle geschaffen',
    'innovation.i1.desc': 'Zwischenhändler eliminiert, direkt verhandelt. Neues Additiv entdeckt und als Hauptimporteur der Region etabliert.',
    'innovation.i1.result': 'Vom Nichts zum dominanten Importeur',
    'innovation.i2.highlight': 'Logistik',
    'innovation.i2.title': '400.000-Liter-pro-Tag-Problem gelöst',
    'innovation.i2.desc': 'Standort direkt neben dem grössten Kunden gesichert. Distanz eliminiert.',
    'innovation.i2.result': 'Liefergeschwindigkeit verdoppelt',
    'innovation.i3.highlight': 'Beschaffung',
    'innovation.i3.title': 'Lieferkette verkürzt',
    'innovation.i3.desc': 'Direkt mit dem Hersteller. Zwischenhändler raus. Bessere Margen.',
    'innovation.i3.result': 'Margen drastisch verbessert',
    'innovation.i4.highlight': 'Technologie',
    'innovation.i4.title': 'KI in den Betrieb gebracht',
    'innovation.i4.desc': 'KI dort eingesetzt, wo sie messbaren Wert schafft.',
    'innovation.i4.result': 'Entscheidungen beschleunigt',

    // Experience
    'experience.label': 'Erfahrung',
    'experience.h1': 'Wo ich aufgebaut',
    'experience.h2': 'und geführt habe',
    'experience.current': 'Aktuell',
    'experience.c24.desc': 'Volle operative Verantwortung, Öl & Gas',
    'experience.c24.p1': 'Volle P&L-Verantwortung — kommerziell, operativ, finanziell.',
    'experience.c24.p2': 'Neue Produktlinien lanciert und Einnahmequellen erschlossen.',
    'experience.c24.p3': 'Betrieb mit KI und intelligenten Tools modernisiert.',
    'experience.hl.desc': 'Strategisches Wachstum und Marktentwicklung',
    'experience.hl.p1': 'Strategie und Geschäftsentwicklung über schweizerische und nahöstliche Märkte.',
    'experience.hl.p2': 'Fundament für die spätere Geschäftsführung aufgebaut.',

    // Strengths
    'strengths.label': 'Wie ich arbeite',
    'strengths.h1': 'Mein',
    'strengths.h2': 'Betriebssystem',
    'strengths.s1': 'Umsatz sehen, nicht Probleme',
    'strengths.s1d': 'Wo andere Komplexität sehen, sehe ich Chancen.',
    'strengths.s2': 'Vom Konzept zum Markt',
    'strengths.s2d': 'Ideen entwerfen, bauen und lancieren.',
    'strengths.s3': 'Drei Sprachen, null Reibung',
    'strengths.s3d': 'DE · EN · Kurdisch. Zürich bis Erbil.',
    'strengths.s4': 'Digital im Kern',
    'strengths.s4d': 'Moderne Tools in traditionelle Betriebe bringen.',
    'strengths.s5': 'Menschen aufbauen, Geschäft aufbauen',
    'strengths.s5d': 'Charakter einstellen. Kompetenz aufbauen. Klar führen.',

    // For Whom
    'forwhom.label': 'Für wen',
    'forwhom.h1': 'Wer sich',
    'forwhom.h2': 'melden sollte',
    'forwhom.a1': 'Unternehmen',
    'forwhom.a1d': 'Operative Führung, Turnaround oder Aufbau von Grund auf.',
    'forwhom.a2': 'Investoren',
    'forwhom.a2d': 'Zugang zum Nahen Osten. Operativer Partner vor Ort.',
    'forwhom.a3': 'Partner & Lieferanten',
    'forwhom.a3d': 'Regionaler Markteintritt mit lokalem Ansprechpartner.',

    // Contact
    'contact.label': 'Kontakt',
    'contact.title1': 'Lassen Sie uns',
    'contact.title2': 'sprechen',
    'contact.description': 'Operative Führung, neuer Markt oder eine Herausforderung — ich bin bereit.',
    'contact.location': 'Standort',
    'contact.name': 'Name',
    'contact.namePlaceholder': 'Ihr Name',
    'contact.subject': 'Betreff',
    'contact.subjectPlaceholder': 'Worum geht es?',
    'contact.message': 'Nachricht',
    'contact.messagePlaceholder': 'Erzählen Sie mir von Ihrem Vorhaben...',
    'contact.send': 'Nachricht senden',
    'contact.sending': 'Wird gesendet...',
    'contact.sent': 'Nachricht gesendet!',
    'contact.sentSub': 'Ich melde mich so schnell wie möglich.',

    // Marquee
    'marquee.md': 'Geschäftsführer',
    'marquee.ps': 'Produktstrategie',
    'marquee.ol': 'Operative Führung',
    'marquee.og': 'Öl & Gas',
    'marquee.sc': 'Lieferkette',
    'marquee.inn': 'Innovation',
    'marquee.ai': 'KI-Integration',
    'marquee.rg': 'Umsatzwachstum',
    'marquee.cb': 'Grenzüberschreitende Operationen',
    'marquee.tl': 'Teamführung',
  },

  en: {
    'nav.about': 'About',
    'nav.impact': 'Impact',
    'nav.experience': 'Experience',
    'nav.strengths': 'Strengths',
    'nav.contact': 'Contact',

    'hero.badge': 'Available for new opportunities',
    'hero.tagline': 'I build revenue where others see limits.',
    'hero.role': 'Managing Director',
    'hero.sub': 'Innovation & Product Strategy',
    'hero.cta1': 'Learn More',
    'hero.cta2': 'Get in Touch',
    'hero.scroll': 'Scroll',

    'about.label': 'About',
    'about.h1': 'I do not talk about growth.',
    'about.h2': 'I deliver it.',
    'about.p1': 'Full ownership of a business — not just a department. Strategy, team, revenue, operations. When I step in, things get built.',
    'about.p2': 'Three languages. Two continents. One mindset: results.',
    'about.cta': 'See My Impact',

    'metrics.team': 'Team members led',
    'metrics.teamSub': 'Across Middle East & Europe',
    'metrics.languages': 'Languages spoken',
    'metrics.languagesSub': 'German, English, Kurdish',
    'metrics.years': 'Years as MD',
    'metrics.yearsSub': 'Full P&L ownership',
    'metrics.continents': 'Continents bridged',
    'metrics.continentsSub': 'Europe & Middle East',

    'philosophy.label': 'Philosophy',
    'philosophy.p1': 'Ownership, not advice',
    'philosophy.p1d': 'Outcome, team, operation — full responsibility.',
    'philosophy.p2': 'Build first, then optimise',
    'philosophy.p2d': 'Get it running, then make it better.',
    'philosophy.p3': 'Technology earns its place',
    'philosophy.p3d': 'Only where it creates measurable value.',

    'services.label': 'What I Do',
    'services.h1': 'What changes',
    'services.h2': 'when I step in',
    'services.desc': 'Not what I can do. What shifts.',
    'services.s1.title': 'Find untapped revenue',
    'services.s1.desc': 'Products, markets, margins — I find what gets overlooked and make it work.',
    'services.s2.title': 'Run it like I own it',
    'services.s2.desc': 'Full ownership. Team, P&L, customers. Results, not reports.',
    'services.s3.title': 'Make the numbers work harder',
    'services.s3.desc': 'Same revenue, better margins. Or more revenue, same cost.',
    'services.s4.title': 'Open doors that stay closed',
    'services.s4.desc': 'Three languages, two continents. I know the people on the other side.',

    'innovation.label': 'Impact',
    'innovation.h1': 'Results,',
    'innovation.h2': 'not promises',
    'innovation.i1.highlight': 'New Product Line',
    'innovation.i1.title': 'Created a new revenue stream',
    'innovation.i1.desc': 'Cut out the middleman, negotiated directly. Discovered a new additive and became the dominant importer.',
    'innovation.i1.result': 'From nothing to regional market leader',
    'innovation.i2.highlight': 'Logistics',
    'innovation.i2.title': 'Solved a 400,000 litre/day problem',
    'innovation.i2.desc': 'Secured a site next to the largest customer. Distance eliminated.',
    'innovation.i2.result': 'Delivery speed doubled',
    'innovation.i3.highlight': 'Sourcing',
    'innovation.i3.title': 'Shortened the supply chain',
    'innovation.i3.desc': 'Direct with the manufacturer. Middleman out. Better margins.',
    'innovation.i3.result': 'Margins dramatically improved',
    'innovation.i4.highlight': 'Technology',
    'innovation.i4.title': 'Brought AI into operations',
    'innovation.i4.desc': 'AI where it creates measurable value.',
    'innovation.i4.result': 'Decision-making accelerated',

    'experience.label': 'Experience',
    'experience.h1': 'Where I have',
    'experience.h2': 'built and led',
    'experience.current': 'Current',
    'experience.c24.desc': 'Full operational ownership, Oil & Gas',
    'experience.c24.p1': 'Full P&L ownership — commercial, operational, financial.',
    'experience.c24.p2': 'Launched new product lines and revenue streams.',
    'experience.c24.p3': 'Modernised operations with AI and smart tooling.',
    'experience.hl.desc': 'Strategic growth and market development',
    'experience.hl.p1': 'Strategy and business development across Swiss and Middle Eastern markets.',
    'experience.hl.p2': 'Built the foundation for running an entire business.',

    'strengths.label': 'How I Operate',
    'strengths.h1': 'My operating',
    'strengths.h2': 'system',
    'strengths.s1': 'See revenue, not problems',
    'strengths.s1d': 'Where others see complexity, I see opportunity.',
    'strengths.s2': 'From concept to market',
    'strengths.s2d': 'Design, build, and launch.',
    'strengths.s3': 'Three languages, zero friction',
    'strengths.s3d': 'DE · EN · Kurdish. Zurich to Erbil.',
    'strengths.s4': 'Digital by design',
    'strengths.s4d': 'Modern tools into traditional operations.',
    'strengths.s5': 'Build people, build business',
    'strengths.s5d': 'Hire for character. Train for skill. Lead with clarity.',

    'forwhom.label': 'For Whom',
    'forwhom.h1': 'Who should',
    'forwhom.h2': 'reach out',
    'forwhom.a1': 'Companies',
    'forwhom.a1d': 'Operational leadership, turnaround, or ground-up build.',
    'forwhom.a2': 'Investors',
    'forwhom.a2d': 'Middle East access. Operational partner on the ground.',
    'forwhom.a3': 'Partners & Suppliers',
    'forwhom.a3d': 'Regional market entry with a local contact.',

    'contact.label': 'Contact',
    'contact.title1': "Let's",
    'contact.title2': 'talk',
    'contact.description': 'Operational leadership, new market, or a challenge — I am ready.',
    'contact.location': 'Location',
    'contact.name': 'Name',
    'contact.namePlaceholder': 'Your name',
    'contact.subject': 'Subject',
    'contact.subjectPlaceholder': 'What is this about?',
    'contact.message': 'Message',
    'contact.messagePlaceholder': 'Tell me about your project...',
    'contact.send': 'Send Message',
    'contact.sending': 'Sending...',
    'contact.sent': 'Message sent!',
    'contact.sentSub': 'I will get back to you shortly.',

    'marquee.md': 'Managing Director',
    'marquee.ps': 'Product Strategy',
    'marquee.ol': 'Operations Leadership',
    'marquee.og': 'Oil & Gas',
    'marquee.sc': 'Supply Chain',
    'marquee.inn': 'Innovation',
    'marquee.ai': 'AI Integration',
    'marquee.rg': 'Revenue Growth',
    'marquee.cb': 'Cross-Border Operations',
    'marquee.tl': 'Team Leadership',
  },
}

interface LangContextType {
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: string) => string
}

const LangContext = createContext<LangContextType>({
  lang: 'de',
  setLang: () => {},
  t: (key: string) => key,
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('de')
  const t = (key: string) => translations[lang][key] || key
  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LangContext)
}
