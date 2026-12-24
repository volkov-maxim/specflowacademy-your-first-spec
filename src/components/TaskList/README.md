# TaskList

`TaskList` is a controlled React 18 task-list component.

```tsx
import { TaskList } from "./TaskList";
import "./TaskList.css";

<TaskList
  tasks={[
    { id: "1", title: "Write specification", completed: false }
  ]}
  onToggle={(taskId) => {
    // Update the parent-owned tasks collection.
  }}
/>;
```

The package ships compiled CSS. React is the only runtime dependency; consuming
applications do not need Tailwind configured.
