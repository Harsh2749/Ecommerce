import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const userInfo = localStorage.getItem("userInfo");

  const logoutHandler = () => {
    localStorage.removeItem("userInfo");
    navigate("/login");
  };

  return (
    <nav
      style={{
        padding: "15px",
        background: "#222",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h3 style={{ color: "#fff" }}>QuickCart</h3>

      <div style={{ display: "flex", gap: "15px" }}>
        <Link to="/products" style={{ color: "#fff" }}>
          Products
        </Link>

        {userInfo ? (
          <>
            <Link to="/cart" style={{ color: "#fff" }}>
              Cart
            </Link>

            <button onClick={logoutHandler}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: "#fff" }}>
              Login
            </Link>
            <Link to="/register" style={{ color: "#fff" }}>
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
