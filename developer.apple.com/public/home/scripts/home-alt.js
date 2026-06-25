import {
    fetchPersonalizedContent,
    fetchGroupLabs
} from "/assets/scripts/getPersonalizedContent.js";
import {
    fetchSessionInfo,
    fetchUserProfile
} from "/assets/scripts/getUserProfile.js";
import {
    formatCalendarDate,
    formatEventDate
} from "/assets/scripts/date-formatter.js";

const PT_TIMEZONE = "America/Los_Angeles";

/* ========== Locale ========== */

function getLocale() {
    const lang = document.querySelector("html").getAttribute("lang") || "en";
    const map = {
        en: null,
        "ja-JP": "jp",
        "zh-CN": "cn",
        "ko-KR": "kr"
    };
    return map[lang] ?? null;
}

/* ========== Helpers ========== */

const DATE_LOCALE_MAP = {
    jp: "ja",
    cn: "zh_Hans",
    kr: "ko"
};
const TIME_LOCALE_MAP = {
    jp: "ja-JP",
    cn: "zh-CN",
    kr: "ko-KR"
};

const PLACEHOLDER_IMAGE = "/assets/elements/personalization/personalized_default_wide_466x262_2x.jpg";

function getImageUrl(item) {
    if (!item.imagesPath || !item.imagesUUID || !item.staticContentId || !item.images ?.includes("wide")) {
        return PLACEHOLDER_IMAGE;
    }
    return `${item.imagesPath}/${item.imagesUUID}/${item.staticContentId}_wide_466x262_2x.jpg`;
}

function formatDuration(seconds) {
    if (!seconds) return "";
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
}

function formatTimeRange(startTime, endTime, locale) {
    if (!startTime) return "";
    const dateLocale = TIME_LOCALE_MAP[locale] ?? "en-US";
    const opts = {
        hour: "numeric",
        minute: "2-digit"
    };
    const start = new Date(startTime);
    const formatted = start.toLocaleTimeString(dateLocale, opts);
    if (!endTime) return formatted;
    const end = new Date(endTime);
    return `${formatted} – ${end.toLocaleTimeString(dateLocale, opts)}`;
}

function formatEventName(eventId) {
    if (!eventId) return "";
    const match = eventId.match(/^(wwdc)(\d{4})$/i);
    if (match) return `WWDC${match[2]}`;
    return eventId;
}

/* ========== Group Lab ========== */

function pickGroupLabUrl(item) {
    const target = item.participationInformation ?.discussion ?.targetURL;
    if (target) {
        try {
            if (new URL(target).hostname === "developer.apple.com") return target;
        } catch {}
    }
    return item.webPermalink;
}

// Localized timezone label (Pacific Time).
const TIMEZONE_LABEL = {
    en: "PT",
    jp: "太平洋時間",
    cn: "太平洋时间",
    kr: "태평양 연안 표준시",
};

const LIVE_BADGE_STRINGS = {
    en: {
        live: "Live",
        liveInMin: (n) => `Live in ${n} min`,
        liveInHour: (n) => `Live in ${n} ${n === 1 ? "hour" : "hours"}`,
        liveInDay: (n) => `Live in ${n} ${n === 1 ? "day" : "days"}`,
    },
    jp: {
        live: "ライブ開催中",
        liveInMin: (n) => `ライブ開催まで${n}分`,
        liveInHour: (n) => `ライブ開催まで${n}時間`,
        liveInDay: (n) => `ライブ開催まで${n}日`,
    },
    cn: {
        live: "直播中",
        liveInMin: (n) => `${n} 分钟后直播`,
        liveInHour: (n) => `${n} 小时后直播`,
        liveInDay: (n) => `${n} 天后直播`,
    },
    kr: {
        live: "라이브",
        liveInMin: (n) => `${n}분 후 라이브`,
        liveInHour: (n) => `${n}시간 후 라이브`,
        liveInDay: (n) => `${n}일 후 라이브`,
    },
};

const CARD_STRINGS = {
    en: {
        video: "Video",
        event: "Event",
        article: "Article",
        labByAppointment: "Lab by Appointment",
    },
    jp: {
        video: "ビデオ",
        event: "イベント",
        article: "記事",
        labByAppointment: "予約制ラボ",
    },
    cn: {
        video: "视频",
        event: "活动",
        article: "文章",
        labByAppointment: "预约实验室",
    },
    kr: {
        video: "비디오",
        event: "이벤트",
        article: "기사",
        labByAppointment: "예약제 랩",
    },
};

