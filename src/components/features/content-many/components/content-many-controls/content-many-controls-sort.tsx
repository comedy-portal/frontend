'use client'

import { SortDropdown } from '@/components/features/common/sort-dropdown'
import {
    ContentUrlSortBy,
    buildContentFiltersQueryString,
    parseContentFiltersFromSearchParams,
} from '@/utils/filters/content-filters'
import { useQueryFilters } from '@/utils/filters/use-query-filters'

const SORT_OPTIONS = [
    { label: 'Сначала новые', value: ContentUrlSortBy.DATE_DESC },
    { label: 'Сначала старые', value: ContentUrlSortBy.DATE_ASC },
    { label: 'Недавно добавленные', value: ContentUrlSortBy.CREATED_AT_DESC },
    { label: 'По убыванию рейтинга', value: ContentUrlSortBy.RATING_DESC },
    { label: 'По возрастанию рейтинга', value: ContentUrlSortBy.RATING_ASC },
]

export const ContentManyControlsSort = () => {
    const [filters, setFilters] = useQueryFilters(parseContentFiltersFromSearchParams, buildContentFiltersQueryString)

    const handleChangeSort = (sort: ContentUrlSortBy) => {
        setFilters({ ...filters, sort })
    }

    return <SortDropdown options={SORT_OPTIONS} value={filters.sort} onChange={handleChangeSort} />
}
