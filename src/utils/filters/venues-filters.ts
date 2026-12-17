import { Order } from '@/utils/enums/common'
import { parseCity, parseEnumValue } from '@/utils/helpers/filters'
import { VenueSortBy } from '@/utils/redux/services/venues/venues.types'

export enum VenuesUrlSortBy {
    NAME_ASC = 'name_asc',
    CITY_ASC = 'city_asc',
}

export type VenuesFiltersState = {
    sort: VenuesUrlSortBy
    city?: string
}

export const DEFAULT_VENUES_FILTERS: VenuesFiltersState = {
    sort: VenuesUrlSortBy.NAME_ASC,
    city: undefined,
}

const VENUES_SORT_PARAMS: Record<VenuesUrlSortBy, { sortBy: VenueSortBy; order: Order }> = {
    [VenuesUrlSortBy.NAME_ASC]: { sortBy: VenueSortBy.NAME, order: Order.ASC },
    [VenuesUrlSortBy.CITY_ASC]: { sortBy: VenueSortBy.CITY, order: Order.ASC },
}

export const getVenuesSortParams = (sort: VenuesUrlSortBy) => {
    return VENUES_SORT_PARAMS[sort]
}

export const parseVenuesFiltersFromSearchParams = (params: URLSearchParams): VenuesFiltersState => {
    return {
        sort: parseEnumValue(params.get('sort'), VenuesUrlSortBy, DEFAULT_VENUES_FILTERS.sort),
        city: parseCity(params.get('city'), DEFAULT_VENUES_FILTERS.city),
    }
}

export const buildVenuesFiltersQueryString = (filters: VenuesFiltersState): string => {
    const params = new URLSearchParams()

    if (filters.sort !== DEFAULT_VENUES_FILTERS.sort) {
        params.set('sort', filters.sort)
    }

    if (filters.city && filters.city !== DEFAULT_VENUES_FILTERS.city) {
        params.set('city', filters.city)
    }

    return params.toString()
}
