// ============================================================================
// Base de conhecimento — Biocibernética Bucal, Fluxoterapia e Sete Raios.
//
// Tudo aqui descreve as correspondências DA TRADIÇÃO (Voll & Kramer, MTC,
// leitura psicossomática, ensinamentos dos Sete Raios). São referências de uma
// prática complementar, não fatos clínicos — o app sempre apresenta o
// resultado como "leitura" e "roteiro", nunca como diagnóstico.
// ============================================================================

import { DENTES_DETALHE } from './dentesDetalhe'

export const AVISO =
  'Prática complementar e integrativa. As leituras e roteiros deste app não são diagnóstico e não substituem avaliação médica, odontológica ou psicológica.'

// ---------------------------------------------------------------------------
// A. Quadrantes (FDI)
// ---------------------------------------------------------------------------
export const QUADRANTES = {
  1: {
    id: 'Q1',
    nome: 'Superior direito',
    faixa: '11–18',
    polaridade: 'Yang',
    tema: 'Razão, ação no mundo externo, profissão, finanças, vida social e arquétipo paterno/autoridade.',
    area: 'trabalho, dinheiro e figuras de autoridade',
    pergunta: 'Como está sua relação com trabalho, dinheiro e figuras de autoridade hoje?',
  },
  2: {
    id: 'Q2',
    nome: 'Superior esquerdo',
    faixa: '21–28',
    polaridade: 'Yin',
    tema: 'Sensibilidade, mundo interno, afeto, família, criatividade e arquétipo materno/acolhimento.',
    area: 'família, afeto e acolhimento',
    pergunta: 'Você se sente acolhido(a) e com espaço para a sua sensibilidade dentro da família?',
  },
  3: {
    id: 'Q3',
    nome: 'Inferior esquerdo',
    faixa: '31–38',
    polaridade: 'Yin',
    tema: 'Raízes afetivas, intimidade, ancestralidade, segurança emocional de base e sentimentos profundos.',
    area: 'intimidade, raízes e ancestralidade',
    pergunta: 'Que histórias da sua família ou da sua infância ainda pesam em você?',
  },
  4: {
    id: 'Q4',
    nome: 'Inferior direito',
    faixa: '41–48',
    polaridade: 'Yang',
    tema: 'Concretização material, trabalho prático, limites, execução e posicionamento firme no mundo.',
    area: 'execução prática, limites e posicionamento',
    pergunta: 'Onde você sente que não consegue se posicionar ou concretizar o que planeja?',
  },
}

