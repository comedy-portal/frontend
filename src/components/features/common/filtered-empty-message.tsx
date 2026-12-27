import { EmptyMessage } from '@/components/ui/empty-message'

type FilteredEmptyMessageProps = {
    onReset: () => void
}

// The list itself may have items, only the chosen filters hide them
export const FilteredEmptyMessage = ({ onReset }: FilteredEmptyMessageProps) => {
    return (
        <EmptyMessage>
            По&nbsp;этим фильтрам ничего не&nbsp;нашлось.
            <br />
            Измените их&nbsp;или{' '}
            <button type="button" className="link cursor-pointer" onClick={onReset}>
                сбросьте все фильтры
            </button>
            .
        </EmptyMessage>
    )
}
