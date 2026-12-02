import { useEffect, useRef, useState } from 'react'
import Modal from './Modal'
import { dataBR } from '../lib/storage'

export function textoTermo(nome) {
  return [
    `Eu, ${nome || '________________'}, declaro que:`,
    '1. Fui informado(a) de que a biocibernética bucal, a fluxoterapia e a harmonização pelos Sete Raios são práticas complementares e integrativas. Elas não constituem diagnóstico e não substituem avaliação ou tratamento médico, odontológico ou psicológico.',
    '2. Não devo interromper nenhum tratamento de saúde em andamento por causa destas sessões.',
    '3. Autorizo o registro das informações que eu compartilhar (queixas, respostas, evolução e fotos, quando houver), guardadas apenas no aparelho do(a) terapeuta, com acesso restrito, para acompanhar o meu processo.',
    '4. Posso pedir a qualquer momento para ver, corrigir ou apagar os meus dados, e posso retirar este consentimento.',
    '5. Informei se estou gestante ou se tenho alguma condição de saúde relevante.',
  ]
}

function Assinatura({ onChange }) {
  const ref = useRef(null)
  const desenhando = useRef(false)
  const vazio = useRef(true)

  useEffect(() => {
    const c = ref.current
    const dpr = window.devicePixelRatio || 1
    const w = c.clientWidth
    c.width = w * dpr
    c.height = 150 * dpr
    const ctx = c.getContext('2d')
    ctx.scale(dpr, dpr)
    ctx.lineWidth = 2.2
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.strokeStyle = '#2A2140'
  }, [])

  function pos(e) {
    const r = ref.current.getBoundingClientRect()
    return [e.clientX - r.left, e.clientY - r.top]
  }
  function inicio(e) {
    e.preventDefault()
    ref.current.setPointerCapture?.(e.pointerId)
    desenhando.current = true
    const ctx = ref.current.getContext('2d')
    const [x, y] = pos(e)
    ctx.beginPath()
    ctx.moveTo(x, y)
  }
  function move(e) {
    if (!desenhando.current) return
    const ctx = ref.current.getContext('2d')
    const [x, y] = pos(e)
    ctx.lineTo(x, y)
    ctx.stroke()
    vazio.current = false
  }
  function fim() {
    if (!desenhando.current) return
    desenhando.current = false
    if (!vazio.current) onChange(ref.current.toDataURL('image/png'))
  }
  function limpar() {
    const c = ref.current
    c.getContext('2d').clearRect(0, 0, c.width, c.height)
    vazio.current = true
    onChange(null)
  }

  return (
    <div>
      <canvas
        ref={ref}
        onPointerDown={inicio}
        onPointerMove={move}
        onPointerUp={fim}
        onPointerLeave={fim}
        style={{ width: '100%', height: 150, border: '1px dashed #B9A3DC', borderRadius: 12, background: '#FBFAFD', touchAction: 'none', display: 'block' }}
        aria-label="Área para assinar com o dedo"
      />
      <div className="between tiny muted" style={{ marginTop: 4 }}>
        <span>Assine com o dedo</span>
        <button type="button" className="btn" style={{ padding: '3px 10px', fontSize: 12 }} onClick={limpar}>Limpar</button>
      </div>
    </div>
  )
}

export default function TermoConsentimento({ cliente, onClose, onAceitar }) {
  const [assinatura, setAssinatura] = useState(null)
  const termo = cliente.consentimento

  if (termo) {
    return (
      <Modal title="Termo de consentimento" onClose={onClose}>
        <div className="small stack">{textoTermo(cliente.nome).map((t) => <p key={t} style={{ margin: 0 }}>{t}</p>)}</div>
        <div className="small" style={{ marginTop: 12 }}>Assinado em <b>{dataBR(termo.data)}</b>.</div>
        {termo.assinatura && <img src={termo.assinatura} alt="Assinatura" style={{ width: '100%', maxHeight: 150, objectFit: 'contain', border: '1px solid var(--line)', borderRadius: 12, marginTop: 6 }} />}
        <button className="btn btn-full" style={{ marginTop: 12 }} onClick={() => window.print()}>PDF / Imprimir</button>
      </Modal>
    )
  }

  return (
    <Modal title="Termo de consentimento" onClose={onClose}>
      <div className="small stack" style={{ background: '#F7F5FA', borderRadius: 12, padding: 12 }}>
        {textoTermo(cliente.nome).map((t) => <p key={t} style={{ margin: 0 }}>{t}</p>)}
      </div>
      <div style={{ marginTop: 12 }}>
        <Assinatura onChange={setAssinatura} />
      </div>
      <button
        className="btn btn-primary btn-full"
        style={{ marginTop: 12 }}
        disabled={!assinatura}
        onClick={() => onAceitar({ data: new Date().toISOString(), assinatura })}
      >
        Li e concordo — salvar assinatura
      </button>
    </Modal>
  )
}