function formatGroupLabTitle(title, locale) {
    if (!title || locale !== null) return title ?? "";
    return title.replaceAll("Group Lab", "Group Lab");
}

function formatPtDate(dateStr, locale) {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    if (isNaN(d)) return "";
    const intlLocale = TIME_LOCALE_MAP[locale] ?? "en-US";
    return new Intl.DateTimeFormat(intlLocale, {
        timeZone: PT_TIMEZONE,
        month: "long",
        day: "numeric",
    }).format(d);
}

function formatPtTimeRange(startStr, endStr, locale) {
    if (!startStr) return "";
    const start = new Date(startStr);
    if (isNaN(start)) return "";
    const intlLocale = TIME_LOCALE_MAP[locale] ?? "en-US";
    const tz = TIMEZONE_LABEL[locale ?? "en"];
    const opts = {
        timeZone: PT_TIMEZONE,
        hour: "numeric",
        minute: "2-digit",
        hour12: true
    };
    const startFmt = new Intl.DateTimeFormat(intlLocale, opts).format(start).replace(/\s?(AM|PM)/, " $1");
    if (!endStr) return `${startFmt} ${tz}`;
    const end = new Date(endStr);
    if (isNaN(end)) return `${startFmt} ${tz}`;
    const endFmt = new Intl.DateTimeFormat(intlLocale, opts).format(end).replace(/\s?(AM|PM)/, " $1");
    return `${startFmt} - ${endFmt} ${tz}`;
}

function formatLiveBadge(startStr, endStr, locale, now = Date.now()) {
    if (!startStr) return null;
    const start = new Date(startStr).getTime();
    const end = endStr ? new Date(endStr).getTime() : start;
    if (isNaN(start)) return null;
    if (now >= end) return null;

    const strings = LIVE_BADGE_STRINGS[locale ?? "en"];
    if (now >= start) return {
        label: strings.live,
        isLive: true
    };

    const diffMs = start - now;
    const diffMin = Math.round(diffMs / 60000);
    if (diffMin < 60) return {
        label: strings.liveInMin(diffMin),
        isLive: false
    };
    const diffHr = Math.round(diffMs / 3600000);
    if (diffHr < 24) return {
        label: strings.liveInHour(diffHr),
        isLive: false
    };
    const diffDay = Math.round(diffMs / 86400000);
    return {
        label: strings.liveInDay(diffDay),
        isLive: false
    };
}

/* ========== View — Card Generators ========== */

function generateIconHtml(topicIconUrl) {
    if (!topicIconUrl) return "";
    const isPng = topicIconUrl.includes("visionpro.fill.svg");
    const url = isPng ? "/assets/elements/personalization/visionpro_2x.png" : topicIconUrl;
    const cls = isPng ? "pc-card__gl-icon pc-card__gl-icon--png" : "pc-card__gl-icon";
    return `<span class="${cls}" style="--icon-url: url('${url}')" aria-hidden="true"></span>`;
}

function generateGroupLabCardBody(item, locale) {
    const badge = formatLiveBadge(item.startTime, item.endTime, locale);
    const date = formatPtDate(item.startTime, locale);
    const timeRange = formatPtTimeRange(item.startTime, item.endTime, locale);
    const icon = generateIconHtml(item.topicIconUrl);
    const strings = CARD_STRINGS[locale ?? "en"];
    return `
		<div class="pc-card__gl-top">
			<div class="pc-card__gl-top-row">
				${icon}
				${badge ? `<span class="badge badge-reduced pc-card__badge${badge.isLive ? " live" : ""}">${badge.label}</span>` : ""}
			</div>
			<h5 class="pc-card__title">${formatGroupLabTitle(item.title, locale)}</h5>
		</div>
		<div class="pc-card__gl-bottom">
			<p class="pc-card__type lighter">${strings.event}</p>
			${date ? `<p class="pc-card__gl-date">${date}</p>` : ""}
			${timeRange ? `<p class="pc-card__gl-time">${timeRange}</p>` : ""}
		</div>`;
}

