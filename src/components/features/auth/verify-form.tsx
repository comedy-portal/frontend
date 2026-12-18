import { ClipboardEvent, FormEvent, KeyboardEvent, useRef, useState } from 'react'

import classNames from 'classnames'
import { ArrowLeftIcon } from 'lucide-react'

import { Button } from '@/components/ui/forms/button'

import { VerifyTimer } from './verify-timer'

const CODE_LENGTH = 6
const CODE_REGEX = /^\d{6}$/

// prettier-ignore
const STATUS_MESSAGES: Record<string, string> = {
    EXPIRED_USER_INPUT_CODE_ERROR: 'Код подтверждения устарел',
    INCORRECT_USER_INPUT_CODE_ERROR: 'Неверный код подтверждения',
    RESTART_FLOW_ERROR: 'Ошибка подтверждения. Пожалуйста, попробуйте снова.',
    SIGN_IN_UP_NOT_ALLOWED: 'Ошибка подтверждения. Пожалуйста, попробуйте снова.',
    USER_DEACTIVATED: 'Ваш аккаунт находится в процессе удаления. Мы отправили на Вашу почту письмо с инструкциями, как восстановить аккаунт, если Вы передумали. Пожалуйста, следуйте указаниям в письме для восстановления доступа.',
    GENERAL_ERROR: 'Произошла ошибка. Пожалуйста, попробуйте еще раз.',
}

type VerifyFormProps = {
    email: string
    status?: string
    isLoading: boolean
    onSubmit: (code: string) => void
    onResendCode: () => void
    onBack: () => void
}

export const VerifyForm = ({ email, status, isLoading, onSubmit, onResendCode, onBack }: VerifyFormProps) => {
    const inputsRef = useRef<(HTMLInputElement | null)[]>([])

    const [digits, setDigits] = useState<string[]>(Array(CODE_LENGTH).fill(''))
    const [codeError, setCodeError] = useState<string>()

    const registerInput = (index: number) => (element: HTMLInputElement | null) => {
        inputsRef.current[index] = element
    }

    const focusInput = (index: number) => {
        inputsRef.current[index]?.focus()
    }

    const handleChangeDigit = (index: number, value: string) => {
        if (!/^\d?$/.test(value)) {
            return
        }

        setDigits(currentDigits => currentDigits.map((digit, digitIndex) => (digitIndex === index ? value : digit)))

        if (value && index < CODE_LENGTH - 1) {
            focusInput(index + 1)
        }
    }

    const handlePasteCode = (event: ClipboardEvent<HTMLDivElement>) => {
        event.preventDefault()

        const pasted = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, CODE_LENGTH)

        if (!pasted) {
            return
        }

        setDigits(Array.from({ length: CODE_LENGTH }, (_, index) => pasted[index] ?? ''))
        focusInput(Math.min(pasted.length, CODE_LENGTH - 1))
    }

    const handleFocusPreviousDigit = (event: KeyboardEvent<HTMLInputElement>, index: number) => {
        if (event.key === 'Backspace' && !digits[index] && index > 0) {
            focusInput(index - 1)
        }
    }

    const handleConfirmCode = (event: FormEvent) => {
        event.preventDefault()

        const code = digits.join('')

        if (!CODE_REGEX.test(code)) {
            setCodeError('Введите корректный код подтверждения')
            return
        }

        setCodeError(undefined)
        onSubmit(code)
    }

    return (
        <form className="sm:w-96" onSubmit={handleConfirmCode}>
            <h1 className="mb-2 text-center text-lg font-semibold">Код подтверждения</h1>
            <p className="m-auto mb-8 text-center text-sm text-gray-500 sm:w-5/6">
                Мы отправили письмо с кодом подтверждения на <strong>{email}</strong>
            </p>

            {status && status !== 'OK' ? (
                <div className="mb-4 rounded-lg border border-red-100 bg-red-50 p-4 text-center text-sm text-red-500">
                    {STATUS_MESSAGES[status] ?? STATUS_MESSAGES.GENERAL_ERROR}
                </div>
            ) : null}

            <div className="mb-4">
                <div className="mb-2 flex items-center justify-between">
                    <div className="text-sm font-semibold text-gray-700">Код</div>
                    <VerifyTimer onResendCode={onResendCode} />
                </div>

                <div className="flex items-center justify-between sm:gap-x-2" onPasteCapture={handlePasteCode}>
                    {digits.map((digit, index) => (
                        <input
                            key={`verify-code-digit-${index}`}
                            ref={registerInput(index)}
                            type="text"
                            inputMode="numeric"
                            autoComplete={index === 0 ? 'one-time-code' : 'off'}
                            aria-label={`Цифра ${index + 1} из ${CODE_LENGTH}`}
                            maxLength={1}
                            value={digit}
                            disabled={isLoading}
                            className={classNames(
                                'size-10 rounded-lg border text-center text-lg focus:ring-2 focus:ring-blue-500 focus:outline-none disabled:cursor-no-drop disabled:opacity-30 sm:size-12',
                                codeError
                                    ? 'border-red-500'
                                    : 'border-gray-300 hover:border-gray-400 focus:border-gray-400',
                            )}
                            onChange={event => handleChangeDigit(index, event.target.value)}
                            onKeyDown={event => handleFocusPreviousDigit(event, index)}
                        />
                    ))}
                </div>
                {codeError ? <p className="mt-1 text-xs text-red-500">{codeError}</p> : null}
            </div>

            <Button type="submit" isLoading={isLoading} className="mb-6 w-full">
                Подтвердить
            </Button>

            <button
                type="button"
                className="flex w-full cursor-pointer items-center justify-center gap-x-1 text-sm text-gray-500 hover:text-gray-600"
                onClick={onBack}
            >
                <ArrowLeftIcon size={16} />
                Изменить email
            </button>
        </form>
    )
}
