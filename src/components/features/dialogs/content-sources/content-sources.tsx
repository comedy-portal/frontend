import { LinksBlock } from '@/components/ui/links-block'
import { PlatformLink } from '@/utils/types/common'

type ContentSourcesProps = {
    name: string
    links: PlatformLink[]
}

export const ContentSources = ({ name, links }: ContentSourcesProps) => {
    return (
        <div className="w-full space-y-4 sm:w-104">
            <h1 className="pr-4 text-lg font-semibold">{name}</h1>
            <hr className="border-gray-950" />
            <LinksBlock caption="Выберите, где посмотреть" links={links} />
        </div>
    )
}
