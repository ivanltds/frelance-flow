# Project Brief: FreelanceFlow (2026)

## 1. Executive Summary
**Conceito:** O FreelanceFlow é o "Sócio Comercial Digital" para freelancers técnicos e micro-agências. Ele não é apenas um software de gestão, mas uma plataforma de **crescimento comercial** que automatiza a geração de propostas persuasivas, factíveis e baseadas em dados reais de código, resolvendo o "Vácuo Comercial" do desenvolvedor solo.

**Problema:** A baixa conversão de propostas em plataformas (média de 7/100) e a perda de tempo em orçamentos imprecisos que resultam em prejuízo ou "pagar para trabalhar".

**Proposta de Valor:** "Copiar/Colar -> Analisar -> Vencer". Transformamos o processo de vendas em uma análise técnica automatizada que gera confiança no cliente e rentabilidade para o freelancer.

---

## 2. Problem Statement
Freelancers seniores e pequenas consultorias técnicas (o "Bruno") perdem horas valiosas tentando converter leads em plataformas como Workana, 99Freelas e LinkedIn. 
- **Incerteza Técnica:** Dificuldade em estimar prazos para stacks novas ou briefs vagos.
- **Vácuo Comercial:** Falta de habilidades de persuasão e follow-up, resultando em propostas genéricas e ignoradas.
- **Amadorismo Percebido:** O uso de ferramentas generalistas (Bonsai/HoneyBook) com estética "lifestyle" que não ressoa com clientes B2B de tecnologia.

---

## 3. Proposed Solution: The "Technical Estimation Engine"
Uma Engine de IA que atua como um **Engenheiro de Vendas de Elite**:
- **GitHub Deep Sync:** Analisa o histórico de código do usuário para validar velocidade real e domínio de stack.
- **Context-Aware Proposals:** Gera orçamentos baseados no "Cone da Incerteza", prevendo riscos de aprendizado e margens de segurança.
- **Infiltration Workflow:** Fluxo otimizado para copiar briefings de plataformas e colar propostas matadoras de volta, atraindo o cliente para um **Portal Premium**.

---

## 4. Target Users
### 4.1 Primary: "Bruno, o Solo Dev/Designer"
- **Perfil:** Especialista técnico, odeia vender, busca autonomia e alta rentabilidade.
- **Dor:** Frustração com o "leilão" de preços e o tempo gasto em propostas sem retorno.
- **Objetivo:** Parecer uma operação profissional de engenharia e fechar projetos de alto ticket.

### 4.2 Secondary: "A Consultoria Boutique" (Step 2)
- **Perfil:** Times de 2-5 amigos técnicos sem braço comercial.
- **Necessidade:** Padronização de vendas e transparência na execução para o cliente.

---

## 5. MVP Scope (Phase 1)
### 5.1 Core Features (Must-Have)
- **Engine de Propostas:** Upload de PDF/Link e geração de orçamento inteligente.
- **GitHub Sync (Lite):** Extração de metadados para validação de experiência.
- **Portal do Cliente:** Dashboard de execução transparente com status de Sprints e prazos.
- **Interface Camaleão:** Personalizável (Dark Mode/Dev-First) com suporte a Markdown.
- **AI-SDR Follow-up:** Agente que rastreia abertura e envia lembretes contextuais.

### 5.2 Out of Scope (MVP)
- Gestão financeira complexa (taxas globais, contabilidade).
- Ferramentas de comunicação interna (Chat estilo Slack).
- Gestão de times acima de 5 pessoas.

---

## 6. Technical Considerations
- **Frontend:** Next.js (App Router) + Tailwind (Theming system).
- **Backend/Auth:** Supabase.
- **IA:** Integração com LLMs (Gemini/GPT-4o) para análise de código e texto.
- **E2E Testing:** Playwright.
- **UX:** Navegação por comando (Ctrl+K) e interface de alta performance.

---

## 7. Risks & Open Questions
- **Privacidade de Código:** Como garantir 100% de segurança ao analisar o GitHub do usuário? (Solução: Metadados locais).
- **Acurácia da IA:** Como a IA lida com estimativas de projetos "nunca feitos antes"? (Solução: Uso do Cone da Incerteza).
- **Fricção de Migração:** Como tirar o cliente da Workana para o nosso Portal sem violar Termos de Uso? (Solução: Focar na transparência e segurança pós-aceite).

---

## 8. Appendices
- **A. Market Research:** [Link para docs/market-research.md]
- **B. Competitive Analysis:** [Link para docs/competitor-analysis.md]

---
— Atlas, investigando a verdade 🔎
