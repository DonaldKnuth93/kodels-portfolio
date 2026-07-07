import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, Calendar, MapPin } from 'lucide-react'

export default function Education() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="education" className="py-24 md:py-36 section-padding bg-warm-50">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[2px] bg-ribbon" />
            <span className="text-sm text-ribbon tracking-[0.2em] uppercase font-medium">Education</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-warm-900">
            Academic
            <br />
            <span className="text-warm-300">foundation</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12 md:mt-16"
        >
          <motion.div
            whileHover={{ y: -3, transition: { duration: 0.3 } }}
            className="card p-6 md:p-10 relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-ribbon via-malibu to-transparent" />

            <div className="flex flex-col md:flex-row md:items-start gap-6">
              <div className="w-14 h-14 rounded-2xl bg-ribbon/[0.06] border border-ribbon/[0.1] flex items-center justify-center flex-shrink-0 group-hover:bg-ribbon/10 transition-colors duration-500">
                <GraduationCap className="w-7 h-7 text-ribbon" />
              </div>

              <div className="flex-1">
                <h3 className="text-xl md:text-2xl font-bold tracking-tight text-warm-900">
                  BSc, Business Engineering | Innovation
                </h3>
                <p className="text-ribbon text-sm font-medium mt-1">
                  Lucerne University of Applied Sciences and Arts
                </p>
                <p className="text-warm-400 text-sm mt-1 font-light">
                  Specialisation in Product Management & New Business Development
                </p>

                <div className="flex flex-wrap items-center gap-4 md:gap-6 mt-6">
                  <div className="flex items-center gap-2 text-warm-400 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>2018 · 2022</span>
                  </div>
                  <div className="flex items-center gap-2 text-warm-400 text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>Lucerne, Switzerland</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4 mt-6">
            {[
              { icon: MapPin, title: 'Lucerne, Switzerland', sub: 'Location' },
              { icon: MapPin, title: 'Open to Relocation', sub: 'Flexibility' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                whileHover={{ y: -3, transition: { duration: 0.3 } }}
                className="card p-5 flex items-center gap-4"
              >
                <item.icon className="w-5 h-5 text-ribbon flex-shrink-0" />
                <div>
                  <div className="text-sm font-medium text-warm-800">{item.title}</div>
                  <div className="text-xs text-warm-400 mt-0.5">{item.sub}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
