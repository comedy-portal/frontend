import { CurrentUser, SocialLinks } from '@/utils/types/user'

export type GetUserDataResponse = CurrentUser

export type ChangeUserNameInputs = {
    username: string
}

export type ChangeUserNameInputsResponse = {
    status: 'OK' | 'USERNAME_ALREADY_EXISTS_ERROR'
}

// A field that is not sent stays as it is; an empty name or "about" clears it
export type UpdateSettingsInputs = {
    name?: string
    about?: string
    social?: SocialLinks
    isNewsletterSubscribed?: boolean
}

export type ChangeUserEmailInputs = {
    newEmail: string
}

export type ConfirmUserDeletionInputs = {
    token: string
}

export type RestoreUserInputs = {
    token: string
}

export type ChangeUserEmailResponse = {
    status: 'OK' | 'EMAIL_ALREADY_VERIFIED_ERROR' | 'EMAIL_ALREADY_EXISTS_ERROR'
}

export type ConfirmUserDeletionResponse = {
    status: 'OK' | 'INVALID_TOKEN_ERROR'
}

export type RestoreUserResponse = {
    status: 'OK' | 'INVALID_TOKEN_ERROR'
}
