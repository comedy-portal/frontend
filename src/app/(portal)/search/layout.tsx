import { ReactNode, Suspense } from 'react'

import { Layout } from '@/components/features/layout/layout/layout'
import { SearchPageHeader } from '@/components/features/search/search-page-header'

export default function SearchLayout(props: { children: ReactNode }) {
    return (
        <Layout title="Поиск" size="lg">
            <Suspense>
                <SearchPageHeader />
                {props.children}
            </Suspense>
        </Layout>
    )
}
