import { beforeEach, describe, expect, it, vi } from "vitest";
import axios from "axios";

import { fetchDataFromApi } from "./api";

vi.mock("axios");

describe("fetchDataFromApi", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("returns the response data", async () => {
        axios.get.mockResolvedValue({ data: { results: [] } });

        const result = await fetchDataFromApi("/movie/upcoming", { page: 1 });

        expect(result).toEqual({ results: [] });
        expect(axios.get).toHaveBeenCalledWith(
            "https://api.themoviedb.org/3/movie/upcoming",
            expect.objectContaining({ params: { page: 1 } })
        );
    });

    it("propagates request errors to the caller", async () => {
        axios.get.mockRejectedValue(new Error("network down"));

        await expect(fetchDataFromApi("/broken")).rejects.toThrow(
            "network down"
        );
    });

    it("passes an abort signal through to axios", async () => {
        const controller = new AbortController();
        axios.get.mockResolvedValue({ data: {} });

        await fetchDataFromApi("/movie/1", undefined, {
            signal: controller.signal,
        });

        expect(axios.get).toHaveBeenCalledWith(
            "https://api.themoviedb.org/3/movie/1",
            expect.objectContaining({ signal: controller.signal })
        );
    });
});
