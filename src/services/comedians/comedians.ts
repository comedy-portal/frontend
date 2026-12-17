import { apiFetch } from '@/services/api-fetch'
import { ComedianEntity } from '@/utils/types/comedian'

export const getComedianBySlug = (slug: string): Promise<ComedianEntity> => {
    return apiFetch<ComedianEntity>(`/comedians/${encodeURIComponent(slug)}`)
}