function generateGroupLabSectionCard(item, locale) {
    const badge = formatLiveBadge(item.startTime, item.endTime, locale);
    const date = formatPtDate(item.startTime, locale);
    const timeRange = formatPtTimeRange(item.startTime, item.endTime, locale);
    const datetime = [date, timeRange].filter(Boolean).join(" · ");
    const icon = generateIconHtml(item.topicIconUrl);
    return `
		<li role="listitem" class="sc-gallery__item">
			<a href="${pickGroupLabUrl(item)}" class="sc-gallery__card pc-card tile tile-rounded tile-full pc-card--group-lab pc-card--group-lab-section">
				<div class="pc-card__gl-top">
					<div class="pc-card__gl-top-row">
						${icon}
						${badge ? `<span class="badge badge-reduced pc-card__badge${badge.isLive ? " live" : ""}">${badge.label}</span>` : ""}
					</div>
					<h5 class="pc-card__title">${formatGroupLabTitle(item.title, locale)}</h5>
				</div>
				${datetime ? `<p class="pc-card__gl-datetime lighter">${datetime}</p>` : ""}
			</a>
		</li>`;
}

function generateGalleryCard(item, locale) {
    const imageUrl = getImageUrl(item);
    const type = item.type ?? "";
    const strings = CARD_STRINGS[locale ?? "en"];

    if (type === "Video") {
        const duration = formatDuration(item.media ?.duration);
        return `
			<li role="listitem" class="sc-gallery__item">
				<a href="${item.webPermalink}" class="sc-gallery__card pc-card tile tile-rounded tile-full pc-card--video">
					<div class="pc-card__media">
						<div class="pc-card__image-container">
							<img class="pc-card__image" src="${imageUrl}" alt="${item.title}">
							${duration ? `<span class="pc-card__duration">${duration}</span>` : ""}
						</div>
					</div>
					<div class="pc-card__content">
						<p class="pc-card__type lighter">${strings.video}</p>
						<h5 class="pc-card__title">${item.title}</h5>
					</div>
				</a>
			</li>`;
    }

    if (type === "Get-Together") {
        return `
			<li role="listitem" class="sc-gallery__item">
				<a href="${pickGroupLabUrl(item)}" class="sc-gallery__card pc-card tile tile-rounded tile-full pc-card--group-lab">
					${generateGroupLabCardBody(item, locale)}
				</a>
			</li>`;
    }

    if (type === "Article" || type === "Collection") {
        return `
			<li role="listitem" class="sc-gallery__item">
				<a href="${item.webPermalink}" class="sc-gallery__card pc-card tile tile-rounded tile-full pc-card--article">
					<div class="pc-card__media">
						<div class="pc-card__image-container">
							<img class="pc-card__image" src="${imageUrl}" alt="${item.title}">
						</div>
					</div>
					<div class="pc-card__content">
						<p class="pc-card__type lighter">${strings.article}</p>
						<h5 class="pc-card__title">${item.title}</h5>
					</div>
				</a>
			</li>`;
    }

    if (type === "Lab by Appointment") {
        const {
            month,
            day
        } = formatCalendarDate(item.startTime, DATE_LOCALE_MAP[locale] ?? "en");
        const timeRange = formatTimeRange(item.startTime, item.endTime, locale);
        const eventName = formatEventName(item.eventId);
        const duration = item.signupInformation ?.appointmentDurationMinutes;
        return `
			<li role="listitem" class="sc-gallery__item">
				<a href="${item.webPermalink}" class="sc-gallery__card pc-card tile tile-rounded tile-full pc-card--lab">
					<div class="pc-card__event-media">
						<div class="pc-card__calendar pc-card__calendar--lab">
							<span class="pc-card__calendar-month">${month}</span>
							<span class="pc-card__calendar-day">${day}</span>
						</div>
						${eventName ? `<span class="pc-card__lab-event">${eventName}</span>` : ""}
					</div>
					<div class="pc-card__content">
						<p class="pc-card__type lighter">${strings.labByAppointment}</p>
						<h5 class="pc-card__title">${item.title}</h5>
						<div class="pc-card__lab-meta">
							${timeRange ? `<p class="pc-card__lab-time">${timeRange}</p>` : ""}
							${duration ? `<p class="pc-card__lab-duration">${duration} min appointment</p>` : ""}
						</div>
					</div>
				</a>
			</li>`;
    }

    // Event / session
    const {
        month,
        day
    } = formatCalendarDate(item.startDate, DATE_LOCALE_MAP[locale] ?? "en");
    return `
		<li role="listitem" class="sc-gallery__item">
			<a href="${item.webPermalink}" class="sc-gallery__card pc-card tile tile-rounded tile-full pc-card--event">
				<div class="pc-card__event-media">
					<div class="pc-card__calendar">
						<span class="pc-card__calendar-month">${month}</span>
						<span class="pc-card__calendar-day">${day}</span>
					</div>
				</div>
				<div class="pc-card__content">
					<p class="pc-card__type lighter">${strings.event}</p>
					<h5 class="pc-card__title">${item.title}</h5>
				</div>
			</a>
		</li>`;
}

