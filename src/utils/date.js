import dayjs from "dayjs";

/**
 * Format a TMDB date string, returning an empty string for missing or invalid
 * values instead of the literal "Invalid Date".
 */
export const formatDate = (value, format = "MMM D, YYYY") => {
    if (!value) return "";
    const date = dayjs(value);
    return date.isValid() ? date.format(format) : "";
};

export const formatYear = (value) => formatDate(value, "YYYY");

/**
 * Movies use `release_date` while TV shows use `first_air_date`.
 */
export const getReleaseDate = (item) =>
    item?.release_date || item?.first_air_date || "";
