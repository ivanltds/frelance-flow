# FreelanceFlow: Front-end Specification (UX/UI)

## 1. Design Vision: "The Camaleon System"
Uma interface de alta performance, **Dev-First**, que transita entre um ambiente de trabalho técnico (IDE Style) para o freelancer e um portal de negócios elegante para o cliente.

---

## 2. Design Tokens (Atomic Foundation)

### 2.1 Typography
- **Primary (UI):** `Inter` (Sans-serif) para legibilidade de interface.
- **Technical (Data/Code):** `JetBrains Mono` ou `Fira Code` para estimativas, requisitos e propostas.
- **Scale:** Modular scale baseada em `1rem (16px)`.

### 2.2 Color System (Semantic)
| Token | Description | One Dark (Default) |
| :--- | :--- | :--- |
| `--bg-app` | Fundo principal da aplicação | `#282c34` |
| `--bg-surface` | Superfícies de cards e modais | `#21252b` |
| `--fg-primary` | Texto principal | `#abb2bf` |
| `--accent` | Cor de destaque e ações | `#61afef` |
| `--status-success` | Sucesso e aprovações | `#98c379` |
| `--status-warning` | Riscos técnicos (Cone da Incerteza) | `#e5c07b` |
| `--status-error` | Erros e bloqueios | `#e06c75` |

### 2.3 Spacing & Grid
- **Base Unit:** `4px`.
- **Grid:** Layout de alta densidade no Dashboard, layout "arejado" no Portal do Cliente.
- **Radius:** `6px` (Modern/Sharp).

---

## 3. Interaction Paradigms

### 3.1 Command Palette (Ctrl+K)
- **Library:** `cmdk`.
- **Scope:** Universal Search (Ações + Projetos + Leads).
- **UX:** Foco instantâneo e feedback visual de seleção.

### 3.2 Markdown Editor
- **Engine:** `React-Markdown` com suporte a syntax highlighting.
- **Layout:** Split-view (Editor | Preview) com sincronização de scroll.

---

## 4. Core Components (Atomic Design)

### 4.1 Atoms
- **Buttons:** Variantes `Primary` (Solid), `Secondary` (Ghost), `Outline`.
- **Inputs:** Minimalistas, sem bordas pesadas, foco em tipografia.
- **Badges:** Pequenos indicadores de status com cores semânticas.

### 4.2 Molecules
- **Kanban Card:** Compacto no Dashboard, expansível com detalhes no Portal.
- **Requirement Item:** Linha de requisito com checkbox de "Aprovação do Cliente".
- **Risk Indicator:** Tooltip informativo sobre complexidade técnica.

### 4.3 Organisms
- **Agile Kanban Board:** Fluxo contínuo (Backlog -> Doing -> Review -> Done).
- **The Infiltrator Sidebar:** Sidebar colapsável focada em navegação rápida entre leads.
- **Client Portal Header:** Branding white-label (Logo do Bruno + Cores do Projeto).

---

## 5. Mobile Strategy
- **Navigation:** Bottom bar para ações rápidas.
- **Kanban:** Accordion View (Lista vertical por colunas).
- **Proposals:** Visualização otimizada para leitura (foco no conteúdo, não no editor).

---

## 6. Implementation Notes for Dev
- **Framework:** Next.js 16 (App Router).
- **Styling:** Tailwind CSS v4.
- **Components:** Shadcn/UI (Radix-based) para base de acessibilidade.
- **Animations:** Framer Motion para transições de estado e micro-interações.

---
— Uma, desenhando com empatia 💝
