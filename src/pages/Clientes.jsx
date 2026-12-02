import { useMemo, useState } from 'react'
import { Plus, Search, Sparkles, ChevronRight } from 'lucide-react'
import ClienteForm from './ClienteForm'
import { dataBR } from '../lib/storage'
import { STATUS } from '../data/baseConhecimento'

export default function Clientes({ clientes, leituras, onAbrir, onSalvarCliente, onNovaLeitura, onAbrirLeitura }) {
  const [busca, setBusca] = useState('')
  const [form, setForm] = useState(false)

  const filtrados = useMemo(() => {
    const t = busca.trim().toLowerCase()
    return [...clientes]
      .filter((c) => !t || c.nome.toLowerCase().includes(t))
      .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))
  }, [clientes, busca])

  const contagem = useMemo(() => {
    const m = {}
    for (const l of leituras) if (l.cliente_id) m[l.cliente_id] = (m[l.cliente_id] || 0) + 1
    return m
  }, [leituras])

  const leiturasLivres = leituras
    .filter((l) => !l.cliente_id)
    .sort((a, b) => (a.atualizado_em < b.atualizado_em ? 1 : -1))

  return (
    <div className="page">
      <div className="between">
        <div>
          <div className="page-title">Clientes</div>
          <div className="small muted">Leituras de biocibernética bucal</div>
        </div>
        <button className="btn btn-primary" onClick={() => setForm(true)}><Plus size={16} /> Cliente</button>
      </div>

      <button className="btn btn-soft btn-full" style={{ marginTop: 14 }} onClick={onNovaLeitura}>
        <Sparkles size={16} /> Nova leitura
      </button>

      <div className="row" style={{ marginTop: 14, position: 'relative' }}>
        <Search size={16} className="muted" style={{ position: 'absolute', left: 12 }} />
        <input
          className="input"
          style={{ paddingLeft: 36 }}
          placeholder="Buscar cliente"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </div>

      <div className="stack" style={{ marginTop: 12 }}>
        {filtrados.length === 0 && (
          <div className="empty small">
            {clientes.length === 0 ? 'Nenhum cliente ainda. Toque em "+ Cliente" para começar.' : 'Nenhum cliente com esse nome.'}
          </div>
        )}
        {filtrados.map((c) => (
          <button key={c.id} className="card between" style={{ width: '100%', textAlign: 'left' }} onClick={() => onAbrir(c.id)}>
            <div>
              <div style={{ fontWeight: 600 }}>{c.nome}</div>
              <div className="small muted">
                {contagem[c.id] ? `${contagem[c.id]} leitura${contagem[c.id] > 1 ? 's' : ''}` : 'sem leituras'}
              </div>
            </div>
            <ChevronRight size={18} className="muted" />
          </button>
        ))}
      </div>

      {leiturasLivres.length > 0 && (
        <>
          <div className="section-title">Leituras de estudo (sem cliente)</div>
          <div className="stack">
            {leiturasLivres.map((l) => (
              <button key={l.id} className="card between" style={{ width: '100%', textAlign: 'left' }} onClick={() => onAbrirLeitura(l)}>
                <div>
                  <div style={{ fontWeight: 600 }}>{l.titulo || 'Leitura de estudo'}</div>
                  <div className="small muted">{dataBR(l.criado_em)} · {STATUS[l.status]}</div>
                </div>
                <ChevronRight size={18} className="muted" />
              </button>
            ))}
          </div>
        </>
      )}

      {form && (
        <ClienteForm
          onClose={() => setForm(false)}
          onSalvar={(c) => { onSalvarCliente(c); setForm(false) }}
        />
      )}
    </div>
  )
}
