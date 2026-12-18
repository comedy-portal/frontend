import { useMemo } from 'react'
import RangeSlider from 'react-range-slider-input'

import classNames from 'classnames'

import { MIN_CONTENT_YEAR } from '@/utils/constants'

import 'react-range-slider-input/dist/style.css'

type YearPreset = {
    key: string
    label: string
    range: [number, number]
}

type FilterByDateProps = {
    currentYear: number
    value: [number | undefined, number | undefined]
    onChange: (range: [number, number]) => void
}

export const FilterByDate = ({ currentYear, value, onChange }: FilterByDateProps) => {
    const yearPresets = useMemo<YearPreset[]>(
        () => [
            { key: '1y', label: 'За год', range: [currentYear, currentYear] },
            { key: '2y', label: 'За 2 года', range: [currentYear - 1, currentYear] },
            { key: '3y', label: 'За 3 года', range: [currentYear - 2, currentYear] },
            { key: '5y', label: 'За 5 лет', range: [currentYear - 4, currentYear] },
            { key: '10y', label: 'За 10 лет', range: [currentYear - 9, currentYear] },
        ],
        [currentYear],
    )

    const displayRange: [number, number] = [value[0] ?? MIN_CONTENT_YEAR, value[1] ?? currentYear]
    const activePresetKey = yearPresets.find(
        preset => preset.range[0] === displayRange[0] && preset.range[1] === displayRange[1],
    )?.key

    return (
        <div className="flex flex-col gap-y-3">
            <div className="text-sm font-semibold">По году выхода:</div>

            <div className="flex items-center gap-x-4">
                <div className="w-12 text-sm">{displayRange[0]}</div>

                <RangeSlider
                    min={MIN_CONTENT_YEAR}
                    max={currentYear}
                    step={1}
                    value={displayRange}
                    className="range"
                    ariaLabel={['Год выхода с', 'Год выхода по']}
                    onInput={onChange}
                />

                <div className="w-12 text-sm">{displayRange[1]}</div>
            </div>

            <div className="flex flex-wrap gap-2">
                {yearPresets.map(preset => (
                    <button
                        key={`filter-by-date-year-preset-${preset.key}`}
                        type="button"
                        aria-pressed={activePresetKey === preset.key}
                        className={classNames(
                            'cursor-pointer rounded px-3 py-1 text-xs transition',
                            activePresetKey === preset.key
                                ? 'bg-gray-600 text-white'
                                : 'bg-gray-200 text-gray-600 hover:bg-gray-600 hover:text-white',
                        )}
                        onClick={() => onChange(preset.range)}
                    >
                        {preset.label}
                    </button>
                ))}
            </div>
        </div>
    )
}
