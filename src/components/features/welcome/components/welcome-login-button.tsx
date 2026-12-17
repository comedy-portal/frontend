'use client'

import Link from 'next/link'

import { SignUp } from '@/components/features/auth/sign-up'
import { useDialog } from '@/components/providers/dialog-provider'

type WelcomeLoginButtonProps = {
    caption: string
    href: string
    isAuth: boolean
}

// A link for a signed-in user, the sign-in dialog for everyone else
export const WelcomeLoginButton = ({ caption, href, isAuth }: WelcomeLoginButtonProps) => {
    const dialog = useDialog()

    const handleOpenSignUpDialog = () => {
        dialog.open(<SignUp />)
    }

    if (isAuth) {
        return (
            <Link href={href} className="link">
                {caption}
            </Link>
        )
    }

    return (
        <button type="button" className="link cursor-pointer hover:outline-none" onClick={handleOpenSignUpDialog}>
            {caption}
        </button>
    )
}
