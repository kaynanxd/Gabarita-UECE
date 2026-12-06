# 🎓 Gabarita UECE — Plataforma de Apoio ao Vestibulando

> **Projeto de Extensão 4 — Universidade Estadual do Ceará (UECE)**  
> Uma plataforma digital aberta, gratuita e direcionada para auxiliar estudantes na preparação para a **1ª e 2ª fase do vestibular da UECE**.

🔗 **Acesse o site em produção:** [https://gabarita-uece.vercel.app/](https://gabarita-uece.vercel.app/)

---

## 📌 1. A Proposta do Projeto

O **Gabarita UECE** nasce com o propósito de democratizar o acesso a materiais de estudo organizados, oferecendo uma interface gratuita e voltada para o perfil de cobrança da banca examinadora da UECE (**CEV/UECE**).

### 🎯 O Problema
Muitos vestibulandos enfrentam barreiras como:
1. **Dispersão de materiais**: Dificuldade em encontrar provas anteriores organizadas, gabaritos oficiais, textos de apoio e resoluções comentadas em um só lugar.
2. **Especificidades da 2ª Fase**: Falta de filtros práticos para treinar as provas específicas de acordo com o grupo de cursos desejado.
3. **Acessibilidade**: Falta de alternativas gratuitas e diretas para estudantes de escolas públicas ou que estudam por conta própria.

---

## 🚀 2. Funcionalidades da Plataforma

```text
Gabarita UECE
├── 📚 Acervo (/acervo)
│   ├── Navegação por edição (2015.1 a 2023.2), fase e disciplina
│   ├── Exibição de textos-base compartilhados, figuras e recortes
│   ├── Conferência de resposta e visualização de gabarito
│   └── Resoluções comentadas na visualização do gabarito (em expansão)
│
├── 📝 Praticar (/praticar)
│   ├── Filtros por edição, fase, disciplina e grupo de cursos da 2ª fase
│   ├── Modo Treino (feedback imediato a cada questão)
│   └── Modo Simulado (revisão completa e estatísticas ao final)
│
└── ℹ️ Guia do Vestibular & Sobre (/sobre)
    ├── Informações sobre a estrutura das provas da UECE
    └── Apresentação do projeto e da equipe
```

---

## 🛠️ 3. Arquitetura Técnica & Tecnologias

A aplicação adota uma arquitetura unificada em Next.js, consumindo diretamente o acervo estruturado em arquivos locais (`JSONL` e assets estáticos).

| Camada | Tecnologia | Uso no Projeto |
| :--- | :--- | :--- |
| **Front-end** | [Next.js (App Router)](https://nextjs.org/) + [React](https://react.dev/) | Interface responsiva com Server e Client Components. |
| **Estilização** | [TailwindCSS v4](https://tailwindcss.com/) + [Lucide Icons](https://lucide.dev/) | Estilização utilitária e ícones. |
| **Back-end** | [Next.js Route Handlers](https://nextjs.org/docs/app/building-your-application/routing/route-handlers) | Endpoints `/api/questions` e `/api/health`. |
| **Dados do Acervo** | Arquivos `JSONL` + Assets estáticos | Banco local em `question-bank/data/` e mídias/textos em `public/question-assets/`. |
| **Hospedagem & CI/CD** | [Vercel](https://vercel.com/) | Deploy contínuo integrado ao GitHub. |

---

## 💻 4. Como Executar o Projeto Localmente

### Pré-requisitos
- **Node.js** (versão 20 ou superior)
- **npm** (incluso com o Node.js)

### Passo a Passo

1. **Clonar o repositório:**
   ```bash
   git clone https://github.com/kaynanxd/Gabarita-UECE.git
   cd Gabarita-UECE
   ```

2. **Instalar as dependências:**
   ```bash
   npm install
   ```

3. **Iniciar o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```
   Acesse [http://localhost:3000](http://localhost:3000) no seu navegador.

---

## 📁 5. Estrutura do Repositório

```text
Gabarita-UECE/
├── public/
│   └── question-assets/                # Assets das questões (figures/, crops/, texts/ e manifest.json)
├── question-bank/                      # Acervo estruturado em JSONL (2015.1 a 2023.2) e resoluções
├── scripts/question-bank/              # Scripts de extração, normalização e validação
├── src/
│   ├── app/                            # App Router (Páginas e APIs)
│   │   ├── acervo/                     # Navegação de provas por edição, fase e disciplina
│   │   ├── praticar/                   # Simulados e modo treino
│   │   ├── sobre/                      # Página institucional do projeto
│   │   ├── api/
│   │   │   ├── health/                 # Endpoint de healthcheck da API
│   │   │   └── questions/              # Endpoint de consulta e filtragem de questões
│   │   ├── globals.css                 # Estilos globais
│   │   ├── layout.tsx                  # Root Layout
│   │   └── page.tsx                    # Página inicial
│   ├── components/                     # Componentes de interface reutilizáveis
│   │   ├── ArchiveQuestionViewer.tsx   # Visualizador de questões no Acervo
│   │   ├── Header.tsx                  # Cabeçalho de navegação
│   │   ├── PracticeApp.tsx             # Aplicação interativa de simulados/treino
│   │   ├── QuestionVisuals.tsx         # Renderização de textos de apoio, figuras e recortes
│   │   └── VestibularGuideModal.tsx    # Modal com informações do vestibular
│   └── lib/
│       └── question-bank.ts            # Loader do acervo, resoluções e assets visuais
├── AUDITORIA_BANCO_QUESTOES.md         # Relatório de auditoria e correções do banco
├── package.json
└── tsconfig.json
```

---

## ✅ 6. Estado do Banco de Questões & Assets

O banco textual conta com **5.286 questões canônicas** (edições **2015.1 a 2023.2**, 1ª e 2ª fase), validadas via `node scripts/question-bank/validate.mjs` após higienização de enunciados truncados, alinhamento de alternativas e normalização de símbolos matemáticos/químicos legados.

Os recursos visuais e textos-base compartilhados estão extraídos em `public/question-assets/` e integrados ao carregamento ([question-bank.ts](src/lib/question-bank.ts)) e à exibição ([QuestionVisuals.tsx](src/components/QuestionVisuals.tsx), [ArchiveQuestionViewer.tsx](src/components/ArchiveQuestionViewer.tsx) e [PracticeApp.tsx](src/components/PracticeApp.tsx)):

```text
public/question-assets/
├── manifest.json   # Índice por questionId: { figures, crops }
├── figures/        # 83 figuras de enunciados (mapas, charges, gráficos, tabelas, estruturas)
├── crops/          # 3 recortes de questões de Química com alternativas visuais
└── texts/          # 214 textos-base compartilhados (135 provas, 1.948 questões em index.json)
```

- **Ordem de exibição na interface:** Texto de apoio (com numeração de linhas preservada) -> Enunciado -> Figuras/recortes -> Alternativas -> Gabarito e resolução (quando disponível).
- **Scripts de extração e validação:** `scripts/question-bank/extract-visual-assets.py`, `scripts/question-bank/extract-shared-texts.py` e `scripts/question-bank/validate.mjs`.

---

## 📄 Licença

Este projeto é desenvolvido para fins acadêmicos e educacionais como parte do **Projeto de Extensão Universitária**.
