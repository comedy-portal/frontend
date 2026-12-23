import { ContentBlockSkeleton } from '@/components/features/common/content-block/content-block-skeleton'
import { Skeleton } from '@/components/ui/skeleton'

const BLOCK_QTY = 8

export const ContentManyFeedSkeleton = () => {
    return (
        <Skeleton className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: BLOCK_QTY }).map((_, i) => (
                <ContentBlockSkeleton key={`content-many-feed-item-skeleton-${i}`} />
            ))}
        </Skeleton>
    )
}
