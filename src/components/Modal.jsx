import React from 'react'

export default function Modal({open, onClose, children}){
  if(!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose}></div>
      <div className="relative glass max-w-3xl w-[92%] rounded-2xl p-6 max-h-[80vh] overflow-auto">
        <button onClick={onClose} className="absolute top-3 right-3 text-white/70 hover:text-white">✕</button>
        {children}
      </div>
    </div>
  )
}
