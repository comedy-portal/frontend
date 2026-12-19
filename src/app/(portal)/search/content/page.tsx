import type { Metadata } from 'next'

import { SearchContent } from '@/components/features/search/search-content'
import { createMetadata } from '@/utils/helpers/metadata'
import { withAuth } from '@/utils/supertokens/with-auth'

// Results of a query are not a page for search engines
export const metadata: Metadata = createMetadata({ title: 'Поиск: контент', path: '/search/content', noindex: true })

export default async function SearchContentPage() {
    return withAuth({ render: ({ isAuth }) => <SearchContent isAuth={isAuth} /> })
}
