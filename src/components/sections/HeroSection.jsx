import { motion as Motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import { useEffect } from 'react'

const headingWords = ['Building', 'Scalable', 'Digital', 'Solutions']
const particles = Array.from({ length: 14 }, (_, index) => ({
  id: index,
  size: 4 + (index % 4) * 3,
  left: `${8 + (index * 7) % 86}%`,
  duration: 6 + (index % 5),
  delay: index * 0.2,
}))

function HeroSection() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 90])
  const heroScale = useTransform(scrollY, [0, 420], [1, 0.94])
  const heroOpacity = useTransform(scrollY, [0, 420], [1, 0.7])
  const contentY = useTransform(scrollY, [0, 420], [0, 55])
  const panelY = useTransform(scrollY, [0, 700], [0, -70])

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const springX = useSpring(pointerX, { stiffness: 140, damping: 20 })
  const springY = useSpring(pointerY, { stiffness: 140, damping: 20 })

  useEffect(() => {
    const onMove = (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 26
      const yPointer = (event.clientY / window.innerHeight - 0.5) * 18
      pointerX.set(x)
      pointerY.set(yPointer)
    }

    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [pointerX, pointerY])

  const handleScroll = (id) => {
    const section = document.querySelector(id)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="relative min-h-screen overflow-hidden px-4 pb-20 pt-36 md:px-8">
      <Motion.div style={{ y }} className="absolute inset-0 -z-10">
        <div className="absolute -left-28 top-24 h-72 w-72 rounded-full bg-[#1f6feb]/15 blur-3xl" />
        <div className="absolute right-0 top-16 h-72 w-72 rounded-full bg-[#2ea043]/12 blur-3xl" />
        <Motion.div
          className="absolute bottom-16 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#1f6feb]/10 blur-[100px]"
          animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.6, 0.35] }}
          transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
        />
        {particles.map((particle) => (
          <Motion.span
            key={particle.id}
            className="absolute top-[110%] rounded-full bg-[#58a6ff]/45 blur-[1px]"
            style={{ left: particle.left, width: particle.size, height: particle.size }}
            animate={{ y: ['0%', '-130vh'], opacity: [0, 0.75, 0], x: [0, 14, -10, 0] }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </Motion.div>

      <Motion.div
        style={{ scale: heroScale, opacity: heroOpacity, y: contentY }}
        className="mx-auto flex w-[min(1120px,96%)] flex-col items-center text-center"
      >
        <Motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 rounded-full border border-[#30363d] bg-[#161b22] px-4 py-2 text-xs uppercase tracking-[0.25em] text-[#58a6ff]"
        >
          Digital Engineering Studio
        </Motion.p>

        <Motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="max-w-4xl text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl"
        >
          <Motion.span
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
            }}
            className="inline-block"
          >
            {headingWords.map((word) => (
              <Motion.span
                key={word}
                variants={{ hidden: { y: 40, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
                className="mr-3 inline-block bg-gradient-to-r from-[#f0f6fc] via-[#c9d1d9] to-[#8b949e] bg-clip-text text-transparent"
              >
                {word}
              </Motion.span>
            ))}
          </Motion.span>
        </Motion.h1>

        <Motion.p
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-[#8b949e] md:text-lg"
        >
          Halvix Technologies partners with ambitious teams to design, build, and evolve high-impact
          software products powered by modern cloud and AI capabilities.
        </Motion.p>

        <Motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <button
            onClick={() => handleScroll('#contact')}
            className="group inline-flex items-center gap-2 rounded-md border border-[#2ea043]/70 bg-[#238636] px-6 py-3 text-sm font-semibold text-[#f0f6fc] transition-all duration-300 hover:-translate-y-1 hover:bg-[#2ea043] hover:shadow-[0_10px_24px_rgba(46,160,67,0.25)]"
          >
            Get Started
            <FiArrowRight className="transition-transform group-hover:translate-x-1" />
          </button>
          <button
            onClick={() => handleScroll('#projects')}
            className="rounded-md border border-[#30363d] bg-[#161b22] px-6 py-3 text-sm font-semibold text-[#c9d1d9] transition-all duration-300 hover:-translate-y-1 hover:border-[#58a6ff]/60 hover:text-[#f0f6fc]"
          >
            View Projects
          </button>
        </Motion.div>

        <Motion.div
          style={{ y: panelY, x: springX, rotateX: springY }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-14 w-full max-w-4xl"
        >
          <div className="mx-auto grid overflow-hidden rounded-xl border border-[#30363d] bg-[#161b22]/90 shadow-[0_20px_45px_rgba(1,4,9,0.45)] md:grid-cols-[1.3fr_1fr]">
            <div className="border-b border-[#30363d] p-5 md:border-b-0 md:border-r">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#f85149]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#d29922]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#3fb950]" />
                <span className="ml-2 text-xs text-[#8b949e]">deployment-workflow.yml</span>
              </div>
              <div className="space-y-2 text-left text-xs md:text-sm">
                <p className="text-[#8b949e]">name: Ship with confidence</p>
                <p>
                  <span className="text-[#79c0ff]">build</span>
                  <span className="text-[#c9d1d9]"> and </span>
                  <span className="text-[#79c0ff]">deploy</span>
                  <span className="text-[#c9d1d9]"> your product pipeline with Halvix automation.</span>
                </p>
                <p className="text-[#3fb950]">status: success</p>
              </div>
            </div>
            <div className="space-y-3 p-5 text-left">
              <p className="text-xs uppercase tracking-[0.22em] text-[#58a6ff]">Live Metrics</p>
              <p className="text-sm text-[#c9d1d9]">99.98% delivery reliability</p>
              <p className="text-sm text-[#c9d1d9]">3.4x release velocity</p>
              <p className="text-sm text-[#c9d1d9]">Enterprise-grade observability</p>
            </div>
          </div>
        </Motion.div>
      </Motion.div>
    </section>
  )
}

export default HeroSection
