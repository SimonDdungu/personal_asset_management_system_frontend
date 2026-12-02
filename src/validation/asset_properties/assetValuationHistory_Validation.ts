import { z } from "zod";
import { maxMoneyValue } from "@/src/constants/asset_properties/maxMoneyValue";

export const createAssetValuationHistorySchema = z.object({
    assetId: z.uuid("Invalid asset ID."),
    value: z.number("Valuation is required.")
        .min(0, "Valuation cannot be negative.")
        .max(maxMoneyValue, "Valuation exceeds limit."),
});

export type CreateAssetValuationHistoryFormData = z.infer<typeof createAssetValuationHistorySchema>;
