import React from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import "./style.scss";
import Img from "../lazyLoadImage/Img";
import CircleRating from "../circleRating/CircleRating";
import Genres from "../genres/Genres";
import PosterFallback from "../../assets/no-poster.png";
import { getImageUrl } from "../../utils/image";
import { formatDate, getReleaseDate } from "../../utils/date";

const MovieCard = ({ data, fromSearch, mediaType }) => {
    const { url } = useSelector((state) => state.home);
    const navigate = useNavigate();
    const posterUrl =
        getImageUrl(url.poster, data.poster_path) || PosterFallback;
    const resolvedMediaType = data.media_type || mediaType;
    const releaseDate = getReleaseDate(data);

    const openDetails = () => {
        if (!resolvedMediaType) return;
        navigate(`/${resolvedMediaType}/${data.id}`);
    };

    const onKeyDown = (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openDetails();
        }
    };

    return (
        <div
            className="movieCard"
            role="button"
            tabIndex={0}
            onClick={openDetails}
            onKeyDown={onKeyDown}
        >
            <div className="posterBlock">
                <Img
                    className="posterImg"
                    src={posterUrl}
                    alt={data.title || data.name || ""}
                />
                {!fromSearch && (
                    <React.Fragment>
                        <CircleRating rating={data.vote_average} />
                        <Genres data={(data.genre_ids || []).slice(0, 2)} />
                    </React.Fragment>
                )}
            </div>
            <div className="textBlock">
                <span className="title">{data.title || data.name}</span>
                <span className="date">{formatDate(releaseDate)}</span>
            </div>
        </div>
    );
};

MovieCard.propTypes = {
    data: PropTypes.object.isRequired,
    fromSearch: PropTypes.bool,
    mediaType: PropTypes.string,
};

MovieCard.defaultProps = {
    fromSearch: false,
    mediaType: "",
};

export default MovieCard;
