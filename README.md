# Ordelix Design System

Ordelix Design System is a Material 3-inspired design foundation for building clean, accessible, production-grade web and app interfaces.

This repository contains design tokens, CSS primitives, component guidance, and accessibility standards. It is intentionally product-neutral and does not include Ordelix application workflows, business logic, internal screens, or private product strategy.

## Packages

```txt
tokens/ordelix.tokens.json       Source design tokens
tokens/ordelix.css               CSS custom property token export
packages/css/src/ordelix.css     CSS primitives and component classes
examples/basic/index.html        Neutral visual example
docs/                            Design guidance
```

## Principles

- Accessible by default.
- Calm, operational, and readable.
- Material 3-inspired roles, not a Google Material clone.
- Semantic tokens before one-off colors.
- Components should be compact, predictable, and touch-friendly.
- Brand colors should adapt safely without breaking contrast.

## Quick Start

Use the CSS package directly:

```html
<link rel="stylesheet" href="./tokens/ordelix.css">
<link rel="stylesheet" href="./packages/css/src/ordelix.css">
```

Then use the primitives:

```html
<button class="odx-button odx-button--filled">Save</button>
<button class="odx-button odx-button--tonal">Preview</button>
<input class="odx-field" placeholder="Search">
```

## Public Boundary

This repository may include:

- Color, typography, spacing, shape, elevation, and state tokens.
- CSS primitives.
- Generic component documentation.
- Accessibility guidance.
- Neutral examples.

This repository must not include:

- Private application workflows.
- Internal product screens.
- Business operations.
- Security architecture.
- Private roadmaps.
- Screenshots or code copied from private applications.

## License

MIT for code and documentation. See `LICENSE`.

The Ordelix name and marks identify the source of this design system. See `TRADEMARKS.md`.
