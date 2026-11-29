/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AgeBracket, DuaLevel, PrintColorMode, WorksheetArchetype } from '../utils/pedagogicalRules';

export type VariantDomainId =
  | 'tempo-sexagesimal'
  | 'geometria-solidos'
  | 'operacoes-calculo'
  | 'padroes-comparacao'
  | 'literacia-silabas';

export interface LayoutVariantCardSpec {
  archetype: WorksheetArchetype;
  archetypeTitle: string;
  badgeSummary: string;
  targetAge: AgeBracket;
  recommendedDua: DuaLevel;
  printMode: PrintColorMode;
  referenceImageUrl: string;
  exerciseTitle: string;
  promptInstruction: string;
  visualStructureExplanation: string;
  pedagogicalRationale: string;
  teacherImplementationNote: string;
  componentSchemaJson: {
    componentType: string;
    layoutGrid: string;
    scaffoldingProps: Record<string, string | number | boolean | string[] | number[]>;
    studentResponseType: string;
  };
}

export interface ExerciseDomainVariants {
  domainId: VariantDomainId;
  domainName: string;
  curriculumGoal: string;
  subject: 'Matemática' | 'Português' | 'Estudo do Meio';
  variants: Record<WorksheetArchetype, LayoutVariantCardSpec>;
}

