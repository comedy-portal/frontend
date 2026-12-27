import { ReactNode } from 'react'

import { EmptyMessage } from '@/components/ui/empty-message'
import { useOpenContentSubmitDialog } from '@/utils/hooks/use-open-content-submit-dialog'

type ContentEmptyMessageProps = {
    children: ReactNode
    isAuth: boolean
}

// The catalog has nothing here yet, so the visitor can propose what is missing
export const ContentEmptyMessage = ({ children, isAuth }: ContentEmptyMessageProps) => {
    const openContentSubmitDialog = useOpenContentSubmitDialog()

    return (
        <EmptyMessage>
            {children}
            <br />
            Если знаете выступление, которое можно сюда добавить,{' '}
            <button type="button" className="link cursor-pointer" onClick={() => openContentSubmitDialog(isAuth)}>
                пришлите ссылку
            </button>
            .
        </EmptyMessage>
    )
}
