import { IGroup } from '@/utils/types/group'

import { apiFetch } from '../api-fetch'

export const getGroupBySlug = (slug: string): Promise<IGroup> => {
    return apiFetch<IGroup>(`/groups/${encodeURIComponent(slug)}`)
}
