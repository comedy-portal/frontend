import { api } from '@/utils/redux/services/api'
import { CURSOR_PAGINATION, buildCursorParam } from '@/utils/redux/services/cache'

import {
    GetContentByIdResponse,
    GetContentManyParams,
    GetContentManyResponse,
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
