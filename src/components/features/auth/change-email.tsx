'use client'

import { useFormik } from 'formik'
import * as yup from 'yup'

import { useDialog } from '@/components/providers/dialog-provider'
import { useToast } from '@/components/providers/toast-provider'
import { Button } from '@/components/ui/forms/button'
import { Input } from '@/components/ui/forms/input'
import { messages } from '@/messages'
import { userAPI } from '@/utils/redux/services/user/user.api'
import { ChangeUserEmailInputs } from '@/utils/redux/services/user/user.types'
import { emailSchema } from '@/utils/validation'

const validationSchema = yup.object().shape({
    newEmail: emailSchema,
})

export const ChangeEmail = () => {
    const dialog = useDialog()
    const toast = useToast()

    const [changeUserEmail, { isLoading }] = userAPI.useChangeUserEmailMutation()

    const handleChangeEmail = async (inputs: ChangeUserEmailInputs) => {
        try {
            const response = await changeUserEmail({ newEmail: inputs.newEmail.trim() }).unwrap()

            switch (response.status) {
                case 'OK':
                    toast.success(
                        'Изменение электронной почты',
                        'Проверьте свою почту для подтверждения нового адреса.',
                    )
                    dialog.close()
                    break

                case 'EMAIL_ALREADY_VERIFIED_ERROR':
                    formik.setErrors({ newEmail: 'Почта уже подтверждена' })
                    break

                case 'EMAIL_ALREADY_EXISTS_ERROR':
                    formik.setErrors({ newEmail: 'Вы не можете использовать эту почту' })
                    break

                default:
                    toast.error(messages.COMMON_ERROR, messages.COMMON_ERROR_MESSAGE)
                    break
            }
        } catch (error) {
            console.error('Failed to change the email', error)
            toast.error(messages.COMMON_ERROR, messages.COMMON_ERROR_MESSAGE)
        }
    }

    const formik = useFormik<ChangeUserEmailInputs>({
        initialValues: { newEmail: '' },
        validateOnBlur: false,
        validateOnChange: false,
        validationSchema,
        onSubmit: handleChangeEmail,
    })

    return (
        <form className="sm:w-104" onSubmit={formik.handleSubmit}>
            <h1 className="mb-2 text-center text-lg font-semibold">Изменить электронную почту</h1>
            <p className="m-auto mb-8 text-center text-sm text-gray-500 sm:w-3/4">
                Укажите новый адрес электронной почты, который Вы хотите использовать для входа в систему и получения
                уведомлений.
            </p>

            <div className="mb-4">
                <label htmlFor="change-email" className="mb-2 block text-sm font-semibold text-gray-700">
                    Электронная почта
                </label>
                <Input
                    id="change-email"
                    type="text"
                    inputMode="email"
                    name="newEmail"
                    autoComplete="email"
                    autoFocus
                    value={formik.values.newEmail}
                    disabled={isLoading}
                    error={formik.errors.newEmail}
                    onChange={formik.handleChange}
                />
            </div>

            <Button type="submit" disabled={isLoading} className="mb-4 w-full">
                Продолжить
            </Button>
        </form>
    )
}
