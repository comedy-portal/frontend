import { MAX_RATING, MIN_RATING } from '@/utils/constants'
import { ContentType } from '@/utils/enums/common'
import { isContentType } from '@/utils/validation'

// URL search params are untrusted input: every parser falls back to the default value

export const parseEnumValue = <T extends string>(
    value: string | null,
    values: Record<string, T>,
    defaultValue: T,
): T => {
    const allowedValues: string[] = Object.values(values)

    if (value === null || !allowedValues.includes(value)) {
        return defaultValue
    }

    return value as T
}

export const parseBoolean = (value: string | null, defaultValue: boolean): boolean => {
    if (value === null) {
        return defaultValue
    }

    return value === 'true'
}

export const parseRating = (value: string | null, defaultValue: number): number => {
    if (value === null) {
        return defaultValue
    }

    const num = Number(value)

    if (isNaN(num)) {
        return defaultValue
    }

    return Math.min(Math.max(num, MIN_RATING), MAX_RATING)
}

export const parseYear = (
    value: string | null,
    defaultValue: number | undefined,
    min: number = 1900,
    max: number = new Date().getFullYear(),
): number | undefined => {
    if (value === null) {
        return defaultValue
    }

    const num = Number(value)

    if (isNaN(num)) {
        return defaultValue
    }

    return Math.floor(Math.min(Math.max(num, min), max))
}

export const parseTypes = (value: string | null): ContentType[] => {
    if (!value) {
        return []
    }

    return value
        .split(',')
        .map(type => type.trim())
        .filter(isContentType)
}

export const parseCity = (value: string | null, defaultValue?: string): string | undefined => {
    const trimmed = value?.trim()

    return trimmed ? trimmed : defaultValue
}
