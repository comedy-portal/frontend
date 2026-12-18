import { ContentBlockRowSkeleton } from '@/components/features/common/content-block/content-block-row-skeleton'
import { Skeleton } from '@/components/ui/skeleton'

const CONTENT_QTY = 5

export const TopContentFeedSkeleton = () => {
    return (
        <Skeleton>
            <ol className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-6 lg:block lg:space-y-3">
                {Array.from({ length: CONTENT_QTY }).map((_, index) => (
                    <li key={`top-content-feed-skeleton-${index}`}>
                        <ContentBlockRowSkeleton />
                    </li>
                ))}
            </ol>
        </Skeleton>
    )
}
