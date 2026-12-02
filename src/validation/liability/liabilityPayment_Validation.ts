import { z } from "zod";
import { maxMoneyValue } from "@/src/constants/asset_properties/maxMoneyValue";

export const createLiabilityPaymentSchema = z.object({
    liabilityId: z.uuid("Invalid liability ID."),
    paymentScheduleId: z.uuid("Invalid payment schedule ID.").optional(),
    amountPaid: z.number("Payment amount is required.")
        .min(0.01, "Payment amount must be greater than zero.")
        .max(maxMoneyValue, "Payment amount exceeds limit."),
    paymentDate: z.string("Payment date is required.")
        .min(1, "Payment date is required."),
    reference: z.string().max(255, "Payment reference exceeds limit.").optional(),
});

export type CreateLiabilityPaymentFormData = z.infer<typeof createLiabilityPaymentSchema>;
