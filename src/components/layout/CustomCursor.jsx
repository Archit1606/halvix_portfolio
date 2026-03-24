import { motion as Motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect } from 'react'

function CustomCursor() {
  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  const springX = useSpring(mouseX, { damping: 26, stiffness: 300 })
  const springY = useSpring(mouseY, { damping: 26, stiffness: 300 })

  useEffect(() => {
    const move = (event) => {
      mouseX.set(event.clientX - 12)
      mouseY.set(event.clientY - 12)
    }

    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [mouseX, mouseY])

  return (
    <Motion.div
      aria-hidden="true"
      className="pointer-events-none fixed z-[65] hidden h-6 w-6 rounded-full border border-[#58a6ff]/50 bg-[#58a6ff]/12 mix-blend-screen md:block"
      style={{ x: springX, y: springY }}
    />
  )
}

export default CustomCursor
