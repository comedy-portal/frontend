import { INotification, INotificationContent } from '@/utils/types/notifications'

export type GetNotificationsResponse = {
    id: number
    // Mirrors the backend `EventType` enum
    type: 'CONTENT_CREATED'
    entity: INotification | null
    content: INotificationContent | null
    createdAt: Date
}[]
