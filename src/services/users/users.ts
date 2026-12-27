import { apiFetch } from '@/services/api-fetch'
import { UserEntity } from '@/utils/types/user'

export const getUserByUsername = (username: string): Promise<UserEntity> => {
    return apiFetch<UserEntity>(`/users/${encodeURIComponent(username)}`)
}
