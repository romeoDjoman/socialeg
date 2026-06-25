// Localized month names
const MONTH_NAMES = {
    en: [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ],
    ja: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
    zh_Hans: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
    ko: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
};

/**
 * Format a single date according to locale
 * @param {Date} date - Date object in user's timezone
 * @param {string} locale - Locale code (en, ja, zh_Hans, ko)
 * @returns {string} Formatted date string
 */
export function formatSingleDate(date, locale = "en") {
    const month = date.getMonth();
    const day = date.getDate();
    const year = date.getFullYear();

    switch (locale) {
        case "ja":
            // Format: 2025年11月18日
            return `${year}年${MONTH_NAMES.ja[month]}月${day}日`;

        case "zh_Hans":
            // Format: 2025 年 11 月 18 日
            return `${year} 年 ${MONTH_NAMES.zh_Hans[month]} 月 ${day} 日`;

        case "ko":
            // Format: 2025년 11월 18일
            return `${year}년 ${MONTH_NAMES.ko[month]}월 ${day}일`;

        default:
            // Format: November 18, 2025
            return `${MONTH_NAMES.en[month]} ${day}, ${year}`;
    }
}

/**
 * Format an event date or date range according to locale
 * Converts UTC dates from API to user's browser timezone
 * @param {string} startDateStr - ISO 8601 date string (UTC)
 * @param {string} endDateStr - ISO 8601 date string (UTC)
 * @param {string} locale - Locale code (en, ja, zh_Hans, ko)
 * @returns {string} Formatted date or date range string
 */
export function formatEventDate(startDateStr, endDateStr, locale = "en") {
    // Convert UTC dates to user's browser timezone
    const start = new Date(startDateStr);
    const end = new Date(endDateStr);

    // Check if it's a multi-day event (different dates, not just different times)
    const startDay = start.toLocaleDateString();
    const endDay = end.toLocaleDateString();

    if (startDay !== endDay) {
        // Multi-day event
        const startMonth = start.getMonth();
        const endMonth = end.getMonth();
        const startDayNum = start.getDate();
        const endDayNum = end.getDate();
        const year = start.getFullYear();

        switch (locale) {
            case "ja":
                if (startMonth === endMonth) {
                    // Same month: 2025年11月25-26日
                    return `${year}年${MONTH_NAMES.ja[startMonth]}月${startDayNum}-${endDayNum}日`;
                } else {
                    // Different months: 2025年11月30日-12月1日
                    return `${year}年${MONTH_NAMES.ja[startMonth]}月${startDayNum}日-${MONTH_NAMES.ja[endMonth]}月${endDayNum}日`;
                }

            case "zh_Hans":
                if (startMonth === endMonth) {
                    // Same month: 2025 年 11 月 25-26 日
                    return `${year} 年 ${MONTH_NAMES.zh_Hans[startMonth]} 月 ${startDayNum}-${endDayNum} 日`;
                } else {
                    // Different months: 2025 年 11 月 30 日 - 12 月 1 日
                    return `${year} 年 ${MONTH_NAMES.zh_Hans[startMonth]} 月 ${startDayNum} 日 - ${MONTH_NAMES.zh_Hans[endMonth]} 月 ${endDayNum} 日`;
                }

            case "ko":
                if (startMonth === endMonth) {
                    // Same month: 2025년 11월 25-26일
                    return `${year}년 ${MONTH_NAMES.ko[startMonth]}월 ${startDayNum}-${endDayNum}일`;
                } else {
                    // Different months: 2025년 11월 30일-12월 1일
                    return `${year}년 ${MONTH_NAMES.ko[startMonth]}월 ${startDayNum}일-${MONTH_NAMES.ko[endMonth]}월 ${endDayNum}일`;
                }

            default:
                // English
                if (startMonth === endMonth) {
                    // Same month: November 25-26, 2025
                    return `${MONTH_NAMES.en[startMonth]} ${startDayNum}-${endDayNum}, ${year}`;
                } else {
                    // Different months: November 30-December 1, 2025
                    return `${MONTH_NAMES.en[startMonth]} ${startDayNum}-${MONTH_NAMES.en[endMonth]} ${endDayNum}, ${year}`;
                }
        }
    }

    // Single day event
    return formatSingleDate(start, locale);
}

/**
 * Format a date for the calendar card widget
 * Returns a localized short month name and numeric day
 * @param {string} dateStr - ISO 8601 date string
 * @param {string} locale - Locale code (en, ja, zh_Hans, ko)
 * @returns {{ month: string, day: number|string }}
 */
export function formatCalendarDate(dateStr, locale = "en") {
    if (!dateStr) return {
        month: "",
        day: ""
    };
    const date = new Date(dateStr);
    if (isNaN(date)) return {
        month: "",
        day: ""
    };

    const intlLocaleMap = {
        ja: "ja-JP",
        zh_Hans: "zh-CN",
        ko: "ko-KR"
    };
    const intlLocale = intlLocaleMap[locale] ?? "en";

    return {
        month: new Intl.DateTimeFormat(intlLocale, {
            month: "short"
        }).format(date),
        day: date.getDate(),
    };
}