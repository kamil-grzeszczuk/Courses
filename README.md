# Courses Management System

A full-stack application for managing courses, featuring a modern React frontend and a robust Spring Boot backend, all easily orchestrated using Docker.

## 🚀 Tech Stack

### Frontend
- **React 19** (with TypeScript)
- **Vite** (Build Tool)
- **Material UI (MUI)** (UI Components)
- **React Router DOM** (Routing)
- **Axios** (API Requests)
- **ESLint** (Linting)

### Backend
- **Java 25**
- **Spring Boot 4**
- **Gradle** (Build Tool)
- **Spring Data JPA** (ORM)
- **Flyway** (Database Migrations)
- **PostgreSQL** (Database)
- **Springdoc OpenAPI/Swagger** (API Documentation)
- **Lombok** (Boilerplate Reduction)

### Infrastructure & DevOps
- **Docker & Docker Compose** (Containerization & Orchestration)
- **PostgreSQL 16** (Database Engine)

## 📂 Project Structure

```text
.
├── backend/                # Spring Boot application
│   ├── src/                # Java source code and resources
│   ├── build.gradle        # Gradle configuration
│   └── Dockerfile          # Docker image for backend
├── frontend/               # React application
│   ├── src/                # React source code
│   ├── package.json        # NPM dependencies and scripts
│   ├── vite.config.ts      # Vite configuration
│   └── Dockerfile          # Docker image for frontend
├── grafana/                # Grafana dashboards and configuration
├── docker-compose.yaml     # Orchestration for all services
└── README.md               # Project documentation
```

## 🛠️ Getting Started

### Prerequisites

Ensure you have the following installed:
- [Docker](https://www.docker.com/get-started/)
- [Docker Compose](https://docs.docker.com/compose/)

### Running with Docker (Recommended)

The easiest way to get the entire stack up and running is using Docker Compose. This will build the images and start the frontend, backend, and database services.

```bash
docker-compose up --build
```

Once the containers are running:
- **Frontend**: [http://localhost:8080](http://localhost:8080)
- **Backend API**: [http://localhost:9090](http://localhost:9090)
- **Swagger UI (API Docs)**: [http://localhost:9090/swagger-ui/index.html](http://localhost:9090/swagger-ui/index.html)
- **PostgreSQL**: `localhost:5432`

### Running Manually

#### 1. Backend (Java/Spring Boot)

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Run using Gradle wrapper:
   ```bash
   ./gradlew bootRun
   ```
   *(Note: Ensure you have Java 25 installed and a PostgreSQL instance running with the correct credentials.)*

#### 2. Frontend (React/Vite)

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 🔌 API Endpoints

The backend provides a RESTful API. You can explore the full API documentation via Swagger UI at `http://localhost:9090/swagger-ui/index.html`.

## 📝 License

[Specify license here, e.g., MIT]