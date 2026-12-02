import { useMemo, useState } from 'react'
import { ChevronLeft, Printer, Sparkles, RefreshCw, Trash2, Plus, Check, Activity, ChevronRight, Wind, Gift } from 'lucide-react'
import Odontograma from '../components/Odontograma'
import FichaDente from '../components/FichaDente'
import Modal from '../components/Modal'
import CampoTexto from '../components/CampoTexto'
import RaioNascimentoCard from '../components/RaioNascimentoCard'
import Retornos from './Retornos'
import MaterialCliente from './MaterialCliente'
import GuiaRespiracao, { PADRAO_POR_CONDICAO } from '../components/GuiaRespiracao'
import LeitorVoz from '../components/LeitorVoz'
import MapaCorpo from '../components/MapaCorpo'
import TermoConsentimento from '../components/TermoConsentimento'
import {
  AVISO, CONDICOES, SINTOMAS, DENTES, ELEMENTOS, QUADRANTES, RAIOS, STATUS,
} from '../data/baseConhecimento'
import { gerarPerguntas, gerarRoteiro, calcularConvergencias } from '../lib/motor'
import { novoId, dataBR, hojeISO } from '../lib/storage'

function leituraVazia(clienteId) {
  const agora = new Date().toISOString()
  return {
    id: novoId(),
    cliente_id: clienteId || null,
    titulo: '',
    criado_em: agora,
    atualizado_em: agora,
    status: 'rascunho',
    queixa: '',
    nascimento: '',
    sintomas: [],
    achados: [],
    respostas: {},
    percepcoes: '',
    roteiro: null,
    evolucoes: [],
  }
}

