/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AgeBracket = '6-7' | '8-9' | '9-10';
export type WorksheetArchetype = 'editorial' | 'narrative' | 'manipulative';
export type DuaLevel = '1-apoio' | '2-regular' | '3-desafio';
export type PrintColorMode = 'editorial-color' | 'eco-lineart';

export interface WorksheetConfig {
  title: string;
  subject: 'Matemática' | 'Português' | 'Estudo do Meio';
  ageBracket: AgeBracket;
  archetype: WorksheetArchetype;
  duaLevel: DuaLevel;
  colorMode: PrintColorMode;
  fontSizePt: number;
  lineSpacing: number;
  itemsPerPage: number;
  includeScratchGrid: boolean;
  includeInfoCapsule: boolean;
  includeSelfRubric: boolean;
  includeCutFoldGuides: boolean;
  themeTopic: string;
}

export interface AuditCriterionResult {
  id: string;
  label: string;
  passed: boolean;
  score: number;
  maxScore: number;
  recommendation: string;
}

export interface PedagogicalAuditReport {
  totalScore: number;
  gradeLabel: 'Excelente (Pronto A4)' | 'Adequado com Ajustes' | 'Requer Simplificação';
  recommendedFontSizeRange: [number, number];
  maxRecommendedItems: number;
  cognitiveLoadIndex: number; // 0 to 100 (lower is cleaner)
  inkEconomyPercent: number; // 0 to 100
  criteria: AuditCriterionResult[];
}

export interface AgeDesignRules {
  ageBracket: AgeBracket;
  schoolYears: string;
  minFontPt: number;
  idealFontPt: number;
  maxFontPt: number;
  maxItemsPerA4: number;
  minLineSpacing: number;
  visualToTextRatio: string;
  keyPrinciples: string[];
  avoidPatterns: string[];
}

export const AGE_DESIGN_RULES: Record<AgeBracket, AgeDesignRules> = {
  '6-7': {
    ageBracket: '6-7',
    schoolYears: '1.º e 2.º Ano (6–7 anos)',
    minFontPt: 16,
    idealFontPt: 18,
    maxFontPt: 22,
    maxItemsPerA4: 3,
    minLineSpacing: 1.6,
    visualToTextRatio: '70% Visual / 30% Texto',
    keyPrinciples: [
      'Tipografia geométrica sem serifa (”a” e ”g” de um só andar) entre 16pt e 20pt',
      'Instruções de 1 frase curta acompanhadas de ícone de ação (lápis, tesoura, olho)',
      'Suporte pictórico direto (contagem visual, pautas caligráficas ou caixas largas)',
      'Máximo de 2 a 3 blocos de atividade por página A4 com amplo espaço branco'
    ],
    avoidPatterns: [
      'Enunciados com mais de 2 linhas ou orações subordinadas complexas',
      'Tabelas densas com células inferiores a 14mm de altura',
      'Fundos escuros ou marcas de água que reduzam o contraste no papel'
    ]
  },
  '8-9': {
    ageBracket: '8-9',
    schoolYears: '3.º Ano (8–9 anos)',
    minFontPt: 13,
    idealFontPt: 14,
    maxFontPt: 16,
    maxItemsPerA4: 4,
    minLineSpacing: 1.45,
    visualToTextRatio: '50% Visual / 50% Texto',
    keyPrinciples: [
      'Cápsula informativa no topo (resumo da regra com exemplo resolvido)',
      'Grelha quadriculada integrada (5mm) para cálculos e rascunho estruturado',
      'Gamificação narrativa ou desafios visuais (pirâmides numéricas, rodas-alvo, banda desenhada)',
      'Caixas de resposta explícitas com unidade de medida pré-impressa'
    ],
    avoidPatterns: [
      'Problemas sem espaço de cálculo adjacente ao enunciado',
      'Misturar mais de 2 famílias tipográficas ou textos em maiúsculas contínuas',
      'Excesso de elementos decorativos sem função pedagógica'
    ]
  },
  '9-10': {
    ageBracket: '9-10',
    schoolYears: '4.º Ano (9–10 anos)',
    minFontPt: 12,
    idealFontPt: 13,
    maxFontPt: 15,
    maxItemsPerA4: 5,
    minLineSpacing: 1.35,
    visualToTextRatio: '35% Visual / 65% Texto & Dados',
    keyPrinciples: [
      'Hierarquia editorial clara com etiquetas de objetivo (AE / PDA) e numeração limpa',
      'Tabelas de dados com algarismos tabulares, linhas de tempo e planificações 3D',
      'Rubrica de autoavaliação no rodapé (Esperado · Em desenvolvimento · Requer apoio)',
      'Desafios de verificação inversa (”Encontra o erro” ou ”Comprova com a operação inversa”)'
    ],
    avoidPatterns: [
      'Páginas A4 com mais de 5 exercícios distintos (causa fadiga executiva)',
      'Ausência de critérios de sucesso ou autoavaliação para autonomia do aluno',
      'Espaços de resposta desalinhados ou sem margem de segurança A4 (mínimo 12mm)'
    ]
  }
};

