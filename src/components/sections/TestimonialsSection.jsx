import { AnimatePresence, motion as Motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import SectionTitle from '../common/SectionTitle'
import { useScroll, useTransform } from 'framer-motion'

function TestimonialsSection({ testimonials }) {
  const [active, setActive] = useState(0)
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start 80%', 'end 20%'] })
  const sectionY = useTransform(scrollYProgress, [0, 1], [30, -8])
  const sectionOpacity = useTransform(scrollYProgress, [0, 0.2, 1], [0.4, 1, 1])

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length)
    }, 4200)

    return () => clearInterval(timer)
  }, [testimonials.length])

  return (
    <section ref={sectionRef} className="px-4 py-24 md:px-8">
      <Motion.div style={{ y: sectionY, opacity: sectionOpacity }} className="mx-auto w-[min(920px,96%)]">
        <SectionTitle
          eyebrow="Testimonials"
          title="What Our Clients Say"
          subtitle="Partnership, transparency, and measurable impact are at the heart of every engagement."
        />

        <div className="relative overflow-hidden rounded-xl border border-[#30363d] bg-[#161b22]/85 p-8 backdrop-blur-sm md:p-10">
          <AnimatePresence mode="wait">
            <Motion.article
              key={testimonials[active].name}
              initial={{ opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -35 }}
              transition={{ duration: 0.45 }}
              className="text-center"
            >
              <p className="text-lg leading-relaxed text-[#c9d1d9] md:text-xl">
                "{testimonials[active].quote}"
              </p>
              <p className="mt-8 text-base font-semibold text-[#f0f6fc]">{testimonials[active].name}</p>
              <p className="text-sm text-[#79c0ff]">{testimonials[active].role}</p>
            </Motion.article>
          </AnimatePresence>

          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((item, index) => (
              <button
                key={item.name}
                onClick={() => setActive(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                className={`relative h-2.5 overflow-hidden rounded-full transition-all ${
                  index === active ? 'w-8 bg-[#1f2937]' : 'w-2.5 bg-[#6e7681]'
                }`}
              >
                {index === active ? (
                  <Motion.span
                    className="absolute inset-y-0 left-0 bg-[#58a6ff]"
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 4.1, ease: 'linear' }}
                  />
                ) : null}
              </button>
            ))}
          </div>
        </div>
      </Motion.div>
    </section>
  )
}

export default TestimonialsSection
