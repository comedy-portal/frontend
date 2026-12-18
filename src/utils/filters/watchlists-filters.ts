import { MAX_RATING, MIN_RATING } from '@/utils/constants'
import { ContentType, Order } from '@/utils/enums/common'
import { parseEnumValue, parseRating, parseTypes, parseYear } from '@/utils/helpers/filters'
import { WatchlistSortBy } from '@/utils/redux/services/watchlists/watchlists.types'

export enum WatchlistsUrlSortBy {
    DATE_DESC = 'date_desc',
    RATING_DESC = 'rating_desc',
    SAVED_AT_DESC = 'saved_at_desc',
}

export type WatchlistsFiltersState = {
    sort: WatchlistsUrlSortBy
    types: ContentType[]
    min_year?: number
    max_year?: number
    min_rating: number
    max_rating: number
}

export const DEFAULT_WATCHLISTS_FILTERS: WatchlistsFiltersState = {
    sort: WatchlistsUrlSortBy.SAVED_AT_DESC,
    types: [],
    min_year: undefined,
    max_year: undefined,
    min_rating: MIN_RATING,
    max_rating: MAX_RATING,
}

const WATCHLISTS_SORT_PARAMS: Record<WatchlistsUrlSortBy, { sortBy: WatchlistSortBy; order: Order }> = {
    [WatchlistsUrlSortBy.DATE_DESC]: { sortBy: WatchlistSortBy.CONTENT_DATE, order: Order.DESC },
    [WatchlistsUrlSortBy.RATING_DESC]: { sortBy: WatchlistSortBy.RATING, order: Order.DESC },
    [WatchlistsUrlSortBy.SAVED_AT_DESC]: { sortBy: WatchlistSortBy.SAVED_AT, order: Order.DESC },
}

export const getWatchlistsSortParams = (sort: WatchlistsUrlSortBy) => {
    return WATCHLISTS_SORT_PARAMS[sort]
}

export const isWatchlistsFiltered = (filters: WatchlistsFiltersState): boolean => {
    return (
        filters.types.length > 0 ||
        filters.min_year !== DEFAULT_WATCHLISTS_FILTERS.min_year ||
        filters.max_year !== DEFAULT_WATCHLISTS_FILTERS.max_year ||
        filters.min_rating !== DEFAULT_WATCHLISTS_FILTERS.min_rating ||
        filters.max_rating !== DEFAULT_WATCHLISTS_FILTERS.max_rating
    )
}

export const parseWatchlistsFiltersFromSearchParams = (params: URLSearchParams): WatchlistsFiltersState => {
    return {
        sort: parseEnumValue(params.get('sort'), WatchlistsUrlSortBy, DEFAULT_WATCHLISTS_FILTERS.sort),
        types: parseTypes(params.get('types')),
        min_year: parseYear(params.get('min_year'), DEFAULT_WATCHLISTS_FILTERS.min_year),
        max_year: parseYear(params.get('max_year'), DEFAULT_WATCHLISTS_FILTERS.max_year),
        min_rating: parseRating(params.get('min_rating'), DEFAULT_WATCHLISTS_FILTERS.min_rating),
        max_rating: parseRating(params.get('max_rating'), DEFAULT_WATCHLISTS_FILTERS.max_rating),
    }
}

export const buildWatchlistsFiltersQueryString = (filters: WatchlistsFiltersState): string => {
    const params = new URLSearchParams()

    if (filters.sort !== DEFAULT_WATCHLISTS_FILTERS.sort) {
        params.set('sort', filters.sort)
    }

    if (filters.types.length > 0) {
        params.set('types', filters.types.map(type => type.toLowerCase()).join(','))
    }

    if (filters.min_year !== DEFAULT_WATCHLISTS_FILTERS.min_year) {
        params.set('min_year', String(filters.min_year))
    }

    if (filters.max_year !== DEFAULT_WATCHLISTS_FILTERS.max_year) {
        params.set('max_year', String(filters.max_year))
    }

    if (filters.min_rating !== DEFAULT_WATCHLISTS_FILTERS.min_rating) {
        params.set('min_rating', String(filters.min_rating))
    }

    if (filters.max_rating !== DEFAULT_WATCHLISTS_FILTERS.max_rating) {
        params.set('max_rating', String(filters.max_rating))
    }

    return params.toString()
}
