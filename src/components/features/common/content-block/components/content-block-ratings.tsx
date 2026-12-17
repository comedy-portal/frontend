import classNames from 'classnames'

import { Rating } from '@/components/ui/rating'

type ContentBlockRatingsProps = {
    avgRating: number
    myRating?: number
    isOverlay?: boolean
}

export const ContentBlockRatings = ({ avgRating, myRating, isOverlay }: ContentBlockRatingsProps) => {
    const badgeClassName = isOverlay ? 'rounded-bl-lg bg-white pb-1 pl-1' : null

    return (
        <div className={classNames('flex items-start', isOverlay ? null : 'gap-x-1')}>
            {myRating ? (
                <div className={classNames(badgeClassName)} title="Моя оценка">
                    <Rating value={myRating} isHighlight className="size-8! text-sm" />
                </div>
            ) : null}

            <div className={classNames(badgeClassName)} title="Средний рейтинг">
                <Rating value={avgRating} className="size-12" />
            </div>
        </div>
    )
}
