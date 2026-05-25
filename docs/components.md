# Components

This document defines component intent and minimum behavior. Implementation can vary by platform, but roles, sizing, and accessibility should remain consistent.

## Buttons

Variants:

- Filled: primary action.
- Tonal: lower-emphasis positive action.
- Outlined: secondary action.
- Text: quiet inline action.

Rules:

- Minimum height: 40px.
- Use the same sizing for `<button>` and link buttons.
- Do not rely on color alone for destructive actions.
- Disabled buttons must be visibly disabled and programmatically disabled.

## Fields

Rules:

- Minimum height: 44px.
- Inputs, selects, date fields, and search fields should share height, radius, border, and focus behavior.
- Placeholder text must be smaller or softer than entered text.
- Focus rings must not be clipped.

## Chips

Use chips for compact status, filters, and selected categories.

Rules:

- Status chips should be short.
- Avoid duplicating context already provided by the screen title.
- Keep text weight compact and readable.

## Cards

Rules:

- Cards represent a single repeated item or focused object.
- Use consistent padding and image ratios.
- Do not place cards inside cards.
- Card titles should use heading semantics when they represent content sections.

## Tables

Rules:

- Use pagination for large data sets.
- Use subtle alternating rows when scanning matters.
- Keep header labels short and uppercase only when compact.
- Avoid long-scroll operation pages.

