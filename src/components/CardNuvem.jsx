import { useState } from 'react'
import { Cloud, CloudOff, RefreshCw, LogOut } from 'lucide-react'
import { supabase } from '../lib/nuvem'

function quando(iso) {
  if (!iso) return 'nunca'
  const d = new Date(iso)
  const p = (n) => String(n).padStart(2, '0')
  return `${p(d.getDate())}/${p(d.getMonth() + 1)} às ${p(d.getHours())}:${p(d.getMinutes())}`
}

export default function CardNuvem({ nuvem }) {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [msg, setMsg] = useState('')
  const [erro, setErro] = useState('')
  const [ocupado, setOcupado] = useState(false)

  if (!nuvem.configurada) {
    return (
      <div className="card row" style={{ alignItems: 'flex-start' }}>
        <CloudOff size={18} className="muted" />
        <div className="small muted">
          A sincronização na nuvem ainda não foi ativada neste app. Enquanto isso, use o backup em arquivo abaixo.
        </div>
      </div>
    )
  }

  async function entrar(e, criar) {
    e?.preventDefault()
    setErro('')
    setMsg('')
    if (!email.trim() || senha.length < 6) { setErro('Informe o e-mail e uma senha com pelo menos 6 caracteres.'); return }
    setOcupado(true)
    const fn = criar ? supabase.auth.signUp : supabase.auth.signInWithPassword
    const { data, error } = await fn.call(supabase.auth, { email: email.trim(), password: senha })
    setOcupado(false)
    if (error) { setErro(criar ? 'Não foi possível criar a conta. Talvez esse e-mail já esteja cadastrado.' : 'E-mail ou senha incorretos (ou o e-mail ainda não foi confirmado).'); return }
    if (criar && !data.session) setMsg('Conta criada. Abra o e-mail de confirmação que chegou e depois entre aqui.')
    setSenha('')
  }

  if (!nuvem.usuario) {
    return (
      <div className="card">
        <div className="row" style={{ gap: 8, marginBottom: 8 }}>
          <Cloud size={18} color="var(--primary)" />
          <b>Sincronizar na nuvem</b>
        </div>
        <div className="small muted" style={{ marginBottom: 10 }}>
          Entre com a sua conta para usar os mesmos clientes, leituras e fotos no celular e no notebook. Use a mesma conta em todos os aparelhos.
        </div>
        <form onSubmit={(e) => entrar(e, false)}>
          <input className="input" type="email" autoComplete="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} style={{ marginBottom: 8 }} />
          <input className="input" type="password" autoComplete="current-password" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} style={{ marginBottom: 8 }} />
          {erro && <div className="small" style={{ color: 'var(--error)', marginBottom: 8 }}>{erro}</div>}
          {msg && <div className="small" style={{ color: 'var(--primary)', marginBottom: 8 }}>{msg}</div>}
          <div className="row">
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={ocupado}>Entrar</button>
            <button type="button" className="btn" style={{ flex: 1 }} disabled={ocupado} onClick={(e) => entrar(e, true)}>Criar conta</button>
          </div>
        </form>
      </div>
    )
  }

  const { estado } = nuvem
  return (
    <div className="card">
      <div className="between">
        <div className="row" style={{ gap: 8 }}>
          <Cloud size={18} color="var(--primary)" />
          <b>Nuvem ativa</b>
        </div>
        <button className="icon-btn" onClick={() => { if (window.confirm('Sair da conta neste aparelho? Os dados continuam aqui e na nuvem.')) supabase.auth.signOut() }} aria-label="Sair da conta">
          <LogOut size={16} />
        </button>
      </div>
      <div className="small muted" style={{ marginTop: 4 }}>{nuvem.usuario.email}</div>
      <div className="small" style={{ marginTop: 8 }}>
        {estado.status === 'sincronizando' ? 'Sincronizando...' : `Última sincronização: ${quando(estado.ultima)}`}
      </div>
      {estado.erro && <div className="small" style={{ color: 'var(--error)', marginTop: 4 }}>{estado.erro}</div>}
      <button className="btn btn-soft btn-full" style={{ marginTop: 10 }} onClick={nuvem.sincronizarAgora} disabled={estado.status === 'sincronizando'}>
        <RefreshCw size={15} /> Sincronizar agora
      </button>
      <div className="tiny muted" style={{ marginTop: 6 }}>O app sincroniza sozinho alguns segundos depois de cada alteração e sempre que você volta para ele.</div>
    </div>
  )
}
