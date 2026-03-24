import { useEffect, useState } from 'react'

export function useCountUp(target, duration = 1600, trigger = true) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!trigger) {
      return
    }

    let animationFrame
    const start = performance.now()

    const update = (time) => {
      const progress = Math.min((time - start) / duration, 1)
      setCount(Math.floor(progress * target))
      if (progress < 1) {
        animationFrame = requestAnimationFrame(update)
      }
    }

    animationFrame = requestAnimationFrame(update)

    return () => cancelAnimationFrame(animationFrame)
  }, [target, duration, trigger])

  return count
}
