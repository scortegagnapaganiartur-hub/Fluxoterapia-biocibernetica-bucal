// Sincronização opcional com a nuvem (Supabase próprio do Biociber — NÃO é o
// banco do Consult.rio). Sem as variáveis VITE_BIOCIBER_SUPABASE_* o app
// continua 100% local, como antes.
//
// Modelo: um documento por usuário (tabela biociber_estado, com RLS) + fotos
// num bucket privado. Ao sincronizar, junta o que está no aparelho com o que
// está na nuvem item por item (o mais recente vence) e respeita exclusões.
import { createClient } from '@supabase/supabase-js'
import { todasFotos, lerFoto, substituirFotos } from './fotos'

const URL_ = import.meta.env.VITE_BIOCIBER_SUPABASE_URL
const CHAVE = import.meta.env.VITE_BIOCIBER_SUPABASE_ANON_KEY
const BUCKET = 'biociber-fotos'

export const nuvemConfigurada = Boolean(URL_ && CHAVE)
export const supabase = nuvemConfigurada
  ? createClient(URL_, CHAVE, { auth: { persistSession: true, storageKey: 'biociber-auth' } })
  : null

// ---------------------------------------------------------------------------
// Junção (merge)
// ---------------------------------------------------------------------------
const ts = (x) => x?.atualizado_em || x?.criado_em || ''

function juntarLista(a = [], b = [], removidos = {}) {
  const mapa = new Map()
  for (const item of [...a, ...b]) {
    if (removidos[item.id]) continue
    const atual = mapa.get(item.id)
    if (!atual || ts(item) > ts(atual)) mapa.set(item.id, item)
  }
  return [...mapa.values()]
}

export function juntar(local, remoto) {
  if (!remoto) return local
  const removidos = { ...(remoto.removidos || {}), ...(local.removidos || {}) }
  const persLocalMaisNova = (local.personalizacao_em || '') >= (remoto.personalizacao_em || '')
  return {
    clientes: juntarLista(local.clientes, remoto.clientes, removidos),
    leituras: juntarLista(local.leituras, remoto.leituras, removidos),
    personalizacao: persLocalMaisNova ? local.personalizacao || {} : remoto.personalizacao || {},
    personalizacao_em: persLocalMaisNova ? local.personalizacao_em || '' : remoto.personalizacao_em || '',
    removidos,
  }
}

// ---------------------------------------------------------------------------
// Fotos
// ---------------------------------------------------------------------------
function idsDeFotos(dados) {
  const ids = new Set()
  for (const l of dados.leituras || []) for (const r of l.retornos || []) for (const id of Object.values(r.fotos || {})) ids.add(id)
  return ids
}

async function dataUrlParaBlob(d) {
  return (await fetch(d)).blob()
}

function blobParaDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(r.result)
    r.onerror = () => reject(r.error)
    r.readAsDataURL(blob)
  })
}

async function sincronizarFotos(uid, dados) {
  const usadas = idsDeFotos(dados)
  const locais = await todasFotos()
  const idsLocais = new Set(locais.map((f) => f.id))
  const { data: lista } = await supabase.storage.from(BUCKET).list(uid, { limit: 1000 })
  const idsRemotos = new Set((lista || []).map((o) => o.name.replace(/\.jpg$/, '')))

  // sobe as que só estão aqui
  for (const id of usadas) {
    if (idsLocais.has(id) && !idsRemotos.has(id)) {
      const d = await lerFoto(id)
      if (d) await supabase.storage.from(BUCKET).upload(`${uid}/${id}.jpg`, await dataUrlParaBlob(d), { contentType: 'image/jpeg', upsert: true })
    }
  }
  // baixa as que só estão lá
  const novas = []
  for (const id of usadas) {
    if (!idsLocais.has(id) && idsRemotos.has(id)) {
      const { data: blob } = await supabase.storage.from(BUCKET).download(`${uid}/${id}.jpg`)
      if (blob) novas.push({ id, dados: await blobParaDataUrl(blob) })
    }
  }
  if (novas.length) await substituirFotos([...locais, ...novas])
}

// ---------------------------------------------------------------------------
// Sincronizar: baixa, junta, sobe. Devolve os dados juntados.
// ---------------------------------------------------------------------------
export async function sincronizar(dadosLocais) {
  const { data: sessao } = await supabase.auth.getSession()
  const uid = sessao?.session?.user?.id
  if (!uid) throw new Error('Entre na sua conta para sincronizar.')

  const { data: linha, error } = await supabase.from('biociber_estado').select('dados').eq('user_id', uid).maybeSingle()
  if (error) throw new Error('Não foi possível ler os dados da nuvem.')

  const juntos = juntar(dadosLocais, linha?.dados)
  const { error: erroUp } = await supabase
    .from('biociber_estado')
    .upsert({ user_id: uid, dados: juntos, atualizado_em: new Date().toISOString() })
  if (erroUp) throw new Error('Não foi possível enviar os dados para a nuvem.')

  try { await sincronizarFotos(uid, juntos) } catch { /* fotos tentam de novo na próxima */ }
  try { localStorage.setItem('biociber:ultimaSync', new Date().toISOString()) } catch { /* nada */ }
  return juntos
}

export function ultimaSync() {
  try { return localStorage.getItem('biociber:ultimaSync') } catch { return null }
}
