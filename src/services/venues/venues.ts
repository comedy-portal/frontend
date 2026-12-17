import { IVenue } from '@/utils/types/venues'

import { apiFetch } from '../api-fetch'

export const getVenueBySlug = (slug: string): Promise<IVenue> => {
    return apiFetch<IVenue>(`/venues/${encodeURIComponent(slug)}`)
}
