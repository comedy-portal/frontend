import { ReactNode } from 'react'

import Session from 'supertokens-web-js/recipe/session'

import { useRouter } from 'next/navigation'

import { useToast } from '@/components/providers/toast-provider'
import { messages } from '@/messages'

type HeaderSignoutButtonProps = {
    children: ReactNode
    className: string
    onSignOut: () => void
}

// Shared by the desktop menu and the mobile menu, which only differ in markup
export const HeaderSignoutButton = ({ children, className, onSignOut }: HeaderSignoutButtonProps) => {
    const router = useRouter()
    const toast = useToast()

    const handleSignOut = async () => {
        try {
            await Session.signOut()
            onSignOut()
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
