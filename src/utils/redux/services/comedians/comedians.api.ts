import { api } from '@/utils/redux/services/api'
import { hasQueryArgsChanged, mergeCursorPage, serializeArgsWithoutCursor } from '@/utils/redux/services/cache'

import { GetComedianBySlugResponse, GetComediansParams, GetComediansResponse } from './comedians.types'

export const comediansAPI = api.injectEndpoints({
    endpoints: build => ({
        getComedians: build.query<GetComediansResponse, GetComediansParams>({
            query: params => ({
                url: 'comedians',
                method: 'GET',
                params,
            }),
            serializeQueryArgs: serializeArgsWithoutCursor,
            merge: mergeCursorPage,
            forceRefetch: hasQueryArgsChanged,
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
