import { z } from "zod";

export const createAssetImageSchema = z.object({
    images: z.array(z.file("Image file is required."))
        .min(1, "At least one image is required."),
    primaryImageIndex: z.number()
        .int()
        .min(0, "Primary image index cannot be negative.")
        .optional(),
});

export type CreateAssetImageFormData = z.infer<typeof createAssetImageSchema>;

export const updateAssetImageSchema = z.object({
    primaryImageIndex: z.number()
        .int()
        .min(0, "Primary image index cannot be negative.")
        .optional(),
});

export type UpdateAssetImageFormData = z.infer<typeof updateAssetImageSchema>;
