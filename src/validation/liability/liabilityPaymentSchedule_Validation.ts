import { z } from "zod";
import { maxMoneyValue } from "@/src/constants/asset_properties/maxMoneyValue";

const instalmentAmountSchema = z.number()
    .min(0, "Instalment amount cannot be negative.")
    .max(maxMoneyValue, "Instalment amount exceeds limit.");

export const createLiabilityPaymentScheduleSchema = z.object({
    liabilityId: z.uuid("Invalid liability ID."),
    instalmentAmount: instalmentAmountSchema,
    instalmentDueDate: z.string("Instalment due date is required.")
        .min(1, "Instalment due date is required."),
    frequency: z.string("Payment frequency is required.")
        .min(1, "Payment frequency is required."),
    active: z.boolean("Active status is required."),
});

export type CreateLiabilityPaymentScheduleFormData = z.infer<typeof createLiabilityPaymentScheduleSchema>;

export const updateLiabilityPaymentScheduleSchema = z.object({
    instalmentAmount: instalmentAmountSchema.optional(),
    instalmentDueDate: z.string().optional(),
    frequency: z.string().optional(),
    active: z.boolean().optional(),
});

export type UpdateLiabilityPaymentScheduleFormData = z.infer<typeof updateLiabilityPaymentScheduleSchema>;
