// Tudo fica só neste aparelho (localStorage). Nada vai para a internet.
import { todasFotos, substituirFotos } from './fotos'

const CHAVE = 'biociber:v1'

const VAZIO = { clientes: [], leituras: [], personalizacao: {}, personalizacao_em: '', removidos: {} }

export function carregar() {
  try {
    const bruto = localStorage.getItem(CHAVE)
    if (!bruto) return { ...VAZIO }
    const dados = JSON.parse(bruto)
    return {
      clientes: Array.isArray(dados.clientes) ? dados.clientes : [],
      leituras: Array.isArray(dados.leituras) ? dados.leituras : [],
      personalizacao: dados.personalizacao && typeof dados.personalizacao === 'object' ? dados.personalizacao : {},
      personalizacao_em: dados.personalizacao_em || '',
      removidos: dados.removidos && typeof dados.removidos === 'object' ? dados.removidos : {},
    }
  } catch {
    return { ...VAZIO }
  }
}

export function salvar(dados) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(dados))
    return true
  } catch {
    return false
  }
}

export function novoId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

export function hojeISO() {
  const d = new Date()
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

export function dataBR(iso) {
  if (!iso) return ''
  const [a, m, d] = iso.slice(0, 10).split('-')
  return `${d}/${m}/${a}`
}

export async function exportarBackup(dados) {
  const fotos = await todasFotos()
  const blob = new Blob([JSON.stringify({ app: 'biociber', versao: 1, exportado_em: new Date().toISOString(), ...dados, fotos })], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `biociber-backup-${hojeISO()}.json`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  try { localStorage.setItem('biociber:ultimoBackup', hojeISO()) } catch { /* sem storage */ }
}

export function ultimoBackup() {
  try { return localStorage.getItem('biociber:ultimoBackup') } catch { return null }
}

export function addDias(iso, dias) {
  const [a, m, d] = iso.slice(0, 10).split('-').map(Number)
  const dt = new Date(a, m - 1, d + dias)
  const p = (n) => String(n).padStart(2, '0')
  return `${dt.getFullYear()}-${p(dt.getMonth() + 1)}-${p(dt.getDate())}`
}

export function diasEntre(deISO, ateISO) {
  const [a1, m1, d1] = deISO.slice(0, 10).split('-').map(Number)
  const [a2, m2, d2] = ateISO.slice(0, 10).split('-').map(Number)
  return Math.round((new Date(a2, m2 - 1, d2) - new Date(a1, m1 - 1, d1)) / 86400000)
}

export async function lerBackup(arquivo) {
  const texto = await arquivo.text()
  const dados = JSON.parse(texto)
  if (dados.app !== 'biociber' || !Array.isArray(dados.clientes) || !Array.isArray(dados.leituras)) {
    throw new Error('Arquivo não é um backup deste app.')
  }
  return { clientes: dados.clientes, leituras: dados.leituras, personalizacao: dados.personalizacao || {}, personalizacao_em: dados.personalizacao_em || '', removidos: dados.removidos || {}, fotos: Array.isArray(dados.fotos) ? dados.fotos : [] }
}

export async function restaurarFotos(fotos) {
  try { await substituirFotos(fotos) } catch { /* sem IndexedDB */ }
}
