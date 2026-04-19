# Farm2Home - Full-Stack E-Commerce Platform

Farm2Home is a complete e-commerce platform where farmers can directly sell their products to consumers. Built with Node.js, Express, MongoDB for the backend, and React for the frontend.

## Features

### User Authentication
- User registration with role selection (Farmer or Consumer)
- Secure login with JWT authentication
- Protected routes based on user roles

### Farmer Features
- Add new products with details (name, description, price, category, stock, unit, image)
- Edit existing products
- Delete products
- View all their own products in a dashboard

### Consumer Features
- Browse all available products from farmers
- Filter products by category
- Add products to shopping cart
- Update quantities in cart
- Remove items from cart
- Place orders with shipping address
- View order history and track order status

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

### Frontend
- **React** - UI library
- **React Router** - Routing
- **Axios** - HTTP client
- **CSS3** - Styling

## Project Structure

```
Farm2Home/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── cart.js
│   │   └── orders.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── ProductCard.js
│   │   │   ├── ProductForm.js
│   │   │   └── PrivateRoute.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── FarmerDashboard.js
│   │   │   ├── ConsumerProducts.js
│   │   │   ├── Cart.js
│   │   │   └── Orders.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher)
- **npm** (v6 or higher) or **yarn**
- **MongoDB** (v4.4 or higher) - Make sure MongoDB is running on your system

## Installation & Setup

### 1. Clone or Navigate to the Project

```bash
cd Farm2Home
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create a .env file (copy from .env.example if available)
# Or create manually with the following content:
```

Create a `.env` file in the `backend` directory with:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/farm2home
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

**Important:** Change the `JWT_SECRET` to a strong, random string in production!

```bash
# Start the backend server
npm start

# Or for development with auto-reload:
npm run dev
```

The backend server will run on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create a .env file (optional, defaults to localhost:5000)
# Create .env file with:
```

Create a `.env` file in the `frontend` directory (optional):

```
REACT_APP_API_URL=http://localhost:5000
```

```bash
# Start the frontend development server
npm start
```

The frontend will run on `http://localhost:3000` and automatically open in your browser.

## Usage Guide

### For Farmers

1. **Register/Login**
   - Go to Register page and select "Farmer" as your role
   - Complete registration and login

2. **Add Products**
   - Navigate to "My Dashboard"
   - Click "Add New Product"
   - Fill in product details:
     - Name, Description, Price, Category
     - Stock quantity and Unit (kg, lb, piece, etc.)
     - Image URL (optional)
   - Click "Add Product"

3. **Manage Products**
   - View all your products in the dashboard
   - Click "Edit" to modify product details
   - Click "Delete" to remove a product

### For Consumers

1. **Register/Login**
   - Go to Register page and select "Consumer" as your role
   - Complete registration and login

2. **Browse Products**
   - Navigate to "Products" page
   - Browse all available products
   - Use category filter to find specific products
   - Select quantity and click "Add to Cart"

3. **Shopping Cart**
   - Go to "Cart" page
   - Review items and adjust quantities
   - Remove items if needed
   - Enter shipping address
   - Click "Place Order"

4. **View Orders**
   - Go to "Orders" page
   - View all your past orders
   - Check order status and details

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Products
- `GET /api/products` - Get all products (role-based)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Farmer only)
- `PUT /api/products/:id` - Update product (Farmer, owner only)
- `DELETE /api/products/:id` - Delete product (Farmer, owner only)

### Cart
- `GET /api/cart` - Get user's cart (Consumer only)
- `POST /api/cart` - Add item to cart (Consumer only)
- `PUT /api/cart/:itemId` - Update cart item quantity (Consumer only)
- `DELETE /api/cart/:itemId` - Remove item from cart (Consumer only)
- `DELETE /api/cart` - Clear entire cart (Consumer only)

### Orders
- `GET /api/orders` - Get user's orders (Consumer only)
- `GET /api/orders/:id` - Get single order (Consumer only)
- `POST /api/orders` - Place new order (Consumer only)

## Database Models

### User
- name, email, password, role (farmer/consumer), address, phone

### Product
- name, description, price, category, image, stock, unit, farmer (reference), isAvailable

### Cart
- user (reference), items (array of {product, quantity})

### Order
- user (reference), items (array with product details), totalAmount, shippingAddress, status, paymentStatus

## Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Role-based access control (RBAC)
- Input validation with express-validator
- Protected API routes with middleware

## Development Notes

### Backend
- Uses Express.js for RESTful API
- MongoDB connection with Mongoose
- Error handling and validation
- CORS enabled for frontend communication

### Frontend
- React functional components with hooks
- Context API for state management
- React Router for navigation
- Responsive design with CSS
- Axios for API calls

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod` or start MongoDB service
- Check MONGODB_URI in backend/.env file
- Default connection: `mongodb://localhost:27017/farm2home`

### Port Already in Use
- Backend: Change PORT in backend/.env
- Frontend: React will prompt to use a different port

### CORS Errors
- Ensure backend CORS is configured (already included)
- Check API_URL in frontend/.env matches backend URL

### Authentication Issues
- Clear browser localStorage
- Check JWT_SECRET is set in backend/.env
- Verify token is being sent in Authorization header

## Production Deployment

Before deploying to production:

1. **Backend:**
   - Change JWT_SECRET to a strong, random string
   - Set NODE_ENV=production
   - Use a production MongoDB URI (MongoDB Atlas recommended)
   - Enable HTTPS
   - Set up proper error logging

2. **Frontend:**
   - Update REACT_APP_API_URL to production backend URL
   - Run `npm run build` to create production build
   - Deploy build folder to hosting service (Netlify, Vercel, etc.)

## License

This project is open source and available for educational purposes.

## Support

For issues or questions, please check:
- MongoDB connection
- Environment variables
- Node.js and npm versions
- Browser console for frontend errors
- Server logs for backend errors

---

**Happy Farming! 🌾**


