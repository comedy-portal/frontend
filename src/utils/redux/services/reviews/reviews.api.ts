import { api } from '@/utils/redux/services/api'
import {
    getContentUserDataTags,
    hasQueryArgsChanged,
    mergeCursorPage,
    serializeArgsWithoutCursor,
} from '@/utils/redux/services/cache'

import {
    CreateReviewInputs,
    CreateReviewResponse,
    DeleteReviewParams,
    GetReviewByIdResponse,
    GetReviewsParams,
    GetReviewsResponse,
    ReviewComplaintInputs,
    UpdateReviewInputs,
} from './reviews.types'

export const reviewsAPI = api.injectEndpoints({
    endpoints: build => ({
        getReviews: build.query<GetReviewsResponse, GetReviewsParams>({
            query: ({ types, ...rest }) => {
                const searchParams = new URLSearchParams()

                Object.entries(rest).forEach(([key, value]) => {
                    if (value !== undefined) {
                        searchParams.append(key, String(value))
                    }
                })

                if (types?.length) {
                    types.forEach(t => searchParams.append('types', t))
                }

                return {
                    url: `reviews?${searchParams.toString()}`,
                    method: 'GET',
                }
            },
            serializeQueryArgs: serializeArgsWithoutCursor,
            merge: mergeCursorPage,
            forceRefetch: hasQueryArgsChanged,
            providesTags: [{ type: 'Reviews', id: 'LIST' }],
        }),
        getReviewsByContent: build.query<GetReviewsResponse, GetReviewsParams>({
            query: params => ({
                url: 'reviews',
                method: 'GET',
                params,
            }),
            serializeQueryArgs: serializeArgsWithoutCursor,
            merge: mergeCursorPage,
            forceRefetch: hasQueryArgsChanged,
            providesTags: (result, error, params) => [{ type: 'ReviewsByContent', id: params.content_id }],
        }),
        getReviewById: build.query<GetReviewByIdResponse, { id: number }>({
            query: ({ id }) => ({
                url: `reviews/${id}`,
                method: 'GET',
            }),
            providesTags: (result, error, { id }) => [{ type: 'Reviews', id }],
        }),
        createReview: build.mutation<CreateReviewResponse, CreateReviewInputs>({
            query: inputs => ({
                url: 'reviews',
                method: 'POST',
                body: inputs,
            }),
            invalidatesTags: (result, error, inputs) => [
                { type: 'Reviews', id: 'LIST' },
                { type: 'ReviewsByContent', id: inputs.contentId },
                ...getContentUserDataTags(inputs.contentId),
            ],
        }),
        updateReview: build.mutation<void, UpdateReviewInputs>({
            query: ({ id, ...inputs }) => ({
                url: `reviews/${id}`,
                method: 'PATCH',
                body: inputs,
            }),
            onQueryStarted: async ({ id, ...inputs }, { dispatch, getState, queryFulfilled }) => {
                const activeQueries = reviewsAPI.util
                    .selectInvalidatedBy(getState(), [{ type: 'Reviews', id: 'LIST' }])
                    .filter(entry => entry.endpointName === 'getReviews')

                const patches = activeQueries.map(entry =>
                    dispatch(
                        reviewsAPI.util.updateQueryData('getReviews', entry.originalArgs, draft => {
                            const index = draft.items.findIndex(review => review.id === id)

                            if (index !== -1) {
                                draft.items[index] = { ...draft.items[index], ...inputs }
                            }
                        }),
                    ),
                )

                try {
                    await queryFulfilled
                } catch {
                    patches.forEach(patch => patch.undo())
                }
            },
            invalidatesTags: (result, error, inputs) => [
                { type: 'Reviews', id: inputs.id },
                { type: 'ReviewsByContent', id: inputs.contentId },
                ...getContentUserDataTags(inputs.contentId),
            ],
        }),

        deleteReview: build.mutation<void, DeleteReviewParams>({
            query: params => ({
                url: `reviews/${params.id}`,
                method: 'DELETE',
            }),
            onQueryStarted: async (params, { dispatch, getState, queryFulfilled }) => {
                const activeQueries = reviewsAPI.util
                    .selectInvalidatedBy(getState(), [{ type: 'Reviews', id: 'LIST' }])
                    .filter(entry => entry.endpointName === 'getReviews')

                const patches = activeQueries.map(entry =>
                    dispatch(
                        reviewsAPI.util.updateQueryData('getReviews', entry.originalArgs, draft => {
                            const before = draft.items.length
                            draft.items = draft.items.filter(review => review.id !== params.id)

                            if (draft.items.length < before) {
                                draft.total -= 1
                            }
                        }),
                    ),
                )

                try {
                    await queryFulfilled
                } catch {
                    patches.forEach(patch => patch.undo())
                }
            },
            invalidatesTags: (result, error, params) => [
                { type: 'Reviews', id: params.id },
                { type: 'ReviewsByContent', id: params.contentId },
                ...getContentUserDataTags(params.contentId),
            ],
        }),
        createReviewComplaint: build.mutation<void, ReviewComplaintInputs>({
            query: inputs => ({
                url: `reviews/${inputs.reviewId}/complaints`,
                method: 'POST',
                body: inputs,
            }),
        }),
    }),
    overrideExisting: false,
})
