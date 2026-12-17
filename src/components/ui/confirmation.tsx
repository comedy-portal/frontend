'use client'

import { useState } from 'react'

import { useDialog } from '@/components/providers/dialog-provider'
import { Button } from '@/components/ui/forms/button'
import { Keys } from '@/utils/enums/common'
import { useKeypress } from '@/utils/hooks/use-keypress'

type ConfirmationProps = {
    title: string
    message: string
    intent?: 'default' | 'danger'
    onConfirm: () => void | Promise<void>
}

export const Confirmation = ({ title, message, intent = 'default', onConfirm }: ConfirmationProps) => {
    const dialog = useDialog()

    const [isConfirming, setIsConfirming] = useState(false)

    // Enter and a click (or a double click) must not run the action twice
    const handleConfirm = async () => {
        if (isConfirming) {
            return
        }

        setIsConfirming(true)

        try {
            await onConfirm()
        } finally {
            setIsConfirming(false)
        }
    }

    useKeypress(Keys.ENTER, handleConfirm)

    return (
        <div className="w-full sm:w-104">
            <div className="mb-8 flex flex-col gap-y-4">
                <h1 className="text-lg font-semibold">{title}</h1>
                <hr className="border-gray-400" />
                <p>{message}</p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
                <Button intent={intent} disabled={isConfirming} onClick={handleConfirm}>
                    Да, подтверждаю
                </Button>

                <Button variant="outline" intent={intent} onClick={dialog.close}>
                    Отмена
                </Button>
            </div>
        </div>
    )
}
