import { motion as Motion, useScroll, useTransform } from 'framer-motion'

function ParallaxOrbs() {
  const { scrollY } = useScroll()

  const ySlow = useTransform(scrollY, [0, 1800], [0, -110])
  const yMid = useTransform(scrollY, [0, 1800], [0, -200])
  const yFast = useTransform(scrollY, [0, 1800], [0, -320])
  const xSwing = useTransform(scrollY, [0, 1200, 2400], [0, 30, -20])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[2] overflow-hidden">
      <Motion.div
        style={{ y: ySlow, x: xSwing }}
        className="absolute -left-24 top-36 h-80 w-80 rounded-full bg-[#1f6feb]/14 blur-3xl"
      />
      <Motion.div
        style={{ y: yMid }}
        className="absolute right-[-110px] top-24 h-[26rem] w-[26rem] rounded-full bg-[#2ea043]/10 blur-3xl"
      />
      <Motion.div
        style={{ y: yFast, x: xSwing }}
        className="absolute left-1/2 top-[52%] h-[22rem] w-[22rem] -translate-x-1/2 rounded-full bg-[#58a6ff]/10 blur-[120px]"
      />
      <Motion.div
        style={{ y: yMid }}
        className="absolute bottom-[-120px] left-[8%] h-64 w-64 rounded-full bg-[#1f6feb]/8 blur-3xl"
      />
      <Motion.div
        style={{ y: ySlow }}
        className="absolute bottom-[-150px] right-[12%] h-72 w-72 rounded-full bg-[#2ea043]/8 blur-3xl"
      />
    </div>
  )
}

export default ParallaxOrbs
