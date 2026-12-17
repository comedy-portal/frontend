'use client'

import { SignUp } from '@/components/features/auth/sign-up'
import { useDialog } from '@/components/providers/dialog-provider'

type HeaderLoginProps = {
    onOpen?: () => void
}

export const HeaderLogin = ({ onOpen }: HeaderLoginProps) => {
    const dialog = useDialog()

    const handleOpenSignUpDialog = () => {
        dialog.open(<SignUp />)
        onOpen?.()
    }

    return (
        <button
            type="button"
            className="h-10 cursor-pointer rounded-lg bg-white px-4 text-sm font-bold text-gray-950 focus:outline-none lg:h-8"
            onClick={handleOpenSignUpDialog}
        >
            Войти
        </button>
    )
}
