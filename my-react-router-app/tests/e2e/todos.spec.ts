import { test, expect } from "@playwright/test";

test.describe("Todo App", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should display the todo app title", async ({ page }) => {
    await expect(page.locator("h1")).toHaveText("Todo App");
  });

  test("should show empty state when no todos", async ({ page }) => {
    await expect(page.getByText("No todos yet")).toBeVisible();
  });

  test("should add a new todo", async ({ page }) => {
    const todoTitle = "Buy groceries";

    await page.getByPlaceholder("What needs to be done?").fill(todoTitle);
    await page.getByRole("button", { name: "Add" }).click();

    await expect(page.getByText(todoTitle)).toBeVisible();
  });

  test("should toggle todo completion", async ({ page }) => {
    const todoTitle = "Test todo " + Date.now();

    await page.getByPlaceholder("What needs to be done?").fill(todoTitle);
    await page.getByRole("button", { name: "Add" }).click();

    await expect(page.getByText(todoTitle)).toBeVisible();

    await page.getByRole("button", { name: "Mark as complete" }).first().click();

    await expect(page.getByText(todoTitle)).toHaveClass(/line-through/);
  });

  test("should delete a todo", async ({ page }) => {
    const todoTitle = "Todo to delete " + Date.now();

    await page.getByPlaceholder("What needs to be done?").fill(todoTitle);
    await page.getByRole("button", { name: "Add" }).click();

    await expect(page.getByText(todoTitle)).toBeVisible();

    await page.getByRole("button", { name: "Delete todo" }).first().click();

    await expect(page.getByText(todoTitle)).not.toBeVisible();
  });

  test("should not add empty todo", async ({ page }) => {
    await page.getByRole("button", { name: "Add" }).click();

    await expect(page.getByText("No todos yet")).toBeVisible();
  });
});
