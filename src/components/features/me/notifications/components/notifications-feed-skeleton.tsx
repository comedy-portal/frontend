import { Skeleton } from '@/components/ui/skeleton'

import { NotificationsFeedItemSkeleton } from './notifications-feed-item-skeleton'

const BLOCK_QTY = 5

export const NotificationsFeedSkeleton = () => {
    return (
        <Skeleton className="space-y-3">
            {Array.from({ length: BLOCK_QTY }).map((_, i) => (
                <NotificationsFeedItemSkeleton key={`notifications-feed-item-skeleton-${i}`} />
            ))}
        </Skeleton>
    )
}
