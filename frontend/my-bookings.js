
const BOOKING_API_URL = "http://127.0.0.1:8000/api/bookings/";
const CAR_API_URL = "http://127.0.0.1:8000/api/cars/";

const bookingsList = document.getElementById("bookingsList");
const bookingsMessage = document.getElementById("bookingsMessage");


async function loadMyBookings() {

    if (!localStorage.getItem("access")) {
        bookingsList.innerHTML = "";
        bookingsMessage.textContent = "Please log in to view your bookings.";
        return;
    }

    bookingsMessage.textContent = "Loading your bookings...";

    try {

        // Get bookings using automatic token refresh
        const response = await authenticatedFetch(
            BOOKING_API_URL,
            {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        const bookings = await response.json();

        if (!response.ok) {
            throw new Error("Unable to load your bookings.");
        }

        bookingsList.innerHTML = "";

        if (!Array.isArray(bookings) || bookings.length === 0) {
            bookingsMessage.textContent = "You have no bookings yet.";
            return;
        }

        bookingsMessage.textContent = "";

        for (const booking of bookings) {

            let carName = "Car #" + booking.car;

            // Get public car details
            try {

                const carResponse = await fetch(
                    CAR_API_URL + booking.car + "/"
                );

                if (carResponse.ok) {
                    const car = await carResponse.json();
                    carName = car.brand + " " + car.name;
                }

            } catch (error) {
                console.log("Could not load car details.");
            }

            // Create booking card
            const card = document.createElement("div");
            card.className = "booking-card";

            const heading = document.createElement("h3");
            heading.textContent = carName;

            const bookingId = document.createElement("p");
            bookingId.textContent = "Booking ID: " + booking.id;

            const pickup = document.createElement("p");
            pickup.textContent = "Pickup Date: " + booking.pickup_date;

            const returnDate = document.createElement("p");
            returnDate.textContent = "Return Date: " + booking.return_date;

            const amount = document.createElement("p");
            amount.className = "booking-price";
            amount.textContent = "Total: ₹" + booking.total_amount;

            const status = document.createElement("span");
            status.className = "booking-status";
            status.textContent = booking.status;

            if (booking.status.toLowerCase() === "confirmed") {
                status.classList.add("confirmed");

            } else if (booking.status.toLowerCase() === "cancelled") {
                status.classList.add("cancelled");
            }

            // Add booking information
            card.appendChild(heading);
            card.appendChild(bookingId);
            card.appendChild(pickup);
            card.appendChild(returnDate);
            card.appendChild(amount);
            card.appendChild(status);

            // Add Cancel button for active bookings
            if (
                ["pending", "confirmed"].includes(
                    booking.status.toLowerCase()
                )
            ) {

                const cancelButton = document.createElement("button");

                cancelButton.textContent = "Cancel Booking";
                cancelButton.className = "cancel-booking-btn";

                cancelButton.addEventListener("click", async function () {

                    const confirmCancel = confirm(
                        "Are you sure you want to cancel this booking?"
                    );

                    if (!confirmCancel) {
                        return;
                    }

                    cancelButton.disabled = true;
                    cancelButton.textContent = "Cancelling...";

                    try {

                        // Cancel booking using automatic token refresh
                        const cancelResponse = await authenticatedFetch(
                            BOOKING_API_URL + booking.id + "/",
                            {
                                method: "PATCH",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify({
                                    status: "Cancelled"
                                })
                            }
                        );

                        const cancelData = await cancelResponse.json();

                        if (!cancelResponse.ok) {
                            throw new Error(
                                cancelData.detail ||
                                JSON.stringify(cancelData)
                            );
                        }

                        alert("Booking cancelled successfully!");

                        // Refresh booking list
                        await loadMyBookings();

                    } catch (error) {

                        alert("Cancellation failed: " + error.message);

                        cancelButton.disabled = false;
                        cancelButton.textContent = "Cancel Booking";
                    }
                });

                card.appendChild(cancelButton);
            }

            bookingsList.appendChild(card);
        }

    } catch (error) {

        bookingsMessage.textContent = error.message;
    }
}


// Load bookings when page opens
loadMyBookings();
