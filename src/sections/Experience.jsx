import SectionTitle from '../components/SectionTitle'
import { EXPERIENCE } from '../data'
import { motion } from 'framer-motion'

export default function Experience(){
  return (
    <section className="container-slim py-16">
      <SectionTitle kicker="track record">Experience</SectionTitle>
      <div className="relative">
        <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-white/10"></div>
        <div className="space-y-10">
          {EXPERIENCE.map((job, i) => (
            <motion.div key={i} initial={{opacity:0, y: 10}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{duration:0.4, delay:i*0.05}} className="grid md:grid-cols-2 gap-6">
              <div className={`md:pr-8 text-right ${i%2!==0 ? 'md:order-2 md:text-left md:pl-8 md:pr-0' : ''}`}>
                <div className="text-brand-300 font-semibold">{job.period}</div>
                <div className="text-xl font-bold">{job.role} @ {job.company}</div>
              </div>
              <div className={`${i%2!==0 ? 'md:order-1' : ''}`}>
                <ul className="space-y-2 text-white/80 list-disc pl-4">
                  {job.bullets.map((b, idx) => <li key={idx}>{b}</li>)}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
