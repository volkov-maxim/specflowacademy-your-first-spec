# Data Model: Task List Component

## Task

An item displayed by the task list.

| Field | Type | Constraints |
|---|---|---|
| `id` | `string \| number` | Required; unique within the supplied list; used to identify a toggle request |
| `title` | `string` | Required; readable text; wraps rather than truncating |
| `completed` | `boolean` | Required; supplied state rendered as the current toggle state |

## Task List

An ordered collection of `Task` items supplied by the parent. It may be empty. An empty collection renders the defined empty state and no task controls.

## Ownership and Transitions

- The parent owns the task collection and completion state.
- Activating an accepted task requests a toggle by reporting its `id` through `onToggle`.
- The parent applies the transition (`incomplete` to `complete`, or `complete` to `incomplete`) and supplies the updated task collection.
- Repeated pointer activation of the same task within 300 ms of its last accepted pointer activation is suppressed. This local cooldown metadata is not part of the task model.
- Keyboard activation and activation of a different task are not suppressed by this cooldown.

See [the public API contract](./contracts/task-list-api.md) for prop and event details.
