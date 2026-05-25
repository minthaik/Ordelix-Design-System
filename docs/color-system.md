# Color System

The color system uses semantic roles so components can adapt without hard-coded color decisions.

## Core Roles

| Token | Purpose |
|---|---|
| `--odx-color-primary` | Main brand action color |
| `--odx-color-on-primary` | Text/icons on primary |
| `--odx-color-primary-container` | Soft selected/tonal surface |
| `--odx-color-on-primary-container` | Text/icons on primary container |
| `--odx-color-surface` | Page background |
| `--odx-color-surface-container-low` | Cards and elevated panels |
| `--odx-color-surface-container` | Subtle grouped surfaces |
| `--odx-color-on-surface` | Primary text |
| `--odx-color-on-surface-variant` | Secondary text |
| `--odx-color-outline` | Strong borders |
| `--odx-color-outline-variant` | Soft borders |

## Semantic Roles

| Token | Purpose |
|---|---|
| `--odx-color-success` | Successful or active states |
| `--odx-color-warning` | Warnings or attention states |
| `--odx-color-error` | Destructive or failed states |
| `--odx-color-info` | Informational states |
| `--odx-color-focus` | Focus ring color |

## Rules

- Do not use raw hex values inside components when a semantic token exists.
- Text on colored backgrounds must pass WCAG AA contrast.
- Brand colors should be normalized into role tokens before use.
- Danger, warning, and success colors should stay semantic, not brand-colored.

