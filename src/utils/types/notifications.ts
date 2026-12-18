import { ContentType } from '@/utils/enums/common'

export type NotificationSource = {
    // Venues are not on the site yet, but the API still sends their events
    type: 'comedian' | 'group' | 'venue'
    id: number
    name: string
    slug: string
}

export type NotificationContent = {
    id: number
    name: string
    type: ContentType
    contentImages: { url: string }[]
}

export type NotificationEntity = {
    id: number
    type: 'CONTENT_CREATED'
    entity: NotificationSource | null
    content: NotificationContent | null
    createdAt: string
}
