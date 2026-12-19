import classNames from 'classnames'

import { RatingColor, getRatingColor } from '@/utils/helpers/rating'

const BACKGROUND_CLASSES: Record<RatingColor, string> = {
    gray: 'bg-gray-200',
    red: 'bg-red-400',
    yellow: 'bg-yellow-400',
    green: 'bg-green-400',
}

const BORDER_CLASSES: Record<RatingColor, string> = {
    gray: 'border-gray-300 text-gray-500',
    red: 'border-red-400 text-red-500',
    yellow: 'border-yellow-400 text-yellow-500',
    green: 'border-green-400 text-green-500',
}

type RatingProps = {
    value: number
    isHighlight?: boolean
    className?: string
    onClick?: () => void
}

export const Rating = ({ value, isHighlight, className, onClick }: RatingProps) => {
    const color = getRatingColor(value)

    return (
        <div
            className={classNames(
                'flex size-10 items-center justify-center rounded-lg text-lg font-semibold transition-colors duration-200',
                isHighlight ? ['border-2 bg-white', BORDER_CLASSES[color]] : ['text-white', BACKGROUND_CLASSES[color]],
                className,
            )}
            onClick={onClick}
        >
            {value === 0 ? '—' : value}
        </div>
    )
}
