import { AnimatePresence, motion as Motion } from 'framer-motion'
import { useMemo, useRef, useState } from 'react'
import SectionTitle from '../common/SectionTitle'
import { useScroll, useTransform } from 'framer-motion'

function ProjectsSection({ projects }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start 80%', 'end 20%'] })
  const sectionY = useTransform(scrollYProgress, [0, 1], [34, -8])
  const sectionOpacity = useTransform(scrollYProgress, [0, 0.2, 1], [0.4, 1, 1])
  const categories = useMemo(() => ['All', ...new Set(projects.map((item) => item.category))], [projects])

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') {
      return projects
    }
    return projects.filter((item) => item.category === activeCategory)
  }, [projects, activeCategory])

  return (
    <section ref={sectionRef} id="projects" className="px-4 py-24 md:px-8">
      <Motion.div style={{ y: sectionY, opacity: sectionOpacity }} className="mx-auto w-[min(1120px,96%)]">
        <SectionTitle
          eyebrow="Projects"
          title="Work That Moves Businesses Forward"
          subtitle="Explore selected engagements where strategy, design, and engineering intersect." 
        />

        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.15em] transition-all ${
                activeCategory === category
                  ? 'border-[#58a6ff]/70 bg-[#1f6feb]/15 text-[#79c0ff]'
                  : 'border-[#30363d] bg-[#161b22] text-[#8b949e] hover:border-[#6e7681]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <Motion.div layout className="grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <Motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 18, scale: 0.94 }}
                transition={{ delay: index * 0.05, duration: 0.45 }}
                className="group relative overflow-hidden rounded-xl border border-[#30363d]"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <Motion.div
                  className="absolute inset-0 bg-gradient-to-t from-[#0d1117] via-[#0d1117]/40 to-transparent"
                  whileHover={{ opacity: 0.88 }}
                />
                <div className="absolute inset-x-0 bottom-0 translate-y-2 p-6 opacity-95 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#79c0ff]">{project.category}</p>
                  <h3 className="mt-2 text-xl font-semibold text-[#f0f6fc]">{project.title}</h3>
                  <p className="mt-2 text-sm text-[#c9d1d9]">{project.description}</p>
                </div>
              </Motion.article>
            ))}
          </AnimatePresence>
        </Motion.div>
      </Motion.div>
    </section>
  )
}

export default ProjectsSection
