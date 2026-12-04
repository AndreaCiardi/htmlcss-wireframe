---
name: "Axiom 26"
description: "Minimalist, sharp-edged light-mode design system with deep black structural tones and precision green accents for a developer keynote website covering Web Development, Cybersecurity, and AI."
---

## Overview

Axiom 26 is an annual developer keynote and technical summit focused on Web Development, Cybersecurity, and Applied AI. The design system pairs a high-contrast light editorial canvas with deep black structural anchors and a precision signal-green accent. Built for engineers, security researchers, and AI builders, the aesthetic is disciplined, architectural, and uncluttered—relying on sharp 90-degree geometry, tabular monospace metadata, and generous negative space rather than decorative gradients or soft shadows.

## Colors

The palette is anchored in crisp off-white and pure white light surfaces, deep charcoal-black primary blocks, and a high-clarity green accent used sparingly for live status, active track indicators, and primary keynote actions.

- **Primary (Black Tones):** Deep `#0E0E0E` anchors headlines, primary CTAs, and high-contrast keynote stage sections.
- **Accent & Secondary (Green):** Signal green `#00A859` marks active states, live stream indicators, and technical highlights; `#006E38` ensures WCAG AA text contrast on light surfaces.
- **Surfaces:** Layered neutral whites (`#FFFFFF`, `#FAF9F7`, `#F4F4F2`, `#ECECE9`) separate content tiers without heavy drop shadows.

```yaml
colors:
  accent: "#00A859"
  accent-bright: "#00C86B"
  light:
    primary: "#0E0E0E"
    on-primary: "#FFFFFF"
    primary-container: "#E5E5E3"
    on-primary-container: "#141414"
    secondary: "#006E38"
    on-secondary: "#FFFFFF"
    secondary-container: "#D8FBE4"
    on-secondary-container: "#004D26"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    surface: "#FAF9F7"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F4F4F2"
    surface-container: "#ECECE9"
    surface-container-high: "#E2E2DF"
    on-surface: "#111111"
    on-surface-variant: "#525252"
    outline: "#737373"
    outline-variant: "#D4D4D0"
  dark:
    primary: "#FFFFFF"
    on-primary: "#0E0E0E"
    primary-container: "#242424"
    on-primary-container: "#F2F2F0"
    secondary: "#22B464"
    on-secondary: "#002610"
    secondary-container: "#004521"
    on-secondary-container: "#51D782"
    error: "#EE7D77"
    on-error: "#490106"
    surface: "#0E0E0E"
    surface-container-lowest: "#050505"
    surface-container-low: "#141414"
    surface-container: "#1B1B1B"
    surface-container-high: "#242424"
    on-surface: "#F2F2F0"
    on-surface-variant: "#A3A3A3"
    outline: "#737373"
    outline-variant: "#333333"
```

## Typography

A three-part technical hierarchy pairs **Wix Madefor Display** for geometric, high-impact keynote titles with **Instrument Sans** for clean, legible body copy and **Red Hat Mono** for timestamps, track codes, and tabular metrics.

```yaml
typography:
  display-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 64px
    fontWeight: 700
    lineHeight: 68px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.75px
  display-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -1px
  display-md-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

Desktop layouts use a 12-column fixed-max-width grid (`max-w-[1280px]`) with generous 24px–32px gutters and 64px–96px vertical section breaks. Mobile collapses to a single-column fluid grid with 16px–20px page margins. Every spacing token is a multiple of the 4px base grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 32px
```

## Elevation & Depth

Flat architectural hierarchy. Depth is communicated through crisp 1px structural hairlines (`outline-variant`), contrasting tonal surface steps (`surface` to `surface-container-low` to `surface-container-lowest`), and intentional dark-block inversions (`#0E0E0E` keynote stage and footer) rather than blur or drop shadows.

## Shapes

Strict sharp-edged geometry across the entire system. All buttons, cards, badges, inputs, and image frames use 0px 90-degree corners. No rounded pills or soft card radii.

```yaml
rounded:
  none: 0px
  sm: 0px
  DEFAULT: 0px
  md: 2px
  lg: 4px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, mechanical, and fast. Interactive controls snap on hover and active states in 100ms, while keynote slide transitions and panel reveals settle cleanly over 200ms with an ease-out curve. Honor `prefers-reduced-motion` and animate only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

Direct, engineering-first, and unadorned. Avoid marketing fluff ("reimagine", "revolutionize"). Use sentence case for headings and descriptions, concise verb-led action labels ("Reserve Keynote Seat", "Explore Track", "Watch Live Stream"), and `tabular-nums` for all session times, latency figures, and dates.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
