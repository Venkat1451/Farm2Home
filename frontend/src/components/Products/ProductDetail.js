import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import apiService from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import { formatCurrency } from '../../utils/currency';
import { getProductImage } from '../../utils/productImage';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const isAdmin = isAuthenticated && user?.role === 'admin';
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await apiService.getProduct(id);
      setProduct(response);
    } catch (err) {
      setError(err.message || 'Failed to fetch product details');
    } finally {
      setLoading(false);
    }
  };

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > 0 && value <= product.stock) {
      setQuantity(value);
    }
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (!product.isAvailable || product.stock === 0) {
      return;
    }

    try {
      setAddingToCart(true);
      await apiService.addToCart(product._id, quantity);
      // You could show a success message or redirect to cart
      navigate('/cart');
    } catch (err) {
      setError(err.message || 'Failed to add to cart');
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) {
    return (
      <div className="product-detail-container">
        <div className="loading">Loading product details...</div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-detail-container">
        <div className="alert alert-error">
          {error || 'Product not found'}
        </div>
        <Link to="/products" className="btn btn-outline">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="product-detail-container">
      <div className="breadcrumb">
        <Link to="/">Home</Link>
        <span className="separator">/</span>
        <Link to="/products">Products</Link>
        <span className="separator">/</span>
        <span className="current">{product.name}</span>
      </div>

      <div className="product-detail">
        <div className="product-image-section">
          <div className="product-image-large">
            <img
              src={getProductImage(product.image, product.name)}
              alt={product.name}
              onError={(e) => {
                e.target.src = getProductImage(null, product.name);
              }}
            />
            {product.isAvailable ? (
              <span className="availability-badge available">Available</span>
            ) : (
              <span className="availability-badge unavailable">Out of Stock</span>
            )}
          </div>
        </div>

        <div className="product-info-section">
          <h1 className="product-title">{product.name}</h1>
          
          <div className="product-category-badge">
            {product.category}
          </div>

          <div className="product-description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

          <div className="product-pricing">
            <div className="price-main">
              {formatCurrency(product.price)}
              <span className="price-unit">per {product.unit}</span>
            </div>
          </div>

          <div className="product-stock-info">
            <div className="stock-status">
              {product.stock > 0 ? (
                <>
                  <span className="stock-available">✓ In Stock</span>
                  <span className="stock-quantity">
                    {product.stock} {product.unit} available
                  </span>
                </>
              ) : (
                <span className="stock-unavailable">✗ Out of Stock</span>
              )}
            </div>
          </div>

          <div className="product-farmer-info">
            <h3>About the Farmer</h3>
            <div className="farmer-card">
              <div className="farmer-avatar">
                🌾
              </div>
              <div className="farmer-details">
                <h4>{product.farmer?.name || 'Local Farmer'}</h4>
                <p>Local farmer providing fresh, quality produce</p>
              </div>
            </div>
          </div>

          {product.isAvailable && product.stock > 0 && (
            <div className="purchase-section">
              <div className="quantity-selector">
                <label htmlFor="quantity" className="quantity-label">Quantity:</label>
                <div className="quantity-controls">
                  <button
                    className="quantity-btn"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <input
                    type="number"
                    id="quantity"
                    name="quantity"
                    value={quantity}
                    onChange={handleQuantityChange}
                    min="1"
                    max={product.stock}
                    className="quantity-input"
                  />
                  <button
                    className="quantity-btn"
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    disabled={quantity >= product.stock}
                  >
                    +
                  </button>
                </div>
                <span className="quantity-unit">{product.unit}</span>
              </div>

              <div className="total-price">
                Total: {formatCurrency(product.price * quantity)}
              </div>

              <button
                className="btn btn-primary btn-large"
                onClick={handleAddToCart}
                disabled={addingToCart || !isAuthenticated}
              >
                {addingToCart ? 'Adding to Cart...' : isAuthenticated ? 'Add to Cart' : 'Login to Add to Cart'}
              </button>
            </div>
          )}

          {!product.isAvailable && (
            <div className="unavailable-message">
              <p>This product is currently unavailable.</p>
            </div>
          )}

          {product.isAvailable && product.stock === 0 && (
            <div className="out-of-stock-message">
              <p>This product is temporarily out of stock.</p>
            </div>
          )}
        </div>
      </div>

      <div className="product-actions-bar">
        <Link to="/products" className="btn btn-outline">
          ← Back to Products
        </Link>
        {isAuthenticated && (
          <Link to="/cart" className="btn btn-outline">
            View Cart
          </Link>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
