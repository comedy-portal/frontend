import { ReactNode } from 'react'

import { SignUp } from '@/components/features/auth/sign-up'
import { useDialog } from '@/components/providers/dialog-provider'

type SignUpLinkProps = {
    children: ReactNode
}

// A link inside a sentence that offers a guest to sign in
export const SignUpLink = ({ children }: SignUpLinkProps) => {
    const dialog = useDialog()

    const handleOpenSignUpDialog = () => {
        dialog.open(<SignUp />)
    }

    return (
        <button type="button" className="link cursor-pointer" onClick={handleOpenSignUpDialog}>
            {children}
        </button>
    )
}
