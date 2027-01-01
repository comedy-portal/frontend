import { api } from '@/redux/services/api'
import { UserEntity } from '@/utils/types/user'

export const usersAPI = api.injectEndpoints({
    endpoints: build => ({
        getUserByUsername: build.query<UserEntity, string>({
            query: username => ({
                url: `users/${encodeURIComponent(username)}`,
                method: 'GET',
            }),
            providesTags: (result, error, username) => [{ type: 'UserProfile', id: username }],
        }),
    }),
    overrideExisting: false,
})
