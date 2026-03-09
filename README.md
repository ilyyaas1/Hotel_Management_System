# 🏨 Hotel Management System

A full-stack hotel management application built with a **Java Spring Boot** backend and a **JavaScript** frontend, containerized with Docker.

---

## 📁 Project Structure

```
Hotel_Management_System/
├── Hotel-Management-Service/      # Backend – Java Spring Boot REST API
└── hotel-management-frontend/     # Frontend – JavaScript (React)
```

---

## 🛠️ Tech Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Backend     | Java, Spring Boot                 |
| Frontend    | JavaScript (React), HTML, CSS     |
| Containerization | Docker                       |

---

## ✨ Features

- 🛏️ **Room Management** – View, add, update, and delete room records
- 📅 **Booking Management** – Make and manage reservations
- 👤 **Guest Management** – Store and manage guest information
- 🧾 **Billing** – Generate invoices and manage payments
- 🔐 **Authentication** – Secure login and role-based access (Admin / Staff)
- 📊 **Dashboard** – Overview of hotel occupancy and activity

---

## 🚀 Getting Started

### Prerequisites

- [Java 17+](https://adoptium.net/)
- [Node.js 18+](https://nodejs.org/)
- [Docker](https://www.docker.com/) (optional, for containerized setup)
- A running database (e.g., MySQL or PostgreSQL)

---

### 🐳 Run with Docker (Recommended)

```bash
# Clone the repository
git clone https://github.com/ilyyaas1/Hotel_Management_System.git
cd Hotel_Management_System

# Build and run containers
docker compose up --build
```

---

### ⚙️ Backend Setup (Manual)

```bash
cd Hotel-Management-Service

# Configure your database in:
# src/main/resources/application.properties

# Build and run
./mvnw spring-boot:run
```

The API will be available at `http://localhost:8080`

---

### 🖥️ Frontend Setup (Manual)

```bash
cd hotel-management-frontend

# Install dependencies
npm install

# Start development server
npm start
```

The frontend will be available at `http://localhost:3000`

---

## 🔧 Configuration

Edit `Hotel-Management-Service/src/main/resources/application.properties` to set your database credentials:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/hotel_db
spring.datasource.username=your_username
spring.datasource.password=your_password
```

---

## 📡 API Overview

| Method | Endpoint             | Description              |
|--------|----------------------|--------------------------|
| GET    | `/api/rooms`         | List all rooms           |
| POST   | `/api/rooms`         | Add a new room           |
| GET    | `/api/bookings`      | List all bookings        |
| POST   | `/api/bookings`      | Create a booking         |
| GET    | `/api/guests`        | List all guests          |
| POST   | `/api/auth/login`    | Authenticate a user      |

> Full API documentation available via Swagger at `http://localhost:8080/swagger-ui.html` (if configured).

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

This project is open source. See [LICENSE](LICENSE) for details.
