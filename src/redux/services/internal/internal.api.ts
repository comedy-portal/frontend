import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

import { EdgeGeoResponse } from '@/redux/services/internal/internal.types'
import { INTERNAL_API_URL } from '@/utils/constants'

export const internalAPI = createApi({
    reducerPath: 'internalApi',
    baseQuery: fetchBaseQuery({ baseUrl: INTERNAL_API_URL }),
    endpoints: builder => ({
        getEdgeGeo: builder.query<EdgeGeoResponse, void>({
            query: () => 'edge-geo',
        }),
    }),
})
