import { useMemo, useState } from 'react'
import { ChevronLeft, Printer, Pencil, Trash2, Sparkles } from 'lucide-react'
import GraficoEvolucao from '../components/GraficoEvolucao'
import { CamposFoto, CompararFotos } from '../components/Fotos'
import { apagarFoto } from '../lib/fotos'
import { AVISO, DENTES, ELEMENTOS, RAIOS, SINTOMAS } from '../data/baseConhecimento'
import {
  ESTAGIOS_CONSCIENCIA, MOBILIDADE_MANDIBULAR, PROGRESSO_SINTOMA, STATUS_CHAKRA,
  MUDANCAS_COMPORTAMENTO, SINAIS_NEUROVEGETATIVOS, INDICES, variacao, sugerirTransicao,
} from '../data/retornos'
import { novoId, hojeISO, dataBR } from '../lib/storage'

function Nota({ id, label, value, onChange }) {
  return (
    <div className="field">
      <div className="between">
        <label className="label" htmlFor={id} style={{ margin: 0 }}>{label}</label>
        <span className="f-mono" style={{ fontWeight: 700, fontSize: 16 }}>{value ?? '—'}</span>
      </div>
      <div id={id} role="radiogroup" aria-label={label} style={{ display: 'grid', gridTemplateColumns: 'repeat(11, 1fr)', gap: 3, marginTop: 6 }}>
        {Array.from({ length: 11 }, (_, n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={`${n}`}
            onClick={() => onChange(n)}
            className="f-mono"
            style={{
              padding: '8px 0', borderRadius: 8, fontSize: 13, fontWeight: 600, minWidth: 0,
              border: `1px solid ${value === n ? 'var(--primary)' : 'var(--line)'}`,
              background: value === n ? 'var(--primary)' : value != null && n < value ? 'var(--primary-soft)' : '#fff',
              color: value === n ? '#fff' : 'var(--ink)',
            }}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="between tiny muted" style={{ marginTop: 3 }}><span>0 nenhuma</span><span>10 máxima</span></div>
    </div>
  )
}

function Escolha({ opcoes, valor, onChange }) {
  return (
    <div className="row wrap" style={{ gap: 6 }}>
      {Object.entries(opcoes).map(([k, v]) => (
        <button key={k} type="button" className={`chip${valor === k ? ' on' : ''}`} onClick={() => onChange(valor === k ? '' : k)}>{v}</button>
      ))}
    </div>
  )
}

function Multi({ opcoes, valores, onChange }) {
  return (
    <div className="row wrap" style={{ gap: 6 }}>
      {opcoes.map((o) => (
        <button
          key={o}
          type="button"
          className={`chip${valores.includes(o) ? ' on' : ''}`}
          onClick={() => onChange(valores.includes(o) ? valores.filter((x) => x !== o) : [...valores, o])}
        >
          {o}
        </button>
      ))}
    </div>
  )
}

function vazio(leitura, anteriores) {
  const ultimo = anteriores[anteriores.length - 1]
  const raio = ultimo?.raio_ativo || leitura.roteiro?.raios?.[0]?.raio || 7
  return {
    id: null,
    data: hojeISO(),
    intensidade_emocional: null,
    estagio_consciencia: '',
    mudancas: [],
    insights: '',
    tensao_atm: null,
    mobilidade: '',
    sintomas_progresso: Object.fromEntries((leitura.sintomas || []).map((s) => [s, 'inalterado'])),
    notas_posturais: '',
    estagnacao_meridiano: null,
    sinais: [],
    chakra_status: '',
    raio_ativo: raio,
    notas_raio: '',
    situacao_odonto: '',
    proxima_dias: '',
    proximo_foco: '',
    fotos: {},
  }
}

export default function Retornos({ leitura, cliente, onSalvar, onVoltar }) {
  const sessoes = useMemo(
    () => [...(leitura.retornos || [])].sort((a, b) => a.numero - b.numero),
    [leitura.retornos],
  )
  const [f, setF] = useState(() => vazio(leitura, sessoes))
  const [msg, setMsg] = useState('')
  const editando = Boolean(f.id)

  const roteiro = leitura.roteiro
  const denteChave = roteiro?.dentesChave?.[0]
  const elemento = roteiro?.elementoPrincipal
  const ultima = sessoes[sessoes.length - 1]
  const raioVigente = ultima?.raio_ativo || roteiro?.raios?.[0]?.raio
  const primeira = sessoes[0]

  // Raio usado ANTES desta sessão (para a sugestão de transição)
  const idxEditando = editando ? sessoes.findIndex((s) => s.id === f.id) : -1
  const anterior = editando ? sessoes[idxEditando - 1] : ultima
  const raioAnterior = anterior?.raio_ativo || roteiro?.raios?.[0]?.raio
  const sugestao = sugerirTransicao({
    intensidade: f.intensidade_emocional,
    atm: f.tensao_atm,
    raioAnterior,
    sintomasProgresso: f.sintomas_progresso,
    sintomas: leitura.sintomas,
  })

  function campo(chave, valor) {
    setF((atual) => ({ ...atual, [chave]: valor }))
  }

  function salvar() {
    if (f.intensidade_emocional == null || f.tensao_atm == null || f.estagnacao_meridiano == null) {
      setMsg('Marque as três notas (emocional, ATM e estagnação) antes de salvar.')
      return
    }
    const registro = {
      ...f,
      proxima_dias: f.proxima_dias === '' ? null : Number(f.proxima_dias),
      id: f.id || novoId(),
      numero: f.id ? f.numero : (sessoes.reduce((mx, s) => Math.max(mx, s.numero), 0) + 1),
    }
    const lista = f.id ? sessoes.map((s) => (s.id === f.id ? registro : s)) : [...sessoes, registro]
    onSalvar(lista)
    setF(vazio({ ...leitura, retornos: lista }, lista))
    setMsg(`${registro.numero}ª sessão salva.`)
    window.scrollTo(0, 0)
    setTimeout(() => setMsg(''), 2500)
  }

  function editar(s) {
    setF({ ...vazio(leitura, sessoes), ...s, proxima_dias: s.proxima_dias ?? '' })
    window.scrollTo(0, document.getElementById('form-retorno')?.offsetTop - 10 || 0)
  }

  function excluir(s) {
    if (!window.confirm(`Apagar a ${s.numero}ª sessão?`)) return
    Object.values(s.fotos || {}).forEach((id) => apagarFoto(id).catch(() => {}))
    onSalvar(sessoes.filter((x) => x.id !== s.id))
    if (f.id === s.id) setF(vazio(leitura, sessoes.filter((x) => x.id !== s.id)))
  }

  const historico = [...sessoes].reverse()

  return (
    <div className="page">
      <div className="no-print">
        <button className="icon-btn small" onClick={onVoltar} style={{ paddingLeft: 0 }}>
          <ChevronLeft size={18} /> Leitura
        </button>
        <div className="between" style={{ marginTop: 4 }}>
          <div className="page-title">Retornos</div>
          <span className="small muted">{cliente ? cliente.nome : leitura.titulo || 'Estudo'}</span>
        </div>
      </div>

      <div className="print-only" style={{ marginBottom: 12 }}>
        <div className="f-display" style={{ fontSize: 20, fontWeight: 700 }}>Relatório evolutivo — Fluxoterapia</div>
        <div className="small">{cliente ? cliente.nome : leitura.titulo || 'Leitura de estudo'} · leitura de {dataBR(leitura.criado_em)} · {sessoes.length} sessão(ões)</div>
        <div className="tiny" style={{ marginTop: 6, fontStyle: 'italic' }}>{AVISO}</div>
      </div>

      {/* Cabeçalho comparativo */}
      <div className="card">
        <div className="row wrap" style={{ gap: 6 }}>
          {denteChave && <span className="tag">Dente-chave {denteChave}{DENTES[denteChave] ? ` · ${DENTES[denteChave].nome}` : ''}</span>}
          {elemento && <span className="tag" style={{ background: ELEMENTOS[elemento].cor, color: '#fff' }}>{ELEMENTOS[elemento].nome}</span>}
          {raioVigente && <span className="tag" style={{ background: RAIOS[raioVigente].cor, color: '#fff' }}>Raio vigente: {RAIOS[raioVigente].nome.split(' — ')[0]}</span>}
        </div>
        {sessoes.length >= 2 ? (
          <div className="row wrap" style={{ gap: 6, marginTop: 10 }}>
            {INDICES.map((ix) => {
              const v = variacao(primeira[ix.chave], ultima[ix.chave])
              if (!v) return null
              return (
                <span
                  key={ix.chave}
                  className="tag"
                  style={{ background: v.melhorou ? '#E6F4EC' : '#FBEAE8', color: v.melhorou ? '#1E6B45' : '#9A3B31' }}
                >
                  {v.melhorou ? '↓' : '↑'} {ix.curto} {v.texto}
                </span>
              )
            })}
            <span className="tiny muted" style={{ alignSelf: 'center' }}>1ª → {ultima.numero}ª sessão</span>
          </div>
        ) : (
          <div className="small muted" style={{ marginTop: 8 }}>
            {sessoes.length === 0 ? 'Registre a 1ª sessão de retorno para começar a comparação.' : 'A variação aparece a partir da 2ª sessão.'}
          </div>
        )}
      </div>

      {/* Gráfico */}
      {sessoes.length > 0 && (
        <div className="card" style={{ marginTop: 10 }}>
          <div className="label">Evolução das notas (0 a 10)</div>
          <GraficoEvolucao sessoes={sessoes} />
          <table className="small f-mono" style={{ width: '100%', marginTop: 10, borderCollapse: 'collapse' }}>
            <thead>
              <tr className="muted" style={{ textAlign: 'left' }}>
                <th style={{ fontWeight: 600 }}>Sessão</th>
                {INDICES.map((ix) => <th key={ix.chave} style={{ fontWeight: 600, textAlign: 'right' }}>{ix.curto}</th>)}
              </tr>
            </thead>
            <tbody>
              {sessoes.map((s) => (
                <tr key={s.id} style={{ borderTop: '1px solid var(--line)' }}>
                  <td>{s.numero}ª · {dataBR(s.data).slice(0, 5)}</td>
                  {INDICES.map((ix) => <td key={ix.chave} style={{ textAlign: 'right' }}>{s[ix.chave] ?? '—'}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {sessoes.some((s) => Object.keys(s.fotos || {}).length) && (
        <div className="card" style={{ marginTop: 10 }}>
          <div className="label">Antes e depois</div>
          <CompararFotos sessoes={sessoes} />
        </div>
      )}

      {msg && <div className="small no-print" style={{ color: 'var(--primary)', fontWeight: 600, textAlign: 'center', marginTop: 10 }}>{msg}</div>}

      {/* Formulário */}
      <div id="form-retorno" className="no-print stack" style={{ marginTop: 14 }}>
        <div className="between">
          <div className="section-title" style={{ margin: 0 }}>
            {editando ? `Editando a ${f.numero}ª sessão` : `${(sessoes.reduce((mx, s) => Math.max(mx, s.numero), 0) + 1)}ª sessão de retorno`}
          </div>
          <input type="date" className="input" style={{ width: 'auto', padding: '6px 8px' }} value={f.data} onChange={(e) => campo('data', e.target.value)} aria-label="Data da sessão" />
        </div>

        <div className="card">
          <div className="section-title" style={{ marginTop: 0, color: INDICES[0].cor }}>Emocional</div>
          <Nota id="r-emo" label="Intensidade da tensão emocional" value={f.intensidade_emocional} onChange={(v) => campo('intensidade_emocional', v)} />
          <div className="label">Estágio de consciência</div>
          <Escolha opcoes={ESTAGIOS_CONSCIENCIA} valor={f.estagio_consciencia} onChange={(v) => campo('estagio_consciencia', v)} />
          <div className="label" style={{ marginTop: 12 }}>Mudanças de comportamento</div>
          <Multi opcoes={MUDANCAS_COMPORTAMENTO} valores={f.mudancas} onChange={(v) => campo('mudancas', v)} />
          <label className="label" htmlFor="r-ins" style={{ marginTop: 12 }}>Insights e acontecimentos</label>
          <textarea id="r-ins" className="input" style={{ minHeight: 60 }} value={f.insights} onChange={(e) => campo('insights', e.target.value)} />
        </div>

        <div className="card">
          <div className="section-title" style={{ marginTop: 0, color: '#B5561F' }}>Postural / somático</div>
          <Nota id="r-atm" label="Dor/tensão na ATM" value={f.tensao_atm} onChange={(v) => campo('tensao_atm', v)} />
          <div className="label">Mobilidade mandibular</div>
          <Escolha opcoes={MOBILIDADE_MANDIBULAR} valor={f.mobilidade} onChange={(v) => campo('mobilidade', v)} />
          {(leitura.sintomas || []).length > 0 && (
            <>
              <div className="label" style={{ marginTop: 12 }}>Sinais no corpo da leitura inicial</div>
              <div className="stack">
                {leitura.sintomas.map((s) => (
                  <div key={s}>
                    <div className="small" style={{ fontWeight: 600, marginBottom: 4 }}>{SINTOMAS[s]?.label || s}</div>
                    <Escolha
                      opcoes={PROGRESSO_SINTOMA}
                      valor={f.sintomas_progresso[s] || ''}
                      onChange={(v) => campo('sintomas_progresso', { ...f.sintomas_progresso, [s]: v || 'inalterado' })}
                    />
                  </div>
                ))}
              </div>
            </>
          )}
          <label className="label" htmlFor="r-post" style={{ marginTop: 12 }}>Observações posturais</label>
          <textarea id="r-post" className="input" style={{ minHeight: 60 }} value={f.notas_posturais} onChange={(e) => campo('notas_posturais', e.target.value)} />
        </div>

        <div className="card">
          <div className="section-title" style={{ marginTop: 0, color: '#00876C' }}>Energético / vibracional</div>
          <Nota id="r-est" label="Estagnação nos meridianos" value={f.estagnacao_meridiano} onChange={(v) => campo('estagnacao_meridiano', v)} />
          <div className="label">Sinais neurovegetativos na sessão</div>
          <Multi opcoes={SINAIS_NEUROVEGETATIVOS} valores={f.sinais} onChange={(v) => campo('sinais', v)} />
          <div className="label" style={{ marginTop: 12 }}>
            Raio trabalhado nesta sessão
          </div>
          <div className="row wrap" style={{ gap: 6 }}>
            {Object.values(RAIOS).map((r) => (
              <button
                key={r.numero}
                type="button"
                className="chip"
                onClick={() => campo('raio_ativo', r.numero)}
                style={f.raio_ativo === r.numero ? { background: r.cor, borderColor: r.cor, color: '#fff' } : { borderColor: r.cor }}
              >
                {r.numero}º
              </button>
            ))}
          </div>
          {f.raio_ativo && <div className="tiny muted" style={{ marginTop: 4 }}>{RAIOS[f.raio_ativo].nome} · Chakra {RAIOS[f.raio_ativo].chakra}</div>}

          {sugestao && (
            <div style={{ marginTop: 10, background: '#F3EEFA', border: '1px solid #D8CCEA', borderRadius: 12, padding: 10 }}>
              <div className="small" style={{ fontWeight: 700, color: 'var(--primary)' }}>
                <Sparkles size={14} style={{ verticalAlign: -2 }} /> Sugestão de transição de Raio
              </div>
              <div className="small" style={{ marginTop: 4 }}>{sugestao.motivo}</div>
              <div className="row" style={{ marginTop: 8 }}>
                {[5, 1].map((n) => (
                  <button
                    key={n}
                    type="button"
                    className="btn"
                    style={{ flex: 1, padding: '8px 6px', fontSize: 12.5, ...(sugestao.recomendado === n ? { background: RAIOS[n].cor, borderColor: RAIOS[n].cor, color: '#fff' } : {}) }}
                    onClick={() => campo('raio_ativo', n)}
                  >
                    Usar {RAIOS[n].nome.split(' — ')[0]}{sugestao.recomendado === n ? ' ★' : ''}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="label" style={{ marginTop: 12 }}>Chakra-alvo</div>
          <Escolha opcoes={STATUS_CHAKRA} valor={f.chakra_status} onChange={(v) => campo('chakra_status', v)} />
          <label className="label" htmlFor="r-raio" style={{ marginTop: 12 }}>Notas sobre a transição de Raio</label>
          <textarea id="r-raio" className="input" style={{ minHeight: 50 }} value={f.notas_raio} onChange={(e) => campo('notas_raio', e.target.value)} />
        </div>

        <div className="card">
          <div className="section-title" style={{ marginTop: 0 }}>Fotos da sessão</div>
          <CamposFoto fotos={f.fotos || {}} onChange={(v) => campo('fotos', v)} />
        </div>

        <div className="card">
          <div className="section-title" style={{ marginTop: 0 }}>Odontológico e próxima sessão</div>
          <label className="label" htmlFor="r-odo">Situação do tratamento odontológico (com o dentista)</label>
          <input id="r-odo" className="input" value={f.situacao_odonto} onChange={(e) => campo('situacao_odonto', e.target.value)} placeholder="Ex.: em acompanhamento, concluído..." />
          <div className="row" style={{ marginTop: 12, alignItems: 'flex-end' }}>
            <div style={{ width: 110 }}>
              <label className="label" htmlFor="r-dias">Próxima em</label>
              <input id="r-dias" className="input" type="number" min="1" inputMode="numeric" value={f.proxima_dias} onChange={(e) => campo('proxima_dias', e.target.value)} placeholder="dias" />
            </div>
            <div style={{ flex: 1 }}>
              <label className="label" htmlFor="r-foco">Foco da próxima sessão</label>
              <input id="r-foco" className="input" value={f.proximo_foco} onChange={(e) => campo('proximo_foco', e.target.value)} />
            </div>
          </div>
        </div>

        <button className="btn btn-primary btn-full" onClick={salvar}>{editando ? 'Salvar alterações' : 'Salvar sessão'}</button>
        {editando && <button className="btn btn-full" onClick={() => setF(vazio(leitura, sessoes))}>Cancelar edição</button>}
      </div>

      {/* Histórico */}
      {historico.length > 0 && (
        <>
          <div className="between" style={{ marginTop: 20 }}>
            <div className="section-title" style={{ margin: 0 }}>Histórico de sessões</div>
            <button className="btn no-print" style={{ padding: '6px 10px', fontSize: 12.5 }} onClick={() => window.print()}>
              <Printer size={14} /> Relatório PDF
            </button>
          </div>
          <div className="stack" style={{ marginTop: 10 }}>
            {historico.map((s) => (
              <div key={s.id} className="card" style={{ borderLeft: `5px solid ${s.raio_ativo ? RAIOS[s.raio_ativo].cor : 'var(--line)'}` }}>
                <div className="between">
                  <div>
                    <b>{s.numero}ª sessão</b> <span className="small muted">· {dataBR(s.data)}</span>
                  </div>
                  <div className="no-print row" style={{ gap: 0 }}>
                    <button className="icon-btn" onClick={() => editar(s)} aria-label="Editar sessão"><Pencil size={15} /></button>
                    <button className="icon-btn" onClick={() => excluir(s)} aria-label="Apagar sessão"><Trash2 size={15} /></button>
                  </div>
                </div>
                <div className="small f-mono" style={{ margin: '4px 0' }}>
                  Emocional {s.intensidade_emocional} · ATM {s.tensao_atm} · Estagnação {s.estagnacao_meridiano}
                </div>
                <div className="small">
                  {s.raio_ativo && <>Raio: {RAIOS[s.raio_ativo].nome}<br /></>}
                  {s.estagio_consciencia && <>Consciência: {ESTAGIOS_CONSCIENCIA[s.estagio_consciencia]}<br /></>}
                  {s.mobilidade && <>Mandíbula: {MOBILIDADE_MANDIBULAR[s.mobilidade]}<br /></>}
                  {s.chakra_status && <>Chakra-alvo: {STATUS_CHAKRA[s.chakra_status]}<br /></>}
                  {Object.keys(s.sintomas_progresso || {}).length > 0 && (
                    <>Corpo: {Object.entries(s.sintomas_progresso).map(([k, v]) => `${SINTOMAS[k]?.label || k} (${PROGRESSO_SINTOMA[v].toLowerCase()})`).join('; ')}<br /></>
                  )}
                  {s.mudancas?.length > 0 && <>Mudanças: {s.mudancas.join(', ')}<br /></>}
                  {s.sinais?.length > 0 && <>Sinais: {s.sinais.join(', ')}<br /></>}
                  {s.situacao_odonto && <>Odontológico: {s.situacao_odonto}<br /></>}
                  {(s.proxima_dias || s.proximo_foco) && <>Próxima: {s.proxima_dias ? `em ${s.proxima_dias} dias` : ''}{s.proximo_foco ? ` — ${s.proximo_foco}` : ''}<br /></>}
                </div>
                {[s.insights, s.notas_posturais, s.notas_raio].filter(Boolean).map((t, i) => (
                  <div key={i} className="small muted" style={{ marginTop: 4, whiteSpace: 'pre-wrap' }}>{t}</div>
                ))}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
