import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    farmers: 0,
    consumers: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAdminStats();
  }, []);

  const fetchAdminStats = async () => {
    try {
      setLoading(true);
      const response = await api.getAdminStats();
      setStats(response);
    } catch (err) {
      console.error('Error fetching admin stats:', err);
      setError('Failed to load dashboard statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-dashboard">
        <div className="loading">Loading dashboard...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-dashboard">
        <div className="error">{error}</div>
        <button onClick={fetchAdminStats}>Retry</button>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <p className="welcome-message">Welcome back, {user?.name}!</p>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <img src="/images/users-icon.png" alt="Users" onError={(e) => { e.target.style.display = 'none'; }} />
          </div>
          <h3>{stats.totalUsers}</h3>
          <p>Total Users</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <img src="/images/products-icon.png" alt="Products" onError={(e) => { e.target.style.display = 'none'; }} />
          </div>
          <h3>{stats.totalProducts}</h3>
          <p>Total Products</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <img src="/images/farmers-icon.png" alt="Farmers" onError={(e) => { e.target.style.display = 'none'; }} />
          </div>
          <h3>{stats.farmers}</h3>
          <p>Farmers</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <img src="/images/consumers-icon.png" alt="Consumers" onError={(e) => { e.target.style.display = 'none'; }} />
          </div>
          <h3>{stats.consumers}</h3>
          <p>Consumers</p>
        </div>
      </div>

          </div>
  );
};

export default AdminDashboard;
