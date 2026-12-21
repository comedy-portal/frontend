import { ReactNode } from 'react'

import Session from 'supertokens-web-js/recipe/session'

import { useRouter } from 'next/navigation'

import { useToast } from '@/components/providers/toast-provider'
import { messages } from '@/messages'

type HeaderSignoutButtonProps = {
    children: ReactNode
    className: string
    onClose: () => void
}

export const HeaderSignoutButton = ({ children, className, onClose }: HeaderSignoutButtonProps) => {
    const router = useRouter()
    const toast = useToast()

    const handleSignOut = async () => {
        // The menu closes first: a second click cannot repeat the request, and the error toast is not under the mobile menu
        onClose()

        try {
            await Session.signOut()
            router.push('/')
            router.refresh()
        } catch (error) {
            console.error('Failed to sign out', error)
            toast.error(messages.COMMON_ERROR, messages.COMMON_ERROR_MESSAGE)
        }
    }

    return (
        <button type="button" className={className} onClick={handleSignOut}>
            {children}
        </button>
    )
}
