import { IUser } from '@/utils/types/user'

import { authFetch } from '../auth-fetch'
import { getUserByName } from '../users/users'

export type UserData = {
    id: number
    username: string
    createdAt: Date
    lastEventId: number | null
}

export const getUserData = (): Promise<UserData | null> => {
    return authFetch<UserData>('/user')
}

// The public profile of the signed-in user, for the sidebar of the personal pages
export const getCurrentUserProfile = async (): Promise<IUser | null> => {
    const userData = await getUserData()

    return userData ? getUserByName(userData.username) : null
}
