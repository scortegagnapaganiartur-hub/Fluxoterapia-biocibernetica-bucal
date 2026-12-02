import { useEffect, useMemo, useState } from 'react'
import { Users, BookOpen, HardDrive } from 'lucide-react'
import { carregar, salvar } from './lib/storage'
import { aplicarPersonalizacao } from './lib/personalizacao'
import useNuvem from './lib/useNuvem'
import { AVISO } from './data/baseConhecimento'
import Clientes from './pages/Clientes'
import ClienteDetalhe from './pages/ClienteDetalhe'
import Leitura from './pages/Leitura'
import Estudo from './pages/Estudo'
import Dados from './pages/Dados'

const ABAS = [
  ['clientes', 'Clientes', Users],
  ['estudo', 'Estudo', BookOpen],
  ['dados', 'Backup', HardDrive],
]

export default function App() {
  const [dados, setDados] = useState(carregar)
  const [aba, setAba] = useState('clientes')
  // tela dentro da aba Clientes: { tipo: 'lista' } | { tipo: 'cliente', id } | { tipo: 'leitura', id, clienteId, voltar }
  const [tela, setTela] = useState({ tipo: 'lista' })
  const [erroSalvar, setErroSalvar] = useState(false)

  // aplica os textos editados antes de qualquer tela ler a base
  useMemo(() => aplicarPersonalizacao(dados.personalizacao), [dados.personalizacao])

  function personalizar(tipo, chave, valor) {
    setDados((d) => {
      const p = { ...(d.personalizacao || {}) }
      const grupo = { ...(p[tipo] || {}) }
      if (valor) grupo[chave] = valor
      else delete grupo[chave]
      p[tipo] = grupo
      return { ...d, personalizacao: p, personalizacao_em: new Date().toISOString() }
    })
  }

  useEffect(() => {
    setErroSalvar(!salvar(dados))
  }, [dados])

  const nuvem = useNuvem(dados, setDados)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [aba, tela])

  function salvarCliente(clienteSemData) {
    const cliente = { ...clienteSemData, atualizado_em: new Date().toISOString() }
    setDados((d) => {
      const existe = d.clientes.some((c) => c.id === cliente.id)
      return {
        ...d,
        clientes: existe ? d.clientes.map((c) => (c.id === cliente.id ? cliente : c)) : [...d.clientes, cliente],
      }
    })
  }

  function excluirCliente(id) {
    const agora = new Date().toISOString()
    setDados((d) => {
      const removidos = { ...(d.removidos || {}), [id]: agora }
      for (const l of d.leituras) if (l.cliente_id === id) removidos[l.id] = agora
      return {
        ...d,
        clientes: d.clientes.filter((c) => c.id !== id),
        leituras: d.leituras.filter((l) => l.cliente_id !== id),
        removidos,
      }
    })
  }

  function salvarLeitura(leitura) {
    setDados((d) => {
      const existe = d.leituras.some((l) => l.id === leitura.id)
      return {
        ...d,
        leituras: existe ? d.leituras.map((l) => (l.id === leitura.id ? leitura : l)) : [...d.leituras, leitura],
      }
    })
  }

  function excluirLeitura(id) {
    setDados((d) => ({ ...d, leituras: d.leituras.filter((l) => l.id !== id), removidos: { ...(d.removidos || {}), [id]: new Date().toISOString() } }))
  }

  function trocarAba(nova) {
    setAba(nova)
    if (nova === 'clientes') setTela({ tipo: 'lista' })
  }

  let conteudo = null
  if (aba === 'estudo') conteudo = <Estudo personalizacao={dados.personalizacao} onPersonalizar={personalizar} />
  else if (aba === 'dados') conteudo = <Dados dados={dados} onImportar={setDados} nuvem={nuvem} />
  else if (tela.tipo === 'cliente') {
    const cliente = dados.clientes.find((c) => c.id === tela.id)
    conteudo = cliente ? (
      <ClienteDetalhe
        cliente={cliente}
        leituras={dados.leituras.filter((l) => l.cliente_id === cliente.id)}
        onVoltar={() => setTela({ tipo: 'lista' })}
        onSalvar={salvarCliente}
        onExcluir={(id) => { excluirCliente(id); setTela({ tipo: 'lista' }) }}
        onAbrirLeitura={(id) => setTela({ tipo: 'leitura', chave: Date.now(), id, clienteId: cliente.id, voltar: { tipo: 'cliente', id: cliente.id } })}
        onNovaLeitura={() => setTela({ tipo: 'leitura', chave: Date.now(), id: null, clienteId: cliente.id, voltar: { tipo: 'cliente', id: cliente.id } })}
      />
    ) : null
  } else if (tela.tipo === 'leitura') {
    const existente = tela.id ? dados.leituras.find((l) => l.id === tela.id) : null
    conteudo = (
      <Leitura
        key={tela.chave}
        inicial={existente}
        clienteId={tela.clienteId}
        clientes={dados.clientes}
        onSalvarCliente={salvarCliente}
        onSalvar={salvarLeitura}
        onExcluir={(id) => { excluirLeitura(id); setTela(tela.voltar || { tipo: 'lista' }) }}
        onVoltar={() => setTela(tela.voltar || { tipo: 'lista' })}
      />
    )
  }
  if (!conteudo) {
    conteudo = (
      <Clientes
        clientes={dados.clientes}
        leituras={dados.leituras}
        onAbrir={(id) => setTela({ tipo: 'cliente', id })}
        onSalvarCliente={salvarCliente}
        onAbrirLeitura={(l) => setTela({ tipo: 'leitura', chave: Date.now(), id: l.id, clienteId: l.cliente_id, voltar: { tipo: 'lista' } })}
        onNovaLeitura={() => setTela({ tipo: 'leitura', chave: Date.now(), id: null, clienteId: null, voltar: { tipo: 'lista' } })}
        onIrBackup={() => setAba('dados')}
      />
    )
  }

  return (
    <div className="app">
      {erroSalvar && (
        <div className="no-print" style={{ background: 'var(--error)', color: '#fff', padding: '8px 16px', fontSize: 12.5 }}>
          Não foi possível salvar neste aparelho (memória do navegador cheia ou bloqueada). Faça um backup na aba Backup.
        </div>
      )}
      {conteudo}
      <div className="aviso">{AVISO}</div>
      <nav className="bottom-nav">
        {ABAS.map(([key, label, Icon]) => (
          <button key={key} className={aba === key ? 'on' : ''} onClick={() => trocarAba(key)}>
            <Icon size={21} />
            {label}
          </button>
        ))}
      </nav>
    </div>
  )
}
