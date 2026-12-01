
// Django API URLs
const CAR_API_URL = "http://127.0.0.1:8000/api/cars/";
const ADMIN_BOOKING_API_URL =
    "http://127.0.0.1:8000/api/bookings/admin/";


// Get dashboard elements
const totalCars = document.getElementById("totalCars");
const totalBookings = document.getElementById("totalBookings");
const pendingBookings = document.getElementById("pendingBookings");
const adminMessage = document.getElementById("adminMessage");


// Load dashboard information
async function loadAdminDashboard() {

    adminMessage.textContent = "Loading dashboard data...";

    try {

        // Fetch car information
        const carResponse = await fetch(CAR_API_URL);

        if (!carResponse.ok) {
            throw new Error("Unable to load car information.");
        }

        const cars = await carResponse.json();


        // Fetch all bookings using authenticated request
        const bookingResponse = await authenticatedFetch(
            ADMIN_BOOKING_API_URL,
            {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        const bookings = await bookingResponse.json();

        if (!bookingResponse.ok) {

            if (bookingResponse.status === 403) {
                throw new Error(
                    "Admin access denied. Please log in with an admin account."
                );
            }

            throw new Error("Unable to load booking information.");
        }


        // Calculate dashboard totals
        const carCount = cars.length;
        const bookingCount = bookings.length;

        const pendingCount = bookings.filter(function(booking) {
            return booking.status.toLowerCase() === "pending";
        }).length;


        // Display dashboard information
        totalCars.textContent = carCount;
        totalBookings.textContent = bookingCount;
        pendingBookings.textContent = pendingCount;

        adminMessage.textContent = "";

    } catch (error) {

        console.error("Dashboard Error:", error);

        adminMessage.textContent = error.message;

        totalCars.textContent = "--";
        totalBookings.textContent = "--";
        pendingBookings.textContent = "--";
    }
}


// Load dashboard when page opens
loadAdminDashboard();
