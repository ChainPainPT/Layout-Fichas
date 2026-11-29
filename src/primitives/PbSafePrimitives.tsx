/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Copy, Check, Code2, FileCode, Eye } from 'lucide-react';

export interface PbSafePrimitiveSpec {
  id:
    | 'ten-frame'
    | 'mab-blocks'
    | 'elkonin-boxes'
    | 'number-line-jumps'
    | 'fraction-bar'
    | 'analog-clock'
    | 'stem-leaf'
    | 'cube-net-3d';
  name: string;
  componentName: string;
  subject: 'Matemática' | 'Português';
  recommendedAge: '6-7' | '8-9' | '9-10';
  pedagogicalPurpose: string;
  photocopyRule: string;
  reactUsageSnippet: string;
  rawSvgCode: string;
}

export const PB_SAFE_PRIMITIVES_CATALOG: PbSafePrimitiveSpec[] = [
  {
    id: 'ten-frame',
    name: '01. Moldura do 10 (Subitização & Amigos do 10)',
    componentName: '<TenFrameSvg filled={7}highlightAddend={2} />',
    subject: 'Matemática',
    recommendedAge: '6-7',
    pedagogicalPurpose:
      'Ancora visualmente o sentido de número até 10, decomposição (5 + 2 = 7) e quanto falta para 10 (10 - 7 = 3) sem contagem um a um.',
    photocopyRule:
      'Usa círculos sólidos #0F172A para a 1.ª parcela e círculos vazados (fill="white" stroke="#0F172A" strokeWidth="2.5") para a 2.ª parcela.',
    reactUsageSnippet: `<TenFrameSvg filled={5} secondaryFilled={2} />`,
    rawSvgCode: `<svg viewBox="0 0 220 88" width="220" height="88" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="200" height="72" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
  <line x1="10" y1="44" x2="210" y2="44" stroke="#0f172a" stroke-width="2"/>
  <line x1="50" y1="8" x2="50" y2="80" stroke="#0f172a" stroke-width="2"/>
  <line x1="90" y1="8" x2="90" y2="80" stroke="#0f172a" stroke-width="2"/>
  <line x1="130" y1="8" x2="130" y2="80" stroke="#0f172a" stroke-width="2"/>
  <line x1="170" y1="8" x2="170" y2="80" stroke="#0f172a" stroke-width="2"/>
  <circle cx="30" cy="26" r="10" fill="#0f172a"/>
  <circle cx="70" cy="26" r="10" fill="#0f172a"/>
  <circle cx="110" cy="26" r="10" fill="#0f172a"/>
  <circle cx="150" cy="26" r="10" fill="#0f172a"/>
  <circle cx="190" cy="26" r="10" fill="#0f172a"/>
  <circle cx="30" cy="62" r="10" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
  <circle cx="70" cy="62" r="10" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
</svg>`
  },
  {
    id: 'mab-blocks',
    name: '02. Material Multibásico MAB (Centenas, Dezenas, Unidades)',
    componentName: '<MabBlocksSvg hundreds={1} tens={3} units={4} />',
    subject: 'Matemática',
    recommendedAge: '6-7',
    pedagogicalPurpose:
      'Representa o sistema de numeração decimal posicional (1C + 3D + 4U = 134) com distinção geométrica imediata entre placa, barra e cubo.',
    photocopyRule:
      'Zero sombreados 3D cinzentos: usa grelha interior de 1.2pt na placa das centenas e traço exterior de 2.5pt.',
    reactUsageSnippet: `<MabBlocksSvg hundreds={1} tens={3} units={4} />`,
    rawSvgCode: `<svg viewBox="0 0 220 88" width="220" height="88" xmlns="http://www.w3.org/2000/svg">
  <!-- Centena (Placa) -->
  <rect x="12" y="14" width="56" height="56" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
  <line x1="30" y1="14" x2="30" y2="70" stroke="#0f172a" stroke-width="1.2"/>
  <line x1="49" y1="14" x2="49" y2="70" stroke="#0f172a" stroke-width="1.2"/>
  <line x1="12" y1="32" x2="68" y2="32" stroke="#0f172a" stroke-width="1.2"/>
  <line x1="12" y1="51" x2="68" y2="51" stroke="#0f172a" stroke-width="1.2"/>
  <!-- Dezenas (3 Barras) -->
  <rect x="82" y="14" width="14" height="56" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
  <rect x="102" y="14" width="14" height="56" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
  <rect x="122" y="14" width="14" height="56" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
  <!-- Unidades (4 Cubos) -->
  <rect x="150" y="54" width="14" height="16" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
  <rect x="170" y="54" width="14" height="16" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
  <rect x="150" y="32" width="14" height="16" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
  <rect x="170" y="32" width="14" height="16" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
</svg>`
  },
  {
    id: 'elkonin-boxes',
    name: '03. Caixas de Elkonin (Consciência Fonémica & Silábica)',
    componentName: '<ElkoninBoxesSvg syllables={["CA", "__", "LO"]} />',
    subject: 'Português',
    recommendedAge: '6-7',
    pedagogicalPurpose:
      'Segmenta palavras em sílabas ou fonemas individuais com marcadores circulares inferiores para batimento silábico.',
    photocopyRule:
      'A sílaba oculta usa borda tracejada (stroke-dasharray="5,4") para sinalizar visualmente a lacuna a preencher pela criança.',
    reactUsageSnippet: `<ElkoninBoxesSvg syllables={["CA", "", "LO"]} activeIndex={1} />`,
    rawSvgCode: `<svg viewBox="0 0 220 88" width="220" height="88" xmlns="http://www.w3.org/2000/svg">
  <rect x="16" y="12" width="54" height="40" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
  <text x="43" y="38" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="18" fill="#0f172a">CA</text>
  <circle cx="43" cy="68" r="7" fill="#0f172a"/>
  <rect x="82" y="12" width="54" height="40" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" stroke-dasharray="5,4"/>
  <circle cx="109" cy="68" r="7" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
  <rect x="148" y="12" width="54" height="40" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
  <text x="175" y="38" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="18" fill="#0f172a">LO</text>
  <circle cx="175" cy="68" r="7" fill="#0f172a"/>
</svg>`
  },
  {
    id: 'number-line-jumps',
    name: '04. Reta Numérica com Arcos de Salto',
    componentName: '<NumberLineJumpSvg start={0} end={10} jumpFrom={3} jumpTo={8} />',
    subject: 'Matemática',
    recommendedAge: '6-7',
    pedagogicalPurpose:
      'Modela a adição e subtração como deslocamento espacial (+5) sobre uma reta graduada.',
    photocopyRule:
      'Arco superior em traço tracejado com seta vetorial nítida e rótulo "+5" centrado acima do arco.',
    reactUsageSnippet: `<NumberLineJumpSvg start={0} end={10} jumpFrom={3} jumpTo={8} />`,
    rawSvgCode: `<svg viewBox="0 0 220 88" width="220" height="88" xmlns="http://www.w3.org/2000/svg">
  <line x1="16" y1="56" x2="204" y2="56" stroke="#0f172a" stroke-width="2.5"/>
  <line x1="20" y1="49" x2="20" y2="63" stroke="#0f172a" stroke-width="2"/>
  <line x1="65" y1="49" x2="65" y2="63" stroke="#0f172a" stroke-width="2.5"/>
  <line x1="110" y1="49" x2="110" y2="63" stroke="#0f172a" stroke-width="2"/>
  <line x1="155" y1="49" x2="155" y2="63" stroke="#0f172a" stroke-width="2.5"/>
  <line x1="200" y1="49" x2="200" y2="63" stroke="#0f172a" stroke-width="2"/>
  <path d="M 65 46 Q 110 10 155 46" fill="none" stroke="#0f172a" stroke-width="2" stroke-dasharray="4,3"/>
  <text x="110" y="22" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="12" fill="#0f172a">+5</text>
  <text x="20" y="78" text-anchor="middle" font-family="monospace" font-size="11" fill="#0f172a">0</text>
  <text x="65" y="78" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="12" fill="#0f172a">3</text>
  <text x="155" y="78" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="12" fill="#0f172a">8</text>
  <text x="200" y="78" text-anchor="middle" font-family="monospace" font-size="11" fill="#0f172a">10</text>
</svg>`
  },
  {
    id: 'fraction-bar',
    name: '05. Barra e Disco de Frações com Trama Hachurada',
    componentName: '<FractionBarSvg numerator={3} denominator={4} />',
    subject: 'Matemática',
    recommendedAge: '8-9',
    pedagogicalPurpose:
      'Representa partes de um todo (3/4) permitindo comparação visual de frações equivalentes.',
    photocopyRule:
      'Substitui preenchimentos cinzentos por linhas diagonais (hachura vetorial), nunca escurecendo na fotocópia.',
    reactUsageSnippet: `<FractionBarSvg numerator={3} denominator={4} />`,
    rawSvgCode: `<svg viewBox="0 0 220 88" width="220" height="88" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="hatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="8" stroke="#0f172a" stroke-width="2"/>
    </pattern>
  </defs>
  <rect x="14" y="24" width="144" height="36" fill="url(#hatch)" stroke="#0f172a" stroke-width="2.5"/>
  <rect x="158" y="24" width="48" height="36" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
  <line x1="62" y1="24" x2="62" y2="60" stroke="#0f172a" stroke-width="2"/>
  <line x1="110" y1="24" x2="110" y2="60" stroke="#0f172a" stroke-width="2"/>
  <text x="110" y="78" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="12" fill="#0f172a">3 / 4 (Hachura P&amp;B-Safe)</text>
</svg>`
  },
  {
    id: 'analog-clock',
    name: '06. Relógio Analógico Vetorial (Partida & Chegada)',
    componentName: '<AnalogClockSvg hours={4} minutes={40} />',
    subject: 'Matemática',
    recommendedAge: '8-9',
    pedagogicalPurpose:
      'Leitura de horas, quartos de hora e cálculo de durações no sistema sexagesimal.',
    photocopyRule:
      'Ponteiro das horas mais curto e largo (4pt); ponteiro dos minutos mais longo e fino (2.5pt) com marcas de 12 horas.',
    reactUsageSnippet: `<AnalogClockSvg hours={4} minutes={40} />`,
    rawSvgCode: `<svg viewBox="0 0 220 88" width="220" height="88" xmlns="http://www.w3.org/2000/svg">
  <circle cx="70" cy="44" r="34" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
  <line x1="70" y1="44" x2="54" y2="56" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>
  <line x1="70" y1="44" x2="46" y2="58" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>
  <circle cx="70" cy="44" r="3" fill="#0f172a"/>
  <text x="155" y="42" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="14" fill="#0f172a">04:40</text>
  <text x="155" y="60" text-anchor="middle" font-family="monospace" font-size="11" fill="#0f172a">+85 min = 06:05</text>
</svg>`
  },
  {
    id: 'stem-leaf',
    name: '07. Diagrama de Caule-e-Folhas (OTD 4.º Ano)',
    componentName: '<StemAndLeafSvg stems={[{stem: 1, leaves: [2, 5, 8]}, {stem: 2, leaves: [0, 4]}]} />',
    subject: 'Matemática',
    recommendedAge: '9-10',
    pedagogicalPurpose:
      'Organização e Tratamento de Dados (OTD - 3.º e 4.º Ano): leitura de moda, mínimo, máximo e amplitude.',
    photocopyRule:
      'Usa alinhamento numérico tabular (font-mono) e linha vertical dupla a separar dezenas (Caule) de unidades (Folhas).',
    reactUsageSnippet: `<StemAndLeafSvg stems={[{ stem: 1, leaves: [2, 5, 8] }, { stem: 2, leaves: [0, 4] }]} />`,
    rawSvgCode: `<svg viewBox="0 0 220 88" width="220" height="88" xmlns="http://www.w3.org/2000/svg">
  <line x1="78" y1="10" x2="78" y2="78" stroke="#0f172a" stroke-width="2.5"/>
  <line x1="24" y1="28" x2="196" y2="28" stroke="#0f172a" stroke-width="2"/>
  <text x="50" y="22" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="12" fill="#0f172a">Caule</text>
  <text x="135" y="22" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="12" fill="#0f172a">Folhas</text>
  <text x="50" y="48" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="14" fill="#0f172a">1</text>
  <text x="95" y="48" font-family="monospace" font-size="14" fill="#0f172a">2   5   5   8</text>
  <text x="50" y="70" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="14" fill="#0f172a">2</text>
  <text x="95" y="70" font-family="monospace" font-size="14" fill="#0f172a">0   4   7</text>
</svg>`
  },
  {
    id: 'cube-net-3d',
    name: '08. Planificação 3D do Cubo (Corte vs. Dobragem)',
    componentName: '<CubeNet3DSvg labels={["A","B","C","D","E","F"]} />',
    subject: 'Matemática',
    recommendedAge: '9-10',
    pedagogicalPurpose:
      'Visualização espacial, identificação de faces opostas num sólido fechado e construção física por recorte.',
    photocopyRule:
      'Contorno exterior em tracejado (corte de tesoura) e arestas internas em linha contínua (dobragem/vinco).',
    reactUsageSnippet: `<CubeNet3DSvg labels={["A", "B", "C", "D", "E", "F"]} showGlueTabs />`,
    rawSvgCode: `<svg viewBox="0 0 220 88" width="220" height="88" xmlns="http://www.w3.org/2000/svg">
  <rect x="78" y="6" width="24" height="24" fill="#ffffff" stroke="#0f172a" stroke-width="2" stroke-dasharray="3,2"/>
  <rect x="54" y="30" width="24" height="24" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
  <rect x="78" y="30" width="24" height="24" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
  <rect x="102" y="30" width="24" height="24" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
  <rect x="126" y="30" width="24" height="24" fill="#ffffff" stroke="#0f172a" stroke-width="2" stroke-dasharray="3,2"/>
  <rect x="78" y="54" width="24" height="24" fill="#ffffff" stroke="#0f172a" stroke-width="2" stroke-dasharray="3,2"/>
  <text x="90" y="46" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="12" fill="#0f172a">A</text>
  <text x="138" y="46" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="12" fill="#0f172a">C</text>
</svg>`
  }
];

