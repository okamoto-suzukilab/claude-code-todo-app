import { redirect } from "react-router";
import type { Route } from "./+types/todos.toggle";
import { createDbClient, toggleTodoCompleted } from "~/db";

export async function action({ params, context }: Route.ActionArgs) {
  const db = createDbClient(context.cloudflare.env.DB);
  const id = Number(params.id);

  if (isNaN(id)) {
    throw new Response("Invalid todo ID", { status: 400 });
  }

  await toggleTodoCompleted(db, id);
  return redirect("/");
}
