import { DENTES, ELEMENTOS, QUADRANTES, CONDICOES } from '../data/baseConhecimento'

export default function FichaDente({ numero, condicao, notas, compacta = false, acoes }) {
  const d = DENTES[numero]
  if (!d) return null
  const el = ELEMENTOS[d.elemento]
  const q = QUADRANTES[d.quadrante]
  const c = condicao ? CONDICOES[condicao] : null
  return (
    <div className="card" style={{ borderLeft: `5px solid ${el.cor}` }}>
      <div className="between">
        <div>
          <span className="f-mono" style={{ fontWeight: 700, fontSize: 16 }}>{numero}</span>{' '}
          <span className="small muted">{d.nome}</span>
        </div>
        {acoes}
      </div>
      <div className="row wrap" style={{ margin: '6px 0' }}>
        <span className="tag" style={{ background: el.cor, color: '#fff' }}>{el.nome}</span>
        <span className="tag">{q.id} · {q.polaridade}</span>
        {c && <span className="tag" style={{ background: '#FFF1E4', color: '#8A5223' }}>{c.label}</span>}
      </div>
      <div className="small"><b>Meridianos:</b> {d.meridianos.join(' · ')}</div>
      <div className="small"><b>Vértebras:</b> {d.vertebras}</div>
      {!compacta && <div className="small"><b>Órgãos e estruturas:</b> {d.estruturas}</div>}
      <div className="small" style={{ marginTop: 6 }}><b>Tema emocional:</b> {d.tema}</div>
      {!compacta && d.temaElemento && (
        <div className="small muted" style={{ marginTop: 4 }}><b>Tema do Elemento {el.nome}:</b> {d.temaElemento}</div>
      )}
      {d.detalhe && <div className="small muted" style={{ marginTop: 4 }}>{d.detalhe}</div>}
      {c && (
        <div className="small" style={{ marginTop: 6, background: '#FBF7F2', borderRadius: 10, padding: 8 }}>
          <b>{c.dinamica}:</b> {c.leitura}. <span className="muted">{c.estrategia}</span>
        </div>
      )}
      {notas && <div className="small muted" style={{ marginTop: 6 }}>Obs.: {notas}</div>}
    </div>
  )
}
