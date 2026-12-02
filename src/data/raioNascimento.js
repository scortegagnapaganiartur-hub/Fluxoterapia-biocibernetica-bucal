// ============================================================================
// Raio de nascimento — calculado pela soma dos números da data de nascimento
// (numerologia), reduzida a um algarismo. Como são 7 Raios, 8 e 9 diminuem 7:
// 8 → 1º Raio, 9 → 2º Raio.
//
// Para cada Raio: potenciais em equilíbrio, excesso (fascínio) e falta
// (processo depressivo). Textos para revisão do terapeuta.
// ============================================================================

export const RAIO_NASCIMENTO = {
  1: {
    essencia: 'Vontade, poder e coragem',
    equilibrio: [
      'Liderança natural e iniciativa',
      'Coragem para agir e tomar decisões',
      'Força de vontade, determinação e fé',
      'Capacidade de proteger e de colocar limites claros',
    ],
    fascinio: [
      'Autoritarismo e necessidade de controlar',
      'Rigidez, impaciência e imposição da própria vontade',
      'Raiva e reações explosivas',
      'Dificuldade de ouvir e de ceder',
    ],
    depressivo: [
      'Falta de vontade e de iniciativa',
      'Dificuldade de decidir e de dizer "não"',
      'Medo, submissão e sensação de impotência',
      'Deixar que os outros ocupem o seu espaço',
    ],
  },
  2: {
    essencia: 'Sabedoria, iluminação e compreensão',
    equilibrio: [
      'Clareza mental e discernimento',
      'Gosto por estudar, aprender e ensinar',
      'Paciência e compreensão',
      'Capacidade de enxergar o todo',
    ],
    fascinio: [
      'Excesso de análise e ruminação mental',
      'Intelectualizar tudo e se afastar do sentir',
      'Arrogância intelectual e frieza',
      'Viver mais na cabeça do que no corpo',
    ],
    depressivo: [
      'Confusão mental e dispersão',
      'Dúvida constante e insegurança para escolher',
      'Dificuldade de aprender ou de se concentrar',
      'Sensação de não saber o próprio caminho',
    ],
  },
  3: {
    essencia: 'Amor, acolhimento e perdão',
    equilibrio: [
      'Amor incondicional e acolhimento',
      'Facilidade para perdoar e conciliar',
      'Tolerância, gentileza e diplomacia',
      'Capacidade de criar vínculos saudáveis',
    ],
    fascinio: [
      'Dependência afetiva e apego',
      'Possessividade e ciúme',
      'Sacrificar-se para agradar e ser aceito(a)',
      'Esquecer de si mesmo(a) para cuidar dos outros',
    ],
    depressivo: [
      'Carência e sensação de solidão',
      'Autodesvalorização e baixa autoestima',
      'Mágoas guardadas e dificuldade de perdoar',
      'Dificuldade de dar e de receber afeto',
    ],
  },
  4: {
    essencia: 'Pureza, disciplina e harmonia',
    equilibrio: [
      'Disciplina, organização e perseverança',
      'Pureza de intenção e retidão',
      'Senso estético e busca de harmonia',
      'Capacidade de estruturar e concluir projetos',
    ],
    fascinio: [
      'Perfeccionismo e autocrítica severa',
      'Rigidez com regras e com detalhes',
      'Intolerância aos próprios erros e aos dos outros',
      'Cobrança excessiva',
    ],
    depressivo: [
      'Desorganização e falta de rumo',
      'Desânimo e abandono de projetos no meio',
      'Descuido consigo mesmo(a)',
      'Sensação de que nada vale o esforço',
    ],
  },
  5: {
    essencia: 'Verdade, cura e concentração',
    equilibrio: [
      'Foco, concentração e precisão',
      'Compromisso com a verdade',
      'Dom para a cura e para cuidar do corpo',
      'Busca por conhecimento prático e aplicado',
    ],
    fascinio: [
      'Ceticismo e necessidade de provar tudo',
      'Crítica excessiva e dogmatismo',
      'Frieza e distanciamento emocional',
      'Preocupação exagerada com a saúde',
    ],
    depressivo: [
      'Falta de foco e de disciplina',
      'Autoengano e dificuldade de encarar a verdade',
      'Descuido com a própria saúde',
      'Desesperança na própria cura',
    ],
  },
  6: {
    essencia: 'Devoção, paz e serviço',
    equilibrio: [
      'Vocação para servir e ajudar',
      'Paz interior e compaixão',
      'Devoção, fé e entrega',
      'Idealismo que inspira os outros',
    ],
    fascinio: [
      'Fanatismo e intolerância com quem pensa diferente',
      'Servir até se esgotar (martírio)',
      'Idealizar pessoas e situações',
      'Entrega cega, sem discernimento',
    ],
    depressivo: [
      'Descrença e falta de sentido na vida',
      'Apatia e isolamento',
      'Desânimo espiritual',
      'Sensação de abandono',
    ],
  },
  7: {
    essencia: 'Transmutação, liberdade e renovação',
    equilibrio: [
      'Capacidade de transmutar e de recomeçar',
      'Liberdade interior e criatividade',
      'Facilidade para perdoar e soltar o passado',
      'Sentido de ritual e de sagrado no cotidiano',
    ],
    fascinio: [
      'Misticismo excessivo e fuga da realidade',
      'Mudanças constantes, sem criar raiz',
      'Rebeldia e dificuldade com compromissos',
      'Apego a rituais como forma de controle',
    ],
    depressivo: [
      'Estagnação e sensação de prisão',
      'Culpa e ressentimento',
      'Dificuldade de mudar e de se renovar',
      'Peso do passado que não se transforma',
    ],
  },
}

function somaDigitos(n) {
  return String(n).split('').reduce((s, d) => s + Number(d), 0)
}

// iso: 'AAAA-MM-DD'. Devolve null se a data for inválida.
export function calcularRaioNascimento(iso) {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null
  const [ano, mes, dia] = iso.split('-')
  const digitos = `${dia}${mes}${ano}`.split('').map(Number)
  const soma = digitos.reduce((s, d) => s + d, 0)
  if (!soma) return null

  const reducoes = [soma]
  let n = soma
  while (n > 9) {
    n = somaDigitos(n)
    reducoes.push(n)
  }
  const raio = n > 7 ? n - 7 : n

  const conta = `${digitos.join(' + ')} = ${reducoes.join(' → ')}${n > 7 ? ` − 7 = ${raio}` : ''}`
  return { raio, numero: n, conta }
}
