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
                    <li key={`fact-${index}`} dangerouslySetInnerHTML={{ __html: fact }} />
                ))}
            </ul>
        </section>
    )
}
