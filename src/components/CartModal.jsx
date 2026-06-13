import React, { useState } from 'react';

// Modal showing all cart items, total bill, address input, and checkout flow
function CartModal({ cart, onClose, onAddToCart, onRemoveFromCart, onClearCart }) {
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formError, setFormError] = useState('');

  // Calculate values
  const itemsTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = itemsTotal > 0 ? 40 : 0;
  const gst = Math.round(itemsTotal * 0.05); // 5% tax
  const grandTotal = itemsTotal + deliveryFee + gst;

  // Handle place order
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!address.trim()) {
      setFormError('Please enter your delivery address!');
      return;
    }
    // Simulate order placement
    setOrderPlaced(true);
    setFormError('');
    setTimeout(() => {
      onClearCart();
    }, 3000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="cart-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-modal-btn" onClick={onClose}>✕</button>

        {orderPlaced ? (
          <div className="order-success-screen">
            <span className="success-icon">🎉</span>
            <h2>Order Placed Successfully!</h2>
            <p>Your delicious food is being prepared and will arrive soon.</p>
            <div className="success-delivery-animation">
              <span className="delivery-bike">🛵💨</span>
            </div>
            <p className="success-subtext">Redirecting you back shortly...</p>
          </div>
        ) : (
          <>
            <h2>Your Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)</h2>

            {cart.length === 0 ? (
              <div className="empty-cart-view">
                <span className="empty-cart-icon">🛒</span>
                <h3>Your cart is empty</h3>
                <p>Add some tasty items from your favorite restaurants to place an order!</p>
                <button className="browse-food-btn" onClick={onClose}>Browse Food</button>
              </div>
            ) : (
              <div className="cart-checkout-layout">
                {/* Left side: Items list */}
                <div className="cart-items-section">
                  <div className="cart-items-list">
                    {cart.map((item) => (
                      <div key={item.id} className="cart-item-row">
                        <div className="cart-item-name-col">
                          <span className={item.isVeg ? "veg-dot" : "non-veg-dot"}>●</span>
                          <div>
                            <h4>{item.name}</h4>
                            <p className="cart-item-res-name">from {item.restaurantName}</p>
                          </div>
                        </div>
                        
                        <div className="cart-item-controls">
                          <div className="qty-controller small">
                            <button onClick={() => onRemoveFromCart(item.id)}>-</button>
                            <span>{item.quantity}</span>
                            <button onClick={() => onAddToCart(item, item.restaurantName)}>+</button>
                          </div>
                          <span className="cart-item-price">₹{item.price * item.quantity}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Bill details */}
                  <div className="bill-details">
                    <h3>Bill Details</h3>
                    <div className="bill-row">
                      <span>Item Total</span>
                      <span>₹{itemsTotal}</span>
                    </div>
                    <div className="bill-row">
                      <span>Delivery Fee</span>
                      <span>₹{deliveryFee}</span>
                    </div>
                    <div className="bill-row">
                      <span>GST & Restaurant Charges (5%)</span>
                      <span>₹{gst}</span>
                    </div>
                    <div className="bill-row grand-total">
                      <span>Grand Total</span>
                      <span>₹{grandTotal}</span>
                    </div>
                  </div>
                </div>

                {/* Right side: Delivery form */}
                <form className="delivery-form" onSubmit={handlePlaceOrder}>
                  <h3>Delivery details</h3>
                  
                  <div className="form-group">
                    <label htmlFor="address-input">Delivery Address</label>
                    <textarea 
                      id="address-input"
                      rows="3"
                      placeholder="Enter your complete address (House no, Street name, Landmark)..."
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    ></textarea>
                    {formError && <p className="error-message">{formError}</p>}
                  </div>

                  <div className="form-group">
                    <label>Payment Method</label>
                    <div className="payment-options">
                      <label className={`payment-chip ${paymentMethod === 'UPI' ? 'selected' : ''}`}>
                        <input 
                          type="radio" 
                          name="payment" 
                          value="UPI" 
                          checked={paymentMethod === 'UPI'}
                          onChange={() => setPaymentMethod('UPI')}
                        />
                        UPI / GPay
                      </label>
                      <label className={`payment-chip ${paymentMethod === 'COD' ? 'selected' : ''}`}>
                        <input 
                          type="radio" 
                          name="payment" 
                          value="COD" 
                          checked={paymentMethod === 'COD'}
                          onChange={() => setPaymentMethod('COD')}
                        />
                        Cash on Delivery
                      </label>
                      <label className={`payment-chip ${paymentMethod === 'Card' ? 'selected' : ''}`}>
                        <input 
                          type="radio" 
                          name="payment" 
                          value="Card" 
                          checked={paymentMethod === 'Card'}
                          onChange={() => setPaymentMethod('Card')}
                        />
                        Credit / Debit Card
                      </label>
                    </div>
                  </div>

                  <button type="submit" className="place-order-btn">
                    Place Order (₹{grandTotal})
                  </button>
                </form>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default CartModal;
