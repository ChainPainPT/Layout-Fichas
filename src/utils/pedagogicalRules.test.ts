import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  AGE_DESIGN_RULES,
  evaluateWorksheetDesign,
  WorksheetConfig
} from './pedagogicalRules';
import { EXERCISE_VARIANT_DOMAINS, TEACHER_APP_TECH_STACK } from '../data/exerciseVariantsAndStack';
import { PB_SAFE_PRIMITIVES_CATALOG } from '../primitives/PbSafePrimitives';
import { generateStandaloneWorksheetHtml } from './standaloneHtmlExporter';

test('AGE_DESIGN_RULES enforces larger typography and fewer items for 6-7 age group', () => {
  const rules67 = AGE_DESIGN_RULES['6-7'];
  const rules910 = AGE_DESIGN_RULES['9-10'];
  assert.equal(rules67.minFontPt > rules910.minFontPt, true);
  assert.equal(rules67.maxItemsPerA4 < rules910.maxItemsPerA4, true);
});

test('evaluateWorksheetDesign scores optimal 8-9 year old worksheet at >= 85', () => {
  const optimalConfig: WorksheetConfig = {
    title: 'Medição do Tempo e Corrida Atlética',
    subject: 'Matemática',
    ageBracket: '8-9',
    archetype: 'editorial',
    duaLevel: '2-regular',
    colorMode: 'editorial-color',
    fontSizePt: 14,
    lineSpacing: 1.5,
    itemsPerPage: 3,
    includeScratchGrid: true,
    includeInfoCapsule: true,
    includeSelfRubric: true,
    includeCutFoldGuides: false,
    themeTopic: 'Medição do Tempo'
  };

  const report = evaluateWorksheetDesign(optimalConfig);
  assert.equal(report.totalScore >= 85, true);
  assert.equal(report.gradeLabel, 'Excelente (Pronto A4)');
  assert.equal(report.criteria.every((c) => c.passed), true);
});

test('evaluateWorksheetDesign flags overloaded worksheet with tiny font for 6-7 year olds', () => {
  const overloadedConfig: WorksheetConfig = {
    title: 'Ficha Sobrecarregada',
    subject: 'Português',
    ageBracket: '6-7',
    archetype: 'editorial',
    duaLevel: '1-apoio',
    colorMode: 'eco-lineart',
    fontSizePt: 11,
    lineSpacing: 1.1,
    itemsPerPage: 7,
    includeScratchGrid: false,
    includeInfoCapsule: false,
    includeSelfRubric: false,
    includeCutFoldGuides: false,
    themeTopic: 'Sílabas'
  };

  const report = evaluateWorksheetDesign(overloadedConfig);
  assert.equal(report.totalScore < 50, true);
  assert.equal(report.gradeLabel, 'Requer Simplificação');
  assert.equal(report.cognitiveLoadIndex > 75, true);
});

test('EXERCISE_VARIANT_DOMAINS covers 5 domains with all 3 layout archetypes and valid schemas', () => {
  assert.equal(EXERCISE_VARIANT_DOMAINS.length, 5);
  for (const domain of EXERCISE_VARIANT_DOMAINS) {
    assert.ok(domain.variants.editorial.componentSchemaJson.componentType);
    assert.ok(domain.variants.narrative.componentSchemaJson.componentType);
    assert.ok(domain.variants.manipulative.componentSchemaJson.componentType);
  }
  assert.equal(TEACHER_APP_TECH_STACK.length, 4);
});

test('PB_SAFE_PRIMITIVES_CATALOG provides 8 standalone P&B-safe SVG primitives with #0f172a strokes', () => {
  assert.equal(PB_SAFE_PRIMITIVES_CATALOG.length, 8);
  for (const prim of PB_SAFE_PRIMITIVES_CATALOG) {
    assert.ok(prim.rawSvgCode.includes('<svg'));
    assert.ok(prim.rawSvgCode.toLowerCase().includes('#0f172a'));
    assert.ok(prim.reactUsageSnippet.startsWith('<'));
  }
});

test('generateStandaloneWorksheetHtml generates 4 A4 pages when pack3DuaLevels and showTeacherKeyPage are enabled', () => {
  const html = generateStandaloneWorksheetHtml({
    config: {
      title: 'Teste Pack 3 Níveis DUA',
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
      includeSelfRubric: true,
      includeCutFoldGuides: false,
      themeTopic: 'Moldura do 10'
    },
    grade1CleanMode: true,
    showTeacherKeyPage: true,
    pack3DuaLevels: true,
    infoCapsuleText: 'Cápsula de teste',
    objectiveText: 'AE 1.º Ano',
    exercises: [
      { number: 1, promptText: 'Quanto é 5 + 2?', visualMechanic: 'ten-frame', expectedAnswer: '7' },
      { number: 2, promptText: 'Quanto é 10 - 3?', visualMechanic: 'ten-frame', expectedAnswer: '7' }
    ]
  });

  assert.ok(html.includes('<!DOCTYPE html>'));
  assert.ok(html.includes('grade-1-clean'));
  assert.ok(html.includes('Pág. 1 / 4'));
  assert.ok(html.includes('Pág. 2 / 4'));
  assert.ok(html.includes('Pág. 3 / 4'));
  assert.ok(html.includes('Pág. 4 / 4 (Professor)'));
  assert.ok(html.includes('@bottom-center'));
  assert.ok(html.includes('__layoutFichasPrintBalanced'));
});

test('generateStandaloneWorksheetHtml suporta cabeçalho oficial EB da Lejana e rótulos 1.º Ano em maiúsculas', () => {
  const html = generateStandaloneWorksheetHtml({
    config: {
      title: 'Ficha de Avaliação — Dados e Probabilidades',
      subject: 'Matemática',
      ageBracket: '6-7',
      archetype: 'editorial',
      duaLevel: '2-regular',
      colorMode: 'eco-lineart',
      fontSizePt: 14,
      lineSpacing: 1.5,
      itemsPerPage: 2,
      includeScratchGrid: false,
      includeInfoCapsule: false,
      includeSelfRubric: true,
      includeCutFoldGuides: false,
      themeTopic: 'Dados e Probabilidades'
    },
    grade1CleanMode: true,
    showTeacherKeyPage: false,
    pack3DuaLevels: false,
    useOfficialSchoolHeader: true,
    schoolPeriod: '1.º Período',
    infoCapsuleText: '',
    objectiveText: 'AE 1.º Ano — Dados e Probabilidades',
    exercises: [
      { number: 1, promptText: 'Conta os traços de 5 em 5.', visualMechanic: 'tally', expectedAnswer: '7' },
      { number: 2, promptText: 'Indica a fruta mais votada.', visualMechanic: 'dotplot', expectedAnswer: 'Banana' }
    ]
  });

  assert.ok(html.includes('EB da Lejana'));
  assert.ok(html.includes('1.º Período'));
  assert.ok(html.includes('NOME:'));
  assert.ok(html.includes('Observações:'));
});

test('examples/06-dados-probabilidades-doodle-ink.html existe com @bottom-center e zero graus/transferidor', () => {
  const ex06 = fs.readFileSync('examples/06-dados-probabilidades-doodle-ink.html', 'utf8');
  assert.ok(ex06.includes('@bottom-center'));
  assert.ok(ex06.includes('Dados e Probabilidades'));
  assert.ok(!/[°]/.test(ex06), 'Exemplo 06 não pode usar símbolo de graus (°) no 1.º Ciclo');
});

