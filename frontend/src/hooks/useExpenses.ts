import { useCallback, useEffect, useState } from "react";
import * as expensesApi from "../api/expenses";
import type { Expense, NewExpensePayload } from "../types/expense";

export function useExpenses() {
  const [items, setItems] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setError(null);
    setLoading(true);
    try {
      const data = await expensesApi.listExpenses();
      setItems(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load expenses");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const create = useCallback(async (payload: NewExpensePayload) => {
    setSaving(true);
    setError(null);
    try {
      await expensesApi.createExpense(payload);
      await refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not save");
    } finally {
      setSaving(false);
    }
  }, [refresh]);

  const remove = useCallback(async (id: string) => {
    setError(null);
    try {
      await expensesApi.deleteExpense(id);
      setItems((prev) => prev.filter((x) => x.id !== id));
    } catch {
      setError("Delete failed");
    }
  }, []);

  return {
    items,
    loading,
    saving,
    error,
    refresh,
    create,
    remove,
  };
}
