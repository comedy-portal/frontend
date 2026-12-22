import { Rating } from '@/components/ui/rating'

type ContentBlockRatingsProps = {
    avgRating: number
    myRating?: number
    // On the image a compact pair, next to a title the usual size
    isOverlay?: boolean
}

export const ContentBlockRatings = ({ avgRating, myRating, isOverlay }: ContentBlockRatingsProps) => {
    return (
        <div className="flex items-start gap-x-1">
            {myRating ? (
                <div title="Моя оценка">
                    <Rating value={myRating} isHighlight className="size-8! text-sm" />
                </div>
            ) : null}

            <div title="Средний рейтинг">
                <Rating value={avgRating} className={isOverlay ? 'size-10 text-base' : 'size-12'} />
            </div>
        </div>
    )
}
