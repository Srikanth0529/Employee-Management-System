
<h1 align="center">🚀 Employee Management System</h1>


<p align="center">

![Java](https://img.shields.io/badge/Java-21-red?style=for-the-badge&logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.5-6DB33F?style=for-the-badge&logo=springboot)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?style=for-the-badge&logo=mysql)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?style=for-the-badge&logo=bootstrap)
![License](https://img.shields.io/badge/License-MIT-orange?style=for-the-badge)

</p>

<p align="center">
A full-stack Employee Management System built using <b>Java Spring Boot</b>, <b>ReactJS</b>, and <b>MySQL</b>. The application provides secure login authentication and allows authenticated users to perform CRUD operations on employee records through a responsive and user-friendly interface.
</p>

---

## ✨ Features

- 🔐 Secure Login Authentication
- 👨‍💼 Employee Management Dashboard
- ➕ Add New Employee
- ✏️ Update Employee Details
- ❌ Delete Employee
- 📋 View All Employees
- 📱 Responsive UI using Bootstrap
- 🔗 REST API Communication
- 💾 MySQL Database Integration

## 📖 Project Overview 

The Employee Management System is a full-stack web application developed to manage employee records efficiently. It provides a secure login system that allows authenticated users to access the application and perform CRUD (Create, Read, Update, Delete) operations on employee data.

This project follows a client-server architecture where the ReactJS frontend communicates with the Spring Boot backend through REST APIs. Employee information is stored in a MySQL database using Spring Data JPA.

> **Note:** This project includes only a Login module. A registration feature is intentionally not implemented. User accounts are managed directly in the database.

## ⚙️ How It Works

1. The user opens the application in a web browser.
2. The Login page is displayed.
3. The user enters a valid username and password.
4. Spring Boot authenticates the credentials against the MySQL database.
5. After successful authentication, the Dashboard is displayed.
6. Users can perform employee management operations:
   - Add a new employee
   - View all employees
   - Update employee details
   - Delete employee records
   - Search employees by ID
7. Every operation is performed through REST APIs exposed by the Spring Boot backend.
8. Changes are immediately stored in the MySQL database.

## 🏗️ System Architecture

```
+-------------+       HTTP/REST APIs       +-------------------+
|   ReactJS   |  ----------------------->  | Spring Boot API   |
|  Frontend   |                            |   Backend         |
+-------------+                            +---------+---------+
                                                    |
                                                    |
                                             Spring Data JPA
                                                    |
                                                    |
                                            +---------------+
                                            |     MySQL     |
                                            |   Database    |
                                            +---------------+
```

🚀 Installation Guide

# 🚀 Getting Started

Follow the steps below to run the project on your local machine.

## Prerequisites

Make sure the following software is installed:

- Java 21 or later
- Maven
- Node.js
- npm
- MySQL Server
- Git
- VS Code or IntelliJ IDEA

---

## Step 1: Clone the Repository

```bash
git clone https://github.com/your-username/employee-management-system.git
```

```bash
cd employee-management-system
```

---

## Step 2: Configure MySQL

Create a database named:

```sql
CREATE DATABASE employee_db;
```

Update the database configuration in:

```
backend/src/main/resources/application.properties
```

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/employee_db
spring.datasource.username=root
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
```

---

## Step 3: Run the Backend

Navigate to the backend folder.

```bash
cd backend
```

Start the Spring Boot application.

```bash
mvn spring-boot:run
```

The backend will start on:

```
http://localhost:8080
```

---

## Step 4: Run the Frontend

Open another terminal.

```bash
cd frontend
```

Install project dependencies.

```bash
npm install
```

Run the React application.

```bash
npm start
```

or

```bash
npm run dev
```

The frontend will start on:

```
http://localhost:3000
```

or

```
http://localhost:5173
```

depending on your React setup.

---

## Step 5: Login

Open the application in your browser.

Enter a valid username and password that already exists in the database.

After successful login, the Employee Dashboard will be displayed.

From there you can:

- Add Employee
- View Employees
- Edit Employee
- Delete Employee
- Search Employee
