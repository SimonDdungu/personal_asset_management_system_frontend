export interface CreateNotificationRequest {
    title: string;
    message: string;
    relatedEntityId: string;
    relatedEntityType: string;
    type: string;
    scheduledDate: string;
}

export interface UpdateNotificationRequest {
    title?: string;
    message?: string;
    relatedEntityId?: string;
    relatedEntityType?: string;
    type?: string;
    scheduledDate?: string;
    read?: boolean;
}

export interface NotificationResponse {
    id: string;
    title: string;
    message: string;
    relatedEntityId?: string;
    relatedEntityType?: string;
    type: string;
    scheduledDate?: string;
    sentAt?: string;
    read: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface NotificationSearchFilter {
    title?: string;
    relatedEntityId?: string;
    relatedEntityType?: string;
    type?: string;
    read?: boolean;
    scheduledAfter?: string;
    scheduledBefore?: string;
}

export interface NotificationSearchResponse {
    id: string;
    title: string;
    message: string;
    relatedEntityId?: string;
    relatedEntityType?: string;
    type: string;
    scheduledDate?: string;
    sentAt?: string;
    read: boolean;
}
