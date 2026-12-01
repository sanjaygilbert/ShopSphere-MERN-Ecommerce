# ShopSphere — MERN E-Commerce Platform

A portfolio-ready full-stack e-commerce application built with MongoDB, Express, React and Node.js.

## Features
- JWT register/login and protected routes; bcrypt password hashing
- Product catalogue, search, category filter and product details
- Persistent shopping cart (local browser storage)
- Checkout with Cash on Delivery demo flow
- Customer order history
- Admin dashboard: product CRUD, order list and order status updates
- Responsive modern UI
- Server-side validation, ownership checks, Helmet, rate limiting

## Stack
React 18 + Vite, React Router, Axios, Lucide, Node.js, Express, MongoDB/Mongoose, JWT, bcryptjs.

## Requirements
Node.js 18+ and MongoDB Atlas, or a local MongoDB replica set (order placement uses transactions). A standalone local MongoDB server does not support the transaction used for stock-safe checkout.

## Setup
### Backend
```bash
cd server
cp .env.example .env
# Set MONGO_URI and a long random JWT_SECRET
npm install
npm run seed   # inserts demo products and creates admin user if absent
npm run dev
```
API: http://localhost:5000/api

### Frontend
In another terminal:
```bash
cd client
cp .env.example .env
npm install
npm run dev
```
Open http://localhost:5173

## Demo admin
The seed script creates:
- Email: `admin@shopsphere.dev`
- Password: `Admin@12345`

Change the password immediately after first login. Do not use demo credentials in production.

## Environment
`server/.env`
- `PORT=5000`
- `MONGO_URI=mongodb://127.0.0.1:27017/shopsphere`
- `JWT_SECRET=replace_with_a_long_random_secret`
- `CLIENT_URL=http://localhost:5173`
- `ADMIN_EMAIL=admin@shopsphere.dev`
- `ADMIN_PASSWORD=Admin@12345`

`client/.env`
- `VITE_API_URL=http://localhost:5000/api`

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

## Deployment
1. Create a MongoDB Atlas cluster and database user; allow your deployment server IPs.
2. Deploy `server` to Render/Railway/Fly.io. Add all backend environment variables. Set `CLIENT_URL` to your deployed frontend URL.
3. Deploy `client` to Vercel/Netlify. Set `VITE_API_URL` to `https://YOUR-BACKEND-DOMAIN/api`.
4. For Vercel SPA routing, add `client/vercel.json`.
5. Seed the production database only if needed, then change the seeded admin password.
6. Test register/login, add-to-cart, checkout, order history and admin workflows.

## Resume bullet points
**ShopSphere — Full-Stack E-Commerce Platform | MERN**
- Built a responsive e-commerce platform using MongoDB, Express.js, React.js and Node.js.
- Implemented JWT-based authentication, role-based admin access and bcrypt password hashing.
- Developed REST APIs and MongoDB models for product catalogue and order management.
- Created shopping cart, checkout, customer order history and admin product/order dashboards.
- Added product search, category filtering, pagination and responsive layouts.

## Important
This is an educational portfolio project. Checkout uses Cash on Delivery as a demo payment method; it does not collect card data or process real online payments. Add a trusted payment provider with server-side verification before accepting online payments.
