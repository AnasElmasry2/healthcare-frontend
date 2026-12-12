# Healthcare Appointment Booking System - Frontend

1. Project Description:

The Healthcare Appointment Booking System is a web application developed to help patients find doctors, view their working schedules and book medical appointments online.

The frontend provides a user interface that allows patients to register, log in, update their profiles, search for doctors, book appointments, cancel appointments and rate doctors.

Administrators have a separate dashboard where they can manage doctors, clinics, specialties, working schedules and appointment statuses.

The frontend was developed using HTML, CSS and JavaScript. It communicates with the backend using HTTP requests and JSON responses through the Fetch API.

2. Technologies Used:

- HTML
- CSS
- JavaScript
- Bootstrap
- Fetch API
- REST API
- JSON
- Git and GitHub

3. Third-Party Libraries:

Bootstrap: Provides styling for buttons, forms, tables and page layouts.

4. Project Structure:

- HTML files: Contain the structure of the web pages.
- CSS files: Contain the styling and design of the application.
- JavaScript files: Handle user interactions, input validation and communication with the backend.
- admin.html: Contains the administrator dashboard.
- admin.js: Handles administrator functionality and API requests.
- appointments.html: Displays patient appointments.
- appointments.js: Handles appointment retrieval, cancellation and ratings.
- profile.html: Displays patient account information.
- profile.js: Handles patient profile updates.
- doctor.html: Displays doctor information and appointment booking.

5. Installation Instructions:

1. Requirements

Make sure the following software is installed:

- Visual Studio Code
- Live Server extension
- Web browser
- Git
- Healthcare backend project

2. Clone the Repository

git clone https://github.com/AnasElmasry2/healthcare-frontend.git
cd healthcare-frontend

3. Start the Backend

Make sure MySQL is running and the backend server is started using:

node server.js

The backend runs at:

http://127.0.0.1:3000

4. Run the Frontend

Open the frontend project in Visual Studio Code.

Open the login page using the Live Server extension.

The frontend runs at:

http://127.0.0.1:5500

Main Features:

Patient Features:

- Register, log in and log out.
- View and update account information.
- Search for doctors by specialty and clinic.
- View doctor profiles and working schedules.
- Check available appointment slots.
- Book and cancel appointments.
- View appointment history.
- Rate doctors after completed appointments.

Administrator Features:

- View the administrator dashboard.
- Create and update specialties.
- Manage clinics and doctors.
- Manage doctor-clinic assignments.
- Create, update and delete working schedules.
- View all patient appointments.
- Complete or cancel appointments.

Security Features:

- Client-side input validation.
- Cookie-based JWT authentication through the backend.
- Role-based access restrictions.
- Redirect unauthenticated users to the login page.
- Safe display of user data using textContent.
- Display error messages returned by the backend.
- Include authentication cookies in API requests.

The application uses HTTP for local coursework development.

Testing:

The frontend was tested using the web browser, Postman and MySQL Workbench.

Testing included registration, login, profile updates, doctor searching, appointment booking, cancellation, ratings, schedule management and administrator functionality.

Backend Repository:

https://github.com/AnasElmasry2/healthcare-javascript-project

Developer:
Anas Elmasry
Developed for web development coursework project.
