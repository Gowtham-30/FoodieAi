import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../../context/CartContextValue";
import { useAuth } from "../../context/useAuth";
import "./Navbar.css";

function Navbar() {
  const { cart } = useContext(CartContext);
  const { isAuthenticated, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="logo">🍔 FoodieAI</div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/cart">Cart ({cart.length})</Link>
        {isAuthenticated ? (
          <>
            <Link to="/orders">Orders</Link>
            <Link to="/profile">Profile</Link>
            <button type="button" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;