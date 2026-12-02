import { z } from "zod";

export const createPhysicalCashSchema = z.object({
});

export type CreatePhysicalCashFormData = z.infer<typeof createPhysicalCashSchema>;

export const updatePhysicalCashSchema = z.object({});

export type UpdatePhysicalCashFormData = z.infer<typeof updatePhysicalCashSchema>;
