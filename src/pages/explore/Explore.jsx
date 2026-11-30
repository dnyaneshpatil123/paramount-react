import { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import InfiniteScroll from "react-infinite-scroll-component";
import Select from "react-select";

import "./style.scss";

import useFetch from "../../hooks/useFetch";
import { fetchDataFromApi } from "../../utils/api";
import ContentWrapper from "../../components/contentWrapper/ContentWrapper";
import MovieCard from "../../components/movieCard/MovieCard";
import Spinner from "../../components/spinner/Spinner";

const sortbyData = [
    { value: "popularity.desc", label: "Popularity Descending" },
    { value: "popularity.asc", label: "Popularity Ascending" },
    { value: "vote_average.desc", label: "Rating Descending" },
    { value: "vote_average.asc", label: "Rating Ascending" },
    {
        value: "primary_release_date.desc",
        label: "Release Date Descending",
    },
    { value: "primary_release_date.asc", label: "Release Date Ascending" },
    { value: "original_title.asc", label: "Title (A-Z)" },
];

const Explore = () => {
    const { mediaType } = useParams();
    const [data, setData] = useState(null);
    const [pageNum, setPageNum] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [genre, setGenre] = useState(null);
    const [sortby, setSortby] = useState(null);

    const filtersRef = useRef({});
    const requestId = useRef(0);
    const fetchingMore = useRef(false);

    const { data: genresData } = useFetch(`/genre/${mediaType}/list`);

    const fetchInitialData = useCallback(async () => {
        const currentRequest = ++requestId.current;
        setLoading(true);
        setError(false);

        try {
            const res = await fetchDataFromApi(
                `/discover/${mediaType}`,
                filtersRef.current
            );
            if (currentRequest !== requestId.current) return;
            setData(res);
            setPageNum(2);
        } catch {
            if (currentRequest !== requestId.current) return;
            setData(null);
            setError(true);
        } finally {
            if (currentRequest === requestId.current) setLoading(false);
        }
    }, [mediaType]);

    const fetchNextPageData = async () => {
        if (loading || fetchingMore.current) return;
        fetchingMore.current = true;
        const currentRequest = requestId.current;

        try {
            const res = await fetchDataFromApi(`/discover/${mediaType}`, {
                ...filtersRef.current,
                page: pageNum,
            });
            if (currentRequest !== requestId.current) return;

            setData((prev) => ({
                ...(prev || res),
                results: [...(prev?.results || []), ...(res.results || [])],
                page: res.page,
                total_pages: res.total_pages ?? prev?.total_pages,
                total_results: res.total_results ?? prev?.total_results,
            }));
            setPageNum((prev) => prev + 1);
        } catch {
            if (currentRequest !== requestId.current) return;
            setError(true);
        } finally {
            fetchingMore.current = false;
        }
    };

    useEffect(() => {
        filtersRef.current = {};
        setData(null);
        setPageNum(1);
        setSortby(null);
        setGenre(null);
        fetchInitialData();

        return () => {
            // Invalidate any in-flight request when the media type changes.
            requestId.current += 1;
        };
    }, [fetchInitialData]);

    const onChange = (selectedItems, action) => {
        if (action.name === "sortby") {
            setSortby(selectedItems);
            if (action.action !== "clear") {
                filtersRef.current.sort_by = selectedItems.value;
            } else {
                delete filtersRef.current.sort_by;
            }
        }

        if (action.name === "genres") {
            setGenre(selectedItems);
            if (action.action !== "clear") {
                filtersRef.current.with_genres = selectedItems
                    .map((g) => g.id)
                    .join(",");
            } else {
                delete filtersRef.current.with_genres;
            }
        }

        setData(null);
        setPageNum(1);
        fetchInitialData();
    };

    const totalPages = data?.total_pages;
    const hasMore = !error && Boolean(totalPages) && pageNum <= totalPages;
    const showInitialSpinner = loading && !data;
    const noResults = !loading && !error && !data?.results?.length;

    return (
        <div className="explorePage">
            <ContentWrapper>
                <div className="pageHeader">
                    <div className="pageTitle">
                        {mediaType === "tv"
                            ? "Explore TV Shows"
                            : "Explore Movies"}
                    </div>
                    <div className="filters">
                        <Select
                            isMulti
                            name="genres"
                            value={genre}
                            closeMenuOnSelect={false}
                            options={genresData?.genres || []}
                            getOptionLabel={(option) => option.name}
                            getOptionValue={(option) => String(option.id)}
                            onChange={onChange}
                            placeholder="Select genres"
                            className="react-select-container genresDD"
                            classNamePrefix="react-select"
                        />
                        <Select
                            name="sortby"
                            value={sortby}
                            options={sortbyData}
                            onChange={onChange}
                            isClearable
                            placeholder="Sort by"
                            className="react-select-container sortbyDD"
                            classNamePrefix="react-select"
                        />
                    </div>
                </div>
                {showInitialSpinner && <Spinner initial />}
                {!showInitialSpinner && (
                    <>
                        {error && !data?.results?.length ? (
                            <span className="resultNotFound">
                                Something went wrong. Please try again.
                            </span>
                        ) : noResults ? (
                            <span className="resultNotFound">
                                Sorry, Results not found!
                            </span>
                        ) : (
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
                                            key={`${
                                                item.media_type || mediaType
                                            }-${item.id}`}
                                            data={item}
                                            mediaType={mediaType}
                                        />
                                    );
                                })}
                            </InfiniteScroll>
                        )}
                    </>
                )}
            </ContentWrapper>
        </div>
    );
};

export default Explore;
