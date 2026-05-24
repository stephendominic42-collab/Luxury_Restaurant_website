import Navigation from '@/components/navigation'
import Hero from '@/components/hero'
import About from '@/components/about'
import Experience from '@/components/experience'
import Gallery from '@/components/gallery'
import Menu from '@/components/menu'
import Testimonials from '@/components/testimonials'
import Reservation from '@/components/reservation'
import Footer from '@/components/footer'
import Chatbot from '@/components/chatbot'
import StickyReservation from '@/components/sticky-reservation'
import LoadingScreen from '@/components/loading-screen'

export default function Home() {
  return (
    <main className="relative">
      {/* Premium loading screen */}
      <LoadingScreen />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Hero Section */}
      <Hero />
      
      {/* About Section */}
      <About />
      
      {/* Signature Experience Section */}
      <Experience />
      
      {/* Gallery Section */}
      <Gallery />
      
      {/* Menu Preview Section */}
      <Menu />
      
      {/* Testimonials Section */}
      <Testimonials />
      
      {/* Reservation Section */}
      <Reservation />
      
      {/* Footer */}
      <Footer />
      
      {/* AI Chatbot */}
      <Chatbot />
      
      {/* Sticky Mobile Reservation Button */}
      <StickyReservation />
    </main>
  )
}
