import { ReactNode } from 'react'

import { RandomPick } from '@/components/features/common/random-pick/random-pick'
import { GetRandomContentParams } from '@/redux/services/content/content.types'

type RandomPickDialogProps = {
    params: GetRandomContentParams
    emptyMessage: ReactNode
}

export const RandomPickDialog = ({ params, emptyMessage }: RandomPickDialogProps) => {
    return (
        <div className="w-full space-y-4 sm:w-104">
            <h1 className="text-lg font-semibold">Что посмотреть сегодня?</h1>
            <hr className="border-gray-950" />
            <RandomPick params={params} emptyMessage={emptyMessage} variant="plain" />
        </div>
    )
}
