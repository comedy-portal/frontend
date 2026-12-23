// Below `lg` the card is a column whose image keeps 16:9, so the skeleton grows with the width the same way
export const ContentBlockRowSkeleton = () => {
    return (
        <div className="flex flex-col rounded-lg bg-gray-200 lg:h-53">
            <div className="aspect-video lg:hidden" />
            <div className="h-49 lg:hidden" />
        </div>
    )
}
