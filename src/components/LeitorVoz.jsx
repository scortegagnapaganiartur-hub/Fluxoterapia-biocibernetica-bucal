import { useEffect, useRef, useState } from 'react'
import { Play, Square, Volume2 } from 'lucide-react'

// Lê o texto em voz alta (voz do próprio celular, funciona sem internet na
// maioria dos aparelhos), parágrafo por parágrafo, com pausa entre eles.
export default function LeitorVoz({ texto }) {
  const suportado = typeof window !== 'undefined' && 'speechSynthesis' in window
  const [lendo, setLendo] = useState(false)
  const [velocidade, setVelocidade] = useState(0.85)
  const [pausa, setPausa] = useState(4)
  const cancelado = useRef(false)
  const timer = useRef(null)

  useEffect(() => () => pararTudo(), [])

  function vozPt() {
    const vozes = window.speechSynthesis.getVoices()
    return vozes.find((v) => v.lang === 'pt-BR') || vozes.find((v) => v.lang?.startsWith('pt')) || null
  }

  function pararTudo() {
    cancelado.current = true
    clearTimeout(timer.current)
    try { window.speechSynthesis?.cancel() } catch { /* nada */ }
    setLendo(false)
  }

  function ler() {
    if (!suportado) return
    pararTudo()
    cancelado.current = false
    const partes = texto.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
    if (!partes.length) return
    setLendo(true)
    const voz = vozPt()
    let i = 0
    function proximo() {
      if (cancelado.current) return
      if (i >= partes.length) { setLendo(false); return }
      const u = new SpeechSynthesisUtterance(partes[i])
      u.lang = 'pt-BR'
      if (voz) u.voice = voz
      u.rate = velocidade
      u.pitch = 0.95
      u.onend = () => { i += 1; timer.current = setTimeout(proximo, pausa * 1000) }
      u.onerror = () => { setLendo(false) }
      window.speechSynthesis.speak(u)
    }
    proximo()
  }

  if (!suportado) return null

  return (
    <div className="no-print" style={{ background: '#F7F5FA', borderRadius: 12, padding: 10, marginTop: 8 }}>
      <div className="row" style={{ gap: 8 }}>
        <Volume2 size={16} color="var(--primary)" />
        <span className="small" style={{ fontWeight: 600, flex: 1 }}>Ouvir a visualização</span>
        {lendo ? (
          <button type="button" className="btn" style={{ padding: '6px 12px' }} onClick={pararTudo}><Square size={14} /> Parar</button>
        ) : (
          <button type="button" className="btn btn-primary" style={{ padding: '6px 12px' }} onClick={ler}><Play size={14} /> Ouvir</button>
        )}
      </div>
      <div className="row wrap tiny muted" style={{ gap: 6, marginTop: 8 }}>
        <span>Velocidade</span>
        {[[0.75, 'Lenta'], [0.85, 'Calma'], [1, 'Normal']].map(([v, l]) => (
          <button key={v} type="button" className={`chip${velocidade === v ? ' on' : ''}`} style={{ padding: '4px 10px', fontSize: 11.5 }} onClick={() => setVelocidade(v)} disabled={lendo}>{l}</button>
        ))}
        <span style={{ marginLeft: 6 }}>Pausa</span>
        {[2, 4, 8].map((v) => (
          <button key={v} type="button" className={`chip${pausa === v ? ' on' : ''}`} style={{ padding: '4px 10px', fontSize: 11.5 }} onClick={() => setPausa(v)} disabled={lendo}>{v}s</button>
        ))}
      </div>
    </div>
  )
}
