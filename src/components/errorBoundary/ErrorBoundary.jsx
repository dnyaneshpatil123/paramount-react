import React from "react";
import PropTypes from "prop-types";

import "./style.scss";

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Unhandled UI error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="errorBoundary">
                    <h1>Something went wrong</h1>
                    <p>The page could not be displayed. Please try again.</p>
                    <button
                        type="button"
                        onClick={() => window.location.reload()}
                    >
                        Reload page
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

ErrorBoundary.propTypes = {
    children: PropTypes.node.isRequired,
};

export default ErrorBoundary;
