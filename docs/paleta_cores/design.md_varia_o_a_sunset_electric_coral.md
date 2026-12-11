---
name: "meusistemaonline — Variação A: Sunset & Electric Coral"
version: "1.0.0"
target: "nextjs"
mode: "dark"
tokens:
  primitives:
    coral:
      50: "#FFF1EE"
      100: "#FFDCD4"
      200: "#FFB8A8"
      300: "#FF937B"
      400: "#FF7657"
      500: "#FF5E3A"
      600: "#DB4626"
      700: "#B03318"
      800: "#82230E"
      900: "#521406"
    orange_gold:
      50: "#FFF7E6"
      100: "#FFE8BD"
      200: "#FFD585"
      300: "#FFC04D"
      400: "#FFAC24"
      500: "#FF9900"
      600: "#DB7F00"
      700: "#AD6200"
      800: "#7D4500"
      900: "#4D2900"
    neutral_dark:
      50: "#F8FAFC"
      100: "#CBD5E1"
      200: "#94A3B8"
      300: "#64748B"
      400: "#475569"
      500: "#2E2538"
      600: "#1D1624"
      700: "#1A0E18"
      800: "#0E0B16"
      900: "#0F0C15"
    brand_accents:
      sunset_pink_orange: "#FF2E93"
      warm_gold: "#FFAA00"
      pure_white: "#FFFFFF"
    status_base:
      emerald_400: "#34D399"
      amber_400: "#FFAA00"
      red_400: "#FF4D4F"
  semantic:
    background:
      canvas: "#0E0B16"
      deep: "#0F0C15"
    surface:
      default: "#1D1624"
      elevated: "#2E2538"
      glow_start: "#1A0E18"
      glow_end: "#0F0C15"
    text:
      primary: "#FFFFFF"
      secondary: "#CBD5E1"
      muted: "#94A3B8"
      meta_large_only: "#64748B"
    border:
      subtle: "#2E2538"
      strong: "#475569"
      accent_glow: "#FF5E3A"
    accent:
      primary: "#FF5E3A"
      secondary: "#FF9900"
      gradient_flow: "linear-gradient(90deg, #FF2E93 0%, #FF5E3A 50%, #FFAA00 100%)"
    action:
      primary_bg: "#FF5E3A"
      primary_hover: "#FF7657"
      primary_text: "#0F0C15"
      secondary_bg: "#1D1624"
      secondary_text: "#FFFFFF"
    focus:
      ring: "#FF9900"
    status:
      success: "#34D399"
      on_success: "#0F0C15"
      warning: "#FFAA00"
      on_warning: "#0F0C15"
      error: "#FF4D4F"
      on_error: "#0F0C15"
---

# DESIGN.md — Variação A: Sunset & Electric Coral

Direção visual escura, acolhedora e energética para o site institucional e landing pages da **meusistemaonline**. Esta especificação contém exclusivamente os tokens da **Variação A**.

---

## 1. Tokens Semânticos (Onde Aplicar)

