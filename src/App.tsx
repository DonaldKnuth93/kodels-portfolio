import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Philosophy from './components/Philosophy'
import Metrics from './components/Metrics'
import Services from './components/Services'
import Innovation from './components/Innovation'
import Experience from './components/Experience'
import Strengths from './components/Strengths'
import ForWhom from './components/ForWhom'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-warm-50 text-warm-900">
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Philosophy />
      <Metrics />
      <Services />
      <Innovation />
      <Experience />
      <Strengths />
      <ForWhom />
      <Footer />
    </div>
  )
}
