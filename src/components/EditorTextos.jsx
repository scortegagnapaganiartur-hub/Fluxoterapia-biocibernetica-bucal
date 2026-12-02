import { useState } from 'react'
import Modal from './Modal'

// campos: [{ chave, label, lista?: boolean }]
// Listas são editadas uma linha por item.
export default function EditorTextos({ titulo, campos, valores, editado, onSalvar, onRestaurar, onClose }) {
  const [v, setV] = useState(() => Object.fromEntries(
    campos.map((c) => [c.chave, c.lista ? (valores[c.chave] || []).join('\n') : valores[c.chave] || '']),
  ))

  function salvar() {
    const out = {}
    for (const c of campos) {
      out[c.chave] = c.lista
        ? v[c.chave].split('\n').map((t) => t.trim()).filter(Boolean)
        : v[c.chave].trim()
    }
    onSalvar(out)
  }

  return (
    <Modal title={titulo} onClose={onClose}>
      {campos.map((c) => (
        <div className="field" key={c.chave}>
          <label className="label" htmlFor={`ed-${c.chave}`}>{c.label}{c.lista ? ' (um item por linha)' : ''}</label>
          <textarea
            id={`ed-${c.chave}`}
            className="input"
            style={{ minHeight: c.lista ? 110 : 80 }}
            value={v[c.chave]}
            onChange={(e) => setV((a) => ({ ...a, [c.chave]: e.target.value }))}
          />
        </div>
      ))}
      <button className="btn btn-primary btn-full" onClick={salvar}>Salvar meu texto</button>
      {editado && (
        <button className="btn btn-full" style={{ marginTop: 8 }} onClick={() => { if (window.confirm('Voltar ao texto original e descartar a sua versão?')) onRestaurar() }}>
          Restaurar o texto original
        </button>
      )}
      <div className="tiny muted" style={{ marginTop: 8 }}>A sua versão passa a valer em todo o app (leituras novas, Estudo e PDF) e entra no backup.</div>
    </Modal>
  )
}
