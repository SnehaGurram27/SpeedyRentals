
// Django Admin Booking API URL
const ADMIN_BOOKING_API_URL =
    "http://127.0.0.1:8000/api/bookings/admin/";

// HTML elements
const bookingsTableBody =
    document.getElementById("adminBookingsTableBody");

const bookingMessage =
    document.getElementById("bookingMessage");

const totalBookingsElement =
    document.getElementById("totalAdminBookings");

const pendingBookingsElement =
    document.getElementById("pendingAdminBookings");

const confirmedBookingsElement =
    document.getElementById("confirmedAdminBookings");

const cancelledBookingsElement =
    document.getElementById("cancelledAdminBookings");

let allBookings = [];

// Display messages
function showBookingMessage(message, isError = false) {
    bookingMessage.textContent = message;
    bookingMessage.style.color =
        isError ? "#dc2626" : "#16a34a";
}

// Load all customer bookings
async function loadAdminBookings() {
    bookingsTableBody.innerHTML =
        '<tr><td colspan="8">Loading bookings...</td></tr>';

    try {
        const response = await authenticatedFetch(
            ADMIN_BOOKING_API_URL,
            {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        const bookings = await response.json();

        if (!response.ok) {
            throw new Error(
                response.status === 403
                    ? "Admin access denied. Please use an admin account."
                    : "Unable to load bookings."
            );
        }

        allBookings = bookings;

        updateBookingSummary(bookings);
        displayBookings(bookings);

    } catch (error) {
        console.error("Admin Bookings Error:", error);

        bookingsTableBody.innerHTML =
            '<tr><td colspan="8">Unable to load bookings.</td></tr>';

        showBookingMessage(error.message, true);
    }
}

// Calculate booking summary
function updateBookingSummary(bookings) {
    const pendingCount = bookings.filter(function(booking) {
        return booking.status.toLowerCase() === "pending";
    }).length;

    const confirmedCount = bookings.filter(function(booking) {
        return booking.status.toLowerCase() === "confirmed";
    }).length;

    const cancelledCount = bookings.filter(function(booking) {
        return booking.status.toLowerCase() === "cancelled";
    }).length;

    totalBookingsElement.textContent = bookings.length;
    pendingBookingsElement.textContent = pendingCount;
    confirmedBookingsElement.textContent = confirmedCount;
    cancelledBookingsElement.textContent = cancelledCount;
}

// Display bookings in the table
function displayBookings(bookings) {
    bookingsTableBody.innerHTML = "";

    if (bookings.length === 0) {
        bookingsTableBody.innerHTML =
            '<tr><td colspan="8">No bookings found.</td></tr>';
        return;
    }

    bookings.forEach(function(booking) {
        const row = document.createElement("tr");

        const values = [
            booking.id,
            booking.user,
            booking.car,
            booking.pickup_date,
            booking.return_date,
            "₹" + booking.total_amount
        ];

        values.forEach(function(value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        // Booking status
        const statusCell = document.createElement("td");

        const statusSelect = document.createElement("select");
        statusSelect.className = "booking-status-select";

        const statuses = [
            "Pending",
            "Confirmed",
            "Cancelled"
        ];

        statuses.forEach(function(status) {
            const option = document.createElement("option");
            option.value = status;
            option.textContent = status;

            if (booking.status.toLowerCase() === status.toLowerCase()) {
                option.selected = true;
            }

            statusSelect.appendChild(option);
        });

        statusCell.appendChild(statusSelect);
        row.appendChild(statusCell);

        // Update button
        const actionCell = document.createElement("td");

        const updateButton = document.createElement("button");
        updateButton.textContent = "Update";
        updateButton.className = "update-booking-btn";

        updateButton.addEventListener("click", function() {
            updateBookingStatus(
                booking.id,
                statusSelect.value,
                updateButton
            );
        });

        actionCell.appendChild(updateButton);
        row.appendChild(actionCell);

        bookingsTableBody.appendChild(row);
    });
}

// Update booking status
async function updateBookingStatus(id, newStatus, button) {
    const confirmed = confirm(
        "Update booking #" + id + " to " + newStatus + "?"
    );

    if (!confirmed) {
        return;
    }

    button.disabled = true;
    button.textContent = "Updating...";

    try {
        const response = await authenticatedFetch(
            ADMIN_BOOKING_API_URL + id + "/",
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    status: newStatus
                })
            }
        );

        const result = await response.json();

        if (!response.ok) {
            const errorMessage =
                Object.values(result).flat().join(" ");

            throw new Error(
                errorMessage || "Unable to update booking status."
            );
        }

        showBookingMessage(
            "Booking #" + id + " updated successfully."
        );

        await loadAdminBookings();

    } catch (error) {
        console.error("Update Booking Error:", error);
        showBookingMessage(error.message, true);

    } finally {
        button.disabled = false;
        button.textContent = "Update";
    }
}

// Load bookings when page opens
loadAdminBookings();
