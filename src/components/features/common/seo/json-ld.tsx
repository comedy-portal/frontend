import { JsonLdData, serializeJsonLd } from '@/utils/helpers/schema-org'

type JsonLdProps = {
    data: JsonLdData | JsonLdData[]
}

export const JsonLd = ({ data }: JsonLdProps) => {
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />
}
