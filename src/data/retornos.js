// Opções da tela de Retorno (evolução emocional, postural e energética)

export const ESTAGIOS_CONSCIENCIA = {
  inconsciente: 'Inconsciente',
  reconhecimento: 'Reconhecimento',
  ressignificacao: 'Ressignificação',
  integracao: 'Integração',
}

export const MOBILIDADE_MANDIBULAR = {
  travada: 'Travada',
  melhora_parcial: 'Melhora parcial',
  fluida: 'Fluida',
}

export const PROGRESSO_SINTOMA = {
  inalterado: 'Inalterado',
  aliviado: 'Aliviado',
  remitido: 'Remitido',
}

export const STATUS_CHAKRA = {
  congestionado: 'Congestionado',
  em_harmonizacao: 'Em harmonização',
  equilibrado: 'Equilibrado',
}

export const MUDANCAS_COMPORTAMENTO = [
  'Coloca limites',
  'Expressa o que sente',
  'Menos reatividade',
  'Dorme melhor',
  'Mais leveza',
  'Soltou uma mágoa',
  'Retomou projetos',
  'Mais autocuidado',
]

export const SINAIS_NEUROVEGETATIVOS = [
  'Bocejos',
  'Peristaltismo',
  'Suspiros',
  'Calor local',
  'Relaxamento súbito',
  'Lacrimejamento',
  'Formigamento',
  'Sono na sessão',
]

// Cores das 3 séries do gráfico (validadas para daltonismo)
export const INDICES = [
  { chave: 'intensidade_emocional', nome: 'Tensão emocional', curto: 'Emocional', cor: '#257de0' },
  { chave: 'tensao_atm', nome: 'Dor/tensão postural (ATM)', curto: 'Postural', cor: '#f47230' },
  { chave: 'estagnacao_meridiano', nome: 'Estagnação energética', curto: 'Energético', cor: '#00b894' },
]

// Variação entre a 1ª sessão e a atual. Notas menores = melhora.
export function variacao(primeira, atual) {
  if (primeira == null || atual == null) return null
  if (primeira === 0) return { texto: atual === 0 ? '0' : `+${atual} pts`, melhorou: atual <= 0 }
  const pct = Math.round(((atual - primeira) / primeira) * 100)
  return { texto: `${pct > 0 ? '+' : ''}${pct}%`, melhorou: pct <= 0 }
}

// Sugestão de transição de Raio: tensão emocional e ATM abaixo de 4
// depois de trabalhar com o 7º (Violeta) ou 6º (Rubi-Dourado).
export function sugerirTransicao({ intensidade, atm, raioAnterior, sintomasProgresso, sintomas }) {
  if (intensidade == null || atm == null) return null
  if (!(intensidade < 4 && atm < 4)) return null
  if (raioAnterior !== 6 && raioAnterior !== 7) return null
  const corpoPendente = Object.values(sintomasProgresso || {}).some((v) => v !== 'remitido') ||
    (sintomas || []).includes('fadiga_exaustao')
  return {
    recomendado: corpoPendente ? 5 : 1,
    motivo: corpoPendente
      ? 'A tensão emocional e a da ATM baixaram, mas ainda há sinais no corpo: o 5º Raio (Verde) ajuda na regeneração física.'
      : 'A tensão emocional e a da ATM baixaram e os sinais no corpo remitiram: o 1º Raio (Azul) ajuda a ancorar limites.',
  }
}
