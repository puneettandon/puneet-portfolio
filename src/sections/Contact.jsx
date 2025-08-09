import SectionTitle from '../components/SectionTitle'
import { PROFILE } from '../data'

export default function Contact(){
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full blur-3xl opacity-15 bg-gradient-to-tr from-fuchsia-600 via-brand-600 to-purple-700"></div>
      </div>
      <div className="container-slim">
        <SectionTitle kicker="say hello">Contact</SectionTitle>
        <div className="glass rounded-2xl p-8 md:p-12 text-center">
          <p className="text-lg text-white/80">Open to Senior Backend / SDE-III roles • Java, Spring Boot, Kafka, AWS</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a href={`mailto:${PROFILE.email}`} className="chip">📧 {PROFILE.email}</a>
            <a href={`tel:${PROFILE.phone.replace(/\s|\+/g,'')}`} className="chip">📞 {PROFILE.phone}</a>
            <a href={PROFILE.linkedin} target="_blank" className="chip">in/puneet-tandon</a>
            <a href={PROFILE.github} target="_blank" className="chip">github.com/puneettandon</a>
          </div>
        </div>
      </div>
    </section>
  )
}
