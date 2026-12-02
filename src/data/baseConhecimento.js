// ============================================================================
// Base de conhecimento — Biocibernética Bucal, Fluxoterapia e Sete Raios.
//
// Tudo aqui descreve as correspondências DA TRADIÇÃO (Voll & Kramer, MTC,
// leitura psicossomática, ensinamentos dos Sete Raios). São referências de uma
// prática complementar, não fatos clínicos — o app sempre apresenta o
// resultado como "leitura" e "roteiro", nunca como diagnóstico.
// ============================================================================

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

export const DENTES = {}
for (const q of [1, 2, 3, 4]) {
  for (let p = 1; p <= 8; p++) {
    const numero = q * 10 + p
    const elemento = elementoDoDente(q, p)
    const el = ELEMENTOS[elemento]
    const extra = perguntaExtra(q, elemento)
    DENTES[numero] = {
      numero,
      nome: `${NOMES_POSICAO[p]} ${QUADRANTES[q].nome.toLowerCase()}`,
      quadrante: q,
      elemento,
      meridianos: el.meridianos,
      estruturas: el.estruturas,
      vertebras: el.vertebras,
      tema: el.tema,
      detalhe: detalheDoDente(q, p, elemento),
      perguntas: extra ? [extra, ...el.perguntas] : el.perguntas,
    }
  }
}

// Ordem visual do mapa (do ponto de vista de quem olha para a pessoa)
export const ARCADA_SUPERIOR = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28]
export const ARCADA_INFERIOR = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38]

// ---------------------------------------------------------------------------
// C. Alterações relatadas e dinâmica do fluxo
// ---------------------------------------------------------------------------
export const CONDICOES = {
  desgaste_bruxismo: {
    label: 'Desgaste / bruxismo',
    peso: 2,
    dinamica: 'Excesso e Estagnação (Yang)',
    leitura: 'rigidez, controle excessivo e tensão ativa',
    estrategia: 'Dispersar e suavizar: descarga da ATM, masseter e temporal.',
    respiracao: 'Expiração prolongada: inspirar em 4 tempos, soltar em 8, deixando a mandíbula cair levemente.',
  },
  interferencia_oclusal: {
    label: 'Interferência oclusal',
    peso: 2,
    dinamica: 'Excesso e Estagnação (Yang)',
    leitura: 'rigidez, controle excessivo e tensão ativa',
    estrategia: 'Dispersar e suavizar: descarga da ATM, masseter e temporal.',
    respiracao: 'Expiração prolongada: inspirar em 4 tempos, soltar em 8, deixando a mandíbula cair levemente.',
  },
  carie: {
    label: 'Cárie',
    peso: 2,
    dinamica: 'Corrosão interna',
    leitura: 'mágoa silenciosa ou desgaste por submissão',
    estrategia: 'Limpar o trajeto do meridiano e trazer à consciência o conflito não verbalizado.',
    respiracao: 'Respiração de limpeza: inspirar em 4, pausar em 2, soltar em 6 pela boca, imaginando o trajeto sendo lavado.',
  },
  restauracao_extensa: {
    label: 'Restauração extensa',
    peso: 2,
    dinamica: 'Corrosão interna',
    leitura: 'mágoa silenciosa ou desgaste por submissão',
    estrategia: 'Limpar o trajeto do meridiano e trazer à consciência o conflito não verbalizado.',
    respiracao: 'Respiração de limpeza: inspirar em 4, pausar em 2, soltar em 6 pela boca, imaginando o trajeto sendo lavado.',
  },
  necrose_dor_aguda: {
    label: 'Necrose / dor aguda',
    peso: 5,
    dinamica: 'Desligamento vital e cristalização',
    leitura: 'conflito agudo seguido de anestesia emocional ou desistência',
    estrategia: 'Transmutação profunda do foco estagnado, desbloqueio do eixo crânio-visceral e reativação do fluxo vital.',
    respiracao: 'Respiração circular suave, sem pausas, por cerca de 3 minutos, com a atenção pousada na região.',
  },
  endodontia_canal: {
    label: 'Canal (endodontia)',
    peso: 4,
    dinamica: 'Desligamento vital e cristalização',
    leitura: 'conflito agudo seguido de anestesia emocional ou desistência',
    estrategia: 'Transmutação profunda do foco estagnado, desbloqueio do eixo crânio-visceral e reativação do fluxo vital.',
    respiracao: 'Respiração circular suave, sem pausas, por cerca de 3 minutos, com a atenção pousada na região.',
  },
  extracao_ausencia: {
    label: 'Extração / ausência',
    peso: 3,
    dinamica: 'Ruptura ou Vazio (Yin)',
    leitura: 'corte brusco de sustentação ou perda',
    estrategia: 'Reintegrar e preencher energeticamente o espaço vazio da arcada, acolhendo o luto ou a ruptura.',
    respiracao: 'Inspiração profunda e lenta, como se preenchesse o espaço vazio; mão pousada suavemente sobre a face.',
  },
  retratacao_periodontal: {
    label: 'Retração gengival / periodontal',
    peso: 2,
    dinamica: 'Fragilidade de base',
    leitura: 'insegurança e perda de enraizamento',
    estrategia: 'Aterramento energético e fortalecimento do Elemento Água (Rins).',
    respiracao: 'Respiração abdominal baixa, pés firmes no chão, levando a atenção para a região dos rins.',
  },
  incluso_impactado: {
    label: 'Incluso / impactado',
    peso: 3,
    dinamica: 'Potencial retido',
    leitura: 'força ou verdade ainda não integrada à consciência',
    estrategia: 'Abertura de espaço no campo e liberação suave da cadeia cervical.',
    respiracao: 'Respiração que expande as costelas lateralmente; expiração suave com o som "hum".',
  },
}

