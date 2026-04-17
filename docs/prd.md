# FreelanceFlow: Product Requirements Document (PRD)

## 1. Goals and Background Context

### 1.1 Goals
1. **Aumentar Conversão:** Prover ferramentas que elevem a taxa de aceitação de propostas de 7% para >15% através de inteligência técnica e persuasão baseada em dados.
2. **Estimativa Realista:** Automatizar o cálculo de prazos e custos integrando o histórico de código (GitHub/GitLab) do freelancer, reduzindo erros de precificação.
3. **Transparência na Execução:** Oferecer um Portal do Cliente baseado em Kanban e Fluxo Contínuo que permita a aprovação incremental de requisitos.
4. **Eliminar o Vácuo Comercial:** Reduzir a carga mental do freelancer através de uma "Engine de Propostas" que transforma briefings vagos em orçamentos factíveis.

### 1.2 Background Context
O FreelanceFlow (2026) ataca a dor do "Vácuo Comercial" do desenvolvedor solo ("Bruno"). Ferramentas como Bonsai e HoneyBook são generalistas e focadas em "lifestyle", falhando em prover a inteligência técnica necessária para fechar projetos B2B complexos. O FreelanceFlow atua como um **Sócio Comercial Digital**, permitindo que o freelancer vença leilões em plataformas (Workana/LinkedIn) e gerencie a execução com um nível de profissionalismo de agência de elite.

### 1.3 Change Log
| Data | Versão | Descrição | Autor |
| :--- | :--- | :--- | :--- |
| 2026-04-15 | 1.0 | Versão inicial baseada no Project Brief e Elicitação | Morgan (PM) |

---

## 2. Requirements

### 2.1 Functional (FR)
- **FR1 (Infiltration Engine):** O sistema deve permitir colar texto de briefings (Workana/LinkedIn) ou upload de PDFs para extração automatizada de requisitos via LLM.
- **FR2 (GitHub Sync):** Integração com GitHub API para analisar metadados de repositórios (linguagens, frequência, complexidade) e gerar um "Tech Profile" de velocidade.
- **FR3 (Technical Estimation):** Engine que cruza o briefing com o Tech Profile para sugerir prazos baseados no "Cone da Incerteza" (Pessimista/Otimista).
- **FR4 (Proposal Generator):** Geração de propostas em Markdown/Texto Puro otimizadas para colagem em plataformas de jobs, com tom de voz personalizável.
- **FR5 (Agile Kanban):** Quadro de fluxo contínuo (Backlog, Fazendo, Validação, Entregue) para gestão iterativa e incremental de tarefas.
- **FR6 (Magic Link Portal):** Portal externo para o cliente (sem login) para acompanhamento em tempo real do Kanban e aprovação de entregas.
- **FR7 (Client Approval Gate):** O cliente deve poder aprovar ou rejeitar cards na coluna de "Validação", gerando um log de auditoria de aceitação de requisitos.
- **FR8 (Cash Cycle):** Integração com Stripe/Pix para pagamento de sinal (milestones) condicionado ao aceite digital da proposta ou fases do projeto.

### 2.2 Non-Functional (NFR)
- **NFR1 (Security):** Processamento de dados de código apenas como metadados anônimos. Nunca armazenar o código-fonte integral do usuário.
- **NFR2 (Performance):** Geração de proposta inicial em < 30 segundos.
- **NFR3 (Privacy):** Uso de Magic Links seguros com expiração e revogação pelo freelancer.
- **NFR4 (Resilience):** Modo de fallback manual caso APIs externas (GitHub/Google) estejam indisponíveis.

---

## 3. User Interface Design Goals

### 3.1 UX Vision
Uma interface de alta performance, **"Dev-First"**, inspirada em IDEs modernas e ferramentas de produtividade como Linear e VS Code. O objetivo é foco total na operação técnica e comercial.

### 3.2 Key Interaction Paradigms
- **Command Palette (Ctrl+K):** Ações globais rápidas (Nova Proposta, Ver Kanban, Gerar Fatura).
- **Markdown-First:** Toda a documentação e propostas editáveis via Markdown com preview.
- **Kanban-Driven:** O portal do cliente é centrado no quadro de fluxo para transparência total.

### 3.3 Core Screens and Views
1. **Dashboard de Operações:** Visão geral de Leads ativos, Pipeline de Receita e Projetos em Execução.
2. **Engine de Propostas:** Workspace para análise de briefing, ajuste de estimativas e geração do documento.
3. **Portal do Cliente (White-label):** Visão externa personalizada onde o cliente aprova os cards do Kanban e realiza pagamentos.

