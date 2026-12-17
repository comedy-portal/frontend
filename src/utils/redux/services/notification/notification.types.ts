import { INotification, INotificationContent } from '@/utils/types/notifications'

export type GetNotificationsResponse = {
    id: number
    type: 'CONTENT_CREATED'
    entity: INotification | null
    content: INotificationContent | null
    createdAt: Date
}[]
