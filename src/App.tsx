/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  AGE_DESIGN_RULES,
  AgeBracket,
  DuaLevel,
  evaluateWorksheetDesign,
  PrintColorMode,
  WorksheetArchetype,
  WorksheetConfig
} from './utils/pedagogicalRules';
import { INSPIRATION_ASSETS, InspirationAsset } from './data/inspirationsCatalog';
import { A4WorksheetPreview } from './components/A4WorksheetPreview';
import { VariantsAndGithubSection } from './components/VariantsAndGithubSection';
import { PbSafePrimitivesGallery } from './primitives/PbSafePrimitives';
import {
  downloadStandaloneHtmlFile,
  generateStandaloneWorksheetHtml
} from './utils/standaloneHtmlExporter';
import {
  Printer,
  CheckCircle2,
  AlertTriangle,
  Sliders,
  BookOpen,
  Layers,
  Eye,
  RotateCcw,
  Sparkles,
  ArrowUpRight,
  Scissors,
  Download
} from 'lucide-react';

function renderAssetVectorBlueprint(asset: InspirationAsset) {
  const isEco = asset.presetConfig.colorMode === 'eco-lineart';
  const headerClass = isEco
    ? 'bg-white text-slate-900 border-2 border-slate-900'
    : asset.subject === 'Matemática'
    ? 'bg-amber-600 text-white'
    : asset.subject === 'Português'
    ? 'bg-sky-700 text-white'
    : 'bg-emerald-700 text-white';

  return (
    <div className="w-full h-full bg-white p-3.5 flex flex-col justify-between text-[11px] select-none">
      {/* Mini A4 Top Header */}
      <div className={`rounded-lg px-2.5 py-1.5 flex items-center justify-between ${headerClass}`}>
        <span className="font-bold truncate">{asset.presetConfig.title}</span>
        <span className="font-mono text-[10px] opacity-90 shrink-0 ml-2">
          {asset.ageBracket}a · {isEco ? 'P&B-Safe' : 'Editorial'}
        </span>
      </div>

      {/* Central SVG Primitive Schematic */}
      <div className="my-2 flex-1 flex flex-col justify-center">
        {asset.archetype === 'editorial' && (
          <div className="space-y-2">
            <div className="border border-dashed border-amber-500 bg-amber-50/50 rounded px-2 py-1 text-[10px] text-slate-700">
              <strong>Cápsula:</strong> {asset.mechanicTag}
            </div>
            <div className="grid grid-cols-3 gap-2 items-center">
              <div className="border border-slate-300 rounded p-1.5 text-center bg-slate-50">
                <svg className="w-10 h-10 mx-auto" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="white" stroke="#0f172a" strokeWidth="5" />
                  <line x1="50" y1="50" x2="50" y2="22" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
                  <line x1="50" y1="50" x2="74" y2="50" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </div>
              <div
                className="col-span-2 h-12 rounded border border-slate-300"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)',
                  backgroundSize: '10px 10px'
                }}
              />
            </div>
          </div>
        )}

        {asset.archetype === 'narrative' && (
          <div className="border-2 border-slate-900 rounded-lg p-2 space-y-2 bg-white">
            <div className="flex items-center justify-between text-[10px] font-bold text-slate-900">
              <span>TRAÇO ECO-PRINT P&amp;B (#0F172A)</span>
              <span className="font-mono">Moldura 10 / Pictogramas</span>
            </div>
            <svg className="w-full h-12" viewBox="0 0 220 60">
              <rect x="6" y="6" width="120" height="48" fill="white" stroke="#0f172a" strokeWidth="2.5" />
              <line x1="6" y1="30" x2="126" y2="30" stroke="#0f172a" strokeWidth="2" />
              {[30, 54, 78, 102].map((x) => (
                <line key={x} x1={x} y1="6" x2={x} y2="54" stroke="#0f172a" strokeWidth="2" />
              ))}
              {[18, 42, 66, 90, 114].map((cx) => (
                <circle key={cx} cx={cx} cy="18" r="6" fill="#0f172a" />
              ))}
              <text x="140" y="36" className="font-mono font-bold" fontSize="14" fill="#0f172a">
                5 + __ = 10
              </text>
            </svg>
          </div>
        )}

        {asset.archetype === 'manipulative' && (
          <div className="border-2 border-dashed border-slate-800 rounded-lg p-2 bg-slate-50/70 space-y-1.5">
            <div className="flex items-center justify-between text-[10px] font-bold text-slate-800">
              <span className="flex items-center gap-1">
                <Scissors className="w-3 h-3" /> Recorte &amp; Dobragem 3D
              </span>
              <span className="font-mono">stroke-dasharray</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5 text-center font-mono text-[10px]">
              <div className="border-2 border-slate-900 rounded py-1.5 bg-white font-bold">Face A</div>
              <div className="border-2 border-slate-900 rounded py-1.5 bg-white font-bold">Face B</div>
              <div className="border-2 border-dashed border-slate-700 rounded py-1.5 bg-amber-50 font-bold">Aba 1</div>
              <div className="border-2 border-dashed border-slate-700 rounded py-1.5 bg-amber-50 font-bold">Aba 2</div>
            </div>
          </div>
        )}
      </div>

      {/* Mini Footer Strip */}
      <div className="flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-200 pt-1.5 font-mono">
        <span>Template Vetorial SVG (CC-BY-4.0)</span>
        <span>{asset.presetConfig.fontSizePt}pt · A4</span>
      </div>
    </div>
  );
}

