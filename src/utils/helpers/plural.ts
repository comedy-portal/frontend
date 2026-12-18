type PluralForms = [one: string, few: string, many: string]

export const pluralizeRu = (count: number, [one, few, many]: PluralForms): string => {
    const lastDigit = count % 10
    const lastTwoDigits = count % 100

    if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
        return many
    }

    if (lastDigit === 1) {
        return one
    }

    if (lastDigit >= 2 && lastDigit <= 4) {
        return few
    }

    return many
}

// For length limits in form errors: «2 символа», «25 символов»
export const formatCharactersCount = (count: number): string => {
    return `${count} ${pluralizeRu(count, ['символ', 'символа', 'символов'])}`
}
