import { useEffect, useState } from 'react'

const RESEND_INTERVAL_SECONDS = 60

type VerifyTimerProps = {
    onResendCode: () => void
}

export const VerifyTimer = ({ onResendCode }: VerifyTimerProps) => {
    const [secondsLeft, setSecondsLeft] = useState(RESEND_INTERVAL_SECONDS)

    useEffect(() => {
        if (secondsLeft === 0) {
            return
        }

        const timeoutId = setTimeout(() => setSecondsLeft(seconds => seconds - 1), 1000)
        return () => clearTimeout(timeoutId)
    }, [secondsLeft])

    const handleResendCode = () => {
        setSecondsLeft(RESEND_INTERVAL_SECONDS)
        onResendCode()
    }

    return (
        <div className="text-sm text-gray-500">
            {secondsLeft === 0 ? (
                <button type="button" className="cursor-pointer hover:text-gray-600" onClick={handleResendCode}>
                    Отправить код повторно
                </button>
            ) : (
                <span>Новый код через {secondsLeft}</span>
            )}
        </div>
    )
}
