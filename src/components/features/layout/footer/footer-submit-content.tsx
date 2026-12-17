'use client'

import { useRouter } from 'next/navigation'

import { SignUp } from '@/components/features/auth/sign-up'
import { useDialog } from '@/components/providers/dialog-provider'

type FooterSubmitContentProps = {
    isAuth: boolean
}

export const FooterSubmitContent = ({ isAuth }: FooterSubmitContentProps) => {
    const dialog = useDialog()
    const router = useRouter()

    const handleOpenContentSubmitDialog = () => {
        if (!isAuth) {
            dialog.open(<SignUp />)
            return
        }

        router.push('/content/submit')
    }

    return (
        <button
            type="button"
            className="cursor-pointer text-sm hover:text-white"
            onClick={handleOpenContentSubmitDialog}
        >
            Предложить контент
        </button>
    )
}
