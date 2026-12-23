import { Skeleton } from '@/components/ui/skeleton'

type ListControlsSkeletonProps = {
    hasRandomPick?: boolean
}

// Stands for the filter button, the random pick (an icon on phones) and the sort dropdown above a list
export const ListControlsSkeleton = ({ hasRandomPick = false }: ListControlsSkeletonProps) => {
    return (
        <Skeleton className="flex items-center justify-between">
            <div className="flex items-center gap-x-4 sm:gap-x-6">
                <div className="h-6 w-22 rounded-lg bg-gray-200" />
                {hasRandomPick ? <div className="h-6 w-6 rounded-lg bg-gray-200 sm:w-42" /> : null}
            </div>
            <div className="h-6 w-36 rounded-lg bg-gray-200" />
        </Skeleton>
    )
}
