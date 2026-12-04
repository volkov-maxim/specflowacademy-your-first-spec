# Task List Component Constitution

## Project Purpose
Create a reusable, accessible task list component for React applications.

## Core Principles

### I. Accessibility First
The component MUST conform to WCAG 2.1 Level AA. It MUST support keyboard operation,
expose accessible names and completion states, and communicate state without relying
on color alone. Rationale: every user must be able to understand and operate the list.

### II. Simplicity
Implementations MUST use the simplest design that meets the specification. Dependencies,
abstractions, and functionality not required by the agreed scope MUST NOT be added.
Rationale: a focused component is easier to understand, maintain, and reuse.

### III. Reusability
The component MUST be usable in React 18 applications without application-specific
services or external state management. Its public interfaces and usage requirements,
including its compiled stylesheet, MUST be documented. Rationale: consumers must be
able to integrate the component without adopting an unrelated application architecture.

## Technical Constraints

- Use React 18, TypeScript, and Tailwind CSS. Component state MUST be local; external
  state management MUST NOT be used.
- React MUST be the only runtime package dependency. Tailwind MAY be used as a
  development dependency; the component MUST ship its compiled CSS so that consuming
  applications do not need Tailwind.
- The component MUST work on mobile and desktop.
- The combined minified production JavaScript and compiled CSS for the component MUST
  be strictly less than 5,000 bytes uncompressed, excluding React.

## Coding Standards and Quality Gates

- Use functional React components only and enable TypeScript strict mode.
- Define TypeScript prop types for every public component interface.
- Use clear names and self-documenting code; add comments only when they clarify
  non-obvious behavior.
- Before completion, verify the specified behavior, mobile and desktop usability,
  WCAG 2.1 AA conformance, type checking, runtime dependencies, and the bundle-size
  limit. The size check MUST measure the production JavaScript and CSS artifacts
  together using the definition above.

## Governance

This constitution governs the project's specifications, plans, tasks, implementation,
and reviews. Amendments MUST be documented here and approved by the project maintainer;
affected specifications and plans MUST be updated to reflect approved changes.

Versions MUST follow semantic versioning: MAJOR for backward-incompatible removals or
redefinitions of governance; MINOR for new principles or materially expanded guidance;
PATCH for clarifications and other non-semantic changes. Reviews MUST check compliance
with this constitution. Exceptions MUST be documented with their rationale and approved
by the project maintainer before the affected work proceeds.

**Version**: 1.0.0 | **Ratified**: 2026-12-04: confirm original adoption date | **Last Amended**: 2026-12-04