function generateGridCard(item, spanClass, locale) {
    const imageUrl = getImageUrl(item);
    const type = item.type ?? "";
    const baseClass = `pc-card tile tile-rounded grid-item ${spanClass}`;
    const strings = CARD_STRINGS[locale ?? "en"];

    if (type === "Video") {
        const duration = formatDuration(item.media ?.duration);
        return `
			<a href="${item.webPermalink}" class="${baseClass} pc-card--video">
				<div class="pc-card__media">
					<div class="pc-card__image-container">
						<img class="pc-card__image" src="${imageUrl}" alt="${item.title}">
						${duration ? `<span class="pc-card__duration">${duration}</span>` : ""}
					</div>
				</div>
				<div class="pc-card__content">
					<p class="pc-card__type lighter">${strings.video}</p>
					<h5 class="pc-card__title">${item.title}</h5>
				</div>
			</a>`;
    }

    if (type === "Get-Together") {
        return `
			<a href="${pickGroupLabUrl(item)}" class="${baseClass} pc-card--group-lab">
				${generateGroupLabCardBody(item, locale)}
			</a>`;
    }

    if (type === "Article" || type === "Collection") {
        return `
			<a href="${item.webPermalink}" class="${baseClass} pc-card--article">
				<div class="pc-card__media">
					<div class="pc-card__image-container">
						<img class="pc-card__image" src="${imageUrl}" alt="${item.title}">
					</div>
				</div>
				<div class="pc-card__content">
					<p class="pc-card__type lighter">${strings.article}</p>
					<h5 class="pc-card__title">${item.title}</h5>
				</div>
			</a>`;
    }

    if (type === "Lab by Appointment") {
        const {
            month,
            day
        } = formatCalendarDate(item.startTime, DATE_LOCALE_MAP[locale] ?? "en");
        const timeRange = formatTimeRange(item.startTime, item.endTime, locale);
        const eventName = formatEventName(item.eventId);
        const duration = item.signupInformation ?.appointmentDurationMinutes;
        return `
			<a href="${item.webPermalink}" class="${baseClass} pc-card--lab">
				<div class="pc-card__event-media">
					<div class="pc-card__calendar pc-card__calendar--lab">
						<span class="pc-card__calendar-month">${month}</span>
						<span class="pc-card__calendar-day">${day}</span>
					</div>
					${eventName ? `<span class="pc-card__lab-event">${eventName}</span>` : ""}
				</div>
				<div class="pc-card__content">
					<p class="pc-card__type lighter">${strings.labByAppointment}</p>
					<h5 class="pc-card__title">${item.title}</h5>
					<div class="pc-card__lab-meta">
						${timeRange ? `<p class="pc-card__lab-time">${timeRange}</p>` : ""}
						${duration ? `<p class="pc-card__lab-duration">${duration} min appointment</p>` : ""}
					</div>
				</div>
			</a>`;
    }

    // Event / session
    const {
        month,
        day
    } = formatCalendarDate(item.startDate, DATE_LOCALE_MAP[locale] ?? "en");
    return `
		<a href="${item.webPermalink}" class="${baseClass} pc-card--event">
			<div class="pc-card__event-media">
				<div class="pc-card__calendar">
					<span class="pc-card__calendar-month">${month}</span>
					<span class="pc-card__calendar-day">${day}</span>
				</div>
			</div>
			<div class="pc-card__content">
				<p class="pc-card__type lighter">${strings.event}</p>
				<h5 class="pc-card__title">${item.title}</h5>
			</div>
		</a>`;
}

