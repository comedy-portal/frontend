'use client'

import { useSettings } from '@/components/providers/settings-provider'
import { EmptyMessage } from '@/components/ui/empty-message'
import { Button } from '@/components/ui/forms/button'
import { useOpenContentSubmit } from '@/utils/hooks/use-open-content-submit'

type SearchEmptyProps = {
    query: string
    isQueryValid: boolean
    isAuth: boolean
}

// A missing query asks for one; a query without results offers to propose the content
export const SearchEmpty = ({ query, isQueryValid, isAuth }: SearchEmptyProps) => {
    const settings = useSettings()
    const openContentSubmit = useOpenContentSubmit(isAuth)

    const { minLength, maxLength } = settings.validation.searchQuery

    if (!isQueryValid) {
        return (
            <EmptyMessage>
                Введите запрос от&nbsp;{minLength} до&nbsp;{maxLength} символов.
            </EmptyMessage>
        )
    }

    return (
        <div className="flex flex-col items-start gap-y-4">
            <EmptyMessage>
                По&nbsp;запросу &laquo;{query}&raquo; ничего не&nbsp;найдено. Если выступления нет в&nbsp;каталоге,
                предложите его.
            </EmptyMessage>
            <Button variant="outline" onClick={openContentSubmit}>
                Предложить контент
            </Button>
        </div>
    )
}
