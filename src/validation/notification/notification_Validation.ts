import { z } from "zod";

const titleSchema = z.string("Title is required.")
    .min(1, "Title is required.")
    .max(255, "Title exceeds limit.");

const messageSchema = z.string("Message is required.")
    .min(1, "Message is required.")
    .max(255, "Message exceeds limit.");

const relatedEntityIdSchema = z.string("Related entity ID is required.")
    .min(1, "Related entity ID is required.")
    .max(255, "Related entity ID exceeds limit.");

const relatedEntityTypeSchema = z.string("Related entity type is required.")
    .min(1, "Related entity type is required.")
    .max(255, "Related entity type exceeds limit.");

export const createNotificationSchema = z.object({
    title: titleSchema,
    message: messageSchema,
    relatedEntityId: relatedEntityIdSchema,
    relatedEntityType: relatedEntityTypeSchema,
    type: z.string("Notification type is required.")
        .min(1, "Notification type is required."),
    scheduledDate: z.string("Scheduled date is required.")
        .min(1, "Scheduled date is required."),
});

export type CreateNotificationFormData = z.infer<typeof createNotificationSchema>;

export const updateNotificationSchema = z.object({
    title: titleSchema.optional(),
    message: messageSchema.optional(),
    relatedEntityId: relatedEntityIdSchema.optional(),
    relatedEntityType: relatedEntityTypeSchema.optional(),
    type: z.string().optional(),
    scheduledDate: z.string().optional(),
    read: z.boolean().optional(),
});

export type UpdateNotificationFormData = z.infer<typeof updateNotificationSchema>;
