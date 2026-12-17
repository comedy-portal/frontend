import { apiFetch } from '@/services/api-fetch'
import { GroupEntity } from '@/utils/types/group'

export const getGroupBySlug = (slug: string): Promise<GroupEntity> => {
    return apiFetch<GroupEntity>(`/groups/${encodeURIComponent(slug)}`)
}
