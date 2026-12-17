import { SubscriptionType } from '@/utils/enums/common'

export type SubscriptionEntity = {
    type: SubscriptionType
    createdAt: Date
    entity: {
        id: number
        name: string
        slug: string
    }
}