// ---------------------------------------------------------------------------
// B. Elementos (grupos de dentes)
// ---------------------------------------------------------------------------
export const ELEMENTOS = {
  Agua: {
    nome: 'Água',
    cor: '#3B6EA8',
    orgaos: 'Rins e Bexiga',
    meridianos: ['Rim (R)', 'Bexiga (B)'],
    vertebras: 'L2–L3 / S2–S4',
    estruturas: 'Rins, suprarrenais, bexiga, gônadas/útero/próstata, seio frontal, joelho (posterior).',
    tema: 'Identidade do "Eu", relação com os arquétipos paterno (lado direito) e materno (lado esquerdo), força vital, medos profundos, insegurança e limites emocionais.',
    perguntas: [
      'Em que situações você sente medo de não dar conta ou de perder a sua base?',
      'Onde você sente que precisa colocar limites e não está conseguindo?',
    ],
    trajeto: 'Meridiano do Rim (da sola do pé, ponto R1, pela face interna da perna até o tórax) e da Bexiga (cadeia paravertebral, da nuca ao sacro).',
    pontos: ['R1 (sola do pé) — aterramento', 'R3 (atrás do maléolo interno)', 'B23 (lombar, altura de L2)'],
  },
  Madeira: {
    nome: 'Madeira',
    cor: '#3F8A4F',
    orgaos: 'Fígado e Vesícula Biliar',
    meridianos: ['Fígado (F)', 'Vesícula Biliar (VB)'],
    vertebras: 'D8–D10',
    estruturas: 'Fígado, vesícula biliar, olhos, quadril, joelho (medial).',
    tema: 'Poder pessoal, liderança, coragem, demarcação de território, capacidade de dizer "não", raiva reprimida, frustração e injustiças engolidas.',
    perguntas: [
      'Que situação recente te fez engolir uma raiva ou sentir injustiça?',
      'Em que área da vida você sente que seu território está sendo invadido?',
      'Para quem ou para o quê você tem dificuldade de dizer "não"?',
    ],
    trajeto: 'Meridiano do Fígado (do hálux, ponto F3, pela face interna da perna até a costela) e da Vesícula Biliar (lateral do corpo, do pé até a lateral da cabeça).',
    pontos: ['F3 (dorso do pé, entre 1º e 2º metatarsos)', 'VB34 (abaixo da cabeça da fíbula)', 'VB20 e VB21 (nuca e topo do ombro)'],
  },
  Metal: {
    nome: 'Metal',
    cor: '#7A7F8C',
    orgaos: 'Pulmão e Intestino Grosso',
    meridianos: ['Pulmão (P)', 'Intestino Grosso (IG)'],
    vertebras: 'C5–C7 / D2–D4 / L4–L5–S1',
    estruturas: 'Pulmões, cólon ascendente/descendente/sigmoide, sistema venoso/linfático, ombros, cotovelos, seio etmoidal.',
    tema: 'Capacidade de soltar e desapegar, elaboração de lutos e perdas, tristeza contida, mágoas antigas (familiares no Q3, profissionais no Q4) e expressão da individualidade.',
    perguntas: [
      'Existe alguma perda ou luto que ainda não foi elaborado?',
      'O que você está segurando e sente que precisaria soltar?',
      'Que mágoa antiga ainda volta à sua cabeça?',
    ],
    trajeto: 'Meridiano do Pulmão (do tórax, ponto P1, pela face interna do braço até o polegar) e do Intestino Grosso (do indicador, pela face externa do braço, até a lateral do nariz).',
    pontos: ['P1 (abaixo da clavícula)', 'P7 (acima do punho, lado do polegar)', 'IG4 (entre polegar e indicador)', 'IG11 (dobra do cotovelo)'],
  },
  Terra: {
    nome: 'Terra',
    cor: '#B08A3E',
    orgaos: 'Estômago e Baço-Pâncreas',
    meridianos: ['Estômago (E)', 'Baço-Pâncreas (BP)'],
    vertebras: 'D11–D12 / L1',
    estruturas: 'Estômago, pâncreas, baço, tireoide/paratireoides, glândulas mamárias, ATM, joelho (anterior), seio maxilar.',
    tema: 'Capacidade de digerir e assimilar a realidade, ancoragem estrutural (1º molar, 6 anos) e autonomia (2º molar, 12 anos), ruminação mental, excesso de responsabilidade e dificuldade de sentir prazer e leveza.',
    perguntas: [
      'O que está difícil de "digerir" na sua vida agora?',
      'Você sente que precisa sustentar tudo sozinho(a)?',
      'Quando foi a última vez que você sentiu prazer ou leveza sem culpa?',
    ],
    trajeto: 'Meridiano do Estômago (da face, passando pela mandíbula e ATM, descendo pelo tórax e abdome até o 2º dedo do pé) e do Baço-Pâncreas (do hálux pela face interna da perna até a lateral do tórax).',
    pontos: ['E6 e E7 (masseter e ATM)', 'E36 (abaixo do joelho)', 'BP6 (acima do maléolo interno)'],
  },
  Fogo: {
    nome: 'Fogo',
    cor: '#B8473B',
    orgaos: 'Coração e Intestino Delgado',
    meridianos: ['Coração (C)', 'Intestino Delgado (ID)'],
    vertebras: 'C7–D1 / S1–S3',
    estruturas: 'Coração, intestino delgado, sistema nervoso central/neurovegetativo, hipófise, orelha interna, ombro/mão (lado ulnar).',
    tema: 'Propósito de vida, maturidade espiritual, integração entre mente e coração, discernimento (separar o que nutre do que ilude) e legado existencial.',
    perguntas: [
      'Você sente que está vivendo de acordo com o seu propósito?',
      'Em que situações sua cabeça e seu coração apontam para lados diferentes?',
      'O que você sente que veio deixar como legado?',
    ],
    trajeto: 'Meridiano do Coração (da axila pela face interna do braço até o dedo mínimo) e do Intestino Delgado (do dedo mínimo pela face posterior do braço, escápula, até a frente da orelha).',
    pontos: ['C7 (punho, lado do dedo mínimo)', 'ID3 (borda da mão)', 'ID19 (em frente à orelha, junto à ATM)'],
  },
}

export const ALERTA_GESTANTES = 'Gestantes: não estimular IG4 nem BP6.'

