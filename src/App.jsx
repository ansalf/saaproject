import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Manifesto from './components/Manifesto'
import Services from './components/Services'
import CalloutBanner from './components/CalloutBanner'
import SelectedWork from './components/SelectedWork'
import Recognition from './components/Recognition'
import Research from './components/Research'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'

export default function App() {
  return (
    <div className="relative overflow-x-hidden">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Manifesto />
        <Services />
        <CalloutBanner />
        <SelectedWork />
        <Recognition />
        <Research />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
