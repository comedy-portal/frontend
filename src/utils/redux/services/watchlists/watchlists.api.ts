import { api } from '@/utils/redux/services/api'
import { USER_PROFILE_TAG, patchContentUserData } from '@/utils/redux/services/cache'

import { GetWatchlistParams, GetWatchlistResponse } from './watchlists.types'

export const watchlistsAPI = api.injectEndpoints({
    endpoints: build => ({
        getWatchlist: build.query<GetWatchlistResponse, GetWatchlistParams>({
            query: params => {
                const searchParams = new URLSearchParams()

                Object.entries(params).forEach(([key, value]) => {
                    if (value !== undefined && key !== 'types') {
                        searchParams.append(key, String(value))
                    }
                })

                if (params.types?.length) {
                    params.types.forEach(type => searchParams.append('types', type))
                }

                return {
                    url: `watchlists?${searchParams.toString()}`,
                    method: 'GET',
                }
            },
            providesTags: () => [{ type: 'Watchlist', id: 'LIST' }],
        }),
        addToWatchlist: build.mutation<void, number>({
            query: contentId => ({
                url: 'watchlists',
                method: 'POST',
                body: { contentId },
            }),
            onQueryStarted: async (contentId, { dispatch, queryFulfilled }) => {
                const patches = dispatch(
                    patchContentUserData(contentId, content => {
                        content.watchlists = [{ createdAt: new Date().toISOString() }]
                    }),
                )

                try {
                    await queryFulfilled
                } catch {
                    patches.forEach(patch => patch.undo())
                }
            },
            // The optimistic patch updates the content everywhere, so loaded pages of lists are not refetched
            invalidatesTags: [{ type: 'Watchlist', id: 'LIST' }, USER_PROFILE_TAG],
        }),
        deleteFromWatchlist: build.mutation<void, number>({
            query: contentId => ({
                url: 'watchlists',
                method: 'DELETE',
                body: { contentId },
            }),
            onQueryStarted: async (contentId, { dispatch, queryFulfilled }) => {
                const patches = dispatch(
                    patchContentUserData(contentId, content => {
                        content.watchlists = []
                    }),
                )

                try {
                    await queryFulfilled
                } catch {
                    patches.forEach(patch => patch.undo())
                }
            },
            invalidatesTags: [{ type: 'Watchlist', id: 'LIST' }, USER_PROFILE_TAG],
        }),
    }),
    overrideExisting: false,
})
