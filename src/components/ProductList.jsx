import { useEffect, useState } from "react";
 
function ProductList({ addToCart, goToCart }) {
  const [products, setProducts] = useState([]);
  const [addedIds, setAddedIds] = useState([]); // track which items were added
 
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);
 
  const handleAdd = (product) => {
    addToCart(product);
    setAddedIds((prev) => [...prev, product.id]); // mark as added
 
    // after 1.5s, remove the "added" state so button resets
    setTimeout(() => {
      setAddedIds((prev) => prev.filter((id) => id !== product.id));
    }, 1500);
  };
 
  return (
    <div>
      <div className="page-header">
        <h2>All Products</h2>
        <button className="go-cart-btn" onClick={goToCart}>
          View Cart 🛒
        </button>
      </div>
 
      <div className="product-grid">
        {products.map((product) => {
          const isAdded = addedIds.includes(product.id);
 
          return (
            <div className="product-card" key={product.id}>
              <div className="product-image-wrap">
                <img src={product.image} alt={product.title} />
              </div>
 
              <div className="product-info">
                <h3 className="product-title">{product.title}</h3>
                <p className="product-category">{product.category}</p>
                <p className="product-price">${product.price}</p>
              </div>
 
              <button
                className={`add-btn ${isAdded ? "added" : ""}`}
                onClick={() => handleAdd(product)}
                disabled={isAdded}
              >
                {isAdded ? "✓ Added!" : "Add to Cart"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
 
export default ProductList;