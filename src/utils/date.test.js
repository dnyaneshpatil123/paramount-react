import { describe, expect, it } from "vitest";

import { formatDate, formatYear, getReleaseDate } from "./date";

describe("formatDate", () => {
    it("formats valid ISO dates", () => {
        expect(formatDate("2024-06-14")).toBe("Jun 14, 2024");
    });

    it("returns an empty string for missing or invalid values", () => {
        expect(formatDate(undefined)).toBe("");
        expect(formatDate("")).toBe("");
        expect(formatDate("not-a-date")).toBe("");
    });
});

describe("formatYear", () => {
    it("returns only the year", () => {
        expect(formatYear("2024-06-14")).toBe("2024");
        expect(formatYear(undefined)).toBe("");
    });
});

describe("getReleaseDate", () => {
    it("prefers release_date for movies", () => {
        expect(
            getReleaseDate({
                release_date: "2024-01-01",
                first_air_date: "2023-01-01",
            })
        ).toBe("2024-01-01");
    });

    it("falls back to first_air_date for TV shows", () => {
        expect(getReleaseDate({ first_air_date: "2023-05-02" })).toBe(
            "2023-05-02"
        );
    });

    it("returns an empty string when neither exists", () => {
        expect(getReleaseDate({})).toBe("");
        expect(getReleaseDate(null)).toBe("");
    });
});