export default function App() {
  // Active inspiration filter state
  const [archetypeFilter, setArchetypeFilter] = useState<'all' | WorksheetArchetype>('all');
  const [ageFilter, setAgeFilter] = useState<'all' | AgeBracket>('all');
  const [selectedAsset, setSelectedAsset] = useState<InspirationAsset>(INSPIRATION_ASSETS[0]);

  // Interactive Worksheet Builder & Audit state
  const [config, setConfig] = useState<WorksheetConfig>(INSPIRATION_ASSETS[0].presetConfig);
  const [grade1CleanMode, setGrade1CleanMode] = useState<boolean>(true);
  const [showTeacherKeyPage, setShowTeacherKeyPage] = useState<boolean>(true);
  const [pack3DuaLevels, setPack3DuaLevels] = useState<boolean>(false);

  // Active Guide Age Tab
  const [guideAgeTab, setGuideAgeTab] = useState<AgeBracket>('6-7');

  // Optional AI-generated custom content state
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [customContent, setCustomContent] = useState<{
    infoCapsuleText?: string;
    learningObjective?: string;
    exercises?: {
      number: number;
      promptText: string;
      visualMechanic: string;
      expectedAnswer: string;
    }[];
  } | null>(null);

  const auditReport = evaluateWorksheetDesign(config);
  const activeGuideRules = AGE_DESIGN_RULES[guideAgeTab];

  const filteredAssets = INSPIRATION_ASSETS.filter((item) => {
    const matchesArchetype = archetypeFilter === 'all' || item.archetype === archetypeFilter;
    const matchesAge = ageFilter === 'all' || item.ageBracket === ageFilter;
    return matchesArchetype && matchesAge;
  });

  const handleApplyInspiration = (asset: InspirationAsset) => {
    setSelectedAsset(asset);
    setConfig({ ...asset.presetConfig });
    setCustomContent(null);
    setAiError(null);
    const studioEl = document.getElementById('estudio-a4');
    if (studioEl) {
      studioEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLoadVariantIntoStudio = (newConfig: WorksheetConfig) => {
    setConfig(newConfig);
    setCustomContent(null);
    setAiError(null);
    const studioEl = document.getElementById('estudio-a4');
    if (studioEl) {
      studioEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResetOptimal = () => {
    const rules = AGE_DESIGN_RULES[config.ageBracket];
    setConfig((prev) => ({
      ...prev,
      fontSizePt: rules.idealFontPt,
      lineSpacing: rules.minLineSpacing + 0.05,
      itemsPerPage: Math.min(3, rules.maxItemsPerA4),
      includeInfoCapsule: true,
      includeScratchGrid: prev.ageBracket !== '6-7',
      includeSelfRubric: true
    }));
  };

  const handleExportStandaloneHtml = () => {
    const defaultExercises = [
      {
        number: 1,
        promptText:
          config.ageBracket === '6-7'
            ? 'Observa a Moldura do 10 e os elementos da loja. Conta e escreve a soma total.'
            : 'Observa a hora de partida e de chegada de cada corredor na pista. Quanto tempo durou cada percurso?',
        visualMechanic: 'ten-frame',
        expectedAnswer: config.ageBracket === '6-7' ? '5 + 2 = 7' : '1 h 25 min (85 min)'
      },
      {
        number: 2,
        promptText:
          config.ageBracket === '6-7'
            ? 'Completa a sequência desenhando os símbolos ou dezenas MAB que faltam.'
            : 'Em cada pirâmide numérica, o bloco de cima é a soma dos dois blocos imediatamente abaixo. Completa os valores em falta.',
        visualMechanic: 'number-pyramid',
        expectedAnswer: '4 303 + 4 653 = 8 956'
      },
      {
        number: 3,
        promptText:
          config.archetype === 'manipulative'
            ? 'Recorta a planificação pelo contorno tracejado. Que face ficará oposta à face A?'
            : 'Um jogo desportivo dura 90 minutos e tem 15 minutos de intervalo. Se começou às 16h30, a que horas terminou?',
        visualMechanic: 'word-problem',
        expectedAnswer: '18h15'
      }
    ];

    const html = generateStandaloneWorksheetHtml({
      config,
      grade1CleanMode,
      showTeacherKeyPage,
      pack3DuaLevels,
      infoCapsuleText:
        customContent?.infoCapsuleText ||
        'Lembra-te: lê primeiro o exemplo resolvido na cápsula informativa e regista cada passo com clareza.',
      objectiveText:
        customContent?.learningObjective ||
        'AE 1.º Ciclo · Compreende e resolve situações estruturadas com suporte visual e verificação autónoma.',
      exercises:
        customContent?.exercises && customContent.exercises.length > 0
          ? customContent.exercises
          : defaultExercises
    });

    const slug = config.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    downloadStandaloneHtmlFile(`ficha-a4-${slug || '1ciclo'}.html`, html);
  };

  const handleAdaptWithGemini = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!config.themeTopic.trim()) {
      setAiError('Indique um tema pedagógico antes de adaptar o layout.');
      return;
    }

    setIsGenerating(true);
    setAiError(null);

    try {
      const response = await fetch('/api/pedagogo/adapt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: config.themeTopic,
          ageBracket: config.ageBracket,
          archetype: config.archetype,
          duaLevel: config.duaLevel,
          subject: config.subject
        })
      });

      const data = await response.json();
      if (!response.ok) {
        setAiError(data.error || 'Não foi possível gerar adaptação via Gemini.');
      } else {
        if (data.worksheetTitle) {
          setConfig((prev) => ({ ...prev, title: data.worksheetTitle }));
        }
        setCustomContent({
          infoCapsuleText: data.infoCapsuleText,
          learningObjective: data.learningObjective,
          exercises: data.exercises
        });
      }
    } catch (err: unknown) {
      setAiError(err instanceof Error ? err.message : 'Erro de rede ao contactar o servidor.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 px-6 py-3.5">
        <div className="max-w-[1380px] mx-auto flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#topo"
            className="text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 font-display"
          >
            Pedagogo.ai
          </a>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav
            aria-label="Navegação Principal"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#matriz-variantes-github"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Variantes de Layout
            </a>
            <a
              href="#arquitetura-github"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Stack & GitHub
            </a>
            <a
              href="#regras-idade"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Regras por Idade
            </a>
            <a
              href="#estudio-a4"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Estúdio A4
            </a>
            <a
              href="#galeria-inspiracoes"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Biblioteca (43)
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimir Ficha A4</span>
            </button>
          </div>
        </div>
      </header>

      <main id="topo" className="flex-1 max-w-[1380px] w-full mx-auto px-4 sm:px-6 py-8 space-y-14">
        {/* Hero Section: Answering "Como criar designs modernos para alunos até aos 10 anos de idade?" */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="text-xs font-medium text-slate-500">
                Guia Prático & Estúdio Interativo · 1.º Ciclo do Ensino Básico (6–10 Anos)
              </div>
              <h1
                className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display"
                style={{ textWrap: 'balance' }}
              >
                Como criar designs modernos e eficazes para alunos até aos 10 anos?
              </h1>
              <p className="text-base text-slate-600 leading-relaxed max-w-[68ch]">
                Para crianças dos 6 aos 10 anos, um design moderno <strong>não é</strong> uma folha cheia
                de decorações aleatórias: é aquele que reduz a carga cognitiva, respeita a maturação
                oculomotora da leitura e transforma cada página A4 numa experiência visual estruturada,
                autónoma e inclusiva (DUA).
              </p>

              {/* 4 Golden Rules Summary Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="text-sm font-bold text-slate-900 mb-1">
                    01. Escala Tipográfica & Geometria
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Use fontes sem serifa com letras <strong>"a"</strong> e <strong>"g"</strong> de um só
                    andar. Corpo de <strong>16–20pt</strong> (6–7 anos) até <strong>12–14pt</strong> (8–10
                    anos), sempre com algarismos tabulares alinhados.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="text-sm font-bold text-slate-900 mb-1">
                    02. Andaime Visual (Cápsula + Grelha)
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Nunca lance exercícios a frio: abra com uma <strong>Cápsula Informativa</strong>{' '}
                    pontilhada com 1 exemplo resolvido e inclua <strong>grelha quadriculada</strong> logo
                    abaixo do problema.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="text-sm font-bold text-slate-900 mb-1">
                    03. Dupla Codificação & Ícones de Ação
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Associe cada instrução verbal a um pictograma consistente (olho para observar, lápis
                    para calcular, tesoura para recortar), garantindo acessibilidade DUA.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="text-sm font-bold text-slate-900 mb-1">
                    04. Economia de Tinta & Autonomia
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Combine o modo <strong>Editorial Cor</strong> (1 cor temática por unidade + 60% fundo
                    branco) ou <strong>Eco-Print P&B</strong> (traço vetorial para colorir) com rubrica
                    final.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-slate-500">
                Baseado nas <strong>43 fichas reais</strong> da tua Pasta de Inspirações Pedagogo.ai
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="#estudio-a4"
                  className="px-4 py-2 text-xs font-semibold text-white bg-sky-700 rounded-lg hover:bg-sky-800 transition-colors whitespace-nowrap shrink-0"
                >
                  Testar no Simulador A4
                </a>
                <a
                  href="#galeria-inspiracoes"
                  className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
                >
                  Explorar Inspirações
                </a>
              </div>
            </div>
          </div>

          {/* Right Hero Card: Featured Real Worksheet Breakdown */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-slate-800">Anatomia de um Layout Exemplar</span>
                <span>{selectedAsset.subtitle}</span>
              </div>
              <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[4/3]">
                {renderAssetVectorBlueprint(selectedAsset)}
              </div>
              <div className="space-y-1.5 pt-1">
                <div className="text-xs text-sky-700 font-medium">
                  Mecânica-Chave · {selectedAsset.mechanicTag}
                </div>
                <h2 className="text-lg font-bold text-slate-900 font-display">
                  {selectedAsset.title}
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {selectedAsset.whyItWorks}
                </p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-200 flex items-center justify-between gap-3">
              <span className="text-xs text-slate-500">
                Clica num modelo da galeria para clonar a estrutura
              </span>
              <button
                type="button"
                onClick={() => handleApplyInspiration(selectedAsset)}
                className="px-3.5 py-2 text-xs font-semibold text-slate-900 bg-amber-400/90 hover:bg-amber-400 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Carregar Estrutura no Estúdio
              </button>
            </div>
          </div>
        </section>

        {/* Section 1: Regras Científicas por Faixa Etária (6-7, 8-9, 9-10 anos) */}
        <section id="regras-idade" className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <div className="text-xs font-medium text-slate-500">
                Ergonomia Visual & Desenvolvimento Cognitivo (1.º Ciclo)
              </div>
              <h2 className="text-2xl font-bold text-slate-900 font-display mt-0.5">
                Parâmetros Técnicos por Faixa Etária (6 aos 10 Anos)
              </h2>
            </div>

            {/* Interactive Segmented Control */}
            <div
              role="tablist"
              aria-label="Selecionar faixa etária"
              className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl self-start"
            >
              {(['6-7', '8-9', '9-10'] as AgeBracket[]).map((bracket) => (
                <button
                  key={bracket}
                  role="tab"
                  aria-selected={guideAgeTab === bracket}
                  type="button"
                  onClick={() => setGuideAgeTab(bracket)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    guideAgeTab === bracket
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {bracket === '6-7'
                    ? '6–7 Anos (1.º/2.º Ano)'
                    : bracket === '8-9'
                    ? '8–9 Anos (3.º Ano)'
                    : '9–10 Anos (4.º Ano)'}
                </button>
              ))}
            </div>
          </div>

          {/* Quantitative Specs Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">Corpo Tipográfico Ideal</div>
              <div className="text-2xl font-extrabold text-slate-900 font-mono tabular-nums mt-1">
                {activeGuideRules.minFontPt}pt – {activeGuideRules.maxFontPt}pt
              </div>
              <div className="text-xs text-slate-600 mt-1">
                Alvo recomendado: {activeGuideRules.idealFontPt}pt
              </div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">Máximo de Blocos / A4</div>
              <div className="text-2xl font-extrabold text-slate-900 font-mono tabular-nums mt-1">
                Até {activeGuideRules.maxItemsPerA4} blocos
              </div>
              <div className="text-xs text-slate-600 mt-1">
                Previne fadiga de memória de trabalho
              </div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">Entrelinha Mínima</div>
              <div className="text-2xl font-extrabold text-slate-900 font-mono tabular-nums mt-1">
                {activeGuideRules.minLineSpacing}x
              </div>
              <div className="text-xs text-slate-600 mt-1">
                Evita saltos acidentais de linha
              </div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">Equilíbrio Imagem / Texto</div>
              <div className="text-xl font-extrabold text-slate-900 font-display mt-1">
                {activeGuideRules.visualToTextRatio}
              </div>
              <div className="text-xs text-slate-600 mt-1">
                Proporção na mancha gráfica A4
              </div>
            </div>
          </div>

          {/* Do's and Don'ts Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="p-5 rounded-xl bg-emerald-50/50 border border-emerald-200 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-950">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>O que implementar aos {activeGuideRules.schoolYears}</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
                {activeGuideRules.keyPrinciples.map((rule) => (
                  <li key={rule} className="flex items-start gap-2">
                    <span className="font-bold text-emerald-700">·</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-xl bg-amber-50/50 border border-amber-200 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-amber-950">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Erros de design a evitar nesta idade</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
                {activeGuideRules.avoidPatterns.map((err) => (
                  <li key={err} className="flex items-start gap-2">
                    <span className="font-bold text-amber-700">·</span>
                    <span>{err}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Section 2: Os 3 Arquétipos Visuais Extraídos da Pasta de Inspirações */}
        <section id="arquetipos" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-medium text-slate-500">
                Análise da tua Pasta de Inspirações (43 Exemplos Reais)
              </div>
              <h2 className="text-2xl font-bold text-slate-900 font-display mt-0.5">
                3 Arquétipos Modernos que Funcionam até aos 10 Anos
              </h2>
            </div>
            <p className="text-xs text-slate-600 max-w-md">
              Ao analisar as fichas que guardaste, identificámos três linguagens visuais distintas.
              Escolhe o arquétipo consoante o objetivo pedagógico da aula:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Archetype 1: Editorial */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-semibold text-amber-700">01. Editorial Estruturado</span>
                  <span>8–10 Anos · Consolidação & IAVE</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 font-display">
                  Manual Moderno com Cápsula & Grelha
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Inspirado nas páginas de <em>Saberes y Pensamiento Científico</em>: utiliza
                  cabeçalho colorido por unidade, cápsula informativa tracejada, grelha quadriculada
                  laranja/azul para cálculos e rubrica formativa no rodapé.
                </p>
                <div className="text-xs text-slate-500 pt-1">
                  <strong>Quando usar:</strong> Avaliações formativas, problemas de várias etapas,
                  tabelas de dados e geometria.
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleApplyInspiration(
                    INSPIRATION_ASSETS.find((a) => a.id === 'editorial-time-assessment') ||
                      INSPIRATION_ASSETS[0]
                  )
                }
                className="w-full py-2.5 px-4 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>Testar Arquétipo Editorial</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Archetype 2: Narrative */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-semibold text-sky-700">02. Narrativo & Gamificado</span>
                  <span>6–8 Anos · Motivação & Eco-Print</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 font-display">
                  Missão Ilustrada para Contar e Colorir
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Inspirado na coleção <em>Grimório Mágico / Barnaby&apos;s Shop</em>: traço preto e
                  branco puro de alta definição, pergaminhos de título, problemas em formato de banda
                  desenhada e cenas de busca visual (&ldquo;Onde está?&rdquo;).
                </p>
                <div className="text-xs text-slate-500 pt-1">
                  <strong>Quando usar:</strong> Introdução à adição/subtração, padrões lógicos,
                  atenção sustentada e economia de tinta (fotocópias P&B).
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleApplyInspiration(
                    INSPIRATION_ASSETS.find((a) => a.id === 'narrative-barnaby-shop') ||
                      INSPIRATION_ASSETS[4]
                  )
                }
                className="w-full py-2.5 px-4 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>Testar Arquétipo Narrativo</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Archetype 3: Manipulative */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-semibold text-emerald-700">03. Manipulável & 3D</span>
                  <span>6–10 Anos · Aprendizagem Cinestésica</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 font-display">
                  Recortar, Dobrar, Vestir e Jogar
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Inspirado nas <em>Tiras Mágicas, Pulseiras de Animais, Planificação do Cubo e
                  Memorama</em>: a folha A4 transforma-se num objeto físico (cilindro rotativo,
                  pirâmide 3D, jogo de memória ou caderno interativo com abas).
                </p>
                <div className="text-xs text-slate-500 pt-1">
                  <strong>Quando usar:</strong> Tabuadas interativas, sólidos geométricos, jogos a
                  pares e alunos que aprendem melhor através do movimento.
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleApplyInspiration(
                    INSPIRATION_ASSETS.find((a) => a.id === 'manipulative-number-cylinder') ||
                      INSPIRATION_ASSETS[8]
                  )
                }
                className="w-full py-2.5 px-4 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>Testar Arquétipo Manipulável</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* Section 2.5: Matriz de Variantes de Exercícios & Arquitetura GitHub para App de Docentes */}
        <VariantsAndGithubSection onLoadVariantIntoStudio={handleLoadVariantIntoStudio} />

        {/* Section 3: Two-Zone Interactive Sandbox — Estúdio de Design A4 & Auditor Pedagógico */}
        <section id="estudio-a4" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-medium text-slate-500">
                Laboratório Interativo · Simulador A4 em Tempo Real + Auditoria IAVE / DUA
              </div>
              <h2 className="text-2xl font-bold text-slate-900 font-display mt-0.5">
                Estúdio de Criação & Auditoria de Fichas (6–10 Anos)
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleResetOptimal}
                className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Otimizar ({config.ageBracket} Anos)</span>
              </button>
              <button
                type="button"
                onClick={handleExportStandaloneHtml}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Exportar .HTML Autónomo</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Imprimir / Guardar PDF</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left / Control & Audit Deck (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              {/* Control Panel Card */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <Sliders className="w-4 h-4 text-sky-700" />
                    <span>Controlos do Layout A4</span>
                  </div>
                  <span className="text-xs text-slate-500 font-mono tabular-nums">
                    {config.ageBracket} anos
                  </span>
                </div>

                {/* Title & Subject */}
                <div className="space-y-3">
                  <div>
                    <label
                      htmlFor="worksheet-title"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Título da Ficha A4
                    </label>
                    <input
                      id="worksheet-title"
                      type="text"
                      value={config.title}
                      onChange={(e) => setConfig({ ...config, title: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="worksheet-subject"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Disciplina
                      </label>
                      <select
                        id="worksheet-subject"
                        value={config.subject}
                        onChange={(e) =>
                          setConfig({
                            ...config,
                            subject: e.target.value as WorksheetConfig['subject']
                          })
                        }
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900"
                      >
                        <option value="Matemática">Matemática</option>
                        <option value="Português">Português</option>
                        <option value="Estudo do Meio">Estudo do Meio</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="worksheet-age"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Faixa Etária Alvo
                      </label>
                      <select
                        id="worksheet-age"
                        value={config.ageBracket}
                        onChange={(e) => {
                          const newAge = e.target.value as AgeBracket;
                          setConfig({
                            ...config,
                            ageBracket: newAge
                          });
                        }}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900"
                      >
                        <option value="6-7">6–7 anos (1.º / 2.º Ano)</option>
                        <option value="8-9">8–9 anos (3.º Ano)</option>
                        <option value="9-10">9–10 anos (4.º Ano)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Archetype & DUA Level */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="worksheet-archetype"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Arquétipo de Design
                    </label>
                    <select
                      id="worksheet-archetype"
                      value={config.archetype}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          archetype: e.target.value as WorksheetArchetype
                        })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900"
                    >
                      <option value="editorial">Editorial Estruturado</option>
                      <option value="narrative">Narrativo Ilustrado</option>
                      <option value="manipulative">Manipulável & Recorte 3D</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="worksheet-dua"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Adaptação DUA (3 Níveis)
                    </label>
                    <select
                      id="worksheet-dua"
                      value={config.duaLevel}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          duaLevel: e.target.value as DuaLevel
                        })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900"
                    >
                      <option value="1-apoio">Nível 1: Apoio Guiado</option>
                      <option value="2-regular">Nível 2: Prática Regular</option>
                      <option value="3-desafio">Nível 3: Desafio Autónomo</option>
                    </select>
                  </div>
                </div>

                {/* Print Mode Switch */}
                <div>
                  <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Modo de Impressão & Fotocópia
                  </span>
                  <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
                    {(
                      [
                        { id: 'editorial-color', label: 'Editorial Cor (Manual)' },
                        { id: 'eco-lineart', label: 'Eco-Print P&B (Para Colorir)' }
                      ] as { id: PrintColorMode; label: string }[]
                    ).map((mode) => (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setConfig({ ...config, colorMode: mode.id })}
                        className={`py-2 px-3 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                          config.colorMode === mode.id
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Labeled Sliders with Explicit Units */}
                <div className="space-y-4 pt-1 border-t border-slate-200">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <label htmlFor="slider-fontsize" className="font-semibold text-slate-700">
                        Tamanho da Fonte dos Enunciados
                      </label>
                      <span className="font-mono font-bold text-slate-900 tabular-nums">
                        {config.fontSizePt} pt (Recomendado: {auditReport.recommendedFontSizeRange[0]}–
                        {auditReport.recommendedFontSizeRange[1]} pt)
                      </span>
                    </div>
                    <input
                      id="slider-fontsize"
                      type="range"
                      min={10}
                      max={22}
                      step={1}
                      value={config.fontSizePt}
                      onChange={(e) =>
                        setConfig({ ...config, fontSizePt: Number(e.target.value) })
                      }
                      className="w-full accent-sky-700 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <label htmlFor="slider-items" className="font-semibold text-slate-700">
                        Densidade (Blocos de Exercício por Página A4)
                      </label>
                      <span className="font-mono font-bold text-slate-900 tabular-nums">
                        {config.itemsPerPage} blocos (Máx: {auditReport.maxRecommendedItems})
                      </span>
                    </div>
                    <input
                      id="slider-items"
                      type="range"
                      min={1}
                      max={6}
                      step={1}
                      value={config.itemsPerPage}
                      onChange={(e) =>
                        setConfig({ ...config, itemsPerPage: Number(e.target.value) })
                      }
                      className="w-full accent-sky-700 cursor-pointer"
                    />
                  </div>
                </div>

                {/* Pedagogical Scaffolding Toggles */}
                <div className="space-y-2.5 pt-2 border-t border-slate-200">
                  <div className="text-xs font-semibold text-slate-700">
                    Elementos de Andaime Visual & Metacognição
                  </div>
                  <label className="flex items-center justify-between text-xs text-slate-700 cursor-pointer">
                    <span>Cápsula Informativa no Topo (Regra + Exemplo)</span>
                    <input
                      type="checkbox"
                      checked={config.includeInfoCapsule}
                      onChange={(e) =>
                        setConfig({ ...config, includeInfoCapsule: e.target.checked })
                      }
                      className="w-4 h-4 accent-sky-700 rounded cursor-pointer"
                    />
                  </label>
                  <label className="flex items-center justify-between text-xs text-slate-700 cursor-pointer">
                    <span>Grelha Quadriculada Integrada para Cálculos (5mm)</span>
                    <input
                      type="checkbox"
                      checked={config.includeScratchGrid}
                      onChange={(e) =>
                        setConfig({ ...config, includeScratchGrid: e.target.checked })
                      }
                      className="w-4 h-4 accent-sky-700 rounded cursor-pointer"
                    />
                  </label>
                  <label className="flex items-center justify-between text-xs text-slate-700 cursor-pointer">
                    <span>Guias de Recorte e Dobragem (Tesoura + Tracejado)</span>
                    <input
                      type="checkbox"
                      checked={config.includeCutFoldGuides}
                      onChange={(e) =>
                        setConfig({ ...config, includeCutFoldGuides: e.target.checked })
                      }
                      className="w-4 h-4 accent-sky-700 rounded cursor-pointer"
                    />
                  </label>
                  <label className="flex items-center justify-between text-xs text-slate-700 cursor-pointer">
                    <span>Rubrica de Autoavaliação no Rodapé (PDA / AE)</span>
                    <input
                      type="checkbox"
                      checked={config.includeSelfRubric}
                      onChange={(e) =>
                        setConfig({ ...config, includeSelfRubric: e.target.checked })
                      }
                      className="w-4 h-4 accent-sky-700 rounded cursor-pointer"
                    />
                  </label>
                  <label className="flex items-center justify-between text-xs font-semibold text-slate-900 cursor-pointer pt-1 border-t border-slate-100">
                    <span>Modo .grade-1-clean + Primitivos SVG P&amp;B-Safe (MAB, Moldura 10, Elkonin)</span>
                    <input
                      type="checkbox"
                      checked={grade1CleanMode}
                      onChange={(e) => setGrade1CleanMode(e.target.checked)}
                      className="w-4 h-4 accent-sky-700 rounded cursor-pointer"
                    />
                  </label>
                  <label className="flex items-center justify-between text-xs font-semibold text-slate-900 cursor-pointer">
                    <span>Página 2: Folha do Professor / Chave de Correção (break-before: page)</span>
                    <input
                      type="checkbox"
                      checked={showTeacherKeyPage}
                      onChange={(e) => setShowTeacherKeyPage(e.target.checked)}
                      className="w-4 h-4 accent-sky-700 rounded cursor-pointer"
                    />
                  </label>
                  <label className="flex items-center justify-between text-xs font-semibold text-sky-900 cursor-pointer">
                    <span>Pack Turma Inclusiva: Gerar os 3 Níveis DUA num só Documento</span>
                    <input
                      type="checkbox"
                      checked={pack3DuaLevels}
                      onChange={(e) => setPack3DuaLevels(e.target.checked)}
                      className="w-4 h-4 accent-sky-700 rounded cursor-pointer"
                    />
                  </label>
                </div>

                {/* Adapt Structure to New Theme (Pedagogo.ai workflow from LEIA_ME.txt) */}
                <form
                  onSubmit={handleAdaptWithGemini}
                  className="pt-3 border-t border-slate-200 space-y-2.5"
                >
                  <label
                    htmlFor="theme-topic-input"
                    className="block text-xs font-bold text-slate-800"
                  >
                    Aplicar Estrutura a um Tema Novo (Zero Cópia · Pedagogo.ai)
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="theme-topic-input"
                      type="text"
                      value={config.themeTopic}
                      onChange={(e) => setConfig({ ...config, themeTopic: e.target.value })}
                      placeholder="Ex: Frações na Pizzaria, Ciclo da Água, Sólidos..."
                      className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900"
                    />
                    <button
                      type="submit"
                      disabled={isGenerating}
                      className="px-3.5 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{isGenerating ? 'A gerar...' : 'Gerar Conteúdo IA'}</span>
                    </button>
                  </div>
                  {aiError && (
                    <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                      {aiError}
                    </p>
                  )}
                </form>
              </div>

              {/* Real-Time Pedagogical Audit Scorecard (IAVE / DUA / A4) */}
              <div
                data-testid="audit-report-card"
                className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
              >
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div>
                    <div className="text-xs text-slate-500">Auditoria de Rigor A4, DUA & IAVE</div>
                    <h3 className="text-base font-bold text-slate-900 font-display">
                      Diagnóstico de Ergonomia Infantil
                    </h3>
                  </div>
                  <div className="text-right font-mono tabular-nums">
                    <div
                      className={`text-2xl font-extrabold ${
                        auditReport.totalScore >= 85
                          ? 'text-emerald-700'
                          : auditReport.totalScore >= 65
                          ? 'text-amber-700'
                          : 'text-red-700'
                      }`}
                    >
                      {auditReport.totalScore}/100
                    </div>
                    <div className="text-[11px] font-sans font-semibold text-slate-600">
                      {auditReport.gradeLabel}
                    </div>
                  </div>
                </div>

                {/* Telemetry Bars */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-slate-500">Índice de Carga Cognitiva</div>
                    <div className="text-base font-bold text-slate-900 font-mono tabular-nums mt-0.5">
                      {auditReport.cognitiveLoadIndex}%{' '}
                      <span className="text-xs font-sans font-normal text-slate-600">
                        ({auditReport.cognitiveLoadIndex <= 55 ? 'Equilibrada' : 'Elevada'})
                      </span>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-slate-500">Economia de Tinta A4</div>
                    <div className="text-base font-bold text-slate-900 font-mono tabular-nums mt-0.5">
                      {auditReport.inkEconomyPercent}%{' '}
                      <span className="text-xs font-sans font-normal text-slate-600">
                        ({config.colorMode === 'eco-lineart' ? 'Eco P&B' : 'Editorial'})
                      </span>
                    </div>
                  </div>
                </div>

                {/* Criteria Breakdown */}
                <div className="space-y-3 pt-1">
                  {auditReport.criteria.map((c) => (
                    <div
                      key={c.id}
                      className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1"
                    >
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="flex items-center gap-1.5 text-slate-900">
                          {c.passed ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                          )}
                          <span>{c.label}</span>
                        </span>
                        <span className="font-mono tabular-nums text-slate-700">
                          {c.score}/{c.maxScore}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 pl-5 leading-relaxed">
                        {c.recommendation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right / Live A4 Canvas Stage (7 cols) */}
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-500 px-1">
                <span className="font-medium text-slate-700 flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5" />
                  Pré-visualização A4 em Tempo Real (Proporção 210 × 297 mm)
                </span>
                <span className="font-mono tabular-nums">
                  {config.archetype.toUpperCase()} · {config.fontSizePt}pt · {config.itemsPerPage}{' '}
                  blocos
                </span>
              </div>

              <A4WorksheetPreview
                config={config}
                customInfoCapsule={customContent?.infoCapsuleText}
                customObjective={customContent?.learningObjective}
                customExercises={customContent?.exercises}
                grade1CleanMode={grade1CleanMode}
                showTeacherKeyPage={showTeacherKeyPage}
                pack3DuaLevels={pack3DuaLevels}
              />
            </div>
          </div>
        </section>

        {/* Section 3.5: Catálogo Copiável de Primitivos SVG P&B-Safe */}
        <PbSafePrimitivesGallery />

        {/* Section 4: Biblioteca de Inspirações Reais Analisadas (Filterable Gallery) */}
        <section id="galeria-inspiracoes" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <div className="text-xs font-medium text-slate-500">
                Catálogo Curado da tua Pasta · Análise de Layout & Ferramentas
              </div>
              <h2 className="text-2xl font-bold text-slate-900 font-display mt-0.5">
                Biblioteca de Inspirações Pedagogo.ai (Clonar Estrutura)
              </h2>
            </div>

            {/* Filter Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl">
                {(
                  [
                    { id: 'all', label: 'Todos Arquétipos' },
                    { id: 'editorial', label: 'Editorial' },
                    { id: 'narrative', label: 'Narrativo' },
                    { id: 'manipulative', label: 'Manipulável 3D' }
                  ] as { id: 'all' | WorksheetArchetype; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setArchetypeFilter(tab.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      archetypeFilter === tab.id
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl">
                {(
                  [
                    { id: 'all', label: 'Todas Idades' },
                    { id: '6-7', label: '6–7 Anos' },
                    { id: '8-9', label: '8–9 Anos' },
                    { id: '9-10', label: '9–10 Anos' }
                  ] as { id: 'all' | AgeBracket; label: string }[]
                ).map((age) => (
                  <button
                    key={age.id}
                    type="button"
                    onClick={() => setAgeFilter(age.id)}
                    className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      ageFilter === age.id
                        ? 'bg-sky-700 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {age.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAssets.map((asset) => (
              <article
                key={asset.id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-slate-300 transition-all"
              >
                <div>
                  {/* Vector Blueprint Preview (100% Copyright-Safe SVG) */}
                  <div className="aspect-[4/3] bg-slate-100 border-b border-slate-200 overflow-hidden relative">
                    {renderAssetVectorBlueprint(asset)}
                  </div>

                  {/* Content */}
                  <div className="p-5 space-y-2.5">
                    {/* Unboxed clean metadata with separators */}
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <span className="font-semibold text-slate-800">{asset.subject}</span>
                      <span aria-hidden="true">·</span>
                      <span>{asset.ageBracket} anos</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {asset.archetype === 'editorial'
                          ? 'Editorial'
                          : asset.archetype === 'narrative'
                          ? 'Narrativo P&B'
                          : 'Manipulável 3D'}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 font-display">
                      {asset.title}
                    </h3>

                    <div className="text-xs font-medium text-sky-800">
                      Mecânica: {asset.mechanicTag}
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      <strong>Porque funciona:</strong> {asset.whyItWorks}
                    </p>

                    <p className="text-xs text-slate-500 leading-relaxed pt-1 border-t border-slate-100">
                      <strong>Dica de modernização:</strong> {asset.modernUpgradeTip}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2">
                  <button
                    type="button"
                    onClick={() => handleApplyInspiration(asset)}
                    className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Usar Este Layout no Estúdio A4</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 px-6 py-6 mt-12">
        <div className="max-w-[1380px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-slate-700" />
            <span className="font-semibold text-slate-800">Pedagogo.ai — Estúdio 1.º Ciclo</span>
            <span aria-hidden="true">·</span>
            <span>Desenho Universal para a Aprendizagem (DUA) & Rigor Editorial A4</span>
          </div>
          <div>
            Otimizado para impressão A4 direta (`Ctrl + P`) e criação de materiais até aos 10 anos.
          </div>
        </div>
      </footer>
    </div>
  );
}
