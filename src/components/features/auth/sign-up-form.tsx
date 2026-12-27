import { FormEvent, useState } from 'react'

import * as yup from 'yup'

import Link from 'next/link'

import { Button } from '@/components/ui/forms/button'
import { Input } from '@/components/ui/forms/input'
import { messages } from '@/messages'
import { emailSchema } from '@/utils/validation'

type SignUpFormProps = {
    status?: string
    isLoading: boolean
    onSubmit: (email: string) => void
}

export const SignUpForm = ({ status, isLoading, onSubmit }: SignUpFormProps) => {
    const [email, setEmail] = useState('')
    const [emailError, setEmailError] = useState<string>()

    const handleSendEmail = async (event: FormEvent) => {
        event.preventDefault()

        try {
            const validEmail = await emailSchema.validate(email)
            setEmailError(undefined)
            onSubmit(validEmail)
        } catch (error) {
            if (error instanceof yup.ValidationError) {
                setEmailError(error.message)
                return
            }

            console.error('Failed to validate the email', error)
        }
    }

    return (
        <form className="sm:w-104" onSubmit={handleSendEmail}>
            <h1 className="mb-2 text-center text-lg font-semibold">Войти</h1>
            <p className="m-auto mb-8 text-center text-sm text-gray-500 sm:w-3/4">
                Для этого укажите только электронную почту, мы отправим на&nbsp;неё данные для входа
            </p>

            {status && status !== 'OK' ? (
                <div className="mb-4 rounded-lg border border-red-100 bg-red-50 p-4 text-center text-sm text-red-500">
                    {messages.COMMON_ERROR_MESSAGE}
                </div>
            ) : null}

            <div className="mb-4">
                <label htmlFor="sign-up-email" className="mb-2 block text-sm font-semibold text-gray-700">
                    Электронная почта
                </label>
                <Input
                    id="sign-up-email"
                    type="text"
                    inputMode="email"
                    name="email"
                    autoComplete="email"
                    autoFocus
                    value={email}
                    disabled={isLoading}
                    error={emailError}
                    onChange={event => setEmail(event.target.value)}
                />
            </div>

            <Button type="submit" isLoading={isLoading} className="mb-4 w-full">
                Продолжить
            </Button>

            <p className="m-auto text-center text-xs text-gray-400 sm:w-3/4">
                Нажимая кнопку «Продолжить», подтверждаю ознакомление с{' '}
                <Link href="/legal/privacy-policy" className="text-blue-500" target="_blank">
                    Политикой конфиденциальности
                </Link>{' '}
                и{' '}
                <Link href="/legal/terms-of-use" className="text-blue-500" target="_blank">
                    Пользовательским соглашением
                </Link>
            </p>
        </form>
    )
}
