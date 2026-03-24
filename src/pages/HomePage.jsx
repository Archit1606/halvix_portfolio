import AboutSection from '../components/sections/AboutSection'
import ContactSection from '../components/sections/ContactSection'
import HeroSection from '../components/sections/HeroSection'
import ProjectsSection from '../components/sections/ProjectsSection'
import ServicesSection from '../components/sections/ServicesSection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import WhyChooseUsSection from '../components/sections/WhyChooseUsSection'
import {
  aboutCards,
  projects,
  services,
  stats,
  testimonials,
} from '../data/siteData'

function HomePage() {
  return (
    <main>
      <HeroSection />
      <ServicesSection services={services} />
      <AboutSection cards={aboutCards} />
      <ProjectsSection projects={projects} />
      <WhyChooseUsSection stats={stats} />
      <TestimonialsSection testimonials={testimonials} />
      <ContactSection />
    </main>
  )
}

export default HomePage
