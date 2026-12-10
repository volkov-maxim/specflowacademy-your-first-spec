# Implementation Plan: Task List Component

**Branch**: `001-task-list-component` | **Date**: 2026-12-10 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification and user-provided technical plan.

## Summary

Build a single controlled React task-list component. The parent supplies tasks and receives `onToggle` requests; the component does not own task completion state. A local non-rendering ref tracks accepted pointer activations to suppress repeated clicks on the same task within 300 ms, as clarified in the specification. Use a semantic list, native toggle buttons, Tailwind CSS 3.4 utilities, and ship compiled CSS. React is the only runtime dependency. The combined minified JavaScript and CSS must remain below 5,000 bytes, excluding React.

## Technical Context

**Language/Version**: TypeScript 5.x, strict mode; React 18

**Primary Dependencies**: React 18 as a peer dependency; Tailwind CSS 3.4 as a development dependency. Build and test tools are development-only.

**Storage**: N/A; task data is supplied by the consuming parent.

**Testing**: Vitest, React Testing Library, user-event, and axe-core as development dependencies; TypeScript strict type check; manual responsive and keyboard validation.

**Target Platform**: React 18 browser applications on mobile and desktop. Tailwind 3.4 is selected over v4 because no modern-browser minimum is specified.

**Project Type**: Reusable React UI component/library.

**Performance Goals**: Lists of at least 100 tasks remain fully operable; a parent-supplied status update is visible within 100 ms.

**Constraints**: Combined minified production JavaScript and compiled CSS strictly below 5,000 bytes uncompressed, excluding React. Only React may be a runtime package dependency. Component task data remains parent-controlled. Repeated same-task pointer activations within 300 ms are suppressed; keyboard activations and other tasks are not.

**Scale/Scope**: One TaskList component with inline task items, an empty state, one public entry point, and focused behavior/accessibility tests.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle or constraint | Plan decision | Gate |
|---|---|---|
| Accessibility First | Native buttons in a semantic list; stable task name; `aria-pressed`; visible focus; status conveyed beyond color; automated audit | Pass |
| Simplicity | One component; inline items; no task-state store or application service | Pass |
| Reusability | Controlled props; documented public API; compiled CSS shipped to consumers | Pass |
| React-only runtime dependency | React is externalized as a peer dependency; all build and test tools are development-only | Pass |
| Local state only | Task data stays parent-owned; a local ref holds only temporary per-task cooldown timestamps | Pass |
| Mobile, desktop, and bundle limit | Responsive utility styling; 320 px viewport check; combined JS/CSS size gate | Pass |
| Type safety and quality | Strict TypeScript; public prop types; automated behavior and accessibility checks | Pass |

No constitution exception is required. The timestamp ref is limited to transient
interaction bookkeeping and does not store task state or trigger rendering.

## Project Structure

### Documentation (this feature)

```text
specs/001-task-list-component/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── task-list-api.md
└── tasks.md                 # Created by /speckit-tasks
```

### Source Code (repository root)

```text
package.json
tsconfig.json
vite.config.ts
tailwind.config.cjs
postcss.config.cjs
src/
└── components/
    └── TaskList/
        ├── TaskList.tsx
        ├── TaskList.css           # Tailwind source utilities
        ├── TaskList.test.tsx
        └── index.ts
dist/
├── TaskList.js
├── TaskList.css
└── index.d.ts
```

**Structure Decision**: The repository currently has no source tree or package/test configuration. Add one small component package at the user-specified path. Keep the component, its stylesheet, public export, and focused tests together. Build React as an external peer dependency and compile the component's utility stylesheet into `dist`.
Do not include Tailwind Preflight in the component CSS, to avoid changing consumer-wide styles.

## Complexity Tracking

No constitution violations or additional architectural layers are planned.

## Post-Design Constitution Check

The design preserves the single-component scope, parent-owned task state, React-only runtime dependency, local-only cooldown bookkeeping, compiled consumer-independent CSS, strict TypeScript, and required size/accessibility gates. All gates pass.