/* ========== View — DOM Population ========== */

function populateGrid(containerId, items, spanClass, locale) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = items.map((item) => generateGridCard(item, spanClass, locale)).join("");
    container.setAttribute("data-loading", "false");
}

function pickNPerType(items, n) {
    const counts = {};
    const picked = [];
    for (const item of items) {
        const key = item.type === "Video" && item.eventId === "meet-with-apple" ? "Session" :
            item.type === "Get-Together" ? "Group Lab" :
            item.type;
        counts[key] = (counts[key] ?? 0);
        if (counts[key] < n) {
            counts[key]++;
            picked.push(item);
        }
    }
    return picked;
}

function renderGroupLabs(items, locale) {
    const cardSet = document.querySelector("#gallery-0 .sc-gallery__card-set");
    if (!cardSet) return;
    const now = Date.now();
    const upcoming = items.filter((item) => item.endTime && new Date(item.endTime).getTime() > now);
    cardSet.innerHTML = upcoming.map((item) => generateGroupLabSectionCard(item, locale)).join("");
    const gallery = document.getElementById("gallery-0");
    gallery.setAttribute("data-loading", "false");
    gallery.removeAttribute("data-gallery-initialized");
    window.dispatchEvent(new CustomEvent("galleryContentUpdated"));
}

/* ========== Meet with Apple Events ========== */

const COUNTDOWN_BADGE_STRINGS = {
    en: {
        day: (n) => `In ${n} ${n === 1 ? "day" : "days"}`
    },
    jp: {
        day: (n) => `あと${n}日で開催`
    },
    cn: {
        day: (n) => `${n} 天后`
    },
    kr: {
        day: (n) => `${n}일 후`
    },
};

function formatCountdownBadge(startStr, locale, now = Date.now()) {
    if (!startStr) return null;
    const start = new Date(startStr).getTime();
    if (isNaN(start)) return null;
    const diffMs = start - now;
    if (diffMs < 86400000) return null;
    const strings = COUNTDOWN_BADGE_STRINGS[locale ?? "en"];
    const diffDay = Math.round(diffMs / 86400000);
    return {
        label: strings.day(diffDay)
    };
}

const EVENT_STRINGS = {
    en: {
        inPersonSession: "In-person session",
        onlineSession: "Online session",
        inPersonAppointment: "In-person appointment",
        onlineAppointment: "Online appointment",
        session: "Session",
        languages: {
            en: "English",
            ja: "Japanese",
            zh_Hans: "Simplified Chinese",
            zh_Hant: "Traditional Chinese",
            ko: "Korean",
            pt_br: "Brazilian Portuguese",
            es: "Spanish",
            fr: "French",
            de: "German",
            it: "Italian",
            ar: "Arabic",
            hi: "Hindi",
        },
    },
    ja: {
        inPersonSession: "対面セッション",
        onlineSession: "オンラインセッション",
        inPersonAppointment: "対面アポイントメント",
        onlineAppointment: "オンラインアポイントメント",
        session: "セッション",
        languages: {
            en: "英語",
            ja: "日本語",
            zh_Hans: "中国語（簡体字）",
            zh_Hant: "中国語（繁体字）",
            ko: "韓国語",
            pt_br: "ポルトガル語（ブラジル）",
            es: "スペイン語",
            fr: "フランス語",
            de: "ドイツ語",
            it: "イタリア語",
            ar: "アラビア語",
            hi: "ヒンディー語",
        },
    },
    zh_Hans: {
        inPersonSession: "线下活动",
        onlineSession: "线上活动",
        inPersonAppointment: "线下预约",
        onlineAppointment: "线上预约",
        session: "活动",
        languages: {
            en: "英语",
            ja: "日语",
            zh_Hans: "中文（简体）",
            zh_Hant: "中文（繁体）",
            ko: "韩语",
            pt_br: "葡萄牙语（巴西）",
            es: "西班牙语",
            fr: "法语",
            de: "德语",
            it: "意大利语",
            ar: "阿拉伯语",
            hi: "印地语",
        },
    },
    ko: {
        inPersonSession: "오프라인 세션",
        onlineSession: "온라인 세션",
        inPersonAppointment: "오프라인 상담",
        onlineAppointment: "온라인 상담",
        session: "세션",
        languages: {
            en: "영어",
            ja: "일본어",
            zh_Hans: "중국어(간체)",
            zh_Hant: "중국어(번체)",
            ko: "한국어",
            pt_br: "포르투갈어(브라질)",
            es: "스페인어",
            fr: "프랑스어",
            de: "독일어",
            it: "이탈리아어",
            ar: "아랍어",
            hi: "힌디어",
        },
    },
};

