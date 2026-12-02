import { z } from "zod";
import { maxMoneyValue } from "@/src/constants/asset_properties/maxMoneyValue";
import currencyCodes from "currency-codes";

const currencySchema = z.string("Currency is required.")
    .max(3, "Currency cannot exceed 3 characters.")
    .refine((value) => currencyCodes.code(value) !== undefined, "Invalid currency.");

const amountSchema = z.number()
    .min(0, "Amount cannot be negative.")
    .max(maxMoneyValue, "Amount exceeds limit.");

const interestRateSchema = z.number()
    .min(0, "Interest rate cannot be negative.")
    .max(100, "Interest rate cannot exceed 100%.");

export const createLiabilitySchema = z.object({
    name: z.string("Name is required.")
        .min(1, "Name is required.")
        .max(255, "Name exceeds limit."),
    creditor: z.string("Creditor is required.")
        .min(1, "Creditor is required.")
        .max(255, "Creditor exceeds limit."),
    category: z.string("Liability category is required.")
        .min(1, "Liability category is required."),
    currency: currencySchema,
    originalAmount: amountSchema,
    outstandingAmount: amountSchema,
    secured: z.boolean("Secured status is required."),
    interestRate: interestRateSchema.optional(),
    startDate: z.string().optional(),
    maturityDate: z.string().optional(),
    description: z.string().optional(),
});

export type CreateLiabilityFormData = z.infer<typeof createLiabilitySchema>;

export const updateLiabilitySchema = z.object({
    name: z.string().max(255, "Name exceeds limit.").optional(),
    creditor: z.string().max(255, "Creditor exceeds limit.").optional(),
    category: z.string().optional(),
    currency: currencySchema.optional(),
    originalAmount: amountSchema.optional(),
    outstandingAmount: amountSchema.optional(),
    secured: z.boolean().optional(),
    interestRate: interestRateSchema.optional(),
    startDate: z.string().optional(),
    maturityDate: z.string().optional(),
    description: z.string().optional(),
});

export type UpdateLiabilityFormData = z.infer<typeof updateLiabilitySchema>;
