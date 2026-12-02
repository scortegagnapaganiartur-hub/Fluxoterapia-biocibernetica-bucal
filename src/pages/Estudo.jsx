import { useState } from 'react'
import Odontograma from '../components/Odontograma'
import FichaDente from '../components/FichaDente'
import RaioNascimentoCard from '../components/RaioNascimentoCard'
import EditorTextos from '../components/EditorTextos'
import GuiaRespiracao from '../components/GuiaRespiracao'
import MapaCorpo from '../components/MapaCorpo'
import { original } from '../lib/personalizacao'
import { Pencil, Wind } from 'lucide-react'
import { RAIO_NASCIMENTO } from '../data/raioNascimento'
import { QUADRANTES, ELEMENTOS, CONDICOES, RAIOS, DENTES, ALERTA_GESTANTES, SINTOMAS } from '../data/baseConhecimento'

const SECOES = [
  ['mapa', 'Mapa'],
  ['elementos', 'Elementos'],
  ['quadrantes', 'Quadrantes'],
  ['dinamicas', 'Dinâmicas'],
  ['convergencias', 'Corpo × dentes'],
  ['raios', 'Raios'],
  ['nascimento', 'Raio de nascimento'],
  ['chakras', 'Chakras'],
]

const CAMPOS = {
  dentes: [{ chave: 'tema', label: 'Tema emocional' }, { chave: 'resumo', label: 'Resumo psicossomático' }, { chave: 'perguntas', label: 'Perguntas de anamnese', lista: true }],
  raios: [{ chave: 'foco', label: 'Foco do Raio' }, { chave: 'visualizacao', label: 'Visualização guiada' }],
  nascimento: [{ chave: 'equilibrio', label: 'Em equilíbrio — potenciais', lista: true }, { chave: 'fascinio', label: 'Em excesso — fascínio', lista: true }, { chave: 'depressivo', label: 'Em falta — processo depressivo', lista: true }],
}

function BotaoEditar({ onClick, editado, claro }) {
  return (
    <button type="button" onClick={onClick} className="tiny" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: claro ? 'rgba(255,255,255,0.2)' : 'var(--primary-soft)', color: claro ? '#fff' : 'var(--primary)', border: 'none', borderRadius: 999, padding: '4px 10px', fontWeight: 600 }}>
      <Pencil size={12} /> {editado ? 'Editado' : 'Editar'}
    </button>
  )
}

