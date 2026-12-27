// Names

export const getUserDisplayName = ({ name, username }: { name: string | null; username: string }): string => {
    return name ?? username
}

// Usernames

const GENERATED_USERNAME_REGEX = /^user-\d{6}$/

// prettier-ignore
const TRANSLITERATION: Record<string, string> = {
    а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm',
    н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sch',
    ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya', і: 'i', ї: 'yi', є: 'ye', ґ: 'g', ў: 'u',
}

// The one the backend gives to a new user, not picked by the user
export const isGeneratedUsername = (username: string): boolean => {
    return GENERATED_USERNAME_REGEX.test(username)
}

// `sasha_petrov` for «Саша Петров», `null` when too few letters of the name can be written in Latin
export const buildUsernameFromName = (
    name: string,
    { minLength, maxLength }: { minLength: number; maxLength: number },
): string | null => {
    const username = Array.from(
        name.toLowerCase().normalize('NFC'),
        character => TRANSLITERATION[character] ?? character,
    )
        .join('')
        // Latin letters lose their accents
        .normalize('NFD')
        .replace(/[\p{M}'’.]/gu, '')
        .replace(/[^a-z0-9-]+/g, '_')
        .slice(0, maxLength)
        .replace(/^[_-]+|[_-]+$/g, '')

    return username.length >= minLength ? username : null
}
