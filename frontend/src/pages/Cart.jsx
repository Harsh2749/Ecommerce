import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

const Cart = () => {
  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [upiId, setUpiId] = useState("");

  /* FETCH CART */
  const fetchCart = async () => {
    try {
      const res = await API.get("/orders/cart");
      setCart(res.data);
    } catch (error) {
      alert("Please login first");
      navigate("/login");
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  /* UPDATE CART */
  const updateCart = async (productId, quantityChange) => {
    setLoading(true);
    try {
      await API.post("/orders/cart", {
        productId,
        quantity: quantityChange,
      });
      await fetchCart();
    } catch (error) {
      alert("Failed to update cart");
    }
    setLoading(false);
  };

  /* PLACE ORDER */
  const placeOrder = async () => {
    if (paymentMethod === "UPI" && !upiId) {
      alert("Please enter UPI ID");
      return;
    }

    try {
      await API.post("/orders/checkout", {
        paymentMethod,
        upiId,
      });

      alert("Order placed successfully 🎉");
      navigate("/orders");
    } catch (error) {
      alert(error.response?.data?.message || "Order failed");
    }
  };

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return <div style={{ padding: "20px" }}>Your cart is empty.</div>;
  }

  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "auto" }}>
      <h2>Your Cart</h2>

      {cart.map((item) => (
        <div
          key={item.product._id}
          style={{
            borderBottom: "1px solid #ddd",
            padding: "12px 0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <h4>{item.product.name}</h4>
            <p>₹ {item.product.price}</p>
          </div>

          <div>
            <button
              onClick={() => updateCart(item.product._id, -1)}
              disabled={loading}
            >
              -
            </button>

            <span style={{ margin: "0 10px" }}>{item.quantity}</span>

            <button
              onClick={() => updateCart(item.product._id, 1)}
              disabled={loading}
            >
              +
            </button>
          </div>
        </div>
      ))}

      <h3 style={{ marginTop: "20px" }}>
        Total: ₹ {totalPrice.toFixed(2)}
      </h3>

      {/* PAYMENT SECTION */}
      <div
        style={{
          marginTop: "30px",
          padding: "15px",
          border: "1px solid #ccc",
          borderRadius: "5px",
        }}
      >
        <h3>Payment Method</h3>

        <label>
          <input
            type="radio"
            value="COD"
            checked={paymentMethod === "COD"}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />{" "}
          Cash on Delivery
        </label>

        <br />

        <label>
          <input
            type="radio"
            value="UPI"
            checked={paymentMethod === "UPI"}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />{" "}
          UPI
        </label>

        {paymentMethod === "UPI" && (
          <input
            type="text"
            placeholder="Enter UPI ID"
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
            style={{
              display: "block",
              marginTop: "10px",
              padding: "8px",
              width: "100%",
            }}
          />
        )}

        <button
          onClick={placeOrder}
          style={{
            marginTop: "15px",
            padding: "10px",
            width: "100%",
            backgroundColor: "#222",
            color: "#fff",
            border: "none",
            cursor: "pointer",
          }}
        >
          Place Order
        </button>
      </div>
    </div>
  );
};

export default Cart;