function getEventStrings(locale) {
    const key = DATE_LOCALE_MAP[locale] ?? "en";
    return EVENT_STRINGS[key] ?? EVENT_STRINGS.en;
}

function mapConferenceType(conferenceTypes, contentType, strings) {
    const type = conferenceTypes ?.[0];
    if (!type) return strings.session;
    if (contentType === "consultation") {
        return type === "inperson" ? strings.inPersonAppointment : strings.onlineAppointment;
    }
    switch (type) {
        case "inperson":
            return strings.inPersonSession;
        case "webex":
        case "eventURL":
            return strings.onlineSession;
        default:
            return strings.session;
    }
}

function mapLanguage(languageCode, strings) {
    if (!languageCode) return "";
    return strings.languages[languageCode] || languageCode;
}

async function fetchUpcomingEvents() {
    const useDummy = !window.location.hostname.includes("developer");
    if (useDummy) {
        try {
            const r = await fetch("/design/scripts/eventData.json");
            if (!r.ok) return [];
            const data = await r.json();
            return data.events || [];
        } catch (err) {
            console.error("Dummy events fetch failed:", err);
            return [];
        }
    }
    const startDate = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
    const body = {
        filters: [{
            field: "eventDate",
            type: "date",
            arguments: [startDate, "2030-01-01T00:00:00Z"]
        }],
        pageNumber: 1,
        pageSize: 10,
        sort: [{
            field: "startDate",
            order: "ASC"
        }],
    };
    try {
        const r = await fetch("/services-public/event/developer/eventList", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body),
        });
        if (!r.ok) return [];
        const data = await r.json();
        return data.events || [];
    } catch (err) {
        console.error("Upcoming events fetch failed:", err);
        return [];
    }
}

function pickEventName(event, locale) {
    const locs = event.localizations ?? {};
    return locs[locale] ?.name || locs.en ?.name || locs[event.deliveryLanguage] ?.name || Object.values(locs)[0] ?.name || "";
}

function generateMeetWithAppleCard(event, locale) {
    const strings = getEventStrings(locale);
    const name = pickEventName(event, locale);
    const dateLocale = DATE_LOCALE_MAP[locale] ?? "en";
    const date = formatEventDate(event.startDate, event.endDate, dateLocale);
    const badge = formatCountdownBadge(event.startDate, locale);
    const url = `/events/view/${event.id}/dashboard`;

    const contentType = event.contents ?.[0] ?.type || "presentation";
    const sessionType = mapConferenceType(event.conferenceTypes, contentType, strings);
    const dateLine = [date, sessionType].filter(Boolean).join(" · ");

    const locName = event.location ?.name || "";
    const locCity = event.location ?.city || "";
    const location = [locName, locCity].filter(Boolean).join(", ");
    const language = mapLanguage(event.deliveryLanguage, strings);
    const metaLines = [location, language].filter(Boolean).join("<br>");

    return `
		<li role="listitem" class="sc-gallery__item">
			<a href="${url}" class="sc-gallery__card pc-card tile tile-rounded tile-full pc-card--group-lab pc-card--group-lab-section">
				<div class="pc-card__gl-top">
					<div class="pc-card__gl-top-row">
						${badge ? `<span class="badge badge-reduced pc-card__badge">${badge.label}</span>` : ""}
					</div>
					<h5 class="pc-card__title">${name}</h5>
				</div>
				${dateLine ? `<p class="pc-card__gl-datetime lighter">${dateLine}</p>` : ""}
				${metaLines ? `<p class="pc-card__gl-meta smaller lighter">${metaLines}</p>` : ""}
			</a>
		</li>`;
}

