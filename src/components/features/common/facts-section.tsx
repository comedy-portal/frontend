import { parseFact } from '@/utils/helpers/facts'

type FactsSectionProps = {
    facts: string[]
}

export const FactsSection = ({ facts }: FactsSectionProps) => {
    if (facts.length === 0) {
        return null
    }

    return (
        <section className="space-y-6">
            <h2 className="text-2xl font-semibold">Факты</h2>
            <ul className="list-disc space-y-2 pl-6">
                {facts.map((fact, index) => (
                    <li key={`fact-${index}`}>
                        {parseFact(fact).map((part, partIndex) =>
                            part.href ? (
                                <a
                                    key={`fact-part-${partIndex}`}
                                    href={part.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="link"
                                >
                                    {part.text}
                                </a>
                            ) : (
                                part.text
                            ),
                        )}
                    </li>
                ))}
            </ul>
        </section>
    )
}
