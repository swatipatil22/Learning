import type { Expense as ExpenseRow } from "@prisma/client";

export type ExpenseResponse = {
  id: string;
  amount: string;
  description: string;
  category: string;
  spentAt: string;
  createdAt: string;
};

export function toExpenseResponse(row: ExpenseRow): ExpenseResponse {
  return {
    id: row.id,
    amount: row.amount.toString(),
    description: row.description,
    category: row.category,
    spentAt: row.spentAt.toISOString(),
    createdAt: row.createdAt.toISOString(),
  };
}
