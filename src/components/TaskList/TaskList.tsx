import { useRef, type MouseEvent, type ReactElement } from "react";
import "./TaskList.css";

export interface Task {
  id: string | number;
  title: string;
  completed: boolean;
}

export interface TaskListProps {
  tasks: Task[];
  onToggle: (taskId: string | number) => void;
}

const POINTER_COOLDOWN_MS = 300;

export function TaskList({ tasks, onToggle }: TaskListProps): ReactElement {
  const lastPointerActivation = useRef<Map<string, number>>(new Map());

  const handleActivation = (
    taskId: string | number,
    event: MouseEvent<HTMLButtonElement>
  ): void => {
    if (event.detail > 0) {
      const activationKey = `${typeof taskId}:${String(taskId)}`;
      const now = Date.now();
      const lastActivation = lastPointerActivation.current.get(activationKey);

      if (
        lastActivation !== undefined &&
        now - lastActivation < POINTER_COOLDOWN_MS
      ) {
        return;
      }

      lastPointerActivation.current.set(activationKey, now);
    }

    onToggle(taskId);
  };

  if (tasks.length === 0) {
    return (
      <p className="m-0 px-4 py-3 text-sm text-slate-600">
        No tasks yet
      </p>
    );
  }

  return (
    <ul className="m-0 w-full list-none p-0" aria-label="Tasks">
      {tasks.map((task) => {
        const status = task.completed ? "completed" : "not completed";
        const key = `${typeof task.id}:${String(task.id)}`;

        return (
          <li className="w-full" key={key}>
            <button
              type="button"
              aria-label={`Task: ${task.title}, ${status}`}
              aria-pressed={task.completed}
              onClick={(event) => handleActivation(task.id, event)}
              className="flex w-full items-start gap-3 border-0 border-b border-slate-200 bg-white px-4 py-3 text-left text-slate-900 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span
                aria-hidden="true"
                className={
                  task.completed
                    ? "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-blue-600 bg-blue-600 text-xs font-bold text-white"
                    : "mt-0.5 h-5 w-5 shrink-0 rounded border border-slate-400 bg-white"
                }
              >
                {task.completed ? "✓" : null}
              </span>
              <span
                className={
                  task.completed
                    ? "min-w-0 break-words text-sm leading-5 line-through text-slate-500"
                    : "min-w-0 break-words text-sm leading-5 text-slate-900"
                }
              >
                {task.title}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
