import { useEffect, useState } from 'react'
import { Camera, X } from 'lucide-react'
import { lerFoto, salvarFoto } from '../lib/fotos'

export const TIPOS_FOTO = [
  ['rosto', 'Rosto'],
  ['postura', 'Postura'],
  ['abertura', 'Abertura da boca'],
]

export function FotoIDB({ id, alt, style }) {
  const [src, setSrc] = useState(null)
  useEffect(() => {
    let vivo = true
    setSrc(null)
    if (id) lerFoto(id).then((d) => { if (vivo) setSrc(d) }).catch(() => {})
    return () => { vivo = false }
  }, [id])
  if (!src) return <div style={{ ...style, background: '#F1EFF4' }} />
  return <img src={src} alt={alt} style={{ objectFit: 'cover', ...style }} />
}

// Três espaços (rosto, postura, abertura) para a sessão
export function CamposFoto({ fotos = {}, onChange }) {
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState('')

  async function escolher(tipo, e) {
    const arq = e.target.files?.[0]
    e.target.value = ''
    if (!arq) return
    setErro('')
    setEnviando(tipo)
    try {
      const id = await salvarFoto(arq)
      onChange({ ...fotos, [tipo]: id })
    } catch (err) {
      setErro(err?.message || 'Não foi possível salvar a foto.')
    } finally {
      setEnviando('')
    }
  }

  function remover(tipo) {
    if (!window.confirm('Remover esta foto?')) return
    const novo = { ...fotos }
    delete novo[tipo]
    onChange(novo)
  }

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {TIPOS_FOTO.map(([tipo, nome]) => (
          <div key={tipo}>
            {fotos[tipo] ? (
              <div style={{ position: 'relative' }}>
                <FotoIDB id={fotos[tipo]} alt={nome} style={{ width: '100%', aspectRatio: '3/4', borderRadius: 10, display: 'block' }} />
                <button type="button" onClick={() => remover(tipo)} aria-label={`Remover foto ${nome}`}
                  style={{ position: 'absolute', top: 4, right: 4, background: 'rgba(0,0,0,0.55)', color: '#fff', border: 'none', borderRadius: 999, padding: 3, display: 'flex' }}>
                  <X size={14} />
                </button>
              </div>
            ) : (
              <label style={{ width: '100%', aspectRatio: '3/4', borderRadius: 10, border: '1px dashed #B9A3DC', background: '#FBFAFD', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, cursor: 'pointer', color: 'var(--primary)' }}>
                <Camera size={20} />
                <span className="tiny">{enviando === tipo ? 'Salvando...' : 'Adicionar'}</span>
                <input type="file" accept="image/*" onChange={(e) => escolher(tipo, e)} style={{ display: 'none' }} />
              </label>
            )}
            <div className="tiny muted" style={{ textAlign: 'center', marginTop: 3 }}>{nome}</div>
          </div>
        ))}
      </div>
      {erro && <div className="small" style={{ color: 'var(--error)', marginTop: 6 }}>{erro}</div>}
      <div className="tiny muted" style={{ marginTop: 6 }}>As fotos ficam só neste aparelho e entram no arquivo de backup.</div>
    </div>
  )
}

// Comparação: 1ª sessão com foto x última sessão com foto
export function CompararFotos({ sessoes }) {
  const [tipo, setTipo] = useState('rosto')
  const comFoto = sessoes.filter((s) => s.fotos?.[tipo])
  const disponiveis = TIPOS_FOTO.filter(([t]) => sessoes.some((s) => s.fotos?.[t]))
  if (!disponiveis.length) return null
  const antes = comFoto[0]
  const depois = comFoto.length > 1 ? comFoto[comFoto.length - 1] : null

  return (
    <div>
      <div className="row wrap" style={{ gap: 6, marginBottom: 8 }}>
        {disponiveis.map(([t, nome]) => (
          <button key={t} type="button" className={`chip${tipo === t ? ' on' : ''}`} onClick={() => setTipo(t)}>{nome}</button>
        ))}
      </div>
      {!antes ? (
        <div className="small muted">Sem fotos desse tipo ainda.</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {[antes, depois].map((s, i) => (
            <div key={i}>
              {s ? (
                <FotoIDB id={s.fotos[tipo]} alt={`${s.numero}ª sessão`} style={{ width: '100%', aspectRatio: '3/4', borderRadius: 10, display: 'block' }} />
              ) : (
                <div className="small muted" style={{ aspectRatio: '3/4', borderRadius: 10, border: '1px dashed var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 8 }}>
                  Adicione uma foto numa sessão seguinte para comparar
                </div>
              )}
              <div className="tiny muted" style={{ textAlign: 'center', marginTop: 3 }}>
                {s ? `${i === 0 ? 'Antes' : 'Depois'} · ${s.numero}ª sessão` : ''}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
