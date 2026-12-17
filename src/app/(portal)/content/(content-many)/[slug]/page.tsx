import type { Metadata } from 'next'

import { notFound, permanentRedirect } from 'next/navigation'

import { ContentMany } from '@/components/features/content-many/content-many'
import { getSettings } from '@/services/settings/settings'
import { ContentType } from '@/utils/enums/common'
import { getContentTypeLabel } from '@/utils/helpers/content-types'
import { createMetadata } from '@/utils/helpers/metadata'
import { buildContentTypeUrl } from '@/utils/helpers/urls'
import { withAuth } from '@/utils/supertokens/with-auth'
import { isContentType } from '@/utils/validation'

type Params = Promise<{ slug: string }>

const DESCRIPTIONS: Record<ContentType, string> = {
    [ContentType.SPECIAL]:
        'Лучшие стендап-спешлы от известных комиков. Смотрите сольные выступления и открывайте новые имена в мире комедии.',
    [ContentType.STANDUP]:
        'Комедийные стендап-шоу с несколькими выступающими. Разные стили, свежие шутки и живые реакции зала — весь дух настоящего стендапа.',
    [ContentType.BLOG]:
        'Комики делятся мыслями, рассказывают закулисные истории и обсуждают всё, что вызывает смех. Узнайте комедию изнутри.',
    [ContentType.DISCUSSION]:
        'Споры, разговоры и смешные дебаты о жизни, культуре и юморе. Когда комики начинают обсуждать — без смеха не обойдётся.',
    [ContentType.IMPROV_SHOW]:
        'Полный хаос и весёлые импровизации! Смотрите, как комики шутят на ходу, создавая смешные сцены прямо на глазах у зрителей.',
    [ContentType.PODCAST]:
        'Слушайте комедийные подкасты — разговоры, шутки и интересные истории от любимых комиков в неформальной обстановке.',
    [ContentType.ROAST_BATTLE]:
        'Смелый юмор и жаркие шутки! Комики подкалывают друг друга без пощады, превращая сарказм в настоящее искусство.',
    [ContentType.SERIES]:
        'Комедийные сериалы и шоу — от классики до новых хитов. Наслаждайтесь историями, которые поднимают настроение.',
    [ContentType.SKETCH]:
        'Короткие сценки, абсурдные ситуации и мгновенный юмор. Смотрите подборку смешных скетчей от лучших комедийных команд.',
    [ContentType.TALK_SHOW]:
        'Юмор, разговоры и неожиданные гости! Самые интересные комедийные ток-шоу с известными личностями и остроумными ведущими.',
    [ContentType.TEAM_SHOW]:
        'Командные шоу, где выступают несколько комиков. Смотрите весёлые и неожиданные выступления, полные юмора и импровизации.',
}

export async function generateMetadata(props: { params: Params }): Promise<Metadata> {
    const params = await props.params
    const type = params.slug.toLowerCase()

    if (!isContentType(type)) {
        notFound()
    }

    return createMetadata({
        title: getContentTypeLabel(type),
        description: DESCRIPTIONS[type],
        path: buildContentTypeUrl(type),
    })
}

export default async function ContentManyBySlugPage(props: { params: Params }) {
    const params = await props.params
    const type = params.slug.toLowerCase()

    if (!isContentType(type)) {
        notFound()
    }

    // `/content/SPECIAL` and `/content/special` would be duplicates
    if (params.slug !== type) {
        permanentRedirect(buildContentTypeUrl(type))
    }

    const settings = await getSettings()

    return withAuth({
        render: ({ isAuth }) => <ContentMany currentYear={settings.currentYear} type={type} isAuth={isAuth} />,
    })
}
