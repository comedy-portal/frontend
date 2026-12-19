import { RatingBarSkeleton } from '@/components/ui/rating-bar/rating-bar-skeleton'
import { Skeleton } from '@/components/ui/skeleton'
import { TextSkeleton } from '@/components/ui/text-skeleton'

export const ReviewUpdateSkeleton = () => {
    return (
        <Skeleton className="w-full space-y-4 sm:w-104">
            <TextSkeleton size="lg" variant="card" className="w-40" />
            <hr className="border-gray-100" />

            <div className="flex flex-col gap-y-6">
                <div className="flex flex-col gap-y-4">
                    <RatingBarSkeleton />

                    <div className="flex flex-col gap-y-2">
                        <div className="flex items-center justify-between gap-x-4">
                            <TextSkeleton variant="card" className="w-20" />
                            <TextSkeleton size="sm" variant="card" className="w-28" />
                        </div>
                        {/* Six rows of the `text-sm` textarea with its padding and border */}
                        <div className="h-36.5 rounded-lg bg-gray-100" />
                    </div>

                    <TextSkeleton size="sm" variant="card" className="w-72" />
                </div>

                <div className="flex gap-x-2">
                    <div className="h-10 w-28.75 rounded-lg bg-gray-100" />
                    <div className="h-10 w-28.75 rounded-lg bg-gray-100" />
                </div>
            </div>
        </Skeleton>
    )
}
