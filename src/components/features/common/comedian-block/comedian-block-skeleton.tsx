// The photo stays square, so the skeleton grows with the column width like the card
export const ComedianBlockSkeleton = () => {
    return (
        <div className="rounded-lg bg-gray-200">
            <div className="aspect-square" />
            <div className="h-19 sm:h-21" />
        </div>
    )
}
