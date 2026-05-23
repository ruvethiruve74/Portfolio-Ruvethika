import './App.css'
import { useEffect, useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Hero } from './components/Hero'
import { LoadingScreen } from './components/LoadingScreen'
import { NavBar } from './components/NavBar'
import { Projects } from './components/Projects'
import { Scene3D } from './components/Scene3D'
import { Skills } from './components/Skills'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1300)
    return () => window.clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <main>
      <Scene3D />
      <NavBar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </main>
  )
}

export default App
