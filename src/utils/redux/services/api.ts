import { BaseQueryFn, FetchArgs, FetchBaseQueryError, createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { Mutex } from 'async-mutex'
import Session from 'supertokens-web-js/recipe/session'

// Lets only one request refresh the session at a time
const mutex = new Mutex()

const baseQuery = fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL,
    credentials: 'include',
})

const baseQueryWithReauth: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
    args,
    api,
    extraOptions,
) => {
    // Wait until a running session refresh is finished
    await mutex.waitForUnlock()

    let result = await baseQuery(args, api, extraOptions)

    if (result.error?.status !== 401) {
        return result
    }

    if (mutex.isLocked()) {
        // Another request is refreshing the session: retry once it is done
        await mutex.waitForUnlock()
        return baseQuery(args, api, extraOptions)
    }

    const release = await mutex.acquire()

    try {
        const hasSession = await Session.attemptRefreshingSession()

        if (hasSession) {
            result = await baseQuery(args, api, extraOptions)
        }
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
        'Venues',
        'Watchlist',
    ],
    endpoints: () => ({}),
})
