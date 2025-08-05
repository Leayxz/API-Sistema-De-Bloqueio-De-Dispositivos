export function parseCookies(cookieHeader: string | undefined) {
    if (!cookieHeader) return {};
    
    return Object.fromEntries(cookieHeader.split(";").map(function(cookie) {return cookie.trim().split("=")}).map(function([key, value]) {return [key, decodeURIComponent(value)]}))
}
