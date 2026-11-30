
# Speedy Rentals – Car Rental Management System

Speedy Rentals is a backend-based Car Rental Management System developed using Python, Django, Django REST Framework, and MySQL.

The application provides REST APIs for customer authentication, car management, customer profiles, and vehicle bookings. It uses JWT authentication to secure customer operations and role-based permissions to restrict administrative operations.

## Technologies Used

- Python
- Django
- Django REST Framework
- MySQL
- Django REST Framework Simple JWT
- drf-spectacular (Swagger API Documentation)
- Postman (API Testing)

## Key Features

### 1. Authentication
- JWT-based user authentication.
- Access and refresh token functionality.
- Protected API endpoints.

### 2. Car Management
- Retrieve car listings and individual car details.
- Search cars by name and brand.
- Filter cars by fuel type, transmission, price, and availability.
- Admin-only car creation, updating, and deletion.

### 3. Booking Management
- Create and view customer bookings.
- View individual booking details.
- Cancel eligible bookings.
- Calculate rental costs based on rental duration.
- Validate pickup and return dates.
- Prevent overlapping bookings.
- Prevent duplicate booking requests.
- Admin booking management and status updates.

### 4. Customer Profile
- Retrieve customer profile details.
- Update phone number and address.
- Validate profile information.

### 5. API Documentation
- Interactive Swagger documentation.
- ReDoc API documentation.
- Organized API endpoints and request schemas.

## API Documentation

After starting the Django development server, access:

- Swagger UI: http://127.0.0.1:8000/api/docs/
- ReDoc: http://127.0.0.1:8000/api/redoc/
- API Schema: http://127.0.0.1:8000/api/schema/

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd SpeedyRentals
```

### 2. Create a Virtual Environment

```bash
python -m venv .venv
```

### 3. Activate the Virtual Environment

Windows:

```bash
.venv\Scripts\activate
```

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

### 5. Configure MySQL Database

Create a MySQL database named:

```sql
CREATE DATABASE speedy_rentals;
```

Update the database configuration in `config/settings.py` with your local MySQL credentials.

Do not upload passwords or secret keys to GitHub.

### 6. Apply Database Migrations

```bash
python manage.py migrate
```

### 7. Create an Administrator Account

```bash
python manage.py createsuperuser
```

### 8. Run the Development Server

```bash
python manage.py runserver
```

The application will run at:

http://127.0.0.1:8000/

## Testing

The APIs were manually tested using Postman and Swagger UI, covering authentication, permissions, CRUD operations, booking validation, and customer profile management.

## Project Status

Backend development and API documentation completed.

Frontend development using HTML, CSS, and JavaScript is planned as the next phase.

## Author

Sneha Gurram
