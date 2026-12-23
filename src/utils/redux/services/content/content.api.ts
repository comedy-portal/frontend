import { INTERNAL_API_URL } from '@/utils/constants'
import { api } from '@/utils/redux/services/api'
import { CURSOR_PAGINATION, buildCursorParam } from '@/utils/redux/services/cache'
import { buildSearchParams } from '@/utils/redux/services/search-params'
import { ContentPlayback } from '@/utils/types/content'

import {
    GetContentByIdResponse,
    GetContentManyParams,
    GetContentManyResponse,
    GetRandomContentParams,
    GetRandomContentResponse,
    GetRelatedContentResponse,
    GetTopContentParams,
    GetTopContentResponse,
    GetTrendsContentResponse,
} from './content.types'

export const contentAPI = api.injectEndpoints({
    endpoints: build => ({
        getContentMany: build.infiniteQuery<GetContentManyResponse, GetContentManyParams, number>({
            infiniteQueryOptions: CURSOR_PAGINATION,
            query: ({ queryArg, pageParam }) => ({
                url: 'content',
                method: 'GET',
                params: { ...queryArg, cursor: buildCursorParam(pageParam) },
            }),
            providesTags: () => [{ type: 'Content', id: 'LIST' }],
        }),
        // Not cached and without tags: every request is a new pick, and a rating or a bookmark must not replace it
        getRandomContent: build.query<GetRandomContentResponse, GetRandomContentParams>({
            query: params => ({
                url: `content/random?${buildSearchParams(params)}`,
                method: 'GET',
            }),
            keepUnusedDataFor: 0,
        }),
        // Answered by this site, not by the backend: see `app/api/content/[id]/playback`
        getContentPlayback: build.query<ContentPlayback, number>({
            queryFn: async contentId => {
                try {
                    const response = await fetch(`${INTERNAL_API_URL}/content/${contentId}/playback`)

                    if (!response.ok) {
                        return { error: { status: response.status, data: null } }
                    }

                    return { data: (await response.json()) as ContentPlayback }
                } catch (error) {
                    return { error: { status: 'FETCH_ERROR', error: String(error) } }
                }
            },
        }),
        getTrends: build.query<GetTrendsContentResponse, void>({
            query: () => ({
                url: 'content/trends',
                method: 'GET',
            }),
            providesTags: () => [{ type: 'Content', id: 'TRENDS' }],
        }),
        getRelatedContent: build.query<GetRelatedContentResponse, number>({
            query: id => ({
                url: `content/${id}/related`,
                method: 'GET',
            }),
            providesTags: () => [{ type: 'Content', id: 'RELATED' }],
        }),
        getTopContent: build.query<GetTopContentResponse, GetTopContentParams>({
            query: params => ({
                url: 'content/top',
                method: 'GET',
                params,
            }),
            providesTags: () => [{ type: 'Content', id: 'TOP' }],
        }),
        getContentById: build.query<GetContentByIdResponse, number>({
            query: id => ({
                url: `content/${id}`,
                method: 'GET',
            }),
            providesTags: (result, error, id) => [{ type: 'Content', id }],
        }),
    }),
    overrideExisting: false,
})
