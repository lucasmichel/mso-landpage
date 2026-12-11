---
name: "meusistemaonline — Variação C: Retro Synthwave & Electric Violet"
version: "1.0.0"
target: "nextjs"
mode: "dark"
tokens:
  primitives:
    pink:
      50: "#FFF0F6"
      100: "#FFD6E7"
      200: "#FFADD2"
      300: "#FF85B3"
      400: "#FF5794"
      500: "#FF2D75"
      600: "#DB1F60"
      700: "#B0144A"
      800: "#820D36"
      900: "#520721"
    purple:
      50: "#F5EBFF"
      100: "#E4CCFF"
      200: "#C799FF"
      300: "#AA66FF"
      400: "#9447EB"
      500: "#8B26B2"
      600: "#7B2CBF"
      700: "#5E17EB"
      800: "#43127A"
      900: "#270B47"
    neutral_dark:
      50: "#F8FAFC"
      100: "#CBD5E1"
      200: "#94A3B8"
      300: "#64748B"
      400: "#475569"
      500: "#2D2545"
      600: "#191226"
      700: "#170E26"
      800: "#0D0A15"
      900: "#0D0A14"
    brand_accents:
      deep_magenta: "#8B26B2"
      electric_violet: "#5E17EB"
      pure_white: "#FFFFFF"
    status_base:
      emerald_400: "#34D399"
      amber_400: "#FBBF24"
      red_400: "#FB7185"
  semantic:
    background:
      canvas: "#0D0A15"
      deep: "#0D0A14"
    surface:
      default: "#191226"
      elevated: "#2D2545"
      glow_start: "#170E26"
      glow_end: "#0D0A14"
    text:
      primary: "#FFFFFF"
      secondary: "#CBD5E1"
      muted: "#94A3B8"
      meta_large_only: "#64748B"
    border:
      subtle: "#2D2545"
      strong: "#475569"
      accent_glow: "#FF2D75"
    accent:
      primary: "#FF2D75"
      secondary: "#7B2CBF"
      gradient_flow: "linear-gradient(90deg, #FF2D75 0%, #8B26B2 50%, #5E17EB 100%)"
    action:
      primary_bg: "#FF2D75"
      primary_hover: "#FF5794"
      primary_text: "#FFFFFF"
      primary_text_accessible_alt: "#0D0A14"
      secondary_bg: "#191226"
      secondary_text: "#FFFFFF"
    focus:
      ring: "#FF2D75"
    status:
      success: "#34D399"
      on_success: "#0D0A14"
      warning: "#FBBF24"
      on_warning: "#0D0A14"
      error: "#FB7185"
      on_error: "#0D0A14"
---

# DESIGN.md — Variação C: Retro Synthwave & Electric Violet

Direção visual vibrante em neon rosa e violeta elétrico sobre fundo noturno profundo. Esta especificação contém exclusivamente os tokens da **Variação C**.

---

## 1. Tokens Semânticos (Onde Aplicar)

