---
name: Pine
colors:
  # Base Palette (neutral grey, no brand direction)
  surface: "#ffffff"
  surface-dim: "#ede8dd"
  surface-bright: "#ffffff"
  surface-container-lowest: "#ffffff"
  surface-container-low: "#ece6da"
  surface-container: "#e3dccd"
  surface-container-high: "#cdc5b3"
  surface-container-highest: "#8a8f84"
  on-surface: "#1c2a23"
  on-surface-variant: "#4c5a52"
  outline: "#8a8f84"
  outline-variant: "#ddd6c7"
  surface-tint: "#23392f"

  # Semantic Tokens (graphite + light grey accent, replace per template)
  primary: "#23392f"
  accent: "#e6dcc6"
  on-primary: "#ffffff"
  primary-container: "#dfe6dd"
  on-primary-container: "#16261f"
  secondary: "#1c2a23"
  on-secondary: "#ffffff"
  secondary-container: "#ece6da"
  on-secondary-container: "#1c2a23"
  tertiary: "#c8372d"
  on-tertiary: "#ffffff"
  tertiary-container: "#f6dfdb"
  on-tertiary-container: "#6e1a14"
  error: "#ef4444"
  on-error: "#ffffff"
  error-container: "#fee2e2"
  on-error-container: "#7f1d1d"
  success: "#15803d"
  on-success: "#ffffff"
  success-container: "#dcfce7"
  on-success-container: "#14532d"
  warning: "#b45309"
  on-warning: "#ffffff"
  warning-container: "#fef3c7"
  on-warning-container: "#78350f"
  info: "#2563eb"
  on-info: "#ffffff"
  info-container: "#dbeafe"
  on-info-container: "#1e3a8a"
  background: "#f4f1ea"
  on-background: "#1c2a23"
  
  # Brand Compatibility Tokens (neutral placeholders, replace per template)
  brand-primary: "#23392f"
  brand-accent: "#e6dcc6"
  brand-dark: "#16261f"
  brand-light: "#f4f1ea"
  brand-cream: "#f4f1ea"

typography:
  display:
    fontFamily: 'Oswald Variable, sans-serif'
    fontSize: 48px
    fontWeight: "400"
    lineHeight: 1.1
    letterSpacing: -0.02em
  headline:
    fontFamily: 'Oswald Variable, sans-serif'
    fontSize: 32px
    fontWeight: "400"
    lineHeight: 1.2
  title:
    fontFamily: 'Oswald Variable, sans-serif'
    fontSize: 20px
    fontWeight: "600"
    lineHeight: 1.4
  body:
    fontFamily: 'Source Sans 3 Variable, sans-serif'
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 1.5
  label:
    fontFamily: 'Source Sans 3 Variable, sans-serif'
    fontSize: 14px
    fontWeight: "600"
    lineHeight: 1

rounded:
  sm: 0.375rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1.25rem
  xl: 2rem
  full: 9999px

spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  container-px: "clamp(1.25rem, 0.5rem + 4.5vw, 6rem)"
  frame-px: "clamp(0.5rem, 0.25rem + 0.8vw, 1rem)"
  container-max: "110rem"
  frame-max: "90rem"
  section-py: "5rem"

elevation:
  soft: "0 1px 2px rgb(21 24 28 / 0.05), 0 8px 24px -14px rgb(21 24 28 / 0.22)"
  strong: "0 2px 4px rgb(21 24 28 / 0.06), 0 24px 48px -20px rgb(21 24 28 / 0.3)"

ui:
  text-on-light: "#1c2a23"
  text-on-light-subtle: "rgba(21, 24, 28, 0.72)"
  type-lead-tracking: "normal"
  type-lead-leading: "1.6"
  type-body-leading: "1.6"
  type-heading-tracking: "-0.02em"
  button-radius: "9999px"
  button-hover-effect: "lift"
  bg-base: "var(--color-surface-container-low)"
  bg-page: "var(--color-brand-light)"
  bg-surface: "var(--color-surface)"
  bg-accent: "var(--color-brand-primary)"

fonts:
  sans: 'Source Sans 3 Variable, sans-serif'
  heading: 'Oswald Variable, sans-serif'

animations:
  scroll: "scroll 30s linear infinite"
---

# Pine Design System

Modern, clean, and professional design system.

## 🚫 Banned UI Patterns
- **Pulsing Accent Dots**: Never use `animate-pulse` on small decorative dots or notification markers. They are considered distracting and unprofessional ("nei nawidze czegos takiego").
