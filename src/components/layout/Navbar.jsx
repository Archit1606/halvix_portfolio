import { motion as Motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useState } from 'react'
import { HiMenuAlt3, HiX } from 'react-icons/hi'

function Navbar({ links }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (value) => {
    setScrolled(value > 30)
  })

  const handleNav = (href) => {
    const section = document.querySelector(href)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setOpen(false)
  }

  return (
    <header className="fixed inset-x-0 top-3 z-50 mx-auto w-[min(1120px,94%)]">
      <div
        className={`rounded-xl border px-5 py-3 backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? 'border-[#30363d] bg-[#161b22]/95 shadow-[0_12px_28px_rgba(1,4,9,0.52)]'
            : 'border-[#30363d]/70 bg-[#161b22]/80 shadow-[0_8px_20px_rgba(1,4,9,0.32)]'
        }`}
      >
        <div className="flex items-center justify-between">
          <button
            onClick={() => handleNav('#home')}
            className="text-left text-sm font-semibold uppercase tracking-[0.2em] text-[#f0f6fc]"
          >
            Halvix Technologies
          </button>

          <nav className="hidden items-center gap-7 md:flex">
            {links.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="text-sm text-[#8b949e] transition-colors hover:text-[#58a6ff]"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <button
            aria-label="Toggle navigation"
            onClick={() => setOpen((prev) => !prev)}
            className="rounded-lg border border-[#30363d] p-2 text-[#c9d1d9] md:hidden"
          >
            {open ? <HiX size={20} /> : <HiMenuAlt3 size={20} />}
          </button>
        </div>

        <Motion.nav
          initial={false}
          animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
          className="overflow-hidden md:hidden"
        >
          <div className="pt-4">
            {links.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="block w-full rounded-lg px-2 py-2 text-left text-[#8b949e] transition-colors hover:bg-[#21262d] hover:text-[#58a6ff]"
              >
                {link.label}
              </button>
            ))}
          </div>
        </Motion.nav>
      </div>
    </header>
  )
}

export default Navbar
