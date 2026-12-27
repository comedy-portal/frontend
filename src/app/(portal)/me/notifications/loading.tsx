import { Layout } from '@/components/features/layout/layout/layout'
import { NotificationsFeedSkeleton } from '@/components/features/me/notifications/components/notifications-feed-skeleton'
import { UserSidebarSkeleton } from '@/components/features/user/components/sidebar/user-sidebar-skeleton'

// The page waits for the profile of the sidebar, so the whole layout is a skeleton
export default function NotificationsLoading() {
    return (
        <Layout
            title="Уведомления"
            size="sm"
            sidebar={{ component: <UserSidebarSkeleton />, shouldShowOnMobile: false }}
        >
            <NotificationsFeedSkeleton />
        </Layout>
    )
}
