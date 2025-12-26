import { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [cart, setCart] = useState([]);

  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchCart = async () => {
    try {
      const res = await API.get("/orders/cart");
      setCart(res.data);
    } catch (error) {
      setCart([]);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCart();
  }, []);

  const getQuantity = (productId) => {
    const item = cart.find((item) => item.product._id === productId);
    return item ? item.quantity : 0;
  };

  const addToCart = async (productId) => {
    const userInfo = localStorage.getItem("userInfo");
    if (!userInfo) {
      alert("Please login first to add products to cart");
      navigate("/login");
      return;
    }

    setLoading(true);
    try {
      await API.post("/orders/cart", { productId, quantity: 1 });
      await fetchCart();
    } catch (error) {
      alert(error.response?.data?.message || "Error adding product to cart");
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: "20px" }}>
    

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {products.map((product) => {
          const qty = getQuantity(product._id);
          return (
            <div
              key={product._id}
              style={{
                border: "1px solid #ccc",
                padding: "15px",
                width: "220px",
                textAlign: "center",
              }}
            >
              <h4>{product.name}</h4>
              <p>₹ {product.price}</p>

              {qty === 0 ? (
                <button onClick={() => addToCart(product._id)} disabled={loading}>
                  Add to Cart
                </button>
              ) : (
                <button onClick={() => navigate("/cart")}>Go to Cart</button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Products;
