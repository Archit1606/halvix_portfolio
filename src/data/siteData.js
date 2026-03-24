import {
  FiBriefcase,
  FiCloud,
  FiCode,
  FiCpu,
  FiLayers,
  FiSmartphone,
} from 'react-icons/fi'

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const aboutCards = [
  {
    title: 'Mission',
    description:
      'Deliver resilient, user-first products that scale with business growth and evolving market demands.',
  },
  {
    title: 'Vision',
    description:
      'Shape the next generation of digital infrastructure through thoughtful engineering and rapid innovation.',
  },
  {
    title: 'Values',
    description:
      'Transparency, ownership, and craftsmanship guide every solution we design and launch for our partners.',
  },
]

export const services = [
  {
    title: 'Web Development',
    icon: FiCode,
    description: 'Fast, secure web platforms with modern architecture and seamless UX.',
  },
  {
    title: 'App Development',
    icon: FiSmartphone,
    description: 'Cross-platform mobile and desktop apps with delightful performance.',
  },
  {
    title: 'AI/ML Solutions',
    icon: FiCpu,
    description: 'Intelligent automation, predictive analytics, and data-driven tooling.',
  },
  {
    title: 'Cloud Services',
    icon: FiCloud,
    description: 'Cloud-native migration, optimization, and scalable infrastructure design.',
  },
  {
    title: 'UI/UX Design',
    icon: FiLayers,
    description: 'Product design systems that merge visual elegance with usability.',
  },
  {
    title: 'Product Strategy',
    icon: FiBriefcase,
    description: 'Roadmaps and discovery workshops that align technology with outcomes.',
  },
]

export const projects = [
  {
    id: 1,
    category: 'Web',
    title: 'Nimbus Commerce',
    description: 'Headless commerce suite serving 1M+ monthly users with real-time analytics.',
    image:
      'https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 2,
    category: 'AI',
    title: 'Pulse AI Assistant',
    description: 'Enterprise AI copilot integrated with workflow automation and smart insights.',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 3,
    category: 'Cloud',
    title: 'Atlas Migration Hub',
    description: 'Cloud modernization platform that reduced deployment time by 63%.',
    image:
      'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 4,
    category: 'Mobile',
    title: 'Rive Banking App',
    description: 'Secure fintech app with biometric auth and personalized financial planning.',
    image:
      'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=80',
  },
]

export const stats = [
  { label: 'Projects Delivered', value: 50, suffix: '+' },
  { label: 'Global Clients', value: 20, suffix: '+' },
  { label: 'Success Rate', value: 98, suffix: '%' },
  { label: 'Team Experts', value: 35, suffix: '+' },
]

export const testimonials = [
  {
    name: 'Anya Roberts',
    role: 'CTO, NovaWare',
    quote:
      'Halvix transformed our monolith into a scalable ecosystem without disrupting delivery velocity.',
  },
  {
    name: 'Michael Chen',
    role: 'Founder, Flux Retail',
    quote:
      'Their design and engineering teams worked like an extension of our company. Exceptional quality.',
  },
  {
    name: 'Sara Jimenez',
    role: 'VP Product, CloudBridge',
    quote:
      'From roadmap to launch, they delivered strategic clarity and top-tier execution at every step.',
  },
]

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com', icon: 'github' },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
  { label: 'X', href: 'https://x.com', icon: 'x' },
]
