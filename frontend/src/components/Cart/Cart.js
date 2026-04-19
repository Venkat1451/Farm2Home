import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import apiService from '../../services/api';
import { formatCurrency } from '../../utils/currency';
import { getProductImage } from '../../utils/productImage';

const Cart = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatingItemId, setUpdatingItemId] = useState(null);
  const [checkoutMessage, setCheckoutMessage] = useState(null);
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [shippingAddress, setShippingAddress] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await apiService.getCart();
      // Handle both array and object with items property
      setCart({ items: Array.isArray(response) ? response : (response?.items || []) });
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to load cart');
      setCart({ items: [] });
    } finally {
      setLoading(false);
    }
  };

  const handleQuantityChange = async (itemId, quantity) => {
    if (quantity < 1) return;
    try {
      setUpdatingItemId(itemId);
      // For now, just fetch the cart again since we don't have updateCartItem endpoint
      await fetchCart();
    } catch (err) {
      setError(err.message || 'Failed to update item');
    } finally {
      setUpdatingItemId(null);
    }
  };

  const handleRemoveItem = async (itemId) => {
    try {
      setUpdatingItemId(itemId);
      await apiService.removeFromCart(itemId);
      await fetchCart();
    } catch (err) {
      setError(err.message || 'Failed to remove item');
    } finally {
      setUpdatingItemId(null);
    }
  };

  const handleCheckout = () => {
    if (!shippingAddress.trim()) {
      setCheckoutMessage('Please provide a shipping address before checkout.');
      return;
    }

    setCheckoutMessage('Thank you! Choose a payment method to complete your order.');
    setSelectedPayment(null);
    setShowPaymentOptions(true);
  };

  const confirmPayment = () => {
    if (!selectedPayment) return;
    setShowPaymentOptions(false);
    setShowSuccessPopup(true);
    setCheckoutMessage(`Order placed via ${selectedPayment === 'upi' ? 'UPI' : 'Cash on Delivery'}`);
    createOrder();
  };

  const createOrder = async () => {
    try {
      const trimmedAddress = shippingAddress.trim() || 'Customer Address';
      await apiService.createOrder({ shippingAddress: trimmedAddress });
      await fetchCart();
      setShippingAddress('');
      setTimeout(() => {
        navigate('/orders', { state: { orderSuccess: true } });
      }, 500);
    } catch (error) {
      setCheckoutMessage(error.message || 'Failed to place order');
    } finally {
      setTimeout(() => {
        setShowSuccessPopup(false);
        setCheckoutMessage(null);
      }, 3000);
    }
  };

  const calculateTotal = () => {
    if (!cart || !cart.items) return 0;
    return cart.items.reduce((total, item) => {
      const price = item.price || item.product?.price || 0;
      return total + price * (item.quantity || 1);
    }, 0);
  };

  const getCartTotal = calculateTotal;

  if (loading) {
    return (
      <div className="cart-container">
        <div className="loading">Loading cart...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="cart-container">
        <div className="alert alert-error">{error}</div>
        <button className="btn btn-primary" onClick={fetchCart}>Retry</button>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="cart-container">
        <div className="cart-header">
          <h1>Shopping Cart</h1>
          <p>Your selected farm-fresh products</p>
        </div>

        <div className="cart-content">
          <div className="cart-empty">
            <div className="empty-cart-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Add some fresh produce from local farmers to get started!</p>
            <Link to="/products" className="btn btn-primary">
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h1>Shopping Cart</h1>
        <p>Your farm-fresh selections in one place</p>
      </div>

      {checkoutMessage && (
        <div className="alert alert-success">
          {checkoutMessage}
        </div>
      )}

      <div className="cart-content">
        <div className="cart-items">
          {cart.items.map(item => (
            <div key={item.productId || item._id} className="cart-item">
              <div className="cart-item-media" onClick={() => navigate(`/products/${item.productId || item.product?._id}`)}>
                <img
                  src={item.image || getProductImage(item.product?.image, item.name || item.product?.name)}
                  alt={item.name || item.product?.name || 'Product image'}
                  onError={(e) => {
                    e.target.src = getProductImage(null, item.name || item.product?.name);
                  }}
                />
              </div>
              <div className="cart-item-info" onClick={() => navigate(`/products/${item.productId || item.product?._id}`)}>
                <h3>{item.name || item.product?.name || 'Product removed'}</h3>
                <p>{item.description || item.product?.description || 'Fresh farm product'}</p>
                <span className="cart-item-price">{formatCurrency(item.price || item.product?.price || 0)} / {item.unit || item.product?.unit || 'unit'}</span>
              </div>

              <div className="cart-item-actions">
                <div className="quantity-controls">
                  <button
                    className="quantity-btn"
                    onClick={() => handleQuantityChange(item.productId || item._id, (item.quantity || 1) - 1)}
                    disabled={(item.quantity || 1) <= 1 || updatingItemId === (item.productId || item._id)}
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={item.quantity || 1}
                    onChange={(e) => handleQuantityChange(item.productId || item._id, parseInt(e.target.value, 10))}
                    min="1"
                    className="quantity-input"
                    disabled={updatingItemId === (item.productId || item._id)}
                  />
                  <button
                    className="quantity-btn"
                    onClick={() => handleQuantityChange(item.productId || item._id, (item.quantity || 1) + 1)}
                    disabled={updatingItemId === (item.productId || item._id)}
                  >
                    +
                  </button>
                </div>
                <button
                  className="btn btn-outline"
                  onClick={() => handleRemoveItem(item.productId || item._id)}
                  disabled={updatingItemId === (item.productId || item._id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Items ({cart.items.length})</span>
            <span>{formatCurrency(getCartTotal())}</span>
          </div>
          <div className="summary-row">
            <span>Delivery</span>
            <span>Calculated at checkout</span>
          </div>
          <div className="summary-total">
            <span>Total</span>
            <span>{formatCurrency(getCartTotal())}</span>
          </div>
          <div className="form-group">
            <label htmlFor="shipping" className="form-label">Shipping Address</label>
            <textarea
              id="shipping"
              className="form-input"
              rows="3"
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
              placeholder="Enter your delivery address"
            />
          </div>
          <button className="btn btn-primary btn-full" onClick={handleCheckout} disabled={!shippingAddress.trim()}>
            Proceed to Checkout
          </button>
          <Link to="/products" className="btn btn-outline btn-full">
            Continue Shopping
          </Link>
        </div>
      </div>

      {showPaymentOptions && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Select Payment Method</h3>
            <div className="payment-options">
              <label className={`payment-option ${selectedPayment === 'upi' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="payment"
                  value="upi"
                  checked={selectedPayment === 'upi'}
                  onChange={() => setSelectedPayment('upi')}
                />
                Pay through UPI
              </label>
              <label className={`payment-option ${selectedPayment === 'cod' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={selectedPayment === 'cod'}
                  onChange={() => setSelectedPayment('cod')}
                />
                Cash on Delivery
              </label>
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setShowPaymentOptions(false)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={confirmPayment} disabled={!selectedPayment}>
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {showSuccessPopup && (
        <div className="modal-overlay success">
          <div className="modal success">
            <h3>Your order successfully placed</h3>
            <p>Thank you</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
