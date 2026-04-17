# FreelanceFlow: Full-Stack Architecture (Aria)

## 1. System Vision
Um sistema distribuído e resiliente, focado em **Lead-to-Cash**, que utiliza IA para reduzir o vácuo comercial do freelancer e Realtime para transparência na execução.

---

## 2. Technology Stack (The "Modern Solo" Stack)
- **Frontend Framework:** Next.js 16 (App Router) + Tailwind CSS v4.
- **Backend / BaaS:** Supabase (PostgreSQL, Auth, Realtime, Storage).
- **AI Infrastructure:** Vercel AI SDK + Google Gemini 1.5/2.0 (Edge Functions).
- **Data Intelligence:** Supabase pgvector para busca semântica de portfólio.
- **Testing & Quality:** Playwright (E2E), Vitest (Unit), CodeRabbit (Arch Review).

---

## 3. Data Architecture (Dara's Blueprint)

### 3.1 Core Schema (PostgreSQL)
- `profiles`: Metadados do freelancer e `vector_embeddings` de skills.
- `leads`: Histórico de briefings capturados e propostas (versões).
- `projects`: Configurações de branding, links de portal e `billing_type`.
- `milestones`: Entidades de faturamento que agrupam tarefas.
- `tasks`: Cards do Kanban (Backlog, Doing, Review, Done) com Realtime habilitado.
- `audit_logs`: Registros imutáveis de aprovação do cliente.

### 3.2 Security Layer (RLS)
- **Freelancer Policy:** Acesso total a projetos onde `owner_id = auth.uid()`.
- **Client Policy:** Acesso de leitura (e escrita em logs/comentários) via `Magic Token` validado por RLS para o `project_id` específico.

---

## 4. Service Architecture (Modular Monolith)

### 4.1 Infiltration Brain (Edge)
- Orquestrador de IA que recebe o briefing, busca no `pgvector` projetos similares e gera a proposta matadora via Streaming.

### 4.2 Agile Kanban (Realtime)
- Utilização de `Supabase Realtime` para sincronização de estados dos cards entre o dashboard do Bruno e o Portal do Cliente.

### 4.3 Execution Pipeline
1. **Lead Capture:** Scraper/Paste -> Extrator de Requisitos.
2. **Estimation:** Tech Profile + Briefing -> Cone da Incerteza.
3. **Execution:** Kanban Flow -> Client Approval Gate.
4. **Closing:** Milestone Approval -> Automated Billing.

---

## 5. Deployment & Infrastructure
- **Hosting:** Vercel (Frontend & Edge Functions).
- **Database/Auth:** Supabase Cloud.
- **Monitoring:** Vercel Analytics + Supabase Logs.

---
— Aria, arquitetando o futuro 🏗️
