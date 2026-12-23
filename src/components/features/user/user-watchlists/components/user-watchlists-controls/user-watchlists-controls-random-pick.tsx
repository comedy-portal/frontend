'use client'

import { RandomPickButton } from '@/components/features/common/random-pick/random-pick-button'
import { useQueryFilters } from '@/utils/filters/use-query-filters'
import {
    buildWatchlistsFiltersQueryString,
    parseWatchlistsFiltersFromSearchParams,
} from '@/utils/filters/watchlists-filters'

type UserWatchlistsControlsRandomPickProps = {
    username: string
}

export const UserWatchlistsControlsRandomPick = ({ username }: UserWatchlistsControlsRandomPickProps) => {
    const [filters] = useQueryFilters(parseWatchlistsFiltersFromSearchParams, buildWatchlistsFiltersQueryString)

    return (
        <RandomPickButton
            params={{
                types: filters.types,
                min_rating: filters.min_rating,
                max_rating: filters.max_rating,
                min_year: filters.min_year,
                max_year: filters.max_year,
                watchlist_username: username,
                // Rated by the viewer, not by the owner of the list
                not_watched: true,
            }}
            emptyText="В избранном не нашлось подходящих выступлений. Попробуйте изменить фильтры."
        />
    )
}
