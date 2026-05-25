# Tailwind CSS 4+ Offline Reference Documentation

This document provides the latest API specs, architecture, and configuration rules for Tailwind CSS 4+, gathered from Context7.

## Tailwind CSS v4 CSS-First Configuration

### Define Tailwind CSS Configuration with CSS-first @theme (CSS)

Source: https://github.com/tailwindlabs/tailwindcss.com/blob/main/src/blog/tailwindcss-v4/index.mdx

This example showcases the new CSS-first configuration approach in Tailwind CSS v4.0, where design tokens and customizations are defined directly within a CSS file using the `@theme` directive. This eliminates the need for a separate `tailwind.config.js` file, centralizing configuration within your stylesheets.

```css
@import "tailwindcss";

@theme {
  --font-display: "Satoshi", "sans-serif";

  --breakpoint-3xl: 1920px;

  --color-avocado-100: oklch(0.99 0 0);
  --color-avocado-200: oklch(0.98 0.04 113.22);
  --color-avocado-300: oklch(0.94 0.11 115.03);
  --color-avocado-400: oklch(0.92 0.19 114.08);
  --color-avocado-500: oklch(0.84 0.18 117.33);
  --color-avocado-600: oklch(0.53 0.12 118.34);

  --ease-fluid: cubic-bezier(0.3, 0, 0, 1);
  --ease-snappy: cubic-bezier(0.2, 0, 0, 1);

  /* ... */
}
```

--------------------------------

### Migrate Tailwind Config from v3 to v4

Source: https://context7.com/tailwindlabs/tailwindcss.com/llms.txt

Move theme configuration from tailwind.config.js to app.css using @theme with CSS custom properties. Use OKLCH color syntax and CSS font-family format.

```typescript
// BEFORE (v3): tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,js}'],
  theme: {
    extend: {
      colors: { brand: '#4F46E5' },
      fontFamily: { display: ['Satoshi', 'sans-serif'] },
    },
  },
}
```

```css
// AFTER (v4): app.css
@import "tailwindcss";

@theme {
  --color-brand: #4F46E5;
  --font-display: "Satoshi", "sans-serif";
}
```

### Configuration > CSS-first Configuration

Source: https://github.com/tailwindlabs/tailwindcss.com/blob/main/src/blog/tailwindcss-v4/index.mdx

One of the biggest changes in Tailwind CSS v4.0 is the shift from JavaScript-based configuration to CSS-first configuration. Instead of maintaining a separate `tailwind.config.js` file, you can now configure all customizations directly in your CSS file using the `@theme` block where you import Tailwind. This approach reduces project complexity by consolidating configuration into a single location and allows you to define design tokens, custom utilities, variants, and other customizations directly in CSS.

--------------------------------

### Tailwind CSS v4 — Documentation Site

Source: https://context7.com/tailwindlabs/tailwindcss.com/llms.txt

Tailwind CSS is a utility-first CSS framework enabling developers to create custom designs by composing small, single-purpose classes directly in HTML. Version 4 is a complete rewrite focused on performance and modern CSS, introducing a CSS-native configuration system using the @theme directive and native CSS custom properties, replacing the previous JavaScript configuration file.

--------------------------------

### CSS-first configuration

Source: https://github.com/tailwindlabs/tailwindcss.com/blob/main/src/blog/tailwindcss-v4-alpha/index.mdx

A major goal of Tailwind CSS v4.0 is making the framework feel CSS-native, and less like a JavaScript library. Once you've installed it, you add it to your project with a regular CSS `@import` statement. And instead of setting up all of your customizations in a JavaScript configuration file, you just use CSS variables. The special `@theme` directive tells Tailwind to make new utilities and variants available based on those variables, letting you use classes like `3xl:text-neon-lime` in your markup.

---

## The @theme Directive & Design Tokens

### Customize Tailwind CSS theme with CSS variables and @theme directive

Source: https://github.com/tailwindlabs/tailwindcss.com/blob/main/src/blog/tailwindcss-v4-alpha/index.mdx

