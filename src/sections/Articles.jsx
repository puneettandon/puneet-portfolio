import { useState } from 'react'
import SectionTitle from '../components/SectionTitle'
import Modal from '../components/Modal'
import ReactMarkdown from 'react-markdown'
import { ARTICLES } from '../data'

export default function Articles(){
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(null)

  return (
    <section className="container-slim py-16">
      <SectionTitle kicker="writing">Articles</SectionTitle>
      <div className="grid md:grid-cols-2 gap-6">
        {ARTICLES.map(a => (
          <div key={a.slug} className="glass rounded-2xl p-5">
            <div className="text-sm text-white/60">{a.date}</div>
            <div className="text-xl font-semibold mt-1">{a.title}</div>
            <p className="text-white/70 mt-2">{a.summary}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {a.tags.map(t => <span key={t} className="chip">{t}</span>)}
            </div>
            <button className="mt-4 chip" onClick={()=>{setActive(a); setOpen(true)}}>Read</button>
          </div>
        ))}
      </div>

      <Modal open={open} onClose={()=>setOpen(false)}>
        {active && (
          <article className="prose prose-invert max-w-none">
            <h2 className="text-2xl font-bold mb-2">{active.title}</h2>
            <div className="text-sm text-white/60 mb-4">{active.date}</div>
            <ReactMarkdown>{active.content}</ReactMarkdown>
          </article>
        )}
      </Modal>
    </section>
  )
}
