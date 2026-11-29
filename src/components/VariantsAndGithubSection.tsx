/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  EXERCISE_VARIANT_DOMAINS,
  ExerciseDomainVariants,
  LayoutVariantCardSpec,
  TEACHER_APP_TECH_STACK,
  VariantDomainId
} from '../data/exerciseVariantsAndStack';
import { WorksheetArchetype, WorksheetConfig } from '../utils/pedagogicalRules';
import {
  Layers,
  Code2,
  Copy,
  Check,
  ArrowUpRight,
  GitBranch,
  FileCode2,
  BookOpenCheck,
  Scissors,
  Sparkles
} from 'lucide-react';

interface VariantsAndGithubSectionProps {
  onLoadVariantIntoStudio: (config: WorksheetConfig) => void;
}

export function buildGithubReadmeSpec(domain: ExerciseDomainVariants): string {
  const ed = domain.variants.editorial;
  const nar = domain.variants.narrative;
  const man = domain.variants.manipulative;

  return `# ${domain.domainName} (${domain.subject} — 1.º Ciclo)

> **Objetivo Curricular (AE / PDA):** ${domain.curriculumGoal}

---

## Matriz de Variantes de Layout (Mesma Competência → 3 Arquétipos Visuais)

### 1. ${ed.archetypeTitle}
- **Faixa Etária & DUA:** ${ed.targetAge} anos · Nível DUA \`${ed.recommendedDua}\` · Modo \`${ed.printMode}\`
- **Enunciado Tipo:** "${ed.promptInstruction}"
- **Estrutura Visual & Layout:** ${ed.visualStructureExplanation}
- **Fundamentação Pedagógica:** ${ed.pedagogicalRationale}
- **Nota de Implementação (App Docentes):** ${ed.teacherImplementationNote}
- **Componente React/JSON:** \`${ed.componentSchemaJson.componentType}\` (\`${ed.componentSchemaJson.layoutGrid}\`)

### 2. ${nar.archetypeTitle}
- **Faixa Etária & DUA:** ${nar.targetAge} anos · Nível DUA \`${nar.recommendedDua}\` · Modo \`${nar.printMode}\`
- **Enunciado Tipo:** "${nar.promptInstruction}"
- **Estrutura Visual & Layout:** ${nar.visualStructureExplanation}
- **Fundamentação Pedagógica:** ${nar.pedagogicalRationale}
- **Nota de Implementação (App Docentes):** ${nar.teacherImplementationNote}
- **Componente React/JSON:** \`${nar.componentSchemaJson.componentType}\` (\`${nar.componentSchemaJson.layoutGrid}\`)

### 3. ${man.archetypeTitle}
- **Faixa Etária & DUA:** ${man.targetAge} anos · Nível DUA \`${man.recommendedDua}\` · Modo \`${man.printMode}\`
- **Enunciado Tipo:** "${man.promptInstruction}"
- **Estrutura Visual & Layout:** ${man.visualStructureExplanation}
- **Fundamentação Pedagógica:** ${man.pedagogicalRationale}
- **Nota de Implementação (App Docentes):** ${man.teacherImplementationNote}
- **Componente React/JSON:** \`${man.componentSchemaJson.componentType}\` (\`${man.componentSchemaJson.layoutGrid}\`)
`;
}

