import { useEffect, useRef, useState } from 'react'
import { Play, Pause, RotateCcw } from 'lucide-react'
import Modal from './Modal'

export const PADROES = {
  dispersao: { nome: 'Dispersão 4-8', uso: 'Bruxismo, ATM, ansiedade', fases: [['Inspire', 4, 'in'], ['Solte devagar', 8, 'out']] },
  limpeza: { nome: 'Limpeza 4-2-6', uso: 'Cárie, restauração, mágoas', fases: [['Inspire', 4, 'in'], ['Segure', 2, 'hold'], ['Solte pela boca', 6, 'out']] },
  circular: { nome: 'Circular 5-5', uso: 'Canal, necrose (transmutação)', fases: [['Inspire', 5, 'in'], ['Solte sem pausa', 5, 'out']] },
  preencher: { nome: 'Preencher 6-4', uso: 'Extração, ausência, vazio', fases: [['Inspire fundo', 6, 'in'], ['Solte', 4, 'out']] },
  aterramento: { nome: 'Aterramento 4-6', uso: 'Retração gengival, insegurança', fases: [['Inspire na barriga', 4, 'in'], ['Solte para os pés', 6, 'out']] },
  expansao: { nome: 'Expansão 4-6 "hum"', uso: 'Dente incluso, potencial retido', fases: [['Expanda as costelas', 4, 'in'], ['Solte com "hum"', 6, 'out']] },
}

export const PADRAO_POR_CONDICAO = {
  desgaste_bruxismo: 'dispersao',
  interferencia_oclusal: 'dispersao',
  carie: 'limpeza',
  restauracao_extensa: 'limpeza',
  necrose_dor_aguda: 'circular',
  endodontia_canal: 'circular',
  extracao_ausencia: 'preencher',
  retratacao_periodontal: 'aterramento',
  incluso_impactado: 'expansao',
}

function mmss(s) {
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}

export default function GuiaRespiracao({ padraoInicial = 'dispersao', onClose }) {
  const [padrao, setPadrao] = useState(padraoInicial)
  const [minutos, setMinutos] = useState(3)
  const [rodando, setRodando] = useState(false)
  const [decorrido, setDecorrido] = useState(0) // décimos de segundo
  const lockRef = useRef(null)

  const fases = PADROES[padrao].fases
  const ciclo = fases.reduce((s, f) => s + f[1], 0) * 10
  const total = minutos * 600
  const terminou = decorrido >= total

  // posição dentro do ciclo
  let t = decorrido % ciclo
  let faseIdx = 0
  for (let i = 0; i < fases.length; i++) {
    if (t < fases[i][1] * 10) { faseIdx = i; break }
    t -= fases[i][1] * 10
  }
  const [rotulo, dur, tipo] = fases[faseIdx]
  const restante = Math.ceil(dur - t / 10)
  const frac = t / (dur * 10)
  const escala = tipo === 'in' ? 0.55 + 0.45 * frac : tipo === 'out' ? 1 - 0.45 * frac : 1

  useEffect(() => {
    if (!rodando || terminou) return undefined
    const id = setInterval(() => setDecorrido((d) => d + 1), 100)
    return () => clearInterval(id)
  }, [rodando, terminou])

  // vibra levemente a cada troca de fase
  const faseAnterior = useRef(faseIdx)
  useEffect(() => {
    if (rodando && faseAnterior.current !== faseIdx) {
      try { navigator.vibrate?.(40) } catch { /* sem vibração */ }
    }
    faseAnterior.current = faseIdx
  }, [faseIdx, rodando])

  // mantém a tela acesa enquanto roda
  useEffect(() => {
    async function travar() {
      try { lockRef.current = await navigator.wakeLock?.request('screen') } catch { /* sem suporte */ }
    }
    if (rodando) travar()
    else lockRef.current?.release?.().catch(() => {})
    return () => { lockRef.current?.release?.().catch(() => {}) }
  }, [rodando])

  useEffect(() => { if (terminou) setRodando(false) }, [terminou])

  function reiniciar() {
    setRodando(false)
    setDecorrido(0)
  }

  return (
    <Modal title="Guia de respiração" onClose={onClose}>
      <div className="row wrap" style={{ gap: 6 }}>
        {Object.entries(PADROES).map(([k, p]) => (
          <button key={k} type="button" className={`chip${padrao === k ? ' on' : ''}`} onClick={() => { setPadrao(k); reiniciar() }}>
            {p.nome}
          </button>
        ))}
      </div>
      <div className="tiny muted" style={{ marginTop: 6 }}>{PADROES[padrao].uso}</div>

      <div style={{ height: 250, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', margin: '10px 0' }}>
        <div
          aria-hidden="true"
          style={{
            width: 220, height: 220, borderRadius: '50%',
            background: 'radial-gradient(circle at 50% 40%, #B9A3DC, #5B3E8C)',
            opacity: 0.9,
            transform: `scale(${terminou ? 0.7 : escala})`,
            transition: 'transform 0.1s linear',
            boxShadow: '0 0 40px rgba(91,62,140,0.35)',
          }}
        />
        <div style={{ position: 'absolute', textAlign: 'center', color: '#fff' }} aria-live="polite">
          <div className="f-display" style={{ fontSize: 20, fontWeight: 700 }}>{terminou ? 'Concluído' : rodando || decorrido ? rotulo : 'Pronto'}</div>
          {!terminou && (rodando || decorrido > 0) && <div className="f-mono" style={{ fontSize: 30, fontWeight: 600 }}>{restante}</div>}
        </div>
      </div>

      <div className="between">
        <span className="f-mono small">{mmss(Math.floor(decorrido / 10))} / {mmss(minutos * 60)}</span>
        <div className="row" style={{ gap: 6 }}>
          {[3, 5, 10].map((m) => (
            <button key={m} type="button" className={`chip${minutos === m ? ' on' : ''}`} onClick={() => { setMinutos(m); reiniciar() }}>{m} min</button>
          ))}
        </div>
      </div>

      <div className="row" style={{ marginTop: 14 }}>
        <button className="btn" onClick={reiniciar} aria-label="Reiniciar"><RotateCcw size={16} /></button>
        <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => (terminou ? (reiniciar(), setRodando(true)) : setRodando((r) => !r))}>
          {rodando ? <><Pause size={16} /> Pausar</> : <><Play size={16} /> {decorrido && !terminou ? 'Continuar' : 'Começar'}</>}
        </button>
      </div>
      <div className="tiny muted" style={{ marginTop: 8 }}>A tela fica acesa enquanto o guia roda. O celular vibra de leve a cada troca.</div>
    </Modal>
  )
}
