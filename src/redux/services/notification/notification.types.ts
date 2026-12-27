import { PaginatedResponse } from '@/utils/types/common'
import { NotificationEntity } from '@/utils/types/notifications'

export type GetNotificationsResponse = PaginatedResponse<NotificationEntity>

export type GetUnreadNotificationsCountResponse = {
    count: number
}
