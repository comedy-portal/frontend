import { Skeleton } from '@/components/ui/skeleton'

import { SubscriptionsFeedItemSkeleton } from './subscriptions-feed-item-skeleton'

const BLOCK_QTY = 5

export const SubscriptionsFeedSkeleton = () => {
    return (
        <Skeleton className="space-y-3">
            {Array.from({ length: BLOCK_QTY }).map((_, i) => (
                <SubscriptionsFeedItemSkeleton key={`subscriptions-feed-item-skeleton-${i}`} />
            ))}
        </Skeleton>
    )
}
