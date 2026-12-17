import { apiFetch } from '@/services/api-fetch'
import { VenueEntity } from '@/utils/types/venues'

export const getVenueBySlug = (slug: string): Promise<VenueEntity> => {
    return apiFetch<VenueEntity>(`/venues/${encodeURIComponent(slug)}`)
}
