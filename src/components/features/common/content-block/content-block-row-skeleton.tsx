// Below `lg` the card is a column whose image keeps 16:9, so the skeleton grows with the width the same way
export const ContentBlockRowSkeleton = () => {
    return (
        <div className="flex flex-col gap-4 rounded-lg bg-gray-200 p-4 lg:h-53">
            <div className="aspect-video lg:hidden" />
            <div className="h-43 lg:hidden" />
        </div>
    )
}
