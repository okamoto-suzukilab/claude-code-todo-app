import { Form, useFetcher } from "react-router";
import type { Todo } from "../../database/schema";

interface TodoItemProps {
  todo: Todo;
}

export function TodoItem({ todo }: TodoItemProps) {
  const toggleFetcher = useFetcher();
  const deleteFetcher = useFetcher();

  const isToggling = toggleFetcher.state !== "idle";
  const isDeleting = deleteFetcher.state !== "idle";
  const isOptimisticallyCompleted =
    toggleFetcher.state !== "idle" ? !todo.completed : todo.completed;

  return (
    <li
      className={`flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg transition-opacity ${
        isDeleting ? "opacity-50" : ""
      }`}
    >
      <toggleFetcher.Form method="post" action={`/todos/${todo.id}/toggle`}>
        <button
          type="submit"
          disabled={isToggling}
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
            isOptimisticallyCompleted
              ? "bg-green-500 border-green-500 text-white"
              : "border-gray-300 dark:border-gray-500 hover:border-green-500"
          }`}
          aria-label={isOptimisticallyCompleted ? "Mark as incomplete" : "Mark as complete"}
        >
          {isOptimisticallyCompleted && (
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          )}
        </button>
      </toggleFetcher.Form>

      <span
        className={`flex-1 ${
          isOptimisticallyCompleted
            ? "line-through text-gray-400 dark:text-gray-500"
            : "text-gray-900 dark:text-white"
        }`}
      >
        {todo.title}
      </span>

      <deleteFetcher.Form method="post" action={`/todos/${todo.id}/delete`}>
        <button
          type="submit"
          disabled={isDeleting}
          className="p-1 text-gray-400 hover:text-red-500 transition-colors disabled:opacity-50"
          aria-label="Delete todo"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </deleteFetcher.Form>
    </li>
  );
}
