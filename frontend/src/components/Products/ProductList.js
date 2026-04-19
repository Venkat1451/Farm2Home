import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import apiService from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import { formatCurrency } from '../../utils/currency';
import { getProductImage } from '../../utils/productImage';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [addingProductId, setAddingProductId] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [showAddPopup, setShowAddPopup] = useState(false);
  const [filters, setFilters] = useState({
    category: '',
    search: '',
    sortBy: 'createdAt',
    sortOrder: 'desc'
  });
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const isFarmer = isAuthenticated && user?.role === 'farmer';
  const isAdmin = isAuthenticated && user?.role === 'admin';

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(null), 3000);
    return () => clearTimeout(timer);
  }, [feedback]);

  useEffect(() => {
    if (!showAddPopup) return;
    const timer = setTimeout(() => setShowAddPopup(false), 2000);
    return () => clearTimeout(timer);
  }, [showAddPopup]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await apiService.getProducts();
      
      let filteredProducts = response;
      
      // Apply category filter
      if (filters.category) {
        filteredProducts = filteredProducts.filter(
          product => product.category.toLowerCase() === filters.category.toLowerCase()
        );
      }
      
      // Apply search filter
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        filteredProducts = filteredProducts.filter(
          product =>
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );
      }
      
      // Apply sorting
      filteredProducts.sort((a, b) => {
        let aValue = a[filters.sortBy];
        let bValue = b[filters.sortBy];
        
        if (filters.sortBy === 'price') {
          aValue = parseFloat(aValue);
          bValue = parseFloat(bValue);
        }
        
        if (filters.sortOrder === 'asc') {
          return aValue > bValue ? 1 : -1;
        } else {
          return aValue < bValue ? 1 : -1;
        }
      });
      
      setProducts(filteredProducts);
    } catch (err) {
      setError(err.message || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddToCart = async (productId) => {
    if (isAdmin) {
      setFeedback({ type: 'error', message: 'Admin users cannot order products' });
      return;
    }
    
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      const product = products.find(p => (p._id || p.id) === productId);
      if (product) {
        setAddingProductId(productId);
        // Use the product's id (from test server) not _id
        await apiService.addToCart(product.id || productId, 1);
        setFeedback({ type: 'success', message: 'Product added to cart!' });
        setShowAddPopup(true);
      }
    } catch (err) {
      console.error('Add to cart error:', err);
      setFeedback({ type: 'error', message: err.message || 'Failed to add product to cart' });
    } finally {
      setAddingProductId(null);
    }
  };

  const getUniqueCategories = () => {
    const categories = [...new Set(products.map(product => product.category))];
    return categories.sort();
  };

  if (loading) {
    return (
      <div className="product-list-container">
        <div className="loading">Loading products...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="product-list-container">
        <div className="alert alert-error">{error}</div>
      </div>
    );
  }

  return (
    <div className="product-list-container">
      <div className="product-list-header">
        <h1>Fresh Products</h1>
        <p>Browse fresh produce from local farmers</p>
      </div>

      {isFarmer && (
        <div className="farmer-callout">
          <div>
            <h2>Farmer Inventory View</h2>
            <p>
              You are logged in as a farmer. Use your dashboard to add new produce listings or increase
              the stock of existing items so buyers can purchase them.
            </p>
          </div>
          <div className="farmer-callout-actions">
            <Link to="/farmer-dashboard" className="btn btn-primary">
              Manage Products
            </Link>
          </div>
        </div>
      )}

      {feedback && (
        <div className={`alert ${feedback.type === 'error' ? 'alert-error' : 'alert-success'}`}>
          {feedback.message}
        </div>
      )}
      {showAddPopup && (
        <div className="modal-overlay success">
          <div className="modal success">
            <h3>Added to cart</h3>
            <p>Item is now in your cart.</p>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="filters-section">
        <div className="filters-grid">
          <div className="filter-group">
            <label htmlFor="search" className="filter-label">Search</label>
            <input
              type="text"
              id="search"
              name="search"
              value={filters.search}
              onChange={handleFilterChange}
              className="filter-input"
              placeholder="Search products..."
            />
          </div>

          <div className="filter-group">
            <label htmlFor="category" className="filter-label">Category</label>
            <select
              id="category"
              name="category"
              value={filters.category}
              onChange={handleFilterChange}
              className="filter-input"
            >
              <option value="">All Categories</option>
              {getUniqueCategories().map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="sortBy" className="filter-label">Sort By</label>
            <select
              id="sortBy"
              name="sortBy"
              value={filters.sortBy}
              onChange={handleFilterChange}
              className="filter-input"
            >
              <option value="createdAt">Newest First</option>
              <option value="price">Price</option>
              <option value="name">Name</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="sortOrder" className="filter-label">Order</label>
            <select
              id="sortOrder"
              name="sortOrder"
              value={filters.sortOrder}
              onChange={handleFilterChange}
              className="filter-input"
            >
              <option value="desc">Descending</option>
              <option value="asc">Ascending</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {products.length === 0 ? (
        <div className="no-products">
          <h3>No products found</h3>
          <p>Try adjusting your filters or check back later for new products.</p>
        </div>
      ) : (
        <div className="products-grid">
          {products.map(product => (
            <div key={product._id || product.id} className="product-card">
              <div className="product-image">
                <img
                  src={getProductImage(product.image, product.name)}
                  alt={product.name}
                  onError={(e) => {
                    e.target.src = getProductImage(null, product.name);
                  }}
                />
                <span className="availability-badge available">Available</span>
              </div>

              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">
                  {product.description.length > 100
                    ? `${product.description.substring(0, 100)}...`
                    : product.description}
                </p>
                
                <div className="product-meta">
                  <span className="product-category">{product.category}</span>
                  <span className="product-price">
                    {formatCurrency(product.price)} / {product.unit}
                  </span>
                </div>

                <div className="product-stock">
                  <span className="stock-info">
                    {product.stock} {product.unit} in stock
                  </span>
                </div>

                <div className="product-farmer">
                  <span className="farmer-name">
                    🌾 {product.farmer?.name || 'Local Farmer'}
                  </span>
                </div>

                <div className="product-actions">
                  <Link to={`/products/${product._id || product.id}`} className="btn btn-outline-primary me-2">
                    View Details
                  </Link>
                  {!isFarmer && !isAdmin && (
                    <button
                      onClick={() => handleAddToCart(product._id || product.id)}
                      disabled={addingProductId === (product._id || product.id)}
                      className="btn btn-primary"
                    >
                      {addingProductId === (product._id || product.id) ? (
                        <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
                      ) : null}
                      Add to Cart
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;
