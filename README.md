# MedMind Admin Dashboard

<div align="center">

![Angular](https://img.shields.io/badge/Angular-21.x-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=node.js&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**A modern, full-featured admin dashboard for the MedMind mental health platform.**  
Built with Angular 21, it provides healthcare administrators with real-time control over users, specialists, payments, logs, and platform settings.

</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Environment Configuration](#environment-configuration)
- [Available Scripts](#available-scripts)
- [Authentication](#authentication)
- [Contributing](#contributing)

---

## Overview

MedMind Admin Dashboard is the administrative control panel for the MedMind mental health platform. It enables platform administrators to manage the complete lifecycle of the application — from onboarding users and specialists to monitoring transactions, reviewing audit logs, and configuring system-wide settings.

The dashboard communicates with the MedMind backend API via a secure, token-based authentication system using JWT, with an Angular HTTP interceptor that automatically attaches authorization headers to every request.

---

## ✨ Features

| Module | Description |
|---|---|
| 🔐 **Authentication** | Secure JWT-based login with email or phone number support |
| 🏠 **Home Dashboard** | At-a-glance platform health overview and key KPIs |
| 📊 **Overview Dashboard** | Aggregated statistics and charts for admin insights |
| 👥 **User Management** | View, search, and manage all registered patients |
| 🩺 **Specialists Management** | Manage therapists and mental health specialists |
| 💳 **Payment Dashboard** | Track and review payment transactions |
| 📋 **Logs Dashboard** | Audit trail and system event monitoring |
| ⚙️ **Settings Dashboard** | Configure platform-wide settings |

---

## 🛠 Tech Stack

- **Framework**: [Angular 21](https://angular.dev/) (Standalone Components)
- **Language**: TypeScript 5.9
- **Styling**: CSS with component-level encapsulation
- **HTTP Client**: Angular `HttpClient` with functional interceptors
- **Routing**: Angular Router with lazy-loaded route guards
- **Testing**: [Vitest](https://vitest.dev/) via Angular CLI
- **Build Tool**: Angular CLI 21 / `@angular/build`
- **Package Manager**: npm 11.6.2

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) `>= 18.x`
- [npm](https://www.npmjs.com/) `>= 9.x`
- [Angular CLI](https://angular.dev/tools/cli) `>= 21.x`

```bash
npm install -g @angular/cli
```

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/YoussifMo7amed/midmind-admin-web-main.git
cd midmind-admin-web-main
```

2. **Install dependencies**

```bash
npm install
```

3. **Configure the environment** (see [Environment Configuration](#environment-configuration))

4. **Start the development server**

```bash
ng serve
```

Open your browser and navigate to `http://localhost:4200/`. The application supports live reload during development.

---

## 📁 Project Structure

```
midmind-admin-web-main/
├── src/
│   ├── app/
│   │   ├── core/                        # Core module (singleton services, guards, interceptors)
│   │   │   ├── guards/                  # Route authentication guards
│   │   │   ├── interceptors/            # HTTP interceptors (auth token injection)
│   │   │   ├── models/                  # Shared TypeScript interfaces and models
│   │   │   └── services/                # Global services (AuthService, etc.)
│   │   ├── login/                       # Login page component
│   │   ├── home-dashboard/              # Home dashboard module
│   │   ├── overview-dashboard/          # Overview & statistics dashboard
│   │   ├── user-dashboard/              # User management module
│   │   ├── specialists-dashboard/       # Specialists management module
│   │   ├── payment-dashboard/           # Payment tracking module
│   │   ├── logs-dashboard/              # Audit logs module
│   │   ├── settings-dashboard/          # Settings module
│   │   ├── Action/                      # Shared action components
│   │   ├── app.routes.ts                # Application routing configuration
│   │   ├── app.config.ts                # Application bootstrapping config
│   │   └── app.ts                       # Root application component
│   ├── environments/
│   │   ├── environment.ts               # Development environment variables
│   │   └── environment.prod.ts          # Production environment variables
│   ├── index.html                       # Application entry HTML
│   ├── main.ts                          # Angular bootstrap entry point
│   └── styles.css                       # Global styles
├── angular.json                         # Angular CLI workspace configuration
├── package.json                         # Project dependencies and scripts
├── tsconfig.json                        # TypeScript base configuration
└── tsconfig.app.json                    # TypeScript app-specific configuration
```

---

## ⚙️ Environment Configuration

The application uses Angular environment files to manage API endpoints across environments.

**`src/environments/environment.ts`** (Development)
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000'
};
```

**`src/environments/environment.prod.ts`** (Production)
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-production-api.com'   // ← Update before deploying
};
```

> **Important**: Update `apiUrl` in `environment.prod.ts` to point to your live backend before running a production build.

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `ng serve` | Start the local development server at `http://localhost:4200` |
| `ng build` | Build the project for production into the `dist/` directory |
| `ng build --watch --configuration development` | Build in watch mode for development |
| `ng test` | Execute unit tests using the Vitest runner |
| `ng e2e` | Run end-to-end tests (requires an e2e framework to be configured) |
| `ng generate component <name>` | Scaffold a new Angular component |

---

## 🔐 Authentication

Authentication is implemented using **JWT (JSON Web Tokens)**:

1. The admin submits credentials (email or phone + password) via the Login page.
2. The `AuthService` sends a `POST` request to `/api/Login` on the backend.
3. On success, the JWT token is stored in `localStorage` under the key `token`.
4. The `authInterceptor` (functional HTTP interceptor) automatically:
   - Attaches the `Authorization: Bearer <token>` header to all outgoing API requests.
   - Handles `401 Unauthorized` responses by clearing the token and redirecting to `/login`.
5. Route guards protect all dashboard routes, redirecting unauthenticated users to the login page.

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork** the repository.
2. **Create** a feature branch: `git checkout -b feature/your-feature-name`
3. **Commit** your changes with a descriptive message following [Conventional Commits](https://www.conventionalcommits.org/).
4. **Push** to your branch: `git push origin feature/your-feature-name`
5. **Open a Pull Request** with a clear description of the changes.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">
  Built with ❤️ for the MedMind mental health platform.
</div>
