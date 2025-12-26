import { useEffect, useState } from "react";
import API from "../api/axios";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const { data } = await API.get("/orders");
      setOrders(data);
    } catch (error) {
      alert("Please login to view orders");
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) {
    return <div style={{ padding: "20px" }}>Loading orders...</div>;
  }

  if (orders.length === 0) {
    return <div style={{ padding: "20px" }}>No orders found.</div>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Orders</h2>

      {orders.map((order) => (
        <div
          key={order._id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "5px",
            padding: "15px",
            marginBottom: "15px",
          }}
        >
          <p>
            <strong>Order ID:</strong> {order._id}
          </p>

          <p>
            <strong>Status:</strong>{" "}
            <span style={{ color: "green" }}>{order.status}</span>
          </p>

          <p>
            <strong>Total Amount:</strong> ₹ {order.totalAmount}
          </p>

          <h4>Items:</h4>

          {order.items.map((item) => (
            <div
              key={item.product._id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "8px",
              }}
            >
              <span>{item.product.name}</span>
              <span>
                {item.quantity} × ₹ {item.product.price}
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default Orders;
