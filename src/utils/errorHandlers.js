// src/utils/errorHandlers.js

export const formatErrorMessage = (errorResponse) => {
    if (!errorResponse) return "حدث خطأ ما!";

    // 1. Handle our new Django "Hybrid" format
    if (errorResponse.full_messages && Array.isArray(errorResponse.full_messages)) {
        return errorResponse.full_messages; // Returns the array of Arabic verbose strings
    }

    // 2. Handle DRF "detail" (e.g., 403 Forbidden, 401 Unauthorized)
    if (errorResponse.detail) return errorResponse.detail;

    // 3. Handle raw string errors
    if (typeof errorResponse === "string") return errorResponse;

    // 4. Fallback for old-style object errors { field: ["msg"] }
    // We map through the object and join keys/values
    return Object.entries(errorResponse).map(([key, value]) => {
        const msgs = Array.isArray(value) ? value.join(", ") : value;
        return `${key}: ${msgs}`;
    });
};