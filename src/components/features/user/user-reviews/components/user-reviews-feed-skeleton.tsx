import { Skeleton } from '@/components/ui/skeleton'

import { UserReviewsFeedItemSkeleton } from './user-reviews-feed-item-skeleton'

const BLOCK_QTY = 2

export const UserReviewsFeedSkeleton = () => {
    return (
        <Skeleton className="space-y-3">
            {Array.from({ length: BLOCK_QTY }).map((_, i) => (
                <UserReviewsFeedItemSkeleton key={`user-reviews-feed-item-skeleton-${i}`} />
            ))}
        </Skeleton>
    )
}
