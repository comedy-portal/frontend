'use client'

import { ReactNode } from 'react'

import Session from 'supertokens-web-js/recipe/session'

import { useToast } from '@/components/providers/toast-provider'
import { messages } from '@/messages'
import { useOpenContentSubmitDialog } from '@/utils/hooks/use-open-content-submit-dialog'

type ContentSubmitLinkProps = {
    children: ReactNode
}

// A link inside a text. Blog articles are static data without `isAuth`, so the session is checked on the click
export const ContentSubmitLink = ({ children }: ContentSubmitLinkProps) => {
    const openContentSubmitDialog = useOpenContentSubmitDialog()
    const toast = useToast()

    const handleOpenContentSubmitDialog = async () => {
        try {
            openContentSubmitDialog(await Session.doesSessionExist())
        } catch (error) {
            console.error('Failed to check the session', error)
            toast.error(messages.COMMON_ERROR, messages.COMMON_ERROR_MESSAGE)
        }
    }

    return (
        <button type="button" className="link inline cursor-pointer text-left" onClick={handleOpenContentSubmitDialog}>
            {children}
        </button>
    )
}
