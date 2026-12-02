// Fotos ficam no IndexedDB do aparelho (o localStorage é pequeno demais).
// Cada foto é reduzida para no máximo 1000px antes de salvar.
const DB = 'biociber-fotos'
const STORE = 'fotos'

function abrir() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1)
    req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: 'id' })
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

async function tx(modo, fn) {
  const db = await abrir()
  return new Promise((resolve, reject) => {
    const t = db.transaction(STORE, modo)
    const store = t.objectStore(STORE)
    const res = fn(store)
    t.oncomplete = () => resolve(res?.result ?? res)
    t.onerror = () => reject(t.error)
  })
}

function reduzir(arquivo, max = 1000) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(arquivo)
    const img = new Image()
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height))
      const c = document.createElement('canvas')
      c.width = Math.round(img.width * k)
      c.height = Math.round(img.height * k)
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
      URL.revokeObjectURL(url)
      resolve(c.toDataURL('image/jpeg', 0.78))
    }
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Não foi possível abrir essa imagem.')) }
    img.src = url
  })
}

export async function salvarFoto(arquivo) {
  const dados = await reduzir(arquivo)
  const id = `foto-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
  await tx('readwrite', (s) => s.put({ id, dados }))
  return id
}

export async function lerFoto(id) {
  const r = await tx('readonly', (s) => s.get(id))
  return r?.dados || null
}

export async function apagarFoto(id) {
  if (!id) return
  await tx('readwrite', (s) => s.delete(id))
}

export async function todasFotos() {
  try {
    return (await tx('readonly', (s) => s.getAll())) || []
  } catch {
    return []
  }
}

export async function substituirFotos(lista) {
  await tx('readwrite', (s) => {
    s.clear()
    for (const f of lista || []) s.put(f)
  })
}