// ---------------------------------------------------------------------------
// Os 32 dentes permanentes
// ---------------------------------------------------------------------------
const NOMES_POSICAO = {
  1: 'Incisivo central',
  2: 'Incisivo lateral',
  3: 'Canino',
  4: '1º pré-molar',
  5: '2º pré-molar',
  6: '1º molar',
  7: '2º molar',
  8: '3º molar (siso)',
}

function elementoDoDente(q, p) {
  const superior = q === 1 || q === 2
  if (p <= 2) return 'Agua'
  if (p === 3) return 'Madeira'
  if (p === 8) return 'Fogo'
  if (p === 4 || p === 5) return superior ? 'Metal' : 'Terra'
  return superior ? 'Terra' : 'Metal' // 6 e 7
}

function detalheDoDente(q, p, elemento) {
  const ladoDireito = q === 1 || q === 4
  if (elemento === 'Agua') {
    return ladoDireito
      ? 'Lado direito: ressoa com o arquétipo paterno.'
      : 'Lado esquerdo: ressoa com o arquétipo materno.'
  }
  if (elemento === 'Terra' && p === 6) return '1º molar: ancoragem estrutural (erupção por volta dos 6 anos).'
  if (elemento === 'Terra' && p === 7) return '2º molar: autonomia (erupção por volta dos 12 anos).'
  if (elemento === 'Metal' && q === 3) return 'Q3: mágoas ligadas à família e às raízes.'
  if (elemento === 'Metal' && q === 4) return 'Q4: mágoas ligadas ao trabalho e à execução.'
  return ''
}

function perguntaExtra(q, elemento) {
  if (elemento === 'Agua') {
    return q === 1 || q === 4
      ? 'Como foi (ou é) a sua relação com a figura paterna?'
      : 'Como foi (ou é) a sua relação com a figura materna?'
  }
  return null
}

// Perfil específico por dente: lado (direito/esquerdo), arcada e posição
function perfilDoDente(q, p, elemento) {
  const lado = q === 1 || q === 4 ? 'direito' : 'esquerdo'
  const superior = q === 1 || q === 2
  if (elemento === 'Agua') {
    return {
      meridianos: ['Rim (R)', 'Bexiga (B)'],
      vertebras: 'L2–L3 / S2–S4',
      orgaos: `Rim ${lado}, suprarrenal, bexiga, sistema reprodutor e seio frontal.`,
      tema: p === 1
        ? `Identidade do "Eu" e relação com o arquétipo ${lado === 'direito' ? 'paterno/autoridade' : 'materno/acolhimento'}.`
        : 'Gestão de medos profundos, adaptação às regras e limites emocionais.',
    }
  }
  if (elemento === 'Madeira') {
    return {
      meridianos: ['Fígado (F)', 'Vesícula Biliar (VB)'],
      vertebras: 'D8–D10',
      orgaos: `Fígado (lobo ${lado}), vesícula biliar, olhos e quadril ${lado}.`,
      tema: 'Poder pessoal, coragem, demarcação de território, capacidade de dizer "não" e raiva reprimida.',
    }
  }
  if (elemento === 'Metal') {
    return {
      meridianos: ['Pulmão (P)', 'Intestino Grosso (IG)'],
      vertebras: superior ? 'C5–C7 / D2–D4 / L4–L5' : 'C5–C7 / L4–L5–S1',
      orgaos: `Pulmão ${lado}, intestino grosso (${lado === 'direito' ? 'cólon ascendente' : 'cólon descendente/sigmoide'}) e ombro ${lado}.`,
      tema: p === 6
        ? 'Base estrutural e afetiva (6 anos); apego, dificuldade de soltar mágoas e tristeza contida.'
        : 'Desapego de velhos padrões, elaboração de perdas e encerramento de ciclos.',
    }
  }
  if (elemento === 'Terra') {
    const bp = lado === 'direito' ? 'Pâncreas' : 'Baço'
    return {
      meridianos: ['Estômago (E)', `${bp} (BP)`],
      vertebras: 'D11–D12 / L1',
      orgaos: `Estômago, ${bp.toLowerCase()}, tireoide/paratireoides, ATM ${lado} e seio maxilar.`,
      tema: p === 7
        ? 'Capacidade de "digerir" exigências externas (12 anos), autonomia e sobrecarga de responsabilidades.'
        : 'Assimilação das vivências do dia a dia, nutrição emocional e ruminação mental.',
    }
  }
  return {
    meridianos: ['Coração (C)', 'Intestino Delgado (ID)'],
    vertebras: 'C7–D1 / S1–S3',
    orgaos: 'Coração, intestino delgado, sistema nervoso autônomo, hipófise e orelha interna.',
    tema: 'Integração entre mente e coração, propósito de vida, discernimento e maturidade espiritual.',
  }
}

