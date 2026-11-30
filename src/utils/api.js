import axios from "axios";

const BASE_URL = "https://api.themoviedb.org/3";
const TMDB_TOKEN = import.meta.env.VITE_APP_TMDB_TOKEN;

const headers = {
    Authorization: "bearer " + TMDB_TOKEN,
};

/**
 * Fetch data from the TMDB API.
 *
 * Errors are intentionally propagated so callers can react to them (show an
 * error state, retry, etc.) instead of silently receiving an AxiosError as if
 * it were valid data.
 */
export const fetchDataFromApi = async (url, params, options = {}) => {
    const { data } = await axios.get(BASE_URL + url, {
        headers,
        params,
        signal: options.signal,
    });
    return data;
};
