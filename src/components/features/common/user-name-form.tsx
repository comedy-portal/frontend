import { ChangeEvent, useState } from 'react'

import { useFormik } from 'formik'

import { usePathname, useRouter } from 'next/navigation'

import { useDialog } from '@/components/providers/dialog-provider'
import { useSettings } from '@/components/providers/settings-provider'
import { useToast } from '@/components/providers/toast-provider'
import { Button } from '@/components/ui/forms/button'
import { Input } from '@/components/ui/forms/input'
import { messages } from '@/messages'
import { userAPI } from '@/redux/services/user/user.api'
import { buildUserUrl } from '@/utils/helpers/urls'
import { buildUsernameFromName, isGeneratedUsername } from '@/utils/helpers/users'
import { useSaveUsername } from '@/utils/hooks/use-save-username'
import { buildUserNameFormSchema } from '@/utils/validation'

import { UsernameHint } from './username-hint'

type UserNameFormValues = {
    name: string
    username: string
}

type UserNameFormProps = {
    username: string
    // The dialog came by itself, so it has a button to skip it
    isOffer?: boolean
}

// The dialog of a user without a name: after the registration, once for the owners of generated usernames
// and from their own profile
export const UserNameForm = ({ username, isOffer = false }: UserNameFormProps) => {
    const { saveUsername, isLoading: isSavingUsername } = useSaveUsername()
    const dialog = useDialog()
    const pathname = usePathname()
    const router = useRouter()
    const settings = useSettings()
    const toast = useToast()

    // A generated username follows the name until the user edits it
    const [isUsernameSuggested, setIsUsernameSuggested] = useState(isGeneratedUsername(username))

    const [updateSettings, { isLoading: isSavingName }] = userAPI.useUpdateSettingsMutation()

    const isLoading = isSavingUsername || isSavingName
    const validationSchema = buildUserNameFormSchema(settings.validation)

    const handleSaveName = async (inputs: UserNameFormValues) => {
        const name = inputs.name.trim()
        const nextUsername = inputs.username.trim().toLowerCase()
        const isUsernameChanged = nextUsername !== username.toLowerCase()

        // The username goes first: when it is taken, nothing is saved yet
        if (isUsernameChanged) {
            const { isSaved, error } = await saveUsername(nextUsername)

            if (!isSaved) {
                formik.setErrors({ username: error })
                return
            }
        }

        if (name) {
            try {
                await updateSettings({ name }).unwrap()
            } catch (error) {
                console.error('Failed to save the name', error)
                toast.error(messages.COMMON_ERROR, messages.COMMON_ERROR_MESSAGE)
                return
            }
        }

        dialog.close()

        if (!name && !isUsernameChanged) {
            return
        }

        toast.success('Профиль сохранён')

        // The address of the user's own profile changes with the username
        if (isUsernameChanged && isInside(pathname, buildUserUrl(username))) {
            router.replace(pathname.replace(buildUserUrl(username), buildUserUrl(nextUsername)))
        }

        router.refresh()
    }

    const formik = useFormik<UserNameFormValues>({
        initialValues: { name: '', username },
        validateOnBlur: false,
        validateOnChange: false,
        validationSchema,
        onSubmit: handleSaveName,
    })

    const handleChangeName = (event: ChangeEvent<HTMLInputElement>) => {
        const name = event.target.value

        void formik.setValues({
            name,
            username: isUsernameSuggested
                ? (buildUsernameFromName(name, settings.validation.username) ?? username)
                : formik.values.username,
        })
    }

    const handleChangeUsername = (event: ChangeEvent<HTMLInputElement>) => {
        setIsUsernameSuggested(false)
        formik.handleChange(event)
    }

    return (
        <form className="sm:w-104" onSubmit={formik.handleSubmit}>
            <h1 className="mb-2 text-center text-lg font-semibold">Как Вас зовут?</h1>
            <p className="mb-8 text-center text-sm text-gray-500">
                Имя увидят другие пользователи в&nbsp;Вашем профиле и&nbsp;рядом с&nbsp;рецензиями. Подойдёт настоящее
                или&nbsp;придуманное.
            </p>

            <div className="mb-6 flex flex-col gap-y-6">
                <div className="flex flex-col gap-y-2">
                    <label htmlFor="user-name-form-name" className="text-sm font-semibold text-gray-700">
                        Имя
                    </label>
                    <Input
                        id="user-name-form-name"
                        name="name"
                        autoComplete="name"
                        autoFocus
                        placeholder="Например, Саша Петров"
                        value={formik.values.name}
                        disabled={isLoading}
                        error={formik.errors.name}
                        onChange={handleChangeName}
                    />
                </div>

                <div className="flex flex-col gap-y-2">
                    <label htmlFor="user-name-form-username" className="text-sm font-semibold text-gray-700">
                        Ник
                    </label>
                    <Input
                        id="user-name-form-username"
                        name="username"
                        autoComplete="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        value={formik.values.username}
                        disabled={isLoading}
                        error={formik.errors.username}
                        onChange={handleChangeUsername}
                    />
                    <UsernameHint username={formik.values.username} />
                </div>
            </div>

            <Button type="submit" isLoading={isLoading} className="w-full">
                Сохранить
            </Button>

            {isOffer ? (
                <button
                    type="button"
                    className="touch-area relative mx-auto mt-4 block cursor-pointer text-sm text-gray-500 hover:text-gray-950"
                    onClick={dialog.close}
                >
                    Пропустить
                </button>
            ) : null}
        </form>
    )
}

const isInside = (pathname: string, url: string): boolean => {
    return pathname === url || pathname.startsWith(`${url}/`)
}
