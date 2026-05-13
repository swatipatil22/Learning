import type { Expense, NewExpensePayload } from "../types/expense";
import { fetchJson } from "./http";

export function listExpenses(): Promise<Expense[]> {
  return fetchJson<Expense[]>("/api/expenses");
}

export function createExpense(payload: NewExpensePayload): Promise<Expense> {
  return fetchJson<Expense>("/api/expenses", {
    method: "POST",
    body: JSON.stringify({
      amount: payload.amount,
      description: payload.description,
      category: payload.category,
      spentAt: payload.spentAtIso,
    }),
  });
}

export function deleteExpense(id: string): Promise<void> {
  return fetchJson<void>(`/api/expenses/${id}`, { method: "DELETE" });
}
