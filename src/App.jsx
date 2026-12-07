import { useEffect } from 'react'
import Lenis from 'lenis'
import { HashRouter, Routes, Route } from 'react-router-dom'
import { setLenis } from './lib/lenis'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import ScrollToTop from './components/ScrollToTop/ScrollToTop'
import ScrollReveal from './components/ScrollReveal/ScrollReveal'
import Home from './pages/Home'
import HuskyExpo from './pages/HuskyExpo'
import News from './pages/News'
import Events from './pages/Events'
import Team from './pages/Team'
import Gallery from './pages/Gallery'
import Join from './pages/Join'
import Labs from './pages/Labs'
import Sponsors from './pages/Sponsors'
import TCGMarketplace2026 from './pages/EventPages/TCGMarketPlace2026'
import './App.css'

export default function App() {
  useEffect(() => {
    const loader = document.getElementById('loader')
    if (!loader) return
    loader.classList.add('loader--hidden')
    const tid = setTimeout(() => loader.remove(), 400)
    return () => clearTimeout(tid)
  }, [])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    setLenis(lenis)

    let frameId
    function raf(time) {
      lenis.raf(time)
      frameId = requestAnimationFrame(raf)
    }
    frameId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frameId)
      lenis.destroy()
      setLenis(null)
    }
  }, [])

  return (
    <HashRouter>
      <div className="app-layout">
        <ScrollToTop />
        <ScrollReveal />
        <Navbar />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/huskyexpo" element={<HuskyExpo />} />
            <Route path="/news" element={<News />} />
            <Route path="/events" element={<Events />} />
            <Route path="/team" element={<Team />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/join" element={<Join />} />
            <Route path="/labs" element={<Labs />} />
            <Route path="/sponsors" element={<Sponsors />} />
            <Route path='/events/tcg-marketplace-2026' element={<TCGMarketplace2026/>}/>
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  )
}
