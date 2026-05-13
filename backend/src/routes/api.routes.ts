import { Router } from "express";
import { expenseRouter } from "../features/expenses/expense.routes.js";

export const apiRouter = Router();

apiRouter.use("/api/expenses", expenseRouter);
