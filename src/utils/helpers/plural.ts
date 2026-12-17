type PluralForms = [one: string, few: string, many: string]

// Russian plural forms: 1 день, 2 дня, 5 дней, 11 дней, 21 день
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
