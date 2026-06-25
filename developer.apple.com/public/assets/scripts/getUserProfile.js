const SESSION_URL = "/services-session/v1/info";
const PROFILE_URL = "/services-account/QH65B2/v1/profile?userLocale=en-US";

export async function fetchSessionInfo() {
    let res;
    try {
        res = await fetch(SESSION_URL);
    } catch (err) {
        console.warn("[session] network error, treating as signed out:", err);
        return null;
    }
    if (res.status === 401) return null;
    if (!res.ok) {
        console.warn("[session] unexpected status, treating as signed out:", res.status);
        return null;
    }
    try {
        return await res.json();
    } catch (err) {
        console.warn("[session] response not JSON, treating as signed out:", err);
        return null;
    }
}

export async function fetchUserProfile() {
    let res;
    try {
        res = await fetch(PROFILE_URL);
    } catch (err) {
        console.warn("[profile] network error:", err);
        return null;
    }
    if (res.status === 401) return null;
    if (!res.ok) {
        console.warn("[profile] unexpected status:", res.status);
        return null;
    }
    const json = await res.json();
    return extractSelections(json.attributes ?? []);
}

function extractSelections(attributes) {
    const result = {};
    for (const attr of attributes) {
        if (attr.status !== "answered") continue;
        const key = attr.attributeId ?.replace(/^profile\.attribute\./, "");
        if (!key) continue;
        const prefix = `profile.option.${key}.`;
        result[key] = (attr.options ?? [])
            .filter((o) => o.isSelected)
            .map((o) => (o.optionId ?.startsWith(prefix) ? o.optionId.slice(prefix.length) : null))
            .filter(Boolean);
    }
    return result;
}