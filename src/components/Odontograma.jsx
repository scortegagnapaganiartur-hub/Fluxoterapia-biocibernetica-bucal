import { ARCADA_SUPERIOR, ARCADA_INFERIOR, DENTES, ELEMENTOS } from '../data/baseConhecimento'

// marcados: { [dente]: condicao }  — dentes marcados ficam preenchidos com a cor do Elemento
export default function Odontograma({ marcados = {}, selecionado, onSelect }) {
  function render(numero) {
    const d = DENTES[numero]
    const cor = ELEMENTOS[d.elemento].cor
    const marcado = Boolean(marcados[numero])
    return (
      <button
        key={numero}
        type="button"
        className={`dente${marcado ? ' marcado' : ''}${selecionado === numero ? ' sel' : ''}`}
        style={marcado ? { background: cor, borderColor: cor } : undefined}
        onClick={() => onSelect?.(numero)}
        aria-label={`Dente ${numero}`}
      >
        <span>{numero}</span>
        <span className="faixa" style={{ background: marcado ? 'rgba(255,255,255,0.7)' : cor }} />
      </button>
    )
  }

  return (
    <div className="odonto">
      <div className="between tiny muted" style={{ marginBottom: 4 }}>
        <span>Direito</span><span>Superior</span><span>Esquerdo</span>
      </div>
      <div className="arcada">{ARCADA_SUPERIOR.map(render)}</div>
      <div className="arcada">{ARCADA_INFERIOR.map(render)}</div>
      <div className="between tiny muted" style={{ marginTop: 4 }}>
        <span>Direito</span><span>Inferior</span><span>Esquerdo</span>
      </div>
      <div className="odonto-legenda">
        {Object.values(ELEMENTOS).map((e) => (
          <span key={e.nome}><i style={{ background: e.cor }} />{e.nome}</span>
        ))}
      </div>
    </div>
  )
}
