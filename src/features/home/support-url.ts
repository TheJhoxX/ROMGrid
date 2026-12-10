/**
 * The public destination is optional. Reject everything except a profile on
 * Buy Me a Coffee, so a bad deployment value never creates an unsafe link.
 */
export function getSupportUrl(value: string | undefined): string | null {
    if (!value) return null
    try {
        const url = new URL(value.trim())
        if (
            url.protocol !== 'https:' ||
            url.hostname !== 'buymeacoffee.com' ||
            url.port ||
            url.username ||
            url.password ||
            !/^\/[A-Za-z0-9_-]+\/?$/.test(url.pathname) ||
            url.search ||
            url.hash
        )
            return null
        return url.href
    } catch {
        return null
    }
}
