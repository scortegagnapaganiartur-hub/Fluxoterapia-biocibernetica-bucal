import { useCallback, useEffect, useRef, useState } from 'react'
import { supabase, nuvemConfigurada, sincronizar, ultimaSync } from './nuvem'

// Sincroniza em segundo plano: ao entrar, ao voltar para o app e alguns
// segundos depois de cada alteração.
export default function useNuvem(dados, setDados) {
  const [usuario, setUsuario] = useState(null)
  const [estado, setEstado] = useState({ status: 'parado', erro: '', ultima: ultimaSync() })
  const dadosRef = useRef(dados)
  const pularProxima = useRef(false)
  const rodando = useRef(false)
  dadosRef.current = dados

  useEffect(() => {
    if (!nuvemConfigurada) return undefined
    supabase.auth.getSession().then(({ data }) => setUsuario(data.session?.user || null))
    const { data: sub } = supabase.auth.onAuthStateChange((_e, sessao) => setUsuario(sessao?.user || null))
    return () => sub.subscription.unsubscribe()
  }, [])

  const sincronizarAgora = useCallback(async () => {
    if (!nuvemConfigurada || rodando.current) return
    rodando.current = true
    setEstado((e) => ({ ...e, status: 'sincronizando', erro: '' }))
    try {
      const juntos = await sincronizar(dadosRef.current)
      if (JSON.stringify(juntos) !== JSON.stringify(dadosRef.current)) {
        pularProxima.current = true
        setDados(juntos)
      }
      setEstado({ status: 'ok', erro: '', ultima: ultimaSync() })
    } catch (err) {
      setEstado((e) => ({ ...e, status: 'erro', erro: navigator.onLine ? (err?.message || 'Falha ao sincronizar.') : 'Sem internet — sincroniza quando voltar.' }))
    } finally {
      rodando.current = false
    }
  }, [setDados])

  // ao entrar na conta
  useEffect(() => { if (usuario) sincronizarAgora() }, [usuario, sincronizarAgora])

  // depois de cada alteração (espera 4s parado)
  useEffect(() => {
    if (!usuario) return undefined
    if (pularProxima.current) { pularProxima.current = false; return undefined }
    const t = setTimeout(sincronizarAgora, 4000)
    return () => clearTimeout(t)
  }, [dados, usuario, sincronizarAgora])

  // ao voltar para o app
  useEffect(() => {
    if (!usuario) return undefined
    const f = () => { if (document.visibilityState === 'visible') sincronizarAgora() }
    document.addEventListener('visibilitychange', f)
    window.addEventListener('online', f)
    return () => { document.removeEventListener('visibilitychange', f); window.removeEventListener('online', f) }
  }, [usuario, sincronizarAgora])

  return { configurada: nuvemConfigurada, usuario, estado, sincronizarAgora }
}
