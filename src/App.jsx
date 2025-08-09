import Hero from './sections/Hero'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Contact from './sections/Contact'
import Articles from './sections/Articles'
import { PROFILE } from './data'

export default function App(){
  return (
    <div className="font-display">
      <nav className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/5 border-b border-white/10">
        <div className="container-slim py-3 flex items-center justify-between">
          <a href="#" className="font-bold">PT</a>
          <div className="flex gap-6 text-sm text-white/70">
            <a href="#skills" onClick={(e)=>{e.preventDefault(); document.getElementById('skills').scrollIntoView({behavior:'smooth'})}}>Skills</a>
            <a href="#experience" onClick={(e)=>{e.preventDefault(); document.getElementById('experience').scrollIntoView({behavior:'smooth'})}}>Experience</a>
            <a href="#projects" onClick={(e)=>{e.preventDefault(); document.getElementById('projects').scrollIntoView({behavior:'smooth'})}}>Projects</a>
            <a href="#contact" onClick={(e)=>{e.preventDefault(); document.getElementById('contact').scrollIntoView({behavior:'smooth'})}}>Contact</a>
          </div>
          <a href={PROFILE.resume} className="chip">Resume</a>
        </div>
      </nav>
      <Hero/>
      <div id="skills"><Skills/></div>
      <div id="experience"><Experience/></div>
      <div id="projects"><Projects/></div>
        <div id="articles"><Articles/></div>
      <div id="contact"><Contact/></div>
      <footer className="py-8 text-center text-xs text-white/50">© {new Date().getFullYear()} {PROFILE.name}</footer>
    </div>
  )
}
