import { Skeleton } from '@/components/ui/skeleton'
import { TextSkeleton } from '@/components/ui/text-skeleton'

const STATS_QTY = 3

export const UserSidebarSkeleton = () => {
    return (
        <Skeleton className="grid grid-cols-1 gap-12 sm:grid-cols-2 sm:items-start lg:grid-cols-1">
            <div className="relative space-y-6 rounded-2xl bg-white px-6 py-12 xl:px-12">
                <div className="absolute -top-6 left-1/2 size-12 -translate-x-1/2 rounded-full bg-gray-100" />

                <div className="flex flex-col items-center space-y-4">
                    <div className="size-25 rounded-full bg-gray-100" />
                    <div className="flex w-full flex-col items-center">
                        <TextSkeleton size="2xl" variant="card" className="w-32" />
                        <TextSkeleton variant="card" className="w-28" />
                    </div>
                </div>

                <hr className="border-dashed border-gray-300" />

                <div className="flex flex-col gap-y-3">
                    {Array.from({ length: STATS_QTY }).map((_, index) => (
                        <TextSkeleton key={`user-sidebar-skeleton-stat-${index}`} size="xl" variant="card" />
                    ))}
                </div>

                <div className="absolute -bottom-6 left-1/2 size-12 -translate-x-1/2 rounded-full bg-gray-100" />
            </div>

            {/* The histogram of the marks and the share button, which only phones show */}
            <div className="flex min-w-0 flex-col gap-y-6">
                <div className="space-y-4">
                    <TextSkeleton className="w-44" />
                    <div className="h-36 rounded-lg bg-gray-200" />
                </div>
                <div className="h-12 rounded-lg bg-gray-200 sm:hidden" />
            </div>
        </Skeleton>
    )
}
