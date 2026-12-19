import { Layout } from '@/components/features/layout/layout/layout'
import { contentTypesDict } from '@/utils/dict/content-types'
import { buildContentTypeUrl } from '@/utils/helpers/urls'

const CONTENT_NAV = [
    { label: 'Все', href: '/content' },
    ...contentTypesDict.map(({ type, label }) => ({ label, href: buildContentTypeUrl(type) })),
]

export default function ContentManyLayout(props: { children: React.ReactNode }) {
    return (
        <Layout title="Контент" size="lg" nav={CONTENT_NAV} shouldPreserveQuery>
            {props.children}
        </Layout>
    )
}
