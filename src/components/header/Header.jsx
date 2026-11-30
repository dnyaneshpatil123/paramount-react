import { useState, useEffect, useRef } from "react";
import { HiOutlineSearch } from "react-icons/hi";
import { SlMenu } from "react-icons/sl";
import { VscChromeClose } from "react-icons/vsc";
import { useNavigate, useLocation } from "react-router-dom";

import "./style.scss";

import ContentWrapper from "../contentWrapper/ContentWrapper";
import logo from "../../assets/logo.png";
import logo1 from "../../assets/logo1.png";

const Header = () => {
    const [show, setShow] = useState("top");
    const [mobileMenu, setMobileMenu] = useState(false);
    const [query, setQuery] = useState("");
    const [showSearch, setShowSearch] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const lastScrollY = useRef(0);
    const searchTimeout = useRef(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location]);

    useEffect(() => {
        const controlNavbar = () => {
            if (window.scrollY > 200) {
                if (window.scrollY > lastScrollY.current && !mobileMenu) {
                    setShow("hide");
                } else {
                    setShow("show");
                }
            } else {
                setShow("top");
            }
            lastScrollY.current = window.scrollY;
        };

        window.addEventListener("scroll", controlNavbar);
        return () => {
            window.removeEventListener("scroll", controlNavbar);
        };
    }, [mobileMenu]);

    useEffect(() => {
        return () => {
            if (searchTimeout.current) clearTimeout(searchTimeout.current);
        };
    }, []);

    const searchQueryHandler = (event) => {
        if (event.key === "Enter" && query.trim().length > 0) {
            navigate(`/search/${encodeURIComponent(query.trim())}`);
            if (searchTimeout.current) clearTimeout(searchTimeout.current);
            searchTimeout.current = setTimeout(() => {
                setShowSearch(false);
            }, 1000);
        }
    };

    const openSearch = () => {
        setMobileMenu(false);
        setShowSearch(true);
    };

    const openMobileMenu = () => {
        setMobileMenu(true);
        setShowSearch(false);
    };

    const navigationHandler = (type) => {
        if (type === "movie") {
            navigate("/explore/movie");
        } else {
            navigate("/explore/tv");
        }
        setMobileMenu(false);
    };

    const onMenuKeyDown = (event, handler) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            handler();
        }
    };

    return (
        <header className={`header ${mobileMenu ? "mobileView" : ""} ${show}`}>
            <ContentWrapper>
                <div
                    className="logo"
                    role="link"
                    tabIndex={0}
                    onClick={() => navigate("/")}
                    onKeyDown={(event) =>
                        onMenuKeyDown(event, () => navigate("/"))
                    }
                >
                    <img className="logo_img" src={logo1} alt="Paramount" />
                    <img src={logo} alt="" />
                </div>

                <ul className="menuItems">
                    <li
                        className="menuItem"
                        role="button"
                        tabIndex={0}
                        onClick={() => navigationHandler("movie")}
                        onKeyDown={(event) =>
                            onMenuKeyDown(event, () =>
                                navigationHandler("movie")
                            )
                        }
                    >
                        Movies
                    </li>
                    <li
                        className="menuItem"
                        role="button"
                        tabIndex={0}
                        onClick={() => navigationHandler("tv")}
                        onKeyDown={(event) =>
                            onMenuKeyDown(event, () => navigationHandler("tv"))
                        }
                    >
                        TV Shows
                    </li>
                    <li className="menuItem">
                        <HiOutlineSearch
                            role="button"
                            tabIndex={0}
                            aria-label="Open search"
                            onClick={openSearch}
                            onKeyDown={(event) =>
                                onMenuKeyDown(event, openSearch)
                            }
                        />
                    </li>
                </ul>

                <div className="mobileMenuItems">
                    <HiOutlineSearch
                        role="button"
                        tabIndex={0}
                        aria-label="Open search"
                        onClick={openSearch}
                        onKeyDown={(event) => onMenuKeyDown(event, openSearch)}
                    />
                    {mobileMenu ? (
                        <VscChromeClose
                            role="button"
                            tabIndex={0}
                            aria-label="Close menu"
                            onClick={() => setMobileMenu(false)}
                            onKeyDown={(event) =>
                                onMenuKeyDown(event, () => setMobileMenu(false))
                            }
                        />
                    ) : (
                        <SlMenu
                            role="button"
                            tabIndex={0}
                            aria-label="Open menu"
                            onClick={openMobileMenu}
                            onKeyDown={(event) =>
                                onMenuKeyDown(event, openMobileMenu)
                            }
                        />
                    )}
                </div>
            </ContentWrapper>
            {showSearch && (
                <div className="searchBar">
                    <ContentWrapper>
                        <div className="searchInput">
                            <input
                                type="text"
                                placeholder="Search for a movie or tv show...."
                                aria-label="Search for a movie or TV show"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyUp={searchQueryHandler}
                            />
                            <VscChromeClose
                                role="button"
                                tabIndex={0}
                                aria-label="Close search"
                                onClick={() => setShowSearch(false)}
                                onKeyDown={(event) =>
                                    onMenuKeyDown(event, () =>
                                        setShowSearch(false)
                                    )
                                }
                            />
                        </div>
                    </ContentWrapper>
                </div>
            )}
        </header>
    );
};

export default Header;
