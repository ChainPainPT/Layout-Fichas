/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AgeBracket, WorksheetArchetype, WorksheetConfig } from '../utils/pedagogicalRules';

export interface InspirationAsset {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  archetype: WorksheetArchetype;
  ageBracket: AgeBracket;
  subject: 'Matemática' | 'Português' | 'Estudo do Meio';
  mechanicTag: string;
  whyItWorks: string;
  modernUpgradeTip: string;
  presetConfig: WorksheetConfig;
}

export const INSPIRATION_ASSETS: InspirationAsset[] = [
  {
    id: 'editorial-time-assessment',
    title: 'Avaliação Editorial com Rubrica Formativa',
    subtitle: 'Medição do Tempo · 4.º Ano (9–10 anos)',
    imageUrl: '/assets/aistudio/925852527_1463110095288917_1331275645807466353_n_63d0893c.jpg',
    archetype: 'editorial',
    ageBracket: '9-10',
    subject: 'Matemática',
    mechanicTag: 'Relógios Analógicos + Grelha + Rubrica PDA',
    whyItWorks:
      'Combina cabeçalho estruturado por competência (PDA 1 / PDA 2), relógios vetoriais limpos, grelha quadriculada dedicada ao cálculo e tabela de autoavaliação em 3 níveis no rodapé.',
    modernUpgradeTip:
      'Use apenas 1 cor de destaque temática por unidade (ex: Âmbar para Tempo, Violeta para Geometria) e mantenha 12mm de margem limpa.',
    presetConfig: {
      title: '¿Qué aprendí? Medição do Tempo e Escalas',
      subject: 'Matemática',
      ageBracket: '9-10',
      archetype: 'editorial',
      duaLevel: '2-regular',
      colorMode: 'editorial-color',
      fontSizePt: 13,
      lineSpacing: 1.4,
      itemsPerPage: 4,
      includeScratchGrid: true,
      includeInfoCapsule: true,
      includeSelfRubric: true,
      includeCutFoldGuides: false,
      themeTopic: 'Conversão de Horas, Minutos e Lustros'
    }
  },
  {
    id: 'editorial-geometry-prisms',
    title: 'Geometria 3D & Cápsula Informativa',
    subtitle: 'Corpos Geométricos · 3.º e 4.º Ano (8–10 anos)',
    imageUrl: '/assets/aistudio/931825513_4631942787074200_1800361973278827170_n_9bcfc6ef.jpg',
    archetype: 'editorial',
    ageBracket: '8-9',
    subject: 'Matemática',
    mechanicTag: 'Cápsula Teórica + Tabela de Faces/Vértices',
    whyItWorks:
      'Apresenta a regra numa "Cápsula Informativa" pontilhada antes da prática. A tabela de prismas alinha a representação isométrica 3D diretamente com a contagem de faces, arestas e vértices.',
    modernUpgradeTip:
      'Destaque a base de cada prisma com uma cor translúcida suave para facilitar a identificação da forma poligonal por alunos com DUA.',
    presetConfig: {
      title: 'Corpos Geométricos: Oficina de Prismas',
      subject: 'Matemática',
      ageBracket: '8-9',
      archetype: 'editorial',
      duaLevel: '2-regular',
      colorMode: 'editorial-color',
      fontSizePt: 14,
      lineSpacing: 1.45,
      itemsPerPage: 3,
      includeScratchGrid: false,
      includeInfoCapsule: true,
      includeSelfRubric: true,
      includeCutFoldGuides: false,
      themeTopic: 'Faces, Arestas e Vértices dos Prismas'
    }
  },
  {
    id: 'editorial-mental-bingo',
    title: 'Bingo de Cálculo Mental & Estratégias',
    subtitle: 'Multiplicação e Divisão · 3.º e 4.º Ano (8–10 anos)',
    imageUrl: '/assets/aistudio/935739800_1731132078571207_6217815618115120831_n_5f65ea99.jpg',
    archetype: 'editorial',
    ageBracket: '8-9',
    subject: 'Matemática',
    mechanicTag: 'Bingo 4x4 + Grelha de Registo + Decomposição',
    whyItWorks:
      'Transforma o treino de cálculo mental num jogo coletivo de Bingo com grelha quadriculada ao lado para comprovar operações e cartões de estratégia ("Arredondar e subtrair").',
    modernUpgradeTip:
      'Use algarismos tabulares (tabular-nums) na grelha do Bingo para alinhamento vertical imediato.',
    presetConfig: {
      title: 'Bingo do Mercado & Cálculo Mental Rápido',
      subject: 'Matemática',
      ageBracket: '8-9',
      archetype: 'editorial',
      duaLevel: '2-regular',
      colorMode: 'editorial-color',
      fontSizePt: 14,
      lineSpacing: 1.45,
      itemsPerPage: 3,
      includeScratchGrid: true,
      includeInfoCapsule: true,
      includeSelfRubric: false,
      includeCutFoldGuides: false,
      themeTopic: 'Dobro, Triplo e Metade no Mercado'
    }
  },
  {
    id: 'editorial-pyramids-crossword',
    title: 'Pirâmides Aditivas & Palavras Cruzadas Numéricas',
    subtitle: 'Soma e Subtração · 3.º e 4.º Ano (8–10 anos)',
    imageUrl: '/assets/aistudio/935788431_1833473774554641_5893157837811196279_n_df54851b.jpg',
    archetype: 'editorial',
    ageBracket: '9-10',
    subject: 'Matemática',
    mechanicTag: 'Pirâmide de Blocos + Crucigrama + Algarismo Oculto',
    whyItWorks:
      'Substitui listas monótonas de contas por puzzles autocorretivos: na pirâmide e no crucigrama, o aluno deteta sozinho se um resultado intermédio não bate certo.',
    modernUpgradeTip:
      'Coloque sempre uma faixa quadriculada larga imediatamente abaixo da pirâmide para evitar rascunhos nas margens.',
    presetConfig: {
      title: 'Pirâmides Aditivas e Crucigrama de Operações',
      subject: 'Matemática',
      ageBracket: '9-10',
      archetype: 'editorial',
      duaLevel: '3-desafio',
      colorMode: 'editorial-color',
      fontSizePt: 13,
      lineSpacing: 1.4,
      itemsPerPage: 3,
      includeScratchGrid: true,
      includeInfoCapsule: false,
      includeSelfRubric: true,
      includeCutFoldGuides: false,
      themeTopic: 'Somas, Subtrações e Algarismos em Falta'
    }
  },
  {
    id: 'narrative-barnaby-shop',
    title: 'Narrativa Ilustrada: A Loja de Curiosidades',
    subtitle: 'Problemas Visuais de Soma e Subtração · 1.º e 2.º Ano (6–8 anos)',
    imageUrl: '/assets/aistudio/911108718_2150213195825574_693596062653507951_n_c747ac7f.jpg',
    archetype: 'narrative',
    ageBracket: '6-7',
    subject: 'Matemática',
    mechanicTag: 'Cenário de Topo + 3 Tiras de Banda Desenhada',
    whyItWorks:
      'Ancora os problemas matemáticos num mundo imaginário coeso (a loja mágica de Barnaby). Os números-chave surgem em tamanho gigante dentro do texto e os objetos podem ser contados e pintados.',
    modernUpgradeTip:
      'Mantenha o traço a preto e branco puro (Eco-Print) para que o ato de colorir funcione como recompensa após resolver cada tira.',
    presetConfig: {
      title: 'A Loja Mágica: Poções e Moedas de Soma',
      subject: 'Matemática',
      ageBracket: '6-7',
      archetype: 'narrative',
      duaLevel: '1-apoio',
      colorMode: 'eco-lineart',
      fontSizePt: 18,
      lineSpacing: 1.6,
      itemsPerPage: 3,
      includeScratchGrid: false,
      includeInfoCapsule: false,
      includeSelfRubric: false,
      includeCutFoldGuides: false,
      themeTopic: 'Adição e Subtração com Apoio Pictórico'
    }
  },
  {
    id: 'narrative-hidden-castle',
    title: 'Busca Visual & Contagem no Castelo Mágico',
    subtitle: 'Atenção, Discriminação Visual e Contagem · 6–8 anos',
    imageUrl: '/assets/aistudio/929223029_1529421175911407_7478411330720721840_n_2a509714.jpg',
    archetype: 'narrative',
    ageBracket: '6-7',
    subject: 'Matemática',
    mechanicTag: 'Cena "Onde Está?" + Registo por Ícone',
    whyItWorks:
      'Desenvolve atenção sustentada e perceção figura-fundo antes da escrita do numeral. A barra inferior isola cada elemento (Duende, Fada, Poção, Caldeirão, Dragão) com caixa larga de registo.',
    modernUpgradeTip:
      'Ideal para alunos com PHDA/TDAH quando combinado com a instrução de pintar cada categoria de uma cor diferente à medida que contam.',
    presetConfig: {
      title: 'O Castelo Escondido: Observa, Pinta e Conta',
      subject: 'Matemática',
      ageBracket: '6-7',
      archetype: 'narrative',
      duaLevel: '1-apoio',
      colorMode: 'eco-lineart',
      fontSizePt: 18,
      lineSpacing: 1.6,
      itemsPerPage: 2,
      includeScratchGrid: false,
      includeInfoCapsule: true,
      includeSelfRubric: false,
      includeCutFoldGuides: false,
      themeTopic: 'Discriminação Visual e Contagem até 10'
    }
  },
  {
    id: 'narrative-matrix-patterns',
    title: 'Padrões Lógicos & "Falha na Matriz"',
    subtitle: 'Raciocínio Lógico e Sequências · 7–9 anos',
    imageUrl: '/assets/aistudio/928306688_1195201206272420_1151540213164396269_n_50da8cdb.jpg',
    archetype: 'narrative',
    ageBracket: '8-9',
    subject: 'Matemática',
    mechanicTag: 'Continuar Padrão + Detetar Intruso + Simetria',
    whyItWorks:
      'Articula três mecânicas cognitivas numa só página: completar a série, identificar o erro na sequência ("Fallo de la matriz") e reprodução espacial lado a lado.',
    modernUpgradeTip:
      'Use caixas vazias com borda arredondada de 2px para delimitar claramente onde o aluno deve desenhar os próximos 3 símbolos.',
    presetConfig: {
      title: 'Padrões Mágicos e Detetive de Sequências',
      subject: 'Matemática',
      ageBracket: '8-9',
      archetype: 'narrative',
      duaLevel: '2-regular',
      colorMode: 'eco-lineart',
      fontSizePt: 15,
      lineSpacing: 1.5,
      itemsPerPage: 3,
      includeScratchGrid: false,
      includeInfoCapsule: true,
      includeSelfRubric: false,
      includeCutFoldGuides: false,
      themeTopic: 'Sequências, Padrões AB/ABC e Deteção de Erros'
    }
  },
  {
    id: 'narrative-crocodile-comparison',
    title: 'Metáfora Visual: Maior, Menor e Igual',
    subtitle: 'Comparação de Quantidades · 1.º e 2.º Ano (6–7 anos)',
    imageUrl: '/assets/aistudio/932420454_1632108202275295_2906537333829559421_n_ff6f285b.jpg',
    archetype: 'narrative',
    ageBracket: '6-7',
    subject: 'Matemática',
    mechanicTag: 'Mnemónica do Jacaré + Duplo Registo (Número e Símbolo)',
    whyItWorks:
      'Os 3 cartões de topo ancoram a direção da boca do jacaré com exemplos concretos (7 > 3). Na prática, o aluno escreve primeiro a quantidade de cada lado antes de decidir o sinal central.',
    modernUpgradeTip:
      'Garante transição suave do nível concreto (contar objetos) para o simbólico (algarismo + operador relacional).',
    presetConfig: {
      title: 'Maior que, Menor que e Igual: Desafios de Comparação',
      subject: 'Matemática',
      ageBracket: '6-7',
      archetype: 'narrative',
      duaLevel: '1-apoio',
      colorMode: 'eco-lineart',
      fontSizePt: 18,
      lineSpacing: 1.6,
      itemsPerPage: 3,
      includeScratchGrid: false,
      includeInfoCapsule: true,
      includeSelfRubric: false,
      includeCutFoldGuides: false,
      themeTopic: 'Operadores >, < e = com Suporte Pictórico'
    }
  },
  {
    id: 'manipulative-number-cylinder',
    title: 'Tiras Mágicas para Cilindro Manipulável',
    subtitle: 'Aprendizagem Cinestésica · 6–8 anos',
    imageUrl: '/assets/aistudio/920475219_1853335239008697_160313818947426145_n_5789a924.jpg',
    archetype: 'manipulative',
    ageBracket: '6-7',
    subject: 'Matemática',
    mechanicTag: 'Instruções 1-2-3-4 + Tiras de Recorte para Rolo',
    whyItWorks:
      'Inclui manual visual em 4 passos numerados (Recorta · Usa um tubo · Cola · Pronto!) que permite à criança construir um contador rotativo físico sem depender da leitura de texto longo.',
    modernUpgradeTip:
      'Adicione sempre o ícone de tesoura no início de cada linha tracejada e uma aba de colagem sombreada na extremidade.',
    presetConfig: {
      title: 'Cilindro Rotativo de Números e Operações',
      subject: 'Matemática',
      ageBracket: '6-7',
      archetype: 'manipulative',
      duaLevel: '1-apoio',
      colorMode: 'eco-lineart',
      fontSizePt: 17,
      lineSpacing: 1.55,
      itemsPerPage: 2,
      includeScratchGrid: false,
      includeInfoCapsule: true,
      includeSelfRubric: false,
      includeCutFoldGuides: true,
      themeTopic: 'Construção de Cilindro Manipulável 0 a 9'
    }
  },
  {
    id: 'manipulative-animal-wristbands',
    title: 'Pulseiras de Recompensa & Identidade de Grupo',
    subtitle: 'Expressão Plástica e Estudo do Meio · 6–8 anos',
    imageUrl: '/assets/aistudio/928363097_29300669409596313_1389633455293330166_n_88f0adcb.jpg',
    archetype: 'manipulative',
    ageBracket: '6-7',
    subject: 'Estudo do Meio',
    mechanicTag: 'Molde Vestível + Crachá de Equipa',
    whyItWorks:
      'O design sai da folha A4 e passa para o pulso da criança. Excelente para gamificar missões de sala de aula (Equipa Raposa, Equipa Coruja) ou escrever palavras-passe no verso da tira.',
    modernUpgradeTip:
      'Deixe a faixa lateral em branco para o aluno escrever o seu nome, tabuada-alvo ou missão do dia antes de colar no pulso.',
    presetConfig: {
      title: 'Pulseiras da Floresta: Guardiões da Natureza',
      subject: 'Estudo do Meio',
      ageBracket: '6-7',
      archetype: 'manipulative',
      duaLevel: '1-apoio',
      colorMode: 'eco-lineart',
      fontSizePt: 18,
      lineSpacing: 1.6,
      itemsPerPage: 2,
      includeScratchGrid: false,
      includeInfoCapsule: false,
      includeSelfRubric: false,
      includeCutFoldGuides: true,
      themeTopic: 'Animais da Floresta e Missões em Equipa'
    }
  },
  {
    id: 'manipulative-cube-net',
    title: 'Planificação 3D do Cubo com Abas de Colagem',
    subtitle: 'Raciocínio Espacial · 3.º e 4.º Ano (8–10 anos)',
    imageUrl: '/assets/aistudio/935543758_2690029908113046_8155852870585462638_n_53c97d97.jpg',
    archetype: 'manipulative',
    ageBracket: '9-10',
    subject: 'Matemática',
    mechanicTag: 'Molde A-B-C-D-E-F + Previsão Mental + Verificação',
    whyItWorks:
      'Pede primeiro ao aluno que imagine o cubo fechado ("Que face fica oposta à face A?") e só depois recorta e monta para comprovar fisicamente a sua hipótese.',
    modernUpgradeTip:
      'Diferencie visualmente linha de corte (tracejado escuro exterior com tesoura) de linha de vincar/dobrar (linha contínua interior).',
    presetConfig: {
      title: 'Construímos um Cubo: Planificação e Faces Opostas',
      subject: 'Matemática',
      ageBracket: '9-10',
      archetype: 'manipulative',
      duaLevel: '2-regular',
      colorMode: 'editorial-color',
      fontSizePt: 13,
      lineSpacing: 1.4,
      itemsPerPage: 3,
      includeScratchGrid: false,
      includeInfoCapsule: true,
      includeSelfRubric: true,
      includeCutFoldGuides: true,
      themeTopic: 'Planificação do Cubo e Geometria no Espaço'
    }
  },
  {
    id: 'editorial-literacy-professions',
    title: 'Consciência Silábica & Alfabeto Móvel',
    subtitle: 'Língua Portuguesa · 1.º e 2.º Ano (6–7 anos)',
    imageUrl: '/assets/aistudio/932542360_2114305752542842_1174213334473723241_n_b3442f7f.jpg',
    archetype: 'editorial',
    ageBracket: '6-7',
    subject: 'Português',
    mechanicTag: 'Grelha 3x3 Ilustrada + Sílaba Oculta + Desafio de Ditado',
    whyItWorks:
      'Grelha 3x3 ultra-limpa com ilustrações modernas de profissões (programador, treinador, agricultor) e lacunas silábicas coloridas de alto contraste, fechando com reto de ditado no caderno.',
    modernUpgradeTip:
      'Use traços individuais por letra (_ _ _) ou caixa silábica larga para indicar exatamente quantas letras faltam na palavra.',
    presetConfig: {
      title: 'Profissões da Nossa Comunidade: Completa as Sílabas',
      subject: 'Português',
      ageBracket: '6-7',
      archetype: 'editorial',
      duaLevel: '1-apoio',
      colorMode: 'editorial-color',
      fontSizePt: 18,
      lineSpacing: 1.6,
      itemsPerPage: 3,
      includeScratchGrid: false,
      includeInfoCapsule: true,
      includeSelfRubric: false,
      includeCutFoldGuides: false,
      themeTopic: 'Consciência Silábica e Profissões'
    }
  }
];