This example shows how to define custom theme values, such as font families, breakpoints, and colors, using CSS variables within the special `@theme` directive. This approach replaces traditional JavaScript configuration files for theme extensions, allowing for a more CSS-native customization experience.

```css
@import "tailwindcss";

@theme {
  --font-family-display: "Satoshi", "sans-serif";

  --breakpoint-3xl: 1920px;

  --color-neon-pink: oklch(71.7% 0.25 360);
  --color-neon-lime: oklch(91.5% 0.258 129);
  --color-neon-cyan: oklch(91.3% 0.139 195.8);
}
```

--------------------------------

### Customize theme with @theme directive

Source: https://github.com/tailwindlabs/tailwindcss.com/blob/main/src/docs/adding-custom-styles.mdx

Define custom design tokens like fonts, breakpoints, colors, and easing functions using the @theme directive in your CSS. These become available throughout your Tailwind project.

```css
@theme {
  --font-display: "Satoshi", "sans-serif";

  --breakpoint-3xl: 120rem;

  --color-avocado-100: oklch(0.99 0 0);
  --color-avocado-200: oklch(0.98 0.04 113.22);
  --color-avocado-300: oklch(0.94 0.11 115.03);
  --color-avocado-400: oklch(0.92 0.19 114.08);
  --color-avocado-500: oklch(0.84 0.18 117.33);
  --color-avocado-600: oklch(0.53 0.12 118.34);

  --ease-fluid: cubic-bezier(0.3, 0, 0, 1);
  --ease-snappy: cubic-bezier(0.2, 0, 0, 1);

  /* ... */
}
```

--------------------------------

### Extend Tailwind CSS Theme with New Font

Source: https://github.com/tailwindlabs/tailwindcss.com/blob/main/src/docs/theme.mdx

Add a new custom font variable, `--font-script`, to the Tailwind CSS theme using the `@theme` directive and then apply it in HTML.

```css
/* [!code filename:app.css] */
@import "tailwindcss";

@theme {
  /* [!code highlight:2] */
  --font-script: Great Vibes, cursive;
}
```

```html
<!-- [!code filename:HTML] -->
<!-- [!code word:font-script] -->
<p class="font-script">This will use the Great Vibes font family.</p>
```

--------------------------------

### Define a custom color palette with @theme

Source: https://github.com/tailwindlabs/tailwindcss.com/blob/main/src/docs/colors.mdx

Disable all default Tailwind colors and define an entirely custom color palette using the `@theme` directive.

```css
/* [!code filename:CSS] */
@import "tailwindcss";

@theme {
  /* [!code highlight:7] */
  --color-*: initial;
  --color-white: #fff;
  --color-purple: #3f3cbb;
  --color-midnight: #121063;
  --color-tahiti: #3ab7bf;
  --color-bermuda: #78dcca;
}
```

--------------------------------

### Disable Default Tailwind CSS Theme and Use Custom Values

Source: https://github.com/tailwindlabs/tailwindcss.com/blob/main/src/docs/theme.mdx

Set the global theme variable namespace to `initial` to completely disable the default theme and use only custom spacing, fonts, and colors.

```css
/* [!code filename:app.css] */
@import "tailwindcss";

@theme {
  /* [!code highlight:2] */
  --*: initial;

  --spacing: 4px;

  --font-body: Inter, sans-serif;

  --color-lagoon: oklch(0.72 0.11 221.19);
  --color-coral: oklch(0.74 0.17 40.24);
  --color-driftwood: oklch(0.79 0.06 74.59);
  --color-tide: oklch(0.49 0.08 205.88);
  --color-dusk: oklch(0.82 0.15 72.09);
}
```

---

## Oxide Engine & Built-in Utilities

### Configure Tailwind CSS with CSS-based Configuration (Oxide)

Source: https://github.com/tailwindlabs/tailwindcss.com/blob/main/src/blog/2023-07-18-tailwind-connect-2023-recap/index.mdx

This CSS snippet illustrates a future simplified configuration approach for Tailwind CSS, part of the upcoming Oxide engine. It shows how to import Tailwind CSS and custom fonts, then define custom color and font family variables directly within a `:theme` block in a CSS file, eliminating the need for JavaScript configuration.

