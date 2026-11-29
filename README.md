# Pedagogo.ai · Estúdio de Design A4, Primitivos SVG P&B-Safe & Diferenciação DUA (1.º Ciclo · 6–10 Anos)

[![Licença Código: MIT](https://img.shields.io/badge/Código-MIT-0f172a.svg)](./LICENSE)
[![Licença Recursos: CC-BY-4.0](https://img.shields.io/badge/Recursos_Pedagógicos-CC--BY--4.0-0284c7.svg)](./LICENSE)
[![1.º Ciclo Portugal](https://img.shields.io/badge/1.º_Ciclo-6_aos_10_Anos-059669.svg)](#1-o-que-é-o-pedagogoai)

O **Pedagogo.ai (`Layout-Fichas`)** é um motor de engenharia editorial A4 (`210mm × 297mm`), biblioteca de componentes vetoriais **SVG *P&B-Safe*** e laboratório de diferenciação pedagógica desenhado especificamente para docentes do **1.º Ciclo do Ensino Básico em Portugal (1.º ao 4.º Ano · 6 aos 10 anos)**.

Em vez de gerar folhas sobrecarregadas ou imagens escuras que ficam ilegíveis nas fotocopiadoras das escolas, o **Pedagogo.ai** aplica regras científicas de maturação oculomotora, carga cognitiva, **Desenho Universal para a Aprendizagem (DUA em 3 níveis)** e rigor de avaliação formativa (**Aprendizagens Essenciais / IAVE**).

---

## 1. O que é o Pedagogo.ai?

O **Pedagogo.ai** resolve quatro problemas reais do trabalho diário dos professores do 1.º Ciclo:

1. **Ergonomia Visual Calibrada por Idade (6–7, 8–9 e 9–10 Anos):**
   - **1.º e 2.º Ano (6–7 anos · Modo `.grade-1-clean`):** Corpo tipográfico de `16pt–20pt`, letras geométricas (`a` e `g` de um só andar), 40–50% de espaço em branco respirável, máximo de 3 blocos por página A4 e caixas de resposta com `≥ 12mm` de altura para crianças com motricidade fina em desenvolvimento.
   - **3.º e 4.º Ano (8–10 anos):** Corpo de `12pt–14pt`, algarismos tabulares (`font-variant-numeric: tabular-nums`) para alinhamento vertical perfeito em algoritmos, grelha quadriculada de `5mm` integrada e verificação pela operação inversa.
2. **3 Arquétipos de Layout para o Mesmo Objetivo Curricular:**
   - **Variante A — Editorial Estruturado:** Cápsula informativa pontilhada (regra + 1 exemplo resolvido) + tabelas analíticas + grelha `5mm` + rubrica de autoavaliação no rodapé.
   - **Variante B — Narrativo & Gamificado (`Eco-Print P&B`):** Traço vetorial preto puro (`#0F172A` sobre `#FFFFFF`) em formato de banda desenhada ou missão ilustrada, onde o ato de colorir funciona como recompensa e o custo de fotocópia é zero.
   - **Variante C — Manipulável & Recorte 3D:** Jogos de memória recortáveis (*Memorama*), tiras para cilindros rotativos, abas de caderno (*Lapbook*) e planificações de sólidos 3D com linhas tracejadas de corte e linhas contínuas de dobragem.
3. **Pack Turma Inclusiva (3 Níveis DUA + Folha do Professor num só Documento):**
   - Gera simultaneamente a **Folha 1 (Nível 1 DUA — Apoio Visual Guiado)**, **Folha 2 (Nível 2 DUA — Prática Regular)**, **Folha 3 (Nível 3 DUA — Desafio & Operação Inversa)** e a **Página Final do Professor** (`break-before: page`) com soluções exatas, cotações e descritores das Aprendizagens Essenciais.
4. **Primitivos SVG *P&B-Safe* (Prova de Fotocopiadora Escolar):**
   - Componentes vetoriais autónomos (Moldura do 10, Blocos MAB, Caixas de Elkonin, Reta Numérica de Saltos, Frações com Trama Hachurada, Relógio Analógico, Diagrama de Caule-e-Folhas e Planificação 3D do Cubo) que nunca criam manchas pretas nas fotocopiadoras.

---

## 2. Estrutura do Repositório

```text
pedagogo-layout-fichas/
├── README.md                                  # Documentação principal do projeto (PT-PT)
├── LICENSE                                    # Licenciamento Duplo: MIT (Código) + CC-BY-4.0 (Recursos)
├── .env.example                               # Exemplo de variáveis de ambiente (sem chaves secretas)
├── examples/                                  # 5 Fichas HTML autónomas prontas a abrir e imprimir no navegador
│   ├── 01-ficha-1ano-clean-pb.html            # 1.º Ano · Modo .grade-1-clean + Moldura do 10 + Chave Professor
│   ├── 02-ficha-3ano-editorial-tempo.html     # 3.º Ano · Editorial Estruturado + Grelha 5mm + Chave Professor
│   ├── 03-ficha-4ano-pack-3-niveis-dua.html   # 4.º Ano · Pack Turma Inclusiva (3 Níveis DUA + Chave Professor)
│   ├── exemplo-04-grelha-logica-codigos.html  # 4.º Ano · Associação por Códigos [ ] + Mapa Portugal SVG + Grelha Lógica 3×3
│   └── exemplo-05-cloze-dua-verbos.html       # 3.º/4.º Ano · Cloze + Banco de Palavras P&B + Verbos (.cmd-verb-hl) + Feedback 3 Passos
├── schemas/
│   └── primitives.schema.json                 # Contrato JSON estrito entre o motor IA, os SVGs e a folha A4
├── src/
│   ├── primitives/
│   │   └── PbSafePrimitives.tsx               # Catálogo copiável de 8 Primitivos SVG P&B-Safe (<svg> e <TSX />)
│   ├── data/
│   │   ├── exerciseVariantsAndStack.ts        # Matriz de 15 variantes (5 domínios × 3 layouts) + Stack técnica
│   │   └── inspirationsCatalog.ts             # Catálogo de 12 estruturas de layout parametrizadas
│   ├── utils/
│   │   ├── pedagogicalRules.ts                # Regras ergonómicas por idade + Auditor automático A4/DUA/IAVE
│   │   ├── standaloneHtmlExporter.ts          # Exportador 1-clique de fichas .HTML autónomas
│   │   └── pedagogicalRules.test.ts           # Suite de 6 testes unitários determinísticos (node:test)
│   └── components/
│       ├── A4WorksheetPreview.tsx             # Simulador A4 em tempo real (Aluno + Pack DUA + Chave Professor)
│       └── VariantsAndGithubSection.tsx       # Comparador de variantes, exportador Markdown e schemas JSON
└── server.ts                                  # Servidor Express + Vite + endpoint @google/genai (Zero Cópia)
```

---

## 3. Como Executar Localmente

### Pré-requisitos
- **Node.js** (versão 20 ou superior recomendada)
- **npm** (incluído com o Node.js)

### Passo 1: Clonar o repositório e instalar dependências
```bash
git clone https://github.com/SEU_UTILIZADOR/layout-fichas.git
cd layout-fichas
npm install
```

### Passo 2: Configurar variáveis de ambiente (Opcional — apenas para geração via IA Gemini)
O simulador A4, o auditor pedagógico, a matriz de 15 variantes, os 8 primitivos SVG e o exportador `.HTML` funcionam **100% offline sem chave API**. Se quiseres usar o botão *"Gerar Conteúdo IA (Zero Cópia)"*:
```bash
cp .env.example .env
```
Abre o ficheiro `.env` e define a tua chave `GEMINI_API_KEY="A_TUA_CHAVE_AQUI"`. *(O ficheiro `.env` está protegido no `.gitignore` e nunca é enviado para o GitHub).*

### Passo 3: Iniciar o servidor de desenvolvimento
```bash
npm run dev
```
Abre **`http://localhost:3000`** no navegador.

### Passo 4: Executar testes unitários, validação de tipos e build de produção
```bash
npm test          # Executa os 6 testes unitários (regras por idade, auditoria A4, SVGs e exportador HTML)
npm run lint      # Verifica rigor de tipos TypeScript (tsc --noEmit)
npm run build     # Compila a aplicação para produção na pasta dist/
```

---

## 4. Como os Professores Podem Contribuir com Novos Modelos de Fichas

Este repositório foi construído para que **qualquer professor do 1.º Ciclo** (mesmo sem saber programar) ou **qualquer programador EdTech** possa contribuir com novas fichas, variantes e primitivos visuais.

### Opção A: Para Professores (Sem necessidade de programar)
1. Abre a aplicação e vai ao **Estúdio de Criação & Auditoria de Fichas A4**.
2. Configura a disciplina (`Matemática`, `Português` ou `Estudo do Meio`), a faixa etária (`6–7`, `8–9` ou `9–10 anos`), o arquétipo (`Editorial`, `Narrativo P&B` ou `Manipulável 3D`) e verifica se o **Diagnóstico de Ergonomia Infantil** atinge uma pontuação **≥ 85/100**.
3. Clica no botão **"Exportar .HTML Autónomo"** (que descarrega a ficha completa com Página do Aluno + Página de Chave do Professor).
4. Partilha a tua ficha com a comunidade de uma de duas formas:
   - **Via Issue no GitHub:** Abre uma nova *Issue* com o título `[Nova Ficha] Disciplina - Ano - Tema` e anexa o ficheiro `.html` exportado (ou o JSON copiado na secção *Matriz de Variantes*).
   - **Via Pull Request:** Adiciona o teu ficheiro `.html` à pasta [`examples/`](./examples/) com o formato `NN-ficha-Xano-tema.html` e submete um *Pull Request*.

### Opção B: Para Programadores & Criadores de Primitivos SVG
1. **Adicionar um Novo Primitivo SVG *P&B-Safe*:**
   - Edita [`src/primitives/PbSafePrimitives.tsx`](./src/primitives/PbSafePrimitives.tsx) e regista o novo componente em `PB_SAFE_PRIMITIVES_CATALOG`.
   - **Regra Obrigatória de Fotocopiadora:** Usa apenas `stroke="#0f172a"` (`1.5pt` a `2.5pt`), `fill="#ffffff"` ou tramas hachuradas/tracejadas (`stroke-dasharray`). **Nunca uses manchas cinzentas sólidas nem imagens rasterizadas (`.jpg`/`.png`)**.
2. **Adicionar uma Nova Variante Curricular:**
   - Edita [`src/data/exerciseVariantsAndStack.ts`](./src/data/exerciseVariantsAndStack.ts) garantindo que o exercício inclui sempre as 3 variantes (`editorial`, `narrative`, `manipulative`) e cumpre o contrato JSON definido em [`schemas/primitives.schema.json`](./schemas/primitives.schema.json).
3. **Executar a Auditoria Antes do Pull Request:**
   - Corre `npm test && npm run lint` para confirmar que todos os testes passam.
   - **Regra Zero-PII & Direitos de Autor:** Nunca submetas nomes reais de alunos, dados de escolas nem digitalizações/imagens de manuais ou de terceiros (a regra **Zero Cópia** exige que aproveites apenas a *mecânica visual* com texto e vetores 100% originais).

---

## 5. Licenciamento Duplo (`MIT` + `CC-BY-4.0`)

Para maximizar a reutilização tanto por programadores como por docentes e agrupamentos de escolas, este projeto utiliza um **licenciamento aberto duplo** (consulta o ficheiro [`LICENSE`](./LICENSE) para o texto integral):

1. **Código-Fonte, Motor de Impressão A4 e Schemas JSON — [Licença MIT](./LICENSE):**
   - Todo o código TypeScript, React, Express, CSS (`@media print`, `.grade-1-clean`) e schemas JSON podem ser livremente usados, modificados e integrados em aplicações próprias (incluindo projetos comerciais ou plataformas escolares), mantendo o aviso de copyright original.
2. **Recursos Pedagógicos, Modelos de Fichas HTML e Primitivos SVG — [Creative Commons Atribuição 4.0 Internacional (`CC-BY-4.0`)](https://creativecommons.org/licenses/by/4.0/deed.pt):**
   - Os professores podem **fotocopiar, imprimir, adaptar, traduzir e partilhar livremente** as fichas da pasta `examples/`, as rubricas DUA e os primitivos vetoriais SVG nas suas salas de aula, blogs educativos ou agrupamentos, bastando manter a atribuição a **Pedagogo.ai / Layout-Fichas (CC-BY-4.0)**.
