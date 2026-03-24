import { motion as Motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import SectionTitle from '../common/SectionTitle'

function ServicesSection({ services }) {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start 80%', 'end 20%'] })
  const sectionY = useTransform(scrollYProgress, [0, 1], [40, -10])
  const sectionOpacity = useTransform(scrollYProgress, [0, 0.2, 1], [0.35, 1, 1])

  return (
    <section ref={sectionRef} id="services" className="relative overflow-hidden px-4 py-24 md:px-8">
      <Motion.div
        aria-hidden="true"
        className="absolute -left-20 top-10 h-56 w-56 rounded-full bg-[#1f6feb]/10 blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ repeat: Infinity, duration: 9, ease: 'easeInOut' }}
      />
      <Motion.div style={{ y: sectionY, opacity: sectionOpacity }} className="mx-auto w-[min(1120px,96%)]">
        <SectionTitle
          eyebrow="Services"
          title="Solutions Built for Growth"
          subtitle="From concept to scale, our cross-functional teams deliver measurable digital outcomes."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Motion.article
                key={service.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.06, duration: 0.55 }}
                whileHover={{ y: -10, scale: 1.03, rotateX: 4, rotateY: -4 }}
                className="group relative rounded-xl border border-[#30363d] bg-[#161b22]/85 p-6 shadow-[0_10px_34px_rgba(1,4,9,0.4)] backdrop-blur-sm"
              >
                <Motion.div
                  className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#58a6ff]/0 via-[#58a6ff]/0 to-[#2ea043]/0"
                  whileHover={{
                    background: 'linear-gradient(135deg, rgba(88,166,255,0.1), rgba(88,166,255,0.03), rgba(46,160,67,0.1))',
                  }}
                />
                <Motion.div
                  whileHover={{ rotate: [0, -8, 8, 0] }}
                  transition={{ duration: 0.6 }}
                  className="relative mb-4 inline-flex rounded-lg border border-[#58a6ff]/30 bg-[#58a6ff]/10 p-3 text-[#79c0ff] transition-colors group-hover:border-[#58a6ff]/60"
                >
                  <Icon size={22} />
                </Motion.div>
                <h3 className="relative text-lg font-semibold text-[#f0f6fc]">{service.title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-[#8b949e]">{service.description}</p>
              </Motion.article>
            )
          })}
        </div>
      </Motion.div>
    </section>
  )
}

export default ServicesSection