function renderMeetWithAppleEvents(events, locale) {
    const cardSet = document.querySelector("#gallery-4 .sc-gallery__card-set");
    if (!cardSet) return;
    const now = Date.now();
    const upcoming = events.filter((e) => e.startDate && new Date(e.startDate).getTime() - now >= 86400000);
    if (!upcoming.length) {
        document.querySelector(".section-meet-with-apple") ?.classList.add("hidden");
        return;
    }
    cardSet.innerHTML = upcoming.map((e) => generateMeetWithAppleCard(e, locale)).join("");
    const gallery = document.getElementById("gallery-4");
    gallery.setAttribute("data-loading", "false");
    gallery.removeAttribute("data-gallery-initialized");
    window.dispatchEvent(new CustomEvent("galleryContentUpdated"));
}

function renderPersonalizedContent(items, locale) {
    const galleryCardSet = document.querySelector("#gallery-1 .sc-gallery__card-set");
    if (galleryCardSet) {
        const picked = pickNPerType(items, 4);
        const typeOrder = {
            Video: 0,
            Article: 1,
            Collection: 1
        };
        const sorted = [...picked].sort((a, b) => (typeOrder[a.type] ?? 99) - (typeOrder[b.type] ?? 99));
        galleryCardSet.innerHTML = sorted.map((item) => generateGalleryCard(item, locale)).join("");
        const gallery = document.getElementById("gallery-1");
        gallery.setAttribute("data-loading", "false");
        gallery.removeAttribute("data-gallery-initialized");
        window.dispatchEvent(new CustomEvent("galleryContentUpdated"));
    }

    // Grids
    populateGrid("grid-4up", items.slice(0, 4), "large-span-3 medium-span-6 small-span-12", locale);
    populateGrid("grid-3up", items.slice(0, 3), "large-span-4 medium-span-6 small-span-12", locale);
    populateGrid("grid-2up", items.slice(0, 2), "large-span-6 medium-span-6 small-span-12", locale);
}

/* ========== CTA State ========== */

function showCtaState(reason) {
    const recommendationsEyebrow = document.querySelector('#personalized-eyebrow [data-eyebrow="recommendations"]');
    const ctaEyebrow = document.querySelector('#personalized-eyebrow [data-eyebrow="cta"]');
    const cta = document.getElementById("personalized-cta");
    const events = document.getElementById("personalized-events");
    if (recommendationsEyebrow) recommendationsEyebrow.classList.add("hidden");
    if (ctaEyebrow) ctaEyebrow.classList.remove("hidden");
    if (cta) cta.classList.remove("hidden");
    if (events) events.classList.add("hidden");
    document.querySelectorAll("[data-cta-state]").forEach((el) => {
        el.classList.toggle("hidden", el.dataset.ctaState !== reason);
    });
}

/* ========== Controller ========== */

async function init() {
    const locale = getLocale();

    const groupLabsPromise = fetchGroupLabs(locale, {
            eventId: "wwdc2026"
        })
        .then((items) => renderGroupLabs(items, locale))
        .catch((err) => {
            console.error("Group labs error:", err);
            document.querySelector(".section-group-labs") ?.classList.add("hidden");
        });

    const meetWithApplePromise = fetchUpcomingEvents()
        .then((events) => renderMeetWithAppleEvents(events, locale))
        .catch((err) => {
            console.error("Meet with Apple error:", err);
            document.querySelector(".section-meet-with-apple") ?.classList.add("hidden");
        });

    const session = await fetchSessionInfo();
    if (!session) {
        showCtaState("signed-out");
        await Promise.all([groupLabsPromise, meetWithApplePromise]);
        return;
    }

    document.getElementById("your-schedule-link") ?.classList.remove("hidden");

    const profile = await fetchUserProfile();
    const topics = profile ?.topic ?? [];
    if (!topics.length) {
        showCtaState("no-topics");
        await Promise.all([groupLabsPromise, meetWithApplePromise]);
        return;
    }

    const options = {
        types: ["video", "collection"],
        limit: 10,
        afterPublishDate: "2026-01-01T00:00:00Z",
    };

    const personalizedPromise = fetchPersonalizedContent(topics, locale, options)
        .then((items) => renderPersonalizedContent(items, locale))
        .catch((err) => {
            console.error("Personalization error:", err);
            document.querySelector(".section-top-picks") ?.classList.add("hidden");
        });

    await Promise.all([personalizedPromise, groupLabsPromise, meetWithApplePromise]);
}


document.addEventListener("DOMContentLoaded", init);