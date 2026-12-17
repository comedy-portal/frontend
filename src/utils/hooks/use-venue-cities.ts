import { useMemo } from 'react'

import { useAppSelector } from '@/utils/redux/hooks'
import { VenueEntity } from '@/utils/types/venues'

export const useVenueCities = () => {
    const queries = useAppSelector(state => state.api.queries)

    return useMemo(() => {
        const cities = Object.values(queries)
            .filter(query => query?.endpointName === 'getVenues' && Array.isArray(query.data))
            .flatMap(query => query?.data as VenueEntity[])
            .map(venue => venue.city?.trim())
            .filter((city): city is string => Boolean(city))

        return Array.from(new Set(cities))
            .sort((a, b) => a.localeCompare(b, 'ru', { sensitivity: 'base' }))
            .map(city => ({ value: city, label: city }))
    }, [queries])
}
