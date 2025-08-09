export default function SectionTitle({children, kicker}){
  return (
    <div className="text-center mb-10">
      {kicker && <div className="text-xs uppercase tracking-widest text-white/60">{kicker}</div>}
      <h2 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-brand-400 to-fuchsia-400 bg-clip-text text-transparent">
        {children}
      </h2>
    </div>
  )
}