export function evaluateWorksheetDesign(config: WorksheetConfig): PedagogicalAuditReport {
  const rules = AGE_DESIGN_RULES[config.ageBracket];
  const criteria: AuditCriterionResult[] = [];

  // 1. Adequação Tipográfica à Faixa Etária
  const fontDiff = config.fontSizePt - rules.minFontPt;
  const fontPassed = config.fontSizePt >= rules.minFontPt && config.fontSizePt <= rules.maxFontPt + 2;
  const fontScore = fontPassed ? 25 : config.fontSizePt >= rules.minFontPt - 1 ? 15 : 5;
  criteria.push({
    id: 'typography-scale',
    label: `Escala Tipográfica (${config.fontSizePt}pt para ${rules.schoolYears})`,
    passed: fontPassed,
    score: fontScore,
    maxScore: 25,
    recommendation: fontPassed
      ? `Tamanho ${config.fontSizePt}pt ideal para leitura fluente aos ${config.ageBracket} anos.`
      : fontDiff < 0
      ? `Aumente o corpo de texto para pelo menos ${rules.minFontPt}pt (ideal ${rules.idealFontPt}pt) para evitar esforço visual.`
      : `Reduza ligeiramente para ${rules.maxFontPt}pt para manter proporção equilibrada na folha A4.`
  });

  // 2. Densidade Cognitiva e Limite de Itens por A4
  const densityPassed = config.itemsPerPage <= rules.maxItemsPerA4 && config.itemsPerPage >= 1;
  const densityScore = densityPassed ? 25 : config.itemsPerPage === rules.maxItemsPerA4 + 1 ? 12 : 4;
  criteria.push({
    id: 'cognitive-density',
    label: `Densidade por Página (${config.itemsPerPage} blocos / máx. ${rules.maxItemsPerA4})`,
    passed: densityPassed,
    score: densityScore,
    maxScore: 25,
    recommendation: densityPassed
      ? `Respiração visual excelente (${config.itemsPerPage} blocos). Previne sobrecarga de memória de trabalho.`
      : `Reduza de ${config.itemsPerPage} para no máximo ${rules.maxItemsPerA4} blocos de exercícios nesta faixa etária.`
  });

  // 3. Andaime Pedagógico & DUA (Desenho Universal para a Aprendizagem)
  const hasScaffolding =
    (config.ageBracket === '6-7' && (config.includeInfoCapsule || config.includeCutFoldGuides)) ||
    (config.ageBracket !== '6-7' && config.includeInfoCapsule && config.includeScratchGrid);
  const duaScore =
    (config.includeInfoCapsule ? 10 : 0) +
    (config.includeScratchGrid ? 10 : 0) +
    (config.duaLevel ? 5 : 0);
  criteria.push({
    id: 'dua-scaffolding',
    label: 'Andaime DUA (Cápsula Informativa + Grelha de Rascunho)',
    passed: duaScore >= 20 || hasScaffolding,
    score: Math.min(25, duaScore),
    maxScore: 25,
    recommendation:
      duaScore >= 20
        ? 'Inclui cápsula de apoio visual e espaço estruturado para resolução passo a passo.'
        : 'Ative a "Cápsula Informativa" e a "Grelha Quadriculada" para apoiar alunos com diferentes ritmos (DUA).'
  });

  // 4. Autonomia, Metacognição & Rigor A4 (IAVE)
  const lineSpacingOk = config.lineSpacing >= rules.minLineSpacing;
  const metaPassed = config.includeSelfRubric && lineSpacingOk;
  const metaScore = (config.includeSelfRubric ? 15 : 5) + (lineSpacingOk ? 10 : 3);
  criteria.push({
    id: 'metacognition-iave',
    label: 'Autonomia (Rubrica Final) & Entrelinha de Leitura',
    passed: metaPassed,
    score: metaScore,
    maxScore: 25,
    recommendation: metaPassed
      ? 'Rubrica formativa presente no rodapé e espaçamento entre linhas confortável.'
      : !config.includeSelfRubric
      ? 'Adicione a rubrica de autoavaliação no rodapé para desenvolver metacognição.'
      : `Aumente o espaçamento entre linhas para pelo menos ${rules.minLineSpacing}x.`
  });

  const totalScore = criteria.reduce((acc, item) => acc + item.score, 0);

  // Calculate cognitive load index (0-100, where 25-55 is optimal)
  const itemRatio = (config.itemsPerPage / rules.maxItemsPerA4) * 50;
  const fontPenalty = config.fontSizePt < rules.minFontPt ? (rules.minFontPt - config.fontSizePt) * 8 : 0;
  const spacingPenalty = config.lineSpacing < rules.minLineSpacing ? 12 : 0;
  const scaffoldingBonus = config.includeInfoCapsule ? -8 : 5;
  const cognitiveLoadIndex = Math.max(15, Math.min(98, Math.round(itemRatio + fontPenalty + spacingPenalty + scaffoldingBonus)));

  // Calculate ink economy
  const inkEconomyPercent = config.colorMode === 'eco-lineart' ? 94 : 78;

  const gradeLabel: PedagogicalAuditReport['gradeLabel'] =
    totalScore >= 85
      ? 'Excelente (Pronto A4)'
      : totalScore >= 65
      ? 'Adequado com Ajustes'
      : 'Requer Simplificação';

  return {
    totalScore,
    gradeLabel,
    recommendedFontSizeRange: [rules.minFontPt, rules.maxFontPt],
    maxRecommendedItems: rules.maxItemsPerA4,
    cognitiveLoadIndex,
    inkEconomyPercent,
    criteria
  };
}
