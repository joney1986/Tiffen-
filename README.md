# Tiffin Service Web Application

This is a full-stack web application for a tiffin delivery service, built with a Node.js backend and a React frontend. It provides a complete workflow for customers to order meals and for an administrator to manage the service.

## Technology Stack

*   **Backend:**
    *   Node.js
    *   Express.js
    *   MongoDB (with Mongoose)
    *   JSON Web Tokens (JWT) for Authentication
*   **Frontend:**
    *   React.js (with Vite)
    *   React Router for navigation
    *   Axios for API communication

## Features

### For Customers
- **User Authentication:** Secure registration and login system.
- **Dynamic Daily Menu:** View the menu for the day ("Aaj ki Thali").
- **Thali Customization:** Customize your meal by choosing from available options for daal, sabji, rice, etc.
- **Real-Time Price Calculation:** The total price updates automatically as you customize your thali.
- **Order Placement:** Place daily orders with options for delivery slots and payment methods (COD/UPI).
- **Subscription Management:**
    - Purchase weekly or monthly subscription plans.
    - Pause and resume subscriptions as needed.
- **Dashboard:** A personal dashboard to view order history and manage subscription status.

### For Admins
- **Secure Admin Panel:** A dedicated and protected area for service management.
- **Menu Management:**
    - Create and update the menu for any given day.
    - Set the base price for the thali.
    - Add new food items (e.g., new sabjis or daals) to the system.
- **Order Management:**
    - View all orders from all customers.
    - Filter orders by date.
    - Update the status of each order (e.g., Confirmed, Out for Delivery, Delivered).
- **User Management:**
    - View a list of all registered users.
    - See user roles and their current subscription status.

---

## Getting Started: Project Setup

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

*   **Node.js** (v18 or later recommended)
*   **npm** (comes with Node.js)
*   **MongoDB:** A running instance of MongoDB (local or cloud-based like MongoDB Atlas).

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Set up the Backend:**
    ```bash
    cd backend
    npm install
    ```

3.  **Set up the Frontend:**
    ```bash
    cd ../frontend
    npm install
    ```

### Configuration

1.  **Backend Environment:**
    - In the `backend` directory, there is a `.env` file.
    - Make sure the `MONGO_URI` variable points to your running MongoDB instance. The default is `mongodb://localhost:27017/tiffin-service`.
    - You can also change the `PORT` and `JWT_SECRET` if needed.

2.  **Create an Admin User:**
    - The application distinguishes between `customer` and `admin` roles. To access the admin panel, you need an admin user.
    - **Register a new user** through the application's registration page normally.
    - **Manually update the user's role** in your MongoDB database. Find the user you just created in the `users` collection and change their `role` field from `"customer"` to `"admin"`.

### Running the Application

1.  **Start the Backend Server:**
    - In the `backend` directory, run:
    ```bash
    npm start
    # Or use nodemon if you have it installed globally: nodemon index.js
    ```
    - The backend server should now be running on the port specified in your `.env` file (default is 5001).

2.  **Start the Frontend Application:**
    - In a separate terminal, navigate to the `frontend` directory and run:
    ```bash
    npm run dev
    ```
    - The React development server will start, and you can access the application in your browser at `http://localhost:5173` (or another port if 5173 is in use).
