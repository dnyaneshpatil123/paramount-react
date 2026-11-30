import { useEffect } from "react";
import PropTypes from "prop-types";
import ReactPlayer from "react-player/youtube";

import "./style.scss";

const VideoPopup = ({ show, setShow, videoId, setVideoId }) => {
    const hidePopup = () => {
        setShow(false);
        setVideoId(null);
    };

    useEffect(() => {
        if (!show) return undefined;

        const onKeyDown = (event) => {
            if (event.key === "Escape") {
                setShow(false);
                setVideoId(null);
            }
        };

        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [show, setShow, setVideoId]);

    return (
        <div className={`videoPopup ${show ? "visible" : ""}`}>
            <div
                className="opacityLayer"
                onClick={hidePopup}
                role="presentation"
            ></div>
            <div className="videoPlayer">
                <button
                    type="button"
                    className="closeBtn"
                    onClick={hidePopup}
                    aria-label="Close video"
                >
                    &times;
                </button>
                {show && videoId && (
                    <ReactPlayer
                        url={`https://www.youtube.com/watch?v=${videoId}`}
                        controls
                        width="100%"
                        height="100%"
                    />
                )}
            </div>
        </div>
    );
};

VideoPopup.propTypes = {
    show: PropTypes.bool.isRequired,
    setShow: PropTypes.func.isRequired,
    videoId: PropTypes.string,
    setVideoId: PropTypes.func.isRequired,
};

VideoPopup.defaultProps = {
    videoId: null,
};

export default VideoPopup;
