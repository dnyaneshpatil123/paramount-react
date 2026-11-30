import { describe, expect, it } from "vitest";

import { DEFAULT_IMAGE_BASE_URL, getImageUrl } from "./image";

describe("getImageUrl", () => {
    it("joins the configured base URL and path", () => {
        expect(
            getImageUrl("https://image.tmdb.org/t/p/w500", "/poster.jpg")
        ).toBe("https://image.tmdb.org/t/p/w500/poster.jpg");
    });

    it("falls back to the default base URL", () => {
        expect(getImageUrl(undefined, "/poster.jpg")).toBe(
            `${DEFAULT_IMAGE_BASE_URL}/poster.jpg`
        );
    });

    it("returns the fallback when the path is missing", () => {
        expect(getImageUrl("https://example.com", null)).toBeNull();
        expect(getImageUrl("https://example.com", null, "fallback.png")).toBe(
            "fallback.png"
        );
    });
});
