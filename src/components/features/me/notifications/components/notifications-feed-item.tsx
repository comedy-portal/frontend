import Link from 'next/link'

import { ImageWithFallback } from '@/components/ui/image-with-fallback'
import { getTimeAgo } from '@/utils/helpers/dates'
import { buildContentUrl } from '@/utils/helpers/urls'
import { NotificationContent, NotificationSource } from '@/utils/types/notifications'

type NotificationsFeedItemProps = {
    entity: NotificationSource | null
    content: NotificationContent
    createdAt: string
}

export const NotificationsFeedItem = ({ entity, content, createdAt }: NotificationsFeedItemProps) => {
    return (
        <Link
            href={buildContentUrl(content.type, content.id)}
            className="flex items-center gap-x-2 rounded-lg bg-white p-4 text-gray-700 hover:text-gray-950 sm:gap-x-4"
        >
            <ImageWithFallback
                src={content.contentImages[0]?.url ?? ''}
                alt=""
                width={78}
                height={44}
                className="aspect-video h-11 w-auto shrink-0 rounded-md object-cover"
            />

            <div className="min-w-0">
                <div className="text-sm text-gray-500">
                    {entity?.name} ({getTimeAgo(createdAt)})
                </div>
                <div className="line-clamp-1 max-h-6 font-semibold break-all">{content.name}</div>
            </div>
        </Link>
    )
}
