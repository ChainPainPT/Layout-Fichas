# Layout-Fichas · Motor A4, Primitivos SVG P&B-Safe & Variantes DUA (1.º Ciclo · 6–10 Anos)

Repositório de arquitetura, componentes vetoriais e templates de impressão A4 (`210mm × 297mm`) para aplicações de criação de fichas pedagógicas destinadas a docentes do **1.º Ciclo do Ensino Básico (1.º ao 4.º Ano, 6 aos 10 anos)**.

Desenvolvido sob os princípios de **Rigor Editorial (IAVE)**, **Desenho Universal para a Aprendizagem (DUA — 3 Níveis)** e **Economia de Fotocopiadora Escolar (`Eco-Print P&B`)**.

---

## 1. O que inclui este repositório

### A. Motor de Impressão A4 Vertical (`@page` + `.grade-1-clean` + Folha Dupla)
- **Geometria Estrita A4 (`210mm × 297mm`)**: Margens seguras de `12mm`, controlo de orfandade (`break-inside: avoid` em todos os blocos de exercício) e alinhamento numérico tabular (`font-variant-numeric: tabular-nums`).
- **Modo `.grade-1-clean` (1.º Ano / 6–7 Anos)**: Garante 40–50% de espaço em branco respirável, corpo tipográfico entre `16pt` e `20pt`, caixas de resposta calibradas (`≥ 12mm` de altura) para motricidade fina em desenvolvimento e máximo de 3 blocos por página.
- **Folha Dupla (Página 1: Aluno + Página 2: Chave do Professor)**:
  - **Página 1**: Ficha do aluno com cabeçalho de identificação, cápsula informativa tracejada, exercícios com primitivos SVG e rubrica de autoavaliação no rodapé.
  - **Página 2 (`break-before: page`)**: Soluções passo a passo, critérios de cotação, descritores das Aprendizagens Essenciais (AE) e notas de diferenciação DUA para o docente.

### B. Primitivos SVG *P&B-Safe* (Prova de Fotocopiadora Escolar)
Todos os componentes visuais são renderizados em **SVG paramétrico puro** com traço `#0F172A` (`1.5pt–2pt`) sobre fundo `#FFFFFF`, sem manchas cinzentas nem imagens rasterizadas que fiquem pretas nas fotocopiadoras:
1. **Moldura do 10 (`<TenFrame />`)** — Subitização, amigos do 10 e decomposição aditiva.
2. **Material Multibásico (`<MabBlocks />`)** — Centenas (placas), Dezenas (barras) e Unidades (cubos) em linha limpa.
3. **Caixas de Elkonin (`<ElkoninBoxes />`)** — Segmentação silábica e fonémica com apoio visual.
4. **Reta Numérica (`<NumberLine />`)** — Saltos aditivos/subtrativos parametrizáveis.
5. **Relógio Analógico (`<AnalogClock />`)** — Cálculo de durações e sistema sexagesimal.
6. **Pirâmide Numérica (`<NumberPyramid />`)** — Cálculo mental e operação inversa.
7. **Planificação 3D (`<CubeNet3D />`)** — Linhas tracejadas de recorte (`stroke-dasharray`) e linhas contínuas de dobragem.
8. **Grelha 5mm (`<Grid5mm />`) & Pauta Caligráfica (`<CalligraphyRule />`)** — Apoio espacial integrado no próprio exercício.

### C. Matriz de 15 Variantes de Exercícios nos 3 Arquétipos de Layout
Cada domínio curricular (Medição do Tempo, Geometria 3D, Operações & Cálculo, Padrões & Comparação, Consciência Silábica) está documentado em 3 variantes estruturais:
- **Variante A — Editorial Estruturado**: Cápsula informativa + tabelas/grelha 5mm + rubrica formativa (8–10 anos).
- **Variante B — Narrativo & Gamificado (Eco-Print P&B)**: Missão ilustrada em traço vetorial para contar e colorir (6–8 anos).
- **Variante C — Manipulável & Recorte 3D**: Memorama recortável, cilindros rotativos, abas interativas (*Lapbook*) e sólidos 3D (6–10 anos).

---

## 2. Estrutura do Repositório

```text
layout-fichas/
├── README.md                                  # Documentação técnica e pedagógica (PT-PT)
├── LICENSE                                    # Licenciamento Duplo: MIT (Código) + CC-BY-4.0 (Recursos Pedagógicos)
├── examples/                                  # 3 Fichas HTML autónomas prontas a abrir e imprimir no browser
│   ├── 01-ficha-1ano-clean-pb.html            # 1.º Ano · Modo .grade-1-clean + Moldura do 10 + Chave Professor
│   ├── 02-ficha-3ano-editorial-tempo.html     # 3.º Ano · Editorial Estruturado + Grelha 5mm + Chave Professor
│   └── 03-ficha-4ano-pack-3-niveis-dua.html   # 4.º Ano · Pack Turma Inclusiva (3 Níveis DUA + Chave Professor)
├── schemas/
│   └── primitives.schema.json                 # Contrato JSON estrito para os Primitivos SVG e Ficha A4 Dupla
├── src/
│   ├── primitives/
│   │   └── PbSafePrimitives.tsx               # Catálogo copiável de 8 Primitivos SVG P&B-Safe (<svg> + <TSX />)
│   ├── utils/
│   │   ├── pedagogicalRules.ts                # Regras ergonómicas por idade (6-7, 8-9, 9-10) + Auditoria A4/DUA
│   │   ├── standaloneHtmlExporter.ts          # Gerador e exportador 1-clique de fichas .HTML autónomas
│   │   └── pedagogicalRules.test.ts           # 6 Testes unitários determinísticos (node:test)
│   ├── data/
│   │   └── exerciseVariantsAndStack.ts        # Matriz das 15 variantes + Stack técnica para app de professores
│   └── components/
│       ├── A4WorksheetPreview.tsx             # Motor A4 (Pág. 1 Aluno + Pack 3 Níveis DUA + Pág. Professor)
│       └── VariantsAndGithubSection.tsx       # Explorador de variantes, exportador Markdown e schemas JSON
└── server.ts                                  # Endpoint Express + @google/genai (Regra Zero Cópia & 3 Níveis DUA)
```

---

## 3. Auditoria Zero-PII, Chaves API e Direitos de Autor

1. **Zero Chaves no Código**: Nenhuma `GEMINI_API_KEY` está incluída no código-fonte. Configure localmente através de `.env` (baseado em `.env.example`).
2. **Proteção de Direitos de Autor (`public/assets/aistudio/*.jpg`)**: O ficheiro `.gitignore` está configurado para **excluir imagens `.jpg` e `.png` de inspiração de terceiros**, garantindo que apenas código original, schemas JSON, fichas HTML autónomas e primitivos SVG próprios são publicados no GitHub.
3. **Zero-PII**: Nenhum dado pessoal de alunos ou docentes é armazenado ou transmitido.

---

## 4. Como Executar Localmente

```bash
npm install
npm run dev
```

Para executar a suite de testes unitários (regras por idade, auditoria A4, catálogo de primitivos SVG e exportador HTML de 3 níveis DUA) e verificar os tipos TypeScript:

```bash
npm test
npm run lint
npm run build
```

---

## 5. Licença (Dual License: MIT + CC-BY-4.0)

- **Código-fonte, Motor CSS A4 e Componentes React/TypeScript**: Licenciados sob a **MIT License**.
- **Templates Pedagógicos, Primitivos SVG e Documentação DUA**: Licenciados sob **Creative Commons Attribution 4.0 International (CC-BY-4.0)**.
