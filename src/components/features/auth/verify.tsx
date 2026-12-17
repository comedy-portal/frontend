'use client'

import { useState } from 'react'

import { clearLoginAttemptInfo, consumeCode, resendCode } from 'supertokens-web-js/recipe/passwordless'

import { useRouter } from 'next/navigation'

import { useDialog } from '@/components/providers/dialog-provider'
import { useAppDispatch } from '@/utils/redux/hooks'
import { api } from '@/utils/redux/services/api'

import { ChangeUsername } from './change-username'
import { VerifyForm } from './verify-form'

type VerifyProps = {
    email: string
    onBack: () => void
}

export const Verify = ({ email, onBack }: VerifyProps) => {
    const dialog = useDialog()
    const dispatch = useAppDispatch()
    const router = useRouter()

    const [status, setStatus] = useState<string>()
    const [isLoading, setIsLoading] = useState(false)

    const handleVerifyCode = async (code: string) => {
        setIsLoading(true)

        try {
            const response = await consumeCode({ userInputCode: code })
            setStatus(response.status)

            if (response.status === 'OK') {
                await clearLoginAttemptInfo()
                dispatch(api.util.resetApiState())

                // A new user is asked to pick a name right away
                if (response.createdNewRecipeUser) {
                    dialog.open(<ChangeUsername />)
                } else {
                    dialog.close()
                }

                router.refresh()
            }
        } catch (error) {
            console.error('Failed to verify the code', error)
            const { statusCode, message } = await parseSupertokensError(error)
            setStatus(statusCode === 403 && message === 'USER_DEACTIVATED' ? 'USER_DEACTIVATED' : 'GENERAL_ERROR')
        } finally {
            setIsLoading(false)
        }
    }

    const handleResendCode = async () => {
        setIsLoading(true)

        try {
            const response = await resendCode()
            setStatus(response.status)
        } catch (error) {
            console.error('Failed to resend the code', error)
            setStatus('GENERAL_ERROR')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <VerifyForm
            email={email}
            status={status}
            isLoading={isLoading}
            onSubmit={handleVerifyCode}
            onResendCode={handleResendCode}
            onBack={onBack}
        />
    )
}

// SuperTokens rejects with a fetch Response or with a plain object, depending on the error
const parseSupertokensError = async (error: unknown): Promise<{ statusCode?: number; message?: string }> => {
    try {
        if (error instanceof Response) {
            const data = await error.json()
            return { statusCode: data.statusCode, message: data.message }
        }

        if (typeof error === 'object' && error !== null) {
            const { statusCode, message } = error as { statusCode?: number; message?: string }
            return { statusCode, message }
        }
    } catch (parseError) {
        console.error('Failed to parse the error response', parseError)
    }

    return {}
}
