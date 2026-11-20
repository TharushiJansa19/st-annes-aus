import { Phone } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import HowItWorks from './components/HowItWorks'
import Founder from './components/Founder'
import Reviews from './components/Reviews'
import Book from './components/Book'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { business } from './data'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <HowItWorks />
        <Founder />
        <Reviews />
        <Book />
        <Contact />
      </main>
      <Footer />
      <a href={business.phoneHref} aria-label="Call us" className="fixed bottom-5 left-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-leaf text-white shadow-xl animate-pulse-ring transition hover:scale-110">
        <Phone size={24} />
      </a>
    </>
  )
}
