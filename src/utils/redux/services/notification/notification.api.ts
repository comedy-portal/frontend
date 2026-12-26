import { api } from '@/utils/redux/services/api'
import { CURSOR_PAGINATION, buildCursorParam } from '@/utils/redux/services/cache'

import { GetNotificationsResponse, GetUnreadNotificationsCountResponse } from './notification.types'

export const notificationAPI = api.injectEndpoints({
    endpoints: build => ({
        getNotifications: build.infiniteQuery<GetNotificationsResponse, void, number>({
            infiniteQueryOptions: CURSOR_PAGINATION,
            query: ({ pageParam }) => ({
                url: 'notifications',
                params: { cursor: buildCursorParam(pageParam) },
            }),
            providesTags: [{ type: 'Notifications', id: 'LIST' }],
        }),
        getUnreadNotificationsCount: build.query<GetUnreadNotificationsCountResponse, void>({
            query: () => 'notifications/unread-count',
            providesTags: [{ type: 'Notifications', id: 'UNREAD_COUNT' }],
        }),
        markNotificationsAsSeen: build.mutation<void, void>({
            query: () => ({
                url: 'notifications/seen',
                method: 'POST',
            }),
            // Not the list: the new notifications stay marked while the page is open
            invalidatesTags: [{ type: 'Notifications', id: 'UNREAD_COUNT' }],
        }),
    }),
    overrideExisting: false,
})