| Token Semântico | Nome da Cor | HEX Exato | Papel Semântico | Onde Aplicar no Next.js |
| :--- | :--- | :--- | :--- | :--- |
| `background.canvas` | Midnight Violet-Navy | `#0D0A15` | Fundo principal da página | `<body>`, `<main>` e seções de largura total |
| `background.deep` | Deep Void | `#0D0A14` | Fundo profundo de contraste | Blocos internos, modais, inputs e rodapé |
| `surface.default` | Surface Dark | `#191226` | Superfície de cards | Cards de funcionalidades, navbar e containers |
| `surface.elevated` | Elevated Violet | `#2D2545` | Superfície elevada / hover | Menus suspensos, tooltips e cards em hover |
| `text.primary` | Pure White | `#FFFFFF` | Texto principal | Títulos `<h1>`–`<h3>`, parágrafos principais e labels |
| `text.secondary` | Text Muted | `#CBD5E1` | Texto auxiliar | Subtítulos, descrições e itens de lista |
| `text.muted` | Soft Slate | `#94A3B8` | Texto auxiliar acessível | Metadados em corpo pequeno (`>= 12px`) |
| `text.meta_large_only` | Slate / Meta | `#64748B` | Metadado discreto | Apenas placeholders, divisores ou texto `>= 18px` |
| `border.subtle` | Subtle Violet Border | `#2D2545` | Borda padrão | Divisores `1px` e bordas de cards/inputs |
| `border.strong` | Strong Slate Border | `#475569` | Borda ativa/hover | Contorno de inputs em hover e tabelas |
| `accent.primary` | Synth Pink | `#FF2D75` | Acento principal | Destaques de marca, ícones ativos e links |
| `accent.secondary` | Electric Violet | `#7B2CBF` | Acento secundário | Badges, tags e gradientes de apoio |
| `action.primary_bg` | Synth Pink | `#FF2D75` | Fundo de ação primária | Botão CTA principal |
| `action.primary_text` | Pure White / Deep Void | `#FFFFFF` / `#0D0A14` | Texto sobre ação primária | Ver auditoria WCAG abaixo para texto normal vs. grande |
| `focus.ring` | Synth Pink | `#FF2D75` | Anel de foco (`focus-visible`) | `outline` / `ring-2` em navegação por teclado |
| `status.success` | Emerald Success | `#34D399` | Estado de sucesso | Confirmações de envio, selos `Pass AAA/AA` |
| `status.warning` | Amber Warning | `#FBBF24` | Estado de aviso | Alertas de atenção e prazos |
| `status.error` | Rose Error | `#FB7185` | Estado de erro | Mensagens de validação de formulário |

---

## 2. Auditoria de Contraste WCAG AA (4.5:1 texto normal · 3:1 texto grande)

| Combinação (Texto sobre Fundo) | Razão Estimada | Status WCAG | Recomendação |
| :--- | :--- | :--- | :--- |
| `#FFFFFF` sobre `#0D0A14` / `#191226` | `19.6:1` / `17.1:1` | **Pass AAA** | Ideal para títulos e corpo de texto. |
| `#CBD5E1` sobre `#0D0A14` / `#191226` | `13.5:1` / `11.8:1` | **Pass AAA** | Seguro para textos auxiliares e descrições. |
| `#FF2D75` sobre `#0D0A14` | `5.3:1` | **Pass AA** | Aprovado para links, destaques e rótulos sobre fundo escuro. |
| `#FFFFFF` sobre `#FF2D75` (Botão CTA) | `3.7:1` | **Apenas texto grande (`>= 18px` bold)** | **Alternativa para texto normal:** use `#0D0A14` sobre `#FF2D75` (`5.3:1` AA) ou escureça o botão para `#C91858` com `#FFFFFF` (`5.1:1` AA). |
| `#E4CCFF` sobre `#7B2CBF` (Tag Ativa) | `5.2:1` | **Pass AA** | Aprovado para badges e tags secundárias. |
| `#64748B` sobre `#0D0A14` / `#191226` | `4.2:1` / `3.6:1` | **Falha AA normal** | **Alternativa:** use `#94A3B8` (`6.8:1`) para texto pequeno e restrinja `#64748B` a ícones/bordas. |

---

## 3. Como Usar no Next.js (App Router + Tailwind CSS)

1. **Defina as variáveis CSS** em `app/globals.css` a partir do bloco `semantic`:
   ```css
   :root {
     --bg-canvas: #0D0A15;
     --bg-deep: #0D0A14;
     --surface-default: #191226;
     --text-primary: #FFFFFF;
     --text-secondary: #CBD5E1;
     --text-muted: #94A3B8;
     --border-subtle: #2D2545;
     --accent-primary: #FF2D75;
     --accent-secondary: #7B2CBF;
     --focus-ring: #FF2D75;
   }
   ```
2. **Mapeie no `tailwind.config.ts`** usando `var(--...)` em `theme.extend.colors` para compartilhar tokens em layouts e componentes do Next.js.
