// Keep JSX types for the archived SpiralGalaxy without loading Fiber at runtime.
import type {} from '@react-three/fiber'
import React from 'react'
import { DigitalCapabilities } from './components/DigitalCapabilities'
import { Footer } from './components/Footer'
import { Contact } from './components/Contact'
import { FAQ } from './components/FAQ'
import { Process } from './components/Process'
import { About } from './components/About'
import { Services } from './components/Services'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { CosmicSections } from './components/CosmicSections'

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Navbar />

      <main>
        <Hero />
        <CosmicSections>
          <DigitalCapabilities />
          <Services />
          <About />
          <Process />
          <FAQ />
          <Contact />
        </CosmicSections>
      </main>
      <Footer />
    </div>
  )
}