export default function Leitura({ inicial, clienteId, clientes, onSalvar, onSalvarCliente, onExcluir, onVoltar }) {
  const [l, setL] = useState(() => inicial || leituraVazia(clienteId))
  const [passo, setPasso] = useState(inicial?.roteiro ? 3 : 1)
  const [denteAberto, setDenteAberto] = useState(null)
  const [sujo, setSujo] = useState(false)
  const [msg, setMsg] = useState('')
  const [novaEvolucao, setNovaEvolucao] = useState('')
  const [modo, setModo] = useState('leitura')
  const [guia, setGuia] = useState(false)
  const [termo, setTermo] = useState(false)

  const cliente = clientes.find((c) => c.id === l.cliente_id)
  const nascimento = cliente?.nascimento || l.nascimento || ''
  const marcados = useMemo(() => Object.fromEntries(l.achados.map((a) => [a.dente, a.condicao])), [l.achados])
  const perguntas = useMemo(() => gerarPerguntas(l), [l.achados, l.sintomas])
  const convergencias = useMemo(() => calcularConvergencias(l.achados, l.sintomas), [l.achados, l.sintomas])

  function mudar(campos) {
    setL((atual) => ({ ...atual, ...campos }))
    setSujo(true)
  }

  function mudarTexto(campo, valor) {
    setL((atual) => ({ ...atual, roteiro: { ...atual.roteiro, textos: { ...atual.roteiro.textos, [campo]: valor } } }))
    setSujo(true)
  }

  function gravar(extra = {}) {
    const final = { ...l, ...extra, atualizado_em: new Date().toISOString() }
    setL(final)
    onSalvar(final)
    setSujo(false)
    return final
  }

  function avisar(texto) {
    setMsg(texto)
    setTimeout(() => setMsg(''), 2500)
  }

  function irPara(n) {
    gravar()
    setPasso(n)
    window.scrollTo(0, 0)
  }

  function voltar() {
    if (sujo && !window.confirm('Sair sem salvar as últimas alterações?')) return
    onVoltar()
  }

  function alternarSintoma(s) {
    mudar({ sintomas: l.sintomas.includes(s) ? l.sintomas.filter((x) => x !== s) : [...l.sintomas, s] })
  }

  function marcarDente(dente, condicao, notas) {
    const outros = l.achados.filter((a) => a.dente !== dente)
    mudar({ achados: condicao ? [...outros, { dente, condicao, notas }].sort((a, b) => a.dente - b.dente) : outros })
    setDenteAberto(null)
  }

  function gerar() {
    if (l.roteiro && !window.confirm('Gerar de novo substitui os textos que você editou no roteiro. Continuar?')) return
    const roteiro = gerarRoteiro({ ...l, nascimento })
    gravar({ roteiro, status: l.status === 'rascunho' ? 'concluida' : l.status })
  }

  function adicionarEvolucao() {
    if (!novaEvolucao.trim()) return
    gravar({
      evolucoes: [...(l.evolucoes || []), { id: novoId(), data: hojeISO(), texto: novaEvolucao.trim() }],
      status: 'em_acompanhamento',
    })
    setNovaEvolucao('')
    avisar('Evolução registrada.')
  }

  function removerEvolucao(id) {
    if (!window.confirm('Apagar essa evolução?')) return
    gravar({ evolucoes: l.evolucoes.filter((e) => e.id !== id) })
  }

  function excluir() {
    if (!window.confirm('Excluir esta leitura? Não dá para desfazer.')) return
    onExcluir(l.id)
  }

  const r = l.roteiro

  if (modo === 'cliente') {
    return (
      <MaterialCliente
        leitura={l}
        cliente={cliente}
        nascimento={nascimento}
        onVoltar={() => { setModo('leitura'); window.scrollTo(0, 0) }}
      />
    )
  }

  if (modo === 'retornos') {
    return (
      <Retornos
        leitura={l}
        cliente={cliente}
        onSalvar={(lista) => gravar({ retornos: lista, status: lista.length ? 'em_acompanhamento' : l.status })}
        onVoltar={() => { setModo('leitura'); window.scrollTo(0, 0) }}
      />
    )
  }

  return (
    <div className="page">
      <div className="no-print">
        <button className="icon-btn small" onClick={voltar} style={{ paddingLeft: 0 }}>
          <ChevronLeft size={18} /> {cliente ? cliente.nome : 'Voltar'}
        </button>
        <div className="between" style={{ marginTop: 4 }}>
          <div className="page-title">Leitura</div>
          <span className="small muted">{dataBR(l.criado_em)}</span>
        </div>
        <div className="steps">
          {[1, 2, 3].map((n) => <div key={n} className={passo >= n ? 'on' : ''} />)}
        </div>
        <div className="row" style={{ gap: 6, marginBottom: 12 }}>
          {[[1, 'Corpo e dentes'], [2, 'Perguntas'], [3, 'Roteiro']].map(([n, t]) => (
            <button
              key={n}
              className={`chip${passo === n ? ' on' : ''}`}
              onClick={() => irPara(n)}
            >
              {n}. {t}
            </button>
          ))}
        </div>
      </div>

      {/* ------------------------------------------------------ Etapa 1 */}
      {passo === 1 && (
        <div className="grid-leitura">
          <div className="stack">
            {!clienteId && (
              <div className="card">
                <label className="label" htmlFor="l-cliente">Cliente</label>
                <select
                  id="l-cliente"
                  className="input"
                  value={l.cliente_id || ''}
                  onChange={(e) => mudar({ cliente_id: e.target.value || null })}
                >
                  <option value="">Sem cliente (estudo)</option>
                  {[...clientes].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR')).map((c) => (
                    <option key={c.id} value={c.id}>{c.nome}</option>
                  ))}
                </select>
                {!l.cliente_id && (
                  <input
                    className="input"
                    style={{ marginTop: 8 }}
                    placeholder="Título do estudo (opcional)"
                    value={l.titulo}
                    onChange={(e) => mudar({ titulo: e.target.value })}
                  />
                )}
              </div>
            )}

            {cliente && !cliente.consentimento && (
              <button className="card row" style={{ width: '100%', textAlign: 'left', background: '#FFF6EC', borderColor: '#F0D9C0' }} onClick={() => setTermo(true)}>
                <span className="small" style={{ color: '#8A5223' }}>
                  <b>Termo de consentimento pendente.</b> Toque para a pessoa ler e assinar com o dedo.
                </span>
              </button>
            )}

            <div className="card">
              {cliente?.nascimento ? (
                <div className="small"><b>Nascimento:</b> {dataBR(cliente.nascimento)}</div>
              ) : (
                <>
                  <label className="label" htmlFor="l-nasc">Data de nascimento</label>
                  <input
                    id="l-nasc"
                    type="date"
                    className="input"
                    value={l.nascimento || ''}
                    onChange={(e) => mudar({ nascimento: e.target.value })}
                  />
                  {cliente && <div className="tiny muted" style={{ marginTop: 4 }}>Dica: cadastre a data na ficha do cliente para não precisar digitar de novo.</div>}
                </>
              )}
            </div>

            <RaioNascimentoCard nascimento={nascimento} />

            <div className="card">
              <label className="label" htmlFor="l-queixa">Queixa principal (física e emocional)</label>
              <textarea
                id="l-queixa"
                className="input"
                style={{ minHeight: 70 }}
                value={l.queixa}
                onChange={(e) => mudar({ queixa: e.target.value })}
              />
            </div>

            <div className="card">
              <div className="label">Sinais no corpo</div>
              <div className="row wrap" style={{ gap: 6 }}>
                {Object.entries(SINTOMAS).map(([k, s]) => (
                  <button key={k} type="button" className={`chip${l.sintomas.includes(k) ? ' on' : ''}`} onClick={() => alternarSintoma(k)}>
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="between" style={{ marginBottom: 8 }}>
                <div className="label" style={{ margin: 0 }}>Mapa dos dentes</div>
                <span className="tiny muted">toque no dente</span>
              </div>
              <Odontograma marcados={marcados} selecionado={denteAberto} onSelect={setDenteAberto} />
            </div>
          </div>

          <div className="painel-sticky">
            {convergencias.length > 0 && (
              <div className="card" style={{ marginBottom: 12 }}>
                <div className="label">Convergências corpo-dente</div>
                <div className="stack">
                  {convergencias.map((c) => (
                    <div key={c.id} className="small">
                      <b>{c.info.label}</b>{' '}
                      {c.dentes.length
                        ? <span className="tag" style={{ background: '#FFF1E4', color: '#8A5223' }}>dentes {c.dentes.join(', ')}</span>
                        : <span className="muted">— nenhum dente marcado converge</span>}
                      <div className="muted tiny" style={{ marginTop: 2 }}>Ponte emocional: {c.info.ponte}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="section-title" style={{ marginTop: 0 }}>Raio-X biocibernético</div>
            {l.achados.length === 0 ? (
              <div className="card empty small">Marque um dente no mapa para ver Elemento, meridianos, vértebras e tema emocional.</div>
            ) : (
              <div className="stack">
                {l.achados.map((a) => (
                  <FichaDente
                    key={a.dente}
                    numero={a.dente}
                    condicao={a.condicao}
                    notas={a.notas}
                    compacta
                    acoes={<button className="btn" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => setDenteAberto(a.dente)}>Alterar</button>}
                  />
                ))}
              </div>
            )}
            <button className="btn btn-primary btn-full" style={{ marginTop: 14 }} onClick={() => irPara(2)}>
              Próximo: perguntas
            </button>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------ Etapa 2 */}
      {passo === 2 && (
        <div className="stack">
          {perguntas.length === 0 && (
            <div className="card empty small">Marque dentes ou sinais no corpo na etapa 1 para receber perguntas sugeridas.</div>
          )}
          {perguntas.map((p) => (
            <div className="card" key={p.id}>
              <div style={{ fontWeight: 600 }}>{p.texto}</div>
              <div className="tiny muted" style={{ margin: '2px 0 8px' }}>{p.origem}</div>
              <textarea
                className="input"
                style={{ minHeight: 60 }}
                placeholder="Resposta da pessoa"
                value={l.respostas[p.texto] || ''}
                onChange={(e) => mudar({ respostas: { ...l.respostas, [p.texto]: e.target.value } })}
              />
            </div>
          ))}
          <div className="card">
            <label className="label" htmlFor="l-perc">Suas percepções da sessão</label>
            <textarea id="l-perc" className="input" value={l.percepcoes} onChange={(e) => mudar({ percepcoes: e.target.value })} />
          </div>
          <div className="row">
            <button className="btn" style={{ flex: 1 }} onClick={() => irPara(1)}>Voltar</button>
            <button className="btn btn-primary" style={{ flex: 2 }} onClick={() => irPara(3)}>Próximo: roteiro</button>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------ Etapa 3 */}
      {passo === 3 && !r && (
        <div className="card" style={{ textAlign: 'center', padding: 24 }}>
          <Sparkles size={28} color="var(--primary)" />
          <p className="small muted">
            {l.achados.length} dente(s) e {l.sintomas.length} sinal(is) marcados. O roteiro é montado na hora, sem internet, e você pode editar tudo depois.
          </p>
          <button className="btn btn-primary btn-full" onClick={gerar}>Gerar roteiro integrado</button>
        </div>
      )}

      {passo === 3 && r && (
        <div className="stack">
          <div className="print-only">
            <div className="f-display" style={{ fontSize: 20, fontWeight: 700 }}>Roteiro integrado — Biocibernética Bucal</div>
            <div className="small">
              {cliente ? cliente.nome : l.titulo || 'Leitura de estudo'} · {dataBR(l.criado_em)}
            </div>
            <div className="tiny" style={{ marginTop: 6, fontStyle: 'italic' }}>{AVISO}</div>
          </div>

          <div className="card">
            <div className="row wrap" style={{ gap: 6 }}>
              {r.dentesChave?.length > 0 && <span className="tag">Dente-chave {r.dentesChave[0]}</span>}
              {r.elementoPrincipal && (
                <span className="tag" style={{ background: ELEMENTOS[r.elementoPrincipal].cor, color: '#fff' }}>
                  {ELEMENTOS[r.elementoPrincipal].nome}
                </span>
              )}
              {r.quadranteDominante && <span className="tag">{QUADRANTES[r.quadranteDominante].id}</span>}
              <select
                className="input no-print"
                style={{ width: 'auto', padding: '4px 8px', fontSize: 12, marginLeft: 'auto' }}
                value={l.status}
                onChange={(e) => gravar({ status: e.target.value })}
                aria-label="Status"
              >
                {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </div>
          </div>

          <RaioNascimentoCard nascimento={nascimento} />

          <div className="card">
            <div className="section-title" style={{ marginTop: 0 }}>1. Leitura sistêmica e dente-chave</div>
            <CampoTexto value={r.textos.leitura} onChange={(v) => mudarTexto('leitura', v)} />
          </div>

          {r.textos.convergencias && (
            <div className="card">
              <div className="section-title" style={{ marginTop: 0 }}>Convergências corpo-dente</div>
              <CampoTexto value={r.textos.convergencias} onChange={(v) => mudarTexto('convergencias', v)} minHeight={160} />
            </div>
          )}

          <div className="card">
            <div className="section-title" style={{ marginTop: 0 }}>2. Roteiro de fluxoterapia</div>
            <CampoTexto value={r.textos.fluxo} onChange={(v) => mudarTexto('fluxo', v)} minHeight={200} />
            <button className="btn btn-soft btn-full no-print" style={{ marginTop: 8 }} onClick={() => setGuia(true)}>
              <Wind size={16} /> Guia de respiração
            </button>
          </div>

          <div className="card">
            <div className="section-title" style={{ marginTop: 0 }}>3. Harmonização pelos Sete Raios</div>
            <div className="stack">
              {r.raios.map((x) => {
                const raio = RAIOS[x.raio]
                return (
                  <div key={x.papel} className="raio-card" style={{ background: raio.cor }}>
                    <div className="papel">Raio {x.papel}</div>
                    <div className="f-display" style={{ fontWeight: 700, fontSize: 16 }}>{raio.nome}</div>
                    <div className="small">{raio.mestre} · {raio.arcanjo} · Chakra {raio.chakra}</div>
                    <div className="small" style={{ marginTop: 4 }}>{raio.foco}</div>
                    <div className="tiny" style={{ marginTop: 4, opacity: 0.85 }}>Por quê: {x.motivo}</div>
                  </div>
                )
              })}
            </div>
            <div className="label" style={{ marginTop: 14 }}>Chakras-alvo no corpo</div>
            <MapaCorpo raios={r.raios} />
            <div className="label" style={{ marginTop: 14 }}>Visualização guiada (para ler ao final da sessão)</div>
            <CampoTexto value={r.textos.visualizacao} onChange={(v) => mudarTexto('visualizacao', v)} minHeight={180} />
            <LeitorVoz texto={r.textos.visualizacao} />
          </div>

          <div className="card">
            <div className="section-title" style={{ marginTop: 0 }}>4. Observações e encaminhamentos</div>
            <CampoTexto value={r.textos.observacoes} onChange={(v) => mudarTexto('observacoes', v)} />
          </div>

          <button
            className="card between no-print"
            style={{ width: '100%', textAlign: 'left', background: 'var(--primary-soft)', borderColor: '#D8CCEA' }}
            onClick={() => { gravar(); setModo('retornos'); window.scrollTo(0, 0) }}
          >
            <div className="row" style={{ gap: 10 }}>
              <Activity size={20} color="var(--primary)" />
              <div>
                <div style={{ fontWeight: 700, color: 'var(--primary)' }}>Retornos de fluxoterapia</div>
                <div className="small muted">
                  {(l.retornos || []).length
                    ? `${l.retornos.length} sessão(ões) · gráfico de evolução e relatório`
                    : 'Registrar evolução emocional, postural e energética'}
                </div>
              </div>
            </div>
            <ChevronRight size={18} className="muted" />
          </button>

          <div className="card">
            <div className="section-title" style={{ marginTop: 0 }}>Evolução pós-sessão</div>
            {(l.evolucoes || []).length === 0 && <div className="small muted">Nenhuma evolução registrada.</div>}
            <div className="stack">
              {(l.evolucoes || []).map((e) => (
                <div key={e.id} className="between" style={{ alignItems: 'flex-start', borderBottom: '1px solid var(--line)', paddingBottom: 8 }}>
                  <div>
                    <div className="tiny muted f-mono">{dataBR(e.data)}</div>
                    <div className="small" style={{ whiteSpace: 'pre-wrap' }}>{e.texto}</div>
                  </div>
                  <button className="icon-btn no-print" onClick={() => removerEvolucao(e.id)} aria-label="Apagar evolução"><Trash2 size={15} /></button>
                </div>
              ))}
            </div>
            <div className="no-print" style={{ marginTop: 10 }}>
              <textarea
                className="input"
                style={{ minHeight: 60 }}
                placeholder="Como a pessoa respondeu? (bocejos, relaxamento da ATM, alívio postural...)"
                value={novaEvolucao}
                onChange={(e) => setNovaEvolucao(e.target.value)}
              />
              <button className="btn btn-soft btn-full" style={{ marginTop: 8 }} onClick={adicionarEvolucao}>
                <Plus size={15} /> Registrar evolução
              </button>
            </div>
          </div>

          {l.achados.length > 0 && (
            <div className="print-only">
              <div className="section-title">Dentes marcados</div>
              {l.achados.map((a) => (
                <div key={a.dente} className="small">
                  {a.dente} — {DENTES[a.dente].nome} · {ELEMENTOS[DENTES[a.dente].elemento].nome} · {CONDICOES[a.condicao].label}
                </div>
              ))}
            </div>
          )}

          <div className="no-print stack">
            {msg && <div className="small" style={{ color: 'var(--primary)', fontWeight: 600, textAlign: 'center' }}>{msg}</div>}
            <button className="btn btn-primary btn-full" onClick={() => { gravar(); avisar('Leitura salva neste aparelho.') }}>
              <Check size={16} /> Salvar
            </button>
            <button className="btn btn-soft btn-full" onClick={() => { gravar(); setModo('cliente'); window.scrollTo(0, 0) }}>
              <Gift size={15} /> Material para o cliente levar
            </button>
            <div className="row">
              <button className="btn" style={{ flex: 1 }} onClick={() => window.print()}><Printer size={15} /> PDF / Imprimir</button>
              <button className="btn" style={{ flex: 1 }} onClick={gerar}><RefreshCw size={15} /> Gerar de novo</button>
            </div>
            <button className="btn btn-danger btn-full" style={{ border: 'none', background: 'none' }} onClick={excluir}>
              Excluir leitura
            </button>
          </div>
        </div>
      )}

      {termo && cliente && (
        <TermoConsentimento
          cliente={cliente}
          onClose={() => setTermo(false)}
          onAceitar={(c) => { onSalvarCliente({ ...cliente, consentimento: c }); setTermo(false) }}
        />
      )}

      {guia && (
        <GuiaRespiracao
          padraoInicial={PADRAO_POR_CONDICAO[l.achados.find((a) => a.dente === r?.dentesChave?.[0])?.condicao] || 'dispersao'}
          onClose={() => setGuia(false)}
        />
      )}

      {denteAberto && (
        <EscolherCondicao
          numero={denteAberto}
          atual={l.achados.find((a) => a.dente === denteAberto)}
          onClose={() => setDenteAberto(null)}
          onSalvar={marcarDente}
        />
      )}
    </div>
  )
}

function EscolherCondicao({ numero, atual, onClose, onSalvar }) {
  const [condicao, setCondicao] = useState(atual?.condicao || '')
  const [notas, setNotas] = useState(atual?.notas || '')
  return (
    <Modal title={`Dente ${numero}`} onClose={onClose}>
      <FichaDente numero={numero} compacta />
      <div className="label" style={{ marginTop: 14 }}>O que a pessoa relata nesse dente?</div>
      <div className="row wrap" style={{ gap: 6 }}>
        {Object.entries(CONDICOES).map(([k, c]) => (
          <button key={k} type="button" className={`chip${condicao === k ? ' on' : ''}`} onClick={() => setCondicao(k)}>
            {c.label}
          </button>
        ))}
      </div>
      <div className="field" style={{ marginTop: 12 }}>
        <label className="label" htmlFor="d-notas">Observação (opcional)</label>
        <input id="d-notas" className="input" value={notas} onChange={(e) => setNotas(e.target.value)} />
      </div>
      <button className="btn btn-primary btn-full" disabled={!condicao} onClick={() => onSalvar(numero, condicao, notas.trim())}>
        Marcar dente
      </button>
      {atual && (
        <button className="btn btn-danger btn-full" style={{ marginTop: 8, border: 'none', background: 'none' }} onClick={() => onSalvar(numero, null)}>
          Desmarcar
        </button>
      )}
    </Modal>
  )
}
