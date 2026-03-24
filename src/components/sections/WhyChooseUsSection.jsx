import { motion as Motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionTitle from '../common/SectionTitle'
import { useCountUp } from '../../hooks/useCountUp'

function StatCard({ value, label, suffix, start }) {
  const count = useCountUp(value, 1400, start)

  return (
    <div className="rounded-xl border border-[#30363d] bg-[#161b22]/85 p-6 text-center backdrop-blur-sm">
      <p className="text-4xl font-semibold text-[#f0f6fc]">
        {count}
        {suffix}
      </p>
      <p className="mt-2 text-sm uppercase tracking-[0.15em] text-[#8b949e]">{label}</p>
    </div>
  )
}

function WhyChooseUsSection({ stats }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })

  return (
    <section className="px-4 py-24 md:px-8">
      <div className="mx-auto w-[min(1120px,96%)]">
        <SectionTitle
          eyebrow="Why Choose Us"
          title="Built on Trust, Speed, and Results"
          subtitle="Our delivery model combines product thinking with execution excellence, helping teams move faster with confidence."
        />

        <Motion.div
          ref={ref}
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} start={inView} />
          ))}
        </Motion.div>
      </div>
    </section>
  )
}

export default WhyChooseUsSection
