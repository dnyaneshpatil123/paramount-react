import { useState, useRef, useEffect } from "react";
import PropTypes from "prop-types";

import "./style.scss";

const SwitchTabs = ({ data, onTabChange }) => {
    const [selectedTab, setSelectedTab] = useState(0);
    const [left, setLeft] = useState(0);
    const timeoutRef = useRef(null);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, []);

    const activeTab = (tab, index) => {
        setLeft(index * 100);
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
            setSelectedTab(index);
        }, 300);
        onTabChange(tab, index);
    };

    const onTabKeyDown = (event, tab, index) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            activeTab(tab, index);
        }
    };

    return (
        <div className="switchingTabs">
            <div className="tabItems" role="tablist">
                {data.map((tab, index) => (
                    <span
                        key={tab}
                        role="tab"
                        aria-selected={selectedTab === index}
                        tabIndex={0}
                        className={`tabItem ${
                            selectedTab === index ? "active" : ""
                        }`}
                        onClick={() => activeTab(tab, index)}
                        onKeyDown={(event) => onTabKeyDown(event, tab, index)}
                    >
                        {tab}
                    </span>
                ))}
                <span className="movingBg" style={{ left }} />
            </div>
        </div>
    );
};

SwitchTabs.propTypes = {
    data: PropTypes.arrayOf(PropTypes.string).isRequired,
    onTabChange: PropTypes.func.isRequired,
};

export default SwitchTabs;
