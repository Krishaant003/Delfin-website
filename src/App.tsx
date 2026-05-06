import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Problem from './components/Problem'
import MeetDelfin from './components/MeetDelfin'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import PrivacyCallout from './components/PrivacyCallout'
import Roadmap from './components/Roadmap'
import B2B from './components/B2B'
import Footer from './components/Footer'

function App() {
  useEffect(() => {
    document.documentElement.classList.add('js-loaded')

    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Problem />
        <MeetDelfin />
        <Features />
        <HowItWorks />
        <PrivacyCallout />
        <Roadmap />
        <B2B />
      </main>
      <Footer />
    </>
  )
}

export default App
