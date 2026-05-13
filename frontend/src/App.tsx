import { ErrorBanner } from "./components/ErrorBanner";
import { ExpenseForm } from "./components/ExpenseForm";
import { ExpenseList } from "./components/ExpenseList";
import { useExpenses } from "./hooks/useExpenses";

export default function App() {
  const { items, loading, saving, error, create, remove } = useExpenses();

  return (
    <>
      <h1>Expense tracker</h1>
      <p className="sub">
        Add entries and keep a running list. The API is under{" "}
        <code>/api</code> (Ingress on Minikube, or Vite proxy in dev).
      </p>

      <ErrorBanner message={error} />

      <ExpenseForm saving={saving} onCreate={create} />

      <ExpenseList
        items={items}
        loading={loading}
        onRemove={(id) => void remove(id)}
      />
    </>
  );
}
