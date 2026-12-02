import { RAIOS } from '../data/baseConhecimento'
import { RAIO_NASCIMENTO, calcularRaioNascimento } from '../data/raioNascimento'

function Bloco({ titulo, cor, fundo, itens }) {
  return (
    <div style={{ background: fundo, borderRadius: 12, padding: '10px 12px', borderLeft: `4px solid ${cor}` }}>
      <div className="small" style={{ fontWeight: 700, color: cor, marginBottom: 4 }}>{titulo}</div>
      <ul className="small" style={{ margin: 0, paddingLeft: 18 }}>
        {itens.map((t) => <li key={t}>{t}</li>)}
      </ul>
    </div>
  )
}

export default function RaioNascimentoCard({ nascimento }) {
  const calc = calcularRaioNascimento(nascimento)
  if (!calc) return null
  const raio = RAIOS[calc.raio]
  const info = RAIO_NASCIMENTO[calc.raio]
  return (
    <div className="card" style={{ breakInside: 'avoid' }}>
      <div className="raio-card" style={{ background: raio.cor }}>
        <div className="papel">Raio de nascimento</div>
        <div className="f-display" style={{ fontWeight: 700, fontSize: 17 }}>{raio.nome}</div>
        <div className="small">{info.essencia}</div>
        <div className="small" style={{ opacity: 0.9 }}>{raio.mestre} · {raio.arcanjo} · Chakra {raio.chakra}</div>
      </div>
      <div className="tiny muted f-mono" style={{ margin: '8px 2px' }}>{calc.conta}</div>
      <div className="stack">
        <Bloco titulo="Em equilíbrio — potenciais" cor="#2E7D5B" fundo="#EEF7F2" itens={info.equilibrio} />
        <Bloco titulo="Em excesso — fascínio" cor="#B5651D" fundo="#FDF3EA" itens={info.fascinio} />
        <Bloco titulo="Em falta — processo depressivo" cor="#4A5A8C" fundo="#EEF0F7" itens={info.depressivo} />
      </div>
    </div>
  )
}
