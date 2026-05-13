import { Router } from "express";
import {
  createExpenseHandler,
  deleteExpenseHandler,
  listExpensesHandler,
} from "./expense.controller.js";

export const expenseRouter = Router();

expenseRouter.get("/", listExpensesHandler);
expenseRouter.post("/", createExpenseHandler);
expenseRouter.delete("/:id", deleteExpenseHandler);
