import classNames from 'classnames'

type RatingBarSkeletonProps = {
    // `card` sits on a white card or dialog, `page` on the gray page background
    variant?: 'card' | 'page'
}

export const RatingBarSkeleton = ({ variant = 'card' }: RatingBarSkeletonProps) => {
    const blockClassName = variant === 'card' ? 'bg-gray-100' : 'bg-gray-200'

    return (
        <div className="flex items-center gap-x-4">
            <div className="flex w-full flex-col gap-y-2">
                <div className={classNames('my-1 h-4 w-28 rounded-lg', blockClassName)} />

                <div className="flex items-center overflow-hidden rounded-2xl">
                    {Array.from({ length: 10 }).map((_, index) => (
                        <div
                            key={`rating-bar-skeleton-segment-${index}`}
                            className={classNames('ml-0.5 h-4 flex-1 first:ml-0', blockClassName)}
                        />
                    ))}
                </div>
            </div>

            <div className={classNames('size-12 shrink-0 rounded-lg', blockClassName)} />
        </div>
    )
}