| Token Semântico | Nome da Cor | HEX Exato | Papel Semântico | Onde Aplicar no Next.js |
| :--- | :--- | :--- | :--- | :--- |
| `background.canvas` | Midnight Navy-Charcoal | `#0E0B16` | Fundo principal da página | `<body>`, `<main>` e seções de largura total |
| `background.deep` | Deep Obsidian | `#0F0C15` | Fundo profundo de contraste | Blocos internos, modais, inputs e rodapé |
| `surface.default` | Surface Dark | `#1D1624` | Superfície de cards | Cards de funcionalidades, navbar e containers |
| `surface.elevated` | Elevated Plum | `#2E2538` | Superfície elevada / hover | Menus suspensos, tooltips e cards em hover |
| `text.primary` | Pure White | `#FFFFFF` | Texto principal | Títulos `<h1>`–`<h3>`, parágrafos principais e labels |
| `text.secondary` | Text Muted | `#CBD5E1` | Texto auxiliar | Subtítulos, descrições e itens de lista |
| `text.muted` | Soft Slate | `#94A3B8` | Texto auxiliar acessível | Metadados em corpo pequeno (`>= 12px`) |
| `text.meta_large_only` | Slate / Meta | `#64748B` | Metadado discreto | Apenas placeholders, divisores ou texto `>= 18px` |
| `border.subtle` | Subtle Plum Border | `#2E2538` | Borda padrão | Divisores `1px` e bordas de cards/inputs |
| `border.strong` | Strong Slate Border | `#475569` | Borda ativa/hover | Contorno de inputs em hover e tabelas |
| `accent.primary` | Electric Coral | `#FF5E3A` | Acento principal | Destaques de marca, ícones ativos e links |
| `accent.secondary` | Sunset Gold | `#FF9900` | Acento secundário | Badges, tags e indicadores secundários |
| `action.primary_bg` | Electric Coral | `#FF5E3A` | Fundo de ação primária | Botão CTA principal (`Pedir orçamento`, `Começar`) |
| `action.primary_text` | Deep Obsidian | `#0F0C15` | Texto sobre ação primária | Rótulo de botões sólidos em `#FF5E3A` |
| `focus.ring` | Sunset Gold | `#FF9900` | Anel de foco (`focus-visible`) | `outline` / `ring-2` em navegação por teclado |
| `status.success` | Emerald Success | `#34D399` | Estado de sucesso | Confirmações de envio, selos `Pass AAA/AA` |
| `status.warning` | Warm Amber | `#FFAA00` | Estado de aviso | Alertas de atenção e prazos |
| `status.error` | Coral Red | `#FF4D4F` | Estado de erro | Mensagens de validação de formulário |

---

## 2. Auditoria de Contraste WCAG AA (4.5:1 texto normal · 3:1 texto grande)

| Combinação (Texto sobre Fundo) | Razão Estimada | Status WCAG | Recomendação |
| :--- | :--- | :--- | :--- |
| `#FFFFFF` sobre `#0F0C15` / `#1D1624` | `19.4:1` / `16.8:1` | **Pass AAA** | Ideal para títulos e corpo de texto. |
| `#CBD5E1` sobre `#0F0C15` / `#1D1624` | `13.4:1` / `11.5:1` | **Pass AAA** | Seguro para textos auxiliares e descrições. |
| `#FF5E3A` sobre `#0F0C15` | `6.1:1` | **Pass AA** | Aprovado para links, rótulos e texto grande. |
| `#FF9900` sobre `#0F0C15` | `8.8:1` | **Pass AAA** | Aprovado para badges e destaques. |
| `#0F0C15` sobre `#FF5E3A` (Botão CTA) | `6.1:1` | **Pass AA** | Use texto escuro `#0F0C15` no botão coral. |
| `#FFFFFF` sobre `#FF5E3A` (Botão CTA) | `3.1:1` | **Falha AA normal** | **Alternativa:** use `#0F0C15` como texto do botão ou escureça o botão para `#C93B1B` (4.6:1). |
| `#64748B` sobre `#0F0C15` / `#1D1624` | `4.1:1` / `3.5:1` | **Falha AA normal** | **Alternativa:** use `#94A3B8` (`6.7:1`) para texto pequeno e restrinja `#64748B` a ícones/bordas. |

---

## 3. Como Usar no Next.js (App Router + Tailwind CSS)

1. **Defina as variáveis CSS** em `app/globals.css` a partir do bloco `semantic`:
   ```css
   :root {
     --bg-canvas: #0E0B16;
     --bg-deep: #0F0C15;
     --surface-default: #1D1624;
     --text-primary: #FFFFFF;
     --text-secondary: #CBD5E1;
     --text-muted: #94A3B8;
     --border-subtle: #2E2538;
     --accent-primary: #FF5E3A;
     --accent-secondary: #FF9900;
     --focus-ring: #FF9900;
   }
   ```
2. **Mapeie no `tailwind.config.ts`** usando `var(--...)` em `theme.extend.colors` para reutilizar classes como `bg-canvas`, `bg-surface-default`, `text-primary`, `border-subtle` e `ring-focus` em todos os componentes React.
