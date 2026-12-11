---
name: "meusistemaonline — Variação D: Acid Yellow & Teal"
version: "1.0.0"
target: "nextjs"
mode: "dark"
tokens:
  primitives:
    acid_lime:
      50: "#FAFFE6"
      100: "#F2FFBD"
      200: "#E8FF85"
      300: "#DFFF4D"
      400: "#D9FF1A"
      500: "#D4FF00"
      600: "#A9CC00"
      700: "#7E9900"
      800: "#546600"
      900: "#2F3800"
    teal:
      50: "#E6FCFF"
      100: "#BDF7FF"
      200: "#85F0FF"
      300: "#4DE9FF"
      400: "#1FE4FF"
      500: "#00E5FF"
      600: "#00B8CC"
      700: "#008A99"
      800: "#005D66"
      900: "#00343B"
    neutral_dark:
      50: "#F8FAFC"
      100: "#CBD5E1"
      200: "#94A3B8"
      300: "#64748B"
      400: "#475569"
      500: "#23323D"
      600: "#131C24"
      700: "#0E1F21"
      800: "#0B1015"
      900: "#081014"
    brand_accents:
      lime_green: "#38EF7D"
      pure_white: "#FFFFFF"
    status_base:
      lime_500: "#38EF7D"
      amber_400: "#FBBF24"
      red_400: "#F87171"
  semantic:
    background:
      canvas: "#0B1015"
      deep: "#081014"
    surface:
      default: "#131C24"
      elevated: "#23323D"
      glow_start: "#0E1F21"
      glow_end: "#081014"
    text:
      primary: "#FFFFFF"
      secondary: "#CBD5E1"
      muted: "#94A3B8"
      meta_large_only: "#64748B"
    border:
      subtle: "#23323D"
      strong: "#334155"
      accent_glow: "#D4FF00"
    accent:
      primary: "#D4FF00"
      secondary: "#00E5FF"
      gradient_flow: "linear-gradient(90deg, #D4FF00 0%, #38EF7D 50%, #00E5FF 100%)"
    action:
      primary_bg: "#D4FF00"
      primary_hover: "#DFFF4D"
      primary_text: "#081014"
      secondary_bg: "#131C24"
      secondary_text: "#FFFFFF"
    focus:
      ring: "#00E5FF"
    status:
      success: "#38EF7D"
      on_success: "#081014"
      warning: "#FBBF24"
      on_warning: "#081014"
      error: "#F87171"
      on_error: "#081014"
---

# DESIGN.md — Variação D: Acid Yellow & Teal

Direção visual de alto contraste cyber-tech com amarelo ácido e ciano-turquesa sobre fundo escuro. Esta especificação contém exclusivamente os tokens da **Variação D**.

---

## 1. Tokens Semânticos (Onde Aplicar)

| Token Semântico | Nome da Cor | HEX Exato | Papel Semântico | Onde Aplicar no Next.js |
| :--- | :--- | :--- | :--- | :--- |
| `background.canvas` | Midnight Teal-Charcoal | `#0B1015` | Fundo principal da página | `<body>`, `<main>` e áreas de conteúdo |
| `background.deep` | Deep Cyan Void | `#081014` | Fundo profundo de contraste | Blocos internos, modais, inputs e sidebar |
| `surface.default` | Surface Dark | `#131C24` | Superfície de cards | Cards de métricas, navbar e containers |
| `surface.elevated` | Elevated Slate-Teal | `#23323D` | Superfície elevada / hover | Menus suspensos, tooltips e linhas em hover |
| `text.primary` | Pure White | `#FFFFFF` | Texto principal | Títulos `<h1>`–`<h3>`, valores numéricos e labels |
| `text.secondary` | Text Muted | `#CBD5E1` | Texto auxiliar | Subtítulos, descrições e itens de lista |
| `text.muted` | Soft Slate | `#94A3B8` | Texto auxiliar acessível | Metadados em corpo pequeno (`>= 12px`) |
| `text.meta_large_only` | Slate / Meta | `#64748B` | Metadado discreto | Apenas placeholders, divisores ou texto `>= 18px` |
| `border.subtle` | Subtle Slate-Teal | `#23323D` | Borda padrão | Divisores `1px` e bordas de cards/inputs |
| `border.strong` | Strong Slate Border | `#334155` | Borda ativa/hover | Contorno de inputs em hover e tabelas |
| `accent.primary` | Acid Yellow | `#D4FF00` | Acento principal | Destaques de marca, KPIs críticos e links |
| `accent.secondary` | Electric Teal | `#00E5FF` | Acento secundário | Badges, gráficos e indicadores de UI |
| `action.primary_bg` | Acid Yellow | `#D4FF00` | Fundo de ação primária | Botão CTA principal |
| `action.primary_text` | Deep Cyan Void | `#081014` | Texto sobre ação primária | Rótulo de botões sólidos em `#D4FF00` |
| `focus.ring` | Electric Teal | `#00E5FF` | Anel de foco (`focus-visible`) | `outline` / `ring-2` em navegação por teclado |
| `status.success` | Lime Green | `#38EF7D` | Estado de sucesso | Confirmações de envio, selos `Pass AAA/AA` |
| `status.warning` | Amber Warning | `#FBBF24` | Estado de aviso | Alertas de atenção e prazos |
| `status.error` | Coral Error | `#F87171` | Estado de erro | Mensagens de validação de formulário |

---

## 2. Auditoria de Contraste WCAG AA (4.5:1 texto normal · 3:1 texto grande)

| Combinação (Texto sobre Fundo) | Razão Estimada | Status WCAG | Recomendação |
| :--- | :--- | :--- | :--- |
| `#FFFFFF` sobre `#081014` / `#131C24` | `19.3:1` / `16.3:1` | **Pass AAA** | Ideal para títulos e corpo de texto. |
| `#CBD5E1` sobre `#081014` / `#131C24` | `13.3:1` / `11.2:1` | **Pass AAA** | Seguro para textos auxiliares e descrições. |
| `#D4FF00` sobre `#081014` | `16.5:1` | **Pass AAA** | Altíssimo contraste para destaques e KPIs. |
| `#081014` sobre `#D4FF00` (Botão CTA) | `16.5:1` | **Pass AAA** | Sempre use texto escuro `#081014` no botão amarelo ácido. |
| `#FFFFFF` sobre `#D4FF00` (Botão CTA) | `1.1:1` | **Falha crítica** | **Alternativa obrigatória:** nunca use texto branco sobre `#D4FF00`; use `#081014`. |
| `#64748B` sobre `#081014` / `#131C24` | `4.1:1` / `3.4:1` | **Falha AA normal** | **Alternativa:** use `#94A3B8` (`6.7:1`) para texto pequeno e restrinja `#64748B` a ícones/bordas. |

---

## 3. Como Usar no Next.js (App Router + Tailwind CSS)

1. **Defina as variáveis CSS** em `app/globals.css` a partir do bloco `semantic`:
   ```css
   :root {
     --bg-canvas: #0B1015;
     --bg-deep: #081014;
     --surface-default: #131C24;
     --text-primary: #FFFFFF;
     --text-secondary: #CBD5E1;
     --text-muted: #94A3B8;
     --border-subtle: #23323D;
     --accent-primary: #D4FF00;
     --accent-secondary: #00E5FF;
     --focus-ring: #00E5FF;
   }
   ```
2. **Mapeie no `tailwind.config.ts`** usando `var(--...)` em `theme.extend.colors` para aplicar os tokens semânticos em todo o projeto Next.js.
