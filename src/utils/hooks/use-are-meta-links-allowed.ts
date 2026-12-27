import { internalAPI } from '@/redux/services/internal/internal.api'
import { useIsClient } from '@/utils/hooks/use-is-client'

// Links to Meta's networks are hidden for visitors from Russia. The server does not know the geo,
// so a cached answer must not change the hydrated HTML
export const useAreMetaLinksAllowed = () => {
    const isClient = useIsClient()
    const { data, isSuccess } = internalAPI.useGetEdgeGeoQuery()

    return isClient && isSuccess && data.countryCode?.toUpperCase() !== 'RU'
}
