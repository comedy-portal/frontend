'use client'

import { WatchlistsFilter } from '@/components/features/dialogs/filters/watchlists-filter/watchlists-filter'
import { FilterButton } from '@/components/ui/filter-button'
import { useQueryFilters } from '@/utils/filters/use-query-filters'
import {
    buildWatchlistsFiltersQueryString,
    isWatchlistsFiltered,
    parseWatchlistsFiltersFromSearchParams,
} from '@/utils/filters/watchlists-filters'

type UserWatchlistsControlsFilterProps = {
    currentYear: number
}

export const UserWatchlistsControlsFilter = ({ currentYear }: UserWatchlistsControlsFilterProps) => {
    const [filters] = useQueryFilters(parseWatchlistsFiltersFromSearchParams, buildWatchlistsFiltersQueryString)

    return (
        <FilterButton
            filterComponent={<WatchlistsFilter currentYear={currentYear} />}
            isActive={isWatchlistsFiltered(filters)}
        />
    )
}
