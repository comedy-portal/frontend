// The image keeps 16:9, so the skeleton grows with the column width like the card
export const ContentBlockSkeleton = () => {
    return (
        <div className="flex h-full flex-col rounded-lg bg-gray-200">
            <div className="aspect-video" />
            <div className="h-27" />
        </div>
    )
}
