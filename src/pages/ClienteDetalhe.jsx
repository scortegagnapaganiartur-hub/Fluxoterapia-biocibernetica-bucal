import { useState } from 'react'
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react'
import ClienteForm from './ClienteForm'
import { dataBR } from '../lib/storage'
import { STATUS, DENTES, ELEMENTOS } from '../data/baseConhecimento'

export default function ClienteDetalhe({ cliente, leituras, onVoltar, onSalvar, onExcluir, onAbrirLeitura, onNovaLeitura }) {
  const [editar, setEditar] = useState(false)
  const ordenadas = [...leituras].sort((a, b) => (a.criado_em < b.criado_em ? 1 : -1))

  function excluir() {
    if (!window.confirm(`Excluir ${cliente.nome} e todas as leituras dessa pessoa? Não dá para desfazer.`)) return
    onExcluir(cliente.id)
  }

  return (
    <div className="page">
      <button className="icon-btn small" onClick={onVoltar} style={{ paddingLeft: 0 }}>
        <ChevronLeft size={18} /> Clientes
      </button>
      <div className="between" style={{ marginTop: 6 }}>
        <div>
          <div className="page-title">{cliente.nome}</div>
          <div className="small muted">
            {[cliente.telefone, cliente.nascimento && `nasc. ${dataBR(cliente.nascimento)}`].filter(Boolean).join(' · ') || 'sem dados de contato'}
          </div>
        </div>
        <button className="btn" onClick={() => setEditar(true)}>Editar</button>
      </div>
      {cliente.observacoes && <div className="card small" style={{ marginTop: 12 }}>{cliente.observacoes}</div>}

      <button className="btn btn-primary btn-full" style={{ marginTop: 14 }} onClick={onNovaLeitura}>
        <Sparkles size={16} /> Nova leitura
      </button>

      <div className="section-title">Histórico</div>
      <div className="stack">
        {ordenadas.length === 0 && <div className="empty small">Nenhuma leitura ainda.</div>}
        {ordenadas.map((l) => {
          const chave = l.roteiro?.dentesChave?.[0]
          return (
            <button key={l.id} className="card between" style={{ width: '100%', textAlign: 'left' }} onClick={() => onAbrirLeitura(l.id)}>
              <div>
                <div style={{ fontWeight: 600 }}>{dataBR(l.criado_em)}</div>
                <div className="small muted">
                  {STATUS[l.status]}
                  {chave && DENTES[chave] ? ` · dente-chave ${chave} (${ELEMENTOS[DENTES[chave].elemento].nome})` : ''}
                  {l.retornos?.length ? ` · ${l.retornos.length} retorno(s)` : ''}
                  {l.evolucoes?.length ? ` · ${l.evolucoes.length} evolução(ões)` : ''}
                </div>
              </div>
              <ChevronRight size={18} className="muted" />
            </button>
          )
        })}
      </div>

      <button className="btn btn-danger btn-full" style={{ marginTop: 24, border: 'none', background: 'none' }} onClick={excluir}>
        Excluir cliente
      </button>

      {editar && (
        <ClienteForm
          inicial={cliente}
          onClose={() => setEditar(false)}
          onSalvar={(c) => { onSalvar(c); setEditar(false) }}
        />
      )}
    </div>
  )
}
