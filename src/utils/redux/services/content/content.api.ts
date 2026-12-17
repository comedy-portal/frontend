import { api } from '@/utils/redux/services/api'
import { hasQueryArgsChanged, mergeCursorPage, serializeArgsWithoutCursor } from '@/utils/redux/services/cache'

import {
    GetContentByIdResponse,
    GetContentManyParams,
    GetContentManyResponse,
    GetTopContentParams,
    GetTopContentResponse,
    GetTrendsContentResponse,
} from './content.types'

export const contentAPI = api.injectEndpoints({
    endpoints: build => ({
        getContentMany: build.query<GetContentManyResponse, GetContentManyParams>({
            query: params => ({
                url: 'content',
                method: 'GET',
                params,
            }),
            serializeQueryArgs: serializeArgsWithoutCursor,
            merge: mergeCursorPage,
            forceRefetch: hasQueryArgsChanged,
            providesTags: () => [{ type: 'Content', id: 'LIST' }],
        }),
        getTrends: build.query<GetTrendsContentResponse, void>({
            query: () => ({
                url: 'content/trends',
                method: 'GET',
            }),
            providesTags: () => [{ type: 'Content', id: 'TRENDS' }],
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
