import { api } from '@/utils/redux/services/api'
import { CURSOR_PAGINATION, buildCursorParam } from '@/utils/redux/services/cache'

import { GetComedianBySlugResponse, GetComediansParams, GetComediansResponse } from './comedians.types'

export const comediansAPI = api.injectEndpoints({
    endpoints: build => ({
        getComedians: build.infiniteQuery<GetComediansResponse, GetComediansParams, number>({
            infiniteQueryOptions: CURSOR_PAGINATION,
            query: ({ queryArg, pageParam }) => ({
                url: 'comedians',
                method: 'GET',
                params: { ...queryArg, cursor: buildCursorParam(pageParam) },
            }),
            providesTags: () => [{ type: 'Comedians', id: 'LIST' }],
        }),
        getComedianBySlug: build.query<GetComedianBySlugResponse, string>({
            query: slug => ({
                url: `comedians/${slug}`,
                method: 'GET',
            }),
            providesTags: result => [{ type: 'Comedians', id: result?.id }],
        }),
    }),
    overrideExisting: false,
})
