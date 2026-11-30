import PropTypes from "prop-types";
import { useSelector } from "react-redux";

import "./style.scss";

const Genres = ({ data }) => {
    const { genres } = useSelector((state) => state.home);
    const genreIds = (data || []).filter((id) => genres[id]?.name);

    if (!genreIds.length) return null;

    return (
        <div className="genres">
            {genreIds.map((id) => (
                <div key={id} className="genre">
                    {genres[id].name}
                </div>
            ))}
        </div>
    );
};

Genres.propTypes = {
    data: PropTypes.arrayOf(PropTypes.number),
};

Genres.defaultProps = {
    data: [],
};

export default Genres;
