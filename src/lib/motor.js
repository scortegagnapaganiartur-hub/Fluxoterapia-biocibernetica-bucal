// Motor de regras determinístico: mesma entrada, mesmo roteiro, sem internet.
import {
  DENTES, ELEMENTOS, QUADRANTES, CONDICOES, SINTOMAS, RAIOS, ALERTA_GESTANTES,
} from '../data/baseConhecimento'
import { RAIO_NASCIMENTO, calcularRaioNascimento } from '../data/raioNascimento'

const CONDICOES_TRANSMUTACAO = ['necrose_dor_aguda', 'endodontia_canal', 'carie', 'restauracao_extensa']

// --------------------------------------------------------------------------
// Perguntas da etapa 2
// --------------------------------------------------------------------------
export function gerarPerguntas({ achados = [], sintomas = [] }) {
  const lista = []
  const vistos = new Set()
  function add(texto, origem) {
    if (vistos.has(texto)) {
      const item = lista.find((p) => p.texto === texto)
      if (item && !item.origem.includes(origem)) item.origem += ` · ${origem}`
      return
    }
    vistos.add(texto)
    lista.push({ id: `p${lista.length + 1}_${hash(texto)}`, texto, origem })
  }

  for (const a of achados) {
    const d = DENTES[a.dente]
    if (!d) continue
    for (const p of d.perguntas) add(p, `Dente ${d.numero}`)
  }
  const quadrantes = [...new Set(achados.map((a) => DENTES[a.dente]?.quadrante).filter(Boolean))]
  for (const q of quadrantes) add(QUADRANTES[q].pergunta, QUADRANTES[q].id)
  for (const s of sintomas) {
    const info = SINTOMAS[s]
    if (!info) continue
    for (const p of info.perguntas) add(p, info.label)
  }
  return lista
}

function hash(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0
  return Math.abs(h).toString(36)
}

// --------------------------------------------------------------------------
// Pontuações
// --------------------------------------------------------------------------
// Pontuação = peso da alteração + 3 por sinal no corpo que converge com o
// dente (dente na matriz do sinal) + 1 se só o Elemento converge.
function pontuarDentes(achados, sintomas) {
  return achados
    .map((a) => {
      const d = DENTES[a.dente]
      const c = CONDICOES[a.condicao]
      if (!d || !c) return null
      const convergentes = []
      let bonus = 0
      for (const s of sintomas) {
        const info = SINTOMAS[s]
        if (!info) continue
        if (info.dentes.includes(d.numero)) {
          bonus += 3
          convergentes.push(info.label.toLowerCase())
        } else if (info.elementos.includes(d.elemento)) {
          bonus += 1
        }
      }
      return { ...a, dente: d.numero, info: d, cond: c, pontos: c.peso + bonus, convergentes }
    })
    .filter(Boolean)
    .sort((x, y) => y.pontos - x.pontos || x.dente - y.dente)
}

function somarPor(lista, chave) {
  const mapa = {}
  for (const item of lista) mapa[chave(item)] = (mapa[chave(item)] || 0) + item.pontos
  return mapa
}

function maior(mapa) {
  const entradas = Object.entries(mapa)
  if (!entradas.length) return null
  return entradas.sort((a, b) => b[1] - a[1])[0][0]
}

