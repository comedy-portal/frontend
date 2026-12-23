import { BaseQueryFn, FetchArgs, FetchBaseQueryError, createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { Mutex } from 'async-mutex'
import Session from 'supertokens-web-js/recipe/session'

import { API_URL } from '@/utils/constants'

const mutex = new Mutex()

const baseQuery = fetchBaseQuery({
    baseUrl: API_URL,
    credentials: 'include',
})

const baseQueryWithReauth: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
    args,
    api,
    extraOptions,
) => {
    await mutex.waitForUnlock()

    let result = await baseQuery(args, api, extraOptions)

    if (result.error?.status !== 401) {
        return result
    }

    if (mutex.isLocked()) {
        await mutex.waitForUnlock()
        return baseQuery(args, api, extraOptions)
    }

    const release = await mutex.acquire()

    try {
        await Session.attemptRefreshingSession()

        // Without a session the cookies are cleared, and the public data comes as for a guest
        result = await baseQuery(args, api, extraOptions)
    } catch (error) {
        console.error('Failed to refresh the session', error)
    } finally {
        release()
    }

    return result
}

export const api = createApi({
    baseQuery: baseQueryWithReauth,
    tagTypes: [
        'Comedians',
        'Content',
        'Groups',
        'Notifications',
        'Reviews',
        'ReviewsByContent',
        'Subscriptions',
        'User',
        'UserProfile',
        'Watchlist',
    ],
    endpoints: () => ({}),
})
