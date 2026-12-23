import { Skeleton } from '@/components/ui/skeleton'
import { TextSkeleton } from '@/components/ui/text-skeleton'

const DESCRIPTION_LINES_QTY = 4

type RandomPickSkeletonProps = {
    variant?: 'card' | 'plain'
}

export const RandomPickSkeleton = ({ variant = 'card' }: RandomPickSkeletonProps) => {
    if (variant === 'card') {
        return (
            <Skeleton className="flex flex-col rounded-lg bg-gray-200 md:flex-row md:gap-6 md:p-4 lg:gap-8 lg:p-6">
                <div className="aspect-video w-full shrink-0 md:w-1/2" />
                {/* The texts and the buttons, which are in one row from `sm` */}
                <div className="h-80 sm:h-67 md:h-60 lg:h-71" />
            </Skeleton>
        )
    }

    return (
        <Skeleton className="flex flex-col gap-4">
            <div className="aspect-video w-full rounded-lg bg-gray-100" />
            <div>
                <TextSkeleton size="sm" variant="card" className="w-1/3" />
                <TextSkeleton size="lg" variant="card" className="w-2/3" />
            </div>
            <div className="h-6 w-44 rounded bg-gray-100" />
            <div>
                {Array.from({ length: DESCRIPTION_LINES_QTY }).map((_, index) => (
                    <TextSkeleton
                        key={`random-pick-skeleton-description-${index}`}
                        size="sm"
                        variant="card"
                        className={index === DESCRIPTION_LINES_QTY - 1 ? 'w-2/3' : 'w-full'}
                    />
                ))}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
                <div className="h-10 rounded-lg bg-gray-100 sm:w-30" />
                <div className="h-10 rounded-lg bg-gray-100 sm:w-40" />
            </div>
        </Skeleton>
    )
}
