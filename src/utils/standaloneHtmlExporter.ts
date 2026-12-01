/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AGE_DESIGN_RULES, DuaLevel, WorksheetConfig } from './pedagogicalRules';

export interface StandaloneExerciseItem {
  number: number;
  promptText: string;
  visualMechanic: string;
  expectedAnswer: string;
}

export interface StandaloneHtmlExportOptions {
  config: WorksheetConfig;
  grade1CleanMode: boolean;
  showTeacherKeyPage: boolean;
  pack3DuaLevels: boolean;
  infoCapsuleText: string;
  objectiveText: string;
  exercises: StandaloneExerciseItem[];
  schoolName?: string;
  schoolPeriod?: string;
  useOfficialSchoolHeader?: boolean;
}

export function getCurrentPortugueseSchoolPeriod(now: Date = new Date()): string {
  const m = now.getMonth();
  if (m >= 8) return '1.º Período';
  if (m <= 2) return '2.º Período';
  return '3.º Período';
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getDuaBadgeLabel(level: DuaLevel): string {
  if (level === '1-apoio') return 'Nível 1 DUA · Apoio Visual Guiado';
  if (level === '2-regular') return 'Nível 2 DUA · Prática Regular Estruturada';
  return 'Nível 3 DUA · Desafio & Autonomia';
}

export function generateStandaloneWorksheetHtml(options: StandaloneHtmlExportOptions): string {
  const {
    config,
    grade1CleanMode,
    showTeacherKeyPage,
    pack3DuaLevels,
    infoCapsuleText,
    objectiveText,
    exercises,
    schoolName = 'EB da Lejana · Agrupamento de Escolas Pinheiro e Rosa',
    schoolPeriod,
    useOfficialSchoolHeader = false
  } = options;

  const now = new Date();
  const resolvedPeriod = (schoolPeriod || getCurrentPortugueseSchoolPeriod(now)).trim();
  const schoolYearSpan =
    now.getMonth() >= 8
      ? `${now.getFullYear()}/${now.getFullYear() + 1}`
      : `${now.getFullYear() - 1}/${now.getFullYear()}`;
  const isGrade1Labels = grade1CleanMode || config.ageBracket === '6-7';
  const nomeLbl = isGrade1Labels ? 'NOME:' : 'Nome:';
  const turmaLbl = isGrade1Labels ? 'TURMA:' : 'Turma:';
  const dataLbl = isGrade1Labels ? 'DATA:' : 'Data:';

  const rules = AGE_DESIGN_RULES[config.ageBracket];
  const activeExercises = exercises.slice(0, config.itemsPerPage);
  const duaLevelsToRender: DuaLevel[] = pack3DuaLevels
    ? ['1-apoio', '2-regular', '3-desafio']
    : [config.duaLevel];

  const totalPages = duaLevelsToRender.length + (showTeacherKeyPage ? 1 : 0);

  const studentPagesHtml = duaLevelsToRender
    .map((level, pageIdx) => {
      const isLevel1 = level === '1-apoio';
      const isLevel3 = level === '3-desafio';
      const pageBreakClass = pageIdx > 0 ? 'page-break' : '';

      const exercisesHtml = activeExercises
        .map((ex, idx) => {
          const promptSuffix = isLevel3
            ? ' (Comprova o teu resultado através da operação inversa).'
            : '';
          const prefilledHint = isLevel1 ? escapeHtml(ex.expectedAnswer) : '';

          return `
        <div class="exercise-block">
          <div class="exercise-header">
            <span class="exercise-number">${idx + 1}</span>
            <p class="exercise-prompt">${escapeHtml(ex.promptText)}${promptSuffix}</p>
          </div>
          ${
            idx === 0
              ? `<div class="svg-primitive-row">
                  <svg viewBox="0 0 220 74" width="210" height="70" xmlns="http://www.w3.org/2000/svg">
                    <rect x="8" y="6" width="200" height="60" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
                    <line x1="8" y1="36" x2="208" y2="36" stroke="#0f172a" stroke-width="2"/>
                    <line x1="48" y1="6" x2="48" y2="66" stroke="#0f172a" stroke-width="2"/>
                    <line x1="88" y1="6" x2="88" y2="66" stroke="#0f172a" stroke-width="2"/>
                    <line x1="128" y1="6" x2="128" y2="66" stroke="#0f172a" stroke-width="2"/>
                    <line x1="168" y1="6" x2="168" y2="66" stroke="#0f172a" stroke-width="2"/>
                    <circle cx="28" cy="21" r="8" fill="#0f172a"/>
                    <circle cx="68" cy="21" r="8" fill="#0f172a"/>
                    <circle cx="108" cy="21" r="8" fill="#0f172a"/>
                    <circle cx="148" cy="21" r="8" fill="#0f172a"/>
                    <circle cx="188" cy="21" r="8" fill="#0f172a"/>
                    <circle cx="28" cy="51" r="8" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
                    <circle cx="68" cy="51" r="8" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
                  </svg>
                </div>`
              : ''
          }
          ${config.includeScratchGrid ? '<div class="grid-5mm"></div>' : ''}
          <div class="answer-row">
            <span>Resposta:</span>
            <div class="answer-box">${prefilledHint}</div>
          </div>
        </div>`;
        })
        .join('\n');

      return `
  <section class="a4-sheet ${grade1CleanMode ? 'grade-1-clean' : ''} ${pageBreakClass}">
    <div>
      ${
        useOfficialSchoolHeader
          ? `<div class="official-school-band">
              <div><strong>${escapeHtml(schoolName)}</strong> · ANO LETIVO ${escapeHtml(schoolYearSpan)} · ${escapeHtml(resolvedPeriod)}</div>
              <div class="official-qual-row">
                <span>Classificação: ☐ Insuf. &nbsp; ☐ Suf. &nbsp; ☐ Bom &nbsp; ☐ Muito Bom</span>
                <span><strong>Observações:</strong> _______________________</span>
              </div>
            </div>`
          : ''
      }
      <header class="sheet-header">
        <div>
          <div class="kicker">${escapeHtml(config.subject)} · ${escapeHtml(rules.schoolYears)} · ${escapeHtml(resolvedPeriod)} · ${getDuaBadgeLabel(level)}</div>
          <h1>${escapeHtml(config.title)}</h1>
        </div>
        <div class="meta-badge">A4 · ${config.fontSizePt}pt · P&amp;B-Safe</div>
      </header>

      <div class="student-row">
        <div class="field-name"><strong>${nomeLbl}</strong> <span class="line-fill"></span></div>
        <div class="field-short"><strong>${turmaLbl}</strong> <span class="line-fill"></span></div>
        <div class="field-short"><strong>${dataLbl}</strong> <span class="line-fill"></span></div>
      </div>

      <div class="objective-bar">${escapeHtml(objectiveText)}</div>

      ${
        config.includeInfoCapsule
          ? `<div class="info-capsule">
              <strong>Cápsula Informativa (Pista Visual):</strong> ${escapeHtml(infoCapsuleText)}
            </div>`
          : ''
      }

      <div class="exercises-list">
        ${exercisesHtml}
      </div>
    </div>

    <footer class="sheet-footer">
      ${
        config.includeSelfRubric
          ? `<div class="rubric-table">
              <span><strong>Autoavaliação:</strong> Compreendi os enunciados e verifiquei os resultados.</span>
              <span>( ) Consegui só &nbsp; ( ) Com ajuda &nbsp; ( ) Tive dúvida</span>
            </div>`
          : ''
      }
      <div class="footer-meta">
        <span>Layout-Fichas · Pedagogo.ai (CC-BY-4.0) ${grade1CleanMode ? '· Modo .grade-1-clean' : ''}</span>
        <strong>Pág. ${pageIdx + 1} / ${totalPages} (Aluno · ${getDuaBadgeLabel(level)})</strong>
      </div>
    </footer>
  </section>`;
    })
    .join('\n');

  const teacherPageHtml = showTeacherKeyPage
    ? `
  <section class="a4-sheet page-break">
    <div>
      <header class="sheet-header teacher-header">
        <div>
          <div class="kicker">RESERVADO AO DOCENTE · CHAVE DE CORREÇÃO E CRITÉRIOS</div>
          <h1>Guia do Professor · ${escapeHtml(config.title)}</h1>
        </div>
        <div class="meta-badge">Pág. ${totalPages} / ${totalPages}</div>
      </header>

      <div class="objective-bar">
        <strong>Aprendizagens Essenciais (AE / IAVE):</strong> ${escapeHtml(objectiveText)}
      </div>

      <table class="teacher-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Solução / Chave Exata</th>
            <th>Critério de Correção &amp; Diferenciação DUA</th>
            <th>Cotação</th>
          </tr>
        </thead>
        <tbody>
          ${activeExercises
            .map(
              (ex, i) => `
          <tr>
            <td><strong>Exercício ${i + 1}</strong></td>
            <td class="mono-answer">${escapeHtml(ex.expectedAnswer)}</td>
            <td>Valorizar registo intermédio na grelha 5mm e identificação correta da unidade.</td>
            <td><strong>${Math.round(100 / activeExercises.length)} pts</strong></td>
          </tr>`
            )
            .join('')}
        </tbody>
      </table>
    </div>
    <footer class="sheet-footer">
      <div class="footer-meta">
        <span>Gerado por Layout-Fichas · Motor A4 P&amp;B-Safe (MIT / CC-BY-4.0)</span>
        <strong>Pág. ${totalPages} / ${totalPages} (Professor)</strong>
      </div>
    </footer>
  </section>`
    : '';

  return `<!DOCTYPE html>
<html lang="pt-PT">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(config.title)} — Ficha A4 (${escapeHtml(rules.schoolYears)})</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 12mm 12mm 16mm 12mm;
      @bottom-center {
        content: "Página " counter(page) " / " counter(pages);
        font-family: 'Segoe UI', Arial, sans-serif;
        font-size: 8.5pt;
        color: #475569;
      }
    }
    .official-school-band {
      border: 1.5px solid #0f172a;
      border-radius: 8px;
      padding: 6px 10px;
      margin-bottom: 8px;
      font-size: 8.8pt;
      background: #f8fafc;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .official-qual-row {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
      border-top: 1px dashed #94a3b8;
      padding-top: 3px;
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    body {
      margin: 0;
      padding: 16px;
      background: #f1f5f9;
      color: #0f172a;
      font-family: "Plus Jakarta Sans", "Segoe UI", Roboto, sans-serif;
      font-size: ${config.fontSizePt}pt;
      line-height: ${config.lineSpacing};
      font-variant-numeric: tabular-nums;
    }
    .a4-sheet {
      width: 210mm;
      min-height: 273mm;
      margin: 0 auto 24px auto;
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 12mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .page-break {
      break-before: page;
      page-break-before: always;
    }
    .sheet-header {
      border: 2px solid #0f172a;
      border-radius: 10px;
      padding: 12px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;
    }
    .teacher-header {
      background: #0f172a;
      color: #ffffff;
    }
    .sheet-header h1 {
      margin: 2px 0 0 0;
      font-size: 16pt;
    }
    .kicker {
      font-size: 9pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .meta-badge {
      font-family: monospace;
      font-size: 9pt;
      font-weight: 700;
    }
    .student-row {
      display: flex;
      gap: 12px;
      font-size: 10pt;
      margin-bottom: 10px;
    }
    .field-name { flex: 3; display: flex; align-items: flex-end; gap: 6px; }
    .field-short { flex: 1; display: flex; align-items: flex-end; gap: 6px; }
    .line-fill { flex: 1; border-bottom: 1.5px solid #0f172a; height: 16px; }
    .objective-bar {
      font-size: 9.5pt;
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 6px 10px;
      margin-bottom: 10px;
    }
    .info-capsule {
      border: 2px dashed #0f172a;
      border-radius: 8px;
      padding: 10px 12px;
      font-size: 10.5pt;
      margin-bottom: 14px;
    }
    .exercises-list {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .grade-1-clean .exercises-list {
      gap: 22px;
    }
    .exercise-block {
      border: 2px solid #0f172a;
      border-radius: 10px;
      padding: 12px 14px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .exercise-header {
      display: flex;
      align-items: flex-start;
      gap: 10px;
    }
    .exercise-number {
      width: 24px;
      height: 24px;
      border: 2px solid #0f172a;
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 10pt;
      flex-shrink: 0;
    }
    .exercise-prompt {
      margin: 0;
      font-weight: 700;
    }
    .svg-primitive-row {
      margin: 10px 0 4px 34px;
    }
    .grid-5mm {
      margin: 10px 0 6px 34px;
      height: 54px;
      border: 1px solid #94a3b8;
      border-radius: 6px;
      background-image:
        linear-gradient(to right, #cbd5e1 1px, transparent 1px),
        linear-gradient(to bottom, #cbd5e1 1px, transparent 1px);
      background-size: 18px 18px;
    }
    .answer-row {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 8px;
      margin-top: 8px;
      font-size: 10pt;
      font-weight: 700;
    }
    .answer-box {
      width: 170px;
      height: 34px;
      border: 2px solid #0f172a;
      border-radius: 6px;
      padding: 4px 8px;
      font-family: monospace;
      color: #64748b;
      display: flex;
      align-items: center;
    }
    .grade-1-clean .answer-box {
      height: 46px;
      width: 200px;
    }
    .sheet-footer {
      border-top: 1.5px solid #cbd5e1;
      padding-top: 10px;
      margin-top: 16px;
      font-size: 9pt;
    }
    .rubric-table {
      border: 1.5px solid #0f172a;
      border-radius: 6px;
      padding: 6px 10px;
      display: flex;
      justify-content: space-between;
      margin-bottom: 8px;
    }
    .footer-meta {
      display: flex;
      justify-content: space-between;
      color: #475569;
    }
    .teacher-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 10pt;
      margin-top: 12px;
    }
    .teacher-table th, .teacher-table td {
      border: 1.5px solid #0f172a;
      padding: 8px 10px;
      text-align: left;
    }
    .teacher-table th {
      background: #f1f5f9;
    }
    .mono-answer {
      font-family: monospace;
      font-weight: 700;
    }
    @media print {
      body { background: #ffffff; padding: 0; }
      .a4-sheet { border: none; margin: 0; width: 100%; min-height: 267mm; padding: 0; }
      .no-print { display: none !important; }
    }
  </style>
</head>
<body>
  <div class="no-print" style="max-width: 210mm; margin: 0 auto 12px auto; display: flex; justify-content: space-between; align-items: center; background: #0f172a; color: #fff; padding: 10px 16px; border-radius: 8px; font-size: 10pt;">
    <span><strong>Ficha HTML Autónoma (Layout-Fichas)</strong> · Pronta a imprimir em A4 Vertical</span>
    <button onclick="window.__layoutFichasPrintBalanced()" style="background: #fff; color: #0f172a; border: none; padding: 6px 14px; border-radius: 6px; font-weight: 700; cursor: pointer;">Imprimir Agora (Ctrl+P)</button>
  </div>
${studentPagesHtml}
${teacherPageHtml}
  <script>
    (function(){
      var restoreFns = [];
      function balanceSheets() {
        clearBalance();
        var probe = document.createElement('div');
        probe.style.cssText = 'position:absolute;left:-9999px;width:100mm;height:1px;visibility:hidden;';
        document.body.appendChild(probe);
        var pxPerMm = (probe.getBoundingClientRect().width || 377.95) / 100;
        document.body.removeChild(probe);
        var pageH = 268 * pxPerMm;
        var sheets = document.querySelectorAll('.a4-sheet');
        for (var i = 0; i < sheets.length; i++) {
          var s = sheets[i];
          var inner = s.children[0];
          var ftr = s.querySelector('.sheet-footer');
          if (!inner) continue;
          var used = inner.getBoundingClientRect().height + (ftr ? ftr.getBoundingClientRect().height : 0) + 18;
          var spare = pageH - used - 44;
          if (spare < 48 || used / pageH < 0.36) continue;
          var svgs = inner.querySelectorAll('.svg-primitive-row svg');
          if (svgs.length) {
            for (var k = 0; k < svgs.length; k++) {
              var sv = svgs[k];
              var r = sv.getBoundingClientRect();
              var maxW = inner.getBoundingClientRect().width - 40;
              var sc = Math.min(maxW / Math.max(1, r.width), 1.45, (r.height + spare * 0.7) / Math.max(1, r.height));
              if (sc > 1.05) {
                var prevW = sv.style.width;
                var prevH = sv.style.height;
                sv.style.width = Math.floor(r.width * sc) + 'px';
                sv.style.height = 'auto';
                restoreFns.push(function(el, w0, h0){ return function(){ el.style.width = w0; el.style.height = h0; }; }(sv, prevW, prevH));
              }
            }
          } else {
            var blocks = inner.querySelectorAll('.exercise-block');
            if (blocks.length >= 2) {
              var gap = Math.min(14, Math.floor((spare * 0.62) / blocks.length));
              if (gap >= 3) {
                var list = inner.querySelector('.exercises-list');
                if (list) {
                  var prevGap = list.style.gap;
                  var curGap = parseFloat(window.getComputedStyle(list).gap) || 14;
                  list.style.gap = (curGap + gap) + 'px';
                  restoreFns.push(function(el, g0){ return function(){ el.style.gap = g0; }; }(list, prevGap));
                }
              }
            }
          }
        }
      }
      function clearBalance() {
        while (restoreFns.length) { try { restoreFns.pop()(); } catch (e) {} }
      }
      window.addEventListener('beforeprint', balanceSheets);
      window.addEventListener('afterprint', clearBalance);
      window.__layoutFichasPrintBalanced = function() {
        balanceSheets();
        window.print();
        setTimeout(clearBalance, 1500);
      };
    })();
  </script>
</body>
</html>`;
}

export function downloadStandaloneHtmlFile(filename: string, htmlContent: string): void {
  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
