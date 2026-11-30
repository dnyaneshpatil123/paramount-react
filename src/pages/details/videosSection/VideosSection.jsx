import { useState } from "react";
import PropTypes from "prop-types";

import "./style.scss";

import ContentWrapper from "../../../components/contentWrapper/ContentWrapper";
import VideoPopup from "../../../components/videoPopup/VideoPopup";
import Img from "../../../components/lazyLoadImage/Img";
import { PlayIcon } from "../Playbtn";

const VideosSection = ({ data, loading }) => {
    const [show, setShow] = useState(false);
    const [videoId, setVideoId] = useState(null);

    const loadingSkeleton = (index) => {
        return (
            <div className="skItem" key={index}>
                <div className="thumb skeleton"></div>
                <div className="row skeleton"></div>
                <div className="row2 skeleton"></div>
            </div>
        );
    };

    const videos = data?.results || [];

    if (!loading && !videos.length) return null;

    const openVideo = (key) => {
        setVideoId(key);
        setShow(true);
    };

    const onVideoKeyDown = (event, key) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openVideo(key);
        }
    };

    return (
        <div className="videosSection">
            <ContentWrapper>
                <div className="sectionHeading">Official Videos</div>
                {!loading ? (
                    <div className="videos">
                        {videos.map((video) => (
                            <div
                                key={video.id}
                                className="videoItem"
                                role="button"
                                tabIndex={0}
                                aria-label={`Play ${video.name}`}
                                onClick={() => openVideo(video.key)}
                                onKeyDown={(event) =>
                                    onVideoKeyDown(event, video.key)
                                }
                            >
                                <div className="videoThumbnail">
                                    <Img
                                        src={`https://img.youtube.com/vi/${video.key}/mqdefault.jpg`}
                                        alt={video.name}
                                    />
                                    <PlayIcon />
                                </div>
                                <div className="videoTitle">{video.name}</div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="videoSkeleton">
                        {[0, 1, 2, 3].map(loadingSkeleton)}
                    </div>
                )}
            </ContentWrapper>
            <VideoPopup
                show={show}
                setShow={setShow}
                videoId={videoId}
                setVideoId={setVideoId}
            />
        </div>
    );
};

VideosSection.propTypes = {
    data: PropTypes.object,
    loading: PropTypes.bool,
};

VideosSection.defaultProps = {
    data: null,
    loading: false,
};

export default VideosSection;
