---
name: "meusistemaonline — Variação B: Emerald & Mint Wave"
version: "1.0.0"
target: "nextjs"
mode: "dark"
tokens:
  primitives:
    mint:
      50: "#E6FFF9"
      100: "#BDFFF0"
      200: "#85FFE5"
      300: "#4DFFDA"
      400: "#1FFAD5"
      500: "#00F5D4"
      600: "#00C9AE"
      700: "#009985"
      800: "#006B5D"
      900: "#003D35"
    emerald:
      50: "#E6FFF5"
      100: "#BDFFE5"
      200: "#85FFD0"
      300: "#4DFFBA"
      400: "#1AF5A8"
      500: "#00E599"
      600: "#00B87A"
      700: "#008A5C"
      800: "#005E3E"
      900: "#003624"
    neutral_dark:
      50: "#F8FAFC"
      100: "#CBD5E1"
      200: "#94A3B8"
      300: "#64748B"
      400: "#475569"
      500: "#1E2F3A"
      600: "#121C24"
      700: "#0A1E20"
      800: "#0A1118"
      900: "#081016"
    brand_accents:
      ocean_blue: "#0096C7"
      pure_white: "#FFFFFF"
    status_base:
      emerald_500: "#00E599"
      amber_400: "#FBBF24"
      red_400: "#F87171"
  semantic:
    background:
      canvas: "#0A1118"
      deep: "#081016"
    surface:
      default: "#121C24"
      elevated: "#1E2F3A"
      glow_start: "#0A1E20"
      glow_end: "#081016"
    text:
      primary: "#FFFFFF"
      secondary: "#CBD5E1"
      muted: "#94A3B8"
      meta_large_only: "#64748B"
    border:
      subtle: "#1E2F3A"
      strong: "#334155"
      accent_glow: "#00F5D4"
    accent:
      primary: "#00F5D4"
      secondary: "#00E599"
      gradient_flow: "linear-gradient(90deg, #0096C7 0%, #00E599 50%, #00F5D4 100%)"
    action:
      primary_bg: "#00F5D4"
      primary_hover: "#1FFAD5"
      primary_text: "#081016"
      secondary_bg: "#121C24"
      secondary_text: "#FFFFFF"
    focus:
      ring: "#00F5D4"
    status:
      success: "#00E599"
      on_success: "#081016"
      warning: "#FBBF24"
      on_warning: "#081016"
      error: "#F87171"
      on_error: "#081016"
---

# DESIGN.md — Variação B: Emerald & Mint Wave

Direção visual limpa, fluida e tecnológica com tons de menta e esmeralda sobre fundo oceânico escuro. Esta especificação contém exclusivamente os tokens da **Variação B**.

---

## 1. Tokens Semânticos (Onde Aplicar)

| Token Semântico | Nome da Cor | HEX Exato | Papel Semântico | Onde Aplicar no Next.js |
| :--- | :--- | :--- | :--- | :--- |
| `background.canvas` | Midnight Teal-Navy | `#0A1118` | Fundo principal da página | `<body>`, `<main>` e seções de largura total |
| `background.deep` | Deep Abyss | `#081016` | Fundo profundo de contraste | Blocos internos, modais, inputs e rodapé |
| `surface.default` | Surface Dark | `#121C24` | Superfície de cards | Cards de funcionalidades, navbar e containers |
| `surface.elevated` | Elevated Teal-Slate | `#1E2F3A` | Superfície elevada / hover | Menus suspensos, tooltips e cards em hover |
| `text.primary` | Pure White | `#FFFFFF` | Texto principal | Títulos `<h1>`–`<h3>`, parágrafos principais e labels |
| `text.secondary` | Text Muted | `#CBD5E1` | Texto auxiliar | Subtítulos, descrições e itens de lista |
| `text.muted` | Soft Slate | `#94A3B8` | Texto auxiliar acessível | Metadados em corpo pequeno (`>= 12px`) |
| `text.meta_large_only` | Slate / Meta | `#64748B` | Metadado discreto | Apenas placeholders, divisores ou texto `>= 18px` |
| `border.subtle` | Subtle Teal Border | `#1E2F3A` | Borda padrão | Divisores `1px` e bordas de cards/inputs |
| `border.strong` | Strong Slate Border | `#334155` | Borda ativa/hover | Contorno de inputs em hover e tabelas |
| `accent.primary` | Mint Wave | `#00F5D4` | Acento principal | Destaques de marca, ícones ativos e links |
| `accent.secondary` | Emerald Green | `#00E599` | Acento secundário | Badges, tags e indicadores de status |
| `action.primary_bg` | Mint Wave | `#00F5D4` | Fundo de ação primária | Botão CTA principal (`Começar agora`, `Simular`) |
| `action.primary_text` | Deep Abyss | `#081016` | Texto sobre ação primária | Rótulo de botões sólidos em `#00F5D4` |
| `focus.ring` | Mint Wave | `#00F5D4` | Anel de foco (`focus-visible`) | `outline` / `ring-2` em navegação por teclado |
| `status.success` | Emerald Green | `#00E599` | Estado de sucesso | Confirmações de envio, selos `Pass AAA/AA` |
| `status.warning` | Amber Warning | `#FBBF24` | Estado de aviso | Alertas de atenção e prazos |
| `status.error` | Coral Error | `#F87171` | Estado de erro | Mensagens de validação de formulário |

---

## 2. Auditoria de Contraste WCAG AA (4.5:1 texto normal · 3:1 texto grande)

| Combinação (Texto sobre Fundo) | Razão Estimada | Status WCAG | Recomendação |
| :--- | :--- | :--- | :--- |
| `#FFFFFF` sobre `#081016` / `#121C24` | `19.2:1` / `16.4:1` | **Pass AAA** | Ideal para títulos e corpo de texto. |
| `#CBD5E1` sobre `#081016` / `#121C24` | `13.2:1` / `11.3:1` | **Pass AAA** | Seguro para textos auxiliares e descrições. |
| `#00F5D4` sobre `#081016` | `13.8:1` | **Pass AAA** | Excelente contraste para links e destaques. |
| `#081016` sobre `#00F5D4` (Botão CTA) | `13.8:1` | **Pass AAA** | Sempre use texto escuro `#081016` no botão menta. |
| `#FFFFFF` sobre `#00F5D4` (Botão CTA) | `1.4:1` | **Falha crítica** | **Alternativa obrigatória:** use `#081016` como cor do texto sobre `#00F5D4`. |
| `#64748B` sobre `#081016` / `#121C24` | `4.1:1` / `3.4:1` | **Falha AA normal** | **Alternativa:** use `#94A3B8` (`6.7:1`) para texto pequeno e restrinja `#64748B` a ícones/bordas. |

---

## 3. Como Usar no Next.js (App Router + Tailwind CSS)

1. **Defina as variáveis CSS** em `app/globals.css` a partir do bloco `semantic`:
   ```css
   :root {
     --bg-canvas: #0A1118;
     --bg-deep: #081016;
     --surface-default: #121C24;
     --text-primary: #FFFFFF;
     --text-secondary: #CBD5E1;
     --text-muted: #94A3B8;
     --border-subtle: #1E2F3A;
     --accent-primary: #00F5D4;
     --accent-secondary: #00E599;
     --focus-ring: #00F5D4;
   }
   ```
2. **Mapeie no `tailwind.config.ts`** usando `var(--...)` em `theme.extend.colors` para aplicar os tokens semânticos de forma consistente em páginas e componentes do Next.js.
