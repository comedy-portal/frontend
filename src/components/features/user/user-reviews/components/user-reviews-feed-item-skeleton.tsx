// Below `md` the cover takes the full width at 16:9, so the skeleton grows with the width like the card
export const UserReviewsFeedItemSkeleton = () => {
    return (
        <div className="flex flex-col gap-4 rounded-lg bg-gray-200 p-4">
            <div className="aspect-video md:hidden" />
            <div className="h-40 md:h-37 lg:h-32" />
        </div>
    )
}
