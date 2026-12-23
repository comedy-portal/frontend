import classNames from 'classnames'
import { ChevronRightIcon } from 'lucide-react'

import Link from 'next/link'

import { Medal } from '@/components/ui/medal'
import { TopSpecialAward } from '@/utils/helpers/top-specials'

const PLACE_TEXTS: Record<TopSpecialAward['place'], string> = {
    1: 'Первое',
    2: 'Второе',
    3: 'Третье',
}

const AWARD_CLASS_NAME =
    "flex items-center gap-x-4 overflow-hidden rounded-2xl bg-[linear-gradient(90deg,var(--color-top)_15%,color-mix(in_srgb,var(--color-top)_35%,transparent)),url('/images/top-entry-point-bg.png')] bg-top-left py-4 pr-4 pl-5 text-white ring-1 ring-white/20 ring-inset"

type ContentAwardProps = {
    award: TopSpecialAward
    articleUrl: string | null
}

// Leads to the article about the winners of its year once there is one
export const ContentAward = ({ award, articleUrl }: ContentAwardProps) => {
    const badge = (
        <>
            <div className="shrink-0">
                <Medal place={award.place} />
            </div>

            <p className="flex-1 text-base leading-snug font-semibold text-balance [text-shadow:0_1px_2px_rgb(0_0_0/0.15)]">
                {PLACE_TEXTS[award.place]} место в рейтинге спешлов {award.year} года!
            </p>
        </>
    )

    if (!articleUrl) {
        return <div className={AWARD_CLASS_NAME}>{badge}</div>
    }

    return (
        <Link
            href={articleUrl}
            className={classNames(
                AWARD_CLASS_NAME,
                'group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-top)',
            )}
        >
            {badge}

            <ChevronRightIcon
                size={20}
                aria-hidden
                className="shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100"
            />
        </Link>
    )
}
