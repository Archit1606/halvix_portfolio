import { motion as Motion, useScroll, useSpring } from 'framer-motion'

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    restDelta: 0.001,
  })

  return (
    <Motion.div
      className="fixed left-0 top-0 z-[60] h-1 w-full origin-left bg-gradient-to-r from-[#1f6feb] via-[#58a6ff] to-[#2ea043]"
      style={{ scaleX }}
    />
  )
}

export default ScrollProgress