```css
@import "tailwindcss";
@import "./fonts" layer(base);

:theme {
  --colors-neon-pink: oklch(71.7% 0.25 360);
  --colors-neon-lime: oklch(91.5% 0.258 129);
  --colors-neon-cyan: oklch(91.3% 0.139 195.8);

  --font-family-sans: "Inter", sans-serif;
  --font-family-display: "Satoshi", sans-serif;
}
```

--------------------------------

### Leveraging Modern CSS Features in Tailwind CSS v4.0

Source: https://github.com/tailwindlabs/tailwindcss.com/blob/main/src/blog/tailwindcss-v4/index.mdx

This CSS snippet illustrates how Tailwind CSS v4.0 utilizes contemporary CSS features. It demonstrates the use of @layer for cascade layers, margin-inline for logical properties, color-mix() for dynamic color manipulation, and @property for registered custom properties, enhancing styling capabilities and framework maintainability.

```css
@layer theme, base, components, utilities;

@layer utilities {
  .mx-6 {
    margin-inline: calc(var(--spacing) * 6);
  }
  .bg-blue-500\/50 {
    background-color: color-mix(in oklab, var(--color-blue-500) 50%, transparent);
  }
}

@property --tw-gradient-from {
  syntax: "<color>";
  inherits: false;
  initial-value: #0000;
}
```

--------------------------------

### Defining Nested CSS with Tailwind CSS v4.0

Source: https://github.com/tailwindlabs/tailwindcss.com/blob/main/src/docs/compatibility.mdx

This CSS snippet shows how to write nested CSS rules within a Tailwind CSS v4.0 project. Tailwind internally uses Lightning CSS to process and flatten this modern CSS syntax, allowing developers to use nesting without relying on traditional preprocessors like Sass or Less.

```css
/* [!code filename:typography.css] */
.typography {
  p {
    font-size: var(--text-base);
  }
  img {
    border-radius: var(--radius-lg);
  }
}
```

### Designed for the modern web

Source: https://github.com/tailwindlabs/tailwindcss.com/blob/main/src/blog/tailwindcss-v4-alpha/index.mdx

We're looking into the future with Tailwind CSS v4 and trying to build a framework that's going to feel cutting edge for years to come.

- **Native cascade layers** — we're using real `@layer` rules now, which solves a ton of specificity problems we've wrestled with in the past.
- **Explicitly defined custom properties** — we use `@property` to define our internal custom properties with proper types and constraints, making it possible to do things like transition background gradients.
- **Using `color-mix` for opacity modifiers** — making it easier than ever to use our opacity modifier syntax when using CSS variables for colors, or even adjusting the opacity of `currentColor`.
- **Container queries in core** — we've added support for container queries directly to core, with new `@min-*` and `@max-*` variants to support container query ranges.

We're also working on refreshing our color palette with wide gamut colors, and introducing support for other modern CSS features like `@starting-style`, anchor positioning, and more.

--------------------------------

### Tailwind CSS v4.0 Beta 1

Source: https://github.com/tailwindlabs/tailwindcss.com/blob/main/src/blog/tailwindcss-v4-beta/index.mdx

About eight months ago we [open-sourced our progress](https://tailwindcss.com/blog/tailwindcss-v4-alpha) on Tailwind CSS v4.0. Hundreds of hours of fixing bugs, soul-crushing backward compatibility work, and troubleshooting Windows CI failures later, I'm excited to finally tag the first public beta release. As I talked about when we published the first alpha, Tailwind CSS v4.0 is an all-new engine built for performance, and designed for the modern web. It is **Built for performance** — full builds in the new engine are up to 5x faster, and incremental builds are over 100x faster — and measured in microseconds. It features a **Unified toolchain** — with built-in import handling, vendor prefixing, and syntax transforms, requiring no additional tooling. The **CSS-first configuration** offers a reimagined developer experience where you customize and extend the framework directly in CSS instead of a JavaScript configuration file. Furthermore, it is **Designed for the modern web** — built on native cascade layers, wide-gamut colors, and including first-class support for modern CSS features like container queries, `@starting-style`, popovers, and more.

---

