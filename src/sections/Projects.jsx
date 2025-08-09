import SectionTitle from '../components/SectionTitle'
import { PROJECTS } from '../data'

export default function Projects(){
  return (
    <section className="container-slim py-16">
      <SectionTitle kicker="selected work">Projects</SectionTitle>
      <div className="grid md:grid-cols-3 gap-6">
        {PROJECTS.map((p, i) => (
          <a key={i} href={p.link || '#'} className="group glass rounded-2xl p-5 hover:-translate-y-1 transition block">
            <div className="h-36 rounded-xl bg-gradient-to-br from-brand-500/30 to-fuchsia-500/20 mb-4"></div>
            <div className="font-semibold">{p.name}</div>
            <div className="text-sm text-white/70 mt-1">{p.summary}</div>
            <div className="mt-3 flex flex-wrap gap-2">{p.stack.map(s => <span key={s} className="chip">{s}</span>)}</div>
          </a>
        ))}
      </div>
    </section>
  )
}
