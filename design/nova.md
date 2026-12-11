---
name: NamasteGo, Global MBA Guidance
colors:
  surface: "#f7f9fc"
  surface-dim: "#eef2f7"
  surface-bright: "#ffffff"
  surface-container-lowest: "#ffffff"
  surface-container-low: "#f1f5fa"
  surface-container: "#e6edf5"
  surface-container-high: "#d3dde9"
  surface-container-highest: "#a9b8ca"
  on-surface: "#172b3a"
  on-surface-variant: "#5b6678"
  outline: "#a9b8ca"
  outline-variant: "#d9e1ec"
  surface-tint: "#176b87"
  primary: "#10243a"
  accent: "#176b87"
  on-primary: "#ffffff"
  primary-container: "#e6edf5"
  on-primary-container: "#10243a"
  secondary: "#5b6678"
  on-secondary: "#ffffff"
  secondary-container: "#eef2f7"
  on-secondary-container: "#10243a"
  tertiary: "#c8a96b"
  on-tertiary: "#10243a"
  tertiary-container: "#f4ecdc"
  on-tertiary-container: "#5a4520"
  error: "#b42318"
  on-error: "#ffffff"
  error-container: "#fddbd7"
  on-error-container: "#641b16"
  success: "#2f6b4f"
  on-success: "#ffffff"
  success-container: "#dcefe4"
  on-success-container: "#173d2b"
  warning: "#9a621b"
  on-warning: "#ffffff"
  warning-container: "#f8e7c8"
  on-warning-container: "#59370d"
  info: "#176b87"
  on-info: "#ffffff"
  info-container: "#dcedf3"
  on-info-container: "#0d3d4d"
  background: "#f7f9fc"
  on-background: "#172b3a"
  brand-primary: "#10243a"
  brand-accent: "#176b87"
  brand-dark: "#10243a"
  brand-light: "#f7f9fc"
  brand-cream: "#eaf0f6"
typography:
  display:
    fontFamily: Manrope, sans-serif
    fontSize: 64px
    fontWeight: "700"
    lineHeight: 0.96
    letterSpacing: -0.035em
  headline:
    fontFamily: Manrope, sans-serif
    fontSize: 42px
    fontWeight: "700"
    lineHeight: 0.98
    letterSpacing: -0.03em
  title:
    fontFamily: Manrope, sans-serif
    fontSize: 20px
    fontWeight: "700"
    lineHeight: 1.3
  body:
    fontFamily: Inter, sans-serif
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 1.65
  label:
    fontFamily: Inter, sans-serif
    fontSize: 11px
    fontWeight: "600"
    lineHeight: 1.2
    letterSpacing: 0.18em
rounded:
  sm: 0.5rem
  DEFAULT: 0.75rem
  md: 1rem
  lg: 1.5rem
  xl: 2rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  container-px: "clamp(1rem, 4vw, 4rem)"
  section-py: "clamp(4rem, 8vw, 7.5rem)"
elevation:
  soft: "0 14px 40px -24px rgb(16 36 58 / 0.28)"
  strong: "0 28px 80px -32px rgb(16 36 58 / 0.38)"
ui:
  text-on-light: "#172b3a"
  text-on-light-subtle: "rgba(23, 43, 58, 0.7)"
  text-on-dark: "#ffffff"
  text-on-dark-subtle: "rgba(255, 255, 255, 0.72)"
  type-lead-tracking: "-0.01em"
  type-lead-leading: "1.55"
  type-body-leading: "1.65"
  type-heading-tracking: "-0.035em"
  button-radius: "10px"
  button-hover-effect: "lift"
  bg-base: "var(--color-brand-cream)"
  bg-page: "var(--color-brand-light)"
  bg-surface: "var(--color-surface)"
  bg-accent: "var(--color-brand-accent)"
fonts:
  sans: "Inter, sans-serif"
  heading: "Manrope, sans-serif"
animations:
  scroll: "scroll 36s linear infinite"
---

# Nova, Visual Direction

Nova is an elegant template for a creative studio, digital agency or premium brand. The site should feel calm, refined and capable. Clear hierarchy, strong photography and controlled contrast are the priorities.

## Composition Principles

- Keep the main background light and warm, with subtle tonal changes between sections.
- Use black for navigation, statistics, strong headings and the closing call to action.
- Use the copper accent sparingly in highlighted words, icons, links and buttons.
- Cards should have soft corners, thin borders and generous internal space.
- Break the regular grid with a large image, 2+1 proportions and wide content bands.
- Keep motion calm: section reveals, subtle image zoom and scrolling logos without pulsing effects.

## Homepage Order

1. Floating navigation over a light hero.
2. Hero with a large headline, portrait, two CTAs and four metrics.
3. Trust bar with logos.
4. Bento portfolio with two main projects and one wider frame.
5. Four services in cards with simple icons.
6. Team section with an image and a list of benefits.
7. Dark CTA with a mountain photograph as the strong closing section.
8. Minimal footer on a dark background.

## Photography

Nova production assets live in `public/assets/images/t001-nova/`. The source reference is kept in Templar documentation and is not used as a production image. Every asset should have alt text, and images must keep the proportions expected by the component.

## Main Constraints

- Do not use purple gradients, arbitrary badges or decorative dots.
- Do not make sections dense with too many cards or evenly repeated columns.
- Do not add new fonts from a CDN. Use `Outfit` for headings and `Satoshi` for body text.
- Do not apply colors directly in components. Colors must come from the `nova` profile tokens.
