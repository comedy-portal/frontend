type FactsListProps = {
    facts: string[]
}

export const FactsList = ({ facts }: FactsListProps) => {
    return (
        <ul className="list-disc space-y-2 pl-6">
            {facts.map((fact, index) => (
                <li key={`facts-list-item-${index}`} dangerouslySetInnerHTML={{ __html: fact }} />
            ))}
        </ul>
    )
}
