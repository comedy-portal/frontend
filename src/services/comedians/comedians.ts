import { apiFetch } from '@/services/api-fetch'
import { ComedianDetailsEntity } from '@/utils/types/comedian'

export const getComedianBySlug = (slug: string): Promise<ComedianDetailsEntity> => {
    return apiFetch<ComedianDetailsEntity>(`/comedians/${encodeURIComponent(slug)}`)
}
