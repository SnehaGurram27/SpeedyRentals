
// Django API URL
const CAR_API_URL = "http://127.0.0.1:8000/api/cars/";
const CREATE_CAR_URL = "http://127.0.0.1:8000/api/cars/create/";

// HTML elements
const carForm = document.getElementById("carForm");
const carTableBody = document.getElementById("carTableBody");
const carMessage = document.getElementById("carMessage");

const carId = document.getElementById("carId");
const nameInput = document.getElementById("name");
const brandInput = document.getElementById("brand");
const modelInput = document.getElementById("model");
const registrationNumberInput =
    document.getElementById("registrationNumber");
const pricePerDayInput = document.getElementById("pricePerDay");
const fuelTypeInput = document.getElementById("fuelType");
const transmissionInput = document.getElementById("transmission");
const seatsInput = document.getElementById("seats");
const isAvailableInput = document.getElementById("isAvailable");

const formTitle = document.getElementById("formTitle");
const saveCarButton = document.getElementById("saveCarButton");
const cancelEditButton = document.getElementById("cancelEditButton");

// Display messages
function showCarMessage(message, isError = false) {
    carMessage.textContent = message;
    carMessage.style.color = isError ? "#dc2626" : "#16a34a";
}

// Load all cars
async function loadCars() {
    carTableBody.innerHTML =
        '<tr><td colspan="10">Loading cars...</td></tr>';

    try {
        const response = await fetch(CAR_API_URL);

        if (!response.ok) {
            throw new Error("Unable to load cars.");
        }

        const cars = await response.json();

        carTableBody.innerHTML = "";

        if (cars.length === 0) {
            carTableBody.innerHTML =
                '<tr><td colspan="10">No cars found.</td></tr>';
            return;
        }

        cars.forEach(function(car) {
            const row = document.createElement("tr");

            const values = [
                car.id,
                car.name,
                car.brand,
                car.model,
                "₹" + car.price_per_day,
                car.fuel_type,
                car.transmission,
                car.seats,
                car.is_available ? "Available" : "Not Available"
            ];

            values.forEach(function(value) {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.className = "edit-car-btn";
            editButton.addEventListener("click", function() {
                editCar(car);
            });

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-car-btn";
            deleteButton.addEventListener("click", function() {
                deleteCar(car.id);
            });

            actionCell.appendChild(editButton);
            actionCell.appendChild(deleteButton);

            row.appendChild(actionCell);
            carTableBody.appendChild(row);
        });

    } catch (error) {
        console.error("Load Cars Error:", error);
        carTableBody.innerHTML =
            '<tr><td colspan="10">Unable to load cars.</td></tr>';
        showCarMessage(error.message, true);
    }
}

// Add or update a car
carForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const carData = {
        name: nameInput.value.trim(),
        brand: brandInput.value.trim(),
        model: modelInput.value.trim(),
        registration_number:
            registrationNumberInput.value.trim(),
        price_per_day: pricePerDayInput.value,
        fuel_type: fuelTypeInput.value,
        transmission: transmissionInput.value,
        seats: Number(seatsInput.value),
        is_available: isAvailableInput.value === "true"
    };

    const editingCarId = carId.value;

    const url = editingCarId
        ? CAR_API_URL + editingCarId + "/update/"
        : CREATE_CAR_URL;

    const method = editingCarId ? "PUT" : "POST";

    saveCarButton.disabled = true;
    saveCarButton.textContent = editingCarId
        ? "Updating..."
        : "Adding...";

    try {
        const response = await authenticatedFetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(carData)
        });

        const result = await response.json();

        if (!response.ok) {
            const errorMessage =
                Object.values(result).flat().join(" ");

            throw new Error(
                errorMessage || "Unable to save car."
            );
        }

        showCarMessage(
            editingCarId
                ? "Car updated successfully."
                : "Car added successfully."
        );

        resetCarForm();
        await loadCars();

    } catch (error) {
        console.error("Save Car Error:", error);
        showCarMessage(error.message, true);

    } finally {
        saveCarButton.disabled = false;
        saveCarButton.textContent = carId.value
            ? "Update Car"
            : "Add Car";
    }
});

// Fill form with existing car details
function editCar(car) {
    carId.value = car.id;
    nameInput.value = car.name;
    brandInput.value = car.brand;
    modelInput.value = car.model;
    registrationNumberInput.value = car.registration_number;
    pricePerDayInput.value = car.price_per_day;
    fuelTypeInput.value = car.fuel_type;
    transmissionInput.value = car.transmission;
    seatsInput.value = car.seats;
    isAvailableInput.value = String(car.is_available);

    formTitle.textContent = "Edit Car";
    saveCarButton.textContent = "Update Car";
    cancelEditButton.style.display = "inline-block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    showCarMessage("Editing car ID: " + car.id);
}

// Delete a car
async function deleteCar(id) {
    const confirmed = confirm(
        "Are you sure you want to delete car ID " + id + "?"
    );

    if (!confirmed) {
        return;
    }

    try {
        const response = await authenticatedFetch(
            CAR_API_URL + id + "/delete/",
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            const result = await response.json();
            throw new Error(
                result.detail || "Unable to delete car."
            );
        }

        showCarMessage("Car deleted successfully.");
        await loadCars();

    } catch (error) {
        console.error("Delete Car Error:", error);
        showCarMessage(error.message, true);
    }
}

// Reset form
function resetCarForm() {
    carForm.reset();
    carId.value = "";

    formTitle.textContent = "Add New Car";
    saveCarButton.textContent = "Add Car";
    cancelEditButton.style.display = "none";
}

// Cancel editing
cancelEditButton.addEventListener("click", function() {
    resetCarForm();
    showCarMessage("Edit cancelled.");
});

// Load cars when page opens
loadCars();
