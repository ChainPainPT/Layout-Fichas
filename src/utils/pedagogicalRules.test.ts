import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AGE_DESIGN_RULES,
  evaluateWorksheetDesign,
  WorksheetConfig
} from './pedagogicalRules';
import { EXERCISE_VARIANT_DOMAINS, TEACHER_APP_TECH_STACK } from '../data/exerciseVariantsAndStack';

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
