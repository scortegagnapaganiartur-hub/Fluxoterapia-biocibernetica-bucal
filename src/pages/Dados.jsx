import { useState } from 'react'
import { Download, Upload } from 'lucide-react'
import { exportarBackup, lerBackup, restaurarFotos } from '../lib/storage'
import { AVISO } from '../data/baseConhecimento'
import CardNuvem from '../components/CardNuvem'

export default function Dados({ dados, onImportar, nuvem }) {
  const [msg, setMsg] = useState('')
  const [erro, setErro] = useState('')

  async function importar(e) {
    const arquivo = e.target.files?.[0]
    e.target.value = ''
    if (!arquivo) return
    setMsg('')
    setErro('')
    try {
      const { fotos, ...novos } = await lerBackup(arquivo)
      if (!window.confirm(`Substituir os dados deste aparelho por ${novos.clientes.length} cliente(s) e ${novos.leituras.length} leitura(s) do backup?`)) return
      await restaurarFotos(fotos)
      onImportar(novos)
      setMsg('Backup restaurado.')
    } catch (err) {
      setErro(err?.message || 'Não foi possível ler esse arquivo.')
    }
  }

  function apagarTudo() {
    if (!window.confirm('Apagar TODOS os clientes e leituras deste aparelho? Faça um backup antes. Não dá para desfazer.')) return
    restaurarFotos([])
    const agora = new Date().toISOString()
    const removidos = { ...(dados.removidos || {}) }
    for (const x of [...dados.clientes, ...dados.leituras]) removidos[x.id] = agora
    onImportar({ ...dados, clientes: [], leituras: [], removidos })
    setMsg('Dados apagados.')
  }

  return (
    <div className="page">
      <div className="page-title">Backup</div>
      <div className="small muted">
        {nuvem?.usuario ? 'Seus dados estão neste aparelho e na nuvem. O backup em arquivo continua útil como cópia extra.' : 'Os dados ficam só neste aparelho. Se trocar de celular ou limpar os dados do navegador, eles se perdem — por isso faça backup de vez em quando (ou ative a nuvem).'}
      </div>

      {nuvem && <div style={{ marginTop: 14 }}><CardNuvem nuvem={nuvem} /></div>}

      <div className="card" style={{ marginTop: 14 }}>
        <div className="f-mono" style={{ fontSize: 13 }}>
          {dados.clientes.length} cliente(s) · {dados.leituras.length} leitura(s)
        </div>
      </div>

      <div className="stack" style={{ marginTop: 14 }}>
        <button className="btn btn-primary btn-full" onClick={async () => { setMsg('Preparando o arquivo...'); await exportarBackup(dados); setMsg('Arquivo de backup baixado.') }}>
          <Download size={16} /> Baixar backup
        </button>
        <label className="btn btn-full">
          <Upload size={16} /> Restaurar backup
          <input type="file" accept="application/json,.json" onChange={importar} style={{ display: 'none' }} />
        </label>
        {msg && <div className="small" style={{ color: 'var(--primary)', fontWeight: 600 }}>{msg}</div>}
        {erro && <div className="small" style={{ color: 'var(--error)' }}>{erro}</div>}
        <div className="small muted">
          O arquivo de backup tem dados pessoais dos seus clientes. Guarde em local seguro e não compartilhe.
        </div>
      </div>

      <div className="section-title">Sobre</div>
      <div className="card small">{AVISO}</div>

      <button className="btn btn-danger btn-full" style={{ marginTop: 24, border: 'none', background: 'none' }} onClick={apagarTudo}>
        Apagar todos os dados deste aparelho
      </button>
    </div>
  )
}
