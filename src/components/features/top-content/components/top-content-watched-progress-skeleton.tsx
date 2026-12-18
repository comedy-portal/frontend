import { Skeleton } from '@/components/ui/skeleton'
import { TextSkeleton } from '@/components/ui/text-skeleton'

export const TopContentWatchedProgressSkeleton = () => {
    return (
        <Skeleton className="space-y-1">
            <TextSkeleton size="xs" className="w-36" />
            <div className="h-2 w-full rounded-lg bg-gray-200" />
        </Skeleton>
    )
}
