import { VenuesBlockSkeleton } from '@/components/features/common/venues-block/venues-block-skeleton'
import { Skeleton } from '@/components/ui/skeleton'

const BLOCK_QTY = 10

export const VenuesFeedSkeleton = () => {
    return (
        <Skeleton className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 lg:grid-cols-5">
            {Array.from({ length: BLOCK_QTY }).map((_, i) => (
                <VenuesBlockSkeleton key={`venues-feed-item-skeleton-${i}`} />
            ))}
        </Skeleton>
    )
}
