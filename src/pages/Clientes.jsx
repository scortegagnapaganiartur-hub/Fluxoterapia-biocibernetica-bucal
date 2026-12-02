import { useMemo, useState } from 'react'
import { Plus, Search, Sparkles, ChevronRight, CalendarClock, HardDrive } from 'lucide-react'
import ClienteForm from './ClienteForm'
import { dataBR, hojeISO, addDias, diasEntre, ultimoBackup } from '../lib/storage'
import { STATUS } from '../data/baseConhecimento'

export default function Clientes({ clientes, leituras, onAbrir, onSalvarCliente, onNovaLeitura, onAbrirLeitura, onIrBackup }) {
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

  const hoje = hojeISO()
  const agenda = useMemo(() => {
    const itens = []
    for (const l of leituras) {
      const ult = [...(l.retornos || [])].sort((a, b) => b.numero - a.numero)[0]
      if (!ult?.proxima_dias) continue
      const data = addDias(ult.data, ult.proxima_dias)
      const falta = diasEntre(hoje, data)
      if (falta > 7) continue
      const cli = clientes.find((c) => c.id === l.cliente_id)
      itens.push({ l, data, falta, nome: cli?.nome || l.titulo || 'Leitura de estudo', foco: ult.proximo_foco, numero: ult.numero + 1 })
    }
    return itens.sort((a, b) => a.falta - b.falta)
  }, [leituras, clientes, hoje])

  const ub = ultimoBackup()
  const diasSemBackup = ub ? diasEntre(ub, hoje) : null
  const lembrarBackup = leituras.length > 0 && (diasSemBackup == null || diasSemBackup >= 15)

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

      {lembrarBackup && (
        <button className="card row" style={{ width: '100%', textAlign: 'left', marginTop: 12, background: '#FFF6EC', borderColor: '#F0D9C0' }} onClick={onIrBackup}>
          <HardDrive size={18} color="#8A5223" />
          <span className="small" style={{ color: '#8A5223' }}>
            {diasSemBackup == null ? 'Você ainda não fez nenhum backup.' : `Último backup há ${diasSemBackup} dias.`} Toque para baixar um agora.
          </span>
        </button>
      )}

      {agenda.length > 0 && (
        <div className="card" style={{ marginTop: 12 }}>
          <div className="row" style={{ gap: 6, marginBottom: 8 }}>
            <CalendarClock size={16} color="var(--primary)" />
            <span className="label" style={{ margin: 0 }}>Retornos dos próximos 7 dias</span>
          </div>
          <div className="stack">
            {agenda.map((a) => (
              <button key={a.l.id} className="between" style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', padding: 0 }} onClick={() => onAbrirLeitura(a.l)}>
                <div>
                  <div style={{ fontWeight: 600 }}>{a.nome} <span className="small muted">· {a.numero}ª sessão</span></div>
                  {a.foco && <div className="tiny muted">{a.foco}</div>}
                </div>
                <span className="tag" style={a.falta < 0 ? { background: '#FBEAE8', color: '#9A3B31' } : a.falta === 0 ? { background: '#FFF1E4', color: '#8A5223' } : undefined}>
                  {a.falta < 0 ? `atrasado ${-a.falta}d` : a.falta === 0 ? 'hoje' : `${dataBR(a.data).slice(0, 5)}`}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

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
