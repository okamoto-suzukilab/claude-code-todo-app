import { redirect } from "react-router";
import type { Route } from "./+types/todos.delete";
import { createDbClient, deleteTodo } from "~/db";

export async function action({ params, context }: Route.ActionArgs) {
  const db = createDbClient(context.cloudflare.env.DB);
  const id = Number(params.id);

  if (isNaN(id)) {
    throw new Response("Invalid todo ID", { status: 400 });
  }

  await deleteTodo(db, id);
  return redirect("/");
}
