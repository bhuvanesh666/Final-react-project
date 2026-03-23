function Cart({ cart, goHome }) {
  // Calculate total price
  const total = cart.reduce((sum, item) => sum + item.price, 0);
 
  return (
    <div>
      <div className="page-header">
        <h2>Your Cart</h2>
        <button className="home-btn" onClick={goHome}>
          ← Back to Products
        </button>
      </div>
 
      {cart.length === 0 ? (
        /* Empty cart message */
        <div className="empty-cart">
          <p>😕 Your cart is empty!</p>
          <button className="go-shop-btn" onClick={goHome}>
            Start Shopping
          </button>
        </div>
      ) : (
        /* Cart items list */
        <div className="cart-container">
          <div className="cart-items">
            {cart.map((item, index) => (
              <div className="cart-item" key={index}>
                <img src={item.image} alt={item.title} className="cart-item-img" />
                <div className="cart-item-info">
                  <p className="cart-item-title">{item.title}</p>
                  <p className="cart-item-category">{item.category}</p>
                </div>
                <p className="cart-item-price">${item.price}</p>
              </div>
            ))}
          </div>
 
          {/* Order Summary */}
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Items ({cart.length})</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span className="free-tag">FREE</span>
            </div>
            <hr className="summary-divider" />
            <div className="summary-row total-row">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className="checkout-btn">Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
}
 
export default Cart;