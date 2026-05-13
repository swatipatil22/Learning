import { FormEvent, useState } from "react";
import type { NewExpensePayload } from "../types/expense";

type Props = {
  saving: boolean;
  onCreate: (payload: NewExpensePayload) => Promise<void>;
};

export function ExpenseForm({ saving, onCreate }: Props) {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("general");
  const [spentAt, setSpentAt] = useState(() =>
    new Date().toISOString().slice(0, 10),
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    await onCreate({
      amount,
      description,
      category,
      spentAtIso: new Date(spentAt).toISOString(),
    });
    setAmount("");
    setDescription("");
    setCategory("general");
    setSpentAt(new Date().toISOString().slice(0, 10));
  }

  return (
    <section className="card">
      <h2>New expense</h2>
      <form className="form-grid" onSubmit={(e) => void handleSubmit(e)}>
        <label>
          Amount
          <input
            inputMode="decimal"
            name="amount"
            placeholder="0.00"
            value={amount}
            onChange={(ev) => setAmount(ev.target.value)}
            required
          />
        </label>
        <label>
          Description
          <input
            name="description"
            placeholder="Coffee, rent, …"
            value={description}
            onChange={(ev) => setDescription(ev.target.value)}
            required
          />
        </label>
        <label>
          Category
          <select
            name="category"
            value={category}
            onChange={(ev) => setCategory(ev.target.value)}
          >
            <option value="general">General</option>
            <option value="food">Food</option>
            <option value="transport">Transport</option>
            <option value="housing">Housing</option>
            <option value="utilities">Utilities</option>
          </select>
        </label>
        <label>
          Date
          <input
            type="date"
            name="spentAt"
            value={spentAt}
            onChange={(ev) => setSpentAt(ev.target.value)}
          />
        </label>
        <button className="primary" type="submit" disabled={saving}>
          {saving ? "Saving…" : "Add expense"}
        </button>
      </form>
    </section>
  );
}
