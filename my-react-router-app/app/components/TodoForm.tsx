import { Form } from "react-router";

interface TodoFormProps {
  isSubmitting: boolean;
}

export function TodoForm({ isSubmitting }: TodoFormProps) {
  return (
    <Form method="post" className="flex gap-2">
      <input
        type="text"
        name="title"
        placeholder="What needs to be done?"
        className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
        disabled={isSubmitting}
        required
      />
      <button
        type="submit"
        disabled={isSubmitting}
        className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isSubmitting ? "Adding..." : "Add"}
      </button>
    </Form>
  );
}
