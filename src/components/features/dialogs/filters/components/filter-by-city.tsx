'use client'

import { ChangeEvent, RefObject, useMemo, useRef, useState } from 'react'

import classNames from 'classnames'
import { ChevronDownIcon } from 'lucide-react'
import { useOnClickOutside } from 'usehooks-ts'

// An empty city means "all cities"
const ALL_CITIES = ''

type FilterByCityProps = {
    cities: { value: string; label: string }[]
    value: string | undefined
    onChange: (value: string) => void
}

export const FilterByCity = ({ cities, value, onChange }: FilterByCityProps) => {
    const inputRef = useRef<HTMLInputElement>(null)
    const rootRef = useRef<HTMLDivElement>(null)

    const [search, setSearch] = useState('')
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const selectedCityLabel = cities.find(city => city.value === value)?.label ?? ''
    const filteredCities = useMemo(() => {
        const query = search.toLowerCase()
        return query ? cities.filter(city => city.label.toLowerCase().includes(query)) : cities
    }, [search, cities])

    useOnClickOutside(rootRef as RefObject<HTMLDivElement>, () => setIsMenuOpen(false))

    const handleOpenMenu = () => {
        setSearch(selectedCityLabel)
        setIsMenuOpen(true)
    }

    const handleSearchCity = (event: ChangeEvent<HTMLInputElement>) => {
        setSearch(event.target.value)
        setIsMenuOpen(true)
        onChange(ALL_CITIES)
    }

    const handleSelectCity = (city: { value: string; label: string }) => {
        onChange(city.value)
        setSearch(city.label)
        setIsMenuOpen(false)
        inputRef.current?.blur()
    }

    const handleResetCity = () => {
        onChange(ALL_CITIES)
        setSearch('')
        setIsMenuOpen(false)
    }

    return (
        <div ref={rootRef} className="relative flex w-64 flex-col gap-y-2">
            <label htmlFor="filter-by-city" className="text-sm font-semibold">
                По городу:
            </label>

            <div className="relative">
                <input
                    ref={inputRef}
                    id="filter-by-city"
                    value={isMenuOpen ? search : selectedCityLabel}
                    placeholder="Введите город..."
                    autoComplete="off"
                    className="h-10 w-full rounded-lg border border-gray-300 bg-white px-4 pr-10 text-sm hover:border-gray-400 focus:border-gray-400 focus:outline-none"
                    onFocus={handleOpenMenu}
                    onChange={handleSearchCity}
                />

                <ChevronDownIcon
                    size={18}
                    className={classNames(
                        'pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-gray-500 transition-transform',
                        isMenuOpen ? 'rotate-180' : null,
                    )}
                />
            </div>

            {isMenuOpen ? (
                <div className="absolute top-full left-0 z-20 mt-1 flex w-full flex-col overflow-hidden rounded-lg border border-gray-100 bg-white py-2 shadow-md">
                    <div className="max-h-60 overflow-auto">
                        {filteredCities.length === 0 ? (
                            <div className="px-4 py-2 text-sm text-gray-400">Ничего не найдено</div>
                        ) : null}

                        {filteredCities.map(city => (
                            <button
                                key={`filter-by-city-${city.value}`}
                                type="button"
                                className={classNames(
                                    'flex w-full cursor-pointer items-center px-4 py-2 text-left text-sm transition',
                                    city.value === value
                                        ? 'bg-gray-100 text-gray-950'
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-950',
                                )}
                                onClick={() => handleSelectCity(city)}
                            >
                                {city.label}
                            </button>
                        ))}
                    </div>

                    {value ? (
                        <>
                            <hr className="my-2 border-gray-100" />
                            <button
                                type="button"
                                className="cursor-pointer px-4 text-left text-sm text-gray-500 hover:text-gray-950"
                                onClick={handleResetCity}
                            >
                                Сбросить выбор
                            </button>
                        </>
                    ) : null}
                </div>
            ) : null}
        </div>
    )
}
