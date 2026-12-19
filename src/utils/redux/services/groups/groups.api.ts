import { api } from '@/utils/redux/services/api'
import { CURSOR_PAGINATION, buildCursorParam } from '@/utils/redux/services/cache'

import { GetGroupsBySlugResponse, GetGroupsParams, GetGroupsResponse } from './groups.types'

export const groupsAPI = api.injectEndpoints({
    endpoints: build => ({
        getGroups: build.infiniteQuery<GetGroupsResponse, GetGroupsParams, number>({
            infiniteQueryOptions: CURSOR_PAGINATION,
            query: ({ queryArg, pageParam }) => ({
                url: 'groups',
                method: 'GET',
                params: { ...queryArg, cursor: buildCursorParam(pageParam) },
            }),
            providesTags: () => [{ type: 'Groups', id: 'LIST' }],
        }),
        getGroupsBySlug: build.query<GetGroupsBySlugResponse, string>({
            query: slug => ({
                url: `groups/${slug}`,
                method: 'GET',
            }),
            providesTags: result => [{ type: 'Groups', id: result?.id }],
        }),
    }),
    overrideExisting: false,
})
