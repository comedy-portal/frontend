import { Skeleton } from '@/components/ui/skeleton'

const BLOCK_QTY = 5

// Matches the card: the rating with the author, five lines of text and the content plate
export const LandingReviewsFeedSkeleton = () => {
    return (
        <Skeleton>
            <div className="grid auto-cols-[300px] grid-flow-col gap-3 overflow-hidden sm:auto-cols-[340px]">
                {Array.from({ length: BLOCK_QTY }).map((_, index) => (
                    <div
                        key={`landing-reviews-feed-item-skeleton-${index}`}
                        className="flex flex-col gap-y-4 rounded-lg bg-gray-200 p-4"
                    >
                        <div className="h-11" />
                        <div className="h-25" />
                        <div className="h-14.5" />
                    </div>
                ))}
            </div>
        </Skeleton>
    )
}
