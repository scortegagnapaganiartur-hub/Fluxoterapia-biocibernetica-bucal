import { useState } from 'react'
import Odontograma from '../components/Odontograma'
import FichaDente from '../components/FichaDente'
import { QUADRANTES, ELEMENTOS, CONDICOES, RAIOS, DENTES, ALERTA_GESTANTES } from '../data/baseConhecimento'

const SECOES = [
  ['mapa', 'Mapa'],
  ['elementos', 'Elementos'],
  ['quadrantes', 'Quadrantes'],
  ['dinamicas', 'Dinâmicas'],
  ['raios', 'Raios'],
]

export default function Estudo() {
  const [secao, setSecao] = useState('mapa')
  const [dente, setDente] = useState(11)

  return (
    <div className="page">
      <div className="page-title">Estudo</div>
      <div className="small muted">Correspondências da biocibernética bucal, MTC e Sete Raios</div>

      <div className="row" style={{ gap: 6, margin: '14px 0', overflowX: 'auto', paddingBottom: 4 }}>
        {SECOES.map(([k, t]) => (
          <button key={k} className={`chip${secao === k ? ' on' : ''}`} style={{ flexShrink: 0 }} onClick={() => setSecao(k)}>{t}</button>
        ))}
      </div>

      {secao === 'mapa' && (
        <div className="grid-leitura">
          <div className="card">
            <Odontograma selecionado={dente} onSelect={setDente} />
          </div>
          <div className="stack">
            <FichaDente numero={dente} />
            <div className="card">
              <div className="label">Perguntas sugeridas</div>
              <ul className="small" style={{ margin: 0, paddingLeft: 18 }}>
                {DENTES[dente].perguntas.map((p) => <li key={p} style={{ marginBottom: 4 }}>{p}</li>)}
              </ul>
            </div>
          </div>
        </div>
      )}

      {secao === 'elementos' && (
        <div className="stack">
          {Object.values(ELEMENTOS).map((e) => (
            <div key={e.nome} className="card" style={{ borderLeft: `5px solid ${e.cor}` }}>
              <div className="f-display" style={{ fontWeight: 700, fontSize: 16 }}>{e.nome} <span className="small muted">· {e.orgaos}</span></div>
              <div className="small"><b>Dentes:</b> {Object.values(DENTES).filter((d) => ELEMENTOS[d.elemento] === e).map((d) => d.numero).join(', ')}</div>
              <div className="small"><b>Vértebras:</b> {e.vertebras}</div>
              <div className="small"><b>Estruturas:</b> {e.estruturas}</div>
              <div className="small" style={{ marginTop: 6 }}><b>Tema:</b> {e.tema}</div>
              <div className="small" style={{ marginTop: 6 }}><b>Trajeto:</b> {e.trajeto}</div>
              <div className="small"><b>Pontos:</b> {e.pontos.join('; ')}</div>
            </div>
          ))}
          <div className="small muted">⚠ {ALERTA_GESTANTES}</div>
        </div>
      )}

      {secao === 'quadrantes' && (
        <div className="stack">
          {Object.values(QUADRANTES).map((q) => (
            <div key={q.id} className="card">
              <div className="between">
                <div className="f-display" style={{ fontWeight: 700, fontSize: 16 }}>{q.id} · {q.nome}</div>
                <span className="tag">{q.polaridade}</span>
              </div>
              <div className="small muted f-mono">{q.faixa}</div>
              <div className="small" style={{ marginTop: 6 }}>{q.tema}</div>
            </div>
          ))}
        </div>
      )}

      {secao === 'dinamicas' && (
        <div className="stack">
          {Object.values(CONDICOES).map((c) => (
            <div key={c.label} className="card">
              <div style={{ fontWeight: 700 }}>{c.label}</div>
              <div className="small"><b>{c.dinamica}:</b> {c.leitura}.</div>
              <div className="small" style={{ marginTop: 4 }}><b>Estratégia:</b> {c.estrategia}</div>
              <div className="small"><b>Respiração:</b> {c.respiracao}</div>
            </div>
          ))}
        </div>
      )}

      {secao === 'raios' && (
        <div className="stack">
          {Object.values(RAIOS).map((r) => (
            <div key={r.numero} className="raio-card" style={{ background: r.cor }}>
              <div className="f-display" style={{ fontWeight: 700, fontSize: 16 }}>{r.nome}</div>
              <div className="small">{r.mestre} · {r.arcanjo} · Chakra {r.chakra}</div>
              <div className="small" style={{ marginTop: 4 }}>{r.foco}</div>
              <div className="small" style={{ marginTop: 6, fontStyle: 'italic', opacity: 0.9 }}>{r.visualizacao}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
