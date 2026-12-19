import { IconLink } from '@/components/ui/icon-link'
import { socialAppsDict } from '@/utils/dict/social-apps'
import { SocialApp } from '@/utils/enums/common'
import { useAreMetaLinksAllowed } from '@/utils/hooks/use-are-meta-links-allowed'
import { SocialLinks } from '@/utils/types/user'

const META_APPS = new Set([SocialApp.FACEBOOK, SocialApp.INSTAGRAM, SocialApp.THREADS])

type UserSidebarSocialProps = {
    social: SocialLinks
}

export const UserSidebarSocial = ({ social }: UserSidebarSocialProps) => {
    const areMetaLinksAllowed = useAreMetaLinksAllowed()

    const links = socialAppsDict.flatMap(item => {
        const username = social[item.app]

        if (!username || (META_APPS.has(item.app) && !areMetaLinksAllowed)) {
            return []
        }

        return [{ ...item, username }]
    })

    if (links.length === 0) {
        return null
    }

    // The same markup as `LinksBlock` of a comedian or a group; the links are written by users,
    // so search engines do not follow them
    return (
        <section className="space-y-4">
            <h2 className="font-semibold">Ссылки</h2>
            <div className="space-y-2">
                {links.map(link => (
                    <div key={`user-sidebar-social-${link.app}`}>
                        <IconLink
                            href={`${link.url}${encodeURIComponent(link.username)}`}
                            icon={link.icon}
                            label={link.label}
                            rel="nofollow ugc noopener noreferrer"
                        />
                    </div>
                ))}
            </div>
        </section>
    )
}
