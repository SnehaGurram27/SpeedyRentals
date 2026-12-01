
// Django API URL
const API_URL = "http://127.0.0.1:8000/api/cars/";

// Get HTML elements
const carList = document.getElementById("carList");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

// Display cars on the homepage
function displayCars(cars) {

    carList.innerHTML = "";

    if (cars.length === 0) {
        carList.textContent = "No cars found.";
        return;
    }

    cars.forEach(function(car) {

        // Create car card
        const card = document.createElement("div");
        card.className = "car-card";

        // Add car image
        const carImage = document.createElement("img");

        const carName = (car.name || "").toLowerCase();

        if (car.name.toLowerCase().includes("swift")) {
        carImage.src = "images/Swift.avif";
        } else if (car.name.toLowerCase().includes("creta")) {
        carImage.src = "images/Creta.avif";
        }

        carImage.alt = car.brand + " " + car.name;
        carImage.className = "car-image";

        card.appendChild(carImage);

        // Car name
        const heading = document.createElement("h3");
        heading.textContent = car.brand + " " + car.name;

        // Car details
        const model = document.createElement("p");
        model.textContent = "Model: " + car.model;

        const fuel = document.createElement("p");
        fuel.textContent = "Fuel: " + car.fuel_type;

        const transmission = document.createElement("p");
        transmission.textContent = "Transmission: " + car.transmission;

        const seats = document.createElement("p");
        seats.textContent = "Seats: " + car.seats;

        // Price
        const price = document.createElement("p");
        price.className = "price";
        price.textContent = "₹" + car.price_per_day + " / day";

        // Availability
        const availability = document.createElement("p");
        availability.textContent = car.is_available
            ? "Available"
            : "Currently unavailable";

        // Add elements to card
        card.appendChild(heading);
        card.appendChild(model);
        card.appendChild(fuel);
        card.appendChild(transmission);
        card.appendChild(seats);
        card.appendChild(price);
        card.appendChild(availability);

        // Book Now button
        const bookButton = document.createElement("button");

        bookButton.textContent = "Book Now";
        bookButton.className = "book-btn";

        bookButton.addEventListener("click", function() {
            window.location.href = "booking.html?car_id=" + car.id;
        });

        card.appendChild(bookButton);

        // Add card to webpage
        carList.appendChild(card);
    });
}

// Fetch cars from Django API
async function loadCars(search = "") {

    carList.textContent = "Loading cars...";

    try {

        let url = API_URL;

        if (search.trim() !== "") {
            url += "?search=" + encodeURIComponent(search);
        }

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Unable to fetch cars from the server.");
        }

        const cars = await response.json();

        displayCars(cars);

    } catch (error) {

        console.error("Error:", error);

        carList.textContent =
            "Unable to load cars. Please try again later.";
    }
}

// Search button
searchButton.addEventListener("click", function() {

    const searchValue = searchInput.value;

    loadCars(searchValue);
});

// Search when Enter key is pressed
searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        loadCars(searchInput.value);
    }
});

// Load all cars when page opens
loadCars();
