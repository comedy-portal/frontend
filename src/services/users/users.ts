import { IUser } from '@/utils/types/user'

import { apiFetch } from '../api-fetch'

export const getUserByName = (username: string): Promise<IUser> => {
    return apiFetch<IUser>(`/users/${encodeURIComponent(username)}`)
}
