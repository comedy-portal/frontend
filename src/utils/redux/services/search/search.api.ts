import { api } from '@/utils/redux/services/api'
import { OFFSET_PAGINATION } from '@/utils/redux/services/cache'

import {
    SearchComediansResponse,
    SearchContentResponse,
    SearchGroupsResponse,
    SearchParams,
    SearchResponse,
} from './search.types'

export const searchAPI = api.injectEndpoints({
    endpoints: build => ({
        search: build.query<SearchResponse, SearchParams>({
            query: params => ({
                url: 'search',
                params,
            }),
        }),
        searchContent: build.infiniteQuery<SearchContentResponse, SearchParams, number>({
            infiniteQueryOptions: OFFSET_PAGINATION,
            query: ({ queryArg, pageParam }) => ({
                url: 'search/content',
                params: { ...queryArg, offset: pageParam },
            }),
            providesTags: () => [{ type: 'Content', id: 'SEARCH' }],
        }),
        searchComedians: build.infiniteQuery<SearchComediansResponse, SearchParams, number>({
            infiniteQueryOptions: OFFSET_PAGINATION,
            query: ({ queryArg, pageParam }) => ({
                url: 'search/comedians',
                params: { ...queryArg, offset: pageParam },
            }),
            providesTags: () => [{ type: 'Comedians', id: 'SEARCH' }],
        }),
        searchGroups: build.infiniteQuery<SearchGroupsResponse, SearchParams, number>({
            infiniteQueryOptions: OFFSET_PAGINATION,
            query: ({ queryArg, pageParam }) => ({
                url: 'search/groups',
                params: { ...queryArg, offset: pageParam },
            }),
            providesTags: () => [{ type: 'Groups', id: 'SEARCH' }],
        }),
    }),
    overrideExisting: false,
})
