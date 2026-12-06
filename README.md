# ShopSphere — MERN Stack E-Commerce Application

A modern, full-stack e-commerce web application built using the MERN Stack (MongoDB, Express.js, React.js, and Node.js). ShopSphere provides a complete online shopping experience with secure authentication, product management, shopping cart, order processing, product reviews, and an admin dashboard

## Live Demo

Frontend: `https://shopsphere-frontend-eight.vercel.appBackend`
API:`https://shopsphere-backend-2skj.onrender.comGitHub`
Repository: `https://github.com/sanjaygilbert/ShopSphere-MERN-Ecommer`

## Project Overview

ShopSphere is a full-stack e-commerce platform developed to demonstrate practical knowledge of MERN Stack development.

The application supports two main roles:
  Customer: Browse products, manage shopping carts, place orders, and submit product reviews.
  Administrator: Manage products, monitor orders, manage customers, and view dashboard statistics.

## Key Features

  .User registration and login
  .JWT authentication
  .Product listing and product details
  .Shopping cart and checkout
  .Order management
  .Product ratings and reviews
  .Admin dashboard
  .Admin product management
  .Admin order and customer management
  .Responsive user interface  

## Technology Used

Technology           Purpose
React.js             Frontend development
Vite                 Frontend build tool
Node.js              Backend runtime
Express.js           REST API development
MongoDB Atlas        Cloud database
Mongoose             Database modeling
JWT                  Authentication 
bcryptjs             Password hashing
Axios                API communication
Recharts             Dashboard charts
Lucide React         Icons 
CSS3                 Responsive UI
Vercel               Frontend deployment
Render               Backend deployment

## Project Structure

shopsphere-mern/
│
├── client/
│ ├── public/
│ └── src/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   └── main.jsx
│
├── server/
│ ├── src/
│ │ ├── config/
│ │ ├── controllers/
│ │ ├── middleware/
│ │ ├── models/
│ │ ├── routes/
│ │ └── server.js
│ ├── .env
│ └── package.json
│
├── README.md
└── .gitignore

### Installation & Setup
### Backend

cd server
npm install
Creat a .env file inside the server directory:
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
Start the backend
  npm run dev
Backend runs at: `http://localhost:5000/api`

### Frontend
In another terminal:

cd client
npm install
Creat a .env file inside the Client directory:
   VITE_API_URL=`http://localhost:5000/api`
Start the frontend   
   npm run dev
Frontend runs at: `http://localhost:5173`

## API overview

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (auth)

### Products

- `GET /api/products` supports `search`, `category`, `sort`, `page`, `limit`
- `GET /api/products/:id`
- `POST /api/products` (admin)
- `PUT /api/products/:id` (admin)
- `DELETE /api/products/:id` (admin)

### Orders

- `POST /api/orders` (auth)
- `GET /api/orders/my` (auth)
- `GET /api/orders` (admin)
- `PATCH /api/orders/:id/status` (admin)

## Environment Variables

Backend(server/.env)
   .PORT
   .MONGO_URL
   .JWT_SECRET

Frontend(client?.env)
   .VITE_API_URL

## Deployment

Component         Platform
Frontend          Vercel
Backend           Render
Database          MongoDB Atlas

