type UserSidebarAboutProps = {
    about: string
}

export const UserSidebarAbout = ({ about }: UserSidebarAboutProps) => {
    return (
        <section className="space-y-2">
            <h2 className="font-semibold">О себе</h2>
            <p className="wrap-break-word whitespace-pre-line">{about}</p>
        </section>
    )
}
