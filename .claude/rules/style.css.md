---
paths:
  - "style.css"
---
# style.css

`style.css` has few, very long lines — prefer `grep -o` with a short context over `grep -n`. The `.js` files are multi-line; `grep -n` is safe.

## Area
Colours, fonts (Share Tech Mono embedded as a base64 `@font-face`, no external requests), sizes, spacing, screen shake, Shop grid (as many columns of at least 160 px as fit, cards max 184 px centred in their column), blue flash on any element (fill fades 0.35 s, border 0.175 s)

## Symbols
`#toast`, `.shake`, `.shop-grid`, `.blocked-fill`, `.blocked-fade`, `.card-st`, `.st-on`
