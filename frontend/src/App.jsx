import { Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Products from "./pages/Products";
import Cart from "./pages/cart";
import Orders from "./pages/Orders";

const App = () => {
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("userInfo");
    if (storedUser) {
      setUserInfo(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  if (loading) return null;

  return (
    <>
      <Navbar userInfo={userInfo} setUserInfo={setUserInfo} />

      <Routes>
        {/* Public */}
        <Route path="/" element={<Products />} />
        <Route path="/products" element={<Products />} />

        {/* Auth */}
        <Route
          path="/login"
          element={
            !userInfo ? (
              <Login setUserInfo={setUserInfo} />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        <Route
          path="/register"
          element={!userInfo ? <Register /> : <Navigate to="/" />}
        />

        {/* Protected */}
        <Route
          path="/cart"
          element={userInfo ? <Cart /> : <Navigate to="/login" />}
        />

        <Route
          path="/orders"
          element={userInfo ? <Orders /> : <Navigate to="/login" />}
        />
      </Routes>
    </>
  );
};

export default App;
