# SocialPost Manager

A full-stack social media post management application built using React, Spring Boot, Java and MySQL.

SocialPost Manager helps users create, organize, update and manage their social media content through a centralized dashboard.

## Features

- **User Authentication:** Registration and login using JWT authentication.
- **Protected Routes:** Restricts access to authenticated users.
- **Dashboard:** Displays dynamic post statistics and platform distribution.
- **Create Posts:** Create posts with titles, captions, platforms and images.
- **Manage Posts:** View, search, filter, edit and delete posts.
- **Image Upload:** Upload and replace post images.
- **User-Specific Posts:** Users can access and manage only their own posts.
- **Forgot Password:** Recover accounts through Gmail password-reset emails.
- **Secure Password Storage:** Passwords are encrypted using BCrypt.
- **Password Reset Tokens:** Secure, hashed, time-limited and single-use reset tokens.

## Technologies Used

### Frontend
- React
- JavaScript
- HTML5
- CSS3
- Vite
- React Router
- Chart.js

### Backend
- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- JWT Authentication
- Maven

### Database
- MySQL

### Tools
- Visual Studio Code
- Git
- GitHub
- MySQL Workbench

## Project Structure

```text
SocialPost-Manager/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   ├── pom.xml
│   └── mvnw.cmd
│
└── README.md
```

## Requirements

Install the following before running the application:

- Java JDK 21
- Node.js and npm
- MySQL 8
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/selvarajeshs66/SocialPost-Manager.git
```

Navigate into the project:

```bash
cd SocialPost-Manager
```

### 2. Configure MySQL

Create the database:

```sql
CREATE DATABASE socialpost;
```

### 3. Configure environment variables

Configure these environment variables on your computer:

```text
DB_USERNAME
DB_PASSWORD
MAIL_USERNAME
MAIL_APP_PASSWORD
JWT_SECRET
```

These variables are used for database connectivity, Gmail SMTP and JWT authentication.

Do not commit actual passwords, app passwords or JWT secrets to GitHub.

### 4. Configure the backend

Open:

```text
backend/src/main/resources/application.properties
```

Configure the database and mail settings using the environment variables listed above.

Open a terminal inside the backend folder:

```powershell
cd backend
```

Run the Spring Boot application:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend address:

```text
http://localhost:8080
```

### 5. Configure the frontend

Open another terminal:

```powershell
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm run dev
```

Frontend address:

```text
http://localhost:5173
```

## Main Application Pages

| Page | Route |
|---|---|
| Login | `/` |
| Register | `/register` |
| Dashboard | `/dashboard` |
| Create Post | `/create-post` |
| My Posts | `/my-posts` |
| Edit Post | `/edit-post/:id` |
| Forgot Password | `/forgot-password` |
| Reset Password | `/reset-password` |

## API Endpoints

### Authentication

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| POST | `/api/auth/forgot-password` | Request password recovery |
| POST | `/api/auth/reset-password` | Reset account password |

### Post Management

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/posts` | Retrieve user's posts |
| GET | `/api/posts/{id}` | Retrieve an individual post |
| POST | `/api/posts` | Create a post |
| PUT | `/api/posts/{id}` | Update a post |
| DELETE | `/api/posts/{id}` | Delete a post |
| POST | `/api/upload` | Upload a post image |

## Security

- JWT-based authentication.
- Protected application routes.
- BCrypt password hashing.
- User-specific post ownership.
- Hashed, expiring password-reset tokens.
- Environment-based configuration for sensitive credentials.

## Developer

**Selva Rajesh**

GitHub: https://github.com/selvarajeshs66

---

*SocialPost Manager — Manage your social media content in one place.*