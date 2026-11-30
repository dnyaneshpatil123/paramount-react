import { createSlice } from "@reduxjs/toolkit";

import { DEFAULT_IMAGE_BASE_URL } from "../utils/image";

const defaultUrl = {
    backdrop: DEFAULT_IMAGE_BASE_URL,
    poster: DEFAULT_IMAGE_BASE_URL,
    profile: DEFAULT_IMAGE_BASE_URL,
};

export const homeSlice = createSlice({
    name: "home",
    initialState: {
        url: defaultUrl,
        genres: {},
    },
    reducers: {
        getApiConfiguration: (state, action) => {
            state.url = action.payload;
        },
        getGenres: (state, action) => {
            state.genres = action.payload;
        },
    },
});

// Action creators are generated for each case reducer function
export const { getApiConfiguration, getGenres } = homeSlice.actions;

export default homeSlice.reducer;