export const EXERCISE_VARIANT_DOMAINS: ExerciseDomainVariants[] = [
  {
    domainId: 'tempo-sexagesimal',
    domainName: '01. Medição do Tempo & Sistema Sexagesimal',
    curriculumGoal: 'Ler horas em relógios analógicos, calcular durações e converter unidades temporais (min, s, h, lustro, década).',
    subject: 'Matemática',
    variants: {
      editorial: {
        archetype: 'editorial',
        archetypeTitle: 'Variante A · Editorial Estruturado (Manual & IAVE)',
        badgeSummary: '8–10 Anos · Cápsula + Relógios Duplos + Grelha 5mm',
        targetAge: '9-10',
        recommendedDua: '2-regular',
        printMode: 'editorial-color',
        referenceImageUrl: '/assets/aistudio/926563580_1730752131985773_3272390577999231162_n_b715e296.jpg',
        exerciseTitle: 'A Corrida Atlética & Duração de Viagens',
        promptInstruction:
          'Observa a hora de partida e de chegada de cada corredor nos relógios analógicos. Calcula quanto durou o percurso em horas e minutos e converte tudo para minutos na grelha.',
        visualStructureExplanation:
          'Organiza o exercício em 2 cartões simétricos lado a lado. Cada cartão contém o par de relógios SVG ("Partida → Chegada") no topo e caixas de preenchimento estruturadas ([ ] h [ ] min / Total: [ ] min) imediatamente abaixo, seguidas de grelha quadriculada de 5mm para cálculo.',
        pedagogicalRationale:
          'Separa a leitura visual dos ponteiros (passo 1) da conversão aritmética sexagesimal (passo 2). A grelha quadriculada evita que o aluno erre o alinhamento ao multiplicar por 60.',
        teacherImplementationNote:
          'Renderizar relógios via componente SVG parametrizado (<AnalogClock hours={4} minutes={40} />) para nunca perder nitidez na impressão A4.',
        componentSchemaJson: {
          componentType: 'DualClockDurationBlock',
          layoutGrid: 'grid-cols-2 gap-6',
          scaffoldingProps: {
            startClock: '08:15',
            endClock: '09:40',
            showScratchGrid5mm: true,
            unitSuffixes: ['h', 'min']
          },
          studentResponseType: 'structured-numeric-boxes'
        }
      },
      narrative: {
        archetype: 'narrative',
        archetypeTitle: 'Variante B · Narrativo & Gamificado (Eco-Print P&B)',
        badgeSummary: '6–8 Anos · Relógios Kawaii + Missão Ilustrada para Colorir',
        targetAge: '6-7',
        recommendedDua: '1-apoio',
        printMode: 'eco-lineart',
        referenceImageUrl: '/assets/aistudio/921852200_1624804885363786_1151266343382664083_n_bcc70253.jpg',
        exerciseTitle: 'Missão Espacial: O Cronómetro da Sofia e do Astronauta',
        promptInstruction:
          'A Sofia começou os trabalhos às 4:30 e demorou 45 minutos em Matemática. Ajuda o relógio sorridente a descobrir a que horas terminou e pinta o astronauta!',
        visualStructureExplanation:
          'Layout vertical em 3 faixas largas com contorno preto de 2px (estilo banda desenhada). À esquerda de cada faixa surge uma personagem expressiva a preto e branco (relógio kawaii, astronauta, cronómetro) que ocupa 30% da largura; à direita surge o enunciado em fonte 18pt e uma caixa larga "R: ________".',
        pedagogicalRationale:
          'Reduz a ansiedade matemática em alunos mais novos (6–8 anos) ao personificar o objeto de estudo (o relógio sorridente) e usar o ato de colorir a personagem como recompensa imediata após resolver cada faixa.',
        teacherImplementationNote:
          'Usar ilustrações SVG/Line-art monocromáticas puras (#0F172A sobre #FFFFFF) sem meios-tons cinzentos, garantindo fotocópias perfeitas a custo zero de cor.',
        componentSchemaJson: {
          componentType: 'NarrativeStoryStripBlock',
          layoutGrid: 'flex-col gap-4 border-2 border-slate-900',
          scaffoldingProps: {
            characterAsset: 'kawaii-clock-astronaut',
            colorMode: 'pure-lineart-bw',
            fontSizePt: 18,
            highlightNumbersInText: true
          },
          studentResponseType: 'wide-handwriting-line'
        }
      },
      manipulative: {
        archetype: 'manipulative',
        archetypeTitle: 'Variante C · Manipulável & Jogo Cinestésico (Recorte)',
        badgeSummary: '7–10 Anos · Memorama de 16 Cartões Recortáveis',
        targetAge: '8-9',
        recommendedDua: '2-regular',
        printMode: 'editorial-color',
        referenceImageUrl: '/assets/aistudio/933676728_1806921830609456_3745044164057426478_n_4bf114a4.jpg',
        exerciseTitle: 'Memorama do Tempo: Emparelha Conceito e Duração',
        promptInstruction:
          'Recorta os 16 cartões pela linha tracejada exterior. Joga a pares virando dois cartões de cada vez para formar pares (ex: Lustro = 5 anos) e cola os pares no teu caderno.',
        visualStructureExplanation:
          'Grelha 4×4 de cartões com cantos arredondados inserida dentro de uma zona delimitada por linha tracejada com ícone de tesoura. As duas primeiras linhas têm fundo sólido (conceitos: Quinzena, Bimestre, Semestre, Lustro, Década, Século) e as duas inferiores têm fundo branco com borda dupla (durações: 15 dias, 2 meses, 6 meses, 5 anos, 10 anos, 100 anos).',
        pedagogicalRationale:
          'Ativa a memória espacial e o trabalho cooperativo a pares. Ao recortar e manipular fisicamente os cartões antes de os colar no caderno, a retenção lexical de unidades temporais aumenta drasticamente.',
        teacherImplementationNote:
          'Garantir espaçamento mínimo de 4mm (gap-3) entre cartões e linha tracejada externa (`border-dashed`) para facilitar o manuseamento da tesoura por crianças até 10 anos.',
        componentSchemaJson: {
          componentType: 'CutoutMemoryCardGrid',
          layoutGrid: 'grid-cols-4 gap-3 border-2 border-dashed',
          scaffoldingProps: {
            cardPairsCount: 8,
            showScissorGuide: true,
            differentiateConceptAndValueColors: true
          },
          studentResponseType: 'physical-cut-match-paste'
        }
      }
    }
  },
  {
    domainId: 'geometria-solidos',
    domainName: '02. Geometria 3D, Prismas & Planificações',
    curriculumGoal: 'Identificar faces, arestas e vértices de prismas e pirâmides e relacionar sólidos 3D com a sua planificação 2D.',
    subject: 'Matemática',
    variants: {
      editorial: {
        archetype: 'editorial',
        archetypeTitle: 'Variante A · Editorial Estruturado (Tabela Analítica)',
        badgeSummary: '8–10 Anos · Cápsula + Tabela Isométrica de Faces/Vértices',
        targetAge: '8-9',
        recommendedDua: '2-regular',
        printMode: 'editorial-color',
        referenceImageUrl: '/assets/aistudio/931825513_4631942787074200_1800361973278827170_n_9bcfc6ef.jpg',
        exerciseTitle: 'Oficina de Prismas: Base, Faces, Arestas e Vértices',
        promptInstruction:
          'Observa cada caixa geométrica na tabela. Identifica o polígono da base (destacado a cor) e regista o número exato de faces, arestas e vértices.',
        visualStructureExplanation:
          'Tabela estruturada de 5 colunas (Prisma 3D | Forma da Base | Faces | Arestas | Vértices) precedida por uma Cápsula Informativa tracejada. Na primeira coluna, cada sólido 3D tem a face superior sombreada a lilás suave para isolar visualmente o polígono gerador.',
        pedagogicalRationale:
          'O sombreamento seletivo da base funciona como pista visual DUA: o aluno conta primeiro os lados da base colorida e descobre a regularidade matemática (Faces = n + 2, Vértices = 2n, Arestas = 3n).',
        teacherImplementationNote:
          'Usar altura mínima de linha de 56px na tabela para que a escrita manual da criança caiba folgadamente sem tocar nas bordas.',
        componentSchemaJson: {
          componentType: 'GeometricSolidsTableBlock',
          layoutGrid: 'table-fixed w-full border-collapse',
          scaffoldingProps: {
            solids: ['triangular-prism', 'cube', 'pentagonal-prism', 'hexagonal-prism'],
            highlightBasePolygon: true,
            columns: ['Prisma', 'Forma da Base', 'Faces', 'Arestas', 'Vértices']
          },
          studentResponseType: 'tabular-cells'
        }
      },
      narrative: {
        archetype: 'narrative',
        archetypeTitle: 'Variante B · Narrativo & Investigação Visual',
        badgeSummary: '7–9 Anos · Detetive de Planificações + Caixa Misteriosa',
        targetAge: '8-9',
        recommendedDua: '1-apoio',
        printMode: 'editorial-color',
        referenceImageUrl: '/assets/aistudio/930679428_907068322495258_848328744786261443_n_03ebe50b.jpg',
        exerciseTitle: 'O Enigma das Caixas e do Dado Mágico',
        promptInstruction:
          'Nem todos os moldes fecham um cubo perfeito! Marca com um visto (✓) apenas as planificações que funcionam e descobre os números escondidos nas faces opostas do dado (sabendo que somam sempre 7).',
        visualStructureExplanation:
          'Divide a página em 3 desafios visuais progressivos: 1) Grelha de 8 tetraminós/hexaminós com caixa de verificação por baixo; 2) Emparelhamento visual entre 3 caixas 3D numeradas (1, 2, 3) e 3 moldes abertos (A, B, C); 3) Cruz de dado com números parciais (2, 3, 1) para deduzir as faces opostas.',
        pedagogicalRationale:
          'Estimula a rotação mental 3D sem exigir cálculo pesado. O desafio do dado ("faces opostas somam 7") gamifica a visualização espacial.',
        teacherImplementationNote:
          'Renderizar as planificações numa grelha SVG modular onde cada quadrado unitário tem exatamente a mesma dimensão.',
        componentSchemaJson: {
          componentType: 'SpatialRotationPuzzleBlock',
          layoutGrid: 'grid-cols-4 gap-4',
          scaffoldingProps: {
            netCandidatesCount: 8,
            includeOppositeFacesDicePuzzle: true,
            diceTargetSum: 7
          },
          studentResponseType: 'checkbox-and-grid-fill'
        }
      },
      manipulative: {
        archetype: 'manipulative',
        archetypeTitle: 'Variante C · Manipulável 3D (Molde com Abas & Kawaii)',
        badgeSummary: '6–10 Anos · Planificação Recortável A4 (Cubo / Pirâmide)',
        targetAge: '6-7',
        recommendedDua: '1-apoio',
        printMode: 'eco-lineart',
        referenceImageUrl: '/assets/aistudio/929542534_1922430888743129_4643850848822425737_n_24a22c9e.jpg',
        exerciseTitle: 'Constrói a Grande Pirâmide & o Cubo A-B-C-D-E-F',
        promptInstruction:
          'Pinta os rostos mágicos nas faces triangulares da pirâmide, recorta pelo contorno tracejado exterior, dobra pelas linhas contínuas e cola as abas para ergueres o teu sólido 3D!',
        visualStructureExplanation:
          'Ocupa 75% da folha A4 com o molde geométrico em escala real de montagem. Inclui abas trapezoidais com linha tracejada e ícone de tesoura/cola, texturas de tijolo para colorir em cada face triangular e ilustrações temáticas nos 4 cantos livres da folha.',
        pedagogicalRationale:
          'Torna concreto o conceito abstrato de "aresta" (linha onde o papel dobra) e "vértice" (ponta onde os triângulos se encontram no topo).',
        teacherImplementationNote:
          'No gerador PDF/SVG, usar `stroke-dasharray="6,4"` para linhas de corte externas + abas, e linha sólida de `2px` para linhas de vincar/dobrar.',
        componentSchemaJson: {
          componentType: 'Foldable3DNetTemplate',
          layoutGrid: 'full-a4-centered-canvas',
          scaffoldingProps: {
            solidType: 'square-pyramid-kawaii',
            showGlueTabs: true,
            cutLineStyle: 'dashed-with-scissors',
            foldLineStyle: 'solid-2px'
          },
          studentResponseType: 'physical-3d-construction'
        }
      }
    }
  },
  {
    domainId: 'operacoes-calculo',
    domainName: '03. Operações, Tabuadas & Cálculo Mental',
    curriculumGoal: 'Dominar factos básicos da multiplicação/adição, decompor números e comprovar resultados com a operação inversa.',
    subject: 'Matemática',
    variants: {
      editorial: {
        archetype: 'editorial',
        archetypeTitle: 'Variante A · Editorial Estruturado (Pirâmides, Bingo & Rodas)',
        badgeSummary: '8–10 Anos · Puzzles Autocorretivos + Grelha de Cálculo',
        targetAge: '9-10',
        recommendedDua: '3-desafio',
        printMode: 'editorial-color',
        referenceImageUrl: '/assets/aistudio/935788431_1833473774554641_5893157837811196279_n_df54851b.jpg',
        exerciseTitle: 'Pirâmides Aditivas, Rodas-Alvo e Detetive de Operações',
        promptInstruction:
          'Completa cada pirâmide sabendo que o bloco superior é a soma dos dois blocos abaixo. Depois, verifica se as contas do Hugo estão certas usando a operação inversa!',
        visualStructureExplanation:
          'Combina 3 blocos de alta eficiência cognitiva: 1) Pirâmides de blocos empilhados com valores parciais; 2) Crucigrama numérico ou Rodas-Alvo de Multiplicação (Target Circles) onde o número central multiplica o anel intermédio; 3) Grelha quadriculada larga a toda a largura da página.',
        pedagogicalRationale:
          'Elimina a "folha de 30 contas seguidas". Nas pirâmides, rodas-alvo e crucigramas, o próprio layout dá feedback imediato: se o topo ou o cruzamento não coincidir, o aluno revê o seu cálculo autonomamente.',
        teacherImplementationNote:
          'Gerar pirâmides e rodas-alvo de forma algorítmica no frontend e ocultar 40% a 60% das células consoante o nível DUA escolhido.',
        componentSchemaJson: {
          componentType: 'NumberPyramidAndTargetWheelBlock',
          layoutGrid: 'space-y-6',
          scaffoldingProps: {
            pyramidBaseValues: [1260, 845, 1517, 1621],
            targetWheelMultiplier: 3,
            includeInverseCheckCards: true,
            includeScratchGrid5mm: true
          },
          studentResponseType: 'autocorrective-numeric-cells'
        }
      },
      narrative: {
        archetype: 'narrative',
        archetypeTitle: 'Variante B · Narrativo & Gamificado (Banda Desenhada)',
        badgeSummary: '6–8 Anos · A Loja de Barnaby + Quadros Mágicos',
        targetAge: '6-7',
        recommendedDua: '1-apoio',
        printMode: 'eco-lineart',
        referenceImageUrl: '/assets/aistudio/911108718_2150213195825574_693596062653507951_n_c747ac7f.jpg',
        exerciseTitle: 'A Loja de Curiosidades Mágicas de Barnaby',
        promptInstruction:
          'O mago Barnaby tem 3 poções azuis na bancada e prepara mais 2 poções. Conta os frascos desenhados, pinta-os e escreve quantas poções tem no total!',
        visualStructureExplanation:
          'O terço superior da folha apresenta uma ilustração detalhada da fachada da loja ("Barnaby\'s Magical Curiosities") para imersão visual. Os dois terços inferiores apresentam 3 vinhetas horizontais de banda desenhada: cada vinheta mostra o personagem, os objetos concretos (poções, varinhas, moedas) e os algarismos em corpo gigante (24pt bold) destacados a meio da frase.',
        pedagogicalRationale:
          'A fachada da loja cria pertença emocional e contexto narrativo. Destacar os algarismos a tamanho duplo dentro do texto e desenhar os objetos correspondentes ao lado apoia alunos em fase inicial de leitura ou com dislexia/discalculia.',
        teacherImplementationNote:
          'Usar um parser simples no texto do enunciado para envolver números em `<span class="text-2xl font-extrabold px-1">` automaticamente.',
        componentSchemaJson: {
          componentType: 'ComicStripWordProblemsBlock',
          layoutGrid: 'grid-rows-[auto_1fr_1fr_1fr] gap-4',
          scaffoldingProps: {
            heroBannerScene: 'magical-curiosity-shop',
            highlightNumeralsInProse: true,
            showPictorialObjectsToCount: true
          },
          studentResponseType: 'visual-count-and-write'
        }
      },
      manipulative: {
        archetype: 'manipulative',
        archetypeTitle: 'Variante C · Manipulável & Caderno Interativo (Lapbook)',
        badgeSummary: '7–9 Anos · Roda da Tabuada + Acordeão com Abas + Cilindro',
        targetAge: '8-9',
        recommendedDua: '2-regular',
        printMode: 'editorial-color',
        referenceImageUrl: '/assets/aistudio/888161881_2618841938564493_6052395388913603643_n_f1d20692.jpg',
        exerciseTitle: 'Caderno Interativo da Tabuada do 2 & Cilindro Rotativo',
        promptInstruction:
          'Cola a aba lateral da tira de multiplicações (1×2 até 10×2) no teu caderno quadriculado. Levanta cada janela para escreveres o resultado por baixo e gira a roda do sapo!',
        visualStructureExplanation:
          'Conjuga 3 peças recortáveis para colar no caderno do aluno (Lapbook): 1) Coluna de 10 abas horizontais (1×2 a 10×2) onde apenas a margem esquerda é colada, criando janelas que se levantam (flaps); 2) Roda circular dividida em 10 setores com o multiplicador ao centro; 3) Algarismo "2" gigante preenchido com os múltiplos (2, 4, 6... 20).',
        pedagogicalRationale:
          'O mecanismo de "levantar a aba para ver a resposta escondida por baixo" transforma o caderno num sistema físico de flashcards com repetição espaçada.',
        teacherImplementationNote:
          'Desenhar uma faixa vertical de 10mm sombreada à esquerda das tiras com a legenda "COLAR AQUI" e linhas horizontais tracejadas entre cada operação para cortar.',
        componentSchemaJson: {
          componentType: 'InteractiveNotebookFlapsAndWheel',
          layoutGrid: 'grid-cols-12 gap-6',
          scaffoldingProps: {
            multiplicationTable: 2,
            includeLiftFlapStrip: true,
            includeCircularWheel: true,
            includeMultipleSilhouette: true
          },
          studentResponseType: 'lift-the-flap-self-check'
        }
      }
    }
  },
  {
    domainId: 'padroes-comparacao',
    domainName: '04. Padrões Lógicos, Contagem & Comparação (> < =)',
    curriculumGoal: 'Reconhecer regularidades em sequências, detetar erros em matrizes e comparar quantidades usando >, < e =.',
    subject: 'Matemática',
    variants: {
      editorial: {
        archetype: 'editorial',
        archetypeTitle: 'Variante A · Editorial Estruturado (Reta Numérica & Tabelas)',
        badgeSummary: '8–10 Anos · Reta Numérica + Decomposição + Cartões de Tômbola',
        targetAge: '9-10',
        recommendedDua: '2-regular',
        printMode: 'editorial-color',
        referenceImageUrl: '/assets/aistudio/934407015_1158518153323579_8585994572129099601_n_e286434f.jpg',
        exerciseTitle: 'Visitantes da Feira: Ordenação, Reta Numérica e Tômbola',
        promptInstruction:
          'Ordena o número de visitantes de cada dia do maior para o menor, localiza os pontos A, B, C e D na reta graduada e usa os 5 cartões da tômbola (3, 8, 0, 5, 6) para formar o maior e o menor número possível.',
        visualStructureExplanation:
          'Estrutura modular limpa em 4 secções numeradas: 1) Tabela de dados reais + cadeia de caixas ligadas por sinais `>`; 2) Reta numérica horizontal graduada com marcadores coloridos (A, B, C, D); 3) Grelha 2×3 de comparação com círculos centrais para `>`, `<` ou `=`; 4) Cartões tipo ficha de jogo para combinatória numérica.',
        pedagogicalRationale:
          'Conecta quatro representações do valor posicional na mesma página: tabela estatística, posição linear na reta, comparação simbólica e construção combinatória com restrições.',
        teacherImplementationNote:
          'Renderizar a reta numérica em SVG com marcas principais e secundárias parametrizadas (`min={40000} max={50000} step={1000}`).',
        componentSchemaJson: {
          componentType: 'NumberLineAndPlaceValueComparison',
          layoutGrid: 'space-y-5',
          scaffoldingProps: {
            numberLineRange: [40000, 50000],
            comparisonPairsCount: 6,
            digitCards: [3, 8, 0, 5, 6]
          },
          studentResponseType: 'mixed-ordering-and-symbols'
        }
      },
      narrative: {
        archetype: 'narrative',
        archetypeTitle: 'Variante B · Narrativo & Mnemónica Visual (Jacaré & Matriz)',
        badgeSummary: '6–8 Anos · Boca do Jacaré + Falha na Matriz + Busca no Castelo',
        targetAge: '6-7',
        recommendedDua: '1-apoio',
        printMode: 'eco-lineart',
        referenceImageUrl: '/assets/aistudio/932420454_1632108202275295_2906537333829559421_n_ff6f285b.jpg',
        exerciseTitle: 'A Boca do Jacaré (> < =) & Detetive de Padrões',
        promptInstruction:
          'Lembra-te que a boca do jacaré come sempre o conjunto maior! Conta os objetos de cada lado, anota o número nos quadrados das pontas e desenha o sinal correto (> , < ou =) ao centro.',
        visualStructureExplanation:
          'No topo, 3 cartões ilustrados explicam a mnemónica visual da boca do jacaré aberta para o lado maior (`7 > 3`, `5 = 5`, `2 < 6`). Abaixo, 6 faixas horizontais apresentam coleções de objetos mágicos à esquerda e à direita, com 3 caixas de resposta por linha: `[ Nº ] [ Objetos ] ( Sinal ) [ Objetos ] [ Nº ]`.',
        pedagogicalRationale:
          'Obrigar a criança a escrever o algarismo nas extremidades *antes* de desenhar o símbolo central evita o erro clássico de comparar o tamanho físico dos desenhos em vez da sua cardinalidade.',
        teacherImplementationNote:
          'Usar sempre o padrão de tripla caixa `[Contagem Esquerda] — [Operador Central] — [Contagem Direita]` em fichas de 1.º e 2.º ano.',
        componentSchemaJson: {
          componentType: 'CrocodileMnemonicComparisonRows',
          layoutGrid: 'space-y-3',
          scaffoldingProps: {
            showTopMnemonicCards: true,
            requireSideCountBoxesBeforeOperator: true,
            rowsCount: 6
          },
          studentResponseType: 'count-both-sides-then-compare'
        }
      },
      manipulative: {
        archetype: 'manipulative',
        archetypeTitle: 'Variante C · Manipulável (Memorama Frascos & Estrelas)',
        badgeSummary: '6–8 Anos · 18 Cartões Verticais Recortáveis (Número ↔ Quantidade)',
        targetAge: '6-7',
        recommendedDua: '1-apoio',
        printMode: 'eco-lineart',
        referenceImageUrl: '/assets/aistudio/924625611_29525318260397978_1192123368337316435_n_4fbe9214.jpg',
        exerciseTitle: 'Memorama Mágico: Frascos de Números e Coleções de Estrelas',
        promptInstruction:
          'Recorta as 18 tiras verticais pelo tracejado. Mistura-as na mesa e encontra o par que une cada frasco numerado (1 a 9) ao chapéu com a quantidade certa de estrelas!',
        visualStructureExplanation:
          'Duas fileiras de 9 cartões verticais estreitos (formato marcador de livro) com ícone de tesoura no topo de cada coluna. A fileira superior mostra frascos com o algarismo grande (1 a 9) e uma frase motivadora; a fileira inferior mostra constelações de 1 a 9 estrelas para subitização e contagem.',
        pedagogicalRationale:
          'O formato de tira vertical é muito fácil de recortar com um único golpe reto de tesoura (ideal para a motricidade fina dos 6 anos) e treina a correspondência biunívoca entre símbolo arábico e quantidade.',
        teacherImplementationNote:
          'Alinhar as linhas de corte verticalmente de alto a baixo da grelha para que o aluno possa cortar em linha reta contínua.',
        componentSchemaJson: {
          componentType: 'VerticalBookmarkMatchingCards',
          layoutGrid: 'grid-cols-9 gap-1.5',
          scaffoldingProps: {
            range: [1, 9],
            topRowType: 'numeral-flask',
            bottomRowType: 'star-constellation-count',
            straightThroughCutLines: true
          },
          studentResponseType: 'physical-card-pairing'
        }
      }
    }
  },
  {
    domainId: 'literacia-silabas',
    domainName: '05. Língua Portuguesa, Consciência Silábica & Cidadania',
    curriculumGoal: 'Associar palavras a imagens, completar sílabas em falta, construir frases em pauta caligráfica e valorizar profissões da comunidade.',
    subject: 'Português',
    variants: {
      editorial: {
        archetype: 'editorial',
        archetypeTitle: 'Variante A · Editorial Estruturado (Escolha Múltipla + Pauta)',
        badgeSummary: '6–7 Anos · Associação Palavra-Imagem + Pauta Caligráfica',
        targetAge: '6-7',
        recommendedDua: '1-apoio',
        printMode: 'editorial-color',
        referenceImageUrl: '/assets/aistudio/909510628_1691360435826229_4950149780627301703_n_4028c9e6.jpg',
        exerciseTitle: 'Histórias Familiares: Lê, Rodeia e Escreve na Pauta',
        promptInstruction:
          'Lê as três palavras ao lado de cada ilustração familiar e rodeia aquela que corresponde à imagem. No final, escolhe duas palavras e escreve uma frase para cada uma nas linhas guiadas.',
        visualStructureExplanation:
          'Grelha superior 2×3 com bastante espaço branco: cada célula coloca 3 palavras em coluna (com distratores fonológicos próximos: abuela / abuelo / papá) ao lado de uma ilustração vetorial afetiva. No terço inferior, inclui 2 pautas caligráficas triplas (linha base azul, linha média tracejada rosa para minúsculas e linha superior para hastes ascendentes).',
        pedagogicalRationale:
          'Combina descodificação leitora rápida (reconhecer a palavra certa entre distratores semânticos/ortográficos) com produção escrita estruturada por pauta de três linhas, essencial no 1.º e 2.º ano.',
        teacherImplementationNote:
          'Criar um componente `<HandwritingLines rows={2} />` em CSS/SVG com linha central tracejada rosa/azul para suportar caligrafia infantil.',
        componentSchemaJson: {
          componentType: 'WordImageMatchAndHandwritingLines',
          layoutGrid: 'grid-cols-2 gap-8',
          scaffoldingProps: {
            itemsCount: 6,
            optionsPerItem: 3,
            includeTripleCalligraphyLines: true,
            fontSizePt: 19
          },
          studentResponseType: 'circle-word-and-handwrite-sentence'
        }
      },
      narrative: {
        archetype: 'narrative',
        archetypeTitle: 'Variante B · Narrativo & Eco-Print (Vocabulário para Colorir)',
        badgeSummary: '6–7 Anos · Grelha 3×3 Kawaii P&B + Cápsula de Escrita',
        targetAge: '6-7',
        recommendedDua: '1-apoio',
        printMode: 'eco-lineart',
        referenceImageUrl: '/assets/aistudio/929317523_1632108532275262_714996023236552199_n_26dc1daf.jpg',
        exerciseTitle: 'Palavras e Mais Palavras! Escreve e Pinta',
        promptInstruction:
          'Observa cada desenho na grelha, escreve o seu nome na caixa arredondada com o lápis e pinta as figuras com as tuas cores favoritas.',
        visualStructureExplanation:
          'Grelha 3×3 ultra-arejada. Cada cartão possui um contorno tracejado suave, uma ilustração central a traço preto limpo (médico, banana, comboio, trator, bicicleta, balões, astronauta, caranguejo, estrelas) e, imediatamente abaixo, uma cápsula de escrita larga precedida por um ícone de lápis colorido.',
        pedagogicalRationale:
          'O ícone do lápis funciona como ponto de partida oculomotor (indica exatamente onde começar a escrever da esquerda para a direita), enquanto o contorno tracejado isola cada estímulo visual.',
        teacherImplementationNote:
          'Permitir ao professor alternar entre cápsula totalmente em branco (ditado visual), tracejado pontilhado (caligrafia guiada) ou lacuna silábica (`pu _ _ _ cista`).',
        componentSchemaJson: {
          componentType: 'VocabularyColoringGrid3x3',
          layoutGrid: 'grid-cols-3 gap-6',
          scaffoldingProps: {
            cardsCount: 9,
            inputCapsuleMode: 'blank-with-pencil-anchor',
            illustrationStyle: 'kawaii-lineart-bw'
          },
          studentResponseType: 'word-writing-and-coloring'
        }
      },
      manipulative: {
        archetype: 'manipulative',
        archetypeTitle: 'Variante C · Manipulável & Oralidade (Alfabeto Móvel + Pulseiras)',
        badgeSummary: '6–8 Anos · Sílabas Móveis + Crachás Vestíveis de Equipa',
        targetAge: '6-7',
        recommendedDua: '2-regular',
        printMode: 'editorial-color',
        referenceImageUrl: '/assets/aistudio/932542360_2114305752542842_1174213334473723241_n_b3442f7f.jpg',
        exerciseTitle: 'Ofícios, Heróis sem Capa & Pulseiras de Missão',
        promptInstruction:
          'Usa as letras do teu Alfabeto Móvel sobre a mesa para descobrir a sílaba que falta em cada profissão (ex: pro_ _ _mador). Depois, recorta a tua pulseira de guardião e partilha uma história de entreajuda!',
        visualStructureExplanation:
          'Integra a ficha de lacunas silábicas (`pu _ _ _ cista`, `pro _ _ _ mador`, `a _ _ _ cultor`) com o uso físico do Alfabeto Móvel na carteira, fechando com um desafio de ditado/partilha oral ("Heróis sem capa da nossa comunidade") e molde de pulseira recortável.',
        pedagogicalRationale:
          'Liga a consciência fonológica e silábica à manipulação tátil de letras móveis antes do registo escrito, culminando numa atividade socioemocional de expressão oral e identidade de grupo.',
        teacherImplementationNote:
          'Representar cada letra em falta por um traço individual (`_ _ _`) com espaçamento largo (`tracking-widest`) para que o aluno saiba exatamente quantos grafemas formam a sílaba oculta.',
        componentSchemaJson: {
          componentType: 'SyllableGapWithMovableAlphabetAndWristband',
          layoutGrid: 'grid-cols-3 gap-5',
          scaffoldingProps: {
            showIndividualLetterUnderscores: true,
            includeDictationChallengeFooter: true,
            includeWearableWristbandTemplate: true
          },
          studentResponseType: 'movable-letters-then-fill-gaps'
        }
      }
    }
  }
];

