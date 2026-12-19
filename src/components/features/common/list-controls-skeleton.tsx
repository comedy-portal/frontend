import { Skeleton } from '@/components/ui/skeleton'

// Stands for the filter button and the sort dropdown above a list
export const ListControlsSkeleton = () => {
    return (
        <Skeleton className="flex items-center justify-between">
            <div className="h-6 w-20 rounded-lg bg-gray-200" />
            <div className="h-6 w-36 rounded-lg bg-gray-200" />
        </Skeleton>
    )
}
