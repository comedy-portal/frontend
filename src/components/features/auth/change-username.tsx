'use client'

import { useFormik } from 'formik'
import * as yup from 'yup'

import { useRouter } from 'next/navigation'

import { useDialog } from '@/components/providers/dialog-provider'
import { useToast } from '@/components/providers/toast-provider'
import { CommonError } from '@/components/ui/common-error'
import { Button } from '@/components/ui/forms/button'
import { Input } from '@/components/ui/forms/input'
import { messages } from '@/messages'
import { userAPI } from '@/utils/redux/services/user/user.api'
import { ChangeUserNameInputs } from '@/utils/redux/services/user/user.types'
import { usernameSchema } from '@/utils/validation'

const validationSchema = yup.object().shape({
    username: usernameSchema,
})

export const ChangeUsername = () => {
    const dialog = useDialog()
    const router = useRouter()
    const toast = useToast()

    const { data, isSuccess, isError } = userAPI.useGetUserDataQuery()
    const [changeUsername, { isLoading }] = userAPI.useChangeUsernameMutation()

    const isDisabled = isLoading || !isSuccess || !data.username

    const handleSaveUsername = async (inputs: ChangeUserNameInputs) => {
        try {
            const response = await changeUsername({ username: inputs.username.trim() }).unwrap()

            switch (response.status) {
                case 'OK':
                    toast.success('Имя пользователя успешно изменено')
                    router.refresh()
                    dialog.close()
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
        initialValues: { username: data?.username ?? '' },
        enableReinitialize: true,
        validateOnBlur: false,
        validateOnChange: false,
        validationSchema,
        onSubmit: handleSaveUsername,
    })

    if (isError) {
        return <CommonError />
    }

    return (
        <form className="sm:w-104" onSubmit={formik.handleSubmit}>
            <h1 className="mb-2 text-center text-lg font-semibold">Выберите имя для профиля</h1>
            <p className="m-auto mb-8 text-center text-sm text-gray-500 sm:w-3/4">
                Мы&nbsp;выдали Вам имя по&nbsp;умолчанию. Измените его на&nbsp;уникальное&nbsp;&mdash; профиль будет
                выглядеть лучше и&nbsp;станет заметнее для других пользователей.
            </p>

            <div className="mb-4">
                <label htmlFor="change-username" className="mb-2 block text-sm font-semibold text-gray-700">
                    Имя пользователя
                </label>
                <Input
                    id="change-username"
                    type="text"
                    name="username"
                    autoFocus
                    value={formik.values.username}
                    disabled={isDisabled}
                    error={formik.errors.username}
                    onChange={formik.handleChange}
                />
            </div>

            <Button type="submit" disabled={isDisabled} className="mb-4 w-full">
                Сохранить
            </Button>
        </form>
    )
}
