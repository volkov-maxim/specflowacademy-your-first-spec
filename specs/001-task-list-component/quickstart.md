# Quickstart: Task List Component Validation

This guide describes validation commands for the component package created during implementation. The repository currently has no package manifest or test scripts.

## Prerequisites

- Node.js 22.12 or later and npm.
- The implementation package and its development dependencies installed from the repository root.

## Automated Validation

Run the unit, interaction, and accessibility tests:

```powershell
npm run test -- --run
```

Expected result: all tests pass, including task display, empty state, keyboard behavior, callback IDs, cooldown boundaries, 100-task rendering, and the automated accessibility audit. A parent-supplied completion update becomes visible within 100 ms.

Run the strict TypeScript check:

```powershell
npm run typecheck
```

Expected result: no TypeScript errors.

Build the component and its compiled CSS:

```powershell
npm run build
```

Expected result: `dist/TaskList.js`, `dist/TaskList.css`, and generated declarations are available; React is externalized.

Verify the combined minified JavaScript and CSS size:

```powershell
$files = Get-Item .\dist\TaskList.js, .\dist\TaskList.css
$bytes = ($files | Measure-Object -Property Length -Sum).Sum
Write-Output "Combined bundle: $bytes bytes"
if ($bytes -ge 5000) { throw "Bundle must be strictly below 5000 bytes." }
```

Expected result: the combined uncompressed file size is strictly below 5,000 bytes.

## Manual Browser Checks

1. Render mixed completed and incomplete tasks. Confirm titles, check indicators, and strikethrough states match the supplied data.
2. With the pointer, activate the same task twice within 300 ms. Confirm only one `onToggle` call. Activate it again after 300 ms and confirm another call.
3. Rapidly activate different tasks and confirm each receives its own callback.
4. Focus a task button and press Space and Enter. Confirm each activation requests one toggle, including while the pointer cooldown is active.
5. Render a 100-task list and confirm every item is visible through scrolling and remains operable.
6. At a 320-pixel-wide viewport, inspect long titles and confirm they wrap without clipping or horizontal page scrolling.
7. Confirm pointer hover feedback, visible keyboard focus, and status communication that does not rely on color alone.

Expected result: all checks pass on mobile and desktop viewport sizes.

See the [public API contract](./contracts/task-list-api.md) and
[data model](./data-model.md).
