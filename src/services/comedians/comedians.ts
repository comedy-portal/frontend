import { IComedian } from '@/utils/types/comedian'

import { apiFetch } from '../api-fetch'

export const getComedianBySlug = (slug: string): Promise<IComedian> => {
    return apiFetch<IComedian>(`/comedians/${encodeURIComponent(slug)}`)
}
