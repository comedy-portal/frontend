export enum Keys {
    ENTER = 'Enter',
    ESCAPE = 'Escape',
}

// Social networks a user can link in the profile
export enum SocialApp {
    FACEBOOK = 'FACEBOOK',
    INSTAGRAM = 'INSTAGRAM',
    TELEGRAM = 'TELEGRAM',
    THREADS = 'THREADS',
    TIKTOK = 'TIKTOK',
    X = 'X',
    YOUTUBE = 'YOUTUBE',
}

export enum Platform {
    BOOSTY = 'BOOSTY',
    INSTAGRAM = 'INSTAGRAM',
    OTHER = 'OTHER',
    PATREON = 'PATREON',
    SPECIALS_COMEDY = 'SPECIALS_COMEDY',
    SPOTIFY = 'SPOTIFY',
    TELEGRAM = 'TELEGRAM',
    THREADS = 'THREADS',
    TIKTOK = 'TIKTOK',
    VK = 'VK',
    YOUTUBE = 'YOUTUBE',
}

// Values as the API sends them; URLs use them in lower case
export enum ContentType {
    DISCUSSION = 'DISCUSSION',
    BLOG = 'BLOG',
    IMPROV_SHOW = 'IMPROV_SHOW',
    PODCAST = 'PODCAST',
    ROAST_BATTLE = 'ROAST_BATTLE',
    SERIES = 'SERIES',
    SKETCH = 'SKETCH',
    SPECIAL = 'SPECIAL',
    STANDUP = 'STANDUP',
    TALK_SHOW = 'TALK_SHOW',
    TEAM_SHOW = 'TEAM_SHOW',
}

export enum Order {
    ASC = 'asc',
    DESC = 'desc',
}

export enum ComplaintReasons {
    ABUSE = 'ABUSE',
    BIASED = 'BIASED',
    FRAUD = 'FRAUD',
    OFF_TOPIC = 'OFF_TOPIC',
    OTHER = 'OTHER',
    SPAM = 'SPAM',
    SPOILERS = 'SPOILERS',
}

export enum SubscriptionType {
    COMEDIAN = 'comedian',
    GROUP = 'group',
}
