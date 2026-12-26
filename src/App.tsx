import { MotionConfig } from 'framer-motion'
import About from './components/About'
import Background from './components/Background'
import Blog from './components/Blog'
import Contact from './components/Contact'
import CustomCursor from './components/CustomCursor'
import Experience from './components/Experience'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'
import { profile } from './data'

const year = new Date().getFullYear()

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-slate-900"
      >
        Skip to content
      </a>
      <Background />
      <CustomCursor />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Blog />
        <Contact />
      </main>
      <footer className="border-t border-white/5 py-10 text-center text-sm text-slate-500">
        © {year} {profile.name}. Built with React, Tailwind &amp; Framer Motion.
      </footer>
    </MotionConfig>
  )
}
