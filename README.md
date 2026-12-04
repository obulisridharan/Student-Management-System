# Student Management System

A full-stack web application designed to manage student records, courses, attendance, and academic reports.

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

**Backend**
- Java 21
- Spring Boot
- Spring Data JPA
- Maven

**Database**
- MySQL

## Features

- Dashboard with academic statistics
- Student management (Add, View, Update, Delete)
- Course management
- Dynamic course selection when adding or editing students
- Attendance management
- Academic reports
- MySQL database integration
- REST API integration between frontend and backend

## Project Structure

```text
StudentManagementSystem/
│
├── BACKEND/
│   └── src/main/
│       ├── java/com/studentmanagement/
│       │   ├── controller/
│       │   ├── entity/
│       │   ├── repository/
│       │   └── service/
│       └── resources/
│           └── application.properties
│
├── FRONTEND/
│   ├── public/
│   └── src/
│       ├── components/
│       └── pages/
│
├── DATABASE-BACKUP/
├── .gitignore
└── Start-StudentManagement.bat
```

## Database Setup

1. Install MySQL and open MySQL Workbench.
2. Create the database:

```sql
CREATE DATABASE student_management;
```

3. Configure the database connection in `BACKEND/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_management?useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=update
```

4. Set your MySQL password as the `DB_PASSWORD` environment variable.

## How to Run the Project

### 1. Clone the Repository

```bash
git clone https://github.com/obulisridharan/Student-Management-System.git
cd Student-Management-System
```

### 2. Start the Backend

Open a terminal inside the `BACKEND` folder.

Set your database password in PowerShell:

```powershell
$env:DB_PASSWORD="your_mysql_password"
```

Start Spring Boot:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend URL: `http://localhost:8080`

### 3. Start the Frontend

Open another terminal inside the `FRONTEND` folder.

Install dependencies:

```bash
npm install
```

Start React:

```bash
npm run dev
```

Frontend URL: `http://localhost:5173`

## API Endpoints

| Module | Endpoint |
|---|---|
| Students | `/api/students` |
| Courses | `/api/courses` |
| Attendance | `/api/attendance?date=YYYY-MM-DD` |
| Reports | `/api/reports` |

## Project Purpose

This project was developed to gain practical experience in full-stack web development, REST API integration, database management, and CRUD operations.

## Author

**Obuli Sridharan**

GitHub: [obulisridharan](https://github.com/obulisridharan)
