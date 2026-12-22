import { pluralizeRu } from '@/utils/helpers/plural'

// Section: Dates

export const getMonthNameRu = (monthNumber: number): string => {
    if (monthNumber < 1 || monthNumber > 12) {
        return ''
    }

    const monthName = new Intl.DateTimeFormat('ru-RU', { month: 'long' }).format(new Date(2025, monthNumber - 1))

    return monthName.charAt(0).toUpperCase() + monthName.slice(1)
}

export const formatDate = (date: string | Date, locale: string = 'ru-RU'): string => {
    const value = typeof date === 'string' ? new Date(date) : date

    if (Number.isNaN(value.getTime())) {
        return ''
    }

    return value.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}

export const getTimeAgo = (date: string): string => {
    const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)
    const days = Math.floor(hours / 24)

    if (days > 0) {
        return `${days} ${pluralizeRu(days, ['день', 'дня', 'дней'])} назад`
    }

    if (hours > 0) {
        return `${hours} ${pluralizeRu(hours, ['час', 'часа', 'часов'])} назад`
    }

    if (minutes > 0) {
        return `${minutes} ${pluralizeRu(minutes, ['минуту', 'минуты', 'минут'])} назад`
    }

    return 'только что'
}

// Section: Durations

// Units without periods and joined by no-break spaces, so «1 ч 25 мин» never wraps
export const formatDuration = (duration: number): string => {
    const hours = Math.floor(duration / 60)
    const minutes = duration % 60

    if (hours > 0) {
        return `${hours}\u00A0ч${minutes > 0 ? `\u00A0${minutes}\u00A0мин` : ''}`
    }

    return `${minutes}\u00A0мин`
}
