import { authFetch } from '@/services/auth-fetch'
import { getUserByUsername } from '@/services/users/users'
import { CurrentUser, UserEntity } from '@/utils/types/user'

export const getUserData = (): Promise<CurrentUser | null> => {
    return authFetch<CurrentUser>('/user')
}

export const getCurrentUserProfile = async (): Promise<UserEntity | null> => {
    const userData = await getUserData()

    return userData ? getUserByUsername(userData.username) : null
}
