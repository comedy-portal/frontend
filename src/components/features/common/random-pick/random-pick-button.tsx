'use client'

import { DicesIcon } from 'lucide-react'

import { RandomPickDialog } from '@/components/features/dialogs/random-pick/random-pick-dialog'
import { useDialog } from '@/components/providers/dialog-provider'
import { GetRandomContentParams } from '@/utils/redux/services/content/content.types'

type RandomPickButtonProps = {
    params: GetRandomContentParams
    emptyText: string
}

// A control of a list: opens random content chosen with the given params
export const RandomPickButton = ({ params, emptyText }: RandomPickButtonProps) => {
    const dialog = useDialog()

    const handleOpenRandomPickDialog = () => {
        dialog.open(<RandomPickDialog params={params} emptyText={emptyText} />)
    }

    return (
        <button
            type="button"
            aria-label="Случайный выбор"
            className="touch-area relative flex cursor-pointer items-center gap-x-1.5 text-gray-700 hover:text-gray-950"
            onClick={handleOpenRandomPickDialog}
        >
            <DicesIcon aria-hidden />
            <span className="hidden sm:inline">Случайный выбор</span>
        </button>
    )
}
