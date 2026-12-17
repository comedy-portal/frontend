import { JsonLdData, serializeJsonLd } from '@/utils/helpers/schema-org'

type JsonLdProps = {
    data: JsonLdData | JsonLdData[]
}

// Rendered in server components, so the markup is in the initial HTML for crawlers
export const JsonLd = ({ data }: JsonLdProps) => {
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />
}