export const DENTES = {}
for (const q of [1, 2, 3, 4]) {
  for (let p = 1; p <= 8; p++) {
    const numero = q * 10 + p
    const elemento = elementoDoDente(q, p)
    const el = ELEMENTOS[elemento]
    const perfil = perfilDoDente(q, p, elemento)
    const extra = perguntaExtra(q, elemento)
    const det = DENTES_DETALHE[numero]
    DENTES[numero] = {
      numero,
      nome: `${NOMES_POSICAO[p]} ${QUADRANTES[q].nome.toLowerCase()}`,
      quadrante: q,
      elemento,
      meridianos: det?.meridianos || perfil.meridianos,
      estruturas: det ? [...det.orgaos, ...det.glandulas, ...det.sentidos, ...det.articulacoes].join(', ') + '.' : perfil.orgaos,
      vertebras: det?.vertebras || perfil.vertebras,
      tema: det?.tema || perfil.tema,
      temaElemento: el.tema,
      detalhe: detalheDoDente(q, p, elemento),
      resumo: det?.resumo || '',
      erupcao: det?.erupcao || '',
      vollKramer: det ? { orgaos: det.orgaos, glandulas: det.glandulas, sentidos: det.sentidos, articulacoes: det.articulacoes } : null,
      perguntas: det?.perguntas || (extra ? [extra, ...el.perguntas] : el.perguntas),
    }
  }
}

// Ordem visual do mapa (do ponto de vista de quem olha para a pessoa)
export const ARCADA_SUPERIOR = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28]
export const ARCADA_INFERIOR = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38]

// ---------------------------------------------------------------------------
// C. Alterações relatadas e dinâmica do fluxo
// ---------------------------------------------------------------------------
// Pesos e dinâmicas do motor de convergência. `encaminhamento` NÃO indica
// procedimento: só sugere o que conversar com o dentista, que decide com exame.
const RESP_DISPERSAO = 'Expiração prolongada: inspirar em 4 tempos, soltar em 8, deixando a mandíbula cair levemente.'
const RESP_LIMPEZA = 'Respiração de limpeza: inspirar em 4, pausar em 2, soltar em 6 pela boca, imaginando o trajeto sendo lavado.'
const RESP_TRANSMUTACAO = 'Respiração circular suave, sem pausas, por cerca de 3 minutos, com a atenção pousada na região.'

