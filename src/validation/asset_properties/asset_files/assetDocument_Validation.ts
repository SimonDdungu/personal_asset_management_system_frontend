import { z } from "zod";

export const createAssetDocumentSchema = z.object({
    assetDocumentTypeName: z.string("Document type is required.")
        .min(1, "Document type is required.")
        .max(100, "Document type exceeds limit."),
    documents: z.array(z.file("Document file is required."))
        .min(1, "At least one document is required."),
});

export type CreateAssetDocumentFormData = z.infer<typeof createAssetDocumentSchema>;

export const updateAssetDocumentSchema = z.object({
    assetDocumentTypeName: z.string()
        .max(100, "Document type exceeds limit.")
        .optional(),
});

export type UpdateAssetDocumentFormData = z.infer<typeof updateAssetDocumentSchema>;
