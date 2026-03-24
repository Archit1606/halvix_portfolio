import { FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi'

const iconMap = {
  github: FiGithub,
  linkedin: FiLinkedin,
  x: FiTwitter,
}

function Footer({ links, navLinks }) {
  const jumpTo = (href) => {
    const section = document.querySelector(href)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="relative border-t border-[#30363d] bg-[#0d1117] py-12">
      <div className="mx-auto grid w-[min(1120px,92%)] gap-8 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-semibold text-[#f0f6fc]">Halvix Technologies</h3>
          <p className="mt-3 max-w-sm text-sm text-[#8b949e]">
            Engineering modern digital products with strategy, precision, and scale.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#c9d1d9]">Quick Links</h4>
          <div className="mt-3 flex flex-wrap gap-4">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => jumpTo(link.href)}
                className="text-sm text-[#8b949e] transition-colors hover:text-[#58a6ff]"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#c9d1d9]">Follow</h4>
          <div className="mt-3 flex gap-3">
            {links.map((link) => {
              const Icon = iconMap[link.icon]
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-[#30363d] bg-[#161b22] p-2 text-[#8b949e] transition-all duration-300 hover:-translate-y-1 hover:border-[#58a6ff]/40 hover:text-[#58a6ff]"
                  aria-label={link.label}
                >
                  <Icon size={18} />
                </a>
              )
            })}
          </div>
        </div>
      </div>
      <p className="mt-10 text-center text-xs uppercase tracking-[0.2em] text-[#6e7681]">
        {new Date().getFullYear()} Halvix Technologies. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer
