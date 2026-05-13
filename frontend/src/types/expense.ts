export type Expense = {
  id: string;
  amount: string;
  description: string;
  category: string;
  spentAt: string;
  createdAt: string;
};

export type NewExpensePayload = {
  amount: string;
  description: string;
  category: string;
  spentAtIso: string;
};
