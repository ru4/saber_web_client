import dayjs from 'dayjs';

/**
 * Strips time from a Date object or string
 * returns YYYY-MM-DD
 */
export function removeTime(date) {
    if (!date) return '';
    return dayjs(date).format('YYYY-MM-DD');
}

/**
 * Formats date to ISO-like format for your API
 */
export function formate_datetime(date) {
    const d = dayjs(date);

    if (d.isValid()) {
        // This matches your previous Option 3 / API requirement
        return d.format('YYYY-MM-DDTHH:mm:ss');
    }

    return date;
}

/**
 * Checks if the app is running within the Tauri WebView
 */
export function isTauri() {
    return typeof window !== 'undefined' && window.__TAURI__ !== undefined;
}

/**
 * Returns a simple date string using Intl (Standard browser API)
 */
export function get_date(date) {
    if (!date) return '';
    // 'en-CA' results in YYYY-MM-DD
    return new Intl.DateTimeFormat('en-CA').format(new Date(date));
}

/**
 * Formats a string into chunks of 3 separated by hyphens (e.g., ABC-DEF-GHI)
 */
export function get_issue_uid(val) {
    if (typeof val !== 'string') return '';
    const matches = val.match(/.{1,3}/g);
    return matches ? matches.join('-') : '';
}


export function getFileName(url) {
    if (!url) return "";
    try {
        // 1. Parse the URL to ignore query parameters (?Signature=...)
        const pathname = new URL(url).pathname;
        // 2. Get the last segment (the filename)
        const filename = pathname.substring(pathname.lastIndexOf("/") + 1);
        // 3. Decode characters like %20 into spaces
        return decodeURIComponent(filename);
    } catch {
        return "ملف"; // Fallback name in Arabic
    }
};


// Helper function for debouncing
export function debounce(fn, delay) {
    let timeout;
    return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => fn(...args), delay);
    };
}