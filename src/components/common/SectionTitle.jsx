import { motion as Motion } from 'framer-motion'

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <Motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="mx-auto mb-12 max-w-2xl text-center"
    >
      {eyebrow ? (
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#58a6ff]">{eyebrow}</p>
      ) : null}
      <h2 className="text-3xl font-semibold text-[#f0f6fc] md:text-4xl">{title}</h2>
      {subtitle ? <p className="mt-4 text-sm leading-relaxed text-[#8b949e] md:text-base">{subtitle}</p> : null}
    </Motion.div>
  )
}

export default SectionTitle
