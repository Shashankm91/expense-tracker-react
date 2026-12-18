import { useState, useEffect } from "react";
import type { Expense } from "./types";
import ExpenseItem from "./components/ExpenseItem";
import FormComponent from "./components/FormComponent";

function App() {
  // 1. Expenses state — localStorage se load karo
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  // 2. Jab bhi expenses badle, localStorage mein save karo
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // 3. Form se naya expense aaye
  const handleAdd = (title: string, amount: number, category: string) => {
    const newExpense: Expense = {
      id: Date.now(),
      title: title,
      amount: amount,
      category: category,
    };
    setExpenses([...expenses, newExpense]);
  };

  // 4. Delete button dabane par
  const handleDelete = (id: number) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  // 5. Total nikalo
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-center mb-6">
          💰 Expense Tracker
        </h1>

        {/* Form component — onAdd function pass kiya */}
        <FormComponent onAdd={handleAdd} />

        {/* Total */}
        <h2 className="text-lg font-semibold mb-2">Total: ₹{total}</h2>

        {/* List */}
        {expenses.length === 0 ? (
          <p className="text-gray-500 text-center">No expenses yet.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {expenses.map((exp) => (
              <ExpenseItem
                key={exp.id}
                expense={exp}
                onDelete={handleDelete}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;