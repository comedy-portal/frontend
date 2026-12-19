import type { Metadata } from 'next'

import { SearchComedians } from '@/components/features/search/search-comedians'
import { createMetadata } from '@/utils/helpers/metadata'
import { withAuth } from '@/utils/supertokens/with-auth'

// Results of a query are not a page for search engines
export const metadata: Metadata = createMetadata({ title: 'Поиск: комики', path: '/search/comedians', noindex: true })

export default async function SearchComediansPage() {
    return withAuth({ render: ({ isAuth }) => <SearchComedians isAuth={isAuth} /> })
}
