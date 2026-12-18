import { pluralizeRu } from '@/utils/helpers/plural'

export const formatRegistrationDuration = (days: number): string => {
    const safeDays = Math.max(days, 1)

    if (safeDays < 7) {
        return `${safeDays} ${pluralizeRu(safeDays, ['день', 'дня', 'дней'])}`
    }

    if (safeDays < 30) {
        const weeks = Math.floor(safeDays / 7)
        return `${weeks} ${pluralizeRu(weeks, ['неделю', 'недели', 'недель'])}`
    }

    if (safeDays < 365) {
        const months = Math.floor(safeDays / 30)
        return `${months} ${pluralizeRu(months, ['месяц', 'месяца', 'месяцев'])}`
    }

    const years = Math.floor(safeDays / 365)
    return `${years} ${pluralizeRu(years, ['год', 'года', 'лет'])}`
}
