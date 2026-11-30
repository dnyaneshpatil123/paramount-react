export const DEFAULT_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";

/**
 * Build an absolute TMDB image URL.
 *
 * Returns `fallback` when the path is missing so callers never render
 * `undefined/...` URLs while the API configuration is still loading.
 */
export const getImageUrl = (baseUrl, path, fallback = null) => {
    if (!path) return fallback;
    return `${baseUrl || DEFAULT_IMAGE_BASE_URL}${path}`;
};
