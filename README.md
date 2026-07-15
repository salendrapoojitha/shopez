# ShopEZ - Premium MERN E-Commerce Platform

ShopEZ is a fully functional, MERN-stack academic e-commerce web application. It features secure JWT authorization, database-persisted shopping carts, dynamic search and category catalogs, product CRUD, and order status updates.

## Technical Architecture Overview

ShopEZ operates on a classic three-tier architecture:
1. **Frontend Presentation**: React (Vite) + Tailwind CSS (v4) + React Router + Context API. Communicates with the backend exclusively via Axios REST calls.
2. **Application Server**: Node.js + Express.js API routing. Includes authorization middleware (`protect`, `admin`) to verify tokens and role privileges.
3. **Database Layer**: MongoDB + Mongoose modeling.

To make ShopEZ run out of the box on **any** system without requiring a running global MongoDB installation, the database connection configures an **automatic fallback**:
* It attempts to connect to `MONGO_URI` (defaulting to local port `27017`).
* If the connection fails (e.g., local MongoDB service is not started/installed), the server spins up a real, local **in-memory MongoDB instance** using `mongodb-memory-server` and connects Mongoose to it automatically.
* It checks if the database catalog is empty; if empty, it seeds default products and accounts on startup.

---

## Workspace Setup Instructions

### Prerequisites
* [Node.js](https://nodejs.org/) (v16+ recommended)
* npm (bundled with Node)

### Folder Structure
* `client/`: React + Vite + Tailwind CSS v4 codebase.
* `server/`: Express + MongoDB/Mongoose API codebase.

---

## Installation & Setup

1. **Clone or Navigate to Project Root**:
   ```bash
   cd C:\Users\salen\.gemini\antigravity-ide\scratch\shopez
   ```

2. **Configure Environment Variables**:
   * **Backend**: Copy the environment template in `server/` to configure secrets:
     ```bash
     cd server
     cp .env.example .env
     ```
     By default, `server/.env` is configured with:
     ```ini
     PORT=5000
     MONGO_URI=mongodb://127.0.0.1:27017/shopez
     JWT_SECRET=shopez_jwt_secret_key_12345
     ```
   * **Frontend**: Copy the environment template in `client/` to configure API host:
     ```bash
     cd ../client
     cp .env.example .env
     ```
     By default, `client/.env` is configured with:
     ```ini
     VITE_API_URL=http://localhost:5000
     ```

3. **Install Dependencies**:
   * **Backend**:
     ```bash
     cd ../server
     npm install
     ```
   * **Frontend**:
     ```bash
     cd ../client
     npm install
     ```

---

## How to Run

For development, run both the backend server and frontend client concurrently:

### 1. Start Express Backend
From the `server` directory, run:
```bash
npm run dev
```
* **Port**: Runs on `http://localhost:5000`
* **Auto-Seeding**: Upon startup, the database auto-checks. If the product collection is empty, it populates default categories (Electronics, Fashion, Home, Sports, Books) and mock accounts.

### 2. Start Vite React Frontend
From the `client` directory, run:
```bash
npm run dev
```
* **Port**: Runs on `http://localhost:5173`

---

## Demo Accounts (Academic Sandbox)

Use these seeded credentials to test workflows without registering:

### 1. Regular Customer
* **Email**: `user@shopez.com`
* **Password**: `User123!`
* **Capabilities**: Browse items, search/filter catalog, add items to cart, refresh to check persistence, place COD or mock orders, check order history.

### 2. Staff Administrator
* **Email**: `admin@shopez.com`
* **Password**: `Admin123!`
* **Capabilities**: Access the hidden Admin Panel in the navbar, perform CRUD (create, view, edit, delete products) in the catalog database, view all customer order invoices, and update order statuses.
