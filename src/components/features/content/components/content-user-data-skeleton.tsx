import { RatingBarSkeleton } from '@/components/ui/rating-bar/rating-bar-skeleton'

// Stands for «Моя оценка» and the buttons under it while the user's own data loads
export const ContentUserDataSkeleton = () => {
    return (
        <>
            <RatingBarSkeleton variant="page" />
            <div className="flex flex-col gap-y-3">
                <div className="h-12 rounded-lg bg-gray-200" />
                <div className="h-12 rounded-lg bg-gray-200" />
            </div>
        </>
    )
}
