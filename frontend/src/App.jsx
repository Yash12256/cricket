import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Predictor from './components/Predictor'
import HowItWorks from './components/HowItWorks'
import StatsSection from './components/StatsSection'
import Footer from './components/Footer'
import './index.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  return (
    <div className="app">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main>
        <section id="home">   <Hero setActiveSection={setActiveSection} /></section>
        <section id="predict"><Predictor /></section>
        <section id="how">    <HowItWorks /></section>
        <section id="stats">  <StatsSection /></section>
      </main>
      <Footer />
    </div>
  )
}

export default App
