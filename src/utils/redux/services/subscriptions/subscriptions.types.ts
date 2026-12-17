import { SubscriptionType } from '@/utils/enums/common'
import { SubscriptionEntity } from '@/utils/types/subscription'

export type SubscribeInputs = {
    id: number
    type: SubscriptionType
}

export type UnsubscribeInputs = {
    id: number
    type: SubscriptionType
}

export type GetSubscriptionsResponse = SubscriptionEntity[]
