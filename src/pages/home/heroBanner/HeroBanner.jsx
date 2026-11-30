import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import "./style.scss";

import useFetch from "../../../hooks/useFetch";
import { getImageUrl } from "../../../utils/image";

import Img from "../../../components/lazyLoadImage/Img";
import ContentWrapper from "../../../components/contentWrapper/ContentWrapper";

const HeroBanner = () => {
    const [background, setBackground] = useState("");
    const [query, setQuery] = useState("");
    const navigate = useNavigate();
    const { url } = useSelector((state) => state.home);
    const { data, loading } = useFetch("/movie/upcoming");

    useEffect(() => {
        const results = data?.results;
        if (!results?.length || !url.backdrop) return;

        const item = results[Math.floor(Math.random() * results.length)];
        if (item?.backdrop_path) {
            setBackground(getImageUrl(url.backdrop, item.backdrop_path));
        }
    }, [data, url.backdrop]);

    const search = () => {
        const trimmedQuery = query.trim();
        if (trimmedQuery.length > 0) {
            navigate(`/search/${encodeURIComponent(trimmedQuery)}`);
        }
    };

    const searchQueryHandler = (event) => {
        if (event.key === "Enter") {
            search();
        }
    };

    return (
        <div className="heroBanner">
            {!loading && background && (
                <div className="backdrop-img">
                    <Img src={background} />
                </div>
            )}

            <div className="opacity-layer"></div>
            <ContentWrapper>
                <div className="heroBannerContent">
                    <span className="title">Welcome.</span>
                    <span className="subTitle">
                        Millions of movies, TV shows and people to discover.
                        Explore now.
                    </span>
                    <div className="searchInput">
                        <input
                            type="text"
                            placeholder="Search for a movie or tv show...."
                            aria-label="Search for a movie or TV show"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyUp={searchQueryHandler}
                        />
                        <button type="button" onClick={search}>
                            Search
                        </button>
                    </div>
                </div>
            </ContentWrapper>
        </div>
    );
};

export default HeroBanner;
