'use client'

import { SortDropdown } from '@/components/features/common/sort-dropdown'
import { useQueryFilters } from '@/utils/filters/use-query-filters'
import {
    WatchlistsUrlSortBy,
    buildWatchlistsFiltersQueryString,
    parseWatchlistsFiltersFromSearchParams,
} from '@/utils/filters/watchlists-filters'

const SORT_OPTIONS = [
    { label: 'По дате сохранения', value: WatchlistsUrlSortBy.SAVED_AT_DESC },
    { label: 'По дате премьеры', value: WatchlistsUrlSortBy.DATE_DESC },
    { label: 'По рейтингу', value: WatchlistsUrlSortBy.RATING_DESC },
]

export const UserWatchlistsControlsSort = () => {
    const [filters, setFilters] = useQueryFilters(
        parseWatchlistsFiltersFromSearchParams,
        buildWatchlistsFiltersQueryString,
    )

    const handleChangeSort = (sort: WatchlistsUrlSortBy) => {
        setFilters({ ...filters, sort })
    }

    return <SortDropdown options={SORT_OPTIONS} value={filters.sort} onChange={handleChangeSort} />
}
