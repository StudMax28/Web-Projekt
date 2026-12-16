[appointment_finder_readme.md](https://github.com/user-attachments/files/36438705/appointment_finder_readme.md)
# Appointment Finder – Full-Stack Single Page Application

A responsive full-stack scheduling and polling web application (inspired by Doodle), developed as a software engineering project at **FH Technikum Wien**. The application decouples the frontend from the backend via a custom **PHP REST/JSON web service**, enabling asynchronous Single Page Application (SPA) interactions without full page reloads.

> **Key Engineering Highlight:** Clean separation of concerns between a responsive SPA frontend and a layered PHP backend (`serviceHandler` $\rightarrow$ `BusinessLogic` $\rightarrow$ `DataHandler` / DB-Service) designed to serve multiple potential client platforms via standardized JSON endpoints.

## Tech Stack & Architecture

* **Frontend:** HTML5, CSS3, Bootstrap (Responsive Design), TypeScript / JavaScript, jQuery, AJAX
* **Backend:** PHP (Custom REST/JSON Web Service)
* **Database:** MySQL / MariaDB (`MySQLi` with **Prepared Statements** for SQL injection prevention)
* **Architecture:**
  * **Single Page Application (SPA):** Dynamic DOM updates via asynchronous AJAX calls against `index.html`.
  * **Layered Backend:** Decoupled request routing (`serviceHandler.php`), domain/business logic (`simpleLogic.php`), data models (`appointment.php`), and centralized database access (`db.php` / `dataHandler.php`).

## Core Features

### 1. Appointment Overview & Lifecycle Management
* **Overview List:** Displays all created polls/appointments on the landing view, clearly indicating active vs. expired appointments.
* **Create & Delete Appointments:** Users can create new appointments with metadata (title, location, description, duration, expiration date) along with multiple proposed date/time slots, as well as remove existing appointments.

### 2. Interactive Voting & Comments
* **Detail View:** Clicking an appointment loads all available time slots, existing participant votes, and comments dynamically.
* **Multi-Option Voting:** Participants enter their name, select one or multiple suitable time slots via checkboxes, and optionally leave a comment.
* **Expiration Enforcement:** Automatically locks voting once an appointment's expiration date has passed.

### 3. Responsive UI/UX
* Built with Bootstrap and custom CSS to ensure seamless usability across desktop, tablet, and mobile viewports.

## Project Structure

```text
├── frontend/
│   ├── index.html              # Single Page Application entry point
│   ├── css/
│   │   └── mystyle.css         # Custom styling & responsive adjustments
│   └── js/
│       └── myscript.js         # AJAX communication, DOM manipulation & UI logic
└── backend/
    ├── serviceHandler.php      # REST/JSON API entry point & request dispatcher
    ├── businesslogic/
    │   └── simpleLogic.php     # Application & validation logic
    ├── db/
    │   ├── db.php              # Centralized database connection & config
    │   └── dataHandler.php     # Prepared SQL queries & persistence layer
    └── models/
        └── appointment.php     # Domain data models
```

## Getting Started

### Prerequisites
* Local web server environment with PHP & MySQL (e.g., **XAMPP**, **MAMP**, or Docker)
* Modern web browser

### Setup & Run
1. **Clone the repository**
   ```bash
   git clone https://github.com/StudMax28/[your-repo-name].git
   ```

2. **Database Setup**
   * Start Apache and MySQL in your local server environment (e.g., XAMPP).
   * Open **phpMyAdmin** and create a new database (e.g., `appointment_finder`).
   * Import the provided SQL dump (`[path/to/database.sql]`) to create the tables for appointments, time options, votes, and comments.
   * Create the database user or update the connection credentials in `backend/db/db.php` (or your config file):
     ```php
     // Example credentials
     $host = "localhost";
     $user = "bif2webscriptinguser";
     $password = "bif2021";
     $database = "appointment_finder";
     ```

3. **Run the Application**
   * Place the project folder inside your web server's root directory (e.g., `htdocs/`).
   * Open `http://localhost/[project-folder]/frontend/index.html` in your browser.
