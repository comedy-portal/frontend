import { SubscriptionType } from '@/utils/enums/common'

export type NotificationSource = {
    type: SubscriptionType
    id: number
    name: string
    slug: string
}

export type NotificationContent = {
    id: number
    name: string
    type: string
    contentImages: { url: string }[]
}

export type NotificationEntity = {
    id: number
    type: 'CONTENT_CREATED'
    entity: NotificationSource | null
    content: NotificationContent | null
    createdAt: Date
}
