import { ComedianBlockSkeleton } from '@/components/features/common/comedian-block/comedian-block-skeleton'
import { ContentBlockSkeleton } from '@/components/features/common/content-block/content-block-skeleton'
import { Skeleton } from '@/components/ui/skeleton'

type SearchSkeletonProps = {
    type: 'content' | 'authors'
    qty: number
}

// The same grids as the results, so the page does not jump when they load
export const SearchSkeleton = ({ type, qty }: SearchSkeletonProps) => {
    if (type === 'content') {
        return (
            <Skeleton className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: qty }).map((_, index) => (
                    <ContentBlockSkeleton key={`search-content-skeleton-${index}`} />
                ))}
            </Skeleton>
        )
    }

    return (
        <Skeleton className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 lg:grid-cols-5">
            {Array.from({ length: qty }).map((_, index) => (
                <ComedianBlockSkeleton key={`search-authors-skeleton-${index}`} />
            ))}
        </Skeleton>
    )
}
