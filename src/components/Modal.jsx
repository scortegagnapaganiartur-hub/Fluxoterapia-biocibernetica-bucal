import { X } from 'lucide-react'

export default function Modal({ title, onClose, children }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={title}>
        <div className="between" style={{ marginBottom: 12 }}>
          <div className="f-display" style={{ fontWeight: 700, fontSize: 17 }}>{title}</div>
          <button className="icon-btn" onClick={onClose} aria-label="Fechar"><X size={20} /></button>
        </div>
        {children}
      </div>
    </div>
  )
}
