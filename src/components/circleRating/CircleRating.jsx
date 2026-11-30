import PropTypes from "prop-types";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

import "./style.scss";

const CircleRating = ({ rating }) => {
    const numericRating = Number(rating);

    if (!Number.isFinite(numericRating)) return null;

    const value = Math.min(Math.max(numericRating, 0), 10);

    return (
        <div className="circleRating">
            <CircularProgressbar
                value={value}
                maxValue={10}
                text={value.toFixed(1)}
                styles={buildStyles({
                    pathColor:
                        value < 5 ? "red" : value < 7 ? "orange" : "green",
                })}
            />
        </div>
    );
};

CircleRating.propTypes = {
    rating: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
};

CircleRating.defaultProps = {
    rating: 0,
};

export default CircleRating;