### 3.4 Branding & Platforms
- **Tema "Camaleão":** Sistema de temas personalizáveis (Dark Mode nativo) e White-label para o portal do cliente.
- **Target:** Web Responsivo (Otimizado para Desktop de alta densidade).

---

## 4. Technical Assumptions

- **Repository Structure:** Monorepo (Next.js + Supabase).
- **Service Architecture:** Monolito Modular com Server Actions e Edge Functions para processamento de IA.
- **Testing Requirements:** Unidade e Integração + E2E Crítico via Playwright em fluxos de fechamento e pagamento.
- **Stack:** Next.js 16, Tailwind CSS, Supabase (Auth, DB, Storage, Edge Functions), LLMs (Gemini/GPT-4o).

---

## 5. Epic List

- **Epic 1: Foundation & Infiltration Brain:** Setup técnico e engine de extração de briefing para vencer leilões de propostas.
- **Epic 2: Tech Engine (Estimativa Realista):** Integração GitHub e calculadora de riscos baseada em stack para orçamentos factíveis.
- **Epic 3: Portal do Cliente Ágil (Transparência):** Kanban de fluxo contínuo e sistema de aprovação de requisitos pelo cliente (Audit Log).
- **Epic 4: Cash Cycle (Fechamento):** Integração de pagamentos e aceite digital de sinal/milestones.

---

## 6. Epic Details (Stories & AC)

### Epic 1: Foundation & Infiltration Brain
#### Story 1.1 Setup & Auth
- **Como** Bruno, **quero** entrar via GitHub, **para** que o sistema conheça meu perfil técnico.
- **AC 1:** Supabase Auth (GitHub OAuth) funcionando.
- **AC 2:** Dashboard inicial em Dark Mode acessível.

#### Story 1.2 Extrator de Briefing
- **Como** Bruno, **quero** colar um texto de job, **para** extrair requisitos funcionais automaticamente.
- **AC 1:** LLM retorna JSON estruturado de requisitos a partir de texto bruto.
- **AC 2:** UI permite edição manual dos requisitos extraídos.

### Epic 2: Tech Engine
#### Story 2.1 Analisador de Stack (GitHub Sync)
- **Como** Bruno, **quero** sincronizar meus repositórios públicos, **para** mapear meu domínio tecnológico.
- **AC 1:** Job em background processa metadados (languages, activity).
- **AC 2:** Geração de "Tech Profile" interno para a Engine.

#### Story 2.2 Calculadora de Prazos (Cone da Incerteza)
- **Como** Bruno, **quero** ver o risco técnico de um job, **para** não prometer prazos impossíveis.
- **AC 1:** Cruzamento de requisitos vs. Tech Profile gera margem de segurança (X a Y dias).
- **AC 2:** Geração de proposta em Plain Text pronta para o Workana.

### Epic 3: Portal do Cliente Ágil
#### Story 3.1 Kanban de Fluxo Contínuo
- **Como** Bruno, **quero** mover tarefas entre colunas, **para** gerenciar a execução ágil.
- **AC 1:** Colunas (Backlog, Fazendo, Validação, Entregue).
- **AC 2:** Drag & drop persistido no banco de dados.

#### Story 3.2 Gate de Aprovação do Cliente
- **Como** Cliente, **quero** aprovar um card na coluna de Validação, **para** que a entrega seja oficializada.
- **AC 1:** Botão "Aprovar" move card para "Entregue" e gera log de auditoria.
- **AC 2:** Botão "Rejeitar" exige comentário e volta card para "Fazendo".

---

## 7. Next Steps

### UX Expert Prompt
> "Utilize este PRD para criar o design system 'Camaleão' e a arquitetura de informação do FreelanceFlow. Foco em uma UI 'Dev-First' estilo IDE (Dark Mode), navegação Ctrl+K e um Portal do Cliente extremamente elegante e transparente que facilite a aprovação de cards no Kanban."

### Architect Prompt
> "Projete a infraestrutura monorepo com Next.js e Supabase para suportar o modelo de dados de Kanban e o sistema de Auditoria de Aprovações do Cliente. Garanta que o Row Level Security (RLS) esteja pronto para escala multi-tenant (Step 2) e que as Edge Functions suportem o processamento de IA para as engines de proposta e estimativa."

---
— Morgan, planejando o futuro 📊
