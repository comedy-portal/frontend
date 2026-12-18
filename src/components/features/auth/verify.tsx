import { useState } from 'react'

import { clearLoginAttemptInfo, consumeCode, resendCode } from 'supertokens-web-js/recipe/passwordless'

import { useRouter } from 'next/navigation'

import { useDialog } from '@/components/providers/dialog-provider'
import { resetSessionState } from '@/utils/redux/features/session-actions'
import { useAppDispatch } from '@/utils/redux/hooks'
import { api } from '@/utils/redux/services/api'
import { ApiErrorResponse } from '@/utils/types/common'

import { ChangeUsername } from './change-username'
import { VerifyForm } from './verify-form'

type VerifyProps = {
    email: string
    onBack: () => void
}

export const Verify = ({ email, onBack }: VerifyProps) => {
    const dialog = useDialog()
    const router = useRouter()

    const [status, setStatus] = useState<string>()
    const [isLoading, setIsLoading] = useState(false)

    const dispatch = useAppDispatch()

    const handleVerifyCode = async (code: string) => {
        setIsLoading(true)

        try {
            const response = await consumeCode({ userInputCode: code })
            setStatus(response.status)

            if (response.status === 'OK') {
                await clearLoginAttemptInfo()
                dispatch(resetSessionState())
                dispatch(api.util.resetApiState())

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

const parseSupertokensError = async (error: unknown): Promise<Partial<ApiErrorResponse>> => {
    try {
        if (error instanceof Response) {
            const data: Partial<ApiErrorResponse> = await error.json()
            return { statusCode: data.statusCode, message: data.message }
        }

        if (typeof error === 'object' && error !== null) {
            const { statusCode, message } = error as Partial<ApiErrorResponse>
            return { statusCode, message }
        }
    } catch (parseError) {
        console.error('Failed to parse the error response', parseError)
    }

    return {}
}
