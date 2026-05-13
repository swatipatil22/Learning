import type { Request, Response } from "express";
import {
  createExpense,
  deleteExpense,
  listExpenses,
} from "./expense.service.js";
import { parseCreateExpenseBody } from "./expense.validation.js";

export async function listExpensesHandler(_req: Request, res: Response) {
  const items = await listExpenses();
  res.json(items);
}

export async function createExpenseHandler(req: Request, res: Response) {
  const parsed = parseCreateExpenseBody(req.body);
  if ("error" in parsed) {
    res.status(400).json({ error: parsed.error });
    return;
  }
  const created = await createExpense(parsed);
  res.status(201).json(created);
}

export async function deleteExpenseHandler(req: Request, res: Response) {
  const { id } = req.params;
  const ok = await deleteExpense(id);
  if (!ok) {
    res.status(404).json({ error: "not found" });
    return;
  }
  res.status(204).send();
}
