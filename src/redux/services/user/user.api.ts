import { api } from '@/redux/services/api'
import { USER_PROFILE_TAG } from '@/redux/services/cache'

import {
    ChangeUserEmailInputs,
    ChangeUserEmailResponse,
    ChangeUserNameInputs,
    ChangeUserNameInputsResponse,
    ConfirmUserDeletionInputs,
    ConfirmUserDeletionResponse,
    GetUserDataResponse,
    RestoreUserInputs,
    RestoreUserResponse,
    UpdateSettingsInputs,
} from './user.types'

export const userAPI = api.injectEndpoints({
    endpoints: build => ({
        getUserData: build.query<GetUserDataResponse, void>({
            query: () => ({
                url: 'user',
            }),
            providesTags: ['User'],
        }),
        changeUsername: build.mutation<ChangeUserNameInputsResponse, ChangeUserNameInputs>({
            query: body => ({
                url: 'user/username',
                method: 'PATCH',
                body,
            }),
            invalidatesTags: result => (result?.status === 'OK' ? ['User'] : []),
        }),
        updateSettings: build.mutation<void, UpdateSettingsInputs>({
            query: body => ({
                url: 'user/settings',
                method: 'PATCH',
                body,
            }),
            invalidatesTags: ['User', USER_PROFILE_TAG],
        }),
        // The dialog is already open, nothing on the page depends on the result
        markNameOffered: build.mutation<void, void>({
            query: () => ({
                url: 'user/name-offered',
                method: 'POST',
            }),
        }),
        changeUserEmail: build.mutation<ChangeUserEmailResponse, ChangeUserEmailInputs>({
            query: inputs => ({
                url: 'user/email',
                method: 'PATCH',
                body: inputs,
            }),
        }),
        requestPersonalData: build.mutation<void, void>({
            query: () => 'user/personal-data',
        }),
        requestUserDeletion: build.mutation<void, void>({
            query: () => ({
                url: 'user',
                method: 'DELETE',
            }),
        }),
        confirmUserDeletion: build.mutation<ConfirmUserDeletionResponse, ConfirmUserDeletionInputs>({
            query: ({ token }) => ({
                url: 'user/confirm-deletion',
                method: 'POST',
                body: { token },
            }),
        }),
        restoreUser: build.mutation<RestoreUserResponse, RestoreUserInputs>({
            query: ({ token }) => ({
                url: 'user/restore',
                method: 'POST',
                body: { token },
            }),
        }),
        revokeSessions: build.mutation<void, void>({
            query: () => ({
                url: 'user/revoke-sessions',
                method: 'POST',
            }),
        }),
    }),
    overrideExisting: false,
})
