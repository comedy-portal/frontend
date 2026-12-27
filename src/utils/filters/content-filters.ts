import { ContentSortBy } from '@/redux/services/content/content.types'
import { MAX_RATING, MIN_RATING } from '@/utils/constants'
import { Order } from '@/utils/enums/common'
import { parseBoolean, parseEnumValue, parseRating, parseYear } from '@/utils/helpers/filters'

export enum ContentUrlSortBy {
    DATE_DESC = 'date_desc',
    DATE_ASC = 'date_asc',
    CREATED_AT_DESC = 'created_at_desc',
    RATING_DESC = 'rating_desc',
    RATING_ASC = 'rating_asc',
}

export type ContentFiltersState = {
    sort: ContentUrlSortBy
    min_rating: number
    max_rating: number
    min_year?: number
    max_year?: number
    not_watched: boolean
}

export const DEFAULT_CONTENT_FILTERS: ContentFiltersState = {
    sort: ContentUrlSortBy.DATE_DESC,
    min_rating: MIN_RATING,
    max_rating: MAX_RATING,
    min_year: undefined,
    max_year: undefined,
    not_watched: false,
}

const CONTENT_SORT_PARAMS: Record<ContentUrlSortBy, { sortBy: ContentSortBy; order: Order }> = {
    [ContentUrlSortBy.DATE_DESC]: { sortBy: ContentSortBy.DATE, order: Order.DESC },
    [ContentUrlSortBy.DATE_ASC]: { sortBy: ContentSortBy.DATE, order: Order.ASC },
    [ContentUrlSortBy.CREATED_AT_DESC]: { sortBy: ContentSortBy.CREATED_AT, order: Order.DESC },
    [ContentUrlSortBy.RATING_DESC]: { sortBy: ContentSortBy.RATING, order: Order.DESC },
    [ContentUrlSortBy.RATING_ASC]: { sortBy: ContentSortBy.RATING, order: Order.ASC },
}

export const getContentSortParams = (sort: ContentUrlSortBy) => {
    return CONTENT_SORT_PARAMS[sort]
}

export const isContentFiltered = (filters: ContentFiltersState): boolean => {
    return (
        filters.min_year !== DEFAULT_CONTENT_FILTERS.min_year ||
        filters.max_year !== DEFAULT_CONTENT_FILTERS.max_year ||
        filters.min_rating !== DEFAULT_CONTENT_FILTERS.min_rating ||
        filters.max_rating !== DEFAULT_CONTENT_FILTERS.max_rating ||
        filters.not_watched !== DEFAULT_CONTENT_FILTERS.not_watched
    )
}

export const parseContentFiltersFromSearchParams = (params: URLSearchParams): ContentFiltersState => {
    return {
        sort: parseEnumValue(params.get('sort'), ContentUrlSortBy, DEFAULT_CONTENT_FILTERS.sort),
        min_rating: parseRating(params.get('min_rating'), DEFAULT_CONTENT_FILTERS.min_rating),
        max_rating: parseRating(params.get('max_rating'), DEFAULT_CONTENT_FILTERS.max_rating),
        min_year: parseYear(params.get('min_year'), DEFAULT_CONTENT_FILTERS.min_year),
        max_year: parseYear(params.get('max_year'), DEFAULT_CONTENT_FILTERS.max_year),
        not_watched: parseBoolean(params.get('not_watched'), DEFAULT_CONTENT_FILTERS.not_watched),
    }
}

export const buildContentFiltersQueryString = (filters: ContentFiltersState): string => {
    const params = new URLSearchParams()

    if (filters.sort !== DEFAULT_CONTENT_FILTERS.sort) {
        params.set('sort', filters.sort)
    }

    if (filters.min_rating !== DEFAULT_CONTENT_FILTERS.min_rating) {
        params.set('min_rating', String(filters.min_rating))
    }

    if (filters.max_rating !== DEFAULT_CONTENT_FILTERS.max_rating) {
        params.set('max_rating', String(filters.max_rating))
    }

    if (filters.min_year !== DEFAULT_CONTENT_FILTERS.min_year) {
        params.set('min_year', String(filters.min_year))
    }

    if (filters.max_year !== DEFAULT_CONTENT_FILTERS.max_year) {
        params.set('max_year', String(filters.max_year))
    }

    if (filters.not_watched !== DEFAULT_CONTENT_FILTERS.not_watched) {
        params.set('not_watched', String(filters.not_watched))
    }

    return params.toString()
}
