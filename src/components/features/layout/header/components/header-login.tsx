import classNames from 'classnames'

import { SignUp } from '@/components/features/auth/sign-up'
import { useDialog } from '@/components/providers/dialog-provider'

type HeaderLoginProps = {
    className?: string
    onOpen?: () => void
}

export const HeaderLogin = ({ className, onOpen }: HeaderLoginProps) => {
    const dialog = useDialog()

    const handleOpenSignUpDialog = () => {
        dialog.open(<SignUp />)
        onOpen?.()
    }

    return (
        <button
            type="button"
            className={classNames(
                'h-9 cursor-pointer rounded-lg bg-white px-4 text-sm font-semibold text-gray-950 transition-colors hover:bg-gray-200',
                className,
            )}
            onClick={handleOpenSignUpDialog}
        >
            Войти
        </button>
    )
}
