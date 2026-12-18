import { api } from '@/utils/redux/services/api'
import { getSubscriptionTags, patchSubscription } from '@/utils/redux/services/cache'

import { GetSubscriptionsResponse, SubscriptionInputs } from './subscriptions.types'

export const subscriptionsAPI = api.injectEndpoints({
    endpoints: build => ({
        getSubscriptions: build.query<GetSubscriptionsResponse, void>({
            query: () => 'subscriptions',
            providesTags: () => [{ type: 'Subscriptions', id: 'LIST' }],
        }),
        subscribe: build.mutation<void, SubscriptionInputs>({
            query: inputs => ({
                url: 'subscriptions',
                method: 'POST',
                body: inputs,
            }),
            onQueryStarted: async ({ id, type }, { dispatch, queryFulfilled }) => {
                const patches = dispatch(patchSubscription(type, id, true))

                try {
                    await queryFulfilled
                } catch {
                    patches.forEach(patch => patch.undo())
                }
            },
            invalidatesTags: (result, error, { id, type }) => getSubscriptionTags(type, id),
        }),
        unsubscribe: build.mutation<void, SubscriptionInputs>({
            query: inputs => ({
                url: 'subscriptions',
                method: 'DELETE',
                body: inputs,
            }),
            onQueryStarted: async ({ id, type }, { dispatch, queryFulfilled }) => {
                const patches = dispatch(patchSubscription(type, id, false))

                try {
                    await queryFulfilled
                } catch {
                    patches.forEach(patch => patch.undo())
                }
            },
            invalidatesTags: (result, error, { id, type }) => getSubscriptionTags(type, id),
        }),
    }),
    overrideExisting: false,
})
