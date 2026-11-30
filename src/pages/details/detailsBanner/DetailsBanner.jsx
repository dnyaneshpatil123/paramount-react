import React, { useState } from "react";
import PropTypes from "prop-types";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

import "./style.scss";

import ContentWrapper from "../../../components/contentWrapper/ContentWrapper";
import useFetch from "../../../hooks/useFetch";
import Genres from "../../../components/genres/Genres";
import CircleRating from "../../../components/circleRating/CircleRating";
import Img from "../../../components/lazyLoadImage/Img.jsx";
import PosterFallback from "../../../assets/no-poster.png";
import { PlayIcon } from "../Playbtn";
import VideoPopup from "../../../components/videoPopup/VideoPopup";
import { getImageUrl } from "../../../utils/image";
import { formatDate, formatYear, getReleaseDate } from "../../../utils/date";

const toHoursAndMinutes = (totalMinutes) => {
    if (!Number.isFinite(Number(totalMinutes))) return "";
    const minutesValue = Number(totalMinutes);
    const hours = Math.floor(minutesValue / 60);
    const minutes = minutesValue % 60;
    return `${hours}h${minutes > 0 ? ` ${minutes}m` : ""}`;
};

const DetailsBanner = ({ video, crew }) => {
    const [show, setShow] = useState(false);
    const [videoId, setVideoId] = useState(null);

    const { mediaType, id } = useParams();
    const { data, loading } = useFetch(`/${mediaType}/${id}`);

    const { url } = useSelector((state) => state.home);

    const _genres = data?.genres?.map((g) => g.id);

    const director = crew?.filter((f) => f.job === "Director");
    const writer = crew?.filter(
        (f) => f.job === "Screenplay" || f.job === "Story" || f.job === "Writer"
    );

    const releaseDate = getReleaseDate(data);
    const year = formatYear(releaseDate);
    const title = data?.name || data?.title;
    const runtime = data?.runtime || data?.episode_run_time?.[0];

    const openTrailer = () => {
        if (!video?.key) return;
        setVideoId(video.key);
        setShow(true);
    };

    const onPlayKeyDown = (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openTrailer();
        }
    };

    return (
        <div className="detailsBanner">
            {!loading ? (
                <>
                    {!!data && (
                        <React.Fragment>
                            {data.backdrop_path && (
                                <>
                                    <div className="backdrop-img">
                                        <Img
                                            src={getImageUrl(
                                                url.backdrop,
                                                data.backdrop_path
                                            )}
                                            alt=""
                                        />
                                    </div>
                                    <div className="opacity-layer"></div>
                                </>
                            )}
                            <ContentWrapper>
                                <div className="content">
                                    <div className="left">
                                        <Img
                                            className="posterImg"
                                            src={
                                                getImageUrl(
                                                    url.poster,
                                                    data.poster_path
                                                ) || PosterFallback
                                            }
                                            alt={title || ""}
                                        />
                                    </div>
                                    <div className="right">
                                        <div className="title">
                                            {`${title || ""}${
                                                year ? ` (${year})` : ""
                                            }`}
                                        </div>
                                        <div className="subtitle">
                                            {data.tagline}
                                        </div>

                                        <Genres data={_genres} />

                                        <div className="row">
                                            <CircleRating
                                                rating={data.vote_average}
                                            />
                                            {video?.key && (
                                                <div
                                                    className="playbtn"
                                                    role="button"
                                                    tabIndex={0}
                                                    aria-label="Watch trailer"
                                                    onClick={openTrailer}
                                                    onKeyDown={onPlayKeyDown}
                                                >
                                                    <PlayIcon />
                                                    <span className="text">
                                                        Watch Trailer
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        <div className="overview">
                                            <div className="heading">
                                                Overview
                                            </div>
                                            <div className="description">
                                                {data.overview}
                                            </div>
                                        </div>

                                        <div className="info">
                                            {data.status && (
                                                <div className="infoItem">
                                                    <span className="text bold">
                                                        Status:{" "}
                                                    </span>
                                                    <span className="text">
                                                        {data.status}
                                                    </span>
                                                </div>
                                            )}
                                            {releaseDate && (
                                                <div className="infoItem">
                                                    <span className="text bold">
                                                        Release Date:{" "}
                                                    </span>
                                                    <span className="text">
                                                        {formatDate(
                                                            releaseDate
                                                        )}
                                                    </span>
                                                </div>
                                            )}
                                            {runtime && (
                                                <div className="infoItem">
                                                    <span className="text bold">
                                                        Runtime:{" "}
                                                    </span>
                                                    <span className="text">
                                                        {toHoursAndMinutes(
                                                            runtime
                                                        )}
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        {director?.length > 0 && (
                                            <div className="info">
                                                <span className="text bold">
                                                    Director:{" "}
                                                </span>
                                                <span className="text">
                                                    {director.map((d, i) => (
                                                        <span
                                                            key={
                                                                d.credit_id ||
                                                                d.id ||
                                                                i
                                                            }
                                                        >
                                                            {d.name}
                                                            {director.length -
                                                                1 !==
                                                                i && ", "}
                                                        </span>
                                                    ))}
                                                </span>
                                            </div>
                                        )}

                                        {writer?.length > 0 && (
                                            <div className="info">
                                                <span className="text bold">
                                                    Writer:{" "}
                                                </span>
                                                <span className="text">
                                                    {writer.map((d, i) => (
                                                        <span
                                                            key={
                                                                d.credit_id ||
                                                                d.id ||
                                                                i
                                                            }
                                                        >
                                                            {d.name}
                                                            {writer.length -
                                                                1 !==
                                                                i && ", "}
                                                        </span>
                                                    ))}
                                                </span>
                                            </div>
                                        )}

                                        {data?.created_by?.length > 0 && (
                                            <div className="info">
                                                <span className="text bold">
                                                    Creator:{" "}
                                                </span>
                                                <span className="text">
                                                    {data.created_by.map(
                                                        (d, i) => (
                                                            <span
                                                                key={
                                                                    d.credit_id ||
                                                                    d.id ||
                                                                    i
                                                                }
                                                            >
                                                                {d.name}
                                                                {data.created_by
                                                                    .length -
                                                                    1 !==
                                                                    i && ", "}
                                                            </span>
                                                        )
                                                    )}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <VideoPopup
                                    show={show}
                                    setShow={setShow}
                                    videoId={videoId}
                                    setVideoId={setVideoId}
                                />
                            </ContentWrapper>
                        </React.Fragment>
                    )}
                </>
            ) : (
                <div className="detailsBannerSkeleton">
                    <ContentWrapper>
                        <div className="left skeleton"></div>
                        <div className="right">
                            <div className="row skeleton"></div>
                            <div className="row skeleton"></div>
                            <div className="row skeleton"></div>
                            <div className="row skeleton"></div>
                            <div className="row skeleton"></div>
                            <div className="row skeleton"></div>
                            <div className="row skeleton"></div>
                        </div>
                    </ContentWrapper>
                </div>
            )}
        </div>
    );
};

DetailsBanner.propTypes = {
    video: PropTypes.object,
    crew: PropTypes.arrayOf(PropTypes.object),
};

DetailsBanner.defaultProps = {
    video: null,
    crew: [],
};

export default DetailsBanner;
