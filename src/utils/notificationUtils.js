/**
 * Calculates duration in milliseconds based on text length.
 * @param {string|array} message 
 * @returns {number} duration in ms
 */
export const calculateNotificationDuration = (message) => {
    const text = Array.isArray(message) ? message.join(" ") : message;
    const charCount = text.length;

    // Base time: 3000ms (3 seconds)
    // Extra time: 50ms per character
    // Max time: 10,000ms (10 seconds) so it doesn't stay forever
    const duration = 3000 + (charCount * 50);

    return Math.min(duration, 10000);
};