import { Form, useNavigation } from "react-router";
import type { Route } from "./+types/todos";
import { createDbClient, getAllTodos, createTodo } from "~/db";
import { TodoList } from "~/components/TodoList";
import { TodoForm } from "~/components/TodoForm";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Todo App" },
    { name: "description", content: "A simple todo application" },
  ];
}

export async function loader({ context }: Route.LoaderArgs) {
  const db = createDbClient(context.cloudflare.env.DB);
  const todos = await getAllTodos(db);
  return { todos };
}

export async function action({ request, context }: Route.ActionArgs) {
  const db = createDbClient(context.cloudflare.env.DB);
  const formData = await request.formData();
  const title = formData.get("title");

  if (typeof title !== "string" || title.trim() === "") {
    return { error: "Title is required" };
  }

  await createTodo(db, { title: title.trim() });
  return { success: true };
}

export default function Todos({ loaderData, actionData }: Route.ComponentProps) {
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Todo App
        </h1>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
          <TodoForm isSubmitting={isSubmitting} />
          {actionData && "error" in actionData && (
            <p className="mt-2 text-red-500 text-sm">{actionData.error}</p>
          )}
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <TodoList todos={loaderData.todos} />
        </div>
      </div>
    </div>
  );
}
