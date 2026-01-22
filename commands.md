# 🚀 Gammadda Property – Local Development Guide

This document explains how to run the Gammadda Property project locally using either Development Mode or Docker Compose Mode.

---

## 📁 Project Structure Overview

gammadda-property/
├── backend/
├── frontend/
│   └── gammadda-web/
├── infra/
└── pom.xml

---

# ✅ Prerequisites

Make sure you have the following installed:

- Java 17+
- Maven
- Node.js (18+ recommended)
- npm
- Docker
- Docker Compose
- IntelliJ IDEA (recommended)

Check versions:

java -version  
mvn -version  
node -v  
npm -v  
docker -v  
docker compose version

---

# 🧑‍💻 Development Mode (Local Run)

Run backend and frontend separately.

---

## ▶️ Backend (Spring Boot API)

Go to backend root:
cd gammadda-property
Run:

```mvn spring-boot:run```

Or using IntelliJ:

- Open project
- Run main Spring Boot application

### Backend Default URLs

Service | URL  
API Base | http://localhost:8080  
Actuator (if enabled) | http://localhost:8080/actuator

---

## ▶️ Frontend (Vite / Web)

Open new terminal and go to:

cd gammadda-property/frontend/gammadda-web

Install dependencies (first time only):

npm install

Run:

```npm run dev```

### Frontend Default URLs

Service | URL  
Web App | http://localhost:5173  
Network Access | http://localhost:5173

---

## 🔁 Development Workflow

- Backend hot reload with Spring DevTools
- Frontend hot reload with Vite
- API requests from frontend usually point to:

http://localhost:8080

Check .env or config files if proxy is used.

---

# 🐳 Docker Compose Mode

Run the whole system using Docker.

---

## ▶️ Start Containers

Go to infra folder:

cd gammadda-property/infra

Run:

```docker compose up```

Or in background:

```docker compose up -d```

Or using IntelliJ:

- Right click docker-compose.yml
- Click Run

---

## ▶️ Stop Containers

```docker compose down```

With volumes:

```docker compose down -v```

---

## ▶️ Rebuild Containers

```docker compose up --build```

---

## 🌐 Docker Mode URLs

Service | URL  
Frontend | http://localhost:3000  
Backend API | http://localhost:8080  
Database | localhost:5432

Ports depend on docker-compose.yml.

---

# 🛠 Useful Docker Commands

List containers:

docker ps

View logs:

```docker compose logs -f```

Restart:

```docker compose restart```

Remove everything:

```docker system prune -a```

---

# ⚙️ Environment Files

Common files:

.env  
application.yml  
application-dev.yml  
vite.config.js  
docker-compose.yml

Make sure API URLs are correct:

http://localhost:8080

---

# 🧪 Troubleshooting

## Port already in use

```lsof -i :8080  ```
```kill -9 <PID>```

## Node modules issue

```rm -rf node_modules package-lock.json  ```
```npm install```

## Docker cache issue

```docker compose down -v  ```
```docker compose up --build```

---

# 📌 Tips

- Always start backend before frontend in dev mode.
- Use Docker for full environment simulation.
- Check logs when services fail.
- Keep .env files updated.

---

# ✅ Quick Commands Summary

Backend  
```mvn spring-boot:run```

Frontend  
```npm run dev```

Docker  
```docker compose up  ```
```docker compose down```

---

🎉 You’re ready to run Gammadda Property locally!
