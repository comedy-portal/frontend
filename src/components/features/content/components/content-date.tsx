import { getMonthNameRu } from '@/utils/helpers/dates'

type ContentDateProps = {
    month: number | null
    year: number
}

export const ContentDate = ({ month, year }: ContentDateProps) => {
    return (
        <section className="space-y-2">
            <h2 className="font-semibold">Премьера</h2>
            <p>{month ? `${getMonthNameRu(month)} ${year}` : year}</p>
        </section>
    )
}