export const VariantsAndGithubSection: React.FC<VariantsAndGithubSectionProps> = ({
  onLoadVariantIntoStudio
}) => {
  const [selectedDomainId, setSelectedDomainId] = useState<VariantDomainId>('tempo-sexagesimal');
  const [activeArchetype, setActiveArchetype] = useState<WorksheetArchetype>('editorial');
  const [viewMode, setViewMode] = useState<'side-by-side' | 'single-deep'>('side-by-side');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeDomain =
    EXERCISE_VARIANT_DOMAINS.find((d) => d.domainId === selectedDomainId) ||
    EXERCISE_VARIANT_DOMAINS[0];

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSendVariantToStudio = (variant: LayoutVariantCardSpec) => {
    const newConfig: WorksheetConfig = {
      title: variant.exerciseTitle,
      subject: activeDomain.subject,
      ageBracket: variant.targetAge,
      archetype: variant.archetype,
      duaLevel: variant.recommendedDua,
      colorMode: variant.printMode,
      fontSizePt: variant.targetAge === '6-7' ? 18 : variant.targetAge === '8-9' ? 14 : 13,
      lineSpacing: variant.targetAge === '6-7' ? 1.6 : 1.45,
      itemsPerPage: 3,
      includeScratchGrid: variant.archetype === 'editorial' && activeDomain.subject === 'Matemática',
      includeInfoCapsule: true,
      includeSelfRubric: variant.archetype === 'editorial',
      includeCutFoldGuides: variant.archetype === 'manipulative',
      themeTopic: activeDomain.domainName.replace(/^\d+\.\s*/, '')
    };
    onLoadVariantIntoStudio(newConfig);
  };

  const renderVisualPreviewMock = (variant: LayoutVariantCardSpec, domainId: VariantDomainId) => {
    const isEco = variant.printMode === 'eco-lineart';

    if (domainId === 'tempo-sexagesimal') {
      if (variant.archetype === 'editorial') {
        return (
          <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2.5 text-xs">
            <div className="flex items-center justify-between font-semibold text-amber-950">
              <span>1. Corrida Atlética (Partida → Chegada)</span>
              <span className="font-mono text-[11px]">PDA 1 · 9–10 anos</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 bg-white p-2.5 rounded-lg border border-amber-200">
              <div className="flex items-center justify-center gap-2">
                <div className="w-10 h-10 rounded-full border-2 border-slate-900 flex items-center justify-center font-mono text-[10px] font-bold">
                  04:40
                </div>
                <span className="font-bold text-amber-700">→</span>
                <div className="w-10 h-10 rounded-full border-2 border-slate-900 flex items-center justify-center font-mono text-[10px] font-bold">
                  06:05
                </div>
              </div>
              <div className="flex flex-col justify-center gap-1 text-[11px]">
                <div className="flex items-center gap-1">
                  <span>Durou:</span>
                  <span className="inline-block w-7 h-5 border border-amber-400 rounded bg-amber-50/40 text-center font-mono">
                    1
                  </span>
                  <span>h</span>
                  <span className="inline-block w-7 h-5 border border-amber-400 rounded bg-amber-50/40 text-center font-mono">
                    25
                  </span>
                  <span>min</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>Total:</span>
                  <span className="inline-block w-12 h-5 border border-amber-400 rounded bg-amber-50/40 text-center font-mono">
                    85
                  </span>
                  <span>min</span>
                </div>
              </div>
            </div>
            <div
              className="h-8 rounded border border-amber-300 bg-white"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #fde68a 1px, transparent 1px), linear-gradient(to bottom, #fde68a 1px, transparent 1px)',
                backgroundSize: '12px 12px'
              }}
            />
          </div>
        );
      }
      if (variant.archetype === 'narrative') {
        return (
          <div className="p-3.5 rounded-xl bg-white border-2 border-slate-900 space-y-2.5 text-xs">
            <div className="text-[11px] font-extrabold tracking-wide text-slate-900 uppercase">
              MISSÃO CRONÓMETRO · PINTA O ASTRONAUTA
            </div>
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full border-2 border-slate-900 flex flex-col items-center justify-center shrink-0 bg-white">
                <span className="text-xs font-extrabold">◕ ◡ ◕</span>
                <span className="font-mono text-[10px] font-bold">4:30</span>
              </div>
              <div className="space-y-1.5 flex-1">
                <p className="text-xs font-semibold text-slate-900 leading-snug">
                  A Sofia começou às <strong className="text-sm underline">4:30</strong> e demorou{' '}
                  <strong className="text-sm underline">45 min</strong>. A que horas terminou?
                </p>
                <div className="w-full h-7 border-2 border-slate-900 rounded-lg px-2 flex items-center font-mono text-xs font-bold">
                  R: ___________________
                </div>
              </div>
            </div>
          </div>
        );
      }
      return (
        <div className="p-3.5 rounded-xl bg-slate-50 border-2 border-dashed border-slate-700 space-y-2 text-xs">
          <div className="flex items-center justify-between font-bold text-slate-800 text-[11px]">
            <span className="flex items-center gap-1">
              <Scissors className="w-3.5 h-3.5" /> MEMORAMA RECORTÁVEL (4×4)
            </span>
            <span className="font-mono">Colar a pares</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5 font-mono text-[11px] text-center">
            <div className="bg-amber-700 text-white py-1.5 rounded font-bold">Quinzena</div>
            <div className="bg-amber-700 text-white py-1.5 rounded font-bold">Bimestre</div>
            <div className="bg-amber-700 text-white py-1.5 rounded font-bold">Lustro</div>
            <div className="bg-amber-700 text-white py-1.5 rounded font-bold">Década</div>
            <div className="bg-white border-2 border-amber-700 text-slate-900 py-1.5 rounded font-bold">
              15 dias
            </div>
            <div className="bg-white border-2 border-amber-700 text-slate-900 py-1.5 rounded font-bold">
              2 meses
            </div>
            <div className="bg-white border-2 border-amber-700 text-slate-900 py-1.5 rounded font-bold">
              5 anos
            </div>
            <div className="bg-white border-2 border-amber-700 text-slate-900 py-1.5 rounded font-bold">
              10 anos
            </div>
          </div>
        </div>
      );
    }

    if (domainId === 'geometria-solidos') {
      if (variant.archetype === 'editorial') {
        return (
          <div className="p-3 rounded-xl bg-purple-50/60 border border-purple-200 space-y-2 text-xs">
            <div className="font-bold text-purple-950 text-[11px]">
              Tabela Analítica · Base Destacada a Cor (DUA)
            </div>
            <div className="grid grid-cols-4 gap-1 text-[10px] font-semibold bg-purple-700 text-white rounded-t-lg px-2 py-1 text-center">
              <span>Prisma</span>
              <span>Faces</span>
              <span>Arestas</span>
              <span>Vértices</span>
            </div>
            <div className="grid grid-cols-4 gap-1 items-center bg-white border border-purple-200 rounded-b-lg px-2 py-2 text-center font-mono text-[11px]">
              <span className="font-bold text-purple-800 truncate">Pentagonal</span>
              <span className="border border-purple-300 rounded py-0.5">7</span>
              <span className="border border-purple-300 rounded py-0.5">15</span>
              <span className="border border-purple-300 rounded py-0.5">10</span>
            </div>
          </div>
        );
      }
      if (variant.archetype === 'narrative') {
        return (
          <div className="p-3 rounded-xl bg-white border-2 border-slate-900 space-y-2 text-xs">
            <div className="font-bold text-slate-900 text-[11px]">
              Detetive do Dado Mágico (Opostas Somam 7)
            </div>
            <div className="flex items-center justify-between gap-3 py-1">
              <div className="grid grid-cols-3 gap-1 font-mono text-xs font-bold text-center shrink-0">
                <span />
                <span className="w-6 h-6 border-2 border-slate-900 flex items-center justify-center bg-purple-100">
                  2
                </span>
                <span />
                <span className="w-6 h-6 border-2 border-slate-900 flex items-center justify-center">
                  3
                </span>
                <span className="w-6 h-6 border-2 border-slate-900 flex items-center justify-center bg-purple-100">
                  1
                </span>
                <span className="w-6 h-6 border-2 border-dashed border-slate-500 flex items-center justify-center text-slate-400">
                  ?
                </span>
              </div>
              <div className="text-[11px] text-slate-700 leading-snug">
                Se o centro é <strong>1</strong>, a face oposta vale{' '}
                <strong className="underline">6</strong>!
              </div>
            </div>
          </div>
        );
      }
      return (
        <div className="p-3.5 rounded-xl bg-slate-50 border-2 border-dashed border-slate-800 space-y-2 text-xs text-center">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-800">
            <span className="flex items-center gap-1">
              <Scissors className="w-3.5 h-3.5" /> MOLDE 3D COM ABAS DE COLAGEM
            </span>
            <span className="font-mono">A4 Escala Real</span>
          </div>
          <div className="py-2 flex items-center justify-center gap-1.5 font-mono text-xs font-bold">
            <span className="px-2.5 py-1.5 border-2 border-slate-900 bg-white rounded">Face B</span>
            <span className="px-2.5 py-1.5 border-2 border-slate-900 bg-purple-200 rounded">
              Base C
            </span>
            <span className="px-2.5 py-1.5 border-2 border-slate-900 bg-white rounded">Face D</span>
            <span className="px-2 py-1.5 border-2 border-dashed border-slate-500 bg-slate-200 rounded text-[10px]">
              Aba Cola
            </span>
          </div>
        </div>
      );
    }

    if (domainId === 'operacoes-calculo') {
      if (variant.archetype === 'editorial') {
        return (
          <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2 text-xs">
            <div className="flex items-center justify-between font-bold text-amber-950 text-[11px]">
              <span>Pirâmide Aditiva Autocontida + Grelha 5mm</span>
              <span className="font-mono">tabular-nums</span>
            </div>
            <div className="flex flex-col items-center gap-1 py-1 bg-white rounded-lg border border-amber-200">
              <div className="w-16 h-6 border-2 border-slate-900 rounded flex items-center justify-center font-mono font-bold text-xs bg-amber-50">
                8 956
              </div>
              <div className="flex gap-1.5">
                <div className="w-16 h-6 border-2 border-dashed border-slate-400 rounded flex items-center justify-center font-mono text-xs text-slate-400">
                  ?
                </div>
                <div className="w-16 h-6 border-2 border-slate-900 rounded flex items-center justify-center font-mono font-bold text-xs bg-amber-50">
                  4 653
                </div>
              </div>
            </div>
          </div>
        );
      }
      if (variant.archetype === 'narrative') {
        return (
          <div className="p-3.5 rounded-xl bg-white border-2 border-slate-900 space-y-2 text-xs">
            <div className="font-extrabold text-slate-900 text-[11px]">
              BANDA DESENHADA ECO-PRINT · LOJA DE POÇÕES
            </div>
            <div className="flex items-center justify-between gap-2 bg-slate-50 border border-slate-900 rounded-lg p-2">
              <span className="font-semibold text-slate-800">
                3 Poções + <strong className="text-sm underline">5 Estrelas</strong> =
              </span>
              <span className="w-12 h-7 border-2 border-slate-900 bg-white rounded flex items-center justify-center font-mono font-bold">
                8
              </span>
            </div>
          </div>
        );
      }
      return (
        <div className="p-3.5 rounded-xl bg-slate-50 border-2 border-dashed border-slate-800 space-y-2 text-xs">
          <div className="flex items-center justify-between font-bold text-slate-800 text-[11px]">
            <span className="flex items-center gap-1">
              <Scissors className="w-3.5 h-3.5" /> RODA-ALVO + ABAS DE CADERNO (LAPBOOK)
            </span>
            <span className="font-mono">Tabuada ×2</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 font-mono text-[11px] text-center">
            <div className="border-2 border-slate-900 bg-white rounded py-1 font-bold">2 × 3 → [6]</div>
            <div className="border-2 border-slate-900 bg-white rounded py-1 font-bold">2 × 4 → [8]</div>
            <div className="border-2 border-dashed border-slate-700 bg-amber-50 rounded py-1 font-bold">
              Aba Cola
            </div>
          </div>
        </div>
      );
    }

    if (domainId === 'padroes-comparacao') {
      return (
        <div
          className={`p-3.5 rounded-xl space-y-2 text-xs ${
            isEco
              ? 'bg-white border-2 border-slate-900'
              : variant.archetype === 'manipulative'
              ? 'bg-slate-50 border-2 border-dashed border-slate-800'
              : 'bg-sky-50/70 border border-sky-200'
          }`}
        >
          <div className="flex items-center justify-between font-bold text-slate-900 text-[11px]">
            <span>{variant.componentSchemaJson.componentType}</span>
            <span className="font-mono">{variant.targetAge} anos</span>
          </div>
          <div className="flex items-center justify-center gap-2 py-1.5 bg-white rounded-lg border border-slate-300 font-mono font-bold text-sm">
            <span className="px-2.5 py-1 border border-slate-800 rounded">7</span>
            <span className="w-8 h-7 border-2 border-slate-900 rounded flex items-center justify-center bg-amber-50">
              &gt;
            </span>
            <span className="px-2.5 py-1 border border-slate-800 rounded">3</span>
          </div>
        </div>
      );
    }

    // Default visual schematic for Literacy / Consciência Silábica (Elkonin Boxes)
    return (
      <div
        className={`p-3.5 rounded-xl space-y-2 text-xs ${
          isEco
            ? 'bg-white border-2 border-slate-900'
            : variant.archetype === 'manipulative'
            ? 'bg-slate-50 border-2 border-dashed border-slate-700'
            : 'bg-sky-50/60 border border-sky-200'
        }`}
      >
        <div className="flex items-center justify-between font-bold text-slate-900 text-[11px]">
          <span>Caixas de Elkonin · {variant.componentSchemaJson.componentType}</span>
          <span className="font-mono">{variant.targetAge} anos</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 font-mono text-xs font-bold text-center py-1">
          <div className="border-2 border-slate-900 bg-white rounded py-1.5">CA</div>
          <div className="border-2 border-dashed border-slate-900 bg-amber-50 rounded py-1.5">__</div>
          <div className="border-2 border-slate-900 bg-white rounded py-1.5">LO</div>
        </div>
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pt-1 border-t border-slate-200/80">
          <span>Grid: {variant.componentSchemaJson.layoutGrid}</span>
          <span>Output: {variant.componentSchemaJson.studentResponseType}</span>
        </div>
      </div>
    );
  };

  const variantsArray: LayoutVariantCardSpec[] =
    viewMode === 'side-by-side'
      ? [
          activeDomain.variants.editorial,
          activeDomain.variants.narrative,
          activeDomain.variants.manipulative
        ]
      : [activeDomain.variants[activeArchetype]];

  return (
    <section id="matriz-variantes-github" className="space-y-10">
      {/* Part 1: Exercise Variants Matrix across the 3 Archetypes */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="space-y-1">
            <div className="text-xs font-medium text-sky-800">
              Laboratório de Variantes Pedagógicas · Pronto para Repositório GitHub
            </div>
            <h2 className="text-2xl font-bold text-slate-900 font-display">
              Matriz de Variantes: O Mesmo Exercício nos 3 Arquétipos de Layout
            </h2>
            <p className="text-xs text-slate-600 max-w-3xl">
              Seleciona um dos 5 domínios extraídos das tuas 43 fichas para comparar como o mesmo
              objetivo curricular se transforma quando muda entre o layout{' '}
              <strong>Editorial Estruturado</strong>, <strong>Narrativo Eco-Print P&B</strong> e{' '}
              <strong>Manipulável 3D</strong> — incluindo o contrato JSON para a tua app de docentes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                handleCopyText(buildGithubReadmeSpec(activeDomain), `md-${activeDomain.domainId}`)
              }
              className="px-3.5 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              {copiedId === `md-${activeDomain.domainId}` ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Markdown Copiado para o GitHub!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copiar Documentação Markdown (GitHub)</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setViewMode('side-by-side')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  viewMode === 'side-by-side'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Comparar 3 Layouts Lado a Lado
              </button>
              <button
                type="button"
                onClick={() => setViewMode('single-deep')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  viewMode === 'single-deep'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Foco Individual
              </button>
            </div>
          </div>
        </div>

        {/* Domain Selector Tabs (5 Pedagogical Domains) */}
        <div className="space-y-3">
          <div className="text-xs font-semibold text-slate-700">
            1. Escolhe o Domínio de Exercício (Extraído da Pasta de Inspirações):
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {EXERCISE_VARIANT_DOMAINS.map((domain) => {
              const isSelected = domain.domainId === selectedDomainId;
              return (
                <button
                  key={domain.domainId}
                  type="button"
                  onClick={() => setSelectedDomainId(domain.domainId)}
                  className={`p-3 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                      : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="text-xs font-bold leading-snug">{domain.domainName}</div>
                  <div
                    className={`text-[11px] mt-1.5 ${
                      isSelected ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {domain.subject} · 3 variantes
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* If Single Deep mode is active, show Archetype switcher */}
        {viewMode === 'single-deep' && (
          <div className="flex items-center gap-2 pt-1">
            <span className="text-xs font-semibold text-slate-700">Arquétipo Ativo:</span>
            {(['editorial', 'narrative', 'manipulative'] as WorksheetArchetype[]).map((arch) => (
              <button
                key={arch}
                type="button"
                onClick={() => setActiveArchetype(arch)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  activeArchetype === arch
                    ? 'bg-sky-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {arch === 'editorial'
                  ? 'Variante A: Editorial'
                  : arch === 'narrative'
                  ? 'Variante B: Narrativo P&B'
                  : 'Variante C: Manipulável 3D'}
              </button>
            ))}
          </div>
        )}

        {/* Active Domain Curriculum Banner */}
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div>
            <span className="font-bold text-slate-900">Objetivo Curricular (AE / PDA): </span>
            <span className="text-slate-700">{activeDomain.curriculumGoal}</span>
          </div>
          <span className="font-mono text-[11px] text-slate-500 shrink-0">
            ID: {activeDomain.domainId}
          </span>
        </div>

        {/* Variants Comparison Grid */}
        <div
          className={`grid grid-cols-1 ${
            viewMode === 'side-by-side' ? 'lg:grid-cols-3' : 'lg:grid-cols-1'
          } gap-6`}
        >
          {variantsArray.map((variant) => (
            <article
              key={variant.archetype}
              className="rounded-2xl border border-slate-200 bg-white flex flex-col justify-between overflow-hidden"
            >
              <div className="p-5 space-y-4">
                {/* Variant Kicker & Title */}
                <div className="space-y-1 border-b border-slate-100 pb-3">
                  <div className="text-xs font-bold text-sky-800">{variant.archetypeTitle}</div>
                  <div className="text-xs text-slate-500">{variant.badgeSummary}</div>
                  <h3 className="text-base font-bold text-slate-900 font-display pt-1">
                    {variant.exerciseTitle}
                  </h3>
                </div>

                {/* 100% Vector Schematic Mock (Copyright-Safe SVG/Tailwind) */}
                <div>
                  {renderVisualPreviewMock(variant, activeDomain.domainId)}
                </div>

                {/* Detailed Breakdown: Visual Structure, Pedagogical Rationale, Implementation */}
                <div className="space-y-2.5 text-xs leading-relaxed pt-1">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                    <strong className="text-slate-900 block mb-0.5">
                      1. Estrutura Visual & Layout A4:
                    </strong>
                    <span className="text-slate-600">{variant.visualStructureExplanation}</span>
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-50/50 border border-emerald-200/80">
                    <strong className="text-emerald-950 block mb-0.5">
                      2. Porque funciona (Psicologia & DUA):
                    </strong>
                    <span className="text-slate-700">{variant.pedagogicalRationale}</span>
                  </div>

                  <div className="p-3 rounded-xl bg-amber-50/50 border border-amber-200/80">
                    <strong className="text-amber-950 block mb-0.5">
                      3. Como programar na tua App de Professores:
                    </strong>
                    <span className="text-slate-700">{variant.teacherImplementationNote}</span>
                  </div>
                </div>

                {/* JSON Component Schema for GitHub Repo */}
                <div className="rounded-xl bg-slate-900 text-slate-100 p-3.5 space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span className="font-mono flex items-center gap-1.5">
                      <FileCode2 className="w-3.5 h-3.5 text-sky-400" />
                      Schema JSON do Componente
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyText(
                          JSON.stringify(variant.componentSchemaJson, null, 2),
                          `json-${activeDomain.domainId}-${variant.archetype}`
                        )
                      }
                      className="text-xs text-sky-300 hover:text-white flex items-center gap-1 cursor-pointer"
                    >
                      {copiedId === `json-${activeDomain.domainId}-${variant.archetype}` ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copiar JSON</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="text-[11px] font-mono text-sky-200 overflow-x-auto leading-relaxed">
                    {JSON.stringify(variant.componentSchemaJson, null, 2)}
                  </pre>
                </div>
              </div>

              {/* Action Footer: Load directly into the A4 Studio */}
              <div className="p-4 pt-0">
                <button
                  type="button"
                  onClick={() => handleSendVariantToStudio(variant)}
                  className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Simular Esta Variante na Folha A4</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Part 2: Architecture & Tech Stack Blueprint for the Teacher App & GitHub Repository */}
      <div
        id="arquitetura-github"
        className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="space-y-1">
            <div className="text-xs font-medium text-emerald-800 flex items-center gap-1.5">
              <GitBranch className="w-3.5 h-3.5" />
              <span>Guia de Engenharia de Software · Repositório GitHub & App para Docentes</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 font-display">
              O que deves usar para implementar na tua App para Professores?
            </h2>
          </div>
          <p className="text-xs text-slate-600 max-w-md">
            Para que um professor consiga colar uma inspiração, escolher o arquétipo (Editorial,
            Narrativo ou Manipulável) e imprimir em A4 sem quebras de página, usa esta arquitetura de
            4 camadas:
          </p>
        </div>

        {/* 4 Tech Stack Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TEACHER_APP_TECH_STACK.map((item) => (
            <div
              key={item.layer}
              className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="text-sm font-bold text-slate-900 font-display">{item.layer}</div>
                <div className="text-xs font-semibold text-sky-800 bg-sky-50 border border-sky-200 rounded-lg px-3 py-1.5">
                  Stack Recomendada: {item.recommendedTech}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed pt-1">
                  {item.whyForTeacherApp}
                </p>
              </div>
              <div className="pt-3 border-t border-slate-200/80 flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-500">
                <Code2 className="w-3.5 h-3.5 text-slate-700 shrink-0" />
                <span>Módulos GitHub:</span>
                {item.githubFolders.map((folder) => (
                  <span key={folder} className="text-slate-800 font-semibold">
                    {folder}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Recommended GitHub Folder Tree & Implementation Workflow */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
          <div className="lg:col-span-6 rounded-xl bg-slate-900 text-slate-100 p-5 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-2.5">
              <span className="font-mono font-semibold text-white">
                Estrutura Recomendada para o teu Repositório GitHub
              </span>
              <span>TypeScript + React + Print Engine</span>
            </div>
            <pre className="text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
{`pedagogo-1ciclo-studio/
├── docs/
│   ├── DESIGN_RULES_6_10_ANOS.md     # Regras tipográficas e carga cognitiva
│   └── ARQUETIPOS_EXERCICIOS.md      # Matriz Editorial vs Narrativo vs 3D
├── src/
│   ├── schemas/
│   │   └── worksheetSchema.ts        # Contrato JSON (DUA 3 níveis + IAVE)
│   ├── primitives/                   # Componentes SVG 100% vetoriais
│   │   ├── AnalogClock.tsx           # Relógios parametrizáveis (Partida/Chegada)
│   │   ├── NumberPyramid.tsx         # Pirâmides aditivas autocorretivas
│   │   ├── TargetCircleWheel.tsx     # Rodas-alvo de tabuada
│   │   ├── CubeNet3D.tsx             # Planificações com tracejado e abas
│   │   ├── Grid5mm.tsx               # Grelha quadriculada de cálculo
│   │   └── CalligraphyRule.tsx       # Pauta tripla para 1.º e 2.º ano
│   ├── archetypes/                   # Os 3 motores de renderização A4
│   │   ├── EditorialSheetLayout.tsx  # Cápsula + Blocos + Rubrica PDA
│   │   ├── NarrativeComicLayout.tsx  # Eco-Print P&B para contar e colorir
│   │   └── ManipulativeCutLayout.tsx # Memoramas, tiras rotativas e pulseiras
│   └── utils/
│       └── pedagogicalRules.ts       # Auditor automático de ergonomia A4
└── server/
    └── routes/pedagogoAi.ts          # OCR / Visão + Geração Zero-Cópia Gemini`}
            </pre>
          </div>

          <div className="lg:col-span-6 p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 font-display">
                <BookOpenCheck className="w-4 h-4 text-sky-700" />
                <span>Como ligar os 3 modos do teu LEIA_ME.txt na App de Docentes</span>
              </div>
              <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
                <div className="p-3 rounded-lg bg-white border border-slate-200">
                  <strong className="text-slate-900 block">
                    Modo 1 · &ldquo;Só o Layout / Estrutura (Tema Novo — Zero Cópia)&rdquo;
                  </strong>
                  Quando o professor cola um print do Facebook (`Ctrl + V`), envia a imagem para o
                  modelo multimodal (`gemini-4-hydrogen`) pedindo apenas para classificar o{' '}
                  <code>componentType</code> (ex: <code>NumberPyramid</code> ou{' '}
                  <code>DualClockDurationBlock</code>) e o <code>archetype</code>. Depois gera dados
                  100% novos para o tema escolhido pelo professor.
                </div>

                <div className="p-3 rounded-lg bg-white border border-slate-200">
                  <strong className="text-slate-900 block">
                    Modo 2 · &ldquo;Adaptar Conteúdo (DUA — 3 Níveis Simultâneos)&rdquo;
                  </strong>
                  O mesmo JSON de exercício gera 3 páginas A4 num só clique: <strong>Nível 1</strong>{' '}
                  (18pt, pista preenchida na primeira célula e apoio pictórico),{' '}
                  <strong>Nível 2</strong> (14pt, cápsula informativa + grelha 5mm) e{' '}
                  <strong>Nível 3</strong> (13pt, verificação pela operação inversa ou deteção de
                  erro).
                </div>

                <div className="p-3 rounded-lg bg-white border border-slate-200">
                  <strong className="text-slate-900 block">
                    Modo 3 · &ldquo;Auditar Ficha (IAVE / AE / A4)&rdquo;
                  </strong>
                  Executa a função pura <code>evaluateWorksheetDesign(config)</code> antes de
                  exportar o PDF: bloqueia ou alerta o professor se a fonte for inferior a 16pt para
                  o 1.º ano ou se existirem mais de 4–5 blocos a sobrecarregar a folha A4.
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-xs text-slate-500">
              <span>Podes copiar os schemas JSON acima diretamente para o teu repositório.</span>
              <a
                href="#estudio-a4"
                className="font-semibold text-sky-700 hover:underline flex items-center gap-1"
              >
                <span>Ir para o Simulador A4</span>
                <Layers className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
