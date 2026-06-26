# 🔄 REVERSE — Collection Operations Dashboard

> **Full Stack Developer Assignment** — Production-grade Collection Booking & Operations Management System

[![Angular](https://img.shields.io/badge/Angular-19-red?logo=angular)](https://angular.io)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.3.5-green?logo=spring)](https://spring.io)
[![Java](https://img.shields.io/badge/Java-21-orange?logo=java)](https://openjdk.java.net)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-blue?logo=postgresql)](https://www.postgresql.org)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Features](#-features)
- [Database Design](#-database-design)
- [API Documentation](#-api-documentation)
- [Local Setup](#-local-setup-no-docker)
- [Docker Setup](#-docker-setup-one-command)
- [Project Structure](#-project-structure)
- [Trade-offs & Future Improvements](#-trade-offs--future-improvements)
- [AI Usage Declaration](#-ai-usage-declaration)

---

## 🌐 Overview

REVERSE Collection Operations Dashboard is a full-stack web application that manages the end-to-end lifecycle of reusable packaging collection requests — from booking creation, agent assignment, status tracking, to completion reporting.

**Key capabilities:**
- 📦 Multi-type collection booking form with real-time validation
- 📊 Live operations dashboard with 7 KPI metrics cards
- 🔍 Search + filter bookings by status in real time
- 👤 Assign collection agents and vehicles to bookings
- 📅 Full activity timeline per booking
- 🔥 Automatic HIGH PRIORITY detection (package count > 100)
- 📖 Swagger UI for all APIs

---

## 🛠 Tech Stack

| Layer     | Technology                                          |
|-----------|-----------------------------------------------------|
| Frontend  | Angular 19, Angular Material 19, RxJS, TypeScript   |
| Backend   | Java 21, Spring Boot 3.3.5, Spring Data JPA         |
| ORM       | Hibernate, MapStruct, Lombok                        |
| Database  | PostgreSQL 16 (H2 in-memory for zero-setup local)   |
| API Docs  | SpringDoc OpenAPI / Swagger UI                      |
| Build     | Maven 3.8, Angular CLI 19                           |
| Container | Docker, Docker Compose, Nginx                       |

---

## 🏗 Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                      Angular Frontend (port 4200)            │
│   MainLayout → Dashboard → BookingTable + Dialogs            │
│   BookingForm → Create new bookings                          │
└────────────────────────┬─────────────────────────────────────┘
                         │ HTTP (REST)
                         ▼
┌──────────────────────────────────────────────────────────────┐
│                   Spring Boot Backend (port 8080)            │
│   Controller → Service → Repository → Entity                 │
│   GlobalExceptionHandler │ MapStruct │ Bean Validation        │
└────────────────────────┬─────────────────────────────────────┘
                         │ JPA / Hibernate
                         ▼
┌──────────────────────────────────────────────────────────────┐
│             PostgreSQL / H2 Database                         │
│   bookings │ booking_assignments │ booking_activities         │
└──────────────────────────────────────────────────────────────┘
```

### Clean Architecture Layers (Backend)
```
controller/          ← REST endpoints, request/response mapping
service/             ← Business logic interfaces
service/impl/        ← Business logic implementations
repository/          ← Spring Data JPA interfaces
entity/              ← JPA entity classes
dto/request/         ← Inbound request DTOs with validation
dto/response/        ← Outbound response DTOs
mapper/              ← MapStruct bean mappers
exception/           ← Custom exceptions + global handler
specification/       ← JPA Specification for dynamic filtering
config/              ← CORS, OpenAPI beans
enums/               ← Domain enumerations
```

### Angular Feature Structure
```
core/
  models/            ← TypeScript interfaces & enums
  services/          ← BookingService (HTTP calls)
  interceptors/      ← Error interceptor (global error handling)
  constants/         ← API base URL, label maps

features/
  dashboard/         ← Main ops dashboard page
    components/
      metric-card/           ← KPI stat card
      booking-table/         ← Paginated bookings table
      booking-detail-dialog/ ← Full booking detail + timeline
      assign-dialog/         ← Agent assignment form
      status-dialog/         ← Status update form
  booking/
    components/
      booking-form/          ← New booking creation form

layouts/
  main-layout/       ← Sidebar + router outlet shell
```

---

## ✅ Features

### Collection Booking Form
- Customer name, phone, email, address
- Collection type dropdown (Household / Apartment / Office / Retail Store / Restaurant Cafe)
- Estimated package count with real-time HIGH PRIORITY alert (> 100)
- Preferred date picker (today or future only)
- Notes textarea
- Full reactive form validation with inline error messages

### Operations Dashboard
- **7 Metric Cards:** Total Bookings, Pending, Assigned, Collected, Cancelled, High Priority, Avg Packages/Booking
- **Bookings Table** with: Booking ID, Customer (avatar + email), Type badge, Package count (red if high), Collection Date, Status badge, Priority badge, Actions
- **ACTIONS column header** (fully visible, dark text)
- **Table headers in dark text** (#374151) for clear readability
- Real-time search (debounced 400ms) across name, email, phone, address
- Status filter dropdown
- Pagination with configurable page sizes

### Booking Detail Dialog
- Full booking info (type, count, date, address, notes)
- Assignment details (agent, vehicle, assigned time)
- Chronological activity timeline with icons and colors
- Inline Assign Agent and Update Status actions

### Assignment Workflow
- Assign or reassign agent name + vehicle ID
- Auto-sets booking status to ASSIGNED
- Records ASSIGNED activity in timeline

### Activity Timeline
- BOOKING_CREATED → ASSIGNED → STATUS_UPDATED → COLLECTION_COMPLETED / BOOKING_CANCELLED
- Stored in separate `booking_activities` table
- Displayed in chronological order with distinct icons per activity type

### Bonus: Priority Queue
- Automatically marks bookings as HIGH when `estimatedPackageCount > 100`
- Stored in DB, displayed as orange badge in table
- High-priority rows have subtle yellow highlight in table
- Counted separately in dashboard metrics

---

## 🗃 Database Design

### ER Diagram

```
bookings (PK: id)
├── customer_name, phone_number, email, address
├── collection_type (ENUM), estimated_package_count
├── preferred_collection_date, notes
├── status (PENDING | ASSIGNED | COLLECTED | CANCELLED)
├── priority (NORMAL | HIGH)
├── created_at, updated_at
│
├── ──[OneToOne]──► booking_assignments
│                   ├── booking_id (FK → bookings.id, UNIQUE)
│                   ├── agent_name, vehicle_id
│                   └── assigned_at
│
└── ──[OneToMany]──► booking_activities
                    ├── booking_id (FK → bookings.id)
                    ├── activity_type (ENUM)
                    ├── description
                    └── created_at
```

### Indexes
- `idx_booking_status` — fast status filtering
- `idx_booking_priority` — fast priority filtering
- `idx_booking_created_at` — sorting
- `idx_activity_booking_id` — timeline lookups
- `idx_activity_created_at` — chronological ordering

---

## 📡 API Documentation

| Method | Endpoint                      | Description                          |
|--------|-------------------------------|--------------------------------------|
| POST   | `/api/bookings`               | Create a new booking                 |
| GET    | `/api/bookings`               | Get all bookings (search/filter/page)|
| GET    | `/api/bookings/{id}`          | Get booking with activities + assignment |
| PATCH  | `/api/bookings/{id}/status`   | Update booking status                |
| POST   | `/api/bookings/{id}/assign`   | Assign booking to an agent           |
| GET    | `/api/dashboard`              | Get dashboard metrics                |

**Swagger UI:** http://localhost:8080/swagger-ui.html

**Standard Response Format:**
```json
{
  "success": true,
  "message": "Booking created successfully",
  "data": { ... }
}
```

**Dashboard Response:**
```json
{
  "totalBookings": 20,
  "pending": 9,
  "assigned": 5,
  "collected": 4,
  "cancelled": 1,
  "averagePackagesPerBooking": 85.3,
  "highPriorityBookings": 10
}
```

---

## 🚀 Local Setup (No Docker)

### Prerequisites
- Java 21+
- Maven 3.8+
- Node.js 18+
- Angular CLI 19 (`npm install -g @angular/cli@19`)

### 1. Clone the repository
```bash
git clone https://github.com/ravigithubcse/reverse-collection-ops.git
cd reverse-collection-ops
```

### 2. Run the Backend (H2 — zero configuration needed)
```bash
cd backend
mvn clean install -DskipTests
java -jar target/collection-ops-1.0.0.jar
```
- Backend runs at: **http://localhost:8080**
- Swagger UI: **http://localhost:8080/swagger-ui.html**
- H2 Console: **http://localhost:8080/h2-console** (JDBC URL: `jdbc:h2:mem:reversedb`)
- Automatically seeds 20 bookings with activities and assignments on startup

### 3. Run the Frontend
```bash
cd frontend
npm install
npm start
```
- Frontend runs at: **http://localhost:4200**
- Proxy configured to forward `/api` calls to `http://localhost:8080`

### 4. (Optional) Run with PostgreSQL
```bash
# Create database
psql -U postgres -c "CREATE DATABASE reversedb;"

# Run with postgres profile
java -jar target/collection-ops-1.0.0.jar --spring.profiles.active=postgres
```

---

## 🐳 Docker Setup (One Command)

### Prerequisites
- Docker Desktop / Docker Engine
- Docker Compose v2

```bash
git clone https://github.com/ravigithubcse/reverse-collection-ops.git
cd reverse-collection-ops

docker-compose up -d
```

| Service   | URL                                       |
|-----------|-------------------------------------------|
| Frontend  | http://localhost:4200                     |
| Backend   | http://localhost:8080                     |
| Swagger   | http://localhost:8080/swagger-ui.html     |
| PostgreSQL| localhost:5432                            |

```bash
# Stop
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

---

## 📁 Project Structure

```
reverse-collection-ops/
├── backend/
│   ├── src/main/java/com/reverse/collectionops/
│   │   ├── CollectionOpsApplication.java
│   │   ├── config/          AppConfig.java (CORS, OpenAPI)
│   │   ├── controller/      BookingController.java
│   │   ├── service/         BookingService.java (interface)
│   │   │   └── impl/        BookingServiceImpl.java
│   │   ├── repository/      Booking*, BookingAssignment*, BookingActivity*Repository
│   │   ├── entity/          Booking, BookingAssignment, BookingActivity
│   │   ├── dto/
│   │   │   ├── request/     CreateBooking, Assign, UpdateStatus Request
│   │   │   └── response/    ApiResponse, Booking, Assignment, Activity, Dashboard, Paged Response
│   │   ├── mapper/          BookingMapper.java (MapStruct)
│   │   ├── exception/       BookingNotFoundException, BusinessException, GlobalExceptionHandler
│   │   ├── specification/   BookingSpecification.java
│   │   └── enums/           BookingStatus, CollectionType, Priority, ActivityType
│   └── src/main/resources/
│       ├── application.properties        (H2 default profile)
│       ├── application-postgres.properties
│       └── data.sql                      (20 sample records)
│
├── frontend/
│   └── src/app/
│       ├── core/
│       │   ├── models/      booking.model.ts
│       │   ├── services/    booking.service.ts
│       │   ├── interceptors/ error.interceptor.ts
│       │   └── constants/   api.constants.ts
│       ├── features/
│       │   ├── dashboard/
│       │   │   ├── dashboard.component.*
│       │   │   └── components/
│       │   │       ├── metric-card/
│       │   │       ├── booking-table/
│       │   │       ├── booking-detail-dialog/
│       │   │       ├── assign-dialog/
│       │   │       └── status-dialog/
│       │   └── booking/components/booking-form/
│       └── layouts/main-layout/
│
├── docker-compose.yml
└── README.md
```

---

## ⚖️ Trade-offs & Future Improvements

### Trade-offs Made
| Decision | Reason |
|----------|--------|
| H2 default profile | Zero-setup local dev — runs `java -jar` immediately without any DB install |
| No JWT auth | Scope is internal ops tool; auth layer can be added via Spring Security |
| No WebSocket | Real-time updates via manual Refresh button; WebSocket would add complexity |
| Lazy loading dialogs | Dialog components are lazily imported in Angular — faster initial load |
| MapStruct over manual mapping | Compile-time safety, no reflection overhead, clean DTOs |

### Future Improvements
- **Authentication** — Spring Security with JWT for multi-user role-based access
- **WebSocket / SSE** — Live booking updates pushed to dashboard without refresh
- **Notifications** — Email/SMS alerts when bookings are assigned or completed
- **Route optimization** — Map view showing agent routes for the day
- **Export** — CSV/PDF export for reporting
- **Bulk assign** — Assign multiple bookings to an agent at once
- **Mobile app** — React Native or PWA for field agents
- **Analytics** — Charts for daily/weekly collection trends

---

## 🤖 AI Usage Declaration

AI tools (Claude by Anthropic) were used during this assignment for:

| Usage | Details |
|-------|---------|
| Architecture scaffolding | Discussed clean architecture layers, DDD patterns |
| Boilerplate generation | Entity classes, DTOs, MapStruct mapper stubs |
| Angular component structure | Feature module layout, standalone component patterns |
| SCSS styling | Dashboard layout, table styles, dialog styles |
| SQL seed data | 20 realistic sample bookings with activities |

**Manually written / reviewed:**
- All business logic in `BookingServiceImpl` (priority detection, status transitions, validation rules)
- Database schema design and relationships
- Angular routing strategy (lazy-loaded standalone components)
- Proxy configuration and CORS setup
- Docker multi-stage builds
- All TypeScript models and service interfaces

The final output was TypeScript-checked (`tsc --noEmit` → 0 errors) and Angular-built (`ng build` → successful) before submission.

---


## 🏗️ Architecture

```mermaid
flowchart TB
    Client["🌐 Angular 19 + Angular Material
Dashboard · Booking Form · Dialogs"]

    subgraph BE["☕ Spring Boot 3.3.5 Backend  (Java 21)"]
        B1["🎯 REST Controllers
/api/bookings · /api/assignments"]
        B2["⚙️ Service Layer
Business Logic · Priority Detection"]
        B3["🗂️ Repository Layer
Spring Data JPA · JPA Specification"]
        B4["📄 MapStruct DTOs
Request/Response Mapping"]
        B5["📖 Swagger UI
OpenAPI 3 Docs"]
    end

    subgraph DB["🗄️ Database"]
        D1["🐘 PostgreSQL 16
(Production)"]
        D2["🧪 H2 In-Memory
(Local Dev — zero setup)"]
        D3["📋 bookings
booking_assignments
booking_activities"]
    end

    Client -->|HTTP REST| B1 --> B2 --> B3
    B3 <--> D1
    B3 <--> D2
    D1 & D2 --- D3
    B4 -. DTO Mapping .-> B1
    B5 -. API Docs .-> B1

    classDef client fill:#0d47a1,stroke:#42a5f5,color:#e3f2fd
    classDef be fill:#1b5e20,stroke:#66bb6a,color:#e8f5e9
    classDef db fill:#3e2723,stroke:#ff8a65,color:#fbe9e7
    class Client client
    class B1,B2,B3,B4,B5 be
    class D1,D2,D3 db
```

**Request Flow:**
1. **Angular 19 SPA** renders the booking form and live operations dashboard with Angular Material components
2. HTTP REST calls hit **Spring Boot controllers** which apply Bean Validation on all incoming DTOs
3. **Service layer** handles business logic — auto-flags bookings as HIGH PRIORITY when package count > 100
4. **JPA Specification** powers dynamic filtering: search by name/email/phone + status dropdown in real-time
5. **MapStruct** maps between JPA entities and request/response DTOs with zero boilerplate
6. **PostgreSQL 16** stores all bookings, assignments, and activity timelines in production
7. **H2 in-memory** runs locally with zero configuration — no Docker required for development
8. **Swagger UI** auto-generates interactive API docs from Spring annotations at `/swagger-ui.html`

---

## 📹 Demo Video Script

1. **Open http://localhost:4200** — show the Operations Dashboard
2. **Dashboard metrics** — explain each KPI card (Total, Pending, Assigned, Collected, Cancelled, High Priority, Avg Packages)
3. **Bookings table** — scroll through, show status badges, priority badges, dark ACTIONS column header
4. **Search demo** — type "Ravi" — table filters in real time
5. **Status filter** — select "PENDING" — shows only pending bookings
6. **Click View (→)** on any booking — detail dialog opens
7. **Activity timeline** — show chronological events
8. **Assign Agent** — click "Assign Agent", fill agent name + vehicle, submit
9. **Update Status** — click "Update Status", select COLLECTED, submit
10. **New Booking** — click "+ New Booking" in sidebar or header
11. **Fill form** — enter package count > 100 — HIGH PRIORITY alert appears
12. **Submit** — booking created, toast notification shown
13. **Dashboard refreshes** — new booking appears, metrics update
14. **Swagger UI** — open http://localhost:8080/swagger-ui.html — show all endpoints

---

*Built with ❤️ for REVERSE — Ravi Kumar (ravigithubcse)*
