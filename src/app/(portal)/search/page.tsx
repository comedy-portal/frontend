import type { Metadata } from 'next'

import { SearchAll } from '@/components/features/search/search-all'
import { createMetadata } from '@/utils/helpers/metadata'
import { withAuth } from '@/utils/supertokens/with-auth'

// Results of a query are not a page for search engines
export const metadata: Metadata = createMetadata({ title: 'Поиск', path: '/search', noindex: true })

export default async function SearchPage() {
    return withAuth({ render: ({ isAuth }) => <SearchAll isAuth={isAuth} /> })
}