// ---------------------------------------------------------------------------
// Sintomas somáticos relatados
// ---------------------------------------------------------------------------
export const SINTOMAS = {
  bola_na_garganta: {
    label: 'Bola na garganta',
    elemento: 'Madeira',
    perguntas: ['Existe alguma verdade que você não está conseguindo dizer?', 'Tem algum choro que ficou preso?'],
  },
  bruxismo_apertamento: {
    label: 'Bruxismo / apertamento',
    elemento: 'Madeira',
    perguntas: ['O que você sente que precisa controlar o tempo todo?'],
  },
  dor_atm: {
    label: 'Dor na ATM',
    elemento: 'Terra',
    perguntas: ['Em que situações você "trava" a mandíbula para não falar?'],
  },
  tensao_cervical: {
    label: 'Tensão cervical',
    elemento: 'Madeira',
    perguntas: ['O que você sente que está carregando nos ombros?'],
  },
  dor_lombar: {
    label: 'Dor lombar',
    elemento: 'Agua',
    perguntas: ['Você se sente apoiado(a), tanto financeira quanto afetivamente?'],
  },
  gastrite_refluxo: {
    label: 'Gastrite / refluxo',
    elemento: 'Terra',
    perguntas: ['O que está te corroendo por dentro?'],
  },
  constipacao: {
    label: 'Intestino preso',
    elemento: 'Metal',
    perguntas: ['O que você está retendo por medo de soltar?'],
  },
  fadiga_exaustao: {
    label: 'Fadiga / exaustão',
    elemento: 'Agua',
    perguntas: ['Do que você precisa descansar de verdade?'],
  },
  insonia: {
    label: 'Insônia',
    elemento: 'Fogo',
    perguntas: ['Que pensamento volta quando você deita para dormir?'],
  },
  ansiedade_plexo: {
    label: 'Ansiedade no plexo solar',
    elemento: 'Terra',
    perguntas: ['O que te dá a sensação de ameaça neste momento?'],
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
