import { pluralizeRu } from '@/utils/helpers/plural'

// Section: Dates

// 3 -> "Март"
export const getMonthNameRu = (monthNumber: number): string => {
    if (monthNumber < 1 || monthNumber > 12) {
        return ''
    }

    const monthName = new Intl.DateTimeFormat('ru-RU', { month: 'long' }).format(new Date(2025, monthNumber - 1))

    return monthName.charAt(0).toUpperCase() + monthName.slice(1)
}

// "5 марта 2025 г.". In UTC, so a date without time (a birthday, an article date) is the same day
// on the server and in every visitor's time zone, and the server HTML matches the browser render
export const formatDate = (date: string | Date, locale: string = 'ru-RU'): string => {
    const value = typeof date === 'string' ? new Date(date) : date

    if (Number.isNaN(value.getTime())) {
        return ''
    }

    return value.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}

export const getTimeAgo = (date: Date): string => {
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

// 95 minutes -> "1 ч 35 мин."
export const formatDuration = (duration: number): string => {
    const hours = Math.floor(duration / 60)
    const minutes = duration % 60

    if (hours > 0) {
        return `${hours} ч${minutes > 0 ? ` ${minutes} мин.` : ''}`
    }

    return `${minutes} мин.`
}
