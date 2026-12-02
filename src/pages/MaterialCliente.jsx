import { ChevronLeft, Printer } from 'lucide-react'
import { AVISO, RAIOS } from '../data/baseConhecimento'
import { RAIO_NASCIMENTO, calcularRaioNascimento } from '../data/raioNascimento'
import { PADROES, PADRAO_POR_CONDICAO } from '../components/GuiaRespiracao'
import { dataBR, hojeISO } from '../lib/storage'

function addDias(iso, dias) {
  const [a, m, d] = iso.split('-').map(Number)
  const dt = new Date(a, m - 1, d + dias)
  const p = (n) => String(n).padStart(2, '0')
  return `${dt.getFullYear()}-${p(dt.getMonth() + 1)}-${p(dt.getDate())}`
}

// Material simples para o cliente levar para casa — sem a parte técnica.
export default function MaterialCliente({ leitura, cliente, nascimento, onVoltar }) {
  const r = leitura.roteiro
  const nasc = calcularRaioNascimento(nascimento)
  const raioN = nasc ? RAIOS[nasc.raio] : null
  const infoN = nasc ? RAIO_NASCIMENTO[nasc.raio] : null
  const principal = r?.raios?.[0] ? RAIOS[r.raios[0].raio] : null
  const condChave = leitura.achados.find((a) => a.dente === r?.dentesChave?.[0])?.condicao
  const padrao = PADROES[PADRAO_POR_CONDICAO[condChave] || 'dispersao']
  const ultimo = [...(leitura.retornos || [])].sort((a, b) => b.numero - a.numero)[0]
  const proxima = ultimo?.proxima_dias ? addDias(ultimo.data, ultimo.proxima_dias) : null

  return (
    <div className="page" style={{ maxWidth: 720, margin: '0 auto' }}>
      <div className="no-print between" style={{ marginBottom: 12 }}>
        <button className="icon-btn small" onClick={onVoltar} style={{ paddingLeft: 0 }}><ChevronLeft size={18} /> Leitura</button>
        <button className="btn btn-primary" onClick={() => window.print()}><Printer size={15} /> PDF / Imprimir</button>
      </div>
      <div className="no-print small muted" style={{ marginBottom: 12 }}>
        Esta é a versão para entregar à pessoa: só o Raio, a visualização e a respiração para casa, sem os detalhes técnicos da leitura.
      </div>

      <div className="card" style={{ textAlign: 'center', background: 'linear-gradient(160deg, #F3EEFA, #fff)' }}>
        <div className="f-display" style={{ fontSize: 22, fontWeight: 700, color: 'var(--primary)' }}>Seu caminho de harmonização</div>
        <div className="small muted">{cliente?.nome || leitura.titulo || ''} · {dataBR(hojeISO())}</div>
      </div>

      {raioN && (
        <div className="card" style={{ marginTop: 12, breakInside: 'avoid' }}>
          <div className="raio-card" style={{ background: raioN.cor }}>
            <div className="papel">Seu Raio de nascimento</div>
            <div className="f-display" style={{ fontWeight: 700, fontSize: 18 }}>{raioN.nome}</div>
            <div className="small">{infoN.essencia}</div>
          </div>
          <div className="label" style={{ marginTop: 10 }}>Seus potenciais</div>
          <ul className="small" style={{ margin: 0, paddingLeft: 18 }}>
            {infoN.equilibrio.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <div className="label" style={{ marginTop: 10 }}>Sinais de que essa energia pede cuidado</div>
          <ul className="small" style={{ margin: 0, paddingLeft: 18 }}>
            {[infoN.fascinio[0], infoN.fascinio[1], infoN.depressivo[0], infoN.depressivo[1]].map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      )}

      {principal && (
        <div className="card" style={{ marginTop: 12, breakInside: 'avoid' }}>
          <div className="row" style={{ gap: 8 }}>
            <i style={{ width: 14, height: 14, borderRadius: '50%', background: principal.cor, display: 'inline-block' }} />
            <div className="section-title" style={{ margin: 0 }}>Sua cor para esta fase: {principal.nome.split(' — ')[1]}</div>
          </div>
          <div className="small" style={{ marginTop: 6 }}>{principal.foco}</div>
          <div className="label" style={{ marginTop: 10 }}>Visualização para fazer em casa</div>
          <div className="small" style={{ whiteSpace: 'pre-wrap' }}>{r.textos.visualizacao}</div>
        </div>
      )}

      <div className="card" style={{ marginTop: 12, breakInside: 'avoid' }}>
        <div className="section-title" style={{ marginTop: 0 }}>Respiração para casa</div>
        <div className="small"><b>{padrao.nome}</b> — 3 minutos, uma ou duas vezes ao dia, sentado(a) com os pés no chão.</div>
        <ol className="small" style={{ margin: '6px 0 0', paddingLeft: 18 }}>
          {padrao.fases.map(([rotulo, seg]) => <li key={rotulo}>{rotulo}: {seg} segundos</li>)}
        </ol>
      </div>

      {proxima && (
        <div className="card" style={{ marginTop: 12 }}>
          <div className="small"><b>Próxima sessão:</b> por volta de {dataBR(proxima)}</div>
        </div>
      )}

      <div className="tiny muted" style={{ marginTop: 14, fontStyle: 'italic', textAlign: 'center' }}>{AVISO}</div>
    </div>
  )
}
