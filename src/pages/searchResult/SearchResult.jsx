import { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import InfiniteScroll from "react-infinite-scroll-component";

import "./style.scss";

import { fetchDataFromApi } from "../../utils/api";
import ContentWrapper from "../../components/contentWrapper/ContentWrapper";
import MovieCard from "../../components/movieCard/MovieCard";
import Spinner from "../../components/spinner/Spinner";

const SearchResult = () => {
    const { query } = useParams();
    const [data, setData] = useState(null);
    const [pageNum, setPageNum] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const requestId = useRef(0);
    const fetchingMore = useRef(false);

    const fetchPage = useCallback(
        async (page, replace) => {
            const currentRequest = ++requestId.current;
            if (replace) setLoading(true);
            setError(false);

            try {
                const res = await fetchDataFromApi("/search/multi", {
                    query,
                    page,
                });
                if (currentRequest !== requestId.current) return;

                setData((prev) => {
                    if (replace || !prev?.results) return res;
                    return {
                        ...prev,
                        results: [...prev.results, ...(res.results || [])],
                        page: res.page,
                        total_pages: res.total_pages,
                        total_results: res.total_results,
                    };
                });
                setPageNum(page + 1);
            } catch {
                if (currentRequest !== requestId.current) return;
                setError(true);
            } finally {
                if (currentRequest === requestId.current) setLoading(false);
            }
        },
        [query]
    );

    useEffect(() => {
        setData(null);
        setPageNum(1);
        fetchPage(1, true);

        return () => {
            // Invalidate any in-flight request when the query changes/unmounts.
            requestId.current += 1;
        };
    }, [fetchPage]);

    const fetchNextPageData = async () => {
        if (loading || fetchingMore.current) return;
        fetchingMore.current = true;
        try {
            await fetchPage(pageNum, false);
        } finally {
            fetchingMore.current = false;
        }
    };

    const totalResults = data?.total_results ?? 0;
    const hasMore =
        !error && Boolean(data?.total_pages) && pageNum <= data.total_pages;
    const showInitialSpinner = loading && !data;
    const noResults = !loading && !error && !data?.results?.length;

    return (
        <div className="searchResultsPage">
            {showInitialSpinner && <Spinner initial />}
            {!showInitialSpinner && (
                <ContentWrapper>
                    {error && !data?.results?.length ? (
                        <div className="no_result">
                            <span className="resultNotFound">
                                Something went wrong. Please try again.
                            </span>
                        </div>
                    ) : noResults ? (
                        <div className="no_result">
                            <span className="resultNotFound">
                                No results! Try again...
                            </span>
                        </div>
                    ) : (
                        <>
                            <div className="pageTitle">
                                {`Search ${
                                    totalResults > 1 ? "results" : "result"
                                } of '${query}'`}
                            </div>
                            <InfiniteScroll
                                className="content"
                                dataLength={data?.results?.length || 0}
                                next={fetchNextPageData}
                                hasMore={hasMore}
                                loader={<Spinner />}
                            >
                                {data?.results?.map((item) => {
                                    if (item.media_type === "person")
                                        return null;
                                    return (
                                        <MovieCard
                                            key={`${item.media_type}-${item.id}`}
                                            data={item}
                                            fromSearch
                                        />
                                    );
                                })}
                            </InfiniteScroll>
                        </>
                    )}
                </ContentWrapper>
            )}
        </div>
    );
};

export default SearchResult;
