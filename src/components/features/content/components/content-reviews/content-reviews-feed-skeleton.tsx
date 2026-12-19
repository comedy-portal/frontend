import { Skeleton } from '@/components/ui/skeleton'

import { ContentReviewsFeedItemSkeleton } from './content-reviews-feed-item-skeleton'

const BLOCK_QTY = 2

export const ContentReviewsFeedSkeleton = () => {
    return (
        <Skeleton className="space-y-3">
            {Array.from({ length: BLOCK_QTY }).map((_, i) => (
                <ContentReviewsFeedItemSkeleton key={`content-reviews-feed-item-skeleton-${i}`} />
            ))}
        </Skeleton>
    )
}
