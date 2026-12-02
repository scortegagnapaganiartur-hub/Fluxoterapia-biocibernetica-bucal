// Textos editados pelo terapeuta por cima da base original.
// A base é guardada uma vez (ORIGINAL) e as edições são aplicadas por cima,
// direto nos objetos usados pelo app inteiro.
import { DENTES, RAIOS } from '../data/baseConhecimento'
import { RAIO_NASCIMENTO } from '../data/raioNascimento'

const copia = (o) => JSON.parse(JSON.stringify(o))

const ORIGINAL = {
  dentes: Object.fromEntries(Object.entries(DENTES).map(([k, d]) => [k, { tema: d.tema, resumo: d.resumo, perguntas: [...d.perguntas] }])),
  raios: Object.fromEntries(Object.entries(RAIOS).map(([k, r]) => [k, { foco: r.foco, visualizacao: r.visualizacao }])),
  nascimento: copia(RAIO_NASCIMENTO),
}

export function original(tipo, chave) {
  return copia(ORIGINAL[tipo][chave])
}

export function aplicarPersonalizacao(p = {}) {
  for (const [k, base] of Object.entries(ORIGINAL.dentes)) Object.assign(DENTES[k], copia(base), p.dentes?.[k] || {})
  for (const [k, base] of Object.entries(ORIGINAL.raios)) Object.assign(RAIOS[k], copia(base), p.raios?.[k] || {})
  for (const [k, base] of Object.entries(ORIGINAL.nascimento)) Object.assign(RAIO_NASCIMENTO[k], copia(base), p.nascimento?.[k] || {})
}

export function contarEdicoes(p = {}) {
  return Object.keys(p.dentes || {}).length + Object.keys(p.raios || {}).length + Object.keys(p.nascimento || {}).length
}
