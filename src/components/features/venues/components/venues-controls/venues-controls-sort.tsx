'use client'

import { SortDropdown } from '@/components/features/common/sort-dropdown'
import { useQueryFilters } from '@/utils/filters/use-query-filters'
import {
    VenuesUrlSortBy,
    buildVenuesFiltersQueryString,
    parseVenuesFiltersFromSearchParams,
} from '@/utils/filters/venues-filters'

const SORT_OPTIONS = [
    { label: 'По названию', value: VenuesUrlSortBy.NAME_ASC },
    { label: 'По городу', value: VenuesUrlSortBy.CITY_ASC },
]

export const VenuesControlsSort = () => {
    const [filters, setFilters] = useQueryFilters(parseVenuesFiltersFromSearchParams, buildVenuesFiltersQueryString)

    const handleChangeSort = (sort: VenuesUrlSortBy) => {
        setFilters({ ...filters, sort })
    }

    return <SortDropdown options={SORT_OPTIONS} value={filters.sort} onChange={handleChangeSort} />
}
