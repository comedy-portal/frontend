import { api } from '@/utils/redux/services/api'
import {
    CURSOR_PAGINATION,
    USER_PROFILE_TAG,
    buildCursorParam,
    getContentUserDataTags,
    patchContentUserData,
    patchReviewLists,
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
        getReviews: build.infiniteQuery<GetReviewsResponse, GetReviewsParams, number>({
            infiniteQueryOptions: CURSOR_PAGINATION,
            query: ({ queryArg: { types, ...params }, pageParam }) => {
                const searchParams = new URLSearchParams()

                Object.entries({ ...params, cursor: buildCursorParam(pageParam) }).forEach(([key, value]) => {
                    if (value !== undefined) {
                        searchParams.append(key, String(value))
                    }
                })

                types?.forEach(type => searchParams.append('types', type))

                return {
                    url: `reviews?${searchParams.toString()}`,
                    method: 'GET',
                }
            },
            providesTags: [{ type: 'Reviews', id: 'LIST' }],
        }),
        getReviewsByContent: build.infiniteQuery<GetReviewsResponse, GetReviewsParams, number>({
            infiniteQueryOptions: CURSOR_PAGINATION,
            query: ({ queryArg, pageParam }) => ({
                url: 'reviews',
                method: 'GET',
                params: { ...queryArg, cursor: buildCursorParam(pageParam) },
            }),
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
                USER_PROFILE_TAG,
            ],
        }),
        updateReview: build.mutation<void, UpdateReviewInputs>({
            query: ({ id, mark, text }) => ({
                url: `reviews/${id}`,
                method: 'PATCH',
                body: { mark, text },
            }),
            onQueryStarted: async ({ id, contentId, mark, text }, { dispatch, queryFulfilled }) => {
                const patches = [
                    ...dispatch(
                        patchContentUserData(contentId, content => {
                            content.reviews?.forEach(review => {
                                review.mark = mark
                                review.text = text ?? undefined
                            })
                        }),
                    ),
                    ...dispatch(
                        patchReviewLists(contentId, pages => {
                            pages.forEach(page => {
                                page.items.forEach(review => {
                                    if (review.id === id) {
                                        review.mark = mark
                                        review.text = text
                                    }
                                })
                            })
                        }),
                    ),
                ]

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
                USER_PROFILE_TAG,
            ],
        }),

        deleteReview: build.mutation<void, DeleteReviewParams>({
            query: params => ({
                url: `reviews/${params.id}`,
                method: 'DELETE',
            }),
            onQueryStarted: async ({ id, contentId }, { dispatch, queryFulfilled }) => {
                const patches = [
                    ...dispatch(
                        patchContentUserData(contentId, content => {
                            content.reviews = []
                        }),
                    ),
                    ...dispatch(
                        patchReviewLists(contentId, pages => {
                            const page = pages.find(item => item.items.some(review => review.id === id))

                            if (!page) {
                                return
                            }

                            page.items = page.items.filter(review => review.id !== id)
                            pages.forEach(item => {
                                item.total -= 1
                            })
                        }),
                    ),
                ]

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
                USER_PROFILE_TAG,
            ],
        }),
        createReviewComplaint: build.mutation<void, ReviewComplaintInputs>({
            query: ({ reviewId, ...inputs }) => ({
                url: `reviews/${reviewId}/complaints`,
                method: 'POST',
                body: inputs,
            }),
        }),
    }),
    overrideExisting: false,
})
