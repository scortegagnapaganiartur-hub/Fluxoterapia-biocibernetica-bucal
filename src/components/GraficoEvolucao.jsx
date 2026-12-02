import { useState } from 'react'
import { INDICES } from '../data/retornos'
import { dataBR } from '../lib/storage'

// Gráfico de linhas 0–10 por sessão. Toque numa sessão para ver os valores.
export default function GraficoEvolucao({ sessoes }) {
  const [sel, setSel] = useState(null)
  if (!sessoes.length) return null

  const W = 340
  const H = 190
  const m = { t: 12, r: 14, b: 26, l: 26 }
  const iw = W - m.l - m.r
  const ih = H - m.t - m.b
  const n = sessoes.length
  const x = (i) => m.l + (n === 1 ? iw / 2 : (i / (n - 1)) * iw)
  const y = (v) => m.t + ih - (v / 10) * ih
  const ativo = sel ?? n - 1

  return (
    <div>
      <div className="row wrap" style={{ gap: 12, marginBottom: 6 }}>
        {INDICES.map((s) => (
          <span key={s.chave} className="tiny row" style={{ gap: 5, color: 'var(--ink)' }}>
            <svg width="16" height="8" aria-hidden="true"><line x1="0" y1="4" x2="16" y2="4" stroke={s.cor} strokeWidth="2" /><circle cx="8" cy="4" r="3" fill={s.cor} /></svg>
            {s.curto}
          </span>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Evolução das notas de 0 a 10 por sessão" className="grafico-evolucao" style={{ display: 'block', touchAction: 'manipulation' }}>
        {[0, 5, 10].map((v) => (
          <g key={v}>
            <line x1={m.l} x2={W - m.r} y1={y(v)} y2={y(v)} stroke="#E2DCEB" strokeWidth="1" />
            <text x={m.l - 6} y={y(v) + 3.5} textAnchor="end" fontSize="10" fill="#6B6380" fontFamily="IBM Plex Mono, monospace">{v}</text>
          </g>
        ))}
        <line x1={x(ativo)} x2={x(ativo)} y1={m.t} y2={m.t + ih} stroke="#C9C2D6" strokeWidth="1" strokeDasharray="3 3" />
        {INDICES.map((s) => {
          const pts = sessoes.map((r, i) => (r[s.chave] == null ? null : [x(i), y(r[s.chave])])).filter(Boolean)
          return (
            <g key={s.chave}>
              {pts.length > 1 && (
                <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={s.cor} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
              )}
              {pts.map(([px, py], i) => (
                <circle key={i} cx={px} cy={py} r="4.5" fill={s.cor} stroke="#fff" strokeWidth="2" />
              ))}
            </g>
          )
        })}
        {sessoes.map((r, i) => (
          <g key={r.id}>
            <text x={x(i)} y={H - 8} textAnchor="middle" fontSize="10" fill={i === ativo ? '#2A2140' : '#6B6380'} fontWeight={i === ativo ? 700 : 400} fontFamily="IBM Plex Mono, monospace">
              {r.numero}ª
            </text>
            <rect
              x={x(i) - (n === 1 ? iw / 2 : iw / (n - 1) / 2)}
              width={n === 1 ? iw : iw / (n - 1)}
              y={0}
              height={H}
              fill="transparent"
              onClick={() => setSel(i)}
              onMouseEnter={() => setSel(i)}
              onMouseLeave={() => setSel(null)}
              style={{ cursor: 'pointer' }}
            />
          </g>
        ))}
      </svg>
      <div className="small no-print" style={{ background: '#F7F5FA', borderRadius: 10, padding: '6px 10px', marginTop: 4 }}>
        <b>{sessoes[ativo].numero}ª sessão</b> <span className="muted">· {dataBR(sessoes[ativo].data)}</span>
        <div className="row wrap" style={{ gap: 12, marginTop: 2 }}>
          {INDICES.map((s) => (
            <span key={s.chave}>
              <i style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 2, background: s.cor, marginRight: 4 }} />
              {s.curto}: <b className="f-mono">{sessoes[ativo][s.chave] ?? '—'}</b>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
