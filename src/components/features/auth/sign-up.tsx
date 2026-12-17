'use client'

import { useState } from 'react'

import { createCode } from 'supertokens-web-js/recipe/passwordless'

import { SignUpForm } from './sign-up-form'
import { Verify } from './verify'

export const SignUp = () => {
    const [email, setEmail] = useState('')
    const [status, setStatus] = useState<string>()
    const [isLoading, setIsLoading] = useState(false)

    const handleSendCode = async (nextEmail: string) => {
        setIsLoading(true)

        try {
            const response = await createCode({ email: nextEmail })
            setEmail(nextEmail)
            setStatus(response.status)
        } catch (error) {
            console.error('Failed to send the sign-in code', error)
            setStatus('GENERAL_ERROR')
        } finally {
            setIsLoading(false)
        }
    }

    const handleChangeEmail = () => {
        setStatus(undefined)
    }

    if (status === 'OK') {
        return <Verify email={email} onBack={handleChangeEmail} />
    }

    return <SignUpForm status={status} isLoading={isLoading} onSubmit={handleSendCode} />
}
