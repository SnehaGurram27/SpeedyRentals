
// Django JWT Refresh API
const REFRESH_API_URL = "http://127.0.0.1:8000/api/token/refresh/";

// Prevent multiple simultaneous refresh requests
let refreshPromise = null;


// Refresh expired access token
async function refreshAccessToken() {

    const refreshToken = localStorage.getItem("refresh");

    if (!refreshToken) {
        return null;
    }

    try {

        const response = await fetch(REFRESH_API_URL, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                refresh: refreshToken
            })
        });

        if (!response.ok) {
            return null;
        }

        const data = await response.json();

        if (!data.access) {
            return null;
        }

        localStorage.setItem("access", data.access);

        return data.access;

    } catch (error) {

        console.error("Token refresh failed:", error);

        return null;
    }
}


// Redirect customer to Login
function redirectToLogin() {

    localStorage.removeItem("access");
    localStorage.removeItem("refresh");

    const currentUrl =
        window.location.pathname + window.location.search;

    window.location.href =
        "login.html?next=" + encodeURIComponent(currentUrl);
}


// Send authenticated API requests
async function authenticatedFetch(url, options = {}) {

    let accessToken = localStorage.getItem("access");

    if (!accessToken) {
        redirectToLogin();
        throw new Error("Please log in to continue.");
    }

    // Prepare request headers
    const headers = new Headers(options.headers || {});

    headers.set("Authorization", "Bearer " + accessToken);

    // First API request
    let response = await fetch(url, {
        ...options,
        headers: headers
    });

    // If access token is expired, refresh it
    if (response.status === 401) {

        if (!refreshPromise) {
            refreshPromise = refreshAccessToken().finally(function () {
                refreshPromise = null;
            });
        }

        accessToken = await refreshPromise;

        // Refresh token is invalid or expired
        if (!accessToken) {
            redirectToLogin();
            throw new Error("Your session has expired. Please log in again.");
        }

        // Retry original request with new access token
        headers.set("Authorization", "Bearer " + accessToken);

        response = await fetch(url, {
            ...options,
            headers: headers
        });

        // If retry also fails, log out
        if (response.status === 401) {
            redirectToLogin();
            throw new Error("Authentication failed. Please log in again.");
        }
    }

    return response;
}
