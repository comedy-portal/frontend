type FactPart = {
    text: string
    // Only in a link
    href?: string
}

const FACT_LINK_REGEX = /<a\s[^>]*?href=(["'])(https?:\/\/[^"']+)\1[^>]*>([^<]*)<\/a>/gi

// A fact is a text with optional links (`<a href='https://…'>…</a>`). Any other markup stays a text and is never run
export const parseFact = (fact: string): FactPart[] => {
    const parts: FactPart[] = []
    let textStart = 0

    for (const match of fact.matchAll(FACT_LINK_REGEX)) {
        parts.push({ text: fact.slice(textStart, match.index) }, { text: match[3], href: match[2] })
        textStart = match.index + match[0].length
    }

    parts.push({ text: fact.slice(textStart) })

    return parts.filter(part => part.text !== '')
}
