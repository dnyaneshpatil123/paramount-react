import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useDispatch } from "react-redux";

import { fetchDataFromApi } from "./utils/api";
import { getApiConfiguration, getGenres } from "./store/homeSlice";

import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Spinner from "./components/spinner/Spinner";

const Home = lazy(() => import("./pages/home/Home"));
const Details = lazy(() => import("./pages/details/Details"));
const SearchResult = lazy(() => import("./pages/searchResult/SearchResult"));
const Explore = lazy(() => import("./pages/explore/Explore"));
const PageNotFound = lazy(() => import("./pages/404/PageNotFound"));

const buildImageConfig = (baseUrl) => ({
    backdrop: `${baseUrl}original`,
    poster: `${baseUrl}original`,
    profile: `${baseUrl}original`,
});

function App() {
    const dispatch = useDispatch();

    useEffect(() => {
        let cancelled = false;

        const fetchApiConfig = async () => {
            try {
                const res = await fetchDataFromApi("/configuration");
                const baseUrl = res?.images?.secure_base_url;
                if (baseUrl && !cancelled) {
                    dispatch(getApiConfiguration(buildImageConfig(baseUrl)));
                }
            } catch {
                // Keep the default image configuration from the store.
            }
        };

        const genresCall = async () => {
            try {
                const endPoints = ["tv", "movie"];
                const responses = await Promise.all(
                    endPoints.map((endpoint) =>
                        fetchDataFromApi(`/genre/${endpoint}/list`)
                    )
                );

                const allGenres = {};
                responses.forEach(({ genres = [] }) => {
                    genres.forEach((genre) => {
                        allGenres[genre.id] = genre;
                    });
                });

                if (!cancelled) {
                    dispatch(getGenres(allGenres));
                }
            } catch {
                // Genres are optional; cards simply render without them.
            }
        };

        fetchApiConfig();
        genresCall();

        return () => {
            cancelled = true;
        };
    }, [dispatch]);

    return (
        <BrowserRouter>
            <Header />
            <Suspense
                fallback={
                    <div className="routeFallback">
                        <Spinner initial />
                    </div>
                }
            >
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/:mediaType/:id" element={<Details />} />
                    <Route path="/search/:query" element={<SearchResult />} />
                    <Route path="/explore/:mediaType" element={<Explore />} />
                    <Route path="*" element={<PageNotFound />} />
                </Routes>
            </Suspense>
            <Footer />
        </BrowserRouter>
    );
}

export default App;