export const CONDICOES = {
  necrose_dor_aguda: {
    label: 'Necrose / dor aguda',
    peso: 10,
    dinamica: 'Desligamento vital e cristalização aguda',
    leitura: 'conflito agudo seguido de anestesia emocional ou desistência',
    estrategia: 'Transmutar a energia estagnada no foco dental e desbloquear o eixo neurovegetativo correspondente ao meridiano.',
    respiracao: RESP_TRANSMUTACAO,
    encaminhamento: 'Dor aguda ou suspeita de necrose: orientar a pessoa a procurar o dentista o quanto antes. A prática complementar não substitui esse atendimento.',
  },
  endodontia_canal: {
    label: 'Canal (endodontia)',
    peso: 8,
    dinamica: 'Memória cristalizada',
    leitura: 'conflito antigo que ficou "congelado" e segue consumindo energia',
    estrategia: 'Restabelecer a continuidade do fluxo através do dente desvitalizado, limpando memórias de conflitos antigos.',
    respiracao: RESP_TRANSMUTACAO,
    encaminhamento: 'Dente com canal: manter o acompanhamento de rotina com o dentista.',
  },
  desgaste_bruxismo: {
    label: 'Desgaste / bruxismo',
    peso: 8,
    dinamica: 'Excesso e Estagnação (Yang) por rigidez',
    leitura: 'rigidez, controle excessivo e tensão ativa',
    estrategia: 'Dispersar a tensão acumulada na musculatura mastigatória e suavizar a reatividade emocional.',
    respiracao: RESP_DISPERSAO,
    encaminhamento: 'Desgaste ou bruxismo: vale uma avaliação da mordida com o dentista, que indica se há necessidade de algum tratamento.',
  },
  interferencia_oclusal: {
    label: 'Interferência oclusal',
    peso: 7,
    dinamica: 'Irritação trigeminal',
    leitura: 'hipervigilância e tensão que não se desliga',
    estrategia: 'Dissipar a hiperatividade neuromuscular na ATM e reequilibrar o tônus postural descendente.',
    respiracao: RESP_DISPERSAO,
    encaminhamento: 'Interferência na mordida relatada: avaliação da oclusão com o dentista.',
  },
  extracao_ausencia: {
    label: 'Extração / ausência',
    peso: 7,
    dinamica: 'Vazio ou Ruptura (Yin)',
    leitura: 'corte brusco de sustentação ou perda',
    estrategia: 'Preencher e reintegrar o espaço vazio da arcada, acolhendo o luto ou a ruptura de sustentação.',
    respiracao: 'Inspiração profunda e lenta, como se preenchesse o espaço vazio; mão pousada suavemente sobre a face.',
    encaminhamento: 'Ausência dentária: conversar com o dentista sobre reabilitação e efeito nos dentes vizinhos.',
  },
  retratacao_periodontal: {
    label: 'Retração gengival / periodontal',
    peso: 6,
    dinamica: 'Fragilidade de base',
    leitura: 'insegurança e perda de enraizamento',
    estrategia: 'Fortalecer o aterramento e nutrir o Elemento Água (Rins) para devolver estabilidade interna.',
    respiracao: 'Respiração abdominal baixa, pés firmes no chão, levando a atenção para a região dos rins.',
    encaminhamento: 'Retração gengival relatada: sugerir acompanhamento periodontal com o dentista.',
  },
  carie: {
    label: 'Cárie',
    peso: 6,
    dinamica: 'Corrosão emocional silenciosa',
    leitura: 'mágoa silenciosa ou desgaste por submissão',
    estrategia: 'Trazer à consciência o desgaste emocional não verbalizado e limpar o trajeto do meridiano.',
    respiracao: RESP_LIMPEZA,
    encaminhamento: 'Cárie relatada: orientar tratamento com o dentista para preservar o dente.',
  },
  incluso_impactado: {
    label: 'Incluso / impactado',
    peso: 5,
    dinamica: 'Potencial ou verdade retida',
    leitura: 'força ou verdade ainda não integrada à consciência',
    estrategia: 'Abrir espaço no campo e liberar as tensões cervicais altas para permitir a expressão do potencial bloqueado.',
    respiracao: 'Respiração que expande as costelas lateralmente; expiração suave com o som "hum".',
    encaminhamento: 'Dente incluso: manter acompanhamento com o dentista.',
  },
  restauracao_extensa: {
    label: 'Restauração extensa',
    peso: 4,
    dinamica: 'Compensação estrutural antiga',
    leitura: 'conflito antigo que exigiu "remendo" e pode ainda consumir energia',
    estrategia: 'Revisar se o conflito antigo que exigiu o "remendo" ainda consome energia no meridiano.',
    respiracao: RESP_LIMPEZA,
    encaminhamento: 'Restauração extensa: revisão periódica com o dentista.',
  },
}