export interface TechStackRecommendation {
  layer: string;
  recommendedTech: string;
  whyForTeacherApp: string;
  githubFolders: string[];
}

export const TEACHER_APP_TECH_STACK: TechStackRecommendation[] = [
  {
    layer: '1. Motor de Layout A4 & Exportação PDF Vetorial',
    recommendedTech: 'React + Tailwind CSS (@page A4 print) + Playwright / Puppeteer (ou @react-pdf/renderer)',
    whyForTeacherApp:
      'Evita o erro clássico do html2canvas (que gera imagens desfocadas). Ao usar CSS `@media print` com unidades milimétricas (`210mm × 297mm`) e SVGs nativos para relógios, retas numéricas, grelhas de 5mm e planificações 3D, o professor obtém um PDF 100% vetorial e nítido em qualquer fotocopiadora escolar.',
    githubFolders: ['src/components/a4-canvas/', 'src/styles/a4-print.css', 'src/components/svg-primitives/']
  },
  {
    layer: '2. Biblioteca de Primitivas Pedagógicas Paramétricas (SVG)',
    recommendedTech: 'Componentes React SVG Puros (<AnalogClock />, <NumberPyramid />, <Grid5mm />, <CubeNet3D />, <CalligraphyLines />)',
    whyForTeacherApp:
      'Em vez de depender de imagens estáticas que não podem ser editadas, cada exercício das tuas 43 inspirações deve ser um componente React parametrizável. O professor muda a hora ou os números no painel e o relógio ou pirâmide redesenha-se instantaneamente.',
    githubFolders: ['src/primitives/AnalogClock.tsx', 'src/primitives/NumberPyramid.tsx', 'src/primitives/CalligraphyRule.tsx']
  },
  {
    layer: '3. Contrato JSON & Geração Estruturada via IA (DUA + Zero Cópia)',
    recommendedTech: '@google/genai SDK (Server-Side Express/Next.js) com responseSchema estrito',
    whyForTeacherApp:
      'Permite implementar os 3 fluxos do teu LEIA_ME.txt ("Adaptar Conteúdo DUA em 3 níveis", "Só o Layout / Tema Novo" e "Auditar Ficha IAVE"). A IA devolve apenas o JSON tipado do exercício e o teu frontend renderiza-o no arquétipo escolhido (Editorial, Narrativo ou Manipulável).',
    githubFolders: ['src/schemas/worksheetSchema.ts', 'server/routes/pedagogoAi.ts', 'src/utils/pedagogicalRules.ts']
  },
  {
    layer: '4. Motor de Auditoria Pedagógica Determinística (IAVE / Ergonomia 6–10 Anos)',
    recommendedTech: 'TypeScript Puro + Testes Unitários (node:test)',
    whyForTeacherApp:
      'Valida em tempo real se a ficha criada pelo professor respeita a escala tipográfica da idade (16–20pt aos 6–7 anos; 12–14pt aos 8–10 anos), o limite de blocos por página A4, a presença de Cápsula Informativa e a economia de tinta Eco-Print.',
    githubFolders: ['src/utils/pedagogicalRules.ts', 'src/utils/pedagogicalRules.test.ts']
  }
];
