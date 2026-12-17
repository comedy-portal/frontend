import classNames from 'classnames'

import { RatingColor, getRatingColor } from '@/utils/helpers/rating'

type RatingHistogramProps = {
    ratings: number[]
}

const BAR_CLASSES: Record<RatingColor, string> = {
    gray: 'bg-gray-200',
    red: 'bg-red-400',
    yellow: 'bg-yellow-400',
    green: 'bg-green-400',
}

// An empty mark still shows a thin bar
const MIN_BAR_HEIGHT_PERCENT = 5

export const RatingHistogram = ({ ratings }: RatingHistogramProps) => {
    const maxCount = Math.max(...ratings)

    return (
        <section className="space-y-6">
            <h3 className="font-bold">Распределение оценок</h3>
            <div className="flex h-36 w-full gap-1">
                {ratings.map((count, index) => {
                    const mark = index + 1
                    const heightPercent = maxCount > 0 ? (count / maxCount) * 100 : 0

                    return (
                        <div
                            key={`rating-histogram-${mark}`}
                            className="flex flex-1 flex-col items-center justify-end gap-y-2"
                        >
                            <div
                                className={classNames(
                                    'w-full rounded-t transition-all duration-300',
                                    count === 0 ? 'bg-gray-300' : BAR_CLASSES[getRatingColor(mark)],
                                )}
                                style={{ height: `${Math.max(heightPercent, MIN_BAR_HEIGHT_PERCENT)}%` }}
                            />
                            <div className="text-sm font-semibold text-gray-500">{mark}</div>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}
