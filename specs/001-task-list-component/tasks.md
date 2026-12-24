# Tasks: Task List Component

**Input**: Design documents from `specs/001-task-list-component/`

**Prerequisites**: `plan.md`, `spec.md`; supporting details in `research.md`,
`data-model.md`, `contracts/task-list-api.md`, and `quickstart.md`.

**Tests**: Included because the supplied implementation task breakdown explicitly asks
for empty, single, multiple, rapid-activation, keyboard, and accessibility testing.

**Organization**: Tasks are grouped by the three prioritized user stories in `spec.md`.
All task checkboxes begin unchecked; they represent implementation work, not completed work.

## Phase 1: Setup

**Purpose**: Establish the component package, strict TypeScript, build, and test tooling.

- [X] T001 [P] Create `src/components/TaskList/` and `dist/` directories for the component and package output.
- [X] T002 [P] Create `package.json` with React 18 as the peer dependency, React 18 and planned tooling as development dependencies, and test, typecheck, and build scripts.
- [X] T003 [P] Create `tsconfig.json` with TypeScript strict mode enabled for component source and declaration generation.
- [X] T004 [P] Configure `vite.config.ts` for library output, React externalization, Vitest, and emitted JavaScript and CSS names from the implementation plan.
- [X] T005 [P] Configure Tailwind CSS 3.4 utility scanning in `tailwind.config.cjs` and CSS processing in `postcss.config.cjs`.

## Phase 2: Foundational

**Purpose**: Define the shared component stylesheet, public types, and export needed by all stories.

- [X] T006 Create `src/components/TaskList/TaskList.css` with Tailwind utility generation only and no global Preflight styles.
- [X] T007 Define and export `Task` and `TaskListProps`, and add the typed `TaskList` component shell in `src/components/TaskList/TaskList.tsx`; use `data-model.md` as the canonical definition for `Task.id`, `Task.title`, and `Task.completed`, and `contracts/task-list-api.md` for the public signatures.
- [X] T008 Export `TaskList`, `Task`, and `TaskListProps` from `src/components/TaskList/index.ts`.

**Checkpoint**: Package configuration and the public component entry point are ready.

## Phase 3: User Story 1 - Review tasks and their status (Priority: P1)

**Goal**: Display each supplied task title and clearly distinguish its supplied completion state.

**Independent Test**: Supply a mixed-status list with 100 tasks; confirm that all titles and statuses are represented in order, and that long titles remain readable at a 320-pixel viewport.

### Tests for User Story 1

- [X] T009 [US1] Add display tests for task titles, completed and incomplete indicators, input order, and 100 supplied tasks in `src/components/TaskList/TaskList.test.tsx`.

### Implementation for User Story 1

- [X] T010 [US1] Render the supplied tasks as semantic `ul`/`li` entries with readable titles, a checkmark and strikethrough for completed tasks, an unchecked checkbox for incomplete tasks, and responsive wrapping styles in `src/components/TaskList/TaskList.tsx` and `src/components/TaskList/TaskList.css`.

**Checkpoint**: A mixed-status list, including 100 tasks and long titles, is independently reviewable.

## Phase 4: User Story 2 - Change a task's completion status (Priority: P1)

**Goal**: Let pointer and keyboard users request a task toggle while preserving the specified same-task pointer cooldown.

**Independent Test**: Activate completed and incomplete tasks by pointer, Space, and Enter; confirm the correct task ID is reported once per accepted activation, with same-task pointer repeats suppressed for 300 ms and other tasks and keyboard unaffected.

### Tests for User Story 2

- [X] T011 [US2] Add interaction and accessibility tests for one callback per accepted activation, correct task IDs, Space and Enter activation, Tab navigation, accessible task names and pressed states, focus visibility, and the 300 ms same-task pointer cooldown in `src/components/TaskList/TaskList.test.tsx`.

### Implementation for User Story 2

- [X] T012 [US2] Make each task control a `button type="button"` with an accessible name and `aria-pressed` state; call `onToggle` with its task ID, suppress only repeated same-task pointer activations within 300 ms, preserve keyboard activation, and add hover and focus-visible styles in `src/components/TaskList/TaskList.tsx` and `src/components/TaskList/TaskList.css`.

