import { ContentBlockRowSkeleton } from '@/components/features/common/content-block/content-block-row-skeleton'
import { Skeleton } from '@/components/ui/skeleton'

const BLOCK_QTY = 3

export const UserWatchlistsFeedSkeleton = () => {
    return (
        <Skeleton className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6 lg:block lg:space-y-6">
            {Array.from({ length: BLOCK_QTY }).map((_, i) => (
                <ContentBlockRowSkeleton key={`user-watchlists-feed-item-skeleton-${i}`} />
            ))}
        </Skeleton>
    )
}
