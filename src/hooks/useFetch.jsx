import { useEffect, useState } from "react";
import { fetchDataFromApi } from "../utils/api";

const useFetch = (url) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(Boolean(url));
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!url) {
            setData(null);
            setLoading(false);
            setError(null);
            return undefined;
        }

        const controller = new AbortController();
        let active = true;

        setLoading(true);
        setData(null);
        setError(null);

        fetchDataFromApi(url, undefined, { signal: controller.signal })
            .then((res) => {
                if (!active) return;
                setData(res);
            })
            .catch((err) => {
                if (!active || err?.code === "ERR_CANCELED") return;
                setError("Something went wrong!");
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
            controller.abort();
        };
    }, [url]);

    return { data, loading, error };
};

export default useFetch;