**Checkpoint**: Pointer and keyboard interactions report the correct toggle request and expose task state accessibly.

## Phase 5: User Story 3 - Understand an empty task list (Priority: P2)

**Goal**: Clearly communicate when the supplied task collection is empty.

**Independent Test**: Supply an empty task collection and confirm that “No tasks yet” appears with no task controls.

### Tests for User Story 3

- [X] T013 [US3] Add an empty-list test that checks the exact “No tasks yet” message and absence of task controls in `src/components/TaskList/TaskList.test.tsx`.

### Implementation for User Story 3

- [X] T014 [US3] Add conditional empty-state rendering with the exact “No tasks yet” text and no task buttons when `tasks` is empty in `src/components/TaskList/TaskList.tsx`.

**Checkpoint**: Empty and non-empty input states are independently covered.

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Document consumption requirements and run the complete specification validation.

- [X] T015 [P] Document the public props, React peer dependency, and compiled stylesheet usage in `src/components/TaskList/README.md`.
- [X] T016 Run the automated tests, TypeScript check, and production build from `package.json`; confirm no runtime console warnings, and measure `dist/TaskList.js` plus `dist/TaskList.css` together to verify the combined uncompressed size is strictly below 5,000 bytes.
- [ ] T017 Complete the responsive and assistive-technology review using `specs/001-task-list-component/quickstart.md`, including the 320-pixel viewport, desktop layout, visible focus, screen-reader task/status announcements, and 100-task list.

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; its separate configuration files can be created in parallel.
- **Foundational (Phase 2)**: Depends on Setup; blocks all user-story work.
- **User Stories (Phases 3-5)**: Depend on the Foundational phase and proceed in specification priority order. The story implementations share `TaskList.tsx` and `TaskList.css`, so they are sequenced to avoid conflicting edits.
- **Polish (Phase 6)**: Depends on all three user stories.

### User Story Dependencies

- **User Story 1 (P1)**: Starts after the foundation; no behavioral dependency on another story.
- **User Story 2 (P1)**: Starts after User Story 1 because it adds interaction to the task entries rendered there.
- **User Story 3 (P2)**: Has no behavioral dependency on User Story 2, but follows it in this execution sequence to avoid concurrent edits to `TaskList.tsx`; its empty-state behavior depends only on the shared component foundation.

### Parallel Opportunities

- T001-T005 can be prepared in parallel because each targets distinct directory/configuration paths.
- Within each story, complete its test task before changing the implementation task.
- T015 can be prepared independently of source changes once the shared public API is established.
- User-story source tasks are not marked parallel because they update the same component and stylesheet.

## Parallel Example: Setup

```text
Task: T002 Configure package dependencies and scripts in package.json
Task: T003 Configure strict TypeScript options in tsconfig.json
Task: T004 Configure build and test output in vite.config.ts
Task: T005 Configure Tailwind and PostCSS in tailwind.config.cjs and postcss.config.cjs
```

## Implementation Strategy

### MVP First (User Story 1)

1. Complete Setup and Foundational phases.
2. Complete User Story 1 and run its focused display tests.
3. Validate ordered mixed-status display, 100-task content, and long-title wrapping.

### Incremental Delivery

1. Add User Story 2 and validate pointer/keyboard activation, cooldown behavior, and accessible control state.
2. Add User Story 3 and validate the empty state.
3. Complete the responsive, assistive-technology, type, build, and bundle-size checks.

### Parallel Team Strategy

1. Prepare independent package and tool configuration tasks in Phase 1 concurrently.
2. Complete the shared component foundation before story work.
3. Keep story implementation sequential because the design intentionally uses one component and stylesheet.

## Notes

- Every task uses the required checkbox, sequential ID, optional parallel marker, story label where applicable, and concrete file path.
- Tests are included per the explicit user-provided implementation breakdown.
- `data-model.md` is the canonical source for constrained task fields; T007 cites each field explicitly.
- Task checkboxes remain unchecked until implementation work is completed.

## Phase 7: Convergence

- [ ] T018 Complete and record manual 320-pixel and desktop responsive validation plus real assistive-technology verification for visible focus and task/status announcements in `specs/001-task-list-component/quickstart.md` per SC-004 and SC-005 (partial)
