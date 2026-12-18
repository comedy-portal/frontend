// The image keeps 16:9, so the skeleton grows with the column width like the card
export const ContentBlockSkeleton = () => {
    return (
        <div className="flex h-full flex-col gap-y-4 rounded-lg bg-gray-200 p-4">
            <div className="aspect-video" />
            <div className="h-21" />
        </div>
    )
}
