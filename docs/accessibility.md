# Accessibility

Accessibility is a design-system requirement, not a later cleanup task.

## Baseline

- Target WCAG 2.2 AA.
- Every interactive element must be keyboard reachable.
- Every interactive element must have a clear accessible name.
- Focus rings must be visible and not clipped.
- Color contrast must pass AA for text and meaningful UI states.
- Touch targets should be at least 40px and preferably 44px.

## Text Alternatives

- Use visible text when it benefits everyone.
- Use `aria-label` for icon-only controls.
- Use visually hidden text only when a visible label would create duplication.

## Motion

- Avoid unnecessary animation.
- Respect reduced-motion preferences.

## Validation

Use both automated and manual checks:

- Keyboard-only navigation.
- Screen reader spot checks.
- Contrast checks.
- Browser zoom at 200%.
- Mobile viewport checks.

