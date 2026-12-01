# Speedy Rentals – Car Rental Management System

Speedy Rentals is a full-stack Car Rental Management System developed using Python, Django, Django REST Framework, MySQL, HTML, CSS, and JavaScript.

The application allows customers to browse cars, register, log in, make bookings, and manage their booking history. It also provides an administrator dashboard for managing cars and customer bookings.

The backend uses JWT authentication and role-based permissions to protect customer and administrative operations.

## Technologies Used

### Backend
- Python
- Django
- Django REST Framework
- MySQL
- Django REST Framework Simple JWT
- drf-spectacular (Swagger API Documentation)

### Frontend
- HTML5
- CSS3
- JavaScript

### Tools
- PyCharm
- MySQL Workbench
- Postman
- Swagger UI
- Git and GitHub

## Key Features

### 1. User Authentication
- Customer registration and login.
- JWT-based authentication.
- Access and refresh token functionality.
- Automatic access-token refresh.
- Protected customer and administrator pages.

### 2. Car Management
- View available cars and individual car details.
- Search cars by name and brand.
- Filter cars by fuel type, transmission, price, and availability.
- Admin-only car creation, updating, and deletion.

### 3. Booking Management
- Create and view customer bookings.
- View individual booking details.
- View booking history.
- Cancel eligible bookings.
- Calculate rental costs based on rental duration.
- Validate pickup and return dates.
- Prevent overlapping bookings.
- Prevent duplicate booking requests.
- Admin booking management and status updates.

### 4. Customer Profile Management
- Retrieve customer profile details.
- Update phone number and address.
- Validate profile information.

### 5. Admin Dashboard
- View total cars and booking statistics.
- View pending bookings.
- Manage cars (Add, View, Edit, Delete).
- View customer bookings.
- Update booking statuses.
- Restrict administrative access using role-based permissions.

### 6. API Documentation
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
git clone https://github.com/SnehaGurram27/SpeedyRentals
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

Configure your local database credentials and Django secret key in the project's `.env` file, using the environment variable names expected by `config/settings.py`.

Do not upload `.env` files, database passwords, or secret keys to GitHub.

### 6. Apply Database Migrations

```bash
python manage.py migrate
```

### 7. Create an Administrator Account

```bash
python manage.py createsuperuser
```

### 8. Run the Django Development Server

```bash
python manage.py runserver
```

The backend API will run at:

http://127.0.0.1:8000/

### 9. Run the Frontend

Open the `frontend/index.html` file using PyCharm's built-in web server or another local web server.

Ensure the Django backend is running before using the frontend.

## Testing

The application was tested using Postman, Swagger UI, and the browser.

Testing covered:

- Customer registration and login.
- JWT authentication and token refresh.
- Car listing, searching, and filtering.
- Booking creation and cancellation.
- Booking date validation and availability checks.
- Customer profile operations.
- Admin car CRUD operations.
- Admin booking management and status updates.
- Role-based access control.
- Restricting customer access to administrative APIs and pages.

## Screenshots

### 1. Homepage
![Homepage](screenshots/homepage.png)

### 2. Login Page
![Login Page](screenshots/login.png)

### 3. Registration Page
![Registration Page](screenshots/registration.png)

### 4. Booking Page
![Booking Page](screenshots/booking-page.png)

### 5. My Bookings
![My Bookings](screenshots/my-bookings.png)

### 6. Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)

## Author

### Sneha Gurram
