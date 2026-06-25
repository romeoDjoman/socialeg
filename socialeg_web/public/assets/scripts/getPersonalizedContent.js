/* ========== Data Fetching ========== */


async function fetchRecommendations(topics, locale, {
    events,
    types,
    limit,
    afterPublishDate
} = {}) {
    const parts = [];
    for (const t of topics) parts.push(`filter[topic][]=${encodeURIComponent(`profile.option.topic.${t}`)}`);
    if (events ?.length)
        for (const e of events) parts.push(`filter[event][]=${encodeURIComponent(e)}`);
    if (types ?.length)
        for (const t of types) parts.push(`filter[type][]=${encodeURIComponent(t)}`);
    if (limit) parts.push(`limit=${limit}`);
    if (afterPublishDate) parts.push(`filter[afterPublishDate]=${encodeURIComponent(afterPublishDate)}`);
    if (locale) parts.push(`locale=${locale}`);
    let url = `/api/v1/personalization/recommendations/?${parts.join("&")}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Recommendations failed: ${res.status}`);
    const json = await res.json();
    const ids = Object.values(json.data ?? {}).flat().map(({
        id
    }) => id);
    return ids;
}

let catalogPromise = null;

async function fetchCatalog(locale) {
    if (catalogPromise) return catalogPromise;
    catalogPromise = (async () => {
        const localeParam = locale ? `?locale=${locale}` : "";
        const res = await fetch(`/api/v1/content/catalog/${localeParam}`);
        if (!res.ok) throw new Error(`Catalog failed: ${res.status}`);
        const json = await res.json();
        return json;
    })().catch((err) => {
        catalogPromise = null;
        throw err;
    });
    return catalogPromise;
}

/* ========== Public API ========== */

export async function fetchPersonalizedContent(topics, locale, options = {}) {
    const [recommendedIds, catalog] = await Promise.all([
        fetchRecommendations(topics, locale, options),
        fetchCatalog(locale),
    ]);

    const contentKeys = ["articles", "videos", "appointmentLabs", "groupLabs", "collections", "officeHours"];
    const catalogById = new Map(
        contentKeys.flatMap((key) => Object.entries(catalog.data[key] ?? {}))
    );

    const eventsMap = catalog.data.events ?? {};
    const topicsMap = catalog.data.topics ?? {};

    const results = recommendedIds
        .map((id) => catalogById.get(id))
        .filter(Boolean)
        .map((item) => attachItemMeta(item, eventsMap, topicsMap));

    return results;
}

/* ========== Group Labs ========== */

export async function fetchGroupLabs(locale, {
    eventId
} = {}) {
    const catalog = await fetchCatalog(locale);
    const groupLabs = catalog.data.groupLabs ?? {};
    const eventsMap = catalog.data.events ?? {};
    const topicsMap = catalog.data.topics ?? {};

    const items = Object.values(groupLabs)
        .filter((item) => !eventId || item.eventId === eventId)
        .map((item) => attachItemMeta(item, eventsMap, topicsMap))
        .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));

    return items;
}

function attachItemMeta(item, eventsMap, topicsMap) {
    const topic = topicsMap[item.primaryTopicID ?? item.topicIds ?.[0]];
    return {
        ...item,
        imagesPath: eventsMap[item.eventId] ?.imagesPath ?? "",
        topicIconUrl: topic ?.alternateSVGURL ?? topic ?.svgURL ?? null,
        topicTitle: topic ?.title ?? null,
    };
}