import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";

type ExpenseFormProps = {
  onAdd: (title: string, amount: number, category: string) => void;
};

export default function ExpenseForm({ onAdd }: ExpenseFormProps) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (title === "" || amount === "") return;
    onAdd(title, Number(amount), category);
    setTitle("");
    setAmount("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-2 bg-white p-4 rounded shadow mb-4"
    >
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
        className="border p-2 rounded"
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setAmount(e.target.value)}
        className="border p-2 rounded"
      />
      <select
        value={category}
        onChange={(e: ChangeEvent<HTMLSelectElement>) => setCategory(e.target.value)}
        className="border p-2 rounded"
      >
        <option>Food</option>
        <option>Transport</option>
        <option>Shopping</option>
        <option>Other</option>
      </select>
      <button
        type="submit"
        className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
      >
        Add Expense
      </button>
    </form>
  );
}