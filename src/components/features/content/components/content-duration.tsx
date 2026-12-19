import { formatDuration } from '@/utils/helpers/dates'

type ContentDurationProps = {
    duration: number
}

export const ContentDuration = ({ duration }: ContentDurationProps) => {
    return (
        <section className="space-y-2">
            <h2 className="font-semibold">Продолжительность</h2>
            <p>{formatDuration(duration)}</p>
        </section>
    )
}
