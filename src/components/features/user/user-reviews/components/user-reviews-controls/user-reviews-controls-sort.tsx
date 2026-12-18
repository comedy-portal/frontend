'use client'

import { SortDropdown } from '@/components/features/common/sort-dropdown'
import {
    ReviewsUrlSortBy,
    buildReviewsFiltersQueryString,
    parseReviewsFiltersFromSearchParams,
} from '@/utils/filters/reviews-filters'
import { useQueryFilters } from '@/utils/filters/use-query-filters'

const SORT_OPTIONS = [
    { label: 'Сначала новые', value: ReviewsUrlSortBy.DATE_DESC },
    { label: 'Сначала старые', value: ReviewsUrlSortBy.DATE_ASC },
    { label: 'По убыванию оценки', value: ReviewsUrlSortBy.MARK_DESC },
    { label: 'По возрастанию оценки', value: ReviewsUrlSortBy.MARK_ASC },
]

export const UserReviewsControlsSort = () => {
    const [filters, setFilters] = useQueryFilters(parseReviewsFiltersFromSearchParams, buildReviewsFiltersQueryString)

    const handleChangeSort = (sort: ReviewsUrlSortBy) => {
        setFilters({ ...filters, sort })
    }

    return <SortDropdown options={SORT_OPTIONS} value={filters.sort} onChange={handleChangeSort} />
}
