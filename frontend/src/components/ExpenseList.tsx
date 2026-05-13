import type { Expense } from "../types/expense";

type Props = {
  items: Expense[];
  loading: boolean;
  onRemove: (id: string) => void;
};

export function ExpenseList({ items, loading, onRemove }: Props) {
  const total = items.reduce((sum, x) => sum + Number(x.amount), 0);

  return (
    <section className="card">
      <h2>
        Recent expenses
        {items.length > 0 ? (
          <span className="meta" style={{ marginLeft: "0.5rem" }}>
            · total {total.toFixed(2)}
          </span>
        ) : null}
      </h2>
      {loading ? (
        <p className="empty">Loading…</p>
      ) : items.length === 0 ? (
        <p className="empty">No expenses yet.</p>
      ) : (
        <ul className="list">
          {items.map((x) => (
            <li key={x.id}>
              <div>
                <div>{x.description}</div>
                <div className="meta">
                  {x.category} ·{" "}
                  {new Date(x.spentAt).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div className="amount">{Number(x.amount).toFixed(2)}</div>
                <button
                  type="button"
                  className="ghost"
                  onClick={() => onRemove(x.id)}
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
