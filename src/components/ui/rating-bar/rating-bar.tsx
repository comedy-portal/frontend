'use client'

import { useState } from 'react'

import classNames from 'classnames'

import { Rating } from '@/components/ui/rating'
import { MAX_RATING } from '@/utils/constants'
import { RatingColor, getRatingColor } from '@/utils/helpers/rating'

type RatingBarProps = {
    value: number
    reviewsCount?: number
    caption: string
    error?: string
    isEditable?: boolean
    isHighlight?: boolean
    onChange?: (value: number) => void
    onClick?: () => void
}

const SEGMENT_CLASSES: Record<RatingColor, string> = {
    gray: 'bg-gray-200',
    red: 'bg-red-400',
    yellow: 'bg-yellow-400',
    green: 'bg-green-400',
}

const MARKS = Array.from({ length: MAX_RATING }, (_, index) => index + 1)

export const RatingBar = ({
    value,
    reviewsCount,
    caption,
    error,
    isEditable,
    isHighlight,
    onChange,
    onClick,
}: RatingBarProps) => {
    const [hoveredMark, setHoveredMark] = useState<number | null>(null)

    const currentRating = hoveredMark ?? value
    const isDimmed = isEditable && value === 0 && hoveredMark === null
    const isClickable = isEditable || Boolean(onClick)

    const getSegmentClass = (mark: number) => {
        if (hoveredMark !== null || value > 0) {
            return mark <= currentRating ? SEGMENT_CLASSES[getRatingColor(currentRating)] : 'bg-gray-300'
        }

        // An empty editable bar previews the color of every mark
        return isEditable ? SEGMENT_CLASSES[getRatingColor(mark)] : 'bg-gray-200'
    }

    const handleSelectMark = (mark: number) => {
        if (isEditable) {
            onChange?.(mark)
            return
        }

        onClick?.()
    }

    const handlePreviewMark = (mark: number | null) => {
        if (isEditable) {
            setHoveredMark(mark)
        }
    }

    return (
        <div>
            <div className="flex items-center gap-x-4">
                <div className="flex w-full flex-col gap-y-2">
                    <div className="flex items-center justify-between text-gray-700">
                        <div className="font-bold">{caption}</div>

                        {reviewsCount ? <div className="text-sm text-gray-500">Оценок: {reviewsCount}</div> : null}

                        {onClick ? (
                            <button
                                type="button"
                                className="cursor-pointer text-sm text-gray-500 hover:text-gray-950"
                                onClick={onClick}
                            >
                                Оценить
                            </button>
                        ) : null}
                    </div>

                    <div
                        className={classNames(
                            'flex items-center overflow-hidden rounded-2xl transition-opacity',
                            isDimmed ? 'opacity-50' : 'opacity-100',
                        )}
                    >
                        {MARKS.map(mark => (
                            <div
                                key={`rating-bar-segment-${mark}`}
                                role={isEditable ? 'button' : undefined}
                                aria-label={isEditable ? `Оценка ${mark}` : undefined}
                                className={classNames(
                                    'ml-0.5 h-4 flex-1 transition-colors duration-200 first:ml-0',
                                    getSegmentClass(mark),
                                    isClickable ? 'cursor-pointer' : null,
                                )}
                                onMouseEnter={() => handlePreviewMark(mark)}
                                onMouseLeave={() => handlePreviewMark(null)}
                                onClick={() => handleSelectMark(mark)}
                            />
                        ))}
                    </div>
                </div>

                <Rating
                    value={currentRating}
                    isHighlight={isHighlight}
                    className={classNames('size-12 shrink-0 text-lg', onClick ? 'cursor-pointer' : null)}
                    onClick={onClick}
                />
            </div>

            {error ? <div className="mt-1 text-xs text-red-500">{error}</div> : null}
        </div>
    )
}
