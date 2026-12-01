
// Django API URLs
const TOKEN_API_URL = "http://127.0.0.1:8000/api/token/";
const ADMIN_BOOKING_API_URL =
    "http://127.0.0.1:8000/api/bookings/admin/";

// HTML elements
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

// Login form submission
loginForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value;

    const loginButton =
        loginForm.querySelector("button[type='submit']");

    loginMessage.textContent = "Logging in...";
    loginMessage.style.color = "blue";
    loginButton.disabled = true;

    try {

        // Step 1: Authenticate user
        const response = await fetch(TOKEN_API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.detail || "Invalid username or password."
            );
        }

        // Step 2: Store JWT tokens
        localStorage.setItem("access", data.access);
        localStorage.setItem("refresh", data.refresh);

        loginMessage.textContent = "Checking account permissions...";
        loginMessage.style.color = "blue";

        // Step 3: Check whether the account is an admin
        const adminResponse = await fetch(ADMIN_BOOKING_API_URL, {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + data.access
            }
        });

        let isAdmin = false;

        if (adminResponse.ok) {
            isAdmin = true;
        } else if (adminResponse.status === 403) {
            isAdmin = false;
        } else {
            throw new Error(
                "Unable to verify account permissions. Please try again."
            );
        }

        // Step 4: Determine destination
        const params = new URLSearchParams(
            window.location.search
        );

        const nextPage = params.get("next");

        const destination = nextPage ||
            (isAdmin
                ? "admin-dashboard.html"
                : "index.html");

        loginMessage.textContent = "Login successful!";
        loginMessage.style.color = "green";

        // Step 5: Redirect user
        setTimeout(function() {
            window.location.href = destination;
        }, 1000);

    } catch (error) {

        loginMessage.textContent = error.message;
        loginMessage.style.color = "red";

        // Clear tokens if login or permission verification fails
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");

    } finally {

        loginButton.disabled = false;

    }

});