// ---------------------------------------------------------------------------
// Sinais no corpo × dentes (matriz de convergência)
// `dentes`: dentes que, na leitura biocibernética, convergem com esse sinal.
// ---------------------------------------------------------------------------
export const SINTOMAS = {
  bola_na_garganta: {
    label: 'Bola na garganta',
    nome: 'Sensação de bola na garganta (globus)',
    elementos: ['Madeira', 'Terra', 'Metal'],
    dentes: [13, 23, 33, 43, 14, 15, 24, 25, 16, 17, 26, 27],
    mecanismo: 'Na MTC (Mei He Qi), estagnação do Qi do Fígado (Madeira) subindo à faringe, somada à ruminação do Estômago (Terra), com tensão dos músculos supra e infra-hióideos.',
    ponte: 'Palavras engolidas ("engolir sapos"), verdades ou limites reprimidos por medo de conflito, choro contido ou dificuldade de aceitar uma realidade imposta.',
    acao: 'Conduzir um fluxo ascendente suave do epigástrio e do centro cardíaco até a laringe e a mandíbula, terminando com expiração prolongada e vocalização suave.',
    miofascial: ['Musculatura supra e infra-hióidea (assoalho bucal e osso hioide)', 'Esternocleidomastóideo e escalenos anteriores', 'Fibras profundas do masseter e pterigóideos', 'Manúbrio esternal (ponte cardíaco-laríngea)'],
    perguntas: ['Existe alguma verdade que você não está conseguindo dizer?', 'Tem algum choro que ficou preso?'],
  },
  bruxismo_apertamento: {
    label: 'Bruxismo / apertamento',
    nome: 'Bruxismo / apertamento dentário',
    elementos: ['Madeira', 'Terra'],
    dentes: [13, 23, 33, 43, 16, 17, 26, 27],
    mecanismo: 'Hiperatividade trigeminal descarregando a tensão do eixo Fígado-Vesícula (caninos, Madeira) e sobrecarga posterior nos molares (Terra).',
    ponte: 'Raiva contida, necessidade de controle, resistência rígida a mudanças ou o hábito de "aguentar tudo calado".',
    acao: 'Manobras de dispersão bilateral sobre masseteres e temporais, conduzindo o fluxo da cabeça para os pés (aterramento).',
    miofascial: ['Masseter (feixes superficial e profundo)', 'Temporal (fibras anteriores, médias e posteriores)', 'Pterigóideos medial e lateral', 'Suboccipitais'],
    perguntas: ['O que você sente que precisa controlar o tempo todo?'],
  },
  dor_atm: {
    label: 'Dor na ATM',
    nome: 'Dor ou estalido na ATM',
    elementos: ['Terra', 'Metal', 'Fogo'],
    dentes: [16, 17, 18, 26, 27, 28, 36, 37, 38, 46, 47, 48],
    mecanismo: 'Na leitura biocibernética, os molares sustentam a mandíbula; quando essa base se desorganiza, a ATM se comprime e o eixo neurovegetativo (C7–D1 / D11–L1) se irrita.',
    ponte: 'Inflexibilidade diante de decisões, conflito entre o querer interno e o dever externo, mandíbula travada em defesa.',
    acao: 'Harmonizar os lados direito (Yang) e esquerdo (Yin) da face, sincronizando aberturas suaves da boca com a respiração.',
    miofascial: ['Cápsula da ATM e ligamento temporomandibular', 'Pterigóideo lateral', 'Digástrico (ventre posterior)'],
    perguntas: ['Em que situações você "trava" a mandíbula para não falar?'],
  },
  tensao_cervical: {
    label: 'Tensão cervical',
    nome: 'Tensão / dor cervical (C5–C7 / D1)',
    elementos: ['Metal', 'Fogo'],
    dentes: [14, 15, 24, 25, 36, 37, 46, 47, 18, 28, 38, 48],
    mecanismo: 'No mapa de Voll & Kramer, pré-molares superiores, molares inferiores e sisos se relacionam com a cervical baixa (C5–C7) e a transição cervicotorácica (C7–D1).',
    ponte: 'Sobrecarga mental, dificuldade de unir pensamento e ação, ou carregar nos ombros responsabilidades alheias.',
    acao: 'Liberar o fluxo da base do crânio até a cintura escapular, dissolvendo bloqueios na passagem entre cabeça (mente) e tronco (emoção).',
    miofascial: ['Trapézio superior e elevador da escápula', 'Suboccipitais e esplênio da cabeça', 'Escalenos médio e posterior'],
    perguntas: ['O que você sente que está carregando nos ombros?'],
  },
  dor_ombro: {
    label: 'Dor no ombro',
    nome: 'Dor ou limitação no ombro',
    elementos: ['Metal', 'Fogo'],
    dentes: [14, 15, 24, 25, 36, 37, 46, 47, 18, 28, 38, 48],
    mecanismo: 'No mapa de Voll & Kramer, pré-molares superiores e molares inferiores se ligam à face anterior do ombro; os sisos, à face posterior.',
    ponte: 'Carregar obrigações pesadas demais sozinho(a), ou conflito entre o desejo de agir livremente e o dever imposto.',
    acao: 'Desbloquear a passagem da cintura escapular até a ponta dos dedos (meridianos do Pulmão, Intestino Grosso, Coração e Intestino Delgado).',
    miofascial: ['Manguito rotador (supra e infraespinal)', 'Peitoral menor e deltoide anterior', 'Borda medial da escápula'],
    perguntas: ['Que peso você está carregando que não é só seu?'],
  },
  dor_lombar: {
    label: 'Dor lombar',
    nome: 'Dor lombar / lombossacra (L2–L5 / S1–S4)',
    elementos: ['Agua', 'Metal'],
    dentes: [11, 12, 21, 22, 31, 32, 41, 42, 14, 15, 24, 25, 36, 37, 46, 47],
    mecanismo: 'Incisivos (Água) se projetam em L2–L3 e S2–S4; molares inferiores e pré-molares superiores (Metal), na transição L4–L5–S1 e na sacroilíaca.',
    ponte: 'Insegurança financeira ou afetiva, medo de perder o apoio na vida, ou dificuldade de encerrar ciclos.',
    acao: 'Conduzir um fluxo de enraizamento do crânio até o sacro e as plantas dos pés, nutrindo o meridiano do Rim (Água).',
    miofascial: ['Quadrado lombar e paravertebrais lombares', 'Iliopsoas (conexão diafragma-lombar)', 'Região sacral e piriforme'],
    perguntas: ['Você se sente apoiado(a), tanto financeira quanto afetivamente?'],
  },
  gastrite_refluxo: {
    label: 'Gastrite / refluxo',
    nome: 'Gastrite / refluxo / má digestão',
    elementos: ['Terra', 'Madeira'],
    dentes: [16, 17, 26, 27, 34, 35, 44, 45, 13, 23, 33, 43],
    mecanismo: 'Molares superiores e pré-molares inferiores se ligam ao meridiano Estômago-Pâncreas (D11–D12–L1), muitas vezes agravado pela "invasão" do Fígado (caninos).',
    ponte: 'Ruminação ("mastigar" problemas sem parar), dificuldade de aceitar ou "digerir" situações injustas na família ou no trabalho.',
    acao: 'Pacificar o plexo solar e conduzir o fluxo descendente do esôfago e estômago em direção ao intestino.',
    miofascial: ['Diafragma e margem costal', 'Região epigástrica (plexo celíaco)', 'Transição toracolombar (D11–L1)'],
    perguntas: ['O que está te corroendo por dentro?'],
  },
  constipacao: {
    label: 'Intestino preso',
    nome: 'Intestino preso / retenção',
    elementos: ['Metal'],
    dentes: [14, 15, 24, 25, 36, 37, 46, 47],
    mecanismo: 'Dentes do circuito Pulmão-Intestino Grosso: cólon ascendente à direita; descendente e sigmoide à esquerda.',
    ponte: '"Constipação emocional": apego ao passado, dificuldade de perdoar, soltar mágoas ou deixar ir vínculos que já terminaram.',
    acao: 'Estimular o fluxo em sentido horário sobre o trajeto do cólon e desbloquear o meridiano Pulmão-Intestino Grosso nos braços.',
    miofascial: ['Fáscia abdominal profunda (trajeto do cólon)', 'Diafragma pélvico e sacroilíaca', 'Peitoral menor e cadeia anterior do ombro'],
    perguntas: ['O que você está retendo por medo de soltar?'],
  },
  ansiedade_plexo: {
    label: 'Ansiedade no plexo solar',
    nome: 'Ansiedade / aperto no plexo solar',
    elementos: ['Terra', 'Fogo', 'Madeira'],
    dentes: [16, 17, 26, 27, 34, 35, 44, 45, 18, 28, 38, 48],
    mecanismo: 'Sistema nervoso simpático em alerta (sisos, Fogo) somado à tensão visceral no eixo Estômago-Pâncreas (Terra).',
    ponte: 'Medo de perder o controle do futuro, hipervigilância emocional e dificuldade de confiar no fluxo da vida.',
    acao: 'Acalmar o plexo solar com as mãos paradas sobre a região e respiração lenta (inspirar em 4, soltar em 8).',
    miofascial: ['Centro do diafragma', 'Região esternal e plexo solar', 'Musculatura mastigatória (relaxar a língua no assoalho da boca)'],
    perguntas: ['O que te dá a sensação de ameaça neste momento?'],
  },
  fadiga_exaustao: {
    label: 'Fadiga / exaustão',
    nome: 'Fadiga / exaustão',
    elementos: ['Agua'],
    dentes: [11, 12, 21, 22, 31, 32, 41, 42],
    mecanismo: 'Na MTC, a energia de reserva (Jing) é guardada pelo Rim (Água); a exaustão prolongada esvazia essa base.',
    ponte: 'Viver em alerta por muito tempo, sem pausa, medo de parar e "perder o controle".',
    acao: 'Aquecer e nutrir a região lombar (rins) com as mãos paradas e conduzir o fluxo até as plantas dos pés.',
    miofascial: ['Região lombar e quadrado lombar', 'Sola dos pés (ponto R1)'],
    perguntas: ['Do que você precisa descansar de verdade?'],
  },
  insonia: {
    label: 'Insônia',
    nome: 'Insônia',
    elementos: ['Fogo'],
    dentes: [18, 28, 38, 48],
    mecanismo: 'Na MTC, o Shen (mente) mora no Coração (Fogo); quando o Fogo fica agitado, a mente não se recolhe à noite.',
    ponte: 'Pensamentos que não desligam, preocupação com o futuro, coração e mente desencontrados.',
    acao: 'Conduzir o fluxo da cabeça para o centro do peito e daí para os pés, com expiração mais longa que a inspiração.',
    miofascial: ['Suboccipitais', 'Região esternal', 'Punho, lado do dedo mínimo (ponto C7)'],
    perguntas: ['Que pensamento volta quando você deita para dormir?'],
  },
}

