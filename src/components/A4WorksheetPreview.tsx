/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { WorksheetConfig, AGE_DESIGN_RULES } from '../utils/pedagogicalRules';
import { Scissors, CheckCircle2, HelpCircle, Lightbulb, Eye, Pencil } from 'lucide-react';

interface GeneratedExercise {
  number: number;
  promptText: string;
  visualMechanic: string;
  expectedAnswer: string;
}

interface A4WorksheetPreviewProps {
  config: WorksheetConfig;
  customInfoCapsule?: string;
  customObjective?: string;
  customExercises?: GeneratedExercise[];
  grade1CleanMode?: boolean;
  showTeacherKeyPage?: boolean;
  pack3DuaLevels?: boolean;
}

export const A4WorksheetPreview: React.FC<A4WorksheetPreviewProps> = ({
  config,
  customInfoCapsule,
  customObjective,
  customExercises,
  grade1CleanMode = false,
  showTeacherKeyPage = true,
  pack3DuaLevels = false
}) => {
  const isEco = config.colorMode === 'eco-lineart';
  const rules = AGE_DESIGN_RULES[config.ageBracket];

  // Dynamic font size in CSS pixels mapped from pt (approx 1pt = 1.15px in preview scale)
  const bodyFontSizePx = Math.round(config.fontSizePt * 1.12);

  // Header accent colors based on subject & colorMode
  const headerAccentClass = isEco
    ? 'bg-white text-slate-900 border-2 border-slate-900'
    : config.subject === 'Matemática'
    ? 'bg-amber-600 text-white'
    : config.subject === 'Português'
    ? 'bg-sky-700 text-white'
    : 'bg-emerald-700 text-white';

  const subtleSurfaceClass = isEco
    ? 'bg-white border-2 border-slate-900'
    : config.subject === 'Matemática'
    ? 'bg-amber-50/70 border border-amber-200'
    : config.subject === 'Português'
    ? 'bg-sky-50/70 border border-sky-200'
    : 'bg-emerald-50/70 border border-emerald-200';

  const numberCircleClass = isEco
    ? 'bg-white text-slate-900 border-2 border-slate-900'
    : config.subject === 'Matemática'
    ? 'bg-amber-600 text-white'
    : config.subject === 'Português'
    ? 'bg-sky-700 text-white'
    : 'bg-emerald-700 text-white';

  const objectiveText =
    customObjective ||
    (config.ageBracket === '6-7'
      ? 'AE 1.º Ciclo · Compreende e resolve situações passo a passo com apoio pictórico e manipulação direta.'
      : config.ageBracket === '8-9'
      ? 'AE / PDA 1 · Resolve problemas em contextos reais utilizando representações visuais, cálculo mental e grelha estruturada.'
      : 'AE / PDA 2 · Analisa regularidades, interpreta tabelas de dados e comprova resultados através da operação inversa.');

  const capsuleText =
    customInfoCapsule ||
    (config.archetype === 'editorial'
      ? 'Lembra-te: 1 hora tem 60 minutos e 1 minuto tem 60 segundos. Para converter minutos em segundos, multiplica por 60 (Exemplo: 2 min = 120 s).'
      : config.archetype === 'narrative'
      ? 'Regra da Academia: Conta primeiro os elementos em cada frasco ou estante, anota o algarismo na caixa quadrada e só depois pinta os desenhos!'
      : 'Guia de Montagem: 1. Recorta apenas pela linha tracejada exterior com tesoura · 2. Dobra pelas linhas contínuas interiores · 3. Cola as abas cinzentas.');

  const defaultExercises: GeneratedExercise[] = [
    {
      number: 1,
      promptText:
        config.ageBracket === '6-7'
          ? 'Observa os frascos da loja mágica. Conta os elementos em cada um e escreve a soma total.'
          : 'Observa a hora de partida e de chegada de cada corredor na pista. Quanto tempo durou cada percurso?',
      visualMechanic: config.archetype === 'narrative' ? 'visual-counting' : 'analog-clocks',
      expectedAnswer: config.ageBracket === '6-7' ? '3 + 5 + 4 = 12' : '1 h 25 min (85 min)'
    },
    {
      number: 2,
      promptText:
        config.ageBracket === '6-7'
          ? 'Completa a sequência mágica desenhando os símbolos que faltam nas caixas vazias.'
          : 'Em cada pirâmide numérica, o bloco de cima é a soma dos dois blocos imediatamente abaixo. Completa os valores em falta.',
      visualMechanic: config.archetype === 'narrative' ? 'pattern-matrix' : 'number-pyramid',
      expectedAnswer: '4653 + 4303 = 8956'
    },
    {
      number: 3,
      promptText:
        config.archetype === 'manipulative'
          ? 'Recorta a planificação pelo contorno tracejado. Antes de dobrar e colar, responde: que face ficará oposta à face A?'
          : 'Um jogo desportivo dura 90 minutos e tem 15 minutos de intervalo. Se começou às 16h30, a que horas terminou?',
      visualMechanic: config.archetype === 'manipulative' ? 'cube-net-cutout' : 'word-problem',
      expectedAnswer: '18h15'
    },
    {
      number: 4,
      promptText:
        'Ordena as seguintes durações da mais curta para a mais longa utilizando o sinal < (menor que).',
      visualMechanic: 'ordering-strip',
      expectedAnswer: '1 h 30 min < 100 min < 7 000 s < 2 h'
    },
    {
      number: 5,
      promptText:
        'Desafio Detetive: O Hugo resolveu a conta 4 506 - 1 879 = 2 627. Comprova com a operação inversa (adição) se está correta.',
      visualMechanic: 'inverse-verification',
      expectedAnswer: '2 627 + 1 879 = 4 506 (Correto)'
    },
    {
      number: 6,
      promptText:
        'Completa as equivalências temporais: Quantos anos há em 2 lustros e 1 década?',
      visualMechanic: 'equivalences',
      expectedAnswer: '20 anos'
    }
  ];

  const activeExercises = (customExercises && customExercises.length > 0
    ? customExercises
    : defaultExercises
  ).slice(0, config.itemsPerPage);

  return (
    <div
      id="a4-printable-sheet"
      data-testid="a4-worksheet-preview"
      className="w-full max-w-[794px] min-h-[1060px] mx-auto bg-white text-slate-900 shadow-sm border border-slate-200 rounded-xl p-6 sm:p-10 flex flex-col justify-between transition-all"
      style={{
        lineHeight: config.lineSpacing
      }}
    >
      {/* Top Section */}
      <div className="space-y-5">
        {/* Top Metadata Strip */}
        <div className="flex items-center justify-between text-xs text-slate-500 border-b border-slate-200 pb-2">
          <div className="flex items-center gap-2 font-medium">
            <span className="text-slate-900 font-semibold">{config.subject}</span>
            <span aria-hidden="true">·</span>
            <span>{rules.schoolYears}</span>
            <span aria-hidden="true">·</span>
            <span>
              {config.duaLevel === '1-apoio'
                ? 'Nível 1: Apoio Visual Guiado (DUA)'
                : config.duaLevel === '2-regular'
                ? 'Nível 2: Prática Estruturada (DUA)'
                : 'Nível 3: Desafio & Autonomia (DUA)'}
            </span>
          </div>
          <div className="font-mono text-[11px] text-slate-500 tabular-nums">
            A4 · {config.fontSizePt}pt · {config.colorMode === 'eco-lineart' ? 'Eco P&B' : 'Editorial Cor'}
          </div>
        </div>

        {/* Archetype Header */}
        {config.archetype === 'narrative' ? (
          <div className="border-2 border-slate-900 rounded-xl p-4 text-center relative bg-white">
            <div className="text-xs font-semibold tracking-wider text-slate-600 mb-1">
              MISSÃO NARRATIVA ILUSTRADA · {config.themeTopic.toUpperCase()}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {config.title}
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Observa com atenção, resolve cada etapa e pinta as ilustrações no final.
            </p>
          </div>
        ) : (
          <div className={`rounded-xl p-4 ${headerAccentClass} flex items-center justify-between`}>
            <div>
              <div className="text-xs opacity-90 font-medium">
                Unidade Temática · {config.themeTopic}
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight mt-0.5">
                {config.title}
              </h2>
            </div>
            <div className="hidden sm:flex flex-col items-end text-xs opacity-90 font-mono tabular-nums">
              <span>Ficha A4</span>
              <span>{config.ageBracket} anos</span>
            </div>
          </div>
        )}

        {/* Student Identification Row */}
        <div className="grid grid-cols-12 gap-3 text-xs text-slate-700 pt-1">
          <div className="col-span-7 flex items-center gap-2">
            <span className="font-semibold shrink-0">Nome:</span>
            <div className="w-full border-b border-slate-400 h-5" />
          </div>
          <div className="col-span-2 flex items-center gap-1.5">
            <span className="font-semibold shrink-0">Turma:</span>
            <div className="w-full border-b border-slate-400 h-5" />
          </div>
          <div className="col-span-3 flex items-center gap-1.5">
            <span className="font-semibold shrink-0">Data:</span>
            <div className="w-full border-b border-slate-400 h-5" />
          </div>
        </div>

        {/* Pedagogical Objective Strip */}
        <div className="text-xs text-slate-600 bg-slate-100/80 rounded-lg px-3.5 py-2 border border-slate-200">
          {objectiveText}
        </div>

        {/* Optional Info Capsule (DUA Scaffolding) */}
        {config.includeInfoCapsule && (
          <div
            className={`rounded-xl p-3.5 border-2 border-dashed ${
              isEco ? 'border-slate-800 bg-white' : 'border-amber-400 bg-amber-50/50'
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 mb-1">
              <Lightbulb className="w-4 h-4 shrink-0" />
              <span>Cápsula Informativa (Pista Visual)</span>
            </div>
            <p
              className="text-slate-700"
              style={{ fontSize: `${Math.max(12, bodyFontSizePx - 2)}px` }}
            >
              {capsuleText}
            </p>
          </div>
        )}

        {/* Exercises List */}
        <div className="space-y-5 pt-1">
          {activeExercises.map((ex, idx) => (
            <div
              key={ex.number}
              className={`rounded-xl p-4 ${
                config.archetype === 'narrative'
                  ? 'border-2 border-slate-900 bg-white'
                  : subtleSurfaceClass
              }`}
            >
              {/* Prompt Header with Action Icon */}
              <div className="flex items-start gap-3">
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 tabular-nums ${numberCircleClass}`}
                >
                  {idx + 1}
                </span>
                <div className="flex-1 space-y-3">
                  <div className="flex items-start gap-2">
                    {idx === 0 ? (
                      <Eye className="w-4 h-4 text-slate-500 shrink-0 mt-1" />
                    ) : idx === 1 ? (
                      <Pencil className="w-4 h-4 text-slate-500 shrink-0 mt-1" />
                    ) : (
                      <HelpCircle className="w-4 h-4 text-slate-500 shrink-0 mt-1" />
                    )}
                    <p
                      className="font-semibold text-slate-900"
                      style={{ fontSize: `${bodyFontSizePx}px` }}
                    >
                      {ex.promptText}
                    </p>
                  </div>

                  {/* Interactive / Visual Component per Exercise Index */}
                  {idx === 0 && config.archetype === 'editorial' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                      <div className="flex items-center justify-center gap-4 bg-white p-3 rounded-lg border border-slate-200">
                        {/* Clean SVG Analog Clock 1 */}
                        <div className="text-center">
                          <span className="text-[11px] font-semibold text-slate-500 block mb-1">
                            Partida (4:40)
                          </span>
                          <svg className="w-16 h-16 mx-auto" viewBox="0 0 100 100">
                            <circle
                              cx="50"
                              cy="50"
                              r="44"
                              fill="white"
                              stroke="#0f172a"
                              strokeWidth="4"
                            />
                            <line x1="50" y1="50" x2="32" y2="65" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
                            <line x1="50" y1="50" x2="22" y2="68" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
                            <circle cx="50" cy="50" r="3.5" fill="#0f172a" />
                          </svg>
                        </div>
                        <span className="text-slate-400 font-bold">→</span>
                        {/* Clean SVG Analog Clock 2 */}
                        <div className="text-center">
                          <span className="text-[11px] font-semibold text-slate-500 block mb-1">
                            Chegada (6:05)
                          </span>
                          <svg className="w-16 h-16 mx-auto" viewBox="0 0 100 100">
                            <circle
                              cx="50"
                              cy="50"
                              r="44"
                              fill="white"
                              stroke="#0f172a"
                              strokeWidth="4"
                            />
                            <line x1="50" y1="50" x2="50" y2="76" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
                            <line x1="50" y1="50" x2="64" y2="20" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
                            <circle cx="50" cy="50" r="3.5" fill="#0f172a" />
                          </svg>
                        </div>
                      </div>

                      <div className="flex flex-col justify-center gap-2 bg-white p-3 rounded-lg border border-slate-200 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-slate-700">Durou:</span>
                          <div className="w-14 h-7 border-2 border-slate-300 rounded-md bg-slate-50" />
                          <span className="font-semibold">h</span>
                          <div className="w-14 h-7 border-2 border-slate-300 rounded-md bg-slate-50" />
                          <span className="font-semibold">min</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-slate-700">Só em minutos:</span>
                          <div className="w-20 h-7 border-2 border-slate-300 rounded-md bg-slate-50" />
                          <span className="font-semibold">min</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {idx === 0 && config.archetype === 'narrative' && (
                    <div className="grid grid-cols-3 gap-3 pt-1">
                      {[
                        { count: 3, label: 'Poções Azuis' },
                        { count: 5, label: 'Estrelas Mágicas' },
                        { count: 4, label: 'Moedas de Ouro' }
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="border-2 border-slate-900 rounded-lg p-2.5 text-center bg-white flex flex-col items-center justify-between"
                        >
                          <div className="flex flex-wrap justify-center gap-1.5 my-1">
                            {Array.from({ length: item.count }).map((_, i) => (
                              <span
                                key={i}
                                className="inline-block w-5 h-5 rounded-full border-2 border-slate-900 bg-amber-100"
                              />
                            ))}
                          </div>
                          <span className="text-[11px] font-bold text-slate-800">{item.label}</span>
                          <div className="mt-1.5 w-12 h-8 border-2 border-slate-900 rounded bg-slate-50 flex items-center justify-center font-mono text-xs text-slate-400">
                            {config.duaLevel === '1-apoio' ? item.count : ''}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {idx === 1 && (
                    <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-3 rounded-lg border border-slate-200">
                      {/* Number Pyramid / Sequence */}
                      <div className="flex flex-col items-center gap-1.5 mx-auto">
                        <div className="w-20 h-8 border-2 border-slate-800 rounded-md flex items-center justify-center font-mono font-bold text-sm tabular-nums bg-amber-50">
                          8 956
                        </div>
                        <div className="flex gap-2">
                          <div className="w-20 h-8 border-2 border-dashed border-slate-400 rounded-md flex items-center justify-center font-mono text-xs text-slate-400 tabular-nums">
                            {config.duaLevel === '1-apoio' ? '4 303' : '?'}
                          </div>
                          <div className="w-20 h-8 border-2 border-slate-800 rounded-md flex items-center justify-center font-mono font-bold text-sm tabular-nums bg-amber-50">
                            4 653
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <div className="w-20 h-8 border-2 border-slate-800 rounded-md flex items-center justify-center font-mono font-bold text-sm tabular-nums">
                            2 105
                          </div>
                          <div className="w-20 h-8 border-2 border-dashed border-slate-400 rounded-md flex items-center justify-center font-mono text-xs text-slate-400 tabular-nums">
                            {config.duaLevel === '1-apoio' ? '2 198' : '?'}
                          </div>
                          <div className="w-20 h-8 border-2 border-slate-800 rounded-md flex items-center justify-center font-mono font-bold text-sm tabular-nums">
                            2 455
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Scratch Grid for Math / Problem Solving (DUA Support) */}
                  {config.includeScratchGrid && (
                    <div
                      className="w-full h-16 rounded-lg border border-slate-300 bg-white"
                      style={{
                        backgroundImage:
                          'linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)',
                        backgroundSize: '18px 18px'
                      }}
                      title="Espaço quadriculado para cálculos e rascunho"
                    />
                  )}

                  {/* Explicit Answer Box with Unit (calibrated to >=12mm height in .grade-1-clean) */}
                  <div className="flex items-center justify-end gap-2 pt-1">
                    <span className="text-xs font-semibold text-slate-700">Resposta:</span>
                    <div
                      className={`w-48 ${
                        grade1CleanMode ? 'h-11 border-slate-900' : 'h-8 border-slate-400'
                      } border-2 rounded-lg bg-white px-2.5 flex items-center justify-between`}
                    >
                      <span className="text-xs font-mono text-slate-400">
                        {config.duaLevel === '1-apoio' ? ex.expectedAnswer : ''}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Grade 1 Clean Mode: P&B-Safe SVG Primitives Strip (Moldura do 10, MAB, Caixas de Elkonin, Reta Numérica) */}
        {grade1CleanMode && (
          <div className="border-2 border-slate-900 rounded-xl p-4 bg-white space-y-3 break-inside-avoid">
            <div className="flex items-center justify-between text-xs font-bold text-slate-900 border-b border-slate-200 pb-2">
              <span>PRIMITIVOS SVG P&B-SAFE (.grade-1-clean · 45% Espaço Branco · Zero Mancha em Fotocopiadora)</span>
              <span className="font-mono text-[11px] text-slate-600">stroke: #0F172A · 1.75pt</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              {/* 1. Moldura do 10 (Ten Frame) */}
              <div className="border border-slate-300 rounded-lg p-2.5 text-center space-y-1.5">
                <div className="text-[11px] font-bold text-slate-800">Moldura do 10 (&lt;TenFrame /&gt;)</div>
                <svg className="w-full h-14 mx-auto" viewBox="0 0 200 80">
                  <rect x="10" y="8" width="180" height="64" fill="white" stroke="#0f172a" strokeWidth="2.5" />
                  <line x1="10" y1="40" x2="190" y2="40" stroke="#0f172a" strokeWidth="2" />
                  {[46, 82, 118, 154].map((x) => (
                    <line key={x} x1={x} y1="8" x2={x} y2="72" stroke="#0f172a" strokeWidth="2" />
                  ))}
                  {[28, 64, 100, 136, 172].map((cx) => (
                    <circle key={`top-${cx}`} cx={cx} cy="24" r="9" fill="#0f172a" />
                  ))}
                  {[28, 64].map((cx) => (
                    <circle key={`bot-${cx}`} cx={cx} cy="56" r="9" fill="white" stroke="#0f172a" strokeWidth="2.5" />
                  ))}
                </svg>
                <div className="text-[10px] font-mono text-slate-600">5 + 2 = 7 (faltam 3 para 10)</div>
              </div>

              {/* 2. Material Multibásico MAB */}
              <div className="border border-slate-300 rounded-lg p-2.5 text-center space-y-1.5">
                <div className="text-[11px] font-bold text-slate-800">Blocos MAB (&lt;MabBlocks /&gt;)</div>
                <svg className="w-full h-14 mx-auto" viewBox="0 0 200 80">
                  {/* Centena (Placa 100) */}
                  <rect x="14" y="12" width="52" height="52" fill="white" stroke="#0f172a" strokeWidth="2.5" />
                  <line x1="31" y1="12" x2="31" y2="64" stroke="#0f172a" strokeWidth="1.2" />
                  <line x1="48" y1="12" x2="48" y2="64" stroke="#0f172a" strokeWidth="1.2" />
                  <line x1="14" y1="29" x2="66" y2="29" stroke="#0f172a" strokeWidth="1.2" />
                  <line x1="14" y1="46" x2="66" y2="46" stroke="#0f172a" strokeWidth="1.2" />
                  {/* Dezenas (2 Barras) */}
                  <rect x="82" y="12" width="14" height="52" fill="white" stroke="#0f172a" strokeWidth="2.5" />
                  <rect x="102" y="12" width="14" height="52" fill="white" stroke="#0f172a" strokeWidth="2.5" />
                  {/* Unidades (3 Cubos) */}
                  <rect x="132" y="50" width="14" height="14" fill="white" stroke="#0f172a" strokeWidth="2.5" />
                  <rect x="152" y="50" width="14" height="14" fill="white" stroke="#0f172a" strokeWidth="2.5" />
                  <rect x="172" y="50" width="14" height="14" fill="white" stroke="#0f172a" strokeWidth="2.5" />
                </svg>
                <div className="text-[10px] font-mono text-slate-600">1C + 2D + 3U = 123</div>
              </div>

              {/* 3. Caixas de Elkonin + Reta */}
              <div className="border border-slate-300 rounded-lg p-2.5 text-center space-y-1.5">
                <div className="text-[11px] font-bold text-slate-800">Caixas de Elkonin (&lt;ElkoninBoxes /&gt;)</div>
                <svg className="w-full h-14 mx-auto" viewBox="0 0 200 80">
                  {[16, 58, 100, 142].map((x, i) => (
                    <g key={x}>
                      <rect x={x} y="12" width="38" height="36" fill="white" stroke="#0f172a" strokeWidth="2.5" />
                      <circle cx={x + 19} cy="62" r="6" fill={i % 2 === 0 ? '#0f172a' : 'white'} stroke="#0f172a" strokeWidth="2" />
                    </g>
                  ))}
                </svg>
                <div className="text-[10px] font-mono text-slate-600">Segmentação Fonémica / Silábica</div>
              </div>
            </div>
          </div>
        )}

        {/* Optional Cut & Fold Manipulative Zone */}
        {(config.includeCutFoldGuides || config.archetype === 'manipulative') && (
          <div className="border-2 border-dashed border-slate-700 rounded-xl p-4 bg-slate-50/60 relative break-inside-avoid">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-3">
              <span className="flex items-center gap-1.5">
                <Scissors className="w-4 h-4" />
                ZONA DE RECORTE E MONTAGEM 3D / CARTÕES MANIPULÁVEIS
              </span>
              <span className="font-mono text-[11px] text-slate-500">
                Recorta pelo tracejado · Dobra pelo traço contínuo
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2.5 text-center font-mono text-xs">
              {[
                { pair: 'Quinzena', match: '15 dias' },
                { pair: 'Bimestre', match: '2 meses' },
                { pair: 'Semestre', match: '6 meses' },
                { pair: 'Lustro', match: '5 anos' }
              ].map((card) => (
                <React.Fragment key={card.pair}>
                  <div className="border-2 border-slate-800 rounded-lg py-2 px-1 bg-white font-bold text-slate-900">
                    {card.pair}
                  </div>
                  <div className="border-2 border-dashed border-slate-600 rounded-lg py-2 px-1 bg-amber-50/60 font-semibold text-slate-800">
                    {card.match}
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Metacognitive Rubric & Page Number */}
      <div className="pt-6 mt-6 border-t border-slate-200 space-y-3">
        {config.includeSelfRubric && (
          <div className="rounded-lg border border-slate-300 overflow-hidden text-xs">
            <div
              className={`grid grid-cols-12 px-3 py-1.5 font-semibold ${
                isEco ? 'bg-slate-100 text-slate-900 border-b border-slate-300' : 'bg-slate-800 text-white'
              }`}
            >
              <div className="col-span-7">Processo de Desenvolvimento da Aprendizagem (Autoavaliação)</div>
              <div className="col-span-2 text-center">Consegui só</div>
              <div className="col-span-2 text-center">Com ajuda</div>
              <div className="col-span-1 text-center">Dúvida</div>
            </div>
            <div className="grid grid-cols-12 px-3 py-2 bg-white items-center text-slate-700">
              <div className="col-span-7 pr-2">
                Compreendi os enunciados, utilizei a grelha de cálculo e verifiquei as unidades de medida.
              </div>
              <div className="col-span-2 flex justify-center">
                <span className="w-4 h-4 rounded-full border-2 border-slate-400 inline-block" />
              </div>
              <div className="col-span-2 flex justify-center">
                <span className="w-4 h-4 rounded-full border-2 border-slate-400 inline-block" />
              </div>
              <div className="col-span-1 flex justify-center">
                <span className="w-4 h-4 rounded-full border-2 border-slate-400 inline-block" />
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between text-[11px] text-slate-500">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Design validado para 1.º Ciclo ({rules.schoolYears}) · {grade1CleanMode ? 'Modo .grade-1-clean ativo' : 'Pedagogo.ai'}
          </span>
          <span className="font-mono font-bold text-slate-700 tabular-nums">
            Pág. 1 / {(pack3DuaLevels ? 3 : 1) + (showTeacherKeyPage ? 1 : 0)} (Aluno)
          </span>
        </div>
      </div>

      {/* PACK TURMA INCLUSIVA: PÁGINAS 2 E 3 (DIFERENCIAÇÃO DUA NÍVEIS ADICIONAIS) */}
      {pack3DuaLevels && (
        <div
          data-testid="dua-pack-extra-pages"
          className="mt-8 pt-6 border-t-2 border-dashed border-sky-400 space-y-4 break-before-page"
        >
          <div className="bg-sky-900 text-white rounded-xl px-4 py-3 flex items-center justify-between">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-sky-200">
                PACK TURMA INCLUSIVA (3 NÍVEIS DUA SIMULTÂNEOS · break-before: page)
              </div>
              <h3 className="text-base font-bold">
                Folhas Diferenciadas Geradas Automaticamente (Nível 1, Nível 2 e Nível 3)
              </h3>
            </div>
            <span className="font-mono text-xs bg-sky-800 px-2.5 py-1 rounded border border-sky-700 tabular-nums">
              Págs. 1–3 (Alunos)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 rounded-xl border-2 border-slate-900 bg-white space-y-1.5">
              <div className="font-mono text-[11px] font-bold text-emerald-700">
                FOLHA 1 · NÍVEL 1 DUA (APOIO)
              </div>
              <div className="font-bold text-slate-900">Andaime Visual &amp; Pistas Preenchidas</div>
              <p className="text-slate-600 leading-relaxed">
                Primeira caixa pré-resolvida ({activeExercises[0]?.expectedAnswer}), Moldura do 10
                visível e enunciados decompostos passo a passo.
              </p>
            </div>
            <div className="p-3.5 rounded-xl border-2 border-slate-900 bg-white space-y-1.5">
              <div className="font-mono text-[11px] font-bold text-sky-700">
                FOLHA 2 · NÍVEL 2 DUA (REGULAR)
              </div>
              <div className="font-bold text-slate-900">Prática Estruturada com Grelha 5mm</div>
              <p className="text-slate-600 leading-relaxed">
                Cápsula informativa no topo, caixas vazias calibradas e grelha quadriculada de 5mm
                para organização autónoma do algoritmo.
              </p>
            </div>
            <div className="p-3.5 rounded-xl border-2 border-slate-900 bg-white space-y-1.5">
              <div className="font-mono text-[11px] font-bold text-amber-700">
                FOLHA 3 · NÍVEL 3 DUA (DESAFIO)
              </div>
              <div className="font-bold text-slate-900">Autonomia &amp; Operação Inversa</div>
              <p className="text-slate-600 leading-relaxed">
                Exige comprovação obrigatória pela operação inversa e deteção de erro (&ldquo;Desafio
                Detetive&rdquo;) sem pistas intermédias.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* PAGE 2 (OR 4): FOLHA DO PROFESSOR / CHAVE DE CORREÇÃO & CRITÉRIOS DUA */}
      {showTeacherKeyPage && (
        <div
          data-testid="teacher-key-page-2"
          className="mt-8 pt-6 border-t-2 border-dashed border-slate-400 space-y-4 break-before-page"
        >
          <div className="flex items-center justify-between bg-slate-900 text-white rounded-xl px-4 py-3">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-300">
                PÁGINA {(pack3DuaLevels ? 3 : 1) + 1} · RESERVADO AO DOCENTE (break-before: page)
              </div>
              <h3 className="text-base font-bold">
                Chave de Correção, Cotações & Critérios de Diferenciação DUA
              </h3>
            </div>
            <span className="font-mono text-xs bg-slate-800 px-2.5 py-1 rounded border border-slate-700 tabular-nums">
              Pág. {(pack3DuaLevels ? 3 : 1) + 1} / {(pack3DuaLevels ? 3 : 1) + 1} (Professor)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <div className="font-bold text-slate-900">Aprendizagens Essenciais (AE)</div>
              <p className="text-slate-600 mt-0.5">{objectiveText}</p>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <div className="font-bold text-slate-900">Adaptação DUA Aplicada</div>
              <p className="text-slate-600 mt-0.5">
                {config.duaLevel === '1-apoio'
                  ? 'Nível 1 (Apoio): Pistas pré-preenchidas, dupla codificação pictórica e decomposição passo a passo.'
                  : config.duaLevel === '2-regular'
                  ? 'Nível 2 (Regular): Prática estruturada com cápsula informativa e grelha de cálculo 5mm.'
                  : 'Nível 3 (Desafio): Problemas multi-etapa e verificação obrigatória pela operação inversa.'}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <div className="font-bold text-slate-900">Contrato de Impressão</div>
              <p className="text-slate-600 mt-0.5 font-mono text-[11px]">
                {config.colorMode === 'eco-lineart' ? 'Eco-Print P&B (#0F172A)' : 'Editorial Cor'} ·{' '}
                {grade1CleanMode ? '.grade-1-clean (45% branco)' : `${config.fontSizePt}pt`}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-300 overflow-hidden text-xs">
            <div className="grid grid-cols-12 bg-slate-100 border-b border-slate-300 px-3 py-2 font-bold text-slate-900">
              <div className="col-span-2">Item</div>
              <div className="col-span-4">Solução / Chave Exata</div>
              <div className="col-span-4">Critério & Erro Frequente a Vigiar</div>
              <div className="col-span-2 text-right">Cotação</div>
            </div>
            <div className="divide-y divide-slate-200 bg-white">
              {activeExercises.map((ex, idx) => (
                <div key={ex.number} className="grid grid-cols-12 px-3 py-2.5 items-center">
                  <div className="col-span-2 font-mono font-bold text-slate-900">
                    Exercício {idx + 1}
                  </div>
                  <div className="col-span-4 font-mono font-semibold text-emerald-800">
                    {ex.expectedAnswer}
                  </div>
                  <div className="col-span-4 text-slate-600 pr-2">
                    Valorizar o registo na grelha 5mm; verificar transporte de unidades/dezenas.
                  </div>
                  <div className="col-span-2 text-right font-mono font-bold text-slate-800 tabular-nums">
                    {Math.round(100 / activeExercises.length)} pts
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
