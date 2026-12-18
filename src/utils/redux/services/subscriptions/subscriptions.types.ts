import { SubscriptionType } from '@/utils/enums/common'
import { SubscriptionEntity } from '@/utils/types/subscription'

export type SubscriptionInputs = {
    id: number
    type: SubscriptionType
}

export type GetSubscriptionsResponse = SubscriptionEntity[]
