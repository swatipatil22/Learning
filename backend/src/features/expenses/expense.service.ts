import { prisma } from "../../lib/prisma.js";
import { toExpenseResponse, type ExpenseResponse } from "./expense.dto.js";

export async function listExpenses(): Promise<ExpenseResponse[]> {
  const rows = await prisma.expense.findMany({
    orderBy: { spentAt: "desc" },
  });
  return rows.map(toExpenseResponse);
}

export type CreateExpenseInput = {
  amount: string;
  description: string;
  category: string;
  spentAt: Date;
};

export async function createExpense(
  input: CreateExpenseInput,
): Promise<ExpenseResponse> {
  const row = await prisma.expense.create({
    data: {
      amount: input.amount,
      description: input.description,
      category: input.category,
      spentAt: input.spentAt,
    },
  });
  return toExpenseResponse(row);
}

export async function deleteExpense(id: string): Promise<boolean> {
  try {
    await prisma.expense.delete({ where: { id } });
    return true;
  } catch {
    return false;
  }
}
