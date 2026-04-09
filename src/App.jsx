import React from 'react'

import Hero from './pages/Hero'
import Header from './pages/components/Header'
import About from './pages/About'
import ForWhom from './pages/ForWhom'
import HowItWorks from './pages/HowItWorks'
import Scheduling from './pages/Scheduling'
import FAQ from './pages/FAQ'

function App() {
  return (
    <>
      <Header />

      <Hero />
      <About />
      <ForWhom />
      <HowItWorks />
      <Scheduling />
      <FAQ />

    </>
  )
}

export default App
