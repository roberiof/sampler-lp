import MobileWarning from './components/MobileWarning'
import Hero from './components/sections/Hero'
import WhatIsSampler from './components/sections/WhatIsSampler'
import SoundOf90s from './components/sections/SoundOf90s'
import HowBeatsMade from './components/sections/HowBeatsMade'
import InsideMachine from './components/sections/InsideMachine'
import Producers from './components/sections/Producers'
import Legacy from './components/sections/Legacy'
import Footer from './components/sections/Footer'
import { LenisProvider } from './context/LenisContext'

export default function App() {
  return (
    <LenisProvider>
      <MobileWarning />
      <div className="scanlines" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <main>
        <Hero />
        <WhatIsSampler />
        <SoundOf90s />
        <HowBeatsMade />
        <InsideMachine />
        <Producers />
        <Legacy />
        <Footer />
      </main>
    </LenisProvider>
  )
}
