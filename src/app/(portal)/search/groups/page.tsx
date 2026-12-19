import type { Metadata } from 'next'

import { SearchGroups } from '@/components/features/search/search-groups'
import { createMetadata } from '@/utils/helpers/metadata'
import { withAuth } from '@/utils/supertokens/with-auth'

// Results of a query are not a page for search engines
export const metadata: Metadata = createMetadata({ title: 'Поиск: группы', path: '/search/groups', noindex: true })

export default async function SearchGroupsPage() {
    return withAuth({ render: ({ isAuth }) => <SearchGroups isAuth={isAuth} /> })
}
