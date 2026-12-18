import type { Expense } from "../types";

type ExpenseItemProps = {
  expense: Expense;
  onDelete: (id: number) => void;
};

export default function ExpenseItem({ expense, onDelete }: ExpenseItemProps) {
  return (
    <li className="flex justify-between items-center bg-white p-3 rounded shadow">
      <span>
        <b>{expense.title}</b> — ₹{expense.amount}{" "}
        <small className="text-gray-500">({expense.category})</small>
      </span>
      <button
        onClick={() => onDelete(expense.id)}
        className="text-red-600 text-sm"
      >
        Delete
      </button>
    </li>
  );
}