import { useEffect, useState } from 'react'
import CustomCursor from './components/layout/CustomCursor'
import Footer from './components/layout/Footer'
import LoadingScreen from './components/layout/LoadingScreen'
import Navbar from './components/layout/Navbar'
import ParallaxOrbs from './components/layout/ParallaxOrbs'
import ScrollProgress from './components/layout/ScrollProgress'
import { navLinks, socialLinks } from './data/siteData'
import HomePage from './pages/HomePage'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="relative overflow-x-hidden bg-[#0d1117] text-[#c9d1d9]">
      <LoadingScreen loading={loading} />
      <CustomCursor />
      <ScrollProgress />
      <ParallaxOrbs />
      <div className="noise-overlay" />
      <Navbar links={navLinks} />
      <HomePage />
      <Footer links={socialLinks} navLinks={navLinks} />
    </div>
  )
}

export default App
