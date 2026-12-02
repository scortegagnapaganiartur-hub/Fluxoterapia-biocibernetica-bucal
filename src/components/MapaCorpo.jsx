import { useState } from 'react'
import { RAIOS } from '../data/baseConhecimento'

export const CHAKRAS = [
  { id: 'coronario', nome: 'Coronário', y: 30, cor: '#8E6CC0', tema: 'Conexão espiritual, sabedoria, propósito.' },
  { id: 'frontal', nome: 'Frontal', y: 52, cor: '#3F51A3', tema: 'Intuição, clareza, visão interior.' },
  { id: 'laringeo', nome: 'Laríngeo', y: 96, cor: '#2F7FC1', tema: 'Expressão, verdade, comunicação, limites.' },
  { id: 'cardiaco', nome: 'Cardíaco', y: 140, cor: '#3F9A5B', tema: 'Amor, perdão, vínculos.' },
  { id: 'plexo', nome: 'Plexo Solar', y: 178, cor: '#D9A520', tema: 'Poder pessoal, emoções, digestão da vida.' },
  { id: 'sacral', nome: 'Sacral (Sede da Alma)', y: 212, cor: '#E07B2E', tema: 'Criatividade, prazer, transmutação.' },
  { id: 'basico', nome: 'Básico', y: 240, cor: '#C0392B', tema: 'Segurança, enraizamento, sobrevivência.' },
]

// Chakra de cada Raio (pelo nome do chakra em RAIOS)
export function chakraDoRaio(n) {
  const nome = (RAIOS[n]?.chakra || '').toLowerCase()
  if (nome.includes('coron')) return 'coronario'
  if (nome.includes('frontal')) return 'frontal'
  if (nome.includes('lar')) return 'laringeo'
  if (nome.includes('card')) return 'cardiaco'
  if (nome.includes('plexo')) return 'plexo'
  if (nome.includes('sacral') || nome.includes('alma')) return 'sacral'
  if (nome.includes('básico') || nome.includes('basico')) return 'basico'
  return null
}

// raios: [{ papel, raio }] — destaca os chakras-alvo do roteiro
export default function MapaCorpo({ raios = [] }) {
  const alvos = Object.fromEntries(raios.map((r) => [chakraDoRaio(r.raio), r]).filter(([k]) => k))
  const [sel, setSel] = useState(Object.keys(alvos)[0] || 'cardiaco')
  const atual = CHAKRAS.find((c) => c.id === sel)
  const raioDoSel = alvos[sel]

  return (
    <div className="row" style={{ alignItems: 'flex-start', gap: 12 }}>
      <svg viewBox="0 0 120 300" width="120" style={{ flexShrink: 0 }} role="img" aria-label="Mapa do corpo com os chakras">
        <g fill="#EDE8F4" stroke="#CFC5DE" strokeWidth="1.2">
          <circle cx="60" cy="42" r="22" />
          <rect x="53" y="62" width="14" height="14" rx="4" />
          <path d="M34 78 Q60 70 86 78 L92 150 Q90 200 82 222 L38 222 Q30 200 28 150 Z" />
          <path d="M34 80 L18 150 L14 196 L22 197 L30 152 L40 100" />
          <path d="M86 80 L102 150 L106 196 L98 197 L90 152 L80 100" />
          <path d="M40 220 L36 292 L52 292 L58 228" />
          <path d="M80 220 L84 292 L68 292 L62 228" />
        </g>
        <line x1="60" y1="24" x2="60" y2="246" stroke="#D8CCEA" strokeWidth="1" strokeDasharray="2 3" />
        {CHAKRAS.map((c) => {
          const alvo = Boolean(alvos[c.id])
          return (
            <g key={c.id} onClick={() => setSel(c.id)} style={{ cursor: 'pointer' }}>
              {alvo && <circle cx="60" cy={c.y} r="13" fill={c.cor} opacity="0.22" />}
              <circle cx="60" cy={c.y} r={alvo ? 8 : 6} fill={c.cor} stroke="#fff" strokeWidth="2" />
              {sel === c.id && <circle cx="60" cy={c.y} r="11" fill="none" stroke="#2A2140" strokeWidth="1.5" />}
              <rect x="40" y={c.y - 10} width="40" height="20" fill="transparent" />
            </g>
          )
        })}
      </svg>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="stack" style={{ marginBottom: 10 }}>
          {CHAKRAS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSel(c.id)}
              className="small"
              style={{
                display: 'flex', alignItems: 'center', gap: 6, width: '100%', textAlign: 'left', marginTop: 0,
                background: sel === c.id ? '#F3EEFA' : 'none', border: 'none', borderRadius: 8, padding: '3px 6px',
                fontWeight: alvos[c.id] ? 700 : 400,
              }}
            >
              <i style={{ width: 9, height: 9, borderRadius: '50%', background: c.cor, display: 'inline-block' }} />
              {c.nome}{alvos[c.id] ? ` · ${alvos[c.id].papel}` : ''}
            </button>
          ))}
        </div>
        <div className="small" style={{ background: '#F7F5FA', borderRadius: 10, padding: 8 }}>
          <b>{atual.nome}</b>: {atual.tema}
          {raioDoSel && <div style={{ marginTop: 4 }}>Alvo do {RAIOS[raioDoSel.raio].nome} ({raioDoSel.papel.toLowerCase()}).</div>}
        </div>
      </div>
    </div>
  )
}
