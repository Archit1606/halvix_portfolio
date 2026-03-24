import { motion as Motion } from 'framer-motion'
import { useRef, useState } from 'react'
import SectionTitle from '../common/SectionTitle'
import { useScroll, useTransform } from 'framer-motion'

function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start 80%', 'end 20%'] })
  const sectionY = useTransform(scrollYProgress, [0, 1], [34, -8])
  const sectionOpacity = useTransform(scrollYProgress, [0, 0.2, 1], [0.35, 1, 1])

  const onChange = (event) => {
    setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }))
  }

  const onSubmit = (event) => {
    event.preventDefault()
    setSending(true)

    // Simulate submit latency for button loading micro-interaction.
    setTimeout(() => {
      setSending(false)
      setFormData({ name: '', email: '', message: '' })
    }, 1300)
  }

  return (
    <section ref={sectionRef} id="contact" className="px-4 py-24 md:px-8">
      <Motion.div style={{ y: sectionY, opacity: sectionOpacity }} className="mx-auto w-[min(850px,96%)]">
        <SectionTitle
          eyebrow="Contact"
          title="Let’s Build Something Remarkable"
          subtitle="Share your idea and our team will get back with a tailored strategy and timeline."
        />

        <Motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="space-y-4 rounded-xl border border-[#30363d] bg-[#161b22]/85 p-6 backdrop-blur-sm md:p-8"
        >
          <input
            required
            type="text"
            name="name"
            value={formData.name}
            onChange={onChange}
            placeholder="Your Name"
            className="w-full rounded-lg border border-[#30363d] bg-[#0d1117] px-4 py-3 text-sm text-[#f0f6fc] outline-none transition focus:border-[#58a6ff]/70 focus:ring-2 focus:ring-[#58a6ff]/20"
          />
          <input
            required
            type="email"
            name="email"
            value={formData.email}
            onChange={onChange}
            placeholder="Your Email"
            className="w-full rounded-lg border border-[#30363d] bg-[#0d1117] px-4 py-3 text-sm text-[#f0f6fc] outline-none transition focus:border-[#58a6ff]/70 focus:ring-2 focus:ring-[#58a6ff]/20"
          />
          <textarea
            required
            rows="5"
            name="message"
            value={formData.message}
            onChange={onChange}
            placeholder="Tell us about your project"
            className="w-full resize-none rounded-lg border border-[#30363d] bg-[#0d1117] px-4 py-3 text-sm text-[#f0f6fc] outline-none transition focus:border-[#58a6ff]/70 focus:ring-2 focus:ring-[#58a6ff]/20"
          />

          <button
            type="submit"
            disabled={sending}
            className="inline-flex min-w-40 items-center justify-center rounded-md border border-[#2ea043]/80 bg-[#238636] px-6 py-3 text-sm font-semibold text-[#f0f6fc] transition hover:-translate-y-0.5 hover:bg-[#2ea043] disabled:cursor-not-allowed disabled:opacity-75"
          >
            {sending ? 'Sending...' : 'Send Message'}
          </button>
        </Motion.form>
      </Motion.div>
    </section>
  )
}

export default ContactSection
