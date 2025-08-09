import { motion } from 'framer-motion'
import { Github, Linkedin, FileDown, Mail } from 'lucide-react'
import { PROFILE } from '../data'

export default function Hero(){
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1100px] h-[1100px] rounded-full blur-3xl opacity-20 bg-gradient-to-br from-brand-500 via-fuchsia-500 to-purple-700"></div>
      </div>
      <div className="container-slim py-24 text-center">
        <motion.h1
          initial={{opacity:0, y: 10}} animate={{opacity:1, y: 0}} transition={{duration:0.6}}
          className="text-5xl md:text-6xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-brand-400 to-fuchsia-300">
          {PROFILE.name}
        </motion.h1>
        <p className="mt-3 text-white/80">{PROFILE.title} • {PROFILE.location}</p>
        <p className="mt-5 max-w-3xl mx-auto text-lg text-white/70">{PROFILE.tagline}</p>
        <div className="mt-7 flex items-center justify-center gap-3 flex-wrap">
          <a href={PROFILE.resume} target="_blank" className="glass rounded-full px-5 py-2 inline-flex items-center gap-2 hover:opacity-90 transition">
            <FileDown size={18}/> Resume
          </a>
          <a href={PROFILE.linkedin} target="_blank" className="glass rounded-full px-5 py-2 inline-flex items-center gap-2 hover:opacity-90 transition">
            <Linkedin size={18}/> LinkedIn
          </a>
          <a href={PROFILE.github} target="_blank" className="glass rounded-full px-5 py-2 inline-flex items-center gap-2 hover:opacity-90 transition">
            <Github size={18}/> GitHub
          </a>
          <a href={`mailto:${PROFILE.email}`} className="glass rounded-full px-5 py-2 inline-flex items-center gap-2 hover:opacity-90 transition">
            <Mail size={18}/> Email
          </a>
        </div>
      </div>
    </section>
  )
}
