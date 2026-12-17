'use client'

import { VenuesBlock } from '@/components/features/common/venues-block/venues-block'
import { CommonError } from '@/components/ui/common-error'
import { EmptyMessage } from '@/components/ui/empty-message'
import { useQueryFilters } from '@/utils/filters/use-query-filters'
import {
    buildVenuesFiltersQueryString,
    getVenuesSortParams,
    parseVenuesFiltersFromSearchParams,
} from '@/utils/filters/venues-filters'
import { venuesAPI } from '@/utils/redux/services/venues/venues.api'

import { VenuesFeedSkeleton } from './venues-feed-skeleton'

export const VenuesFeed = () => {
    const [filters] = useQueryFilters(parseVenuesFiltersFromSearchParams, buildVenuesFiltersQueryString)

    const { sortBy, order } = getVenuesSortParams(filters.sort)

    const { data, isSuccess, isError } = venuesAPI.useGetVenuesQuery({ sort_by: sortBy, order, city: filters.city })

    if (isError) {
        return <CommonError />
    }

    if (!isSuccess) {
        return <VenuesFeedSkeleton />
    }

    if (data.length === 0) {
        return (
            <EmptyMessage>
                В этой категории пока пусто.
                <br />
                Попробуйте выбрать другую категорию или зайдите позже.
            </EmptyMessage>
        )
    }

    return (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 lg:grid-cols-5">
            {data.map(item => (
                <VenuesBlock key={`venues-feed-item-${item.slug}`} slug={item.slug} name={item.name} city={item.city} />
            ))}
        </div>
    )
}
