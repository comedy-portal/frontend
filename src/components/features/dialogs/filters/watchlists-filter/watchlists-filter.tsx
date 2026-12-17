'use client'

import { useState } from 'react'

import { useDialog } from '@/components/providers/dialog-provider'
import { ContentType } from '@/utils/enums/common'
import { useQueryFilters } from '@/utils/filters/use-query-filters'
import {
    DEFAULT_WATCHLISTS_FILTERS,
    WatchlistsFiltersState,
    buildWatchlistsFiltersQueryString,
    parseWatchlistsFiltersFromSearchParams,
} from '@/utils/filters/watchlists-filters'

import { FilterByDate } from '../components/filter-by-date'
import { FilterByRating } from '../components/filter-by-rating'
import { FilterByTypes } from '../components/filter-by-types'
import { FilterDialog } from '../components/filter-dialog'

type WatchlistsFilterProps = {
    currentYear: number
}

export const WatchlistsFilter = ({ currentYear }: WatchlistsFilterProps) => {
    const dialog = useDialog()
    const [initialFilters, setFiltersToUrl] = useQueryFilters(
        parseWatchlistsFiltersFromSearchParams,
        buildWatchlistsFiltersQueryString,
    )

    const [filters, setFilters] = useState<WatchlistsFiltersState>(initialFilters)

    const handleChangeTypes = (types: ContentType[]) => {
        setFilters(prev => ({ ...prev, types }))
    }

    const handleChangeYears = ([minYear, maxYear]: [number, number]) => {
        setFilters(prev => ({ ...prev, min_year: minYear, max_year: maxYear }))
    }

    const handleChangeRating = ([minRating, maxRating]: [number, number]) => {
        setFilters(prev => ({ ...prev, min_rating: minRating, max_rating: maxRating }))
    }

    const handleApplyFilters = () => {
        setFiltersToUrl(filters)
        dialog.close()
    }

    const handleResetFilters = () => {
        setFilters(prev => ({ ...DEFAULT_WATCHLISTS_FILTERS, sort: prev.sort }))
    }

    return (
        <FilterDialog onApply={handleApplyFilters} onReset={handleResetFilters}>
            <FilterByTypes value={filters.types} onChange={handleChangeTypes} />
            <hr className="border-gray-300" />

            <FilterByDate
                currentYear={currentYear}
                value={[filters.min_year, filters.max_year]}
                onChange={handleChangeYears}
            />
            <hr className="border-gray-300" />

            <FilterByRating
                minRating={filters.min_rating}
                maxRating={filters.max_rating}
                onChange={handleChangeRating}
            />
            <hr className="border-gray-300" />
        </FilterDialog>
    )
}
