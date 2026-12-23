import { useState, useCallback, useRef, useEffect } from "react";

export const useHttpClient = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const activeRequests = useRef([]);

    const sendRequest = useCallback(async (url, method = "GET", body = null, headers = {}) => {
        setIsLoading(true);
        setIsLoading(null);

        const abortCtrl = new AbortController();
        activeRequests.current.push(abortCtrl);

        try {
            const response = await fetch(url, {
                method,
                body,
                headers,
                signal: abortCtrl.signal,
            });

            const data = await response.json();
            activeRequests.current = activeRequests.current.filter((ctrl) => ctrl !== abortCtrl);

            if (!response.ok) {
                throw new Error(data.message || "Request Failed!");
            }

            setIsLoading(false);
            return data;

        } catch (err) {
            if (err.name !== "AbortError") {
                setError(err.message);
            }

            setIsLoading(false);
            throw err;
        }
    }, []);
    
    const clearError = () => setError(null);

    useEffect(() => {
        return () => {
            activeRequests.current.forEach((ctrl) => ctrl.abort());
        };
    }, []);

    return { isLoading, error, sendRequest, clearError}
}