export function escolherRaios({ achados = [], sintomas = [] }) {
  const pontos = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 }
  const motivos = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [] }
  function soma(raio, valor, motivo) {
    pontos[raio] += valor
    if (!motivos[raio].includes(motivo)) motivos[raio].push(motivo)
  }

  for (const a of achados) {
    const d = DENTES[a.dente]
    if (!d) continue
    if (CONDICOES_TRANSMUTACAO.includes(a.condicao)) {
      soma(7, a.condicao === 'carie' || a.condicao === 'restauracao_extensa' ? 2 : 3, 'foco cristalizado (cárie, canal ou necrose)')
    }
    if (a.condicao === 'necrose_dor_aguda') soma(6, 2, 'dor aguda')
    if (d.elemento === 'Metal') soma(7, 1, 'mágoas antigas (Metal)')
    if (d.elemento === 'Madeira') soma(1, 2, 'caninos: limites e poder pessoal')
    if (a.condicao === 'retratacao_periodontal') soma(1, 2, 'fragilidade de base')
    if (d.elemento === 'Agua') soma(1, 1, 'medos e limites (Água)')
    if (d.elemento === 'Terra') soma(2, 1, 'ruminação e sobrecarga (Terra)')
    if (d.quadrante === 2 || d.quadrante === 3) soma(3, 1, 'campo afetivo (Q2/Q3)')
    if (a.condicao === 'extracao_ausencia') {
      soma(4, 2, 'ruptura a reestruturar')
      soma(5, 1, 'regeneração')
    }
    if (a.condicao === 'incluso_impactado') soma(4, 2, 'potencial retido a estruturar')
    if (a.condicao === 'endodontia_canal') soma(5, 1, 'regeneração')
  }

  for (const s of sintomas) {
    if (['gastrite_refluxo', 'ansiedade_plexo', 'bola_na_garganta'].includes(s)) {
      soma(6, 2, 'plexo solar: ansiedade, digestão ou garganta')
    }
    if (s === 'insonia') soma(2, 2, 'mente acelerada')
    if (s === 'fadiga_exaustao') soma(5, 2, 'fadiga orgânica')
    if (s === 'bruxismo_apertamento' || s === 'dor_atm') soma(6, 1, 'tensão emocional retida')
  }

  let ordem = Object.keys(pontos)
    .map(Number)
    .filter((n) => pontos[n] > 0)
    .sort((a, b) => pontos[b] - pontos[a] || b - a)

  // Sem nenhum dado: roteiro geral de equilíbrio
  for (const padrao of [5, 3, 2]) {
    if (ordem.length >= 3) break
    if (!ordem.includes(padrao)) ordem.push(padrao)
  }
  ordem = ordem.slice(0, 3)

  const papeis = ['Principal', 'Apoio imediato', 'Reestruturação']
  return ordem.map((n, i) => ({
    papel: papeis[i],
    raio: n,
    motivo: motivos[n].length ? motivos[n].join('; ') : 'equilíbrio geral',
  }))
}

// --------------------------------------------------------------------------
// Roteiro completo
// --------------------------------------------------------------------------
function lista(itens) {
  return itens.filter(Boolean).map((t) => `• ${t}`).join('\n')
}

function nomesSintomas(sintomas) {
  return sintomas.map((s) => SINTOMAS[s]?.label.toLowerCase()).filter(Boolean)
}

function juntar(itens) {
  if (itens.length <= 1) return itens.join('')
  return `${itens.slice(0, -1).join(', ')} e ${itens[itens.length - 1]}`
}

export function calcularConvergencias(achados = [], sintomas = []) {
  const marcados = achados.map((a) => a.dente)
  return sintomas
    .map((s) => {
      const info = SINTOMAS[s]
      if (!info) return null
      return { id: s, info, dentes: info.dentes.filter((d) => marcados.includes(d)) }
    })
    .filter(Boolean)
}

