import React from 'react'

import useScrollReveal from './hooks/useScrollReveal'

import Header from './pages/components/Header'
import Footer from './pages/components/Footer'

import Hero from './pages/Hero'
import About from './pages/About'
import ForWhom from './pages/ForWhom'
import HowItWorks from './pages/HowItWorks'
import Scheduling from './pages/Scheduling'
import FAQ from './pages/FAQ'

function App() {
  useScrollReveal()

  return (
    <>
      <Header />

      <main className="page-shell">
        <Hero />
        <About />
        <ForWhom />
        <HowItWorks />
        <Scheduling />
        <FAQ />

        <Footer />
      </main>
    </>
  )
}

export default App
