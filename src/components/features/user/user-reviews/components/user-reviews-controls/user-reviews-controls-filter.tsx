'use client'

import { ReviewsFilter } from '@/components/features/dialogs/filters/reviews-filter/reviews-filter'
import { FilterButton } from '@/components/ui/filter-button'
import {
    buildReviewsFiltersQueryString,
    isReviewsFiltered,
    parseReviewsFiltersFromSearchParams,
} from '@/utils/filters/reviews-filters'
import { useQueryFilters } from '@/utils/filters/use-query-filters'

type UserReviewsControlsFilterProps = {
    currentYear: number
}

export const UserReviewsControlsFilter = ({ currentYear }: UserReviewsControlsFilterProps) => {
    const [filters] = useQueryFilters(parseReviewsFiltersFromSearchParams, buildReviewsFiltersQueryString)

    return (
        <FilterButton
            filterComponent={<ReviewsFilter currentYear={currentYear} />}
            isActive={isReviewsFiltered(filters)}
        />
    )
}
