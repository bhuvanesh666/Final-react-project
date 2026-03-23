import { useState } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
 
function App() {
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("products"); // "products" or "cart"
 
  const addToCart = (product) => {
    setCart([...cart, product]);
  };
 
  return (
    <div>
      {/* ── Top Navigation Bar ── */}
      <nav className="navbar">
        <h1 className="store-title">🛍️ My Store</h1>
 
        <div className="nav-buttons">
          <button
            className={`nav-btn ${page === "products" ? "active" : ""}`}
            onClick={() => setPage("products")}
          >
            🏠 Home
          </button>
 
          <button
            className={`nav-btn ${page === "cart" ? "active" : ""}`}
            onClick={() => setPage("cart")}
          >
            🛒 Cart
            {cart.length > 0 && (
              <span className="cart-badge">{cart.length}</span>
            )}
          </button>
        </div>
      </nav>
 
      {/* ── Page Content ── */}
      <main className="main-content">
        {page === "products" && (
          <ProductList addToCart={addToCart} goToCart={() => setPage("cart")} />
        )}
 
        {page === "cart" && (
          <Cart cart={cart} goHome={() => setPage("products")} />
        )}
      </main>
    </div>
  );
}
 
export default App;