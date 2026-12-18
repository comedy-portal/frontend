import { Skeleton } from '@/components/ui/skeleton'
import { TextSkeleton } from '@/components/ui/text-skeleton'

const ITEMS_QTY = 3

export const SearchResultSkeleton = () => {
    return (
        <div className="absolute top-0 right-0 left-0 z-0 rounded-lg bg-white p-1 pt-10 shadow">
            <Skeleton>
                <div className="p-2">
                    <TextSkeleton size="sm" variant="card" className="w-16" />
                </div>
                {Array.from({ length: ITEMS_QTY }).map((_, index) => (
                    <div key={`search-result-skeleton-${index}`} className="p-2">
                        <TextSkeleton size="sm" variant="card" className="w-2/3" />
                        <TextSkeleton size="xs" variant="card" className="w-1/3" />
                    </div>
                ))}
            </Skeleton>
        </div>
    )
}
