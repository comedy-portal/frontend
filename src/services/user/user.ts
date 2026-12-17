import { authFetch } from '@/services/auth-fetch'
import { getUserByName } from '@/services/users/users'
import { CurrentUser, UserEntity } from '@/utils/types/user'

export const getUserData = (): Promise<CurrentUser | null> => {
    return authFetch<CurrentUser>('/user')
}

export const getCurrentUserProfile = async (): Promise<UserEntity | null> => {
    const userData = await getUserData()

    return userData ? getUserByName(userData.username) : null
}
