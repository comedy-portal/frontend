import { ContentType, SubscriptionType } from '@/utils/enums/common'

export type SubscriptionEntity = {
    type: SubscriptionType
    createdAt: string
    entity: {
        id: number
        name: string
        slug: string
        isAgent: boolean
        contentCount: number
        latestContent: { id: number; name: string; type: ContentType; year: number } | null
    }
}
