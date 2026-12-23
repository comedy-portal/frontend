import { useState } from 'react'

import { SignUp } from '@/components/features/auth/sign-up'
import { useDialog } from '@/components/providers/dialog-provider'
import {
    ContentFiltersState,
    DEFAULT_CONTENT_FILTERS,
    buildContentFiltersQueryString,
    parseContentFiltersFromSearchParams,
} from '@/utils/filters/content-filters'
import { useQueryFilters } from '@/utils/filters/use-query-filters'

import { FilterByDate } from '../components/filter-by-date'
import { FilterByRating } from '../components/filter-by-rating'
import { FilterBySwitch } from '../components/filter-by-switch'
import { FilterDialog } from '../components/filter-dialog'

type ContentFilterProps = {
    currentYear: number
    isAuth: boolean
}

export const ContentFilter = ({ currentYear, isAuth }: ContentFilterProps) => {
    const dialog = useDialog()
    const [initialFilters, setFiltersToUrl] = useQueryFilters(
        parseContentFiltersFromSearchParams,
        buildContentFiltersQueryString,
    )

    const [filters, setFilters] = useState<ContentFiltersState>(initialFilters)

    const handleChangeYears = ([minYear, maxYear]: [number, number]) => {
        setFilters(prev => ({ ...prev, min_year: minYear, max_year: maxYear }))
    }

    const handleChangeRating = ([minRating, maxRating]: [number, number]) => {
        setFilters(prev => ({ ...prev, min_rating: minRating, max_rating: maxRating }))
    }

    const handleToggleNotWatched = () => {
        if (!isAuth) {
            dialog.open(<SignUp />)
            return
        }

        setFilters(prev => ({ ...prev, not_watched: !prev.not_watched }))
    }

    const handleApplyFilters = () => {
        setFiltersToUrl(filters)
        dialog.close()
    }

    const handleResetFilters = () => {
        setFilters(prev => ({ ...DEFAULT_CONTENT_FILTERS, sort: prev.sort }))
    }

    return (
        <FilterDialog onApply={handleApplyFilters} onReset={handleResetFilters}>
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

            <FilterBySwitch
                label="Скрыть просмотренные"
                // The filter does nothing for a guest, even when a link turns it on
                isChecked={isAuth ? filters.not_watched : false}
                onChange={handleToggleNotWatched}
            />
            <hr className="border-gray-300" />
        </FilterDialog>
    )
}
