
// Django API URLs
const CAR_API_URL = "http://127.0.0.1:8000/api/cars/";
const BOOKING_API_URL = "http://127.0.0.1:8000/api/bookings/";

// Get HTML elements
const selectedCar = document.getElementById("selectedCar");
const pickupDate = document.getElementById("pickupDate");
const returnDate = document.getElementById("returnDate");
const totalAmount = document.getElementById("totalAmount");
const bookingForm = document.getElementById("bookingForm");
const bookingMessage = document.getElementById("bookingMessage");

const submitButton = bookingForm.querySelector(
    'button[type="submit"]'
);

// Get selected car ID from URL
const urlParams = new URLSearchParams(window.location.search);
const carId = urlParams.get("car_id");

// Store selected car
let currentCar = null;

// Get today's date in local time
const today = new Date();

const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

// Set minimum pickup date
pickupDate.min = localToday;
returnDate.min = localToday;


// Fetch selected car details
async function loadSelectedCar() {

    if (!carId || !/^\d+$/.test(carId)) {
        selectedCar.textContent = "Invalid car selection.";
        submitButton.disabled = true;
        return;
    }

    try {

        const response = await fetch(CAR_API_URL + carId + "/");

        if (!response.ok) {
            throw new Error("Unable to fetch car details.");
        }

        const car = await response.json();

        currentCar = car;

        // Display car details
        selectedCar.innerHTML = "";

        const heading = document.createElement("h2");
        heading.textContent = car.brand + " " + car.name;

        const model = document.createElement("p");
        model.textContent = "Model: " + car.model;

        const price = document.createElement("p");
        price.textContent =
            "Price per day: ₹" + car.price_per_day;

        selectedCar.appendChild(heading);
        selectedCar.appendChild(model);
        selectedCar.appendChild(price);

        // Check car availability
        if (!car.is_available) {

            const message = document.createElement("p");
            message.textContent =
                "This car is currently unavailable.";

            selectedCar.appendChild(message);

            submitButton.disabled = true;
        }

    } catch (error) {

        console.error("Car Error:", error);

        selectedCar.textContent =
            "Unable to load car details.";

        submitButton.disabled = true;
    }
}


// Update return date minimum
pickupDate.addEventListener("change", function() {

    returnDate.min = pickupDate.value || localToday;

    if (returnDate.value && returnDate.value <= pickupDate.value) {
        returnDate.value = "";
    }

    bookingMessage.textContent = "";

    calculateTotal();
});


// Calculate rental amount
function calculateTotal() {

    totalAmount.textContent = "₹0.00";

    if (!currentCar || !pickupDate.value || !returnDate.value) {
        return;
    }

    const startDate = new Date(pickupDate.value + "T00:00:00");
    const endDate = new Date(returnDate.value + "T00:00:00");

    const difference = endDate - startDate;

    const rentalDays = difference / (1000 * 60 * 60 * 24);

    if (rentalDays <= 0) {

        bookingMessage.textContent =
            "Return date must be after pickup date.";

        return;
    }

    const amount =
        rentalDays * Number(currentCar.price_per_day);

    totalAmount.textContent =
        "₹" + amount.toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

    bookingMessage.textContent = "";
}


// Recalculate when return date changes
returnDate.addEventListener("change", function() {
    calculateTotal();
});


// Handle booking form submission
bookingForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    if (!currentCar) {
        bookingMessage.textContent =
            "Car details are not available.";
        return;
    }

    if (!currentCar.is_available) {
        bookingMessage.textContent =
            "This car is currently unavailable.";
        return;
    }

    if (!pickupDate.value || !returnDate.value) {
        bookingMessage.textContent =
            "Please select both dates.";
        return;
    }

    if (pickupDate.value < localToday) {
        bookingMessage.textContent =
            "Pickup date cannot be in the past.";
        return;
    }

    if (returnDate.value <= pickupDate.value) {
        bookingMessage.textContent =
            "Return date must be after pickup date.";
        return;
    }

    // Prepare booking data
    const bookingData = {
        car: currentCar.id,
        pickup_date: pickupDate.value,
        return_date: returnDate.value
    };

    try {

        submitButton.disabled = true;
        submitButton.textContent = "Booking...";

        bookingMessage.textContent = "";
        bookingMessage.style.color = "";

        // Send authenticated POST request
        // Automatically refreshes expired access tokens
        const response = await authenticatedFetch(
            BOOKING_API_URL,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(bookingData)
            }
        );

        const result = await response.json();

        if (!response.ok) {

            const errorMessage = Object.entries(result)
                .map(([key, value]) => {

                    const message = Array.isArray(value)
                        ? value.join(", ")
                        : typeof value === "object"
                            ? JSON.stringify(value)
                            : value;

                    return key + ": " + message;
                })
                .join(" | ");

            throw new Error(
                errorMessage || "Booking could not be completed."
            );
        }

        // Booking successful
        bookingMessage.style.color = "green";

        bookingMessage.textContent =
            "Booking successful! Your Booking ID is " + result.id;

        bookingForm.reset();

        totalAmount.textContent = "₹0.00";

        returnDate.min = localToday;

    } catch (error) {

        console.error("Booking Error:", error);

        bookingMessage.style.color = "#dc2626";
        bookingMessage.textContent = error.message;

    } finally {

        submitButton.textContent = "Confirm Booking";

        submitButton.disabled =
            !currentCar || !currentCar.is_available;
    }
});


// Load selected car when page opens
loadSelectedCar();
