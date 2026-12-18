import { useFormik } from 'formik'

import { useRouter } from 'next/navigation'

import { useDialog } from '@/components/providers/dialog-provider'
import { useSettings } from '@/components/providers/settings-provider'
import { useToast } from '@/components/providers/toast-provider'
import { CommonError } from '@/components/ui/common-error'
import { Button } from '@/components/ui/forms/button'
import { Input } from '@/components/ui/forms/input'
import { Skeleton } from '@/components/ui/skeleton'
import { useSaveUsername } from '@/utils/hooks/use-save-username'
import { userAPI } from '@/utils/redux/services/user/user.api'
import { ChangeUserNameInputs } from '@/utils/redux/services/user/user.types'
import { buildUsernameFormSchema } from '@/utils/validation'

export const ChangeUsername = () => {
    const dialog = useDialog()
    const router = useRouter()
    const settings = useSettings()
    const toast = useToast()
    const { data, isSuccess, isError } = userAPI.useGetUserDataQuery()
    const { saveUsername, isLoading } = useSaveUsername()

    const isDisabled = isLoading || !isSuccess || !data.username
    const validationSchema = buildUsernameFormSchema(settings.validation.username)

    const handleSaveUsername = async (inputs: ChangeUserNameInputs) => {
        const { isSaved, error } = await saveUsername(inputs.username)

        if (isSaved) {
            toast.success('Имя пользователя успешно изменено')
            router.refresh()
            dialog.close()
        }

        if (error) {
            formik.setErrors({ username: error })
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
                {isSuccess ? (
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
                ) : (
                    <Skeleton className="h-10 rounded-lg bg-gray-100" />
                )}
            </div>

            <Button type="submit" disabled={isDisabled} className="mb-4 w-full">
                Сохранить
            </Button>
        </form>
    )
}
