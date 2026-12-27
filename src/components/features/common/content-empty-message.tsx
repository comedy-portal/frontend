import { ReactNode } from 'react'

import { EmptyMessage } from '@/components/ui/empty-message'
import { useOpenContentSubmitDialog } from '@/utils/hooks/use-open-content-submit-dialog'

type ContentEmptyMessageProps = {
    children: ReactNode
    hint?: string
    linkDetails?: string
    isAuth: boolean
}

// The catalog has nothing here yet, so the visitor can propose what is missing
export const ContentEmptyMessage = ({
    children,
    hint = 'Если знаете выступление, которое можно сюда добавить,',
    linkDetails = '',
    isAuth,
}: ContentEmptyMessageProps) => {
    const openContentSubmitDialog = useOpenContentSubmitDialog()

    return (
        <EmptyMessage>
            {children}
            <br />
            {hint}{' '}
            <button type="button" className="link cursor-pointer" onClick={() => openContentSubmitDialog(isAuth)}>
                пришлите ссылку
            </button>
            {linkDetails}.
        </EmptyMessage>
    )
}
