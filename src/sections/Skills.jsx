import Badge from '../components/Badge'
import SectionTitle from '../components/SectionTitle'
import { SKILLS } from '../data'

export default function Skills(){
  return (
    <section className="container-slim py-16">
      <SectionTitle kicker="toolbox">Skills</SectionTitle>
      <div className="flex flex-wrap gap-3 justify-center">
        {SKILLS.map(s => <Badge key={s}>{s}</Badge>)}
      </div>
    </section>
  )
}