export default function Estudo({ personalizacao = {}, onPersonalizar }) {
  const [secao, setSecao] = useState('mapa')
  const [editor, setEditor] = useState(null) // { tipo, chave, titulo, valores }
  const [guia, setGuia] = useState(false)

  function abrirEditor(tipo, chave, titulo, fonte) {
    const valores = Object.fromEntries(CAMPOS[tipo].map((c) => [c.chave, fonte[c.chave]]))
    setEditor({ tipo, chave: String(chave), titulo, valores })
  }
  const editado = (tipo, chave) => Boolean(personalizacao?.[tipo]?.[String(chave)])
  const [dente, setDente] = useState(11)
  const [data, setData] = useState('')

  return (
    <div className="page">
      <div className="page-title">Estudo</div>
      <div className="small muted">Correspondências da biocibernética bucal, MTC e Sete Raios</div>

      <button className="btn btn-soft btn-full" style={{ marginTop: 12 }} onClick={() => setGuia(true)}>
        <Wind size={16} /> Guia de respiração
      </button>

      <div className="row" style={{ gap: 6, margin: '14px 0', overflowX: 'auto', paddingBottom: 4 }}>
        {SECOES.map(([k, t]) => (
          <button key={k} className={`chip${secao === k ? ' on' : ''}`} style={{ flexShrink: 0 }} onClick={() => setSecao(k)}>{t}</button>
        ))}
      </div>

      {secao === 'mapa' && (
        <div className="grid-leitura">
          <div className="card">
            <Odontograma selecionado={dente} onSelect={setDente} />
          </div>
          <div className="stack">
            <FichaDente numero={dente} />
            <div className="card">
              <div className="between">
                <div className="label" style={{ margin: 0 }}>Perguntas sugeridas</div>
                <BotaoEditar editado={editado('dentes', dente)} onClick={() => abrirEditor('dentes', dente, `Textos do dente ${dente}`, DENTES[dente])} />
              </div>
              <ul className="small" style={{ margin: 0, paddingLeft: 18 }}>
                {DENTES[dente].perguntas.map((p) => <li key={p} style={{ marginBottom: 4 }}>{p}</li>)}
              </ul>
            </div>
          </div>
        </div>
      )}

      {secao === 'elementos' && (
        <div className="stack">
          {Object.values(ELEMENTOS).map((e) => (
            <div key={e.nome} className="card" style={{ borderLeft: `5px solid ${e.cor}` }}>
              <div className="f-display" style={{ fontWeight: 700, fontSize: 16 }}>{e.nome} <span className="small muted">· {e.orgaos}</span></div>
              <div className="small"><b>Dentes:</b> {Object.values(DENTES).filter((d) => ELEMENTOS[d.elemento] === e).map((d) => d.numero).join(', ')}</div>
              <div className="small"><b>Vértebras:</b> {e.vertebras}</div>
              <div className="small"><b>Estruturas:</b> {e.estruturas}</div>
              <div className="small" style={{ marginTop: 6 }}><b>Tema:</b> {e.tema}</div>
              <div className="small" style={{ marginTop: 6 }}><b>Trajeto:</b> {e.trajeto}</div>
              <div className="small"><b>Pontos:</b> {e.pontos.join('; ')}</div>
            </div>
          ))}
          <div className="small muted">⚠ {ALERTA_GESTANTES}</div>
        </div>
      )}

      {secao === 'quadrantes' && (
        <div className="stack">
          {Object.values(QUADRANTES).map((q) => (
            <div key={q.id} className="card">
              <div className="between">
                <div className="f-display" style={{ fontWeight: 700, fontSize: 16 }}>{q.id} · {q.nome}</div>
                <span className="tag">{q.polaridade}</span>
              </div>
              <div className="small muted f-mono">{q.faixa}</div>
              <div className="small" style={{ marginTop: 6 }}>{q.tema}</div>
            </div>
          ))}
        </div>
      )}

      {secao === 'dinamicas' && (
        <div className="stack">
          {Object.values(CONDICOES).map((c) => (
            <div key={c.label} className="card">
              <div style={{ fontWeight: 700 }}>{c.label}</div>
              <div className="small"><b>{c.dinamica}:</b> {c.leitura}.</div>
              <div className="small" style={{ marginTop: 4 }}><b>Estratégia:</b> {c.estrategia}</div>
              <div className="small muted" style={{ marginTop: 4 }}>Peso na escolha do dente-chave: {c.peso} · {c.encaminhamento}</div>
              <div className="small"><b>Respiração:</b> {c.respiracao}</div>
            </div>
          ))}
        </div>
      )}

      {secao === 'convergencias' && (
        <div className="stack">
          {Object.values(SINTOMAS).map((c) => (
            <div key={c.nome} className="card">
              <div style={{ fontWeight: 700 }}>{c.nome}</div>
              <div className="row wrap" style={{ gap: 4, margin: '6px 0' }}>
                {c.elementos.map((e) => <span key={e} className="tag" style={{ background: ELEMENTOS[e].cor, color: '#fff' }}>{ELEMENTOS[e].nome}</span>)}
                <span className="tag">dentes {c.dentes.join(', ')}</span>
              </div>
              <div className="small"><b>Leitura:</b> {c.mecanismo}</div>
              <div className="small" style={{ marginTop: 4 }}><b>Ponte emocional:</b> {c.ponte}</div>
              <div className="small" style={{ marginTop: 4 }}><b>Condução:</b> {c.acao}</div>
              <div className="small" style={{ marginTop: 4 }}><b>Liberação miofascial:</b> {c.miofascial.join('; ')}.</div>
            </div>
          ))}
        </div>
      )}

      {secao === 'raios' && (
        <div className="stack">
          {Object.values(RAIOS).map((r) => (
            <div key={r.numero} className="raio-card" style={{ background: r.cor }}>
              <div className="f-display" style={{ fontWeight: 700, fontSize: 16 }}>{r.nome}</div>
              <div className="small">{r.mestre} · {r.arcanjo} · Chakra {r.chakra}</div>
              <div className="small" style={{ marginTop: 4 }}>{r.foco}</div>
              <div className="small" style={{ marginTop: 6, fontStyle: 'italic', opacity: 0.9 }}>{r.visualizacao}</div>
              <div style={{ marginTop: 8 }}>
                <BotaoEditar claro editado={editado('raios', r.numero)} onClick={() => abrirEditor('raios', r.numero, r.nome, r)} />
              </div>
            </div>
          ))}
        </div>
      )}

      {secao === 'nascimento' && (
        <div className="stack">
          <div className="card">
            <label className="label" htmlFor="e-nasc">Calcular pela data de nascimento</label>
            <input id="e-nasc" type="date" className="input" value={data} onChange={(e) => setData(e.target.value)} />
            <div className="tiny muted" style={{ marginTop: 6 }}>
              Soma de todos os números da data, reduzida a um algarismo. Se der 8 ou 9, diminui 7 (8 → 1º Raio, 9 → 2º Raio).
            </div>
          </div>
          {data ? <RaioNascimentoCard nascimento={data} /> : (
            <div className="stack">
              {Object.entries(RAIO_NASCIMENTO).map(([n, info]) => (
                <div key={n} className="card" style={{ borderLeft: `5px solid ${RAIOS[n].cor}` }}>
                  <div className="between">
                    <div style={{ fontWeight: 700 }}>{RAIOS[n].nome}</div>
                    <BotaoEditar editado={editado('nascimento', n)} onClick={() => abrirEditor('nascimento', n, `Raio de nascimento — ${RAIOS[n].nome}`, info)} />
                  </div>
                  <div className="small muted">{info.essencia}</div>
                  <div className="small" style={{ marginTop: 6 }}><b>Equilíbrio:</b> {info.equilibrio.join('; ')}.</div>
                  <div className="small"><b>Fascínio:</b> {info.fascinio.join('; ')}.</div>
                  <div className="small"><b>Processo depressivo:</b> {info.depressivo.join('; ')}.</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {secao === 'chakras' && (
        <div className="card">
          <MapaCorpo />
        </div>
      )}

      {editor && (
        <EditorTextos
          titulo={editor.titulo}
          campos={CAMPOS[editor.tipo]}
          valores={editor.valores}
          editado={editado(editor.tipo, editor.chave)}
          onSalvar={(v) => {
            const base = original(editor.tipo, editor.chave)
            const diferente = Object.fromEntries(Object.entries(v).filter(([k, val]) => JSON.stringify(val) !== JSON.stringify(base[k])))
            onPersonalizar(editor.tipo, editor.chave, Object.keys(diferente).length ? diferente : null)
            setEditor(null)
          }}
          onRestaurar={() => { onPersonalizar(editor.tipo, editor.chave, null); setEditor(null) }}
          onClose={() => setEditor(null)}
        />
      )}

      {guia && <GuiaRespiracao onClose={() => setGuia(false)} />}
    </div>
  )
}
