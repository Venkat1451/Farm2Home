import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const ConsumerDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard">
      <div className="container">
        <h1>Welcome, {user?.name || 'Consumer'}!</h1>
        <div className="dashboard-grid">
          <div className="dashboard-card">
            <h3>Browse Products</h3>
            <p>Explore fresh farm products</p>
            <Link to="/products" className="btn btn-primary">
              View Products
            </Link>
          </div>
          <div className="dashboard-card">
            <h3>Your Orders</h3>
            <p>Track your orders</p>
            <Link to="/orders" className="btn btn-outline-primary">
              View Orders
            </Link>
          </div>
          <div className="dashboard-card">
            <h3>Shopping Cart</h3>
            <p>Review your cart</p>
            <Link to="/cart" className="btn btn-outline-primary">
              View Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsumerDashboard;
