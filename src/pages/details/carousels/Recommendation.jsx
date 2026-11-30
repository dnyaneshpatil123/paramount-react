import PropTypes from "prop-types";

import Carousel from "../../../components/carousel/Carousel";
import useFetch from "../../../hooks/useFetch";

const Recommendation = ({ mediaType, id }) => {
    const { data, loading } = useFetch(`/${mediaType}/${id}/recommendations`);

    const results = data?.results || [];

    if (!loading && !results.length) return null;

    return (
        <Carousel
            title="Recommendations"
            data={results}
            loading={loading}
            endpoint={mediaType}
        />
    );
};

Recommendation.propTypes = {
    mediaType: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
};

export default Recommendation;
