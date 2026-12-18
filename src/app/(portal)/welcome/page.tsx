import type { Metadata } from 'next'

import { Welcome } from '@/components/features/welcome/welcome'
import { getSettings } from '@/services/settings/settings'
import { getUserData } from '@/services/user/user'
import { createMetadata } from '@/utils/helpers/metadata'
import { getCurrentTopSpecialYear } from '@/utils/helpers/top-specials'
import { withAuth } from '@/utils/supertokens/with-auth'

// prettier-ignore
export const metadata: Metadata = createMetadata({
    title: 'Добро пожаловать!',
    description: 'Добро пожаловать на Камеди Портал! Узнайте все возможности портала: подписки, поиск контента, рецензии, топы стендап-спешлов и персональный профиль.',
    image: '/images/welcome/hero.jpg',
    path: '/welcome',
    keywords: [
        'Камеди Портал',
        'фичи сайта',
        'подписки на комиков',
        'поиск контента',
        'рецензии стендап',
        'топ стендап-спешлов',
        'личный профиль',
        'обновления портала',
        'стендап шоу',
        'комедийный портал',
    ],
})

export default async function WelcomePage() {
    const settings = await getSettings()
    const topSpecialYear = getCurrentTopSpecialYear(settings.topSpecials.years)

    return withAuth({
        getAuthData: getUserData,
        render: ({ isAuth, data }) => (
            <Welcome username={data?.username} topSpecialYear={topSpecialYear} isAuth={isAuth} />
        ),
    })
}
