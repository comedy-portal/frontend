import { ReactNode } from 'react'

import { Button } from '@/components/ui/forms/button'

type FilterDialogProps = {
    children: ReactNode
    onApply: () => void
    onReset: () => void
}

export const FilterDialog = ({ children, onApply, onReset }: FilterDialogProps) => {
    return (
        <div className="w-full space-y-4 sm:w-104">
            <h1 className="text-lg font-semibold">Фильтр</h1>
            <hr className="border-gray-950" />

            <div className="space-y-8">
                <div className="space-y-4">{children}</div>

                <div className="space-x-2">
                    <Button onClick={onApply}>Применить</Button>
                    <Button variant="outline" onClick={onReset}>
                        Сбросить
                    </Button>
                </div>
            </div>
        </div>
    )
}
