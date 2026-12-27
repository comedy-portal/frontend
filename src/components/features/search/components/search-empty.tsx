'use client'

import { useSettings } from '@/components/providers/settings-provider'
import { EmptyMessage } from '@/components/ui/empty-message'
import { useOpenContentSubmitDialog } from '@/utils/hooks/use-open-content-submit-dialog'

type SearchEmptyProps = {
    query: string
    isQueryValid: boolean
    isAuth: boolean
}

// A missing query asks for one; a query without results offers to propose the content
export const SearchEmpty = ({ query, isQueryValid, isAuth }: SearchEmptyProps) => {
    const openContentSubmitDialog = useOpenContentSubmitDialog()
    const settings = useSettings()

    const { minLength, maxLength } = settings.validation.searchQuery

    if (!isQueryValid) {
        return (
            <EmptyMessage>
                Что будем искать?
                <br />
                Введите запрос от&nbsp;{minLength} до&nbsp;{maxLength} символов.
            </EmptyMessage>
        )
    }

    return (
        <EmptyMessage>
            По&nbsp;запросу &laquo;{query}&raquo; ничего не&nbsp;найдено.
            <br />
            Измените запрос или{' '}
            <button type="button" className="link cursor-pointer" onClick={() => openContentSubmitDialog(isAuth)}>
                предложите контент
            </button>
            , которого не&nbsp;хватает.
        </EmptyMessage>
    )
}
