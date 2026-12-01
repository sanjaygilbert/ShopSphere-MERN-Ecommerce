# Architecture and data model

## Request flow
React pages/components -> Axios (`client/src/api.js`) -> Express routes -> authentication/role middleware -> controllers -> Mongoose models -> MongoDB.

## MongoDB collections
### users
- `name: String`
- `email: String` (unique, lowercase)
- `password: String` (bcrypt hash; excluded from normal queries)
- `role: customer | admin`

### products
- `name`, `description`, `category`, `image`
- `price`, `compareAtPrice`, `stock`, `rating`
- `featured`, `createdAt`, `updatedAt`

### orders
- `user` reference to users
- `items[]`: product reference, name/image/price snapshot, quantity
- `shippingAddress`: fullName, phone, address, city, postalCode, country
- `subtotal`, `shippingFee`, `total`
- `paymentMethod` (COD), `paymentStatus`, `status`

## Security notes
- JWT is required for account and order routes.
- Admin-only middleware protects catalogue mutations and order administration.
- The order API calculates totals from current database product prices and checks stock server-side. Never trust client-submitted prices.
- Passwords are hashed using bcrypt.
- For production, consider HttpOnly secure cookies, CSRF protection, email verification, password reset, audit logs and stricter validation.
