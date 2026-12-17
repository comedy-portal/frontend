'use client'

import { ReactNode } from 'react'

import { useRouter } from 'next/navigation'

import { Button } from '@/components/ui/forms/button'

type TokenActionResultProps = {
    pendingMessage: string
    message: ReactNode
    isPending: boolean
    isDisabled?: boolean
}

// The result screen of a link from an email (account deletion, restore, email verification)
export const TokenActionResult = ({ pendingMessage, message, isPending, isDisabled }: TokenActionResultProps) => {
    const router = useRouter()

    const handleGoHome = () => {
        router.replace('/')
    }

    if (isPending) {
        return <p className="text-center text-sm">{pendingMessage}</p>
    }

    return (
        <div className="space-y-4">
            {message ? <p className="text-center text-sm">{message}</p> : null}

            <Button variant="outline" disabled={isDisabled} className="w-full" onClick={handleGoHome}>
                На главную
            </Button>
        </div>
    )
}
