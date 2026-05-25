---
name: Tactile Neo-Portfolio
colors:
  surface: '#faf9fb'
  surface-dim: '#dbd9dc'
  surface-bright: '#faf9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f3f6'
  surface-container: '#efedf0'
  surface-container-high: '#e9e8ea'
  surface-container-highest: '#e3e2e4'
  on-surface: '#1b1c1e'
  on-surface-variant: '#43474d'
  inverse-surface: '#2f3032'
  inverse-on-surface: '#f2f0f3'
  outline: '#74777e'
  outline-variant: '#c3c6ce'
  surface-tint: '#48607d'
  primary: '#465e7b'
  on-primary: '#ffffff'
  primary-container: '#5f7694'
  on-primary-container: '#fdfcff'
  inverse-primary: '#b0c8ea'
  secondary: '#525f72'
  on-secondary: '#ffffff'
  secondary-container: '#d5e4fa'
  on-secondary-container: '#586578'
  tertiary: '#75562b'
  on-tertiary: '#ffffff'
  tertiary-container: '#906f41'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d1e4ff'
  primary-fixed-dim: '#b0c8ea'
  on-primary-fixed: '#001d36'
  on-primary-fixed-variant: '#304864'
  secondary-fixed: '#d5e4fa'
  secondary-fixed-dim: '#b9c8dd'
  on-secondary-fixed: '#0e1c2c'
  on-secondary-fixed-variant: '#3a4859'
  tertiary-fixed: '#ffddb3'
  tertiary-fixed-dim: '#e8c08b'
  on-tertiary-fixed: '#291800'
  on-tertiary-fixed-variant: '#5d4218'
  background: '#faf9fb'
  on-background: '#1b1c1e'
  surface-variant: '#e3e2e4'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.05em
  headline-xl-mobile:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-padding: 40px
  element-gap: 24px
  section-margin: 80px
  gutter: 24px
---

## Brand & Style
This design system is built upon the principles of Neumorphism (Soft UI), creating a digital interface that feels physically extruded from a single, continuous surface. The brand personality is sophisticated, calm, and highly tactile, aiming to evoke a sense of premium craftsmanship. 

The target audience consists of design-conscious professionals and creative agencies who value a minimalist yet distinctive aesthetic. By leveraging soft shadows and subtle highlights rather than harsh borders or flat colors, the UI achieves a "soft-tech" feel that is both futuristic and approachable. Every interaction should feel like pressing a physical button on a high-end matte console.

## Colors
The palette is monochromatic and low-contrast to support the Neumorphic effect. The background color (#E0E5EC) is the "source" material from which all elements are formed. 

- **Primary:** A muted slate blue used sparingly for active states or focal points.
- **Background/Base:** The core canvas. All elements must match this hex code to ensure the shadow effects appear to mold the surface.
- **Shadows:** A dual-tone system using #FFFFFF for top-left highlights and #A3B1C6 for bottom-right shadows.
- **Typography:** Deep charcoal and medium grays ensure legibility without breaking the soft aesthetic.

## Typography
We use **Inter** for its exceptional clarity and modern, neutral profile. The typography strategy relies on subtle weight changes and generous tracking rather than high-contrast colors. 

Headlines should use tighter letter spacing and heavier weights to feel "stamped" into the UI. Body text remains light and airy to maintain the sophisticated atmosphere. Labels are always uppercase with increased letter spacing to provide a structural, architectural feel to the information hierarchy.

## Layout & Spacing
The layout follows a fluid 12-column grid with generous margins. Neumorphism requires significant "breathing room" around elements to prevent the soft shadows from overlapping and creating visual mud. 

- **Desktop:** 12 columns, 80px side margins, 24px gutters.
- **Tablet:** 8 columns, 40px side margins, 16px gutters.
- **Mobile:** 4 columns, 20px side margins, 16px gutters.

Avoid tight clusters. Every card or button should have a "clear zone" at least equal to its shadow blur radius to maintain the illusion of depth.

## Elevation & Depth
Depth is the primary communicator of hierarchy. We do not use standard Z-index layers; instead, we use "Outset" and "Inset" states.

- **Outset (Elevated):** Created using two box-shadows. A light shadow (white) at -9px -9px with a 16px blur, and a dark shadow (mid-gray) at 9px 9px with a 16px blur. This makes the element appear to rise toward the user.
- **Inset (Sunken):** Created using internal box-shadows with the same offsets. This makes the element appear pressed into the surface.
- **Shadow Direction:** The light source is fixed at the top-left (135 degrees). This must remain consistent across all components to maintain the tactile illusion.

## Shapes
Roundedness is essential for the "Soft UI" look. Perfectly sharp corners break the organic, molded illusion. 

We use a base radius of **0.5rem (8px)** for small elements like checkboxes and small buttons, scaling up to **1.5rem (24px)** for large cards and containers. The curves should feel smooth and continuous, mimicking injection-molded plastic or smooth stone.

## Components

### Buttons
Buttons default to the **Outset** state. On hover, the shadow blur tightens slightly. On click (active), the button transitions to the **Inset** state to simulate a physical press. Use the primary slate-blue color only for the icon or text within the button, never for the button background itself.

### Cards
Cards are large Outset surfaces. They should not have borders. Hierarchy within a card is achieved through Inset "wells" for secondary information or Outset "sub-modules" for calls to action.

### Input Fields
Inputs are always **Inset**. This provides a clear affordance that the area is "open" to receive data. The focus state can be indicated by a soft primary-colored outer glow (bloom) rather than a hard border.

### Chips & Tags
These are small, flat-topped elements with very subtle Outset shadows. When selected, they switch to a primary-colored Inset state with a soft inner glow.

### Icons
Icons should be minimalist, monolinear, and use the same slate-blue accent. For high-priority icons, apply a very soft "bloom" (a drop shadow with the same color as the icon and a high blur radius) to make them appear to emit light.