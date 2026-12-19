import { Skeleton } from '@/components/ui/skeleton'
import { TextSkeleton } from '@/components/ui/text-skeleton'

const ITEMS_QTY = 3

// Matches the content section: its header and rows with a cover, two lines and the rating
export const SearchDropdownSkeleton = () => {
    return (
        <Skeleton>
            <div className="p-2">
                <TextSkeleton size="sm" variant="card" className="w-16" />
            </div>
            {Array.from({ length: ITEMS_QTY }).map((_, index) => (
                <div key={`search-dropdown-skeleton-${index}`} className="flex items-center gap-x-3 p-2">
                    <div className="aspect-video h-9 shrink-0 rounded-md bg-gray-100" />
                    <div className="min-w-0 flex-1">
                        <TextSkeleton size="sm" variant="card" className="w-2/3" />
                        <TextSkeleton size="xs" variant="card" className="w-1/3" />
                    </div>
                    <div className="size-8 shrink-0 rounded-lg bg-gray-100" />
                </div>
            ))}
        </Skeleton>
    )
}
