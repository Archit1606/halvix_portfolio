import { motion as Motion } from 'framer-motion'
import GlassCard from '../common/GlassCard'
import SectionTitle from '../common/SectionTitle'

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

function AboutSection({ cards }) {
  return (
    <section id="about" className="px-4 py-24 md:px-8">
      <div className="mx-auto w-[min(1120px,96%)]">
        <SectionTitle
          eyebrow="About Us"
          title="Innovation with Intent"
          subtitle="We blend product strategy, user empathy, and deep engineering to create software that lasts."
        />

        <Motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-5 md:grid-cols-3"
        >
          {cards.map((card) => (
            <Motion.div variants={item} key={card.title}>
              <GlassCard className="h-full transition duration-300 hover:-translate-y-2 hover:border-[#58a6ff]/35">
                <h3 className="text-xl font-semibold text-[#f0f6fc]">{card.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-[#8b949e]">{card.description}</p>
              </GlassCard>
            </Motion.div>
          ))}
        </Motion.div>
      </div>
    </section>
  )
}

export default AboutSection
