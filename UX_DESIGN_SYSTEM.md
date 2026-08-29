# ResearchVault Authenticated UX Design System

This file defines the canonical visual language for authenticated ResearchVault panels.

## Canonical identity

- Primary purple: `#7C3AED`
- Secondary purple: `#8B5CF6`
- Light purple (dark-theme accent): `#A78BFA`
- Accent yellow: `#FBBF24`
- Secondary gold: `#F59E0B`
- Light page background: `#FAFAFA`
- Light card: `#FFFFFF`
- Light text: `#1F2937`
- Light muted text: `#6B7280`
- Light border: `#E5E7EB`
- Dark page background: `#0F172A`
- Dark card: `#1E293B`
- Dark text: `#F8FAFC`
- Dark muted text: `#CBD5E1`
- Dark border: `#374151`

## Geometry

- Sidebar width: `18rem`
- Core card radius: `12px`
- Core control radius: `10–12px`
- Theme button: `50px`, circular, purple-to-yellow gradient
- Desktop panel spacing: approximately `2rem`
- Mobile sidebar breakpoint: `900px`

## Shared components

Authenticated pages must include `includes/sidebar.php`. The sidebar now loads:

- `assets/css/rv-design-system.css`
- `assets/js/rv-design-system.js`

The design-system layer owns the shared color tokens, legacy variable aliases, panel surface treatment, form focus treatment, and the single visible theme toggle.

Do not add another visible light/dark toggle to individual authenticated pages. Existing legacy toggles are retained only for backwards compatibility and are hidden by the shared design layer.

## Theme persistence

Theme state uses `localStorage['theme']` and the root `html[data-theme]` attribute. `rv-design-system.js` provides:

- `RVTheme.get()`
- `RVTheme.set('light'|'dark')`
- `RVTheme.toggle()`

## Page-specific design

Individual pages may retain unique layouts (for example Teacher Profile statistics, About mentor cards, or submission review timelines), but they must consume the shared ResearchVault tokens rather than defining a separate product palette.

Semantic colors such as red for errors and green for success may remain. Product/interactive accents should remain purple/yellow.

## Motion and interaction system

Shared interaction behavior is owned by:

- `assets/css/rv-ux.css`
- `assets/js/rv-ux.js`

Authenticated pages receive the layer through `includes/sidebar.php`.

### Motion timing

- Fast: `160ms`
- Normal: `280ms`
- Slow: `500ms`
- Standard easing: `cubic-bezier(.2,.8,.2,1)`
- Emphasized easing: `cubic-bezier(.16,1,.3,1)`

Heavy cinematic motion belongs on storytelling surfaces such as About. Workflow pages should use only short functional motion.

### Shared APIs

- `RVUX.toast(message, type, timeout, options)`
- `RVUX.confirm(options)`
- `RVUX.setBusy(form, state, submitter)`
- `RVUX.setButtonState(button, state, label)`
- `RVUX.buttonSuccess(button, label)`
- `RVUX.progress(active)`
- `RVUX.regionBusy(container, active, options)`
- `RVUX.skeleton(container, count, kind)`
- `RVUX.fetchDocument(url, options)`
- `RVUX.swap(selector, parsedDocument, nextSelector)`

Use `data-rv-confirm="..."` on native forms or destructive links instead of browser `confirm()` dialogs. Use `data-rv-busy-label="Saving…"` when a button needs a label more specific than the automatic action inference.

### Accessibility

The shared layer respects `prefers-reduced-motion`, preserves keyboard focus in confirmation dialogs, provides live-region toasts, and does not replace server-side validation or action logic. JavaScript enhances feedback; it is not the source of truth for permissions, authentication, CSRF, or database changes.
