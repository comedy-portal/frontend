import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

import { INTERNAL_API_URL } from '@/utils/constants'
import { EdgeGeoResponse } from '@/utils/redux/services/internal/internal.types'

export const internalAPI = createApi({
    reducerPath: 'internalApi',
    baseQuery: fetchBaseQuery({ baseUrl: INTERNAL_API_URL }),
    endpoints: builder => ({
        getEdgeGeo: builder.query<EdgeGeoResponse, void>({
            query: () => 'edge-geo',
        }),
    }),
})
