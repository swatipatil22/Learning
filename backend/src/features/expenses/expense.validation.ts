import type { CreateExpenseInput } from "./expense.service.js";

export type ValidationError = { error: string };

export function parseCreateExpenseBody(
  body: unknown,
): CreateExpenseInput | ValidationError {
  if (body === null || typeof body !== "object") {
    return { error: "invalid JSON body" };
  }
  const b = body as Record<string, unknown>;
  const parsed = Number(b.amount);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return { error: "amount must be a positive number" };
  }
  const description =
    typeof b.description === "string" && b.description.trim().length > 0
      ? b.description.trim()
      : null;
  if (!description) {
    return { error: "description is required" };
  }
  const category =
    typeof b.category === "string" && b.category.trim().length > 0
      ? b.category.trim()
      : "general";
  let spentAt = new Date();
  if (typeof b.spentAt === "string" && b.spentAt.length > 0) {
    const d = new Date(b.spentAt);
    if (!Number.isNaN(d.getTime())) spentAt = d;
  }
  return {
    amount: parsed.toString(),
    description,
    category,
    spentAt,
  };
}
