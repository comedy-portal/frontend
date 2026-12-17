'use client'

import { useState } from 'react'

import { useDialog } from '@/components/providers/dialog-provider'
import { ContentType } from '@/utils/enums/common'
import {
    DEFAULT_REVIEWS_FILTERS,
    ReviewsFiltersState,
    buildReviewsFiltersQueryString,
    parseReviewsFiltersFromSearchParams,
} from '@/utils/filters/reviews-filters'
import { useQueryFilters } from '@/utils/filters/use-query-filters'

import { FilterByDate } from '../components/filter-by-date'
import { FilterBySwitch } from '../components/filter-by-switch'
import { FilterByTypes } from '../components/filter-by-types'
import { FilterDialog } from '../components/filter-dialog'

type ReviewsFilterProps = {
    currentYear: number
}

export const ReviewsFilter = ({ currentYear }: ReviewsFilterProps) => {
    const dialog = useDialog()
    const [initialFilters, setFiltersToUrl] = useQueryFilters(
        parseReviewsFiltersFromSearchParams,
        buildReviewsFiltersQueryString,
    )

    const [filters, setFilters] = useState<ReviewsFiltersState>(initialFilters)

    const handleChangeTypes = (types: ContentType[]) => {
        setFilters(prev => ({ ...prev, types }))
    }

    const handleChangeYears = ([minYear, maxYear]: [number, number]) => {
        setFilters(prev => ({ ...prev, content_min_year: minYear, content_max_year: maxYear }))
    }

    const handleToggleWithText = () => {
        setFilters(prev => ({ ...prev, with_text: !prev.with_text }))
    }

    const handleApplyFilters = () => {
        setFiltersToUrl(filters)
        dialog.close()
    }

    const handleResetFilters = () => {
        setFilters(prev => ({ ...DEFAULT_REVIEWS_FILTERS, sort: prev.sort }))
    }

    return (
        <FilterDialog onApply={handleApplyFilters} onReset={handleResetFilters}>
            <FilterByTypes value={filters.types} onChange={handleChangeTypes} />
            <hr className="border-gray-300" />

            <FilterByDate
                currentYear={currentYear}
                value={[filters.content_min_year, filters.content_max_year]}
                onChange={handleChangeYears}
            />
            <hr className="border-gray-300" />

            <FilterBySwitch
                label="Показать только с рецензиями"
                isChecked={filters.with_text}
                onChange={handleToggleWithText}
            />
            <hr className="border-gray-300" />
        </FilterDialog>
    )
}