// ---------------------------------------------------------------------------
// D. Sete Raios
// ---------------------------------------------------------------------------
export const RAIOS = {
  1: {
    numero: 1,
    nome: '1º Raio — Chama Azul',
    cor: '#2F5FB3',
    mestre: 'El Morya',
    arcanjo: 'Arcanjo Miguel',
    chakra: 'Laríngeo',
    foco: 'Reconstrução de limites, coragem e proteção do campo.',
    visualizacao:
      'Uma luz azul intensa envolve todo o seu corpo como um manto. Ela firma as bordas do seu campo e devolve a você a força de dizer sim e não com clareza.',
  },
  2: {
    numero: 2,
    nome: '2º Raio — Chama Dourada',
    cor: '#C9A227',
    mestre: 'Lanto',
    arcanjo: 'Arcanjo Jofiel',
    chakra: 'Coronário',
    foco: 'Sabedoria, discernimento e alívio da sobrecarga mental.',
    visualizacao:
      'Uma luz dourada e suave desce pelo topo da cabeça, aquietando os pensamentos repetitivos. A mente fica clara e leve, como um céu depois da chuva.',
  },
  3: {
    numero: 3,
    nome: '3º Raio — Chama Rosa',
    cor: '#D77A9B',
    mestre: 'Rowena',
    arcanjo: 'Arcanjo Samuel',
    chakra: 'Cardíaco',
    foco: 'Amor-próprio, perdão e restauração dos vínculos afetivos.',
    visualizacao:
      'Uma luz rosa nasce no centro do peito e se expande devagar. Ela acolhe as relações que machucaram e devolve a você a ternura consigo mesmo(a).',
  },
  4: {
    numero: 4,
    nome: '4º Raio — Chama Branca',
    cor: '#9AA3B5',
    mestre: 'Serapis Bey',
    arcanjo: 'Arcanjo Gabriel',
    chakra: 'Básico',
    foco: 'Pureza, reestruturação e reorganização do que foi rompido.',
    visualizacao:
      'Uma luz branca e cristalina percorre a coluna de baixo para cima, reorganizando o que estava fora do lugar e devolvendo estrutura e ordem.',
  },
  5: {
    numero: 5,
    nome: '5º Raio — Chama Verde',
    cor: '#2E8B6A',
    mestre: 'Hilarion',
    arcanjo: 'Arcanjo Rafael',
    chakra: 'Frontal',
    foco: 'Regeneração física, recuperação e equilíbrio vital.',
    visualizacao:
      'Uma luz verde esmeralda banha cada célula do seu corpo, levando renovação às regiões cansadas e reacendendo a vitalidade.',
  },
  6: {
    numero: 6,
    nome: '6º Raio — Chama Rubi-Dourada',
    cor: '#B3443C',
    mestre: 'Mestra Nada',
    arcanjo: 'Arcanjo Uriel',
    chakra: 'Plexo Solar',
    foco: 'Pacificação emocional, alívio da dor traumática e acolhimento.',
    visualizacao:
      'Uma luz rubi com reflexos dourados pousa sobre o plexo solar, logo acima do umbigo. A respiração se acalma e o nó no estômago vai se desfazendo.',
  },
  7: {
    numero: 7,
    nome: '7º Raio — Chama Violeta',
    cor: '#6B3FA0',
    mestre: 'Saint Germain',
    arcanjo: 'Arcanjo Ezequiel',
    chakra: 'Sede da Alma (sacral)',
    foco: 'Transmutação do que está cristalizado e libertação de ressentimentos.',
    visualizacao:
      'Uma chama violeta envolve a região marcada e todo o seu campo. Ela transmuta o que está pesado, cristalizado ou ressentido, devolvendo leveza e movimento.',
  },
}

export const STATUS = {
  rascunho: 'Rascunho',
  concluida: 'Concluída',
  em_acompanhamento: 'Em acompanhamento',
}
