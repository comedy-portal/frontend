import { api } from '@/utils/redux/services/api'
import { hasQueryArgsChanged, mergeCursorPage, serializeArgsWithoutCursor } from '@/utils/redux/services/cache'

import { GetGroupsBySlugResponse, GetGroupsParams, GetGroupsResponse } from './groups.types'

export const groupsAPI = api.injectEndpoints({
    endpoints: build => ({
        getGroups: build.query<GetGroupsResponse, GetGroupsParams>({
            query: params => ({
                url: 'groups',
                method: 'GET',
                params,
            }),
            serializeQueryArgs: serializeArgsWithoutCursor,
            merge: mergeCursorPage,
            forceRefetch: hasQueryArgsChanged,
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
