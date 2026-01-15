import { describe, it, expect } from "vitest";
import { todos, type Todo, type NewTodo } from "../../database/schema";
import { getTableName, getTableColumns } from "drizzle-orm";

describe("todos schema", () => {
  it("should have the correct table name", () => {
    expect(getTableName(todos)).toBe("todos");
  });

  it("should have all required columns", () => {
    const columns = getTableColumns(todos);
    expect(columns).toHaveProperty("id");
    expect(columns).toHaveProperty("title");
    expect(columns).toHaveProperty("completed");
    expect(columns).toHaveProperty("createdAt");
    expect(columns).toHaveProperty("updatedAt");
  });

  it("should have id as primary key", () => {
    expect(todos.id.primary).toBe(true);
  });

  it("should have title as not null", () => {
    expect(todos.title.notNull).toBe(true);
  });

  it("should have completed default to false", () => {
    expect(todos.completed.default).toBe(false);
  });

  it("should export Todo type", () => {
    const todo: Todo = {
      id: 1,
      title: "Test",
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    expect(todo.id).toBe(1);
  });

  it("should export NewTodo type with optional fields", () => {
    const newTodo: NewTodo = {
      title: "Test",
    };
    expect(newTodo.title).toBe("Test");
  });
});
