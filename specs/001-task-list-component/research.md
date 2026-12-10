# Research: Task List Component

## Decisions

### Controlled task data with local cooldown bookkeeping

- **Decision**: The parent remains the source of truth for task data and updates it after `onToggle(id)`. The component keeps only per-task pointer timestamps in a local ref to enforce the clarified 300 ms same-task cooldown.
- **Rationale**: React's controlled-component pattern keeps task state owned by the consumer. A ref supports the requested suppression without duplicating completion state or causing a render.
- **Alternatives considered**: Local completion state was rejected because it can diverge from the parent's task data. A stateless handler was rejected because it cannot enforce a fixed per-task cooldown.
- **Sources**: [React: Sharing State Between Components](https://18.react.dev/learn/sharing-state-between-components)

### Semantic list and toggle buttons

- **Decision**: Render a `<ul>` containing `<li>` items, each with a native `<button type="button">` and `aria-pressed` reflecting completion. Keep the task title as the stable accessible name and render the visual checkbox/checkmark as assistive-technology-hidden decoration.
- **Rationale**: Native buttons supply keyboard activation for Space and Enter, matching the specification. `aria-pressed` exposes the toggle state without changing the button name. Stable task IDs provide React keys; key generation must preserve the ID type to avoid collisions between a numeric ID and a string ID with the same text.
- **Alternatives considered**: A clickable generic element requires reimplementing keyboard and focus behavior. A native checkbox has checkbox semantics but does not activate on Enter by default, contrary to the specified interaction.
- **Sources**: [WAI-ARIA APG Button Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/); [React: Rendering Lists](https://react.dev/learn/rendering-lists)

### Precompiled Tailwind CSS

- **Decision**: Use Tailwind CSS 3.4 at build time and ship the component's compiled utility CSS. Include only utility output, not Tailwind Preflight. Use complete static utility class names.
- **Rationale**: The constitution requires compiled CSS and no consumer Tailwind dependency. Tailwind v3.4 avoids imposing v4's modern-browser baseline when no browser-minimum requirement was specified. Excluding Preflight limits global side effects and CSS size.
- **Alternatives considered**: Shipping raw utility classes would require consumers to configure Tailwind scanning. Tailwind v4 has a more modern browser baseline; it can be reconsidered if the project explicitly limits supported browsers.
- **Sources**: [Tailwind v3 Content Configuration](https://v3.tailwindcss.com/docs/content-configuration); [Tailwind Browser Support](https://tailwindcss.com/docs/browser-support); [Tailwind Class Detection](https://tailwindcss.com/docs/detecting-classes-in-source-files)

### Development-only test and build tools

- **Decision**: Add TypeScript, Vite, Vitest, React Testing Library, user-event, and axe-core only as development dependencies when the component package is scaffolded.
- **Rationale**: The repository has no existing build or test setup. These tools support strict type checking, interaction tests, accessibility checks, CSS compilation, and minified bundle measurement without adding runtime dependencies to the component.
- **Alternatives considered**: Manual-only testing does not satisfy the constitution's automated behavior and accessibility quality gates. Runtime utility dependencies are prohibited.
- **Sources**: [Vitest Guide](https://vitest.dev/guide/)

## Resolved Inputs

- React 18, TypeScript strict mode, Tailwind utility styling, parent-owned task data, and the source path are supplied by the user or project constitution.
- The 300 ms same-task pointer suppression behavior and its local-ref allowance were confirmed by the user and recorded in the feature specification.
- The repository has no package manifest, source code, build scripts, or test runner.