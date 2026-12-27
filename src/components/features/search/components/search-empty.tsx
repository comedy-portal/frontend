'use client'

import { useSettings } from '@/components/providers/settings-provider'
import { EmptyMessage } from '@/components/ui/empty-message'
import { Button } from '@/components/ui/forms/button'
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
        <div className="flex flex-col items-start gap-y-4">
            <EmptyMessage>
                По&nbsp;запросу &laquo;{query}&raquo; ничего не&nbsp;найдено.
                <br />
                Измените запрос или предложите выступление, которого не&nbsp;хватает.
            </EmptyMessage>
            <Button variant="outline" onClick={() => openContentSubmitDialog(isAuth)}>
                Предложить контент
            </Button>
        </div>
    )
}
