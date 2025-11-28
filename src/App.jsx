import { useState, useEffect } from 'react'
import Hero from './components/hero'
import About from './components/about'
import Education from './components/education'
import Skills from './components/skills'
import Projects from './components/projects'
import Contact from './components/contact'
import Footer from './components/footer'
import ThemeToggle from './components/ThemeToggle'

export default function App() {
  // default to dark, persist choice
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')

  useEffect(() => {
    // store choice
    localStorage.setItem('theme', theme)
    // add/remove standard 'dark' class on <html> so Tailwind dark: utilities work
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  // top-level uses conditional Tailwind classes so utilities reflect theme
  const pageClasses = theme === 'dark'
    ? 'min-h-screen bg-slate-900 text-slate-100 transition-colors'
    : 'min-h-screen bg-white text-slate-900 transition-colors'

  return (
    <div className={pageClasses}>
      <header className="sticky top-0 z-40 bg-slate-900/60 dark:bg-white/10 backdrop-blur border-b border-slate-800 dark:border-slate-200/5">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <div className="text-lg font-bold">Mamasairam Mukku</div>

          {/* Nav + Social + Theme */}
          <div className="flex items-center gap-4">

            {/* Navigation */}
            <nav className="hidden sm:flex gap-4 text-sm">
              <a href="#home" className="hover:underline">Home</a>
              <a href="#about" className="hover:underline">About</a>
              <a href="#education" className="hover:underline">Education</a>
              <a href="#skills" className="hover:underline">Skills</a>
              <a href="#projects" className="hover:underline">Projects</a>
              <a href="#contact" className="hover:underline">Contact</a>
            </nav>

            {/* Social Links */}
            <div className="hidden sm:flex items-center gap-3 ml-2">
              <a
                href="https://www.linkedin.com/in/sairam-mukku-a72b25388"
                target="_blank"
                rel="noreferrer"
                className="text-indigo-400 hover:underline"
              >
                LinkedIn
              </a>

              <a
                href="https://github.com/mamasairamreactdev/sairamreactportfolio2025"
                target="_blank"
                rel="noreferrer"
                className="text-indigo-400 hover:underline"
              >
                GitHub
              </a>
            </div>

            {/* Theme Toggle */}
            <ThemeToggle theme={theme} setTheme={setTheme} />
          </div>
        </div>
      </header>

      {/* Main Sections */}
      <main className="max-w-4xl mx-auto px-4 py-10 space-y-20">
        <section id="home"><Hero /></section>
        <section id="about"><About /></section>
        <section id="education"><Education /></section>
        <section id="skills"><Skills /></section>
        <section id="projects"><Projects /></section>
        <section id="contact"><Contact /></section>
      </main>

      <Footer />
    </div>
  )
}