export function gerarRoteiro({ achados = [], sintomas = [], queixa = '', nascimento = '' }) {
  const pontuados = pontuarDentes(achados, sintomas)
  const chave = pontuados.slice(0, 3)
  const dentePrincipal = chave[0] || null

  const porElemento = somarPor(pontuados, (p) => p.info.elemento)
  for (const s of sintomas) {
    for (const e of SINTOMAS[s]?.elementos || []) porElemento[e] = (porElemento[e] || 0) + 1
  }
  const elementoPrincipal = maior(porElemento)
  const quadranteDominante = maior(somarPor(pontuados, (p) => p.info.quadrante))

  const raios = escolherRaios({ achados, sintomas })

  // 1. Leitura sistêmica ------------------------------------------------------
  const partesLeitura = []
  if (queixa.trim()) partesLeitura.push(`Queixa trazida: ${queixa.trim()}`)
  if (dentePrincipal) {
    const d = dentePrincipal.info
    partesLeitura.push(
      `Dente-chave: ${d.numero} (${d.nome}), Elemento ${ELEMENTOS[d.elemento].nome}, relatado como "${dentePrincipal.cond.label.toLowerCase()}". ` +
      `Na leitura biocibernética, essa combinação aponta para uma dinâmica de ${dentePrincipal.cond.dinamica.toLowerCase()} — ${dentePrincipal.cond.leitura} — ` +
      `no campo de ${ELEMENTOS[d.elemento].orgaos.toLowerCase()} e no tema: ${d.tema.charAt(0).toLowerCase()}${d.tema.slice(1)}`,
    )
    if (dentePrincipal.convergentes.length) {
      partesLeitura.push(`Por que este é o dente-chave: além da alteração relatada, ele converge com ${juntar(dentePrincipal.convergentes)}.`)
    }
    if (d.detalhe) partesLeitura.push(d.detalhe)
  }
  if (chave.length > 1) {
    partesLeitura.push(
      `Outros dentes de atenção: ${chave.slice(1).map((c) => `${c.dente} (${ELEMENTOS[c.info.elemento].nome}, ${c.cond.label.toLowerCase()})`).join('; ')}.`,
    )
  }
  if (quadranteDominante) {
    const q = QUADRANTES[quadranteDominante]
    partesLeitura.push(`Quadrante dominante: ${q.id} (${q.nome}, ${q.polaridade}) — ${q.tema}`)
  }
  if (elementoPrincipal) {
    partesLeitura.push(`Elemento predominante: ${ELEMENTOS[elementoPrincipal].nome} (${ELEMENTOS[elementoPrincipal].orgaos}).`)
  }
  const nasc = calcularRaioNascimento(nascimento)
  if (nasc) {
    partesLeitura.push(
      `Raio de nascimento: ${RAIOS[nasc.raio].nome} (${RAIO_NASCIMENTO[nasc.raio].essencia.toLowerCase()}). ` +
      'Observar se os temas desta leitura mostram esse Raio em equilíbrio, em excesso (fascínio) ou em falta (processo depressivo).',
    )
  }
  const ns = nomesSintomas(sintomas)
  if (ns.length) partesLeitura.push(`Sinais somáticos relatados: ${juntar(ns)}.`)
  if (!partesLeitura.length) {
    partesLeitura.push('Nenhum dente ou sinal marcado. Roteiro geral de equilíbrio e relaxamento.')
  }

  // 2. Fluxoterapia -------------------------------------------------------------
  const elementosEnvolvidos = [...new Set([
    ...(elementoPrincipal ? [elementoPrincipal] : []),
    ...pontuados.map((p) => p.info.elemento),
  ])].slice(0, 3)

  const passos = []
  passos.push('1. Abertura: pessoa deitada, olhos fechados, três respirações longas. Pés apoiados, mãos soltas ao lado do corpo.')

  if (elementosEnvolvidos.length) {
    const linhas = elementosEnvolvidos.map((e) => {
      const el = ELEMENTOS[e]
      return `${el.nome}: ${el.trajeto}\n   Pontos: ${el.pontos.join('; ')}.`
    })
    passos.push(`2. Meridianos a desbloquear:\n   ${linhas.join('\n   ')}`)
  } else {
    passos.push('2. Meridianos: percorrer suavemente a linha média do corpo, da cabeça aos pés.')
  }

  const pontosMio = []
  for (const s of sintomas) {
    for (const m of SINTOMAS[s]?.miofascial || []) if (!pontosMio.includes(m)) pontosMio.push(m)
  }
  const temATM = achados.some((a) => a.condicao === 'desgaste_bruxismo' || a.condicao === 'interferencia_oclusal')
  if (temATM && !sintomas.includes('bruxismo_apertamento')) pontosMio.push('Masseter e temporal: deslizamentos lentos, sem pressão forte')
  if (achados.some((a) => a.condicao === 'incluso_impactado') && !sintomas.includes('tensao_cervical')) {
    pontosMio.push('Cadeia cervical alta: suboccipitais e esternocleidomastóideo')
  }
  const vertebras = [...new Set(chave.map((c) => c.info.vertebras))]
  if (vertebras.length) pontosMio.push(`Segmentos da coluna correspondentes: ${vertebras.join(' · ')}`)
  if (!pontosMio.length) pontosMio.push('ATM e cervical, de forma suave, como abertura geral')
  passos.push(`3. Liberação miofascial:\n${pontosMio.map((p) => `   • ${p}`).join('\n')}`)

  const dinamicas = []
  const vistas = new Set()
  for (const p of pontuados) {
    if (vistas.has(p.cond.dinamica)) continue
    vistas.add(p.cond.dinamica)
    dinamicas.push(`   • ${p.cond.dinamica} (dente ${p.dente}): ${p.cond.estrategia}\n     Respiração: ${p.cond.respiracao}`)
  }
  for (const s of sintomas) {
    const info = SINTOMAS[s]
    if (info) dinamicas.push(`   • ${info.label}: ${info.acao}`)
  }
  passos.push(
    dinamicas.length
      ? `4. Condução do fluxo e respiração:\n${dinamicas.join('\n')}`
      : '4. Condução do fluxo e respiração: respiração abdominal lenta, expiração mais longa que a inspiração.',
  )
  passos.push('5. Fechamento: mãos pousadas sobre os pés por alguns instantes (aterramento), seguidas da visualização dos Raios.')
  const usaPontosGestante = elementosEnvolvidos.some((e) => e === 'Metal' || e === 'Terra')
  if (usaPontosGestante) passos.push(`⚠ ${ALERTA_GESTANTES}`)

  // 3. Visualização ------------------------------------------------------------------
  const regiao = dentePrincipal
    ? `a região do dente ${dentePrincipal.dente}, no lado ${QUADRANTES[dentePrincipal.info.quadrante].nome.toLowerCase()} da boca`
    : 'o rosto e a mandíbula'
  const principal = RAIOS[raios[0].raio]
  const apoio = raios[1] ? RAIOS[raios[1].raio] : null
  const reestr = raios[2] ? RAIOS[raios[2].raio] : null
  const visualizacao = [
    'Feche os olhos e respire fundo três vezes, soltando o ar devagar.',
    `Leve a sua atenção para ${regiao}.`,
    principal.visualizacao,
    apoio ? `Agora, junto a ela, ${apoio.visualizacao.charAt(0).toLowerCase()}${apoio.visualizacao.slice(1)}` : '',
    reestr ? `Por fim, ${reestr.visualizacao.charAt(0).toLowerCase()}${reestr.visualizacao.slice(1)}` : '',
    'Permaneça alguns instantes sentindo essas cores. Quando estiver pronto(a), mexa devagar as mãos e os pés e abra os olhos.',
  ].filter(Boolean).join('\n\n')

  // Convergências corpo-dente ------------------------------------------------------
  const conv = calcularConvergencias(achados, sintomas)
  const convergencias = conv.length
    ? conv.map((c) => [
      `${c.info.nome.toUpperCase()}`,
      c.dentes.length ? `Dentes marcados que convergem: ${c.dentes.join(', ')}.` : 'Nenhum dente marcado converge com este sinal; olhar o campo como um todo.',
      `Na leitura biocibernética: ${c.info.mecanismo}`,
      `Ponte emocional: ${c.info.ponte}`,
      `Condução: ${c.info.acao}`,
    ].join('\n')).join('\n\n')
    : ''

  // 5. Observações e encaminhamentos ---------------------------------------------
  const obs = [
    'Esta leitura não indica nenhum procedimento odontológico. Qualquer decisão sobre tratamento dentário (restaurar, tratar canal, extrair, ajustar a mordida) é do dentista, com base em exame clínico.',
  ]
  const vistosEnc = new Set()
  for (const p of pontuados) {
    if (vistosEnc.has(p.cond.encaminhamento)) continue
    vistosEnc.add(p.cond.encaminhamento)
    obs.push(p.cond.encaminhamento)
  }
  if (sintomas.includes('gastrite_refluxo') || sintomas.includes('constipacao')) {
    obs.push('Sintomas digestivos persistentes merecem avaliação médica.')
  }
  if (sintomas.includes('insonia') || sintomas.includes('ansiedade_plexo') || sintomas.includes('fadiga_exaustao')) {
    obs.push('Se insônia, ansiedade ou exaustão forem intensas ou duradouras, sugerir acompanhamento médico ou psicológico.')
  }

  return {
    dentesChave: chave.map((c) => c.dente),
    elementoPrincipal,
    quadranteDominante: quadranteDominante ? Number(quadranteDominante) : null,
    raios,
    textos: {
      leitura: partesLeitura.join('\n\n'),
      convergencias,
      fluxo: passos.join('\n\n'),
      visualizacao,
      observacoes: lista(obs),
    },
  }
}
