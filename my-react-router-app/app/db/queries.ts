import { eq } from "drizzle-orm";
import { todos, type NewTodo } from "../../database/schema";
import type { DbClient } from "./client";

export async function getAllTodos(db: DbClient) {
  return db.select().from(todos).orderBy(todos.createdAt);
}

export async function getTodoById(db: DbClient, id: number) {
  const result = await db.select().from(todos).where(eq(todos.id, id));
  return result[0] ?? null;
}

export async function createTodo(db: DbClient, data: Pick<NewTodo, "title">) {
  const result = await db
    .insert(todos)
    .values({
      title: data.title,
    })
    .returning();
  return result[0];
}

export async function updateTodo(
  db: DbClient,
  id: number,
  data: Partial<Pick<NewTodo, "title" | "completed">>
) {
  const result = await db
    .update(todos)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(eq(todos.id, id))
    .returning();
  return result[0] ?? null;
}

export async function deleteTodo(db: DbClient, id: number) {
  const result = await db.delete(todos).where(eq(todos.id, id)).returning();
  return result[0] ?? null;
}

export async function toggleTodoCompleted(db: DbClient, id: number) {
  const todo = await getTodoById(db, id);
  if (!todo) return null;

  return updateTodo(db, id, { completed: !todo.completed });
}
