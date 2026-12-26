# ServeEase – Frontend

A React + Vite frontend application for **ServeEase**, featuring service browsing, authentication pages, and role-based dashboards for customers, service providers, and admins.

## Features
- **Home Page:** Landing page and navigation bar (`Home.jsx`, `Navbar.jsx`)
- **Authentication:** Login and registration pages (`Login.jsx`, `Register.jsx`)
- **Role-Based Dashboards:**
  - Customer Dashboard (`CustomerDashboard.jsx`)
  - Provider Dashboard (`ProviderDashboard.jsx`)
  - Admin Dashboard (`AdminDashboard.jsx`)
- **Mock Data:** Sample service listings stored in `src/data/mockServices.js`

## Tech Stack
- **Frontend:** React, JavaScript (JSX), CSS
- **Build Tool:** Vite
- **Linting:** Oxlint

## Project Structure
```text
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   └── Navbar.jsx
│   ├── data/
│   │   └── mockServices.js
│   ├── pages/
│   │   ├── AdminDashboard.jsx
│   │   ├── CustomerDashboard.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── ProviderDashboard.jsx
│   │   └── Register.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
