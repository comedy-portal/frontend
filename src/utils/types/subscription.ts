import { SubscriptionType } from '@/utils/enums/common'

export type SubscriptionEntity = {
    type: SubscriptionType
    createdAt: string
    entity: {
        id: number
        name: string
        slug: string
    }
}
