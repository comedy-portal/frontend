'use client'

import { useFormik } from 'formik'

import { Button } from '@/components/ui/forms/button'
import { Input } from '@/components/ui/forms/input'
import { useSaveUsername } from '@/utils/hooks/use-save-username'
import { ChangeUserNameInputs } from '@/utils/redux/services/user/user.types'
import { usernameFormSchema } from '@/utils/validation'

import { SettingsBlockChangeEmail } from './components/settings-block-change-email'
import { SettingsRequestDeleteAccount } from './components/settings-request-delete-account'
import { SettingsRequestPersonalData } from './components/settings-request-personal-data'
import { SettingsRevokeSessions } from './components/settings-revoke-sessions'

type SettingsProps = {
    username: string
}

export const Settings = ({ username }: SettingsProps) => {
    const { saveUsername, isLoading } = useSaveUsername()

    const handleSaveUsername = async (inputs: ChangeUserNameInputs) => {
        const { isSaved, error } = await saveUsername(inputs.username)

        if (isSaved) {
            formik.resetForm({ values: { username: inputs.username.trim() } })
        }

        if (error) {
            formik.setErrors({ username: error })
        }
    }

    const formik = useFormik<ChangeUserNameInputs>({
        initialValues: { username },
        validateOnBlur: false,
        validateOnChange: false,
        validationSchema: usernameFormSchema,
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
