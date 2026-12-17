import { useMemo } from 'react'

import { useAppSelector } from '@/utils/redux/hooks'
import { IVenue } from '@/utils/types/venues'

// Cities of every venue list already loaded on the page, sorted for the city filter
export const useVenueCities = () => {
    const queries = useAppSelector(state => state.api.queries)

    return useMemo(() => {
        const cities = Object.values(queries)
            .filter(query => query?.endpointName === 'getVenues' && Array.isArray(query.data))
            .flatMap(query => query?.data as IVenue[])
            .map(venue => venue.city?.trim())
            .filter((city): city is string => Boolean(city))

        return Array.from(new Set(cities))
            .sort((a, b) => a.localeCompare(b, 'ru', { sensitivity: 'base' }))
            .map(city => ({ value: city, label: city }))
    }, [queries])
}
