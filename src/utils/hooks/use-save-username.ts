import { useToast } from '@/components/providers/toast-provider'
import { messages } from '@/messages'
import { userAPI } from '@/utils/redux/services/user/user.api'

type SaveUsernameResult = {
    isSaved: boolean
    error?: string
}

// Shared by the username dialog after sign-up and the settings page; the caller shows `error` under its field
// and the success, as the settings page saves the username together with the rest of the profile
export const useSaveUsername = () => {
    const toast = useToast()

    const [changeUsername, { isLoading }] = userAPI.useChangeUsernameMutation()

    const saveUsername = async (username: string): Promise<SaveUsernameResult> => {
        try {
            const response = await changeUsername({ username: username.trim() }).unwrap()

            if (response.status === 'OK') {
                return { isSaved: true }
            }

            if (response.status === 'USERNAME_ALREADY_EXISTS_ERROR') {
                return { isSaved: false, error: 'Это имя пользователя уже занято' }
            }

            toast.error(messages.COMMON_ERROR, messages.COMMON_ERROR_MESSAGE)
        } catch (error) {
            console.error('Failed to change the username', error)
            toast.error(messages.COMMON_ERROR, messages.COMMON_ERROR_MESSAGE)
        }

        return { isSaved: false }
    }

    return { saveUsername, isLoading }
}
