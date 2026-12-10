# Task List Public API Contract

## Types

```typescript
export interface Task {
  id: string | number;
  title: string;
  completed: boolean;
}

export interface TaskListProps {
  tasks: Task[];
  onToggle: (taskId: string | number) => void;
}

export function TaskList(props: TaskListProps): JSX.Element;
```

## Behavior

- `tasks` is the authoritative, ordered input. The component does not mutate it or maintain a separate completion state.
- Each task is rendered as one item in a semantic list. Its native toggle button has a stable accessible name derived from the task title and an `aria-pressed` value matching `completed`.
- Space and Enter activate a focused task button. A pointer activation of a task calls `onToggle(task.id)` once unless that same task had an accepted pointer activation less than 300 ms earlier.
- Suppression is scoped to the same task and pointer input. It does not suppress keyboard activation or an activation of a different task.
- When `tasks` is empty, the component shows "No tasks yet" and no task controls.
- The component does not throw away or reorder entries. IDs must be unique within the supplied list. Render keys must preserve the ID type so numeric and string identifiers with the same textual value do not collide.

## Styling and Packaging

- The component uses responsive Tailwind utility styles and includes compiled CSS in its package output.
- Consumers do not need Tailwind installed or configured.
- React is externalized and is the only runtime package dependency.
