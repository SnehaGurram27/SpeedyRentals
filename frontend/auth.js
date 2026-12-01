
// Run authentication checks after the page loads
document.addEventListener("DOMContentLoaded", async function () {

    const navbar = document.querySelector(".navbar");

    // Get current login status
    const accessToken = localStorage.getItem("access");

    // Identify current page
    const currentPage = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    // Pages that require login
    const protectedPages = [
        "booking.html",
        "my-bookings.html",
        "admin-dashboard.html",
        "admin-cars.html",
        "admin-bookings.html"
    ];

    // Redirect users who are not logged in
    if (protectedPages.includes(currentPage) && !accessToken) {

        const currentUrl =
            window.location.pathname + window.location.search;

        window.location.href =
            "login.html?next=" + encodeURIComponent(currentUrl);

        return;
    }

    // Verify admin permission through the Django backend
    const adminPages = [
        "admin-dashboard.html",
        "admin-cars.html",
        "admin-bookings.html"
    ];

    if (adminPages.includes(currentPage)) {

        try {
            const response = await authenticatedFetch(
                "http://127.0.0.1:8000/api/bookings/admin/",
                {
                    method: "GET"
                }
            );

            if (response.status === 403) {
                alert("Access denied. Only administrators can access this page.");
                window.location.href = "index.html";
                return;
            }

            if (!response.ok) {
                throw new Error("Unable to verify administrator access.");
            }

        } catch (error) {
            console.error("Admin Access Error:", error);

            alert("Unable to verify admin access. Please try logging in again.");
            return;
        }
    }

    // Stop if the page has no navigation bar
    if (!navbar) {
        return;
    }

    // Create navigation buttons
    let navButtons = navbar.querySelector(".nav-buttons");

    if (!navButtons) {
        navButtons = document.createElement("div");
        navButtons.className = "nav-buttons";
        navbar.appendChild(navButtons);
    }

    // Remove older Login link
    const oldLoginLink = navbar.querySelector(
        '.nav-links a[href="login.html"]'
    );

    if (oldLoginLink) {
        oldLoginLink.parentElement.remove();
    }

    // Create Login button
    let loginLink = document.getElementById("loginLink");

    if (!loginLink) {
        loginLink = document.createElement("a");
        loginLink.id = "loginLink";
        loginLink.className = "login-btn";
        loginLink.href = "login.html";
        loginLink.textContent = "Login";
        navButtons.appendChild(loginLink);
    }

    // Create Register button
    let registerLink = document.getElementById("registerLink");

    if (!registerLink) {
        registerLink = document.createElement("a");
        registerLink.id = "registerLink";
        registerLink.className = "register-btn";
        registerLink.href = "register.html";
        registerLink.textContent = "Register";
        navButtons.appendChild(registerLink);
    }

    // Create Logout button
    let logoutLink = document.getElementById("logoutLink");

    if (!logoutLink) {
        logoutLink = document.createElement("a");
        logoutLink.id = "logoutLink";
        logoutLink.className = "login-btn";
        logoutLink.href = "#";
        logoutLink.textContent = "Logout";
        navButtons.appendChild(logoutLink);
    }

    // Update navigation based on login status
    function updateNavigation() {

        const token = localStorage.getItem("access");

        if (token) {
            loginLink.style.display = "none";
            registerLink.style.display = "none";
            logoutLink.style.display = "inline-block";
        } else {
            loginLink.style.display = "inline-block";
            registerLink.style.display = "inline-block";
            logoutLink.style.display = "none";
        }
    }

    // Logout functionality
    logoutLink.addEventListener("click", function (event) {

        event.preventDefault();

        localStorage.removeItem("access");
        localStorage.removeItem("refresh");

        alert("You have been logged out successfully!");

        window.location.href = "index.html";
    });

    updateNavigation();

});
