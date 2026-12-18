import { ContentType, Order } from '@/utils/enums/common'
import { parseBoolean, parseEnumValue, parseTypes, parseYear } from '@/utils/helpers/filters'
import { ReviewSortBy } from '@/utils/redux/services/reviews/reviews.types'

export enum ReviewsUrlSortBy {
    DATE_DESC = 'date_desc',
    DATE_ASC = 'date_asc',
    MARK_DESC = 'mark_desc',
    MARK_ASC = 'mark_asc',
}

export type ReviewsFiltersState = {
    sort: ReviewsUrlSortBy
    types: ContentType[]
    content_min_year?: number
    content_max_year?: number
    with_text: boolean
}

export const DEFAULT_REVIEWS_FILTERS: ReviewsFiltersState = {
    sort: ReviewsUrlSortBy.DATE_DESC,
    types: [],
    content_min_year: undefined,
    content_max_year: undefined,
    with_text: false,
}

const REVIEWS_SORT_PARAMS: Record<ReviewsUrlSortBy, { sortBy: ReviewSortBy; order: Order }> = {
    [ReviewsUrlSortBy.DATE_DESC]: { sortBy: ReviewSortBy.DATE, order: Order.DESC },
    [ReviewsUrlSortBy.DATE_ASC]: { sortBy: ReviewSortBy.DATE, order: Order.ASC },
    [ReviewsUrlSortBy.MARK_DESC]: { sortBy: ReviewSortBy.MARK, order: Order.DESC },
    [ReviewsUrlSortBy.MARK_ASC]: { sortBy: ReviewSortBy.MARK, order: Order.ASC },
}

export const getReviewsSortParams = (sort: ReviewsUrlSortBy) => {
    return REVIEWS_SORT_PARAMS[sort]
}

export const isReviewsFiltered = (filters: ReviewsFiltersState): boolean => {
    return (
        filters.types.length > 0 ||
        filters.content_min_year !== DEFAULT_REVIEWS_FILTERS.content_min_year ||
        filters.content_max_year !== DEFAULT_REVIEWS_FILTERS.content_max_year ||
        filters.with_text !== DEFAULT_REVIEWS_FILTERS.with_text
    )
}

export const parseReviewsFiltersFromSearchParams = (params: URLSearchParams): ReviewsFiltersState => {
    return {
        sort: parseEnumValue(params.get('sort'), ReviewsUrlSortBy, DEFAULT_REVIEWS_FILTERS.sort),
        types: parseTypes(params.get('types')),
        content_min_year: parseYear(params.get('content_min_year'), DEFAULT_REVIEWS_FILTERS.content_min_year),
        content_max_year: parseYear(params.get('content_max_year'), DEFAULT_REVIEWS_FILTERS.content_max_year),
        with_text: parseBoolean(params.get('with_text'), DEFAULT_REVIEWS_FILTERS.with_text),
    }
}

export const buildReviewsFiltersQueryString = (filters: ReviewsFiltersState): string => {
    const params = new URLSearchParams()

    if (filters.sort !== DEFAULT_REVIEWS_FILTERS.sort) {
        params.set('sort', filters.sort)
    }

    if (filters.types.length > 0) {
        params.set('types', filters.types.map(type => type.toLowerCase()).join(','))
    }

    if (filters.content_min_year !== DEFAULT_REVIEWS_FILTERS.content_min_year) {
        params.set('content_min_year', String(filters.content_min_year))
    }

    if (filters.content_max_year !== DEFAULT_REVIEWS_FILTERS.content_max_year) {
        params.set('content_max_year', String(filters.content_max_year))
    }

    if (filters.with_text !== DEFAULT_REVIEWS_FILTERS.with_text) {
        params.set('with_text', String(filters.with_text))
    }

    return params.toString()
}
