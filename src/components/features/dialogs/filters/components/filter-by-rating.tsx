import RangeSlider from 'react-range-slider-input'

import { MAX_RATING, MIN_RATING } from '@/utils/constants'

import 'react-range-slider-input/dist/style.css'

type FilterByRatingProps = {
    minRating: number
    maxRating: number
    onChange: (range: [number, number]) => void
}

export const FilterByRating = ({ minRating, maxRating, onChange }: FilterByRatingProps) => {
    return (
        <div className="flex flex-col gap-y-2">
            <div className="text-sm font-semibold">По рейтингу:</div>
            <div className="flex items-center justify-between gap-x-4">
                <div>{minRating}</div>
                <RangeSlider
                    min={MIN_RATING}
                    max={MAX_RATING}
                    step={1}
                    value={[minRating, maxRating]}
                    className="range"
                    ariaLabel={['Минимальный рейтинг', 'Максимальный рейтинг']}
                    onInput={onChange}
                />
                <div>{maxRating}</div>
            </div>
        </div>
    )
}
