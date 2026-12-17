'use client'

import { useFormik } from 'formik'
import * as yup from 'yup'

import { useRouter } from 'next/navigation'

import { useToast } from '@/components/providers/toast-provider'
import { Button } from '@/components/ui/forms/button'
import { Input } from '@/components/ui/forms/input'
import { messages } from '@/messages'
import { userAPI } from '@/utils/redux/services/user/user.api'
import { ChangeUserNameInputs } from '@/utils/redux/services/user/user.types'
import { usernameSchema } from '@/utils/validation'

import { SettingsBlockChangeEmail } from './components/settings-block-change-email'
import { SettingsRequestDeleteAccount } from './components/settings-request-delete-account'
import { SettingsRequestPersonalData } from './components/settings-request-personal-data'
import { SettingsRevokeSessions } from './components/settings-revoke-sessions'

const validationSchema = yup.object().shape({
    username: usernameSchema,
})

type SettingsProps = {
    username: string
}

export const Settings = ({ username }: SettingsProps) => {
    const router = useRouter()
    const toast = useToast()

    const [changeUsername, { isLoading }] = userAPI.useChangeUsernameMutation()

    const handleSaveUsername = async (inputs: ChangeUserNameInputs) => {
        const trimmedInputs = { username: inputs.username.trim() }

        try {
            const response = await changeUsername(trimmedInputs).unwrap()

            switch (response.status) {
                case 'OK':
                    formik.resetForm({ values: trimmedInputs })
                    router.refresh()
                    toast.success('Имя пользователя успешно изменено')
                    break

                case 'USERNAME_ALREADY_EXISTS_ERROR':
                    formik.setErrors({ username: 'Это имя пользователя уже занято' })
                    break

                default:
                    toast.error(messages.COMMON_ERROR, messages.COMMON_ERROR_MESSAGE)
                    break
            }
        } catch (error) {
            console.error('Failed to change the username', error)
            toast.error(messages.COMMON_ERROR, messages.COMMON_ERROR_MESSAGE)
        }
    }

    const formik = useFormik<ChangeUserNameInputs>({
        initialValues: { username },
        validateOnBlur: false,
        validateOnChange: false,
        validationSchema,
        onSubmit: handleSaveUsername,
    })

    return (
        <div className="flex flex-col gap-y-8">
            <form className="flex flex-col gap-y-8 sm:w-1/2" onSubmit={formik.handleSubmit}>
                <div className="flex flex-col gap-y-2">
                    <label htmlFor="settings-username" className="text-sm font-semibold text-gray-700">
                        Имя пользователя
                    </label>
                    <Input
                        id="settings-username"
                        name="username"
                        autoFocus
                        value={formik.values.username}
                        disabled={isLoading}
                        error={formik.errors.username}
                        onChange={formik.handleChange}
                    />
                </div>

                <div className="flex gap-x-2">
                    <Button type="submit" disabled={isLoading || !formik.dirty} className="w-full sm:w-auto">
                        Сохранить настройки
                    </Button>
                </div>
            </form>

            <div>
                <SettingsBlockChangeEmail />
                <SettingsRequestPersonalData />
                <SettingsRevokeSessions />
                <SettingsRequestDeleteAccount />
            </div>
        </div>
    )
}
