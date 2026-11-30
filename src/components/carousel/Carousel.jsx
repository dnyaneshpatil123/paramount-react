import { useRef } from "react";
import PropTypes from "prop-types";
import {
    BsFillArrowLeftCircleFill,
    BsFillArrowRightCircleFill,
} from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import ContentWrapper from "../contentWrapper/ContentWrapper";
import Img from "../lazyLoadImage/Img";
import PosterFallback from "../../assets/no-poster.png";
import CircleRating from "../circleRating/CircleRating";
import Genres from "../genres/Genres";
import { getImageUrl } from "../../utils/image";
import { formatDate, getReleaseDate } from "../../utils/date";

import "./style.scss";

const Carousel = ({ data, loading, endpoint, title }) => {
    const carouselContainer = useRef();
    const { url } = useSelector((state) => state.home);
    const navigate = useNavigate();

    const navigation = (dir) => {
        const container = carouselContainer.current;
        if (!container) return;

        const scrollAmount =
            dir === "left"
                ? container.scrollLeft - (container.offsetWidth + 20)
                : container.scrollLeft + (container.offsetWidth + 20);

        container.scrollTo({
            left: scrollAmount,
            behavior: "smooth",
        });
    };

    const onItemKeyDown = (event, mediaType, id) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            navigate(`/${mediaType}/${id}`);
        }
    };

    const onArrowKeyDown = (event, dir) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            navigation(dir);
        }
    };

    const skItem = () => {
        return (
            <div className="skeletonItem">
                <div className="posterBlock skeleton"></div>
                <div className="textBlock">
                    <div className="title skeleton"></div>
                    <div className="date skeleton"></div>
                </div>
            </div>
        );
    };

    return (
        <div className="carousel">
            <ContentWrapper>
                {title && <div className="carouselTitle">{title}</div>}
                <BsFillArrowLeftCircleFill
                    className="carouselLeftNav arrow"
                    role="button"
                    tabIndex={0}
                    aria-label="Scroll carousel left"
                    onClick={() => navigation("left")}
                    onKeyDown={(event) => onArrowKeyDown(event, "left")}
                />
                <BsFillArrowRightCircleFill
                    className="carouselRighttNav arrow"
                    role="button"
                    tabIndex={0}
                    aria-label="Scroll carousel right"
                    onClick={() => navigation("right")}
                    onKeyDown={(event) => onArrowKeyDown(event, "right")}
                />
                {!loading ? (
                    <div className="carouselItems" ref={carouselContainer}>
                        {data?.map((item) => {
                            const posterUrl =
                                getImageUrl(url.poster, item.poster_path) ||
                                PosterFallback;
                            const mediaType = item.media_type || endpoint;
                            const releaseDate = getReleaseDate(item);
                            return (
                                <div
                                    key={`${mediaType}-${item.id}`}
                                    className="carouselItem"
                                    role="button"
                                    tabIndex={0}
                                    onClick={() =>
                                        navigate(`/${mediaType}/${item.id}`)
                                    }
                                    onKeyDown={(event) =>
                                        onItemKeyDown(event, mediaType, item.id)
                                    }
                                >
                                    <div className="posterBlock">
                                        <Img
                                            src={posterUrl}
                                            alt={item.title || item.name || ""}
                                        />
                                        <CircleRating
                                            rating={item.vote_average}
                                        />
                                        <Genres
                                            data={(item.genre_ids || []).slice(
                                                0,
                                                2
                                            )}
                                        />
                                    </div>
                                    <div className="textBlock">
                                        <span className="title">
                                            {item.title || item.name}
                                        </span>
                                        <span className="date">
                                            {formatDate(releaseDate)}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="loadingSkeleton">
                        {skItem()}
                        {skItem()}
                        {skItem()}
                        {skItem()}
                        {skItem()}
                    </div>
                )}
            </ContentWrapper>
        </div>
    );
};

Carousel.propTypes = {
    data: PropTypes.arrayOf(PropTypes.object),
    loading: PropTypes.bool,
    endpoint: PropTypes.string,
    title: PropTypes.string,
};

Carousel.defaultProps = {
    data: [],
    loading: false,
    endpoint: "",
    title: "",
};

export default Carousel;