export const PbSafePrimitivesGallery: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (content: string, key: string) => {
    navigator.clipboard.writeText(content);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <section
      id="galeria-primitivos-svg"
      className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1">
          <div className="text-xs font-medium text-sky-800">
            Biblioteca de Componentes Vetoriais · Zero Mancha nas Fotocopiadoras Escolares
          </div>
          <h2 className="text-2xl font-bold text-slate-900 font-display">
            Catálogo Copiável de Primitivos SVG P&amp;B-Safe (src/primitives/)
          </h2>
          <p className="text-xs text-slate-600 max-w-3xl">
            Cada primitivo abaixo foi desenhado com traço vetorial puro (<code>#0F172A</code> sobre{' '}
            <code>#FFFFFF</code>) e tramas hachuradas em vez de manchas cinzentas. Podes copiar o{' '}
            <strong>código SVG puro</strong> para colar numa ficha HTML ou o{' '}
            <strong>componente React TSX</strong> para a tua App de Professores.
          </p>
        </div>
        <div className="text-xs font-mono text-slate-500 shrink-0">
          Licença: CC-BY-4.0 / MIT · 8 Primitivos Base
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {PB_SAFE_PRIMITIVES_CATALOG.map((prim) => (
          <article
            key={prim.id}
            className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span className="font-semibold text-slate-800">{prim.subject}</span>
                <span className="font-mono">{prim.recommendedAge} anos</span>
              </div>

              <h3 className="text-sm font-bold text-slate-900 font-display leading-snug">
                {prim.name}
              </h3>

              {/* Live SVG Render Box */}
              <div
                className="bg-white border-2 border-slate-900 rounded-lg p-2 flex items-center justify-center h-24 overflow-hidden"
                dangerouslySetInnerHTML={{ __html: prim.rawSvgCode }}
              />

              <p className="text-xs text-slate-600 leading-relaxed">{prim.pedagogicalPurpose}</p>

              <div className="p-2.5 rounded-lg bg-white border border-slate-200 text-[11px] text-slate-600">
                <strong className="text-slate-900 block">Regra Fotocopiadora:</strong>
                {prim.photocopyRule}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-200">
              <div className="text-[10px] font-mono text-slate-700 bg-white px-2 py-1 rounded border border-slate-200 truncate">
                {prim.reactUsageSnippet}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(prim.rawSvgCode, `svg-${prim.id}`)}
                  className="py-1.5 px-2.5 text-[11px] font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                  {copiedKey === `svg-${prim.id}` ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-700" />
                      <span>Copiado!</span>
                    </>
                  ) : (
                    <>
                      <FileCode className="w-3 h-3" />
                      <span>Copiar SVG</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(prim.reactUsageSnippet, `tsx-${prim.id}`)}
                  className="py-1.5 px-2.5 text-[11px] font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                  {copiedKey === `tsx-${prim.id}` ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span>Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Code2 className="w-3 h-3" />
                      <span>Copiar TSX</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
