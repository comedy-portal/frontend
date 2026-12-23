import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

import { getSettings } from '@/services/settings/settings'
import { API_URL } from '@/utils/constants'
import { isTopSpecialYear } from '@/utils/helpers/top-specials'
import { buildContentUrl, isPersonalPage } from '@/utils/helpers/urls'
import { getSSRSessionHelper } from '@/utils/supertokens/supertokens.utils'
import { ContentEntity } from '@/utils/types/content'
import { UserEntity } from '@/utils/types/user'

// No route has this address, so Next.js answers it with the 404 page and the 404 status
const MISSING_PAGE_PATH = '/_missing'
// The API answers 400 to an id that no record can have, for example one out of range
const MISSING_STATUSES = new Set([400, 404])

// A page with a `loading.tsx` starts its response with the skeleton and the 200 status, so its own `notFound()` and
// `permanentRedirect()` come too late to change the status. The address is checked here, before the response starts
export const proxy = async (request: NextRequest): Promise<NextResponse> => {
    const { pathname, search } = request.nextUrl
    const canonicalPath = await resolveCanonicalPath(pathname)

    if (!canonicalPath) {
        return NextResponse.rewrite(new URL(MISSING_PAGE_PATH, request.url))
    }

    if (canonicalPath !== pathname) {
        return NextResponse.redirect(new URL(`${canonicalPath}${search}`, request.url), 308)
    }

    return NextResponse.next()
}

// Next.js reads the config at build time, so it holds only literals. Navigation inside the site (the `rsc` header) is
// not checked: it has no visible status, and its skeleton must appear at once
export const config = {
    matcher: [
        { source: '/content/:type/:id', missing: [{ type: 'header', key: 'rsc' }] },
        { source: '/comedians/:slug', missing: [{ type: 'header', key: 'rsc' }] },
        { source: '/comedians/groups/:slug', missing: [{ type: 'header', key: 'rsc' }] },
        { source: '/users/:username/:tab?', missing: [{ type: 'header', key: 'rsc' }] },
        { source: '/top-special/:year', missing: [{ type: 'header', key: 'rsc' }] },
    ],
}

// `null` for a missing page. When the API does not answer, the page is rendered as usual and shows its own error
const resolveCanonicalPath = async (pathname: string): Promise<string | null> => {
    const [, section, ...segments] = pathname.split('/')

    try {
        switch (section) {
            case 'content': {
                const content = await fetchRecord<ContentEntity>(`/content/${segments[1]}`)

                return content ? buildContentUrl(content.type, content.id) : null
            }
            case 'comedians':
                return (await hasAuthor(segments)) ? pathname : null
            case 'users':
                return (await hasUserPage(pathname, segments[0])) ? pathname : null
            case 'top-special': {
                const settings = await getSettings()

                return isTopSpecialYear(settings.topSpecials.years, Number(segments[0])) ? pathname : null
            }
            default:
                return pathname
        }
    } catch (error) {
        console.error(`Failed to check the page ${pathname}`, error)
        return pathname
    }
}

// `/comedians/groups` is the list of groups, not a comedian
const hasAuthor = async ([slug, groupSlug]: string[]): Promise<boolean> => {
    if (slug === 'groups' && !groupSlug) {
        return true
    }

    return Boolean(await fetchRecord(slug === 'groups' ? `/groups/${groupSlug}` : `/comedians/${slug}`))
}

// Subscriptions and settings exist only for the owner of the profile
const hasUserPage = async (pathname: string, username: string): Promise<boolean> => {
    const user = await fetchRecord<UserEntity>(`/users/${username}`)

    if (!user || !isPersonalPage(pathname)) {
        return Boolean(user)
    }

    const { userId } = await getSSRSessionHelper()

    return userId === user.id
}

const fetchRecord = async <T>(path: string): Promise<T | null> => {
    const response = await fetch(`${API_URL}${path}`)

    if (MISSING_STATUSES.has(response.status)) {
        return null
    }

    if (!response.ok) {
        throw new Error(`Failed to fetch ${path}: ${response.status} ${response.statusText}`)
    }

    return response.json()
}
