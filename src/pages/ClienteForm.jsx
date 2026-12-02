import { useState } from 'react'
import Modal from '../components/Modal'
import { novoId } from '../lib/storage'

export default function ClienteForm({ inicial, onClose, onSalvar }) {
  const [nome, setNome] = useState(inicial?.nome || '')
  const [telefone, setTelefone] = useState(inicial?.telefone || '')
  const [nascimento, setNascimento] = useState(inicial?.nascimento || '')
  const [observacoes, setObservacoes] = useState(inicial?.observacoes || '')

  function enviar(e) {
    e.preventDefault()
    if (!nome.trim()) return
    onSalvar({
      ...(inicial || {}),
      id: inicial?.id || novoId(),
      criado_em: inicial?.criado_em || new Date().toISOString(),
      nome: nome.trim(),
      telefone: telefone.trim(),
      nascimento,
      observacoes: observacoes.trim(),
    })
  }

  return (
    <Modal title={inicial ? 'Editar cliente' : 'Novo cliente'} onClose={onClose}>
      <form onSubmit={enviar}>
        <div className="field">
          <label className="label" htmlFor="c-nome">Nome</label>
          <input id="c-nome" className="input" value={nome} onChange={(e) => setNome(e.target.value)} required autoFocus />
        </div>
        <div className="field">
          <label className="label" htmlFor="c-tel">Telefone</label>
          <input id="c-tel" className="input" value={telefone} onChange={(e) => setTelefone(e.target.value)} inputMode="tel" />
        </div>
        <div className="field">
          <label className="label" htmlFor="c-nasc">Data de nascimento</label>
          <input id="c-nasc" type="date" className="input" value={nascimento} onChange={(e) => setNascimento(e.target.value)} />
        </div>
        <div className="field">
          <label className="label" htmlFor="c-obs">Observações</label>
          <textarea id="c-obs" className="input" value={observacoes} onChange={(e) => setObservacoes(e.target.value)} style={{ minHeight: 60 }} />
        </div>
        <button type="submit" className="btn btn-primary btn-full">Salvar cliente</button>
      </form>
    </Modal>
  )
}
