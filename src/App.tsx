import { Header } from '@/components/layout/Header'
import { Hero } from '@/components/sections/Hero'
import { Projects } from '@/components/sections/Projects'
import { TechStack } from '@/components/sections/TechStack'
import { AIEdge } from '@/components/sections/AIEdge'
import { About } from '@/components/sections/About'
import { Certifications } from '@/components/sections/Certifications'
import { Contact } from '@/components/sections/Contact'
import { SmoothScroll } from '@/components/motion/SmoothScroll'
import { Preloader } from '@/components/motion/Preloader'
import { Cursor } from '@/components/motion/Cursor'
import { TravelingMark } from '@/components/motion/TravelingMark'

function App() {
  return (
    <>
      <SmoothScroll />
      <Preloader />
      <Cursor />
      <TravelingMark />
      <Header />

      <main id="conteudo" className="relative z-1">
        <Hero />
        <Projects />
        <TechStack />
        <AIEdge />
        <About />
        <Certifications />
      </main>

      <div className="relative z-1">
        <Contact />
      </div>
    </>
  )
}

export default App
