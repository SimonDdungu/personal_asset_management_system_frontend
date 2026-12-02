import { z } from "zod";
import { maxMoneyValue } from "@/src/constants/asset_properties/maxMoneyValue";
import currencyCodes from "currency-codes";

const currencySchema = z.string("Currency is required.")
    .max(3, "Currency cannot exceed 3 characters.")
    .refine((value) => currencyCodes.code(value) !== undefined, "Invalid currency.");

const estimatedValueSchema = z.number()
    .min(0, "Estimated value cannot be negative.")
    .max(maxMoneyValue, "Estimated value exceeds limit.");

export const createLiabilityCollateralSchema = z.object({
    liabilityId: z.uuid("Invalid liability ID."),
    name: z.string("Collateral name is required.")
        .min(1, "Collateral name is required.")
        .max(255, "Collateral name exceeds limit."),
    description: z.string().optional(),
    currency: currencySchema,
    estimatedValue: estimatedValueSchema,
});

export type CreateLiabilityCollateralFormData = z.infer<typeof createLiabilityCollateralSchema>;

export const updateLiabilityCollateralSchema = z.object({
    name: z.string().max(255, "Collateral name exceeds limit.").optional(),
    description: z.string().optional(),
    currency: currencySchema.optional(),
    estimatedValue: estimatedValueSchema.optional(),
});

export type UpdateLiabilityCollateralFormData = z.infer<typeof updateLiabilityCollateralSchema>;